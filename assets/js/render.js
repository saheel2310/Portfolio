/** Renders every data-driven section except projects (see projects.js). */
const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const byId = id => document.getElementById(id);
const findProject = id => PORTFOLIO_DATA.projects.find(p => p.id === id);

// Company marks (from Simple Icons), drawn in the text colour so they suit both themes
const LOGOS = {
  vwgds: 'M12 0C5.36 0 0 5.36 0 12S5.36 24 12 24 24 18.64 24 12 18.64 0 12 0M12 1.41C13.2 1.41 14.36 1.63 15.43 2L12.13 9.13C12.09 9.17 12.09 9.26 12 9.26S11.91 9.17 11.87 9.13L8.57 2C9.64 1.63 10.8 1.42 12 1.42M6.9 2.74L10.72 10.97C10.8 11.14 10.89 11.19 11 11.19H13C13.12 11.19 13.2 11.14 13.29 10.97L17.06 2.74C18.64 3.64 20 4.93 20.96 6.47L15.6 16.84C15.56 16.93 15.5 16.97 15.47 16.97C15.39 16.97 15.39 16.89 15.34 16.84L13.29 12.3C13.2 12.13 13.12 12.09 13 12.09H11C10.89 12.09 10.8 12.13 10.71 12.3L8.66 16.84C8.61 16.89 8.62 16.97 8.53 16.97C8.44 16.97 8.44 16.89 8.4 16.84L3 6.47C3.94 4.93 5.32 3.64 6.9 2.74M2.06 8.53L8.23 20.53C8.31 20.7 8.4 20.83 8.62 20.83C8.83 20.83 8.91 20.7 9 20.53L11.87 14.14C11.91 14.06 11.96 14 12 14C12.09 14 12.09 14.1 12.13 14.14L15.04 20.53C15.13 20.7 15.21 20.83 15.43 20.83C15.64 20.83 15.73 20.7 15.81 20.53L22 8.53C22.37 9.6 22.59 10.76 22.59 12C22.54 17.79 17.79 22.59 12 22.59C6.21 22.59 1.46 17.79 1.46 12C1.46 10.8 1.67 9.65 2.06 8.53Z',
  tcs: 'M24 16.262c0-1.305-.522-2.174-1.827-3.088l-1.785-1.24c-.033-.022-.06-.045-.092-.068-.629-.473-.91-.912-.91-1.43 0-.696.567-1.13 1.371-1.13 1.022 0 1.503.477 2.111.477.479 0 .805-.326.805-.804 0-.348-.174-.631-.631-.848-.718-.348-1.503-.48-2.35-.48-.892 0-1.676.262-2.241.697a.984.984 0 0 0 0-.001 3.64 3.64 0 0 0-.326.283l-.008.01c-.65.695-1.19 1.714-1.623 3.145l-.501 1.652c-.893 2.912-2.306 4.304-4.504 4.304-2.415 0-3.938-1.675-3.938-4.153v.026-.025c0-2.468 1.509-4.159 3.69-4.174l.03-.002a4.857 4.857 0 0 1 2.089.457c.282.13.522.174.74.174.1 0 .192-.017.279-.041.362-.103.592-.408.592-.83 0-.326-.196-.653-.653-.87-.827-.414-1.894-.653-3.046-.653-.86 0-1.653.152-2.359.436-2.117.851-3.452 2.886-3.452 5.545l.002-.024-.001.024c0 .931.169 1.783.479 2.536-.452.985-1.143 1.509-2.046 1.509-1.087 0-1.804-.63-1.806-2.06V9.477h2.546c.588 0 .979-.348.979-.848s-.39-.848-.98-.848H2.09V5.563c0-.653-.435-1.088-1.044-1.088C.435 4.475 0 4.911 0 5.563v10.285c0 2.393 1.37 3.655 3.7 3.655.486.001.97-.08 1.43-.24h.005a3.49 3.49 0 0 0 1.81-1.514c1.034 1.117 2.565 1.775 4.48 1.775.999 0 1.868-.195 2.65-.607h.003c1.588-.827 2.72-2.502 3.503-5.068l.457-1.5a2.984 2.984 0 0 1-.162-.234c.308.492.785.953 1.468 1.43l1.631 1.13c.244.17.463.34.668.51.289.322.378.67.378 1.078 0 .935-.74 1.566-1.807 1.566-1.022 0-1.893-.522-2.371-.522s-.806.325-.806.804c0 .348.174.63.632.848.631.304 1.653.566 2.567.566 1.153 0 2.111-.348 2.785-.957a1.59 1.59 0 0 0 .156-.161A3.104 3.104 0 0 0 24 16.262z'
};
const logoHtml = id => LOGOS[id] ? `<svg class="logo logo-${id}" viewBox="${id === 'tcs' ? '0 4 24 16' : '0 0 24 24'}" fill="currentColor" aria-hidden="true"><path d="${LOGOS[id]}"/></svg>` : '';
const companyName = id => (PORTFOLIO_DATA.experience.find(e => e.id === id) || { company: 'Academic & Personal Project' }).company;
const companyHtml = id => `${logoHtml(id)}<span>${escapeHtml(companyName(id))}</span>`;

const chipsHtml = (options, active) => options.map(o =>
  `<button class="chip" type="button" data-value="${o.id}" aria-pressed="${o.id === active}">${escapeHtml(o.label)}</button>`).join('');

/** Wire a chip group so exactly one chip is pressed. */
function bindChips(group, onChange) {
  group.addEventListener('click', event => {
    const chip = event.target.closest('.chip');
    if (!chip) return;
    group.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c === chip));
    onChange(chip.dataset.value);
  });
}

function renderAbout() {
  // How I work: each principle is backed by something a listed project actually does.
  const approach = [
    { title: 'Put guardrails around the clever part', text: 'My IT support agent can only trigger approved scripts, checks its own fix, and hands over to a person after two attempts.', id: 'agentic-ai-it-support' },
    { title: 'Remove the manual step', text: 'Paper forms, ink signatures and scans became one digital flow that takes under 30 seconds per employee.', id: 'pki-acknowledgement-letter' },
    { title: 'Check the numbers before saving them', text: 'Invoice line items are cross-checked against the parsed total before anything reaches the database.', id: 'gst-invoice-processing' }
  ];
  byId('approach').innerHTML = approach.map(a => `
    <article data-reveal>
      <h3>${escapeHtml(a.title)}</h3>
      <p>${escapeHtml(a.text)}</p>
      <a class="text-link" href="#project/${a.id}">${escapeHtml(findProject(a.id).title)}</a>
    </article>`).join('');

  byId('metrics').innerHTML = PORTFOLIO_DATA.profile.topMetrics.map(m => `
    <div class="metric" data-reveal>
      <dt>${escapeHtml(m.label)}</dt>
      <dd class="metric-value" data-count="${escapeHtml(m.value)}">${escapeHtml(m.value)}</dd>
      <dd class="metric-sub">${escapeHtml(m.sub)}</dd>
    </div>`).join('');

  renderJourney();
}

/** Timeline drawn to scale. Only items with real dates are placed on it. */
function renderJourney() {
  const { education } = PORTFOLIO_DATA.profile;
  const months = ym => { const [y, m] = ym.split('-').map(Number); return y * 12 + m - 1; };
  const stops = [
    { start: education.start, end: education.end, title: 'B.Tech, Computer Science Engineering', sub: 'MIT World Peace University', when: education.timeline },
    ...PORTFOLIO_DATA.experience.filter(e => e.start && e.end).map(e => ({ start: e.start, end: e.end, title: e.role, sub: e.company, id: e.id, when: e.period }))
  ].sort((a, b) => a.start.localeCompare(b.start));
  const firstYear = Math.min(...stops.map(s => +s.start.slice(0, 4)));
  const lastYear = Math.max(...stops.map(s => +s.end.slice(0, 4))) + 1;
  const from = firstYear * 12, span = (lastYear - firstYear) * 12;
  const years = Array.from({ length: lastYear - firstYear }, (_, i) => firstYear + i);
  byId('journey').innerHTML = `
    <h3 class="journey-title">Timeline</h3>
    <div class="journey-years" aria-hidden="true">${years.map(y => `<span>${y}</span>`).join('')}</div>
    <ol class="journey-rows">${stops.map(s => {
      const left = (months(s.start) - from) / span * 100;
      const width = (months(s.end) - months(s.start) + 1) / span * 100;
      return `<li class="${left > 55 ? 'is-late' : ''}" style="--left:${left.toFixed(2)}%;--right:${(100 - left - width).toFixed(2)}%;--width:${width.toFixed(2)}%">
        <span class="journey-bar" aria-hidden="true"></span>
        <p class="journey-label"><strong>${escapeHtml(s.title)}</strong><span class="company">${logoHtml(s.id)}<span>${escapeHtml(s.sub)}</span></span><span>${escapeHtml(s.when)}</span></p>
      </li>`;
    }).join('')}</ol>`;
}

function renderExperience() {
  byId('experience-list').innerHTML = PORTFOLIO_DATA.experience.map((job, i) => {
    const projects = PORTFOLIO_DATA.projects.filter(p => p.category === job.id && p.id !== (job.milestone && job.milestone.projectId));
    const facts = [job.period, job.location, job.scope].filter(Boolean);
    const m = job.milestone;
    return `
    <article class="job">
      <h3 class="job-heading">
        <button class="job-toggle" type="button" aria-expanded="${i === 0}" aria-controls="job-${job.id}">
          <span class="job-name">${companyHtml(job.id)}</span>
          <span class="job-role">${escapeHtml(job.role)}</span>
          <span class="job-facts">${facts.map(f => `<span>${escapeHtml(f)}</span>`).join('')}</span>
          <span class="plus" aria-hidden="true"></span>
        </button>
      </h3>
      <div class="job-body" id="job-${job.id}"${i === 0 ? '' : ' inert'}>
        <div class="job-clip"><div class="job-content">
          <ul class="job-highlights">${job.highlights.map(h => `<li>${escapeHtml(h)}</li>`).join('')}</ul>
          <div class="job-projects">
            <h4>Projects</h4>
            <ul>${projects.map(p => `<li><a href="#project/${p.id}"><span>${escapeHtml(p.title)}</span><span>${escapeHtml(p.badgeMetric)}</span></a></li>`).join('')}</ul>
          </div>
          ${m ? `<section class="milestone">
            <div>
              <p class="milestone-label">${escapeHtml(m.label)}</p>
              <h4>${escapeHtml(m.title)}</h4>
              <p>${escapeHtml(m.text)}</p>
              <a class="text-link" href="#project/${m.projectId}">Read the case study</a>
            </div>
            <dl>${m.stats.map(s => `<div><dt>${escapeHtml(s.label)}</dt><dd>${escapeHtml(s.value)}</dd></div>`).join('')}</dl>
          </section>` : ''}
        </div></div>
      </div>
    </article>`;
  }).join('');

  byId('experience-list').addEventListener('click', event => {
    const toggle = event.target.closest('.job-toggle');
    if (!toggle) return;
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', open);
    byId(toggle.getAttribute('aria-controls')).inert = !open;
  });
}

function renderSkills() {
  const { categories } = PORTFOLIO_DATA.skills;
  const slug = name => name.toLowerCase().replace(/[^a-z]+/g, '-');
  const searchable = PORTFOLIO_DATA.projects.map(p => ({
    project: p,
    text: [...p.techStack, ...p.domain, ...Object.values(p.architecture), ...p.keyFeatures.flatMap(f => [f.title, f.detail])].join(' | ')
  }));
  const usedIn = skill => {
    const pattern = new RegExp(skill.match || skill.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    return searchable.filter(s => pattern.test(s.text)).map(s => s.project);
  };

  byId('skills-filter').innerHTML = chipsHtml([{ id: 'all', label: 'All' }, ...categories.map(c => ({ id: slug(c.name), label: c.name }))], 'all');
  byId('skills-rows').innerHTML = categories.map(c => `
    <section class="directory-row" data-category="${slug(c.name)}">
      <h3>${escapeHtml(c.name)}</h3>
      <ul>${c.skills.map(s => `<li><button class="skill" type="button" aria-pressed="false" data-skill="${escapeHtml(s.name)}">${escapeHtml(s.name)}</button></li>`).join('')}</ul>
    </section>`).join('');

  const all = categories.flatMap(c => c.skills);
  const panel = byId('skills-panel');
  const home = panel.parentElement;
  const narrow = matchMedia('(max-width: 47.99rem)');
  // Beside the list on wide screens; directly under the chosen skill's row on narrow ones
  const place = () => {
    const pressed = document.querySelector('.skill[aria-pressed="true"]');
    (narrow.matches && pressed ? pressed.closest('.directory-row') : home).append(panel);
  };
  narrow.addEventListener('change', place);
  const show = name => {
    const projects = usedIn(all.find(s => s.name === name));
    document.querySelectorAll('.skill').forEach(b => b.setAttribute('aria-pressed', b.dataset.skill === name));
    panel.innerHTML = `
      <h3>${escapeHtml(name)}</h3>
      ${projects.length
        ? `<p>Used in ${projects.length} ${projects.length === 1 ? 'project' : 'projects'}</p>
           <ul>${projects.map(p => `<li><a href="#project/${p.id}">${escapeHtml(p.title)}<span>${escapeHtml(companyName(p.category))}</span></a></li>`).join('')}</ul>`
        : '<p>Not tied to one of the case studies here.</p>'}`;
    place();
  };
  byId('skills-rows').addEventListener('click', event => {
    const skill = event.target.closest('.skill');
    if (skill) show(skill.dataset.skill);
  });
  bindChips(byId('skills-filter'), value => {
    document.querySelectorAll('.directory-row').forEach(row => { row.hidden = value !== 'all' && row.dataset.category !== value; });
  });
  show('Python');
}

function renderCredentials() {
  const { education } = PORTFOLIO_DATA.profile;
  byId('credentials-body').innerHTML = `
    <div class="section-head"><h2 data-reveal>Education</h2></div>
    <div class="degree" data-reveal>
      <p class="degree-title">${escapeHtml(education.degree)}</p>
      <dl>
        <div><dt>University</dt><dd>${escapeHtml(education.institution)}</dd></div>
        <div><dt>Dates</dt><dd>${escapeHtml(education.timeline)}</dd></div>
        <div><dt>CGPA</dt><dd>${escapeHtml(education.cgpa)}</dd></div>
      </dl>
    </div>
    <div class="credential-columns">
      <section>
        <h3>Certifications</h3>
        <ul class="cert-list">${PORTFOLIO_DATA.certifications.map(c => `
          <li data-reveal><strong>${escapeHtml(c.title)}</strong><span>${escapeHtml(c.issuer)}</span><span>${escapeHtml(c.type)}, ${escapeHtml(c.date)}</span></li>`).join('')}</ul>
      </section>
      <section>
        <h3>Achievements</h3>
        <ul class="achievement-list">${PORTFOLIO_DATA.achievements.map(a => `
          <li data-reveal><strong>${escapeHtml(a.title)}</strong><span>${escapeHtml(a.organization)}</span><p>${escapeHtml(a.detail)}</p></li>`).join('')}</ul>
      </section>
    </div>`;
}
