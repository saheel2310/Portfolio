#!/usr/bin/env python3
"""
Multi-threaded local development server for Saheel Kakaiya's Portfolio Website.
Usage:
    python server.py [port]
Defaults to port 3000.
"""

import http.server
import socketserver
import sys
from pathlib import Path

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 3000
DIRECTORY = Path(__file__).resolve().parent

class ThreadedHTTPServer(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(DIRECTORY), **kwargs)

    def log_message(self, format, *args):
        # Concise logging
        sys.stderr.write(f"[{self.log_date_time_string()}] {format % args}\n")

def run():
    with ThreadedHTTPServer(("127.0.0.1", PORT), Handler) as httpd:
        url = f"http://localhost:{PORT}"
        print("==================================================")
        print("Saheel Kakaiya Portfolio Server is live at:")
        print(f"-> {url}")
        print(f"Serving directory: {DIRECTORY}")
        print("Press Ctrl+C to stop.")
        print("==================================================")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down server.")

if __name__ == "__main__":
    run()
