/** Entry point: theme, navigation, clipboard, then start every section. */
function setupTheme() {
  const root = document.documentElement;
  const toggle = byId('theme-toggle');
  const label = () => toggle.setAttribute('aria-label', `Switch to ${root.dataset.theme === 'dark' ? 'light' : 'dark'} theme`);
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) { /* storage can be unavailable */ }
    label();
    document.dispatchEvent(new CustomEvent('themechange'));
  });
  label();
}

function setupNavigation() {
  const nav = byId('nav'), menu = byId('nav-menu'), toggle = byId('nav-toggle'), route = byId('nav-route');
  const links = [...menu.querySelectorAll('a[href^="#"]')];
  const compact = matchMedia('(max-width: 47.99rem)');

  const setMenu = open => {
    toggle.setAttribute('aria-expanded', open);
    nav.classList.toggle('is-open', open);
    document.documentElement.classList.toggle('has-menu', open);
    byId('main').inert = open;
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  nav.querySelector('.nav-brand').addEventListener('click', () => setMenu(false));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });
  compact.addEventListener('change', () => { setMenu(false); update(); });

  // The route runs along the menu to the section being read
  const sections = links.map(a => document.querySelector(a.getAttribute('href')));
  let queued = false, current = null;
  const update = () => {
    queued = false;
    nav.classList.toggle('is-condensed', scrollY > 40);
    const line = innerHeight * 0.4;
    let active = -1;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= line) active = i; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) active = sections.length - 1;
    const link = links[active];
    if (link !== current) {
      links.forEach(a => (a === link ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
      current = link;
    }
    route.style.width = link ? `${link.offsetLeft + link.offsetWidth}px` : '0px';
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  queue(); // measure with the first frame instead of forcing an extra layout
}

let toastTimer = 0;
function showToast(message) {
  const toast = byId('toast');
  toast.textContent = message;
  toast.classList.add('is-shown');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-shown'), 3000);
}

function setupCopy() {
  document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      showToast('Email copied');
    } catch (e) {
      showToast(`Couldn’t copy. The address is ${button.dataset.copy}`);
    }
  }));
}

/** Lay out the deferred sections one idle slot at a time, so links jump to exact positions. */
function settleSections() {
  const waiting = ['projects', 'skills', 'credentials', 'contact'].map(byId);
  const idle = window.requestIdleCallback || (run => setTimeout(run, 50));
  const settle = section => { section.style.contentVisibility = 'visible'; };
  const settleAll = () => {
    if (!waiting.length) return;
    waiting.splice(0).forEach(settle);
    dispatchEvent(new Event('resize')); // scroll effects measure again
  };
  const next = () => {
    if (waiting.length > 1) { settle(waiting.shift()); idle(next); } else settleAll();
  };
  // A section link needs real positions straight away
  document.addEventListener('click', e => { if (e.target.closest('a[href^="#"]')) settleAll(); }, true);
  addEventListener('load', () => {
    const target = location.hash && !location.hash.includes('/') && document.querySelector(location.hash);
    if (!target) { idle(next); return; }
    settleAll();
    target.scrollIntoView({ behavior: 'instant' });
  }, { once: true });
}

renderAbout();
renderExperience();
renderProjects();
renderSkills();
renderCredentials();
setupTheme();
setupNavigation();
setupCopy();
initHeroMap();
settleSections();
setupCaseStudy();
setupMotion();
