/**
 * Hero floorplan. The rooms are ordinary links laid out in CSS; their edges become
 * walls on a grid, and a real A* search routes from the visitor to the pointer.
 */
const Pathfinder = {
  /**
   * A* on a 4-connected grid with a small penalty for turning, so routes follow
   * corridors. `walls` is a Uint8Array (1 = blocked). Returns the path and the
   * order in which cells were expanded.
   */
  find(walls, cols, rows, start, goal) {
    const size = cols * rows;
    const cost = new Float32Array(size).fill(Infinity);
    const from = new Int32Array(size).fill(-1);
    const closed = new Uint8Array(size);
    const visited = [];
    const gx = goal % cols, gy = (goal / cols) | 0;
    const estimate = i => Math.abs((i % cols) - gx) + Math.abs(((i / cols) | 0) - gy);

    // Binary heap of [priority, cell]
    const heap = [];
    const push = (p, i) => {
      let n = heap.push([p, i]) - 1;
      while (n > 0) {
        const parent = (n - 1) >> 1;
        if (heap[parent][0] <= heap[n][0]) break;
        [heap[parent], heap[n]] = [heap[n], heap[parent]];
        n = parent;
      }
    };
    const pop = () => {
      const top = heap[0], last = heap.pop();
      if (heap.length) {
        heap[0] = last;
        let n = 0;
        for (;;) {
          let c = 2 * n + 1;
          if (c >= heap.length) break;
          if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
          if (heap[n][0] <= heap[c][0]) break;
          [heap[c], heap[n]] = [heap[n], heap[c]];
          n = c;
        }
      }
      return top[1];
    };

    cost[start] = 0;
    push(estimate(start), start);
    while (heap.length) {
      const cell = pop();
      if (closed[cell]) continue;
      closed[cell] = 1;
      visited.push(cell);
      if (cell === goal) {
        const path = [];
        for (let i = cell; i !== -1; i = from[i]) path.push(i);
        return { path: path.reverse(), visited };
      }
      const x = cell % cols;
      for (const step of [1, -1, cols, -cols]) {
        if ((step === 1 && x === cols - 1) || (step === -1 && x === 0)) continue;
        const next = cell + step;
        if (next < 0 || next >= size || walls[next] || closed[next]) continue;
        const turning = from[cell] !== -1 && cell - from[cell] !== step;
        const g = cost[cell] + 1 + (turning ? 0.4 : 0);
        if (g < cost[next]) {
          cost[next] = g;
          from[next] = cell;
          push(g + estimate(next), next);
        }
      }
    }
    return { path: [], visited };
  }
};

function initHeroMap() {
  const hero = document.getElementById('hero');
  const canvas = document.getElementById('plan-canvas');
  const readout = document.getElementById('plan-readout');
  const copy = document.getElementById('hero-copy');
  const plan = document.getElementById('plan');
  const rooms = [...plan.querySelectorAll('.room')];
  const ctx = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let cell = 20, cols = 0, rows = 0, walls, start = 0, segments = [], doors = [];
  let route = null, goalKey = null, startedAt = 0, frame = 0, onScreen = true;
  let userDriving = false, tourIndex = 2, tourTimer = 0, colors = {};

  const readColors = () => {
    const css = getComputedStyle(hero);
    for (const name of ['--text', '--line', '--line-strong', '--signal', '--route-casing', '--bg']) {
      colors[name] = css.getPropertyValue(name).trim();
    }
  };

  function layout() {
    const box = hero.getBoundingClientRect();
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = box.width * ratio;
    canvas.height = box.height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    // Grid size follows the plan, so corridors stay a few cells wide on any screen
    const area = plan.getBoundingClientRect();
    cell = Math.round(Math.min(30, Math.max(11, Math.min(area.width / 29, area.height / 32))));
    cols = Math.ceil(box.width / cell);
    rows = Math.ceil(box.height / cell);
    walls = new Uint8Array(cols * rows);
    segments = [];
    const local = el => {
      const r = el.getBoundingClientRect();
      return {
        // Nearest cell centre, so a wall is drawn where the element's edge really is
        l: Math.round((r.left - box.left) / cell - 0.5), t: Math.round((r.top - box.top) / cell - 0.5),
        r: Math.round((r.right - box.left) / cell - 0.5), b: Math.round((r.bottom - box.top) / cell - 0.5)
      };
    };
    const block = (x, y) => { if (x >= 0 && y >= 0 && x < cols && y < rows) walls[y * cols + x] = 1; };

    // Text is solid: routes always go around it. The page edge and nav are solid too.
    const c = local(copy);
    for (let y = c.t - 1; y <= c.b; y++) for (let x = 0; x <= c.r; x++) block(x, y);
    const navRows = Math.ceil(document.getElementById('nav').offsetHeight / cell);
    for (let x = 0; x < cols; x++) { for (let y = 0; y < navRows; y++) block(x, y); block(x, rows - 1); }
    for (let y = 0; y < rows; y++) { block(0, y); block(cols - 1, y); }

    doors = rooms.map(room => {
      const stacked = !matchMedia('(min-width: 48rem)').matches;
      const r = local(room), side = (stacked && room.dataset.doorSmall) || room.dataset.door;
      const midX = Math.round((r.l + r.r) / 2), midY = Math.round((r.t + r.b) / 2), half = 2;
      const isDoor = (x, y) =>
        (side === 'left' && x === r.l && Math.abs(y - midY) < half) ||
        (side === 'right' && x === r.r && Math.abs(y - midY) < half) ||
        (side === 'top' && y === r.t && Math.abs(x - midX) < half) ||
        (side === 'bottom' && y === r.b && Math.abs(x - midX) < half);
      for (let x = r.l; x <= r.r; x++) for (const y of [r.t, r.b]) if (!isDoor(x, y)) block(x, y);
      for (let y = r.t; y <= r.b; y++) for (const x of [r.l, r.r]) if (!isDoor(x, y)) block(x, y);

      const at = n => (n + 0.5) * cell;
      const gap = side === 'left' || side === 'right'
        ? [at(midY - half), at(midY + half)] : [at(midX - half), at(midX + half)];
      const edge = (name, a, b, fixed, horizontal) => {
        const line = (p, q) => segments.push(horizontal ? [p, fixed, q, fixed] : [fixed, p, fixed, q]);
        if (side === name) { line(a, gap[0]); line(gap[1], b); } else line(a, b);
      };
      edge('top', at(r.l), at(r.r), at(r.t), true);
      edge('bottom', at(r.l), at(r.r), at(r.b), true);
      edge('left', at(r.t), at(r.b), at(r.l), false);
      edge('right', at(r.t), at(r.b), at(r.r), false);
      // Aim just inside the door so the route never crosses the room's label
      const inset = 2;
      return {
        x: side === 'left' ? r.l + inset : side === 'right' ? r.r - inset : midX,
        y: side === 'top' ? r.t + inset : side === 'bottom' ? r.b - inset : midY,
        name: room.textContent.trim()
      };
    });

    // The visitor stands in the corridor next to the introduction
    const p = local(plan);
    const beside = c.r + 2 < cols - 2 && p.t < c.b;
    start = nearestFree(beside ? c.r + 2 : 3, beside ? c.b - 2 : c.b + 2);
  }

  function nearestFree(x, y) {
    for (let radius = 0; radius < 14; radius++) {
      for (let dy = -radius; dy <= radius; dy++) for (let dx = -radius; dx <= radius; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== radius) continue;
        const nx = x + dx, ny = y + dy;
        if (nx > 0 && ny > 0 && nx < cols && ny < rows && !walls[ny * cols + nx]) return ny * cols + nx;
      }
    }
    return -1;
  }

  function routeTo(goal, name) {
    if (goal < 0 || goal === goalKey) return;
    const began = performance.now();
    const found = Pathfinder.find(walls, cols, rows, start, goal);
    const took = performance.now() - began;
    if (!found.path.length) return;
    // Pointer updates redraw at once; a new named destination draws itself in
    startedAt = name || !route ? performance.now() : -Infinity;
    goalKey = goal;
    route = found;
    const time = took < 0.1 ? 'under 0.1' : took.toFixed(1);
    readout.textContent = `Shortest route to ${name || 'your cursor'}: ${found.path.length - 1} steps. A* checked ${found.visited.length.toLocaleString('en')} cells in ${time} ms.`;
    schedule();
  }

  const routeToRoom = i => routeTo(nearestFree(doors[i].x, doors[i].y), doors[i].name);

  function draw(now) {
    frame = 0;
    if (!route) return;
    const elapsed = still ? Infinity : now - startedAt;
    const search = Math.min(1, elapsed / 700);
    const travel = 1 - Math.pow(1 - Math.min(1, Math.max(0, (elapsed - 260) / 900)), 3);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Walkable floor, then the cells the search looked at
    ctx.fillStyle = colors['--line'];
    for (let i = 0; i < walls.length; i++) {
      if (!walls[i]) ctx.fillRect(((i % cols) + 0.5) * cell - 1, (((i / cols) | 0) + 0.5) * cell - 1, 2, 2);
    }
    ctx.fillStyle = colors['--text'];
    const shown = Math.floor(route.visited.length * search);
    for (let i = 0; i < shown; i++) {
      const v = route.visited[i];
      ctx.globalAlpha = 0.35 + 0.5 * (i / route.visited.length);
      ctx.fillRect(((v % cols) + 0.5) * cell - 2, (((v / cols) | 0) + 0.5) * cell - 2, 4, 4);
    }
    ctx.globalAlpha = 1;

    ctx.strokeStyle = colors['--text'];
    ctx.lineWidth = 2;
    ctx.lineCap = 'square';
    ctx.beginPath();
    for (const [a, b, c, d] of segments) { ctx.moveTo(a, b); ctx.lineTo(c, d); }
    ctx.stroke();

    const points = route.path.map(i => [((i % cols) + 0.5) * cell, (((i / cols) | 0) + 0.5) * cell]);
    const reach = (points.length - 1) * travel;
    const whole = Math.floor(reach);
    const visible = points.slice(0, whole + 1);
    if (whole < points.length - 1) {
      const [ax, ay] = points[whole], [bx, by] = points[whole + 1], f = reach - whole;
      visible.push([ax + (bx - ax) * f, ay + (by - ay) * f]);
    }
    const trace = () => {
      ctx.beginPath();
      ctx.moveTo(...visible[0]);
      for (let i = 1; i < visible.length - 1; i++) ctx.arcTo(...visible[i], ...visible[i + 1], cell * 0.45);
      ctx.lineTo(...visible[visible.length - 1]);
      ctx.stroke();
    };
    const weight = Math.max(5, cell * 0.32);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (colors['--route-casing'] !== 'transparent') {
      ctx.strokeStyle = colors['--route-casing'];
      ctx.lineWidth = weight + 3;
      trace();
    }
    ctx.strokeStyle = colors['--signal'];
    ctx.lineWidth = weight;
    trace();

    const dot = ([x, y], radius, fill) => {
      ctx.beginPath(); ctx.arc(x, y, radius, 0, 7); ctx.fillStyle = fill; ctx.fill();
    };
    dot(points[0], weight * 1.5, colors['--text']);
    dot(points[0], weight * 0.7, colors['--bg']);
    const head = visible[visible.length - 1];
    if (colors['--route-casing'] !== 'transparent') dot(head, weight * 1.3 + 2, colors['--route-casing']);
    dot(head, weight * 1.3, colors['--signal']);

    if (elapsed < 1200) schedule();
  }

  function schedule() { if (!frame && onScreen) frame = requestAnimationFrame(draw); }

  function tour() {
    clearInterval(tourTimer);
    if (still || userDriving || !onScreen) return;
    tourTimer = setInterval(() => {
      tourIndex = (tourIndex + 1) % rooms.length;
      routeToRoom(tourIndex);
    }, 3600);
  }

  function reset() {
    readColors();
    layout();
    route = null;
    goalKey = null;
    routeToRoom(tourIndex);
  }

  const point = event => {
    const box = hero.getBoundingClientRect();
    const x = Math.floor((event.clientX - box.left) / cell), y = Math.floor((event.clientY - box.top) / cell);
    if (x < 0 || y < 0 || x >= cols || y >= rows || walls[y * cols + x]) return;
    userDriving = true;
    clearInterval(tourTimer);
    const inside = event.target.closest && event.target.closest('.room');
    if (inside) routeToRoom(rooms.indexOf(inside));
    else routeTo(y * cols + x);
  };
  hero.addEventListener('pointermove', e => { if (e.pointerType !== 'touch') point(e); });
  hero.addEventListener('pointerdown', point);
  hero.addEventListener('pointerleave', () => { userDriving = false; tour(); });
  rooms.forEach((room, i) => room.addEventListener('focus', () => {
    userDriving = true;
    clearInterval(tourTimer);
    routeToRoom(i);
  }));

  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen) schedule();
    tour();
  }).observe(hero);
  new ResizeObserver(reset).observe(hero);
  document.addEventListener('themechange', () => { readColors(); schedule(); });
  if (document.fonts) document.fonts.ready.then(reset);
}
