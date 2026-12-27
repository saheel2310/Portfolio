#!/usr/bin/env python3
"""
Multi-threaded static server for Saheel Kakaiya's portfolio website.

Only index.html and the assets folder are served, so repository files such as
.git, server.py and the Markdown sources are never exposed.

Usage:
    python server.py [port]
Defaults to port 3000. The PORT environment variable (set by Render) takes priority.
"""

import http.server
import os
import socketserver
import sys
from pathlib import Path

PORT = int(os.environ.get("PORT", sys.argv[1] if len(sys.argv) > 1 else "3000"))
HOST = "0.0.0.0"
DIRECTORY = Path(__file__).resolve().parent
INDEX = DIRECTORY / "index.html"
ASSETS = DIRECTORY / "assets"


class ThreadedHTTPServer(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True
    # The default queue of 5 refuses connections when several visitors load at once
    request_queue_size = 128

    def handle_error(self, request, client_address):
        # Browsers drop connections routinely; only report real faults
        if not isinstance(sys.exc_info()[1], ConnectionError):
            super().handle_error(request, client_address)


class Handler(http.server.SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"  # reuse connections between files
    timeout = 30  # release idle connections

    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript",
        ".css": "text/css",
        ".svg": "image/svg+xml",
        ".woff2": "font/woff2",
    }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(DIRECTORY), **kwargs)

    def send_head(self):
        # Check the resolved file, so "..", encoded characters and links cannot escape
        target = Path(self.translate_path(self.path)).resolve()
        is_page = target in (DIRECTORY, INDEX)
        is_asset = ASSETS in target.parents and target.is_file()
        if not (is_page or is_asset):
            self.send_error(404)
            return None
        return super().send_head()

    def end_headers(self):
        # Fonts rarely change; everything else revalidates so updates show immediately
        is_font = getattr(self, "path", "").split("?")[0].endswith(".woff2")
        self.send_header("Cache-Control", "public, max-age=31536000" if is_font else "no-cache")
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()

    def log_message(self, format, *args):
        sys.stderr.write(f"[{self.log_date_time_string()}] {format % args}\n")


def run():
    with ThreadedHTTPServer((HOST, PORT), Handler) as httpd:
        print(f"Portfolio running at http://localhost:{PORT} (Ctrl+C to stop)")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down server.")


if __name__ == "__main__":
    run()
