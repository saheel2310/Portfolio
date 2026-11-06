/**
 * Portfolio Web Application Engine - Saheel Kakaiya
 * Handles dynamic rendering, interactive filters, search, modal case studies, and animations.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderProfileData();
  renderTopMetrics();
  renderSkills();
  renderCertifications();
  renderProjects();
  setupEventListeners();
  setupScrollAnimations();
});

// State management
const state = {
  activeExpFilter: 'all',
  activeDomainFilter: 'all',
  searchQuery: '',
  selectedProject: null,
  theme: localStorage.getItem('theme') || 'dark'
};

// -------------------------------------------------------------
// Theme Management (Dark / Light)
// -------------------------------------------------------------
function initTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  updateThemeIcon();
  
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', state.theme);
      localStorage.setItem('theme', state.theme);
      updateThemeIcon();
    });
  }
}

function updateThemeIcon() {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;
  if (state.theme === 'dark') {
    themeToggle.innerHTML = `
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
      </svg>
      <span class="sr-only">Toggle theme</span>
    `;
  } else {
    themeToggle.innerHTML = `
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
      </svg>
      <span class="sr-only">Toggle theme</span>
    `;
  }
}

// -------------------------------------------------------------
// Profile & Hero Rendering
// -------------------------------------------------------------
function renderProfileData() {
  const p = PORTFOLIO_DATA.profile;
  const nameEl = document.getElementById('hero-name');
  const titleEl = document.getElementById('hero-title');
  const bioEl = document.getElementById('hero-bio');
  const locEl = document.getElementById('hero-location');

  if (nameEl) nameEl.textContent = p.name;
  if (titleEl) titleEl.textContent = p.title;
  if (bioEl) bioEl.textContent = p.summary;
  if (locEl) locEl.textContent = p.location;
}

// -------------------------------------------------------------
// Top Metrics Showcase (6 Key Numbers)
// -------------------------------------------------------------
function renderTopMetrics() {
  const container = document.getElementById('top-metrics-grid');
  if (!container) return;

  const metrics = PORTFOLIO_DATA.profile.topMetrics;
  container.innerHTML = metrics.map((m, idx) => `
    <div class="metric-card glass-panel" style="animation-delay: ${idx * 100}ms">
      <div class="metric-number-glow">${m.value}</div>
      <div class="metric-label">${m.label}</div>
      <div class="metric-sub">${m.sub}</div>
    </div>
  `).join('');
}

// -------------------------------------------------------------
// Projects Grid Rendering & Filtering
// -------------------------------------------------------------
function renderProjectCard(project) {
  return `
    <article class="project-card glass-panel ${project.featured ? 'featured' : ''}" data-id="${project.id}">
      <div class="card-visual">
        <img src="${project.image}" alt="${project.title}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80'" />
        <div class="card-badges">
          <span class="badge company-badge">${project.companyShort}</span>
          <span class="badge metric-pill ${project.badgeType === 'poc-projection' ? 'poc' : 'prod'}">
            ${project.badgeMetric}
          </span>
        </div>
      </div>

      <div class="card-body">
        <div class="card-domain-tags">
          ${project.domain.map(d => `<span class="tag">${d}</span>`).join('')}
        </div>
        
        <h3 class="card-title">${project.title}</h3>
        <p class="card-subtitle">${project.subtitle}</p>
        <p class="card-summary">${project.summary}</p>

        <div class="card-tech-pills">
          ${project.techStack.slice(0, 5).map(t => `<span class="tech-pill">${t}</span>`).join('')}
          ${project.techStack.length > 5 ? `<span class="tech-pill more">+${project.techStack.length - 5}</span>` : ''}
        </div>

        <div class="card-footer">
          <button class="btn btn-primary-outline btn-sm open-modal-btn" onclick="openCaseStudy('${project.id}')">
            <span>Explore Case Study</span>
            <svg class="w-4 h-4 ml-1 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderProjects() {
  const container = document.getElementById('projects-grid');
  if (!container) return;

  const sections = [
    {
      id: 'vwgds',
      title: '1. Volkswagen Group Digital Solutions India (VWGDS)',
      meta: '6 Enterprise Projects + 1 Milestone',
      projects: PORTFOLIO_DATA.projects.filter(p => p.category === 'vwgds')
    },
    {
      id: 'tcs',
      title: '2. Tata Consultancy Services (TCS)',
      meta: '2 GenAI Internship Projects',
      projects: PORTFOLIO_DATA.projects.filter(p => p.category === 'tcs')
    },
    {
      id: 'academic',
      title: '3. Academic & Personal Research',
      meta: '4 Big Data & ML Projects',
      projects: PORTFOLIO_DATA.projects.filter(p => p.category === 'academic')
    }
  ];

  container.innerHTML = sections.map(sec => `
    <div class="portfolio-category-block" style="grid-column: 1 / -1;">
      <div class="category-block-header">
        <h3 class="category-block-title">${sec.title}</h3>
        <span class="category-block-meta">${sec.meta}</span>
      </div>
      <div class="projects-grid">
        ${sec.projects.map(renderProjectCard).join('')}
      </div>
    </div>
  `).join('');
}

window.resetFilters = function() {
  state.activeExpFilter = 'all';
  state.activeDomainFilter = 'all';
  state.searchQuery = '';
  
  const searchInput = document.getElementById('project-search');
  if (searchInput) searchInput.value = '';

  document.querySelectorAll('.filter-pill[data-exp]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.exp === 'all');
  });

  document.querySelectorAll('.filter-pill[data-domain]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.domain === 'all');
  });

  renderProjects();
};

// -------------------------------------------------------------
// Interactive Case Study Modal
// -------------------------------------------------------------
window.openCaseStudy = function(projectId) {
  const project = PORTFOLIO_DATA.projects.find(p => p.id === projectId);
  if (!project) return;

  state.selectedProject = project;
  const modal = document.getElementById('case-study-modal');
  const content = document.getElementById('modal-dynamic-content');
  if (!modal || !content) return;

  const isPoC = project.badgeType === 'poc-projection';

  content.innerHTML = `
    <div class="modal-case-study">
      <!-- Modal Header -->
      <header class="modal-header">
        <div class="modal-meta-bar">
          <span class="badge company-badge large">${project.company}</span>
          <span class="badge metric-pill large ${isPoC ? 'poc' : 'prod'}">
            ${isPoC ? '⚠️ ' : '✅ '}${project.badgeMetric} (${project.metrics.type})
          </span>
        </div>
        <h2 class="modal-title">${project.title}</h2>
        <p class="modal-subtitle">${project.subtitle}</p>
        
        <div class="modal-tags">
          ${project.domain.map(d => `<span class="tag">${d}</span>`).join('')}
        </div>
      </header>

      <!-- Key Impact Alert Box -->
      <div class="impact-alert-box ${isPoC ? 'alert-poc' : 'alert-prod'}">
        <div class="alert-icon">${isPoC ? '💡' : '🚀'}</div>
        <div class="alert-content">
          <h4>${project.metrics.highlight}</h4>
          <p>${isPoC 
            ? 'Note: This represents a rigorously tested Proof-of-Concept projection; real-world volume reduction is subject to live organization deployment.'
            : 'Validated operational metric measured in production environment at scale.'
          }</p>
        </div>
      </div>

      <!-- Problem vs Solution Matrix -->
      <div class="case-study-grid-2col">
        <div class="case-card problem-card">
          <div class="section-badge-icon">🛑 Problem Statement & Bottlenecks</div>
          <p>${project.problemStatement}</p>
        </div>
        <div class="case-card solution-card">
          <div class="section-badge-icon">✨ Developed Solution & Approach</div>
          <p>${project.systemOverview}</p>
        </div>
      </div>

      <!-- Architecture Breakdown -->
      <div class="case-card full-width">
        <div class="section-badge-icon">🏛️ System Architecture & Workflow</div>
        <div class="architecture-specs-grid">
          ${Object.entries(project.architecture).map(([layer, desc]) => `
            <div class="arch-spec-item">
              <span class="arch-layer-name">${formatLayerName(layer)}</span>
              <span class="arch-layer-desc">${desc}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Key Features -->
      <div class="case-card full-width">
        <div class="section-badge-icon">⚡ Key Technical Features & Implementation</div>
        <div class="features-list-grid">
          ${project.keyFeatures.map(feat => `
            <div class="feature-item">
              <div class="feature-item-header">
                <span class="feature-bullet">▸</span>
                <strong>${feat.title}</strong>
              </div>
              <p>${feat.detail}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Technical Challenges & Solutions -->
      ${project.challenges && project.challenges.length ? `
        <div class="case-card full-width">
          <div class="section-badge-icon">🛠️ Engineering Challenges & Overcoming Them</div>
          <div class="challenges-grid">
            ${project.challenges.map(ch => `
              <div class="challenge-item">
                <div class="challenge-block">
                  <span class="challenge-label">Challenge:</span>
                  <p>${ch.challenge}</p>
                </div>
                <div class="solution-block">
                  <span class="solution-label">Solution:</span>
                  <p>${ch.solution}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <!-- Technology Stack -->
      <div class="case-card full-width">
        <div class="section-badge-icon">💻 Complete Technology Stack</div>
        <div class="tech-badge-container">
          ${project.techStack.map(tech => `<span class="tech-badge-detailed">${tech}</span>`).join('')}
        </div>
      </div>

      <!-- Measurable Business Impact & Metrics -->
      <div class="case-card full-width impact-summary-card">
        <div class="section-badge-icon">📈 Measurable Business Impact & Outcomes</div>
        <ul class="impact-bullets-list">
          ${project.metrics.stats.map(stat => `
            <li>
              <span class="check-icon">✓</span>
              <span>${stat}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

function formatLayerName(key) {
  const map = {
    frontend: 'Frontend Presentation',
    backend: 'Backend APIs & Core Logic',
    storage: 'Storage & Network Shares',
    security: 'Security & Access Control',
    deployment: 'Deployment & Web Servers',
    database: 'Database & Relational Model',
    dataPipeline: 'Data ETL Pipeline',
    algorithms: 'Algorithms & Heuristics',
    dataEngine: 'Data Engine & Cleansing',
    mlEngine: 'Machine Learning Model',
    inputLayer: 'Ingestion & Validation',
    reporting: 'Reporting & Compliance',
    application: 'Application Layer',
    automation: 'Automations & Flow Triggers',
    ecosystem: 'Enterprise Cloud Ecosystem',
    reasoningEngine: 'LLM Reasoning & Orchestration',
    contextualRetrieval: 'RAG & Knowledge Retrieval',
    executionEngine: 'Execution Daemon & Bridge',
    automationScripts: 'Hardened Automation Scripts',
    escalationBus: 'Incident Escalation Bus',
    hardware: 'Cryptographic Hardware',
    software: 'Card Management Software',
    protocols: 'Security Protocols',
    governance: 'Governance & SOPs',
    genAiModel: 'Foundation LLM Architecture',
    ragPipeline: 'Retrieval Augmented Pipeline',
    apiBackend: 'RESTful API Services',
    containerization: 'Containerization & Microservices',
    preprocessing: 'Linguistic Preprocessing',
    featureExtraction: 'Feature Vectorization',
    classicalML: 'Statistical Machine Learning',
    deepLearning: 'Deep Sequence Neural Networks',
    presentation: 'Interactive Presentation',
    bigDataLayer: 'Distributed Big Data Engine',
    forecastingModel: 'Sequence Forecasting Model',
    backendMicroservice: 'Enterprise Microservice',
    distributedCompute: 'Distributed Compute Cluster',
    algorithm: 'Data Mining Heuristics',
    noSqlStorage: 'Columnar NoSQL Store',
    cacheLayer: 'In-Memory Cache & Key-Value',
    apiLayer: 'API & Gateway',
    streamingPipeline: 'Real-Time Streaming Engine',
    rlAgent: 'Reinforcement Learning Agent',
    rewardFunction: 'Reward & Penalty Architecture',
    dataProcessing: 'Data Processing & Scaling',
    analyticsEngine: 'Predictive Decision Engine',
    interface: 'Decision Support Interface'
  };
  return map[key] || key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
}

window.closeCaseStudy = function() {
  const modal = document.getElementById('case-study-modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
};

// -------------------------------------------------------------
// Skills & Competencies Rendering
// -------------------------------------------------------------
function renderSkills() {
  const container = document.getElementById('skills-grid');
  if (!container) return;

  const categories = PORTFOLIO_DATA.skills.categories;
  container.innerHTML = categories.map(cat => `
    <div class="skill-category-card glass-panel">
      <div class="category-header">
        <div class="category-icon">${getCategoryIconSvg(cat.icon)}</div>
        <h3 class="category-title">${cat.name}</h3>
      </div>
      <div class="skill-tags">
        ${cat.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

function getCategoryIconSvg(type) {
  const icons = {
    sparkles: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg>`,
    brain: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path></svg>`,
    server: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path></svg>`,
    database: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path></svg>`,
    layout: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"></path></svg>`,
    terminal: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>`
  };
  return icons[type] || icons.sparkles;
}

// -------------------------------------------------------------
// Certifications & Education Rendering
// -------------------------------------------------------------
function renderCertifications() {
  const certContainer = document.getElementById('certifications-list');
  if (certContainer) {
    certContainer.innerHTML = PORTFOLIO_DATA.certifications.map(c => `
      <div class="cert-card glass-panel">
        <div class="cert-badge">${c.type}</div>
        <h4 class="cert-title">${c.title}</h4>
        <div class="cert-issuer">Issued by ${c.issuer} • ${c.date}</div>
      </div>
    `).join('');
  }

  const achieveContainer = document.getElementById('achievements-list');
  if (achieveContainer) {
    achieveContainer.innerHTML = PORTFOLIO_DATA.achievements.map(a => `
      <div class="achievement-card glass-panel">
        <div class="achievement-icon">🏆</div>
        <div class="achievement-body">
          <h4 class="achievement-title">${a.title}</h4>
          <div class="achievement-org">${a.organization}</div>
          <p class="achievement-desc">${a.detail}</p>
        </div>
      </div>
    `).join('');
  }
}

// -------------------------------------------------------------
// Event Listeners (Filters, Search, Modal, Copy)
// -------------------------------------------------------------
function setupEventListeners() {
  // Experience Filter buttons
  document.querySelectorAll('.filter-pill[data-exp]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.filter-pill[data-exp]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.activeExpFilter = btn.dataset.exp;
      renderProjects();
    });
  });

  // Domain Filter buttons
  document.querySelectorAll('.filter-pill[data-domain]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.filter-pill[data-domain]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.activeDomainFilter = btn.dataset.domain;
      renderProjects();
    });
  });

  // Live Search Input with debounce
  const searchInput = document.getElementById('project-search');
  if (searchInput) {
    let timeout = null;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        state.searchQuery = e.target.value;
        renderProjects();
      }, 150);
    });
  }

  // Modal Close on backdrop or close button
  const modal = document.getElementById('case-study-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeCaseStudy);
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeCaseStudy();
      }
    });
  }

  // ESC key to close modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCaseStudy();
    }
  });

  // Copy buttons
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.dataset.copy;
      navigator.clipboard.writeText(text).then(() => {
        showToast(`Copied to clipboard: ${text}`);
      }).catch(() => {
        showToast('Unable to copy', 'error');
      });
    });
  });

  // Mobile navigation toggle
  const mobileNavToggle = document.getElementById('mobile-nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (mobileNavToggle && navLinks) {
    mobileNavToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    // Close nav on clicking a link
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }
}

// -------------------------------------------------------------
// Toast Notifications
// -------------------------------------------------------------
function showToast(message, type = 'success') {
  let toast = document.getElementById('toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notification';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.className = `toast show ${type}`;

  setTimeout(() => {
    toast.className = 'toast';
  }, 3000);
}

// -------------------------------------------------------------
// Smooth Animations on Scroll
// -------------------------------------------------------------
function setupScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}
