/** Project showcases, searchable index and the case study view. */
const filters = { company: 'all', domain: 'all', query: '' };
const COMPANIES = [
  { id: 'all', label: 'All work' },
  { id: 'vwgds', label: 'Volkswagen Group Digital Solutions India' },
  { id: 'tcs', label: 'Tata Consultancy Services' },
  { id: 'academic', label: 'Academic & personal' }
];

function renderProjects() {
  const { projects, showcase, domainFilters } = PORTFOLIO_DATA;
  byId('company-filter').innerHTML = chipsHtml(COMPANIES, 'all');
  byId('domain-filter').innerHTML = chipsHtml([{ id: 'all', label: 'All topics' }, ...domainFilters], 'all');

  byId('showcases').innerHTML = showcase.map(findProject).map(p => `
    <article class="showcase" data-id="${p.id}">
      <div class="showcase-visual">${visualHtml(p.id, true)}</div>
      <div class="showcase-text">
        <p class="project-company company">${companyHtml(p.category)}</p>
        <h3><a href="#project/${p.id}">${escapeHtml(p.title)}</a></h3>
        <p>${escapeHtml(p.summary)}</p>
        <p class="showcase-metric">${escapeHtml(p.metrics.highlight)}<span>${escapeHtml(p.metrics.type)}</span></p>
        <details>
          <summary>What I contributed<span class="plus" aria-hidden="true"></span></summary>
          <ul>${p.contribution.map(c => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
        </details>
        ${stackHtml(p)}
        <a class="button button-quiet" href="#project/${p.id}" aria-label="Read case study: ${escapeHtml(p.title)}" data-magnetic>Read case study</a>
      </div>
    </article>`).join('');

  byId('project-index').innerHTML = projects.filter(p => !showcase.includes(p.id)).map(p => `
    <article class="tile" data-id="${p.id}">
      <a href="#project/${p.id}">
        ${visualHtml(p.id, false)}
        <p class="project-company company">${companyHtml(p.category)}</p>
        <h3>${escapeHtml(p.title)}</h3>
        <p class="tile-subtitle">${escapeHtml(p.subtitle)}</p>
        <p class="tile-metric">${escapeHtml(p.badgeMetric)}</p>
      </a>
    </article>`).join('');

  const toolbar = byId('project-toolbar');
  toolbar.addEventListener('submit', e => e.preventDefault());
  bindChips(byId('company-filter'), v => { filters.company = v; applyFilters(); });
  bindChips(byId('domain-filter'), v => { filters.domain = v; applyFilters(); });
  byId('project-search').addEventListener('input', e => { filters.query = e.target.value; applyFilters(); });
  byId('reset-filters').addEventListener('click', () => { resetFilters(); byId('project-search').focus(); });
  // A technology tag anywhere on the page searches for that technology
  document.addEventListener('click', event => {
    const tag = event.target.closest('[data-tech]');
    if (!tag) return;
    const search = () => {
      resetFilters();
      filters.query = byId('project-search').value = tag.dataset.tech;
      applyFilters();
      byId('project-toolbar').scrollIntoView();
    };
    if (byId('case-study').open) closeCase(search); else search();
  });

  mountVisuals(byId('projects'));
  applyFilters();
}

function stackHtml(p) {
  return `<ul class="stack" aria-label="Technologies">${p.techStack.map(t => `<li><button type="button" data-tech="${escapeHtml(t)}" title="Show projects using ${escapeHtml(t)}">${escapeHtml(t)}</button></li>`).join('')}</ul>`;
}

function matchesFilters(p) {
  if (filters.company !== 'all' && p.category !== filters.company) return false;
  if (filters.domain !== 'all') {
    const { domains } = PORTFOLIO_DATA.domainFilters.find(d => d.id === filters.domain);
    if (!p.domain.some(d => domains.includes(d))) return false;
  }
  const text = [p.title, p.subtitle, p.company, p.companyShort, p.summary, ...p.domain, ...p.techStack].join(' ').toLowerCase();
  return filters.query.toLowerCase().split(/\s+/).every(word => text.includes(word));
}

function applyFilters() {
  const shown = new Set(PORTFOLIO_DATA.projects.filter(matchesFilters).map(p => p.id));
  document.querySelectorAll('.showcase, .tile').forEach(el => { el.hidden = !shown.has(el.dataset.id); });

  // Uneven rows of 12 columns, always filled whatever the number of results
  const tiles = [...document.querySelectorAll('.tile:not([hidden])')];
  const pattern = [[7, 5], [4, 4, 4], [5, 7], [6, 6]];
  for (let i = 0, row = 0; i < tiles.length; row++) {
    const left = tiles.length - i;
    let spans = pattern[row % pattern.length];
    if (left === 1) spans = [7];
    else if (left < spans.length || left === spans.length + 1) spans = left === 2 ? [5, 7] : left === 4 ? [5, 7] : [4, 4, 4];
    spans.forEach((span, n) => { if (tiles[i + n]) tiles[i + n].style.setProperty('--span', span); });
    i += spans.length;
  }

  const total = PORTFOLIO_DATA.projects.length;
  byId('project-count').textContent = shown.size === total ? `Showing all ${total - 1} projects and 1 enterprise milestone` : `Showing ${shown.size} of ${total}`;
  byId('no-results').hidden = shown.size > 0;
}

function resetFilters() {
  Object.assign(filters, { company: 'all', domain: 'all', query: '' });
  byId('project-search').value = '';
  document.querySelectorAll('#project-toolbar .chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.value === 'all'));
  applyFilters();
}

// ---------------------------------------------------------------------------
// Case study
// ---------------------------------------------------------------------------
const LAYER_NAMES = {
  backend: 'Backend and core logic', storage: 'Storage and network shares', security: 'Security and access control',
  deployment: 'Deployment and web servers', database: 'Database', dataPipeline: 'Data pipeline', algorithms: 'Algorithms',
  dataEngine: 'Data engine and cleansing', mlEngine: 'Machine learning model', inputLayer: 'Ingestion and validation',
  reporting: 'Reporting and compliance', application: 'Application layer', automation: 'Automations and flow triggers',
  ecosystem: 'Enterprise cloud ecosystem', reasoningEngine: 'LLM reasoning and orchestration', contextualRetrieval: 'RAG and knowledge retrieval',
  executionEngine: 'Execution bridge', automationScripts: 'Hardened automation scripts', escalationBus: 'Incident escalation',
  hardware: 'Cryptographic hardware', software: 'Card management software', protocols: 'Security protocols', governance: 'Governance',
  genAiModel: 'Foundation model', ragPipeline: 'Retrieval-augmented pipeline', apiBackend: 'REST API services',
  containerization: 'Containers', preprocessing: 'Text preprocessing', featureExtraction: 'Feature vectorization',
  classicalML: 'Statistical machine learning', deepLearning: 'Deep sequence networks', presentation: 'Interactive presentation',
  bigDataLayer: 'Distributed big data engine', forecastingModel: 'Forecasting model', backendMicroservice: 'Backend microservice',
  distributedCompute: 'Distributed compute', algorithm: 'Data mining algorithm', noSqlStorage: 'Columnar NoSQL store',
  cacheLayer: 'In-memory cache', apiLayer: 'API layer', streamingPipeline: 'Real-time streaming', rlAgent: 'Reinforcement learning agent',
  rewardFunction: 'Reward function', dataProcessing: 'Data processing and scaling', analyticsEngine: 'Predictive decision engine',
  interface: 'Decision support interface'
};
const layerName = key => LAYER_NAMES[key] || key.replace(/([A-Z])/g, ' $1').replace(/^./, c => c.toUpperCase());

function caseHtml(p) {
  const all = PORTFOLIO_DATA.projects;
  const at = all.indexOf(p);
  const previous = all[(at - 1 + all.length) % all.length], next = all[(at + 1) % all.length];
  const list = items => `<ul class="case-list">${items.map(i => `<li>${escapeHtml(i)}</li>`).join('')}</ul>`;
  const row = (title, body, cls = '') => `<section class="case-row ${cls}"><h3>${title}</h3><div>${body}</div></section>`;
  return `
    <div class="case-bar">
      <p class="company">${companyHtml(p.category)}</p>
      <div>
        <a class="button button-quiet button-small" href="#project/${previous.id}" data-replace aria-label="Previous project: ${escapeHtml(previous.title)}">Previous</a>
        <a class="button button-quiet button-small" href="#project/${next.id}" data-replace aria-label="Next project: ${escapeHtml(next.title)}">Next</a>
        <button class="button button-small" type="button" data-close>Close</button>
      </div>
    </div>
    <article class="case-body wrap">
      <header class="case-header">
        <div>
          <h2 id="case-title" tabindex="-1">${escapeHtml(p.title)}</h2>
          <p class="case-subtitle">${escapeHtml(p.subtitle)}</p>
          <p class="case-meta">${escapeHtml(p.company)}</p>
          <p class="case-meta">${p.domain.map(escapeHtml).join(', ')}</p>
          ${p.links.length ? `<p class="case-links">${p.links.map(l => `<a class="text-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a>`).join('')}</p>` : ''}
        </div>
        ${visualHtml(p.id, true)}
      </header>
      <div class="case-result">
        <p class="case-highlight">${p.metrics.highlight.split(' | ').map(h => `<span>${escapeHtml(h).replace(/–/g, '\u2060–\u2060')}</span>`).join('')}</p>
        <p>${escapeHtml(p.metrics.type)}${p.badgeType === 'poc-projection' ? '. This is a projection from a proof of concept; the real reduction depends on live deployment.' : ''}</p>
      </div>
      ${row('Summary', `<p class="case-lead">${escapeHtml(p.summary)}</p>`)}
      ${row('Problem', `<p>${escapeHtml(p.problemStatement)}</p>`)}
      ${row('Solution', `<p>${escapeHtml(p.systemOverview)}</p>`)}
      ${row('My contribution', list(p.contribution), 'is-key')}
      ${row('Results', list(p.metrics.stats))}
      ${row('Key features', `<dl class="case-pairs">${p.keyFeatures.map(f => `<div><dt>${escapeHtml(f.title)}</dt><dd>${escapeHtml(f.detail)}</dd></div>`).join('')}</dl>`)}
      ${row('Architecture', `<dl class="case-layers">${Object.entries(p.architecture).map(([k, v]) => `<div><dt>${escapeHtml(layerName(k))}</dt><dd>${escapeHtml(v)}</dd></div>`).join('')}</dl>`)}
      ${row('Challenges', p.challenges.map(c => `<div class="case-challenge"><h4>${escapeHtml(c.challenge)}</h4><p>${escapeHtml(c.solution)}</p></div>`).join(''))}
      ${row('Technology', stackHtml(p))}
      <a class="case-next" href="#project/${next.id}" data-replace><span>Next project</span><strong>${escapeHtml(next.title)}</strong></a>
    </article>`;
}

let unmountCase = null;
let openedInPage = false;
let afterClose = null;

/** Show whatever the URL asks for. The hash is the single source of truth. */
function syncCaseWithUrl() {
  const dialog = byId('case-study');
  const id = location.hash.startsWith('#project/') ? location.hash.slice(9) : null;
  const project = id && findProject(id);
  if (unmountCase) { unmountCase(); unmountCase = null; }
  if (project) {
    dialog.innerHTML = caseHtml(project);
    if (!dialog.open) dialog.showModal();
    document.documentElement.classList.add('is-reading');
    dialog.scrollTop = 0;
    byId('case-title').focus({ preventScroll: true });
    unmountCase = mountVisuals(dialog);
    document.dispatchEvent(new CustomEvent('caseopen'));
  } else if (dialog.open) {
    dialog.close();
    dialog.innerHTML = '';
    document.documentElement.classList.remove('is-reading');
    openedInPage = false;
    if (afterClose) { afterClose(); afterClose = null; }
  }
}

function closeCase(then) {
  afterClose = typeof then === 'function' ? then : null;
  if (openedInPage) history.back();
  else { history.replaceState(null, '', '#projects'); syncCaseWithUrl(); byId('projects').scrollIntoView(); }
}

function setupCaseStudy() {
  const dialog = byId('case-study');
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#project/"]');
    if (!link) return;
    if (link.hasAttribute('data-replace')) {
      // Moving between case studies keeps Back pointing at the page
      event.preventDefault();
      history.replaceState(null, '', link.getAttribute('href'));
      syncCaseWithUrl();
    } else openedInPage = true;
  });
  dialog.addEventListener('click', event => { if (event.target.closest('[data-close]')) closeCase(); });
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeCase(); });
  window.addEventListener('hashchange', syncCaseWithUrl);
  syncCaseWithUrl();
}
