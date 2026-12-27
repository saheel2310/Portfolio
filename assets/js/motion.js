/** Entrance and scroll animation. Everything here is optional decoration. */
function setupMotion() {
  const root = document.documentElement;
  if (!root.classList.contains('motion')) return;
  clearTimeout(window.motionFailsafe);
  if (!window.Motion) { root.classList.remove('motion'); return; }
  const { animate, inView, scroll, stagger } = Motion;
  const ease = [0.2, 0.7, 0.1, 1];

  animate('.hero-name .line > span', { transform: ['translateY(105%)', 'translateY(0%)'] }, { duration: 0.9, delay: stagger(0.09), ease });

  // Reveal in groups, so neighbours arriving together are staggered
  document.querySelectorAll('[data-reveal]').forEach(el => {
    const siblings = [...el.parentElement.children].filter(c => c.hasAttribute('data-reveal'));
    inView(el, () => {
      animate(el, { opacity: [0, 1], transform: ['translateY(28px)', 'translateY(0px)'] }, { duration: 0.7, delay: Math.min(siblings.indexOf(el), 5) * 0.07, ease })
        .then(() => { el.style.transform = ''; });
    }, { margin: '0px 0px -8% 0px' });
  });

  // About: words ink in as the statement moves up the screen
  const statement = byId('about-statement');
  const text = statement.textContent;
  statement.innerHTML = `<span class="visually-hidden">${escapeHtml(text)}</span><span aria-hidden="true">${text.split(' ').map(w => `<span class="word">${escapeHtml(w)}</span>`).join(' ')}</span>`;
  const words = [...statement.querySelectorAll('.word')];
  scroll(progress => {
    words.forEach((word, i) => { word.style.opacity = Math.min(1, Math.max(0.52, 0.52 + (progress * words.length * 1.15 - i) * 0.3)); });
  }, { target: statement, offset: ['start 0.85', 'end 0.55'] });

  // Count up genuine statistics, keeping any prefix and suffix
  document.querySelectorAll('[data-count]').forEach(el => {
    const final = el.dataset.count;
    const numbers = [...final.matchAll(/[\d,]+/g)];
    inView(el, () => {
      const began = performance.now();
      const tick = now => {
        const t = Math.min(1, (now - began) / 1300), k = 1 - Math.pow(1 - t, 4);
        let i = 0;
        el.textContent = t === 1 ? final : final.replace(/[\d,]+/g, () => {
          const raw = numbers[i++][0];
          const value = Math.round(+raw.replace(/,/g, '') * k);
          return raw.includes(',') ? value.toLocaleString('en-US') : String(value);
        });
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { amount: 0.6 });
  });

  // Light parallax on the large project drawings
  if (matchMedia('(min-width: 48rem)').matches) {
    document.querySelectorAll('.showcase-visual').forEach(el => {
      scroll(p => { el.style.translate = `0 ${((0.5 - p) * 48).toFixed(1)}px`; }, { target: el, offset: ['start end', 'end start'] });
    });
  }

  document.addEventListener('caseopen', () => {
    animate('.case-header > *, .case-result', { opacity: [0, 1], transform: ['translateY(24px)', 'translateY(0px)'] }, { duration: 0.55, delay: stagger(0.07), ease });
  });

  // Magnetic buttons, for precise pointers only
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('[data-magnetic]').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        el.style.translate = `${((e.clientX - r.left) / r.width - 0.5) * 10}px ${((e.clientY - r.top) / r.height - 0.5) * 8}px`;
      });
      el.addEventListener('pointerleave', () => { animate(el, { translate: '0px 0px' }, { duration: 0.4, ease }); });
    });
  }
}
