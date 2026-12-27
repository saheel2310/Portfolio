/**
 * One small drawing per project showing the mechanism behind it.
 * Each entry has a caption, an SVG, and an optional mount() that adds behaviour and
 * returns { start, stop } so loops only run while visible. Drawings are schematic:
 * they never present project data that is not in projects-data.js.
 */
const svg = (inner, w = 480, h = 300) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${inner}</svg>`;
const range = n => Array.from({ length: n }, (_, i) => i);
const controls = (label, options) => `<div class="visual-controls" role="group" aria-label="${label}">${options.map((o, i) =>
  `<button class="visual-button" type="button" data-option="${o.id}" aria-pressed="${i === 0}">${o.label}</button>`).join('')}</div>`;
function onOption(root, change) {
  const buttons = [...root.querySelectorAll('.visual-button')];
  buttons.forEach(b => b.addEventListener('click', () => {
    buttons.forEach(x => x.setAttribute('aria-pressed', x === b));
    change(b.dataset.option);
  }));
}
/** Loop that exposes start/stop; `reduced` runs a single final step instead. */
function loop(step, ms) {
  let timer = 0;
  return {
    start() { if (!timer) { step(); timer = setInterval(step, ms); } },
    stop() { clearInterval(timer); timer = 0; }
  };
}

const VISUALS = {
  'agentic-ai-it-support': (() => {
    const nodes = { report: [66, 50, 'Report'], retrieve: [240, 50, 'Look up'], plan: [414, 50, 'Plan'], run: [414, 156, 'Run script'], verify: [240, 156, 'Verify'], resolved: [66, 156, 'Resolved'], escalate: [240, 258, 'Hand over'] };
    const edge = d => `<path class="v-line" d="${d}"/>`;
    return {
      caption: 'The agent plans, runs an approved script and checks its own fix. After two failed attempts it hands over to a person.',
      html: svg(`
        ${edge('M118 50H188')}${edge('M292 50H362')}${edge('M414 74V132')}${edge('M362 156H292')}${edge('M188 156H118')}${edge('M240 180V234')}
        <path class="v-line v-dash" d="M268 132L372 74"/>
        ${Object.entries(nodes).map(([id, [x, y, label]]) => `<g class="v-node" data-node="${id}"><rect x="${x - 52}" y="${y - 24}" width="104" height="48" rx="3"/><text x="${x}" y="${y + 5}" text-anchor="middle">${label}</text></g>`).join('')}
        <text class="v-note" x="414" y="262" text-anchor="middle" data-status></text>`),
      controls: controls('Outcome', [{ id: 'fixed', label: 'The fix works' }, { id: 'fails', label: 'The fix fails' }]),
      mount(root) {
        const paths = {
          fixed: ['report', 'retrieve', 'plan', 'run', 'verify', 'resolved', 'resolved', 'resolved'],
          fails: ['report', 'retrieve', 'plan', 'run', 'verify', 'plan', 'run', 'verify', 'escalate', 'escalate', 'escalate']
        };
        let outcome = 'fixed', i = -1;
        const status = root.querySelector('[data-status]');
        const step = () => {
          i = (i + 1) % paths[outcome].length;
          const at = paths[outcome][i];
          const attempts = paths[outcome].slice(0, i + 1).filter(n => n === 'run').length;
          root.querySelectorAll('.v-node').forEach(n => n.classList.toggle('is-on', n.dataset.node === at));
          status.textContent = attempts ? `Attempt ${attempts} of 2` : '';
        };
        onOption(root, value => { outcome = value; i = -1; step(); });
        return loop(step, 850);
      }
    };
  })(),

  'smart-indoor-navigation': (() => {
    const cols = 30, rows = 18, size = 16;
    const rooms = [[2, 1, 5, 5, 'b'], [8, 1, 5, 5, 'b'], [2, 11, 5, 6, 't'], [8, 11, 4, 6, 't'], [18, 1, 5, 5, 'b'], [24, 1, 5, 5, 'b'], [18, 11, 5, 6, 't'], [24, 11, 5, 6, 't']];
    const targets = { meeting: [26, 3], cafeteria: [20, 14], exit: [28, 8] };
    const grid = stepFree => {
      const walls = new Uint8Array(cols * rows);
      const block = (x, y) => { walls[y * cols + x] = 1; };
      for (const [x, y, w, h, door] of rooms) {
        const mid = x + (w >> 1);
        for (let i = 0; i < w; i++) { if (!(door === 't' && x + i === mid)) block(x + i, y); if (!(door === 'b' && x + i === mid)) block(x + i, y + h - 1); }
        for (let j = 0; j < h; j++) { block(x, y + j); block(x + w - 1, y + j); }
      }
      // Two floors side by side, joined by stairs (row 8) and a lift (row 17)
      for (let y = 0; y < rows; y++) for (const x of [14, 15]) if (!((y === 8 && !stepFree) || y === 17)) block(x, y);
      return walls;
    };
    const plan = rooms.map(([x, y, w, h, door]) => {
      const l = (x + .5) * size, t = (y + .5) * size, r = (x + w - .5) * size, b = (y + h - .5) * size, m = (x + (w >> 1) + .5) * size, g = size * .75;
      return door === 'b' ? `<path class="v-wall" d="M${m - g} ${b}H${l}V${t}H${r}V${b}H${m + g}"/>` : `<path class="v-wall" d="M${m - g} ${t}H${l}V${b}H${r}V${t}H${m + g}"/>`;
    }).join('');
    return {
      caption: 'Move over the plan to set a destination. A step-free route avoids the stairs and takes the lift.',
      html: svg(`
        <rect class="v-hit" width="480" height="288"/>
        <path class="v-line" d="M240 0V120M240 152V264"/>
        ${plan}
        <polyline class="v-casing" data-route/><polyline class="v-route" data-route/>
        <circle class="v-start" cx="24" cy="136" r="7"/><circle class="v-end" r="8" data-end/>
        <text class="v-note" x="252" y="126">Stairs</text><text class="v-note" x="252" y="258">Lift</text>`, 480, 288),
      controls: controls('Destination and route', [{ id: 'meeting', label: 'Meeting room' }, { id: 'cafeteria', label: 'Cafeteria' }, { id: 'exit', label: 'Exit' }]) +
        '<label class="visual-check"><input type="checkbox" data-step-free> Step-free</label>',
      mount(root, interactive) {
        let goal = targets.meeting, stepFree = false;
        const box = root.querySelector('svg');
        const update = () => {
          const { path } = Pathfinder.find(grid(stepFree), cols, rows, 8 * cols + 1, goal[1] * cols + goal[0]);
          if (!path.length) return false;
          const points = path.map(i => `${((i % cols) + .5) * size},${(((i / cols) | 0) + .5) * size}`);
          root.querySelectorAll('[data-route]').forEach(r => r.setAttribute('points', points.join(' ')));
          const end = root.querySelector('[data-end]');
          [end.cx.baseVal.value, end.cy.baseVal.value] = [(goal[0] + .5) * size, (goal[1] + .5) * size];
          return true;
        };
        if (interactive) {
          const aim = event => {
            const r = box.getBoundingClientRect();
            const next = [Math.floor((event.clientX - r.left) / r.width * cols), Math.floor((event.clientY - r.top) / r.height * rows)];
            if (next[0] < 0 || next[1] < 0 || next[0] >= cols || next[1] >= rows || grid(stepFree)[next[1] * cols + next[0]]) return;
            goal = next;
            update();
          };
          box.addEventListener('pointermove', e => { if (e.pointerType !== 'touch') aim(e); });
          box.addEventListener('pointerdown', aim);
          onOption(root, value => { goal = targets[value]; update(); });
          root.querySelector('[data-step-free]').addEventListener('change', e => { stepFree = e.target.checked; update(); });
        }
        update();
      }
    };
  })(),

  'gst-invoice-processing': (() => {
    const fields = [['vendor_gstin', 58, 90], ['hsn_code', 118, 60], ['line_items', 142, 150], ['tax_rate', 190, 70], ['total', 238, 110]];
    return {
      caption: 'Fields are read from a scanned invoice, structured as JSON, and the line items are checked against the total before saving.',
      html: svg(`
        <rect class="v-sheet" x="20" y="16" width="196" height="268" rx="2"/>
        <path class="v-line" d="M36 40H120M36 84H150M36 166H196M36 214H170M36 260H100"/>
        ${fields.map(([, y, w]) => `<rect class="v-field" x="36" y="${y - 8}" width="${w}" height="16"/>`).join('')}
        <text class="v-code" x="264" y="38">{</text>
        ${fields.map(([name], i) => `<g class="v-key"><path class="v-link" d="M${36 + fields[i][2]} ${fields[i][1]}H238V${72 + i * 42}H272"/><text class="v-code" x="280" y="${77 + i * 42}">"${name}"</text></g>`).join('')}
        <text class="v-code" x="264" y="282">}</text>`),
      mount(root) {
        let i = -1;
        const keys = root.querySelectorAll('.v-key'), boxes = root.querySelectorAll('.v-field');
        return loop(() => {
          i = (i + 1) % fields.length;
          keys.forEach((k, n) => k.classList.toggle('is-on', n === i));
          boxes.forEach((b, n) => b.classList.toggle('is-on', n === i));
        }, 1100);
      }
    };
  })(),

  'operational-analytics-fte': (() => {
    const demand = m => 168 - m * 2.1 - 38 * Math.sin(m / 12 * Math.PI * 2 - 1) - (m % 3 === 2 ? 20 : 0);
    const flat = m => 158 - m * 2.1;
    const x = m => 24 + m * 14.4;
    const line = (from, to, f) => range(to - from + 1).map(i => `${i ? 'L' : 'M'}${x(from + i).toFixed(1)} ${f(from + i).toFixed(1)}`).join('');
    return {
      caption: 'Illustrative curve. Adding lag and calendar features lets the model follow seasonal spikes that a plain trend misses.',
      html: svg(`
        ${range(5).map(i => `<path class="v-grid" d="M24 ${40 + i * 52}H456"/>`).join('')}
        <path class="v-line" d="M${x(20)} 24V268"/>
        <text class="v-note" x="${x(20) - 10}" y="284" text-anchor="end">Ticket history</text><text class="v-note" x="${x(20) + 10}" y="284">Forecast</text>
        <path class="v-series" d="${line(0, 20, demand)}"/>
        <path class="v-series v-faint" d="${line(20, 30, demand)}"/>
        <path class="v-route" data-line="seasonal" d="${line(20, 30, m => demand(m) + (m === 20 ? 0 : 3))}"/>
        <path class="v-route" data-line="trend" d="M${x(20)} ${demand(20)}${line(21, 30, flat).replace('M', 'L')}"/>`),
      controls: controls('Model features', [{ id: 'seasonal', label: 'Lag + calendar features' }, { id: 'trend', label: 'Trend only' }]),
      mount(root) {
        const show = id => root.querySelectorAll('[data-line]').forEach(l => l.classList.toggle('is-off', l.dataset.line !== id));
        onOption(root, show);
        show('seasonal');
      }
    };
  })(),

  'pki-acknowledgement-letter': {
    caption: 'Employees sign on screen, and the signature goes straight into a PDF letter. Try signing it.',
    html: svg(`
      <rect class="v-sheet" x="90" y="16" width="300" height="268" rx="2"/>
      <path class="v-line" d="M116 48H230M116 80H364M116 100H364M116 120H300"/>
      <rect class="v-pad" x="116" y="148" width="248" height="92"/>
      <path class="v-line" d="M132 220H348"/>
      <path class="v-sign" data-sample pathLength="1" d="M146 206C158 160 178 158 170 190S150 222 176 200S204 172 202 196S214 206 224 190S238 180 238 198S262 204 270 184S290 176 288 196S312 204 334 182"/>
      <path class="v-sign is-drawn" data-ink d=""/>`),
    controls: '<div class="visual-controls"><button class="visual-button" type="button" data-clear>Clear signature</button></div>',
    mount(root, interactive) {
      if (!interactive) return;
      const box = root.querySelector('svg'), ink = root.querySelector('[data-ink]'), sample = root.querySelector('[data-sample]');
      let d = '', drawing = false;
      box.classList.add('is-signable');
      const at = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(box.getScreenCTM().inverse()); return `${Math.min(362, Math.max(118, p.x)).toFixed(1)} ${Math.min(238, Math.max(150, p.y)).toFixed(1)}`; };
      box.addEventListener('pointerdown', e => { drawing = true; box.setPointerCapture(e.pointerId); sample.style.display = 'none'; d += `M${at(e)}`; });
      box.addEventListener('pointermove', e => { if (drawing) { d += `L${at(e)}`; ink.setAttribute('d', d); } });
      for (const end of ['pointerup', 'pointercancel']) box.addEventListener(end, () => { drawing = false; });
      root.querySelector('[data-clear]').addEventListener('click', () => { d = ''; ink.setAttribute('d', ''); sample.style.display = 'none'; });
    }
  },

  'it-asset-reconciliation': (() => {
    const y = i => 52 + i * 40;
    const links = [[0, 1], [1, 0], [2, 3], [4, 4], [5, 2]];
    return {
      caption: 'Asset records are matched against the employee directory. Whatever has no match is flagged for audit.',
      html: svg(`
        <text class="v-note" x="24" y="26">IT inventory</text><text class="v-note" x="456" y="26" text-anchor="end">HR directory</text>
        ${links.map(([a, b], i) => `<path class="v-match" style="--i:${i}" pathLength="1" d="M160 ${y(a)}C240 ${y(a)} 240 ${y(b)} 320 ${y(b)}"/>`).join('')}
        ${range(6).map(i => `<rect class="v-row${i === 3 ? ' is-flag' : ''}" x="24" y="${y(i) - 13}" width="136" height="26"/>`).join('')}
        ${range(5).map(i => `<rect class="v-row" x="320" y="${y(i) - 13}" width="136" height="26"/>`).join('')}
        <text class="v-flag-text" x="92" y="${y(3) + 5}" text-anchor="middle">No owner</text>`)
    };
  })(),

  'laptop-replacement-portal': {
    caption: 'Twelve daily slots, two laptops each. A full slot locks, so nobody can double-book. Try booking one.',
    html: `<div class="slots">${range(12).map(i => `<button class="slot" type="button" data-booked="${[2, 1, 0, 2, 1, 2, 0, 1, 2, 0, 1, 0][i]}"><span></span><span></span></button>`).join('')}</div><p class="slots-total" data-total aria-live="polite"></p>`,
    mount(root, interactive) {
      const slots = [...root.querySelectorAll('.slot')];
      const paint = () => {
        let sum = 0;
        slots.forEach((slot, i) => {
          const booked = +slot.dataset.booked;
          sum += booked;
          slot.disabled = !interactive || booked === 2;
          slot.classList.toggle('is-full', booked === 2);
          slot.setAttribute('aria-label', `Slot ${i + 1}: ${booked} of 2 booked`);
          [...slot.children].forEach((seat, n) => seat.classList.toggle('is-on', n < booked));
        });
        root.querySelector('[data-total]').textContent = `${sum} of 24 booked in this example`;
      };
      if (interactive) slots.forEach(s => s.addEventListener('click', () => { s.dataset.booked = +s.dataset.booked + 1; paint(); }));
      paint();
    }
  },

  'pki-card-rebranding': {
    caption: 'Each mark is one smart card: 160, the peak for a single four-hour session.',
    html: svg(range(160).map(i => `<rect class="v-card" style="--i:${i}" x="${20 + (i % 16) * 27.7}" y="${22 + ((i / 16) | 0) * 26}" width="22" height="15" rx="2"/>`).join(''))
  },

  'customer-review-sentiment': {
    caption: 'Word counts see “bad” and call it negative. An LSTM reads the sequence and understands the phrase.',
    html: svg(`
      ${['not', 'bad', 'at', 'all'].map((w, i) => `<g><rect class="v-token${i === 1 ? ' is-bad' : ''}" x="${30 + i * 108}" y="118" width="96" height="52" rx="3"/><text class="v-word" x="${78 + i * 108}" y="151" text-anchor="middle">${w}</text></g>`).join('')}
      <path class="v-line" d="M186 118V66"/><text class="v-big is-muted" x="30" y="48">Word counts: negative</text>
      <path class="v-route v-draw" pathLength="1" d="M78 170C78 214 186 214 186 170M186 170C186 214 294 214 294 170M294 170C294 214 402 214 402 170M402 170V236"/>
      <text class="v-big" x="450" y="268" text-anchor="end">LSTM: positive</text>`)
  },

  'midva-tokenizer': (() => {
    const bars = [['Hindi', 28.54, 5.88, 48], ['Sanskrit', 70.76, 25.15, 186]];
    const bar = (value, y, cls, label) => `<rect class="v-hbar ${cls}" x="84" y="${y}" width="${(value * 4.2).toFixed(1)}" height="32"/><text class="v-note" x="16" y="${y + 21}">${label}</text><text class="v-strong" x="${(94 + value * 4.2).toFixed(1)}" y="${y + 22}">${value}%</text>`;
    return {
      caption: 'Word Fragmentation Rate, lower is better. Hindi falls from 28.54% to 5.88%, and Sanskrit from 70.76% to 25.15%.',
      html: svg(bars.map(([name, before, after, y]) => `<text class="v-big" x="16" y="${y}">${name}</text>${bar(before, y + 16, '', 'Before')}${bar(after, y + 56, 'is-after', 'MIDVA')}`).join(''))
    };
  })(),

  'quick-commerce-inventory': (() => {
    const levels = [150, 96, 184, 52, 128, 70, 166, 40, 112];
    return {
      caption: 'Illustrative stock levels. When forecast demand would push an item under its safety line, a restock is triggered.',
      html: svg(`
        ${levels.map((h, i) => `<rect class="v-bar${h < 84 ? ' is-low' : ''}" style="--i:${i}" x="${26 + i * 48}" y="${260 - h}" width="34" height="${h}"/>${h < 84 ? `<rect class="v-restock" x="${27 + i * 48}" y="${260 - 140}" width="32" height="${138 - h}"/>` : ''}`).join('')}
        <path class="v-line v-dash" d="M16 176H464"/><path class="v-line" d="M16 260H464"/>
        <text class="v-note" x="16" y="284">Safety stock shown dashed</text>`)
    };
  })(),

  'apriori-big-data-recommendation': (() => {
    const n = [[90, 70], [230, 46], [390, 84], [142, 180], [286, 160], [412, 214], [66, 254], [232, 262]];
    const strong = [[0, 3], [3, 4], [1, 4]], weak = [[0, 1], [1, 2], [2, 4], [4, 5], [3, 6], [3, 7], [5, 7], [2, 5], [6, 7]];
    const line = ([a, b], cls) => `<path class="${cls}" pathLength="1" d="M${n[a]}L${n[b]}"/>`;
    return {
      caption: 'Items bought together form a web of candidate pairs. Weak ones are pruned early, leaving the rules worth recommending.',
      html: svg(`${weak.map(e => line(e, 'v-weak')).join('')}${strong.map(e => line(e, 'v-route v-draw')).join('')}
        ${n.map(([x, y], i) => `<circle class="v-item${[0, 1, 3, 4].includes(i) ? ' is-on' : ''}" cx="${x}" cy="${y}" r="15"/>`).join('')}`)
    };
  })(),

  'credit-card-fraud-rl': {
    caption: 'One dot in 500. That is what a fraud rate under 0.2% looks like, and why the class imbalance matters.',
    html: svg(range(500).map(i => {
      const x = 18 + (i % 25) * 18.5, y = 14 + ((i / 25) | 0) * 14.3;
      return i === 318 ? `<circle class="v-ping" cx="${x}" cy="${y}" r="7"/><circle class="v-end" cx="${x}" cy="${y}" r="6"/>` : `<circle class="v-dot" cx="${x}" cy="${y}" r="2.6"/>`;
    }).join(''))
  },

  'corporate-loan-approval': (() => {
    const lanes = [['Low risk', 'Auto-approve', 62], ['Moderate risk', 'Manual review', 150], ['High risk', 'Reject', 238]];
    return {
      caption: 'Applications are scored and sorted into three tiers. Only the uncertain middle needs a person.',
      html: svg(`
        <circle class="v-start" cx="34" cy="150" r="12"/>
        ${lanes.map(([, , y], i) => `<path class="${i === 1 ? 'v-route v-draw' : 'v-line'}" pathLength="1" d="M46 150H110C150 150 140 ${y} 180 ${y}H214"/>`).join('')}
        ${lanes.map(([risk, action, y], i) => `<rect class="v-lane${i === 1 ? ' is-on' : ''}" x="214" y="${y - 34}" width="246" height="68" rx="3"/><text class="v-strong${i === 1 ? ' on-signal' : ''}" x="232" y="${y - 5}">${action}</text><text class="v-note${i === 1 ? ' on-signal' : ''}" x="232" y="${y + 17}">${risk}</text>`).join('')}`)
    };
  })()
};

/** Create a visual. Interactive ones get controls; previews inside links do not. */
function visualHtml(id, interactive) {
  const v = VISUALS[id];
  if (!v) return '';
  return `<figure class="visual${interactive ? ' is-interactive' : ''}" data-visual="${id}">
    <div class="visual-stage"${interactive ? '' : ' aria-hidden="true" inert'}>${v.html}</div>
    ${interactive && v.controls ? `<div class="visual-bar">${v.controls}</div>` : ''}
    ${interactive ? `<figcaption>${v.caption}</figcaption>` : ''}
  </figure>`;
}

function mountVisuals(scope) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const players = new Map();
  const observer = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) target.classList.add('is-live');
    const player = players.get(target);
    if (player && !still) player[isIntersecting ? 'start' : 'stop']();
  }), { threshold: 0.25 });
  scope.querySelectorAll('.visual').forEach(el => {
    const { mount } = VISUALS[el.dataset.visual];
    const player = mount && mount(el, el.classList.contains('is-interactive'));
    if (player) players.set(el, player);
    observer.observe(el);
  });
  return () => { observer.disconnect(); players.forEach(p => p.stop()); };
}
