/**
 * Complete Project Portfolio Data - Saheel Kakaiya
 * 13 Enterprise, AI & Big Data Projects + 1 Enterprise Organizational Milestone
 */

const PORTFOLIO_DATA = {
  profile: {
    name: "Saheel Kakaiya",
    title: "AI & Data Science Engineer | Full-Stack & GenAI Developer",
    location: "Pune, Maharashtra, India",
    email: "saheelkakaiya23@gmail.com",
    phone: "+91 9892520137",
    linkedin: "https://www.linkedin.com/in/saheel-kakaiya2310/",
    github: "https://github.com/saheel2310",
    resume: "assets/resume/Saheel_Kakaiya_Resume.pdf",
    summary: "Computer Science Engineering graduate specializing in AI & Data Science with hands-on enterprise experience at Volkswagen Group Digital Solutions India (VWGDS) and Tata Consultancy Services (TCS). Proven track record architecting agentic AI systems, enterprise full-stack workflows, scalable machine learning forecasting models (98% accuracy), low-latency graph algorithms (<200ms), and distributed data pipelines.",
    education: {
      degree: "B.Tech in Computer Science Engineering (Artificial Intelligence & Data Science)",
      institution: "MIT World Peace University — Pune, Maharashtra",
      timeline: "Aug. 2022 – July 2026",
      start: "2022-08",
      end: "2026-07",
      cgpa: "7.14 / 10.0"
    },
    topMetrics: [
      { value: "3,000+", label: "PKI Smart Cards", sub: "Enterprise authentication across 3 office locations with 0 defects" },
      { value: "98%", label: "Forecasting Accuracy", sub: "XGBoost operational ticket forecasting model evaluation" },
      { value: "<200 ms", label: "Route Computation", sub: "A* indoor pathfinding across 3 buildings & 8 floors" },
      { value: "5,000+", label: "GST Invoices Processed", sub: "GenAI + RAG extraction pipeline with 98% accuracy" },
      { value: "81%–90%", label: "Projected Ticket Reduction", sub: "Agentic AI automated troubleshooting for Teams & Outlook" },
      { value: "13+", label: "Production & AI Projects", sub: "Spanning Enterprise Systems, GenAI, ML & Big Data" }
    ]
  },

  // Leave period, start, end or location as "" to hide them. start/end use "YYYY-MM"
  // and place the role on the timeline in the About section.
  experience: [
    {
      id: "vwgds",
      company: "Volkswagen Group Digital Solutions India",
      role: "Software Development Engineer (SDE) Intern",
      period: "Mar 2026 – Aug 2026",
      start: "2026-03",
      end: "2026-08",
      location: "Pune, Maharashtra",
      scope: "6 Projects + 1 Enterprise Milestone",
      highlights: [
        "Architected and delivered 6 enterprise-grade applications solving critical IT operations, indoor logistics, security acknowledgements, and asset lifecycle management bottlenecks.",
        "Designed and evaluated an autonomous Agentic AI IT Support prototype with Azure OpenAI, LangGraph, and PowerShell for automated Teams & Outlook self-healing.",
        "Built an ML workload forecasting system using XGBoost achieving 98% forecasting accuracy for IT ticket surges and capacity planning.",
        "Developed graph-based indoor wayfinding across 3 office buildings and 8 floors with sub-200ms path computation using the A* algorithm.",
        "Streamlined hardware reconciliation and inventory allocation pipelines with automated cross-matching and FIFO algorithms."
      ],
      milestone: {
        projectId: "pki-card-rebranding",
        label: "Enterprise Security Milestone",
        title: "PKI Smart Card Rebranding & Provisioning",
        text: "Participated in an intensive enterprise-wide PKI smart card reconfiguration and validation initiative for employee digital identity and authentication across 3 office locations over 4 months.",
        stats: [
          { value: "3,000+", label: "PKI Smart Cards Provisioned" },
          { value: "3", label: "Office Locations Covered" },
          { value: "160+", label: "Peak Cards / 4hr Session" },
          { value: "0", label: "Reported Defects / Issues" }
        ]
      }
    },
    {
      id: "tcs",
      company: "Tata Consultancy Services",
      role: "Project Intern",
      period: "June 2025 – Dec 2025",
      start: "2025-06",
      end: "2025-12",
      location: "Pune, Maharashtra",
      scope: "2 GenAI Internship Projects",
      highlights: [
        "Designed and deployed production-grade GenAI pipelines for enterprise document intelligence and structured data extraction utilizing Google Gemini API and LangChain RAG.",
        "Processed over 5,000+ complex GST tax invoices, reaching 98% field extraction accuracy and demonstrating a projected 70% reduction in manual clerical effort.",
        "Benchmarked classical NLP (TF-IDF, Naive Bayes, Random Forest) vs. deep sequence LSTM neural networks in TensorFlow/Keras across 150,000+ customer feedback records.",
        "Constructed containerized REST APIs with Python, FastAPI, and Flask deployed with Docker and PostgreSQL relational stores."
      ]
    }
  ],

  // Large showcases, in display order. Every other project appears in the index below them.
  showcase: ["agentic-ai-it-support", "smart-indoor-navigation", "midva-tokenizer", "gst-invoice-processing", "operational-analytics-fte"],

  // Domain filters: each groups the finer-grained domain tags used on projects.
  domainFilters: [
    { id: "genai", label: "GenAI & Agents", domains: ["Agentic AI", "GenAI", "RAG"] },
    { id: "ml", label: "Machine Learning", domains: ["Machine Learning", "Deep Learning", "NLP", "Reinforcement Learning", "Data Science"] },
    { id: "fullstack", label: "Full-Stack", domains: ["Full-Stack"] },
    { id: "data", label: "Data & Algorithms", domains: ["Big Data", "Data Engineering", "Algorithms", "Graph Theory"] },
    { id: "enterprise", label: "Enterprise & Security", domains: ["Enterprise Systems", "Enterprise Security", "Security", "Power Platform", "Identity Management"] }
  ],

  projects: [
    // =========================================================================
    // SECTION 1: VOLKSWAGEN GROUP DIGITAL SOLUTIONS INDIA (VWGDS) - 6 Projects + 1 Activity
    // =========================================================================
    {
      id: "pki-acknowledgement-letter",
      title: "PKI Acknowledgement Letter System",
      subtitle: "Enterprise Digital Signature & Document Management Workflow",
      company: "Volkswagen Group Digital Solutions India",
      companyShort: "VWGDS",
      category: "vwgds",
      domain: ["Full-Stack", "Enterprise Systems", "Security"],
      badgeMetric: "3,000+ Cards Supported",
      badgeType: "production",
      summary: "A secure full-stack enterprise web application developed to replace paper-based signing, scanning, and emailing with a 100% digital PKI smart card acknowledgement and archival workflow.",
      problemStatement: "The legacy PKI smart card issuance required Registration Authority (RA) officers to manually collect physical ink signatures from employees, scan paper forms, email copies, and file physical records. This manual loop created administrative backlogs, paper waste, and significant audit-retrieval latency across office locations.",
      systemOverview: "Built an end-to-end digital workflow where RA officers retrieve employee profiles via automated lookup, capture full-screen digital signatures on touch/mouse devices, dynamically generate watermarked PDF acknowledgement letters, and securely commit signed PDFs directly to internal Windows SMB network shares under role-based access control.",
      architecture: {
        frontend: "React.js, Vite, HTML5 Canvas Signature Pad, Tailwind CSS",
        backend: "Node.js, Express.js REST APIs, PDFKit / PDF generation engine",
        storage: "Internal Windows SMB Network Share, JSON/JSONL metadata ledger",
        security: "JWT Authentication, Role-Based Access Control (RBAC), TLS",
        deployment: "Windows Server / IIS environment within internal corporate intranet"
      },
      keyFeatures: [
        { title: "Automated Employee Lookup", detail: "Instantly auto-populates employee details from directory data, eliminating manual typographical errors." },
        { title: "Full-Screen Digital Signature Pad", detail: "Responsive canvas interface enabling precise vector-based signature capture on desktop and mobile/touch devices." },
        { title: "Dynamic PDF Generation & SMB Storage", detail: "Composes tamper-evident PDF acknowledgement receipts and stores them instantly onto protected Windows SMB shares." },
        { title: "JWT-based Role-Based Access Control", detail: "Ensures only authorized RA officers and security administrators can generate, sign, and view records." },
        { title: "Audit & Record Retrieval Dashboard", detail: "Searchable admin interface enabling instant retrieval of signed acknowledgements by Employee ID or Date." }
      ],
      techStack: ["React.js", "Vite", "JavaScript", "Node.js", "Express.js", "JWT", "SMB Network Share", "PDF Generation", "CSS3", "IIS"],
      challenges: [
        { challenge: "Enterprise SMB Share Connectivity", solution: "Configured secure Windows network share protocol handlers in Node.js to stream generated PDFs directly to authenticated internal file servers without storing sensitive artifacts on intermediate web tiers." },
        { challenge: "Responsive High-Fidelity Signature Capture", solution: "Engineered high-resolution canvas smoothing algorithms to ensure signature legality and legibility across diverse touch and stylus hardware." }
      ],
      contribution: [
        "Designed and built the React.js client interface with full-screen signature capture canvas.",
        "Developed Express.js backend endpoints for employee lookup, JWT authentication, and PDF document composition.",
        "Configured network-share SMB streaming protocols to commit files directly to secure Windows file servers.",
        "Built administrative audit lookup tables with pagination and fast multi-parameter filtering."
      ],
      // Add { label, url } entries to show repository or live demo links
      links: [],
      metrics: {
        highlight: "100% Paperless Workflow",
        type: "Measured Production Impact",
        stats: [
          "Eliminated manual printing, scanning, physical signing, and email dispatches entirely.",
          "Reduced acknowledgement processing time per employee from minutes to under 30 seconds.",
          "Secured centralized storage on internal SMB shares with zero lost records.",
          "Directly supported enterprise-wide PKI smart card rollouts across multiple facilities."
        ]
      }
    },

    {
      id: "smart-indoor-navigation",
      title: "Smart Indoor Navigation System",
      subtitle: "Multi-Building Floorplan Digitization & A* Graph Pathfinding Engine",
      company: "Volkswagen Group Digital Solutions India",
      companyShort: "VWGDS",
      category: "vwgds",
      domain: ["Full-Stack", "Algorithms", "Graph Theory"],
      badgeMetric: "<200ms Path Computation",
      badgeType: "production",
      summary: "A high-performance indoor navigation platform spanning 3 office buildings and 8 floors, converting architectural floorplans into weighted graphs with sub-200ms A* shortest-path routing.",
      problemStatement: "Navigating large multi-building enterprise campuses with hundreds of conference rooms, meeting pods, and desk clusters previously relied on static wall maps or verbal directions. Visitors, contractors, and new employees frequently experienced delays locating meeting rooms and emergency exits.",
      systemOverview: "Engineered an end-to-end spatial navigation platform that digitized complex CAD floorplans into connected navigation graphs. Implemented a tailored A* pathfinding algorithm that accounts for corridors, elevators, and stairs across 3 buildings and 8 floors with sub-200ms route calculations and a responsive interactive web map UI.",
      architecture: {
        frontend: "React.js, Interactive SVG/Canvas Floorplan Viewer, State Management",
        backend: "Node.js, Express.js REST APIs, Graph Routing Microservice",
        database: "PostgreSQL with Prisma ORM (spatial waypoint nodes & weighted edges)",
        dataPipeline: "Python scripts for parsing CAD/blueprint floorplans into topological graph matrices",
        algorithms: "Heuristic A* Shortest Path with multi-floor stair/elevator vertical edge weights"
      },
      keyFeatures: [
        { title: "Multi-Building & Multi-Floor Topology", detail: "Seamlessly routes navigation trajectories across 3 interconnected office buildings and 8 vertical floors." },
        { title: "Sub-200ms A* Pathfinding", detail: "Optimized graph heuristics compute turn-by-turn navigation paths in less than 200 milliseconds." },
        { title: "Dynamic Waypoint Search", detail: "Predictive search index allowing users to find meeting rooms, workstations, cafeteria, and emergency exits." },
        { title: "Automated Blueprint Ingestion", detail: "Python-driven data pipeline transforming vector floorplan assets into node-edge JSON schemas." }
      ],
      techStack: ["React.js", "Node.js", "Express.js", "Prisma ORM", "PostgreSQL", "Python", "A* Algorithm", "Graph Theory", "REST APIs"],
      challenges: [
        { challenge: "Vertical Transitions (Stairs vs. Elevators)", solution: "Modeled 3D graph connections using weighted vertical transition nodes with configurable penalty costs to prioritize accessible elevator routes or faster staircase transitions." },
        { challenge: "Vector Map Performance on Low-End Devices", solution: "Implemented viewport culling and level-of-detail rendering in React to render 8 complex floor schematics smoothly at 60 FPS." }
      ],
      contribution: [
        "Formulated the graph data model representing spatial waypoints, obstacles, corridors, and vertical transition portals.",
        "Implemented and benchmarked the A* search algorithm in Node.js, tuning heuristics for multi-floor transitions.",
        "Built Python parsing scripts to extract architectural coordinates from raw blueprint diagrams.",
        "Created the interactive React floorplan viewer with animated route overlays and responsive controls."
      ],
      // Add { label, url } entries to show repository or live demo links
      links: [],
      metrics: {
        highlight: "<200 ms Across 8 Floors",
        type: "Measured Production Impact",
        stats: [
          "Covers 3 corporate buildings and 8 distinct floor levels in a single unified graph model.",
          "Sub-200 millisecond pathfinding latency from query trigger to visual route render.",
          "Drastically eliminated dependence on physical floor layouts and hallway confusion.",
          "Seamless onboarding utility for hundreds of visitors and newly joined employees."
        ]
      }
    },

    {
      id: "operational-analytics-fte",
      title: "Operational Analytics & FTE Forecasting System",
      subtitle: "Machine Learning Workload Forecasting & Capacity Planning Platform",
      company: "Volkswagen Group Digital Solutions India",
      companyShort: "VWGDS",
      category: "vwgds",
      domain: ["Machine Learning", "Full-Stack", "Data Science"],
      badgeMetric: "98% Forecast Accuracy",
      badgeType: "production",
      summary: "An enterprise analytics and predictive modeling system that processes thousands of IT service tickets to project ticket volume surges and calculate exact Full-Time Equivalent (FTE) workforce needs with 98% accuracy.",
      problemStatement: "IT service management teams tracked operational tickets and equipment requisitions across disjointed, multi-sheet Excel files. Lack of historical consolidation made it impossible to predict cyclical workload spikes or justify staffing requirements, leading to ticket bottlenecks and overtime burnout.",
      systemOverview: "Built an automated ingestion pipeline that cleans and aggregates multi-source Excel datasets into a normalized analytics store. Engineered an XGBoost time-series regression model utilizing temporal lag and seasonal features to forecast monthly ticket volumes and convert workload projections into precise FTE workforce allocation metrics.",
      architecture: {
        frontend: "React.js, Vite, Recharts Data Visualization, Tailwind CSS",
        backend: "FastAPI (Python 3), Uvicorn Asynchronous Gateway, REST Endpoints",
        dataEngine: "Pandas & NumPy for data cleansing, feature extraction, and ETL",
        mlEngine: "XGBoost Regressor with seasonal decomposition, lag features, and cross-validation",
        inputLayer: "Automated Excel / CSV multipart upload parser with schema validation"
      },
      keyFeatures: [
        { title: "XGBoost Ticket Volume Forecasting", detail: "Predictive model achieving 98% accuracy by learning seasonal demand cycles and ticket velocity." },
        { title: "Automated FTE Workforce Calculator", detail: "Translates predicted ticket volumes into exact Full-Time Equivalent staffing recommendations based on SLA velocity." },
        { title: "Automated Excel Ingestion Pipeline", detail: "Replaces manual copy-paste spreadsheet consolidation with automated schema-validating upload pipelines." },
        { title: "Interactive Operational Dashboards", detail: "Dynamic Recharts visualizations for ticket aging, category breakdown, backlog trends, and requisition fulfillment." }
      ],
      techStack: ["React.js", "Vite", "Python", "FastAPI", "Pandas", "XGBoost", "Recharts", "Tailwind CSS", "Uvicorn", "Excel"],
      challenges: [
        { challenge: "Inconsistent Historical Excel Formatting", solution: "Built an intelligent Pandas ingestion engine with fuzzy column mapping and anomaly sanitization to handle variations in legacy operational spreadsheets." },
        { challenge: "Seasonality & Spike Handling", solution: "Incorporated engineered lag features (t-1, t-7, t-30) and calendar seasonality indicators (quarter-end, holiday periods) to eliminate forecast skew." }
      ],
      contribution: [
        "Built the automated FastAPI file-upload and Pandas ETL pipeline to ingest heterogeneous Excel spreadsheets.",
        "Engineered time-series features (lags t-1, t-7, t-30, rolling standard deviations, day-of-week, quarter-end flags).",
        "Trained, tuned, and evaluated the XGBoost regression model, achieving a 98% forecasting accuracy score.",
        "Developed the FTE mathematical conversion logic and built the React.js dashboard with interactive Recharts components."
      ],
      // Add { label, url } entries to show repository or live demo links
      links: [],
      metrics: {
        highlight: "98% Forecasting Accuracy",
        type: "Measured Model Evaluation",
        stats: [
          "Achieved 98% ticket volume prediction accuracy against historical test splits.",
          "Consolidated dozens of disparate Excel files into a single real-time intelligence hub.",
          "Empowered IT leadership with data-backed staffing justifications and proactive hiring schedules.",
          "Eliminated hours of weekly manual reporting for the IT Asset & Operations teams."
        ]
      }
    },

    {
      id: "it-asset-reconciliation",
      title: "IT Asset Reconciliation Platform",
      subtitle: "Automated Cross-System Discrepancy Detection & FIFO Inventory Allocation",
      company: "Volkswagen Group Digital Solutions India",
      companyShort: "VWGDS",
      category: "vwgds",
      domain: ["Full-Stack", "Data Engineering", "Enterprise Systems"],
      badgeMetric: "Audit-Ready Automation",
      badgeType: "production",
      summary: "A robust enterprise reconciliation application that automates cross-matching between IT inventory and HR employee directories, identifying asset ghost records, duplicate serials, and applying FIFO stock allocation.",
      problemStatement: "Organizations managing tens of thousands of hardware assets across locations frequently encounter discrepancies between physical inventory logs, Active Directory, and procurement spreadsheets. Manual VLOOKUP comparisons were error-prone, consumed hundreds of employee hours, and created serious compliance audit risks.",
      systemOverview: "Constructed an automated Python and FastAPI processing engine with a modern React dashboard that matches multi-gigabyte hardware datasets against employee rosters. Automatically flags duplicate serials, departed employee assignments, unallocated stock, and applies First-In, First-Out (FIFO) stock allocation rules for upcoming replacement cycles.",
      architecture: {
        frontend: "React.js, Vite, Axios, Tailwind CSS, Interactive Filter Grid",
        backend: "Python, FastAPI, Uvicorn, RESTful Reconciliation APIs",
        dataEngine: "Pandas high-throughput reconciliation matrix, Pytest test suite",
        reporting: "Automated Excel/CSV discrepancy report generator with highlight formatting"
      },
      keyFeatures: [
        { title: "Multi-Source Automated Cross-Matching", detail: "Compares IT asset ledgers against HR master data to pinpoint mismatches in seconds." },
        { title: "Intelligent Discrepancy Categorization", detail: "Automatically detects duplicate serial numbers, orphan machines, departed employee holdings, and invalid roles." },
        { title: "FIFO Stock Allocation Algorithm", detail: "Implements First-In, First-Out allocation recommendations to optimize inventory shelf-life and warranty usage." },
        { title: "One-Click Audit Reporting", detail: "Exports formatted, categorized discrepancy reports ready for IT compliance and financial audit committees." }
      ],
      techStack: ["React.js", "Vite", "Python", "FastAPI", "Pandas", "Axios", "Tailwind CSS", "Uvicorn", "Pytest", "Excel"],
      challenges: [
        { challenge: "Reconciling Large Fuzzy Datasets", solution: "Optimized vectorized Pandas joins and fuzzy string matching for employee names and organizational units, reducing reconciliation runtimes from hours of manual spreadsheet work to seconds." },
        { challenge: "Strict Audit Data Integrity", solution: "Implemented comprehensive Pytest test suites validating edge cases (e.g., transfers, contractor tags, serial collisions) to guarantee zero false discrepancy flags." }
      ],
      contribution: [
        "Architected the reconciliation logic using vectorized Pandas joins and fuzzy string matching.",
        "Implemented the FIFO inventory prioritization algorithm to maximize equipment warranty utilization.",
        "Developed FastAPI backend endpoints and automated report export routines.",
        "Created the React frontend with dynamic discrepancy filtering, summary metric cards, and responsive tables.",
        "Wrote extensive unit and integration tests using Pytest to guarantee zero false positives in audit reports."
      ],
      // Add { label, url } entries to show repository or live demo links
      links: [],
      metrics: {
        highlight: "100% Automated Discrepancy Auditing",
        type: "Measured Production Impact",
        stats: [
          "Eliminated recurring manual Excel VLOOKUP reconciliations across department teams.",
          "Identified ghost assets and unreturned hardware with zero manual oversight.",
          "Guaranteed audit readiness for enterprise hardware compliance standards.",
          "Enforced algorithmic FIFO stock allocation to prevent asset aging in storage."
        ]
      }
    },

    {
      id: "laptop-replacement-portal",
      title: "Laptop Asset Replacement Booking Portal",
      subtitle: "Microsoft Power Platform Self-Service Scheduling & Workflow Engine",
      company: "Volkswagen Group Digital Solutions India",
      companyShort: "VWGDS",
      category: "vwgds",
      domain: ["Power Platform", "Enterprise Systems", "Cloud"],
      badgeMetric: "Up to 24 Appts/Day",
      badgeType: "production",
      summary: "A Microsoft Power Apps and SharePoint enterprise portal enabling thousands of employees to self-schedule laptop replacements across 12 daily time slots with real-time concurrency control and duplicate prevention.",
      problemStatement: "Scheduling periodic corporate laptop upgrades across multiple office hubs was coordinated manually via email exchanges and ad-hoc spreadsheets. This caused double-bookings, long IT counter queues, lost appointment slots, and excessive back-and-forth communication between IT technicians and staff.",
      systemOverview: "Designed an intuitive Microsoft Power Apps Canvas application backed by SharePoint Online Lists and Power Automate workflows. The portal validates employee eligibility via Office 365, filters locations, checks slot capacity (12 slots/day, 2 bookings/slot), prevents double-booking, and triggers automated email confirmations and status tracking.",
      architecture: {
        application: "Microsoft Power Apps Canvas App (Responsive Mobile & Desktop layouts)",
        database: "SharePoint Online Lists & Microsoft Lists with indexed relational schemas",
        automation: "Power Automate Cloud Flows for availability locking, reminders & cancellations",
        ecosystem: "Microsoft 365, Azure Active Directory / Entra ID for employee lookup"
      },
      keyFeatures: [
        { title: "Role & Location-Based Availability", detail: "Hierarchical validation checks office location first, then active date windows, and finally slot availability." },
        { title: "Strict Concurrency & Slot Locking", detail: "Enforces a strict 2-laptop capacity across 12 daily slots (up to 24 appointments/day) to prevent IT congestion." },
        { title: "Self-Service Rescheduling & Cancellation", detail: "Enables employees to modify appointments independently while immediately returning slots to the available pool." },
        { title: "Live IT Administrative Console", detail: "Provides IT asset coordinators real-time status visibility across Pending, Replaced, Not Replaced, and Cancelled states." }
      ],
      techStack: ["Microsoft Power Apps", "SharePoint Online", "Microsoft Lists", "Power Automate", "Microsoft 365", "Office 365 Users Connector"],
      challenges: [
        { challenge: "Race Conditions on Slot Selection", solution: "Configured transactional SharePoint list query patch logic with immediate status-locking flags in Power Automate to prevent simultaneous double-booking of the last available slot." },
        { challenge: "Non-Technical User Adoption", solution: "Crafted a guided step-by-step wizard UI in Power Apps that automatically pulls employee metadata and presents only actionable open calendar slots." }
      ],
      contribution: [
        "Designed and built the Power Apps Canvas interface with multi-step booking logic and validation guards.",
        "Structured SharePoint Online lists with relational lookups and index optimization for rapid querying.",
        "Implemented Power Automate flows for dynamic slot verification, email notifications, and automated status transitions.",
        "Built the administrative management screen for IT technicians to update equipment replacement outcomes."
      ],
      // Add { label, url } entries to show repository or live demo links
      links: [],
      metrics: {
        highlight: "Up to 24 Appointments / Day / Site",
        type: "Measured Production Impact",
        stats: [
          "Accommodates up to 24 scheduled replacements daily across 12 precisely managed 2-person slots.",
          "100% elimination of double-booked replacement appointments.",
          "Reduced technician idle time and counter queue wait times by over 80%.",
          "Automated instant email confirmation and calendar invites via Power Automate."
        ]
      }
    },

    {
      id: "agentic-ai-it-support",
      title: "Agentic AI IT Support System",
      subtitle: "Autonomous L1 Remediation with LangGraph, Azure OpenAI & PowerShell",
      company: "Volkswagen Group Digital Solutions India",
      companyShort: "VWGDS",
      category: "vwgds",
      domain: ["Agentic AI", "GenAI", "Automation"],
      badgeMetric: "81%–90% Projected Ticket Drop",
      badgeType: "poc-projection",
      summary: "An autonomous agentic AI proof-of-concept that interprets IT support complaints for Teams and Outlook, plans multi-step remediation actions, and executes verified PowerShell scripts to fix issues autonomously.",
      problemStatement: "Over 800 to 1,000 monthly IT helpdesk tickets at large enterprise hubs stem from routine desktop application problems—such as frozen Teams processes, corrupted Outlook caches, credential locks, and stuck background services. L1 human agents spend hundreds of hours performing the exact same repetitive checks.",
      systemOverview: "Pioneered an autonomous troubleshooting agent using LangGraph and Azure OpenAI. When an employee reports an issue, the agent retrieves contextual knowledge via RAG, reasons over diagnostic state, and executes pre-authorized Python and PowerShell automation scripts (process checks, cache flushes, controlled restarts). The system verifies resolution before closing or escalating.",
      architecture: {
        reasoningEngine: "Azure OpenAI (GPT-4o), LangChain, LangGraph state-machine workflow",
        contextualRetrieval: "Retrieval-Augmented Generation (RAG) over IT knowledge bases & SOPs",
        executionEngine: "FastAPI orchestration daemon communicating with controlled client execution scripts",
        automationScripts: "Hardened PowerShell & Python scripts for process querying, cache pruning, and service restarts",
        escalationBus: "Automated ITSM ticket creation pipeline when automated remediation does not resolve the state"
      },
      keyFeatures: [
        { title: "Autonomous Decision Graphs", detail: "LangGraph state machine defines deterministic guardrails around LLM actions with loop-prevention and fallbacks." },
        { title: "Controlled Script Execution", detail: "Safely executes pre-approved PowerShell scripts to clear Teams/Outlook caches, terminate zombie tasks, and restart services." },
        { title: "Post-Remediation Verification", detail: "Performs active health checks following script execution to confirm application responsiveness before marking resolved." },
        { title: "Intelligent Ticket Escalation", detail: "Escalates unresolved or non-standard incidents to human L2 technicians with rich diagnostic traces already attached." }
      ],
      techStack: ["Python", "FastAPI", "Azure OpenAI", "LangChain", "LangGraph", "RAG", "PowerShell", "REST APIs"],
      challenges: [
        { challenge: "Safe Execution of System Automation", solution: "Implemented strict sandboxing and parameter whitelisting for PowerShell scripts, ensuring the LLM cannot generate arbitrary shell code and can only trigger approved remediation primitives." },
        { challenge: "Preventing Infinite Troubleshooting Loops", solution: "Designed stateful LangGraph checkpoints that enforce a maximum of 2 remediation attempts per scenario before automatically generating an escalation ticket." }
      ],
      contribution: [
        "Designed the LangGraph state machine with explicit diagnostic, action execution, verification, and escalation nodes.",
        "Integrated Azure OpenAI with structured function calling to map user intents to remediation primitives.",
        "Built the PowerShell script library for application cache purging, process inspection, and controlled service restart.",
        "Created the FastAPI bridge coordinating client requests with local automation executors."
      ],
      // Add { label, url } entries to show repository or live demo links
      links: [],
      metrics: {
        highlight: "6–7 Scenarios | 81%–90% Projected Drop",
        type: "Proof-of-Concept Projection",
        stats: [
          "Developed PoC fully supporting 6–7 common Microsoft Teams and Outlook failure scenarios.",
          "Projected potential ticket reduction from 800–1,000 tickets down to 100–150 tickets monthly (81%–90% drop, subject to enterprise deployment verification).",
          "Cut diagnostic triage latency from hours in human queue to under 45 seconds of autonomous action.",
          "Demonstrates next-generation Agentic AI shifting from passive conversational text to verified action execution."
        ]
      }
    },

    {
      id: "pki-card-rebranding",
      title: "Enterprise PKI Smart Card Rebranding & Provisioning",
      subtitle: "Large-Scale Cryptographic Identity Rebranding Across 3 Locations",
      company: "Volkswagen Group Digital Solutions India",
      companyShort: "VWGDS",
      category: "vwgds",
      domain: ["Enterprise Security", "PKI Infrastructure", "Identity Management"],
      badgeMetric: "3,000+ Cards | Zero Defects",
      badgeType: "production",
      summary: "An intensive 4-month organizational enterprise initiative configuring, validating, and provisioning 3,000+ PKI smart cards across 3 corporate locations, achieving a peak output of 160+ cards per 4-hour window with 0 deployment defects.",
      problemStatement: "An enterprise-wide corporate rebranding and security upgrade mandated the reconfiguration and validation of physical PKI cryptographic smart cards used by thousands of employees for secure VPN access, workstation login, and digital email signing.",
      systemOverview: "Collaborated within the enterprise IT & PKI security team to orchestrate the end-to-end preparation, certificate enrollment, physical card validation, and employee handoff protocol across 3 major corporate hubs over a 4-month operational period.",
      architecture: {
        hardware: "Enterprise PKI Smart Cards, Smart Card Contact & Contactless Readers",
        software: "Versasec / Enterprise CMS (Card Management System), Windows PKI Services",
        protocols: "X.509 Digital Certificates, PKCS#11 / PKCS#12, Microsoft CA (Certificate Authority)",
        governance: "Strict operational chain-of-custody protocols and verification registers"
      },
      keyFeatures: [
        { title: "Large-Scale Cryptographic Provisioning", detail: "Configured and validated 3,000+ physical smart cards with individual X.509 certificates and security keys." },
        { title: "High-Throughput Operational Sessions", detail: "Optimized staging procedures to hit a peak processing benchmark of 160+ cards in a single 4-hour window." },
        { title: "Multi-Location Coordination", detail: "Synchronized card issuance, inventory validation, and handover protocols across 3 distinct office sites." },
        { title: "Zero-Defect Quality Assurance", detail: "Enforced multi-stage validation checks to guarantee zero reported certificate errors or authentication lockouts." }
      ],
      techStack: ["PKI Infrastructure", "X.509 Certificates", "Card Management Systems", "Enterprise Authentication", "Active Directory", "Versasec CMS"],
      challenges: [
        { challenge: "Peak Operational Throughput Under Strict Security", solution: "Designed parallelized staging workflows where card reading, PIN verification, and digital receipt generation operated in synchronized pipelined batches." },
        { challenge: "Zero-Tolerance for Authentication Failures", solution: "Enforced rigorous pre-handover cryptographic validation testing on live test terminals prior to physical distribution." }
      ],
      contribution: [
        "Configured, tested, and rebranded 3,000+ PKI smart cards across 3 corporate office locations.",
        "Contributed consistently over an operational duration of approximately 4 months.",
        "Executed smart card preparation, X.509 certificate provisioning, and card management system (Versasec CMS) enrollment.",
        "Achieved a peak operational processing volume of 160+ cards within a single 4-hour session.",
        "Performed pre-handover validation checks on physical smart card readers to ensure 100% authentication reliability."
      ],
      // Add { label, url } entries to show repository or live demo links
      links: [],
      metrics: {
        highlight: "3,000+ Cards Across 3 Locations",
        type: "Measured Operational Achievement",
        stats: [
          "Configured, validated, and rebranded 3,000+ PKI smart cards over 4 months.",
          "Operated across 3 major enterprise office campuses in India.",
          "Hit peak processing efficiency of 160+ cards within a single 4-hour operational block.",
          "Maintained 100% operational accuracy with zero reported post-deployment defect incidents."
        ]
      }
    },

    // =========================================================================
    // SECTION 2: TATA CONSULTANCY SERVICES (TCS) - 2 Projects
    // =========================================================================
    {
      id: "gst-invoice-processing",
      title: "AI-Powered GST Invoice Processing System",
      subtitle: "Autonomous Extraction & RAG Pipeline Using Google Gemini & Docker",
      company: "Tata Consultancy Services",
      companyShort: "TCS",
      category: "tcs",
      domain: ["GenAI", "RAG", "Data Engineering"],
      badgeMetric: "5,000+ Invoices | 98% Acc",
      badgeType: "production",
      summary: "A production-grade GenAI document intelligence system leveraging Google Gemini API and RAG to parse, extract, and structure complex multi-format GST tax invoices into relational PostgreSQL schemas with 98% accuracy.",
      problemStatement: "Enterprise accounts payable teams manually reviewed, keyed, and verified thousands of heterogeneous GST invoices every month. Inconsistent layouts, noisy scans, and complex line-item tax structures led to costly clerical errors and average processing delays of several days per batch.",
      systemOverview: "Engineered an AI-powered extraction pipeline using Google Gemini and LangChain RAG. Scanned PDF invoices are ingested, contextually parsed via retrieval-augmented semantic prompting, transformed into strictly typed JSON data models, and stored in a containerized PostgreSQL database exposed via Flask REST APIs.",
      architecture: {
        genAiModel: "Google Gemini API with structured schema prompting and few-shot evaluation",
        ragPipeline: "LangChain contextual retriever for GST compliance codes and vendor layouts",
        apiBackend: "Python, Flask RESTful web services, PyDantic data validation",
        database: "PostgreSQL with normalized schemas for vendor headers, line items, and tax slabs",
        containerization: "Docker & Docker Compose for isolated microservice deployment"
      },
      keyFeatures: [
        { title: "Multimodal Gemini Document Parsing", detail: "Processes scanned PDFs and raster images directly, extracting line-item descriptions, HSN/SAC codes, and tax rates." },
        { title: "RAG-Augmented Verification", detail: "Cross-references extracted vendor GSTINs and tax computations against standard Indian GST rules." },
        { title: "Containerized Microservice Architecture", detail: "Fully dockerized Flask and PostgreSQL services for seamless CI/CD cloud deployment." },
        { title: "Structured Downstream Export", detail: "Provides instant relational queries and ERP-ready JSON payload export for automated financial ledger ingestion." }
      ],
      techStack: ["Python", "Flask", "Google Gemini API", "LangChain", "RAG", "PostgreSQL", "Docker", "REST APIs"],
      challenges: [
        { challenge: "Unstructured & Non-Standard Layouts", solution: "Engineered robust system prompts with JSON schema enforcement and fallback parsing layers to extract structured fields regardless of varying invoice column alignments." },
        { challenge: "High-Accuracy Requirement on Financial Totals", solution: "Implemented algorithmic self-consistency validation that cross-checks line item sums against parsed invoice totals before persisting to PostgreSQL." }
      ],
      contribution: [
        "Developed the multimodal document processing pipeline connecting Google Gemini API to Flask backend services.",
        "Constructed the LangChain RAG workflow to parse and validate vendor tax rates against statutory rules.",
        "Designed the normalized PostgreSQL relational database schema.",
        "Containerized the full application stack using Docker and Docker Compose."
      ],
      // Add { label, url } entries to show repository or live demo links
      links: [],
      metrics: {
        highlight: "5,000+ Invoices | 98% Accuracy",
        type: "Measured Project Evaluation",
        stats: [
          "Successfully benchmarked across a dataset of 5,000+ real-world GST invoice documents.",
          "Demonstrated 98% field extraction accuracy across complex nested line items.",
          "Projected 70% reduction in manual clerical invoice entry effort.",
          "Reduced end-to-end document processing time from minutes to under 5 seconds per invoice."
        ]
      }
    },

    {
      id: "customer-review-sentiment",
      title: "Customer Review Sentiment Analysis & Insights",
      subtitle: "NLP Classification at Scale Using TF-IDF, Random Forest & Deep LSTM",
      company: "Tata Consultancy Services",
      companyShort: "TCS",
      category: "tcs",
      domain: ["Machine Learning", "NLP", "Deep Learning"],
      badgeMetric: "150,000+ Records Analyzed",
      badgeType: "production",
      summary: "A large-scale natural language processing and deep learning pipeline benchmarking TF-IDF with Naive Bayes, Random Forest, and Bi-LSTM neural networks across 150,000+ Amazon customer reviews.",
      problemStatement: "E-commerce retailers receive millions of unfiltered customer reviews daily. Manually identifying sentiment shifts, emerging product defects, and customer dissatisfaction in real-time is impossible without scalable computational linguistic analysis.",
      systemOverview: "Developed an end-to-end NLP framework that tokenizes, cleans, and vectorizes vast unstructured review corpora. Compared classical statistical models against deep sequence-learning LSTM networks in TensorFlow/Keras, deploying the best-performing models into an interactive Streamlit analytics suite.",
      architecture: {
        preprocessing: "NLTK & SpaCy tokenization, stopword removal, lemmatization, and regex normalization",
        featureExtraction: "TF-IDF Vectorization with n-gram co-occurrence (1, 2)",
        classicalML: "Scikit-learn Naive Bayes and Random Forest ensembles with hyperparameter grid search",
        deepLearning: "TensorFlow / Keras Long Short-Term Memory (LSTM) sequence model with embedding layers",
        presentation: "Streamlit interactive web dashboard for real-time text sentiment prediction"
      },
      keyFeatures: [
        { title: "150K+ Large Corpus Processing", detail: "Scalable ingestion and cleaning pipeline capable of processing massive review datasets efficiently." },
        { title: "Comprehensive Model Benchmarking", detail: "Empirical comparison of Naive Bayes, Random Forest, and deep LSTM networks across precision, recall, and F1-score." },
        { title: "Deep Sequence Learning with LSTM", detail: "Captures contextual dependencies, negation, and semantic tone across complex customer sentences." },
        { title: "Interactive Streamlit Dashboard", detail: "Provides live inference, confidence scores, and sentiment distribution visualizations." }
      ],
      techStack: ["Python", "Pandas", "Scikit-learn", "TF-IDF", "Naive Bayes", "Random Forest", "TensorFlow/Keras", "LSTM", "Streamlit"],
      challenges: [
        { challenge: "Handling Sarcasm & Negation", solution: "Transitioned from bag-of-words to sequential LSTM architectures with pre-trained word embeddings, allowing the model to capture inverted sentiment contexts (e.g., 'not bad at all')." },
        { challenge: "Imbalanced Rating Distributions", solution: "Applied SMOTE synthetic oversampling and class-weighted loss functions to ensure high sensitivity for critical negative reviews." }
      ],
      contribution: [
        "Built the text ingestion and cleaning pipeline capable of processing 150K+ reviews efficiently.",
        "Implemented and tuned the classical classification algorithms and deep LSTM architectures.",
        "Conducted hyperparameter tuning and model evaluation using confusion matrices and ROC-AUC curves.",
        "Developed the Streamlit interactive dashboard for demonstration and live sentiment inference."
      ],
      // Add { label, url } entries to show repository or live demo links
      links: [],
      metrics: {
        highlight: "150,000+ Reviews Classified",
        type: "Measured Project Benchmark",
        stats: [
          "Trained and evaluated on 150,000+ customer reviews from the Amazon product dataset.",
          "Achieved top-tier F1 performance with deep sequence LSTM architecture.",
          "Demonstrated real-time sentiment inference under 100 milliseconds on interactive Streamlit demo.",
          "Eliminated manual sampling by enabling automated sentiment tracking across product lines."
        ]
      }
    },

    // =========================================================================
    // SECTION 3: ACADEMIC & PERSONAL RESEARCH PROJECTS - 5 Projects
    // =========================================================================
    {
      id: "midva-tokenizer",
      title: "MIDVA: Morphology-Informed Devanagari Tokenizer",
      subtitle: "Morphology-Informed Devanagari Vocabulary-Aware Tokenizer for Seven Languages",
      company: "Academic & Personal Project",
      companyShort: "Academic",
      category: "academic",
      domain: ["NLP", "Computational Linguistics", "Research"],
      badgeMetric: "Hindi WFR 28.54% to 5.88%",
      badgeType: "research",
      summary: "A morphology-aware, vocabulary-informed tokenizer for seven Devanagari-based languages. It preserves meaningful linguistic units, reduces unnecessary word fragmentation and improves tokenization efficiency for low-resource Indian languages.",
      problemStatement: "Existing multilingual tokenizers often struggle with morphologically rich Indian languages. They frequently split meaningful words into multiple smaller subword units, increasing token counts and potentially losing important linguistic structure.",
      systemOverview: "MIDVA builds morphological awareness into the tokenization process instead of relying entirely on conventional subword segmentation. It combines morphological analysis with a 64K ULM vocabulary, covers Hindi, Sanskrit, Nepali, Maithili, Marathi, Konkani and Dogri, and was compared against mBERT, XLM-R and Mistral baselines.",
      architecture: {
        tokenizer: "Morphology-aware segmentation that considers linguistic structure",
        vocabulary: "64K ULM vocabulary, developed to improve coverage and tokenization efficiency",
        languages: "Hindi, Sanskrit, Nepali, Maithili, Marathi, Konkani and Dogri",
        baselines: "mBERT, XLM-R and Mistral",
        evaluation: "Type-Token Ratio (TTR), Word Fragmentation Rate (WFR) and other linguistic metrics"
      },
      keyFeatures: [
        { title: "Morphology-Aware Tokenization", detail: "Considers linguistic structure rather than relying entirely on conventional subword segmentation." },
        { title: "Seven Devanagari Languages", detail: "Works across Hindi, Sanskrit, Nepali, Maithili, Marathi, Konkani and Dogri." },
        { title: "64K Optimized Vocabulary", detail: "A ULM vocabulary developed to improve coverage and tokenization efficiency." },
        { title: "Baseline Benchmarking", detail: "Tokenization performance compared against mBERT, XLM-R and Mistral." }
      ],
      techStack: ["Python", "NLP", "Tokenization", "Computational Linguistics", "mBERT", "XLM-R", "Mistral", "Statistical Evaluation"],
      challenges: [
        { challenge: "Meaningful Words Split into Fragments", solution: "Identified fragmentation patterns in existing tokenizers and developed an approach that better preserves meaningful word structures." },
        { challenge: "Measuring Tokenization Quality", solution: "Evaluated with Type-Token Ratio, Word Fragmentation Rate and other linguistic metrics, alongside established multilingual baselines." }
      ],
      contribution: [
        "Worked on the tokenizer design and morphological analysis.",
        "Identified fragmentation patterns in existing tokenizers and developed an approach that better preserves word structure in Devanagari-based languages.",
        "Worked on developing the 64K vocabulary.",
        "Ran experiments and comparative evaluation against mBERT, XLM-R and Mistral."
      ],
      // Add { label, url } entries to show repository or live demo links
      links: [],
      metrics: {
        highlight: "Hindi Word Fragmentation: 28.54% to 5.88%",
        type: "Reported Research Result",
        stats: [
          "Hindi Word Fragmentation Rate (WFR) reduced from 28.54% to 5.88%.",
          "Sanskrit Word Fragmentation Rate (WFR) reduced from 70.76% to 25.15%.",
          "Reported TTR correlation coefficient (r) of 0.85.",
          "64K ULM vocabulary."
        ]
      }
    },

    {
      id: "quick-commerce-inventory",
      title: "Smart Quick-Commerce Inventory & Demand Prediction",
      subtitle: "Distributed Big Data Analytics with Apache Spark, PySpark & Spring Boot",
      company: "Academic & Personal Project",
      companyShort: "Academic",
      category: "academic",
      domain: ["Big Data", "Machine Learning", "Full-Stack"],
      badgeMetric: "40% Out-of-Stock Drop",
      badgeType: "production",
      summary: "A distributed big data inventory management and demand forecasting engine combining Apache Spark batch analytics with Java Spring Boot microservices, achieving 92% prediction accuracy and a 40% reduction in stockouts.",
      problemStatement: "Quick-commerce dark stores promise 10-minute deliveries, operating on razor-thin margins with high storage constraints. Inaccurate demand estimates cause either stockouts of high-velocity items or spoilage of perishable inventory.",
      systemOverview: "Engineered a distributed data architecture using Apache Spark / PySpark to crunch historical transaction streams and train recurrent LSTM forecasting models across 1,000+ SKUs. Integrated a robust Java Spring Boot backend and React monitoring dashboard to trigger automated replenishment orders.",
      architecture: {
        bigDataLayer: "Apache Spark, PySpark Resilient Distributed Datasets (RDD) & DataFrames for high-volume ETL",
        forecastingModel: "LSTM time-series neural network capturing localized temporal shopping velocity",
        backendMicroservice: "Java 17, Spring Boot, Spring Data JPA, RESTful API architecture",
        database: "PostgreSQL for relational catalog, inventory levels, and replenishment triggers",
        frontend: "React.js interactive inventory and demand dashboard"
      },
      keyFeatures: [
        { title: "Distributed Sales Pipeline Processing", detail: "Leverages Apache Spark to process millions of transaction logs across dark store locations." },
        { title: "LSTM-Driven SKU Demand Forecasting", detail: "Predicts next-day and next-week product demand per category with 92% verified accuracy." },
        { title: "Automated Replenishment Triggers", detail: "Spring Boot service calculates safety stock thresholds and generates restock alerts automatically." },
        { title: "Real-Time Dark Store Inventory Dashboard", detail: "Interactive React UI tracking stock turnover, out-of-stock risk, and projected replenishment." }
      ],
      techStack: ["Java", "Spring Boot", "React.js", "Apache Spark", "PySpark", "PostgreSQL", "Python", "LSTM", "REST APIs"],
      challenges: [
        { challenge: "Scalable Processing of High-Velocity Sales Logs", solution: "Architected PySpark DataFrame distributed transformations to aggregate transaction logs by geography and hour without single-node memory bottlenecks." },
        { challenge: "High Seasonality and Perishable Lifespans", solution: "Tuned LSTM sequence models with multi-variate features including holiday flags, temperature, and perishable expiration windows." }
      ],
      contribution: [
        "Architected the PySpark distributed pipeline to clean and aggregate raw sales streams across product categories.",
        "Built and trained the LSTM forecasting model achieving a 92% prediction accuracy score.",
        "Implemented Java Spring Boot microservices for inventory management and replenishment alerting.",
        "Developed the React frontend dashboard displaying dark-store stock turnover and predicted restock timelines."
      ],
      // Add { label, url } entries to show repository or live demo links
      links: [],
      metrics: {
        highlight: "92% Accuracy | 40% Less Stockouts",
        type: "Measured Research Benchmark",
        stats: [
          "Achieved 92% demand forecasting accuracy across 1,000+ product SKU records.",
          "Demonstrated a 40% reduction in out-of-stock instances in simulation testing.",
          "Scalable distributed batch processing capable of scaling across dozens of distributed retail hubs.",
          "Combined high-performance Java enterprise backend with Python AI pipelines."
        ]
      }
    },

    {
      id: "apriori-big-data-recommendation",
      title: "Big Data Recommendation System – Apriori Algorithm",
      subtitle: "Distributed Association Rule Mining with Spark, Hadoop, HBase & Redis",
      company: "Academic & Personal Project",
      companyShort: "Academic",
      category: "academic",
      domain: ["Big Data", "Algorithms", "Data Engineering"],
      badgeMetric: "Sub-ms Redis Retrieval",
      badgeType: "production",
      summary: "A distributed big data market basket recommendation engine utilizing Apache Spark and Apriori association rule mining to uncover co-purchasing affinities, backed by HBase NoSQL storage and Redis sub-millisecond caching.",
      problemStatement: "E-commerce platforms handling millions of transactions cannot run traditional single-node association mining due to combinatorial itemset explosion. Generating real-time cross-sell recommendations requires distributed data mining and low-latency storage architectures.",
      systemOverview: "Implemented the Apriori association rule mining algorithm natively across an Apache Spark and Hadoop distributed computing cluster. Extracted frequent itemsets and calculated confidence and lift metrics. Persisted rules in Apache HBase and cached high-priority recommendations in Redis for instant query retrieval during checkout.",
      architecture: {
        distributedCompute: "Apache Spark, PySpark distributed map-reduce transformations, Hadoop HDFS",
        algorithm: "Parallelized Apriori algorithm with support and confidence pruning",
        noSqlStorage: "Apache HBase for large-scale relational transactional matrices",
        cacheLayer: "Redis in-memory key-value store for sub-millisecond recommendation lookups",
        apiLayer: "Python REST service serving checkout recommendations"
      },
      keyFeatures: [
        { title: "Distributed Apriori Mining", detail: "Parallelized candidate itemset generation across Spark clusters, overcoming single-machine RAM limits." },
        { title: "Confidence & Lift Filtering", detail: "Filters millions of potential associations down to high-affinity cross-selling purchase rules." },
        { title: "HBase NoSQL Historical Storage", detail: "Persists massive association rule matrices with columnar scalability on Hadoop." },
        { title: "Sub-Millisecond Redis Caching", detail: "Delivers instant product recommendations to e-commerce checkout funnels in <2ms." }
      ],
      techStack: ["Python", "PySpark", "Apache Spark", "Hadoop", "HBase", "Redis", "Apriori Algorithm", "Distributed Systems"],
      challenges: [
        { challenge: "Combinatorial Explosion of Candidate Itemsets", solution: "Implemented minimum support threshold pre-filtering and distributed broadcast variables in Spark to prune unpromising itemset combinations early." },
        { challenge: "Low Latency at Checkout Scale", solution: "Decoupled the heavy Spark offline rule extraction from the online checkout path by pushing top-N rules into Redis caches." }
      ],
      contribution: [
        "Implemented the distributed Apriori algorithm using PySpark RDDs and DataFrames.",
        "Designed the HBase schema to store generated rules with item IDs as row keys for fast batch scanning.",
        "Integrated Redis caching pipelines to store top recommendation rules for instant online serving.",
        "Evaluated association quality across varying support and confidence thresholds."
      ],
      // Add { label, url } entries to show repository or live demo links
      links: [],
      metrics: {
        highlight: "Distributed Scale & Sub-ms Cache",
        type: "Measured Architecture Benchmark",
        stats: [
          "Processed large-scale transactional basket datasets on distributed Spark nodes.",
          "Automated extraction of high-affinity co-purchasing rules with strict confidence thresholds.",
          "Achieved sub-millisecond recommendation retrieval via Redis in-memory storage.",
          "Demonstrated enterprise-grade Big Data pipeline combining Hadoop, HBase, and Spark."
        ]
      }
    },

    {
      id: "credit-card-fraud-rl",
      title: "Credit Card Fraud Detection with Reinforcement Learning",
      subtitle: "Streaming Anomaly Detection with Deep Q-Networks (DQN) & Apache Kafka",
      company: "Academic & Personal Project",
      companyShort: "Academic",
      category: "academic",
      domain: ["Machine Learning", "Deep Learning", "Reinforcement Learning"],
      badgeMetric: "97% Acc | 22% Less FP",
      badgeType: "production",
      summary: "An advanced reinforcement learning fraud prevention system utilizing Deep Q-Networks (DQN) and Apache Kafka streaming to detect financial fraud across 100K+ transactions with 97% accuracy while cutting false alarms by 22%.",
      problemStatement: "Traditional rule-based fraud detection suffers from brittle static heuristics and high false-positive rates, causing legitimate customer card blocks and high friction. Furthermore, static models fail to adapt dynamically to evolving adversarial tactics.",
      systemOverview: "Trained an autonomous Deep Q-Network (DQN) reinforcement learning agent to make sequential binary fraud decisions on high-dimensional transaction features. Streamed real-time transactions through Apache Kafka pipelines into the DQN inference engine with an asymmetric reward function penalizing false positives.",
      architecture: {
        streamingPipeline: "Apache Kafka for real-time transaction ingestion and distributed event delivery",
        rlAgent: "Deep Q-Network (DQN) built with TensorFlow/Keras and experience replay buffer",
        rewardFunction: "Custom asymmetric reward matrix penalizing false positives while heavily rewarding confirmed fraud blocks",
        dataProcessing: "Pandas, NumPy, and Scikit-learn feature normalization on 100K+ transaction datasets"
      },
      keyFeatures: [
        { title: "Deep Q-Network (DQN) Agent", detail: "Learns optimal transaction classification policies through trial and environmental feedback." },
        { title: "Apache Kafka Streaming", detail: "Simulates real-time banking pipelines, processing transaction streams with microsecond latency." },
        { title: "Asymmetric Reward Engineering", detail: "Engineered loss and reward mechanics specifically tuned to minimize legitimate customer card declines." },
        { title: "Dynamic Adaptive Learning", detail: "Adapts to new fraud vectors over time through continuous replay buffer retraining." }
      ],
      techStack: ["Python", "TensorFlow", "Keras", "Scikit-learn", "Pandas", "NumPy", "Apache Kafka", "Reinforcement Learning", "DQN"],
      challenges: [
        { challenge: "Extreme Class Imbalance (<0.2% Fraud)", solution: "Utilized prioritized experience replay in the DQN and reward scaling factors to prevent the agent from collapsing into predicting all transactions as legitimate." },
        { challenge: "Reducing Costly False Positives", solution: "Formulated a penalty multiplier for false alarms, which successfully decreased false alerts by 22% without sacrificing recall." }
      ],
      contribution: [
        "Formulated the fraud detection problem into an RL environment with state, action, and reward specifications.",
        "Built and trained the DQN neural network architecture with experience replay in TensorFlow/Keras.",
        "Configured Apache Kafka streaming topics to feed transaction batches into the model in real time.",
        "Engineered reward matrices to heavily penalize false positive blocks while rewarding confirmed fraud catches."
      ],
      // Add { label, url } entries to show repository or live demo links
      links: [],
      metrics: {
        highlight: "97% Accuracy | -22% False Positives",
        type: "Measured Model Benchmark",
        stats: [
          "Achieved 97% fraud classification accuracy across a benchmark of 100,000+ transaction records.",
          "Reduced costly false positive alerts by 22%, saving customer friction and investigation costs.",
          "Demonstrated real-time event streaming throughput with Apache Kafka.",
          "Published reproducible evaluation demonstrating RL superiority over static thresholding."
        ]
      }
    },

    {
      id: "corporate-loan-approval",
      title: "Corporate Loan Approval & Risk Assessment System",
      subtitle: "Predictive Credit Risk Modeling & Automated Applicant Evaluation",
      company: "Academic & Personal Project",
      companyShort: "Academic",
      category: "academic",
      domain: ["Machine Learning", "Data Science", "Fintech"],
      badgeMetric: "85% Acc | 60% Faster",
      badgeType: "production",
      summary: "A machine learning and predictive credit-risk assessment platform designed to automate corporate loan eligibility analysis, achieving 85% approval accuracy while cutting evaluation turnaround times by 60%.",
      problemStatement: "Underwriting corporate loans requires evaluating extensive balance sheets, credit histories, cash flows, and collateral ratios. Traditional manual committee assessments are slow (taking weeks per case) and prone to subjective inconsistencies.",
      systemOverview: "Built an intelligent underwriting decision engine that ingests financial statements and corporate metrics, computes debt-service coverage ratios (DSCR), and predicts loan default risk using supervised machine learning algorithms with structured risk tier classification.",
      architecture: {
        analyticsEngine: "Python, Scikit-learn ensemble classifiers (Gradient Boosting & Random Forest)",
        dataPipeline: "Pandas & NumPy for automated ratio calculation, normalization, and outlier detection",
        database: "PostgreSQL for historical corporate application records and risk score ledgers",
        interface: "Interactive loan evaluation dashboard and automated underwriting summary generator"
      },
      keyFeatures: [
        { title: "Automated Financial Ratio Extraction", detail: "Computes leverage ratios, debt-to-equity, current ratio, and liquidity metrics from raw input data." },
        { title: "Multi-Tier Risk Assessment", detail: "Classifies loan applications into Low Risk (Auto-Approve), Moderate Risk (Manual Review), and High Risk (Reject)." },
        { title: "Predictive Approval Modeling", detail: "Ensemble classification achieving 85% agreement with veteran credit underwriting committees." },
        { title: "Real-Time Tracking Framework", detail: "Analyzed 100+ corporate loan application workflows with transparent audit logs and feature importance plots." }
      ],
      techStack: ["Python", "Machine Learning", "Scikit-learn", "Pandas", "NumPy", "PostgreSQL", "REST APIs", "Data Analysis"],
      challenges: [
        { challenge: "Model Interpretability in Financial Compliance", solution: "Extracted SHAP / feature importance plots to ensure loan officers understand why a corporate application was flagged, satisfying compliance explainability." },
        { challenge: "Handling Multi-Industry Discrepancies", solution: "Normalized financial ratios against sector-specific baselines (e.g., manufacturing vs. SaaS services)." }
      ],
      contribution: [
        "Designed the automated financial ratio calculation pipeline in Pandas to extract key credit indicators.",
        "Trained and evaluated ensemble classifiers on corporate financial profiles, achieving 85% agreement with underwriting decisions.",
        "Incorporated feature explainability routines to highlight key factors (e.g. debt coverage, revenue trends) driving risk scores.",
        "Built PostgreSQL schema for persistent loan application logging and real-time status tracking."
      ],
      // Add { label, url } entries to show repository or live demo links
      links: [],
      metrics: {
        highlight: "85% Accuracy | 60% Faster Turnaround",
        type: "Measured System Benchmark",
        stats: [
          "Achieved 85% predictive approval accuracy evaluated against historical underwriting decisions.",
          "Cut underwriting review cycle times by a projected 60% through automated pre-scoring.",
          "Analyzed and processed 100+ end-to-end corporate loan application records.",
          "Standardized objective, bias-free credit evaluation criteria across loan officers."
        ]
      }
    }
  ],

  // match: optional pattern used to find the projects that use a skill (defaults to its name)
  skills: {
    categories: [
      {
        name: "Programming Languages",
        skills: [
          { name: "Python" },
          { name: "JavaScript (ES6+)", match: "javascript" },
          { name: "Java", match: "\\bjava\\b" },
          { name: "PowerShell Automation", match: "powershell" }
        ]
      },
      {
        name: "Frontend & Low-Code",
        skills: [
          { name: "React.js" },
          { name: "Vite" },
          { name: "Tailwind CSS" },
          { name: "Recharts" },
          { name: "HTML5 Canvas" },
          { name: "Microsoft Power Apps", match: "power apps" },
          { name: "Power Automate" }
        ]
      },
      {
        name: "Backend",
        skills: [
          { name: "FastAPI" },
          { name: "Node.js" },
          { name: "Express.js" },
          { name: "Java Spring Boot", match: "spring boot" },
          { name: "Flask" },
          { name: "RESTful APIs", match: "\\brest(ful)?\\b" },
          { name: "JWT & RBAC", match: "jwt|rbac" },
          { name: "Uvicorn" }
        ]
      },
      {
        name: "AI & Machine Learning",
        skills: [
          { name: "XGBoost" },
          { name: "Scikit-learn" },
          { name: "TensorFlow" },
          { name: "Keras" },
          { name: "LSTM" },
          { name: "Deep Q-Networks (DQN)", match: "dqn" },
          { name: "Pandas" },
          { name: "NumPy" },
          { name: "Time-Series Forecasting", match: "time-series|forecasting" },
          { name: "NLP & TF-IDF", match: "\\bnlp\\b|tf-idf" },
          { name: "Tokenization" },
          { name: "Computational Linguistics" }
        ]
      },
      {
        name: "Generative & Agentic AI",
        skills: [
          { name: "Google Gemini API", match: "gemini" },
          { name: "LangChain" },
          { name: "LangGraph" },
          { name: "Retrieval-Augmented Generation (RAG)", match: "\\brag\\b" },
          { name: "Azure OpenAI" },
          { name: "Prompt Engineering", match: "prompt" },
          { name: "Autonomous Agents", match: "autonomous.*agent|agentic" },
          { name: "Multimodal Extraction", match: "multimodal" }
        ]
      },
      {
        name: "Databases & Big Data",
        skills: [
          { name: "PostgreSQL" },
          { name: "Redis" },
          { name: "HBase" },
          { name: "Apache Spark" },
          { name: "PySpark" },
          { name: "Hadoop" },
          { name: "Apache Kafka" },
          { name: "Prisma ORM" },
          { name: "SharePoint Lists", match: "sharepoint" }
        ]
      },
      {
        name: "Cloud & DevOps",
        skills: [
          { name: "Docker" },
          { name: "Windows Server / IIS", match: "windows server|\\biis\\b" },
          { name: "Linux" },
          { name: "SMB Shares", match: "\\bsmb\\b" }
        ]
      },
      {
        name: "Developer Tools",
        skills: [
          { name: "Git / GitHub", match: "\\bgit(hub)?\\b" },
          { name: "Pytest" },
          { name: "Postman" }
        ]
      }
    ]
  },

  certifications: [
    { title: "Accenture Job Simulation", issuer: "Forage", date: "2025", type: "Industry Simulation" },
    { title: "AWS - Beginner Level", issuer: "Scaler", date: "2025", type: "Cloud Computing" },
    { title: "Data Fundamentals", issuer: "IBM SkillsBuild", date: "2025", type: "Data Engineering" },
    { title: "Patent Drafting Certification", issuer: "R.V. University / Dr. Phani Kumar Pullela", date: "2025", type: "IP & Patents" }
  ],

  achievements: [
    { title: "Top 10 Intern", organization: "Volkswagen Group Digital Solutions India", detail: "Ranked among the top 10 interns." },
    { title: "DataQuest ML Hackathon Finalist", organization: "HackMIT", detail: "Finalist among 150+ participating inter-collegiate machine learning teams." },
    { title: "University Tech Initiatives Leader", organization: "MIT WPU", detail: "Organized and managed 5+ university tech initiatives and hackathons promoting innovation." },
    { title: "3,000+ PKI Smart Card Provisioning", organization: "Volkswagen Group Digital Solutions India", detail: "Maintained 100% operational accuracy across 3 campuses with zero reported deployment defects." }
  ]
};

// Export for module systems or global window
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PORTFOLIO_DATA;
}
