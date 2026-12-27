# Complete Project Portfolio — Detailed Case Studies
**Author:** Saheel Kakaiya  
**Role:** AI & Data Science Engineer | Full-Stack & GenAI Developer  
**Contact:** saheelkakaiya23@gmail.com | +91 9892520137 | [linkedin.com/in/saheel-kakaiya2310](https://www.linkedin.com/in/saheel-kakaiya2310/)  
**Location:** Pune, Maharashtra, India  

---

## Executive Summary & Highlight Metrics

| Metric | Context / Scope | Measurement Type |
|---|---|---|
| **3,000+** | PKI Smart Cards configured & provisioned across 3 enterprise sites with 0 defects | Measured Operational Achievement |
| **98%** | Workload Forecasting Accuracy using XGBoost with seasonal and lag features | Measured Model Evaluation |
| **<200 ms** | Route Computation Latency using heuristic A* pathfinding across 3 buildings & 8 floors | Measured Production Performance |
| **8 Floors / 3 Buildings** | Campus indoor spatial coverage digitized into unified topological graph | Production Infrastructure |
| **5,000+** | Multimodal GST Invoices processed via Google Gemini & RAG with 98% accuracy | Production Benchmark Prototype |
| **81%–90%** | Projected IT support ticket volume reduction via Autonomous Agentic AI | Proof-of-Concept Projection |

---

# Section 1: Volkswagen Group Digital Solutions India (VWGDS)
*6 Enterprise Applications + 1 Enterprise Security Activity*

---

## Project 1: PKI Acknowledgement Letter System
**Enterprise Digital Signature & Document Management Workflow**

### 1. Overview
The PKI Acknowledgement Letter System is an enterprise full-stack web application designed to digitize and automate the acknowledgement process for employee PKI (Public Key Infrastructure) smart cards. It replaces a legacy paper-and-ink collection method with an instantaneous, tamper-evident digital signature and storage pipeline.

### 2. Problem Statement
Previously, Registration Authority (RA) officers had to manually collect employee physical ink signatures on printed forms, scan the signed documents via flatbed scanners, email the attachments to administrative staff, and manually catalog physical paper files or desktop folders. This process caused:
- Severe document retrieval latency during security and compliance audits.
- Administrative bottlenecks consuming significant hours for RA officers per card-issuance cycle.
- Potential risks of misplaced paper acknowledgements or missing scan attachments.

### 3. Objectives
- Digitize the entire card acknowledgement workflow into a unified paperless web application.
- Auto-populate employee information via enterprise directory lookups to prevent manual data-entry errors.
- Capture legal-grade digital signatures on desktop and touch devices.
- Generate signed, tamper-evident PDF receipts and automatically archive them to secured internal Windows SMB network shares.
- Provide a searchable audit dashboard with role-based access control (RBAC).

### 4. Key Features
- **Automated Employee Lookup:** Instant search and profile population by Employee ID.
- **Full-Screen Digital Signature Pad:** Responsive HTML5 canvas interface capturing high-resolution vector signatures.
- **Dynamic PDF Receipt Generation:** Real-time generation of formatted acknowledgement certificates including employee metadata, timestamps, and signature vectors.
- **Automated SMB Share Archival:** Backend directly writes generated PDFs to configured internal Windows SMB network paths.
- **Role-Based Access Control (RBAC):** JWT authentication distinguishing RA officers, auditors, and system administrators.
- **Signed Record Search & Retrieval:** Searchable admin console for finding and reviewing historical signed certificates by date, employee ID, or department.

### 5. Architecture
- **Frontend Presentation:** React.js, Vite, HTML5 Canvas, Tailwind CSS.
- **Backend Services:** Node.js, Express.js REST APIs.
- **Storage & Archival:** Internal Windows SMB Network Share, JSON/JSONL metadata ledger.
- **Security:** JWT Authentication, Role-Based Access Control, TLS encryption.
- **Deployment Target:** Windows Server, Internet Information Services (IIS).

### 6. Tech Stack
`React.js`, `Vite`, `JavaScript`, `Node.js`, `Express.js`, `JWT`, `JSON/JSONL`, `SMB Network Share`, `CSS3`, `IIS`.

### 7. My Contribution
- Designed and built the React.js client interface with full-screen signature capture canvas.
- Developed Express.js backend endpoints for employee lookup, JWT authentication, and PDF document composition.
- Configured network-share SMB streaming protocols to commit files directly to secure Windows file servers.
- Built administrative audit lookup tables with pagination and fast multi-parameter filtering.

### 8. Challenges & Solutions
- **Challenge:** Node.js streaming across authenticated Windows network shares in an enterprise intranet without local disk leakage.  
  *Solution:* Implemented buffered streams directly pushing generated PDF buffers to the authenticated SMB UNC paths, ensuring zero sensitive artifacts were persisted in intermediate web directories.
- **Challenge:** Signature fidelity across diverse touchscreens, mice, and stylus input devices.  
  *Solution:* Integrated Bezier curve interpolation and dynamic stroke-width smoothing on the HTML5 canvas to guarantee clean, legible digital signatures.

### 9. Results & Business Impact
- **100% Elimination of Paper Forms:** Replaced physical printing, manual signing, scanning, and emailing with a digital workflow.
- **Processing Time:** Reduced acknowledgement turnaround from several minutes to under 30 seconds per employee.
- **Audit Readiness:** Enabled sub-second retrieval of signed acknowledgements during compliance reviews.

---

## Project 2: Smart Indoor Navigation System
**Multi-Building Campus Floorplan Digitization & A\* Pathfinding Engine**

### 1. Overview
The Smart Indoor Navigation System is a full-stack campus wayfinding application that digitizes architectural floorplans across 3 corporate buildings and 8 floors, converting spatial layouts into navigable topological graphs with sub-200ms path computation using the A\* search algorithm.

### 2. Problem Statement
Navigating large corporate office complexes consisting of multiple interconnected buildings, elevator banks, and dozens of conference rooms is challenging for visitors, contractors, and new hires. Traditional static wall maps and verbal directions are static, non-interactive, and frequently cause navigation confusion and meeting delays.

### 3. Objectives
- Digitize CAD architectural blueprints across 3 buildings and 8 floors into structured coordinate-graph models.
- Implement an optimal shortest-path pathfinding algorithm capable of routing across corridors, staircases, and elevators.
- Deliver turn-by-turn visual path rendering with sub-200 millisecond response times.
- Provide a responsive web-based search interface for rooms, desks, meeting pods, and cafeteria amenities.

### 4. Key Features
- **Multi-Building & Multi-Floor Routing:** Seamless path computation between different buildings and vertical floor levels.
- **Sub-200ms A\* Shortest-Path Algorithm:** High-efficiency heuristic graph traversal calculating optimal routes in real-time.
- **Dynamic Destination Search:** Auto-completing search for conference rooms, cubicles, cafeterias, and emergency exits.
- **Interactive Map UI:** Vector-rendered floorplan viewer with zoom, pan, and dynamic waypoint highlighting.
- **Blueprint Data Processing Pipeline:** Python automation scripts parsing CAD layouts into node-edge JSON schemas.

### 5. Architecture
- **Frontend Presentation:** React.js, Interactive SVG/Canvas Floorplan Engine, Axios.
- **Backend Services:** Node.js, Express.js REST API microservices.
- **Database & Data Layer:** PostgreSQL with Prisma ORM storing node coordinates, accessible routes, and building metadata.
- **Data Pipeline:** Python ETL scripts for topological graph extraction.
- **Core Algorithms:** Heuristic A\* Shortest Path with custom vertical transition weights (elevators vs. stairs).

### 6. Tech Stack
`React.js`, `Node.js`, `Express.js`, `Prisma ORM`, `PostgreSQL`, `Python`, `REST APIs`, `A* Pathfinding Algorithm`, `Graph Theory`.

### 7. My Contribution
- Formulated the graph data model representing spatial waypoints, obstacles, corridors, and vertical transition portals.
- Implemented and benchmarked the A\* search algorithm in Node.js, tuning heuristics for multi-floor transitions.
- Built Python parsing scripts to extract architectural coordinates from raw blueprint diagrams.
- Created the interactive React floorplan viewer with animated route overlays and responsive controls.

### 8. Challenges & Solutions
- **Challenge:** Modeling multi-floor transitions where elevators and stairwells require distinct traversal penalties.  
  *Solution:* Added 3D edge weights representing vertical transit costs, allowing users to choose between faster stairwell paths or accessible elevator-only paths.
- **Challenge:** Smooth vector rendering of complex architectural floorplans on mobile devices.  
  *Solution:* Implemented SVG layer culling and viewport bounding-box calculations to render only visible elements at 60 FPS.

### 9. Results & Business Impact
- **Coverage:** Digitized navigation across 3 office buildings and 8 floors into a single unified platform.
- **Performance:** Achieved route calculation latency under 200 milliseconds.
- **Employee Experience:** Drastically reduced campus onboarding friction and eliminated dependency on physical posters.

---

## Project 3: Operational Analytics & FTE Forecasting System
**Machine Learning Workload Forecasting & Capacity Planning Platform**

### 1. Overview
The Operational Analytics & FTE Forecasting System is an enterprise data analytics and predictive modeling platform designed to consolidate IT service ticket logs, forecast incoming ticket surges using XGBoost, and accurately calculate Full-Time Equivalent (FTE) staffing requirements.

### 2. Problem Statement
The IT service management and hardware asset teams tracked thousands of service tickets and requisition orders across disconnected, multi-sheet Excel workbooks. The lack of historical centralization made it impossible to anticipate seasonal workload spikes, leading to ticket backlogs, SLA breaches, and guesswork in technician staffing.

### 3. Objectives
- Automate multi-source Excel ingestion and data cleaning pipelines.
- Forecast weekly and monthly ticket volumes using supervised machine learning.
- Model ticket resolution velocities to compute exact FTE staffing requirements.
- Build an interactive web dashboard for real-time ticket analytics, backlog trends, and requisition monitoring.

### 4. Key Features
- **Automated Data Ingestion:** Upload interface with automated column mapping, deduplication, and schema validation.
- **Pandas Data Processing Pipeline:** Robust data transformations for date parsing, categorical grouping, and ticket aging metrics.
- **XGBoost ML Forecasting Engine:** Time-series regression using seasonal indicators and temporal lag features.
- **FTE Capacity Calculator:** Algorithmic conversion of predicted ticket hours into precise staff headcount requirements.
- **Interactive Recharts Dashboard:** Visualizations for ticket distributions, resolution times, requisition statuses, and forecasts.

### 5. Architecture
- **Frontend Presentation:** React.js, Vite, Recharts, Tailwind CSS.
- **Backend Services:** FastAPI (Python 3.11), Uvicorn Asynchronous Gateway.
- **Data Engineering:** Pandas, NumPy data cleaning and aggregation pipelines.
- **ML / Predictive Modeling:** XGBoost Regressor with hyperparameter tuning and cross-validation.
- **Data Sources:** Multi-sheet operational Excel and CSV workbooks.

### 6. Tech Stack
`React.js`, `Vite`, `Python`, `FastAPI`, `Pandas`, `XGBoost`, `Recharts`, `REST APIs`, `Axios`, `Tailwind CSS`, `Excel`, `Uvicorn`.

### 7. My Contribution
- Built the automated FastAPI file-upload and Pandas ETL pipeline to ingest heterogeneous Excel spreadsheets.
- Engineered time-series features (lags $t-1, t-7, t-30$, rolling standard deviations, day-of-week, quarter-end flags).
- Trained, tuned, and evaluated the XGBoost regression model, achieving a 98% forecasting accuracy score.
- Developed the FTE mathematical conversion logic and built the React.js dashboard with interactive Recharts components.

### 8. Challenges & Solutions
- **Challenge:** Handling formatting anomalies and missing values across historical multi-department spreadsheets.  
  *Solution:* Developed schema-validation middleware in Pandas with fuzzy column matching and automated imputation for missing timestamps.
- **Challenge:** Modeling sudden workload spikes caused by organizational quarterly asset refresh cycles.  
  *Solution:* Introduced engineered calendar indicator features capturing cyclical business refresh windows, eliminating model underprediction.

### 9. Results & Business Impact
- **Forecasting Accuracy:** Attained 98% ticket-volume forecasting accuracy in test evaluation.
- **Data Centralization:** Automated Excel ingestion, saving hours of weekly manual reporting.
- **Capacity Planning:** Provided IT asset leadership with defensible, data-backed headcount and shift planning projections.

---

## Project 4: IT Asset Reconciliation Platform
**Automated Cross-System Discrepancy Detection & FIFO Inventory Allocation**

### 1. Overview
The IT Asset Reconciliation Platform is an enterprise application designed to automate the cross-system reconciliation of hardware inventory records and employee HR directories, identifying ghost assets, duplicate records, and enforcing First-In, First-Out (FIFO) stock allocation.

### 2. Problem Statement
The enterprise manages tens of thousands of hardware assets (laptops, monitors, peripherals) across multiple sites. Discrepancies constantly arose between asset tracking sheets, Active Directory, and physical inventory logs—including machines assigned to departed employees, duplicate serial numbers, and unallocated stock. Manual Excel VLOOKUP comparisons were error-prone, consumed weeks of labor, and introduced serious compliance audit risks.

### 3. Objectives
- Replace manual spreadsheet comparisons with an automated cross-matching engine.
- Identify and categorize discrepancies: duplicate serials, invalid employee mappings, missing records, unallocated stock.
- Implement FIFO allocation algorithms to ensure older inventory is prioritized for deployment.
- Generate one-click, audit-ready compliance reports and provide interactive analytics dashboards.

### 4. Key Features
- **Multi-Source Dataset Ingestion:** Secure upload and validation of asset logs and employee rosters.
- **Automated Discrepancy Engine:** Algorithmic detection of orphan assets, duplicate serials, and departed staff allocations.
- **FIFO-Based Stock Allocation:** Automatically recommends stock dispatch based on asset acquisition age and warranty windows.
- **Audit-Ready Report Export:** Downloads formatted Excel reports with discrepancies categorized and highlighted for review.
- **Interactive Reconciliation Dashboards:** Visual status indicators for allocated vs. idle stock, mismatch trends, and department breakdowns.

### 5. Architecture
- **Frontend Presentation:** React.js, Vite, Axios, Tailwind CSS, Interactive Data Grids.
- **Backend Services:** Python, FastAPI, Uvicorn, RESTful Reconciliation APIs.
- **Data Engine:** Vectorized Pandas transformations and Pytest test suite.
- **Reporting Engine:** OpenPyXL / XlsxWriter formatted report generator.

### 6. Tech Stack
`React.js`, `Vite`, `Python`, `FastAPI`, `Pandas`, `REST APIs`, `Axios`, `Tailwind CSS`, `Uvicorn`, `Pytest`, `Excel`.

### 7. My Contribution
- Architected the reconciliation logic using vectorized Pandas joins and fuzzy string matching.
- Implemented the FIFO inventory prioritization algorithm to maximize equipment warranty utilization.
- Developed FastAPI backend endpoints and automated report export routines.
- Created the React frontend with dynamic discrepancy filtering, summary metric cards, and responsive tables.
- Wrote extensive unit and integration tests using Pytest to guarantee zero false positives in audit reports.

### 8. Challenges & Solutions
- **Challenge:** Performance bottlenecks when joining large spreadsheets containing tens of thousands of rows with inconsistent employee name conventions.  
  *Solution:* Normalized identifiers into standardized lowercased keys and leveraged vectorized Pandas merge operations, reducing reconciliation time from hours to under 3 seconds.
- **Challenge:** Strict audit liability requiring absolute calculation correctness.  
  *Solution:* Developed comprehensive Pytest test suites simulating edge cases (concurrent employee transfers, contractor badges, re-used serial numbers).

### 9. Results & Business Impact
- **Automation:** Eliminated recurring manual Excel VLOOKUP reconciliations across departmental teams.
- **Accuracy & Audit Readiness:** Identified ghost assets and missing equipment with zero manual oversight.
- **Inventory Optimization:** Enforced FIFO stock allocation, preventing older hardware from depreciating in storage.

---

## Project 5: Laptop Asset Replacement Booking Portal
**Microsoft Power Platform Self-Service Scheduling & Workflow Engine**

### 1. Overview
The Laptop Asset Replacement Booking Portal is an enterprise self-service scheduling application built using Microsoft Power Platform to streamline corporate laptop upgrades across multiple office hubs with strict capacity controls.

### 2. Problem Statement
Upgrading employee laptops across corporate office facilities previously required manual email scheduling and informal spreadsheet tracking. This caused severe bottlenecks: double-booked slots, congested IT helpdesk counters, uncoordinated technician workloads, and frequent employee rescheduling confusion.

### 3. Objectives
- Provide a self-service calendar booking interface integrated into the corporate Microsoft 365 ecosystem.
- Enforce strict appointment capacities (12 slots per day, 2 replacements per slot = up to 24 appointments/day).
- Validate eligibility, office location, and slot availability before confirming reservations.
- Maintain real-time booking statuses in SharePoint Online and send automated email confirmations.

### 4. Key Features
- **Employee Profile Auto-Lookup:** Automatically pulls employee name, department, and ID via Office 365 Users Connector.
- **Hierarchical Slot Validation:** Filters available calendar dates by office location and verifies capacity before displaying open slots.
- **Strict Concurrency & Double-Booking Prevention:** Locks occupied slots to prevent overlapping bookings.
- **Self-Service Rescheduling:** Allows employees to modify or cancel bookings, immediately restoring slot availability.
- **IT Admin Console & Status Tracking:** Live tracking across *Pending*, *Replaced*, *Not Replaced*, and *Cancelled* states.
- **Automated Workflow Notifications:** Power Automate flows send calendar invites, reminder emails, and technician alerts.

### 5. Architecture
- **Application Layer:** Microsoft Power Apps Canvas App (Responsive Mobile & Desktop layouts).
- **Data & Relational Store:** SharePoint Online Lists & Microsoft Lists with indexed schemas.
- **Business Logic & Automation:** Power Automate Cloud Flows for availability validation and notifications.
- **Identity & Directory:** Microsoft 365, Azure Active Directory / Entra ID.

### 6. Tech Stack
`Microsoft Power Apps Canvas App`, `SharePoint Online`, `Microsoft Lists`, `Power Automate`, `Microsoft 365`, `Office 365 Users Connector`.

### 7. My Contribution
- Designed and built the Power Apps Canvas interface with multi-step booking logic and validation guards.
- Structured SharePoint Online lists with relational lookups and index optimization for rapid querying.
- Implemented Power Automate flows for dynamic slot verification, email notifications, and automated status transitions.
- Built the administrative management screen for IT technicians to update equipment replacement outcomes.

### 8. Challenges & Solutions
- **Challenge:** Handling race conditions when multiple users attempt to reserve the last open slot simultaneously.  
  *Solution:* Implemented conditional Patch queries in Power Apps paired with instantaneous transactional verification flags in Power Automate to reject colliding reservations gracefully.
- **Challenge:** Creating an intuitive, error-proof experience for non-technical employees.  
  *Solution:* Developed a guided 3-step wizard interface that hides fully booked dates and displays clear confirmation dialogs.

### 9. Results & Business Impact
- **Capacity Handled:** Managed 12 daily time slots with 2 appointments per slot (up to 24 replacements/day per location schedule).
- **Double-Bookings:** 100% elimination of double-booked replacement appointments.
- **Efficiency:** Drastically reduced IT counter queues and eliminated hours of email back-and-forth communication.

---

## Project 6: Agentic AI IT Support System
**Autonomous L1 Remediation with LangGraph, Azure OpenAI & PowerShell**

### 1. Overview
The Agentic AI IT Support System is an autonomous artificial intelligence proof-of-concept designed to handle and resolve first-level IT troubleshooting for Microsoft Teams and Outlook applications. Rather than functioning as a passive conversational chatbot, the agent executes pre-authorized automation scripts (Python, PowerShell) to diagnose, repair, and verify application state autonomously.

### 2. Problem Statement
Enterprise IT helpdesks face between 800 and 1,000 repetitive service tickets every month regarding desktop application failures—such as frozen Teams background processes, corrupted Outlook local caches, credential syncing issues, and disabled add-ins. Human L1 support technicians spend hundreds of hours manually executing identical remediation steps for these recurring incidents.

### 3. Objectives
- Move beyond static chatbot FAQ advice to autonomous IT workflow execution.
- Leverage Azure OpenAI and LangGraph state machines to interpret user-described symptoms.
- Contextualize diagnostic decisions using Retrieval-Augmented Generation (RAG) over IT troubleshooting procedures.
- Safely execute approved PowerShell and Python scripts to clear caches, restart processes, and verify resolution.
- Escalate unresolved incidents to human L2 queues with full diagnostic logs attached.

### 4. Key Features
- **Agentic Orchestration State Machine:** LangGraph cyclic graph orchestrating diagnostic loops, script executions, and exit gates.
- **Natural Language Symptom Interpretation:** Azure OpenAI LLM interprets unstructured employee incident reports.
- **RAG Knowledge Retrieval:** Ingests internal IT SOPs to supply contextual grounding for remediation steps.
- **Controlled Script Execution Engine:** Executes sandboxed PowerShell scripts to query running tasks, clear application caches, and restart services.
- **Automated Post-Remediation Verification:** Proactively pings application health to verify resolution before closing tickets.
- **Deterministic Escalation Bus:** Creates an IT service ticket with debug logs if automated actions fail after two controlled attempts.

### 5. Architecture
- **Reasoning & Planning:** Azure OpenAI (GPT-4o), LangChain, LangGraph state machine.
- **Knowledge Retrieval:** Retrieval-Augmented Generation (RAG) over IT runbooks and documentation.
- **Orchestration Gateway:** Python, FastAPI REST microservice.
- **Execution Primitives:** Hardened PowerShell and Python automation scripts.
- **Escalation Layer:** ITSM API webhook integration for incident creation.

### 6. Tech Stack
`Python`, `FastAPI`, `Azure OpenAI`, `LangChain`, `LangGraph`, `RAG`, `PowerShell`, `REST APIs`.

### 7. My Contribution
- Designed the LangGraph state machine with explicit diagnostic, action execution, verification, and escalation nodes.
- Integrated Azure OpenAI with structured function calling to map user intents to remediation primitives.
- Built the PowerShell script library for application cache purging, process inspection, and controlled service restart.
- Created the FastAPI bridge coordinating client requests with local automation executors.

### 8. Challenges & Solutions
- **Challenge:** Safe execution of system-level automation without introducing security vulnerabilities.  
  *Solution:* Whitelisted execution scripts with strict parameter typing, prohibiting raw shell generation by the LLM and restricting execution to pre-approved, digitally signed automation routines.
- **Challenge:** Avoiding infinite diagnostic retry loops when an underlying issue cannot be resolved via cache clearing.  
  *Solution:* Enforced strict stateful LangGraph exit conditions capping execution at 2 remediation attempts before routing directly to human L2 escalation.

### 9. Results & PoC Targets
- **Scenario Coverage:** Developed a proof-of-concept fully supporting 6–7 common Teams and Outlook failure scenarios.
- **Projected Impact (PoC Projection):** Projected a potential reduction in ticket volume from 800–1,000 existing monthly tickets down to 100–150 tickets (an 81%–90% reduction, subject to live deployment validation).
- **Execution Speed:** Diagnosed and completed automated remediation in under 45 seconds, compared to hours in human support queues.

---

## Organizational Activity: PKI Card Rebranding & Configuration
**Enterprise-Wide Cryptographic Identity Rebranding Across 3 Locations**

### 1. Overview
An intensive 4-month enterprise-wide operational security milestone at Volkswagen Group Digital Solutions India involving the reconfiguration, cryptographic certificate validation, and physical provisioning of employee PKI smart cards used for multi-factor authentication, secure VPN connectivity, and digital document signing.

### 2. Operational Problem & Scope
Following corporate identity rebranding and upgraded infrastructure security policies, thousands of physical PKI smart cards across multiple office campuses required firmware reconfiguration, certificate provisioning, and operational handoff without interrupting ongoing business activities.

### 3. Key Responsibilities & Contributions
- Configured, tested, and rebranded **3,000+ PKI smart cards** across **3 corporate office locations**.
- Contributed consistently over an operational duration of approximately **4 months**.
- Executed smart card preparation, X.509 certificate provisioning, and card management system (Versasec CMS) enrollment.
- Achieved a peak operational processing volume of **160+ cards within a single 4-hour session**.
- Performed pre-handover validation checks on physical smart card readers to ensure 100% authentication reliability.

### 4. Technical Environment & Standards
`PKI Infrastructure`, `X.509 Certificates`, `Versasec CMS`, `Smart Card Contact/Contactless Protocols`, `Active Directory`, `Windows Server PKI`.

### 5. Measured Operational Results
- **Scale:** 3,000+ PKI smart cards successfully issued across 3 enterprise sites.
- **Throughput:** Sustained peak velocity of 160+ cards per 4-hour batch.
- **Quality & Accuracy:** Maintained 100% operational accuracy with **zero reported deployment defects or authentication failures**.

---

# Section 2: Tata Consultancy Services (TCS) Internship
*2 Production-Grade GenAI & Machine Learning Projects*

---

## Project 7: AI-Powered GST Invoice Processing System
**Autonomous Extraction & RAG Pipeline Using Google Gemini & Docker**

### 1. Overview
The AI-Powered GST Invoice Processing System is a production-grade document intelligence platform that utilizes Google Gemini API and Retrieval-Augmented Generation (RAG) to automate the extraction, validation, and structuring of complex Indian Goods and Services Tax (GST) invoices into relational PostgreSQL databases.

### 2. Problem Statement
Enterprise accounts payable departments process thousands of heterogeneous vendor invoices every month. Manual invoice entry is slow, prone to clerical mistakes on line-item tax rates, and struggles with diverse visual formats, multi-page PDFs, and low-resolution scans.

### 3. Objectives
- Automate document parsing and field extraction from multi-format PDF invoices.
- Utilize multimodal foundation models (Google Gemini) for visual document understanding.
- Contextualize extraction using RAG to validate vendor GSTINs and HSN/SAC tax code mappings.
- Deliver a containerized microservice exposing REST APIs backed by a PostgreSQL database.

### 4. Key Features
- **Multimodal Gemini Ingestion:** Ingests raw PDF and image invoices directly, extracting line-item details, vendor headers, and totals.
- **RAG-Augmented Compliance Validation:** Cross-references parsed tax slabs against standard Indian GST rules.
- **Structured Relational Storage:** Persists extracted data into normalized PostgreSQL tables for vendor records, invoices, and line items.
- **Containerized Microservice:** Fully dockerized Flask and PostgreSQL services for consistent deployment.
- **Downstream ERP Export:** Generates standardized JSON payloads ready for automated enterprise ERP ledger entry.

### 5. Architecture
- **Foundation LLM:** Google Gemini API with structured JSON output prompting.
- **Retrieval Pipeline:** LangChain RAG pipeline for tax code verification.
- **API Services:** Python, Flask RESTful web services, PyDantic data schemas.
- **Database:** PostgreSQL with relational integrity constraints.
- **DevOps:** Docker and Docker Compose containerization.

### 6. Tech Stack
`Python`, `Flask`, `Google Gemini API`, `LangChain`, `RAG`, `PostgreSQL`, `Docker`, `REST APIs`.

### 7. My Contribution
- Developed the multimodal document processing pipeline connecting Google Gemini API to Flask backend services.
- Constructed the LangChain RAG workflow to parse and validate vendor tax rates against statutory rules.
- Designed the normalized PostgreSQL relational database schema.
- Containerized the full application stack using Docker and Docker Compose.

### 8. Challenges & Solutions
- **Challenge:** Handling noisy, multi-page invoice scans with misaligned table columns.  
  *Solution:* Crafted structured schema prompts with few-shot examples and integrated post-processing validation that enforces strict JSON schemas and validates that line item sums match invoice totals.
- **Challenge:** Latency and token efficiency across large invoice batches.  
  *Solution:* Optimized prompt token counts and implemented asynchronous batch processing in Flask.

### 9. Results & Business Impact
- **Scale Handled:** Successfully benchmarked across a dataset of **5,000+ real-world GST invoices**.
- **Accuracy:** Reached **98% field extraction accuracy** across nested invoice line items.
- **Efficiency:** Demonstrated the potential to reduce manual clerical invoice-processing effort by approximately **70%**.
- **Turnaround:** Slashed processing latency from several minutes to under 5 seconds per invoice.

---

## Project 8: Customer Review Sentiment Analysis & Insights
**NLP Classification at Scale Using TF-IDF, Random Forest & Deep LSTM**

### 1. Overview
The Customer Review Sentiment Analysis project is an end-to-end NLP and deep learning research platform that benchmarks classical machine learning models against deep recurrent sequence models across 150,000+ customer reviews from the Amazon product dataset.

### 2. Problem Statement
E-commerce businesses receive enormous volumes of user reviews across hundreds of product categories. Manually reading and tagging customer feedback is impossible at scale, preventing businesses from rapidly identifying defective product batches, emerging customer pain points, and sentiment trends.

### 3. Objectives
- Clean and preprocess large-scale unstructured textual feedback.
- Benchmark classical machine learning algorithms (Naive Bayes, Random Forest) against deep LSTM networks.
- Evaluate model performance using standard classification metrics (precision, recall, F1-score).
- Deploy an interactive Streamlit application for real-time sentiment inference.

### 4. Key Features
- **Scalable Text Preprocessing:** Custom pipeline for tokenization, stopword filtering, lemmatization, and regex cleaning.
- **Feature Extraction:** TF-IDF vectorization with unigram and bigram feature representations.
- **Multi-Model Benchmarking:** Comparative evaluation of Naive Bayes, Random Forest, and Long Short-Term Memory (LSTM) neural networks.
- **Deep Sequence Modeling:** Bidirectional LSTM layers in TensorFlow/Keras capturing semantic context and negation.
- **Interactive Streamlit Web Dashboard:** Live web UI allowing users to input arbitrary review text and view sentiment probabilities and word importance.

### 5. Architecture
- **Preprocessing & NLP:** NLTK, SpaCy, Scikit-learn TF-IDF Vectorizer.
- **Machine Learning Models:** Scikit-learn Multinomial Naive Bayes, Random Forest Classifier.
- **Deep Learning Architecture:** TensorFlow / Keras Sequential Model (Embedding Layer -> Bi-LSTM -> Dense Softmax).
- **Presentation Layer:** Streamlit interactive web application.

### 6. Tech Stack
`Python`, `Pandas`, `Scikit-learn`, `TF-IDF`, `Naive Bayes`, `Random Forest`, `TensorFlow/Keras`, `LSTM`, `Streamlit`.

### 7. My Contribution
- Built the text ingestion and cleaning pipeline capable of processing 150K+ reviews efficiently.
- Implemented and tuned the classical classification algorithms and deep LSTM architectures.
- Conducted hyperparameter tuning and model evaluation using confusion matrices and ROC-AUC curves.
- Developed the Streamlit interactive dashboard for demonstration and live sentiment inference.

### 8. Challenges & Solutions
- **Challenge:** Handling nuanced linguistic contexts such as sarcasm and negation (e.g., "not bad at all" vs. "not good").  
  *Solution:* Replaced simple bag-of-words representations with a deep sequential LSTM model utilizing word embedding layers, successfully learning sentence-level dependencies.
- **Challenge:** Memory constraints when vectorizing 150,000+ documents.  
  *Solution:* Utilized sublinear TF-IDF scaling and constrained max features to 10,000 top n-grams to maintain high precision while preserving memory.

### 9. Results & Business Impact
- **Dataset Scale:** Trained and benchmarked on **150,000+ Amazon customer review records**.
- **Model Performance:** Deep LSTM achieved superior F1 scores on complex, compound customer sentences.
- **Inference Latency:** Delivered real-time sentiment predictions in under 100 milliseconds via the Streamlit interface.

---

# Section 3: Academic & Personal Projects
*5 Advanced Machine Learning, NLP, Big Data & Distributed Systems Projects*

---

## Project 9: Smart Quick-Commerce Inventory & Demand Prediction
**Distributed Big Data Analytics with Apache Spark, PySpark & Spring Boot**

### 1. Overview
The Smart Quick-Commerce Inventory & Demand Prediction System is a distributed data processing and predictive replenishment platform designed to help 10-minute grocery dark stores forecast SKU demand, prevent out-of-stock events, and optimize localized warehouse storage.

### 2. Problem Statement
Quick-commerce platforms operate hyper-local dark stores with limited square footage and rapid stock turnover. Inaccurate demand forecasting leads to frequent stockouts of high-velocity goods (causing customer churn) or overstocking of perishable items (causing inventory spoilage).

### 3. Objectives
- Process high-volume transactional sales logs using distributed big data frameworks.
- Train predictive models to forecast localized SKU demand based on historical velocity and seasonality.
- Build an enterprise backend to manage inventory levels and automatically trigger replenishment orders.
- Deliver an interactive React dashboard for dark store managers.

### 4. Key Features
- **Distributed Big Data Processing:** Leverages Apache Spark and PySpark DataFrames to aggregate millions of historical sales records.
- **LSTM-Based Demand Forecasting:** Recurrent neural network capturing temporal purchasing patterns and weekly seasonality.
- **Automated Replenishment Triggers:** Backend calculates safety stock levels and triggers restock orders when projected demand exceeds on-hand stock.
- **Enterprise Spring Boot APIs:** High-throughput Java REST services managing inventory catalogs and store allocations.
- **React Monitoring Dashboard:** Real-time visibility into SKU velocity, out-of-stock risks, and inventory health.

### 5. Architecture
- **Distributed Compute:** Apache Spark, PySpark for distributed ETL and aggregation.
- **Predictive Engine:** Python, TensorFlow LSTM time-series model.
- **Backend Services:** Java 17, Spring Boot, Spring Data JPA, RESTful APIs.
- **Database:** PostgreSQL for catalog and transactional records.
- **Frontend Presentation:** React.js, Tailwind CSS, Recharts.

### 6. Tech Stack
`Java`, `Spring Boot`, `React.js`, `Apache Spark`, `PySpark`, `PostgreSQL`, `Python`, `LSTM`, `REST APIs`.

### 7. My Contribution
- Architected the PySpark distributed pipeline to clean and aggregate raw sales streams across product categories.
- Built and trained the LSTM forecasting model achieving a 92% prediction accuracy score.
- Implemented Java Spring Boot microservices for inventory management and replenishment alerting.
- Developed the React frontend dashboard displaying dark-store stock turnover and predicted restock timelines.

### 8. Challenges & Solutions
- **Challenge:** Managing SKU demand volatility across localized geographic micro-hubs.  
  *Solution:* Formulated rolling window features and localized weather/holiday indicators within PySpark, enabling the LSTM model to capture micro-demand spikes.
- **Challenge:** Bridging distributed Python data processing with an enterprise Java Spring Boot backend.  
  *Solution:* Decoupled the layers using PostgreSQL and standardized RESTful JSON contracts, enabling asynchronous batch analytics without blocking live inventory APIs.

### 9. Results & Business Impact
- **Forecasting Accuracy:** Achieved **92% demand forecasting accuracy** evaluated on 1,000+ SKU records.
- **Out-of-Stock Reduction:** Demonstrated a **40% reduction in simulated stockout events**.
- **Scalability:** Built on distributed Apache Spark, capable of scaling across dozens of distributed retail dark stores.

---

## Project 10: Big Data Recommendation System – Apriori Algorithm
**Distributed Association Rule Mining with Spark, Hadoop, HBase & Redis**

### 1. Overview
A distributed big data recommendation engine that applies association rule mining and the Apriori algorithm across high-volume transaction datasets to uncover frequent itemsets and co-purchasing patterns, backed by HBase NoSQL storage and sub-millisecond Redis caching.

### 2. Problem Statement
E-commerce platforms processing millions of multi-item shopping baskets face computational bottlenecks when calculating product associations. Traditional single-machine algorithms crash due to combinatorial candidate itemset explosion, preventing merchants from delivering real-time cross-sell recommendations during checkout.

### 3. Objectives
- Implement association rule mining natively on a distributed computing framework (Apache Spark).
- Uncover high-confidence co-purchasing affinities from large transactional logs.
- Persist large-scale association matrices in a scalable NoSQL store (Apache HBase).
- Cache top-N checkout recommendations in Redis to deliver sub-millisecond retrieval latencies.

### 4. Key Features
- **Parallelized Apriori Algorithm:** Distributed candidate itemset generation across an Apache Spark cluster.
- **Support, Confidence & Lift Filtering:** Prunes billions of potential item combinations down to actionable cross-selling rules.
- **HBase Columnar Storage:** Scalable NoSQL persistence of historical transaction matrices on Hadoop HDFS.
- **Sub-Millisecond Redis Caching:** Key-value in-memory store delivering instant recommendation lookups during checkout.
- **RESTful Recommendation Service:** Lightweight API serving product recommendations to downstream web clients.

### 5. Architecture
- **Distributed Processing:** Apache Spark, PySpark, Hadoop HDFS.
- **Algorithm:** Distributed Apriori Association Rule Mining.
- **NoSQL Persistence:** Apache HBase for distributed columnar storage.
- **Cache Layer:** Redis in-memory key-value database.
- **API Layer:** Python REST microservice.

### 6. Tech Stack
`Python`, `PySpark`, `Apache Spark`, `Hadoop`, `HBase`, `Redis`, `Apriori Algorithm`, `Distributed Systems`.

### 7. My Contribution
- Implemented the distributed Apriori algorithm using PySpark RDDs and DataFrames.
- Designed the HBase schema to store generated rules with item IDs as row keys for fast batch scanning.
- Integrated Redis caching pipelines to store top recommendation rules for instant online serving.
- Evaluated association quality across varying support and confidence thresholds.

### 8. Challenges & Solutions
- **Challenge:** Combinatorial explosion of candidate pairs causing Spark memory spills on larger datasets.  
  *Solution:* Implemented minimum support pre-filtering and distributed broadcast variables in Spark to prune unpromising itemsets early before generating candidate combinations.
- **Challenge:** Meeting sub-millisecond SLA requirements on the live e-commerce checkout path.  
  *Solution:* Decoupled the heavy batch rule-mining stage in Spark from the live path, pre-caching the top 5 highest-lift recommendations into Redis.

### 9. Results & Business Impact
- **Distributed Scale:** Processed large transactional basket datasets without single-node memory bottlenecks.
- **Low Latency:** Achieved sub-millisecond (<2ms) recommendation retrieval via Redis in-memory storage.
- **Cross-Selling Utility:** Automated the discovery of non-obvious product affinities to boost average order value.

---

## Project 11: Credit Card Fraud Detection with Reinforcement Learning
**Streaming Anomaly Detection with Deep Q-Networks (DQN) & Apache Kafka**

### 1. Overview
The Credit Card Fraud Detection project is an advanced machine learning and reinforcement learning research initiative that deploys a Deep Q-Network (DQN) agent over Apache Kafka event streams to classify financial transactions in real-time, achieving 97% accuracy while cutting false alarms by 22%.

### 2. Problem Statement
Traditional rule-based fraud detection systems rely on static thresholds that produce high rates of false positives—blocking legitimate customer transactions and driving up support overhead. Furthermore, static models fail to adapt quickly to evolving financial fraud strategies.

### 3. Objectives
- Formulate fraud detection as a sequential Markov Decision Process (MDP) using reinforcement learning.
- Train a Deep Q-Network (DQN) agent with customized asymmetric reward functions penalizing false positives.
- Stream real-time transaction events using Apache Kafka pipelines.
- Benchmark RL classification performance against standard static machine learning classifiers.

### 4. Key Features
- **Deep Q-Network (DQN) Agent:** Autonomous agent learning optimal transaction classification policies via trial and reward feedback.
- **Asymmetric Reward Engineering:** Custom penalty multiplier for false positives, balancing security vigilance with customer convenience.
- **Apache Kafka Event Streaming:** Ingests streaming transaction events with microsecond latency, simulating bank infrastructure.
- **Prioritized Experience Replay:** Mitigates extreme class imbalance by oversampling rare fraudulent transitions during training.
- **Performance Evaluation Suite:** Comprehensive tracking of precision, recall, false-positive reduction, and reward convergence.

### 5. Architecture
- **Event Streaming:** Apache Kafka distributed event bus.
- **RL Framework:** TensorFlow / Keras Deep Q-Network with experience replay buffer.
- **Data Engineering:** Pandas, NumPy, Scikit-learn for transaction feature normalization.
- **Environment Simulation:** Custom OpenAI Gym/Gymnasium-compatible financial environment.

### 6. Tech Stack
`Python`, `TensorFlow`, `Keras`, `Scikit-learn`, `Pandas`, `NumPy`, `Apache Kafka`, `Reinforcement Learning`, `DQN`.

### 7. My Contribution
- Formulated the fraud detection problem into an RL environment with state, action, and reward specifications.
- Built and trained the DQN neural network architecture with experience replay in TensorFlow/Keras.
- Configured Apache Kafka streaming topics to feed transaction batches into the model in real time.
- Engineered reward matrices to heavily penalize false positive blocks while rewarding confirmed fraud catches.

### 8. Challenges & Solutions
- **Challenge:** Extreme class imbalance (fraudulent transactions accounted for less than 0.2% of the dataset).  
  *Solution:* Implemented prioritized experience replay in the DQN and scaled positive reward gradients to prevent the agent from collapsing into a trivial "always approve" local optimum.
- **Challenge:** Minimizing false positive alarms that degrade cardholder user experience.  
  *Solution:* Tuned the reward penalty matrix, successfully reducing false positives by 22% compared to baseline classifiers without sacrificing fraud recall.

### 9. Results & Business Impact
- **Accuracy:** Reached **97% fraud classification accuracy** across 100,000+ benchmarked transaction records.
- **False-Positive Reduction:** Reduced false positive alerts by **22%**, drastically diminishing unnecessary customer friction.
- **Real-Time Streaming:** Demonstrated low-latency event ingestion and classification through Apache Kafka.

---

## Project 12: Corporate Loan Approval & Risk Assessment System
**Predictive Credit Risk Modeling & Automated Applicant Evaluation**

### 1. Overview
The Corporate Loan Approval System is a machine learning and predictive credit-risk assessment platform developed to automate the underwriting evaluation of corporate loan applications, achieving 85% approval prediction accuracy and reducing evaluation turnaround times by 60%.

### 2. Problem Statement
Evaluating corporate creditworthiness involves analyzing multi-year financial statements, debt-service coverage ratios (DSCR), balance sheets, cash flow volatilities, and collateral valuations. Manual loan committee evaluations often take weeks per applicant, create operational backlogs, and introduce subjective inconsistencies into credit decisions.

### 3. Objectives
- Automate corporate applicant financial ratio extraction and risk tier classification.
- Train predictive machine learning models to assist underwriters in loan approval decisions.
- Provide transparent feature importance to meet regulatory explainability guidelines.
- Build an application framework to track loan workflows and evaluate model performance.

### 4. Key Features
- **Automated Financial Ratio Calculation:** Computes leverage ratios, debt-to-equity, current ratio, and liquidity metrics from raw corporate statements.
- **Predictive Approval Modeling:** Ensemble machine learning model predicting loan default probability and approval recommendation.
- **Tri-Tier Risk Categorization:** Classifies applications into Low Risk (Auto-Approve), Moderate Risk (Underwriter Review), and High Risk (Reject).
- **Explainable Decision Analytics:** Extracts feature importance rankings to provide underwriters with clear rationale behind credit decisions.
- **Audit-Logged Loan Tracking Framework:** Tracks 100+ loan application lifecycles with status timestamps and decision trails.

### 5. Architecture
- **Predictive Engine:** Python, Scikit-learn (Gradient Boosting, Random Forest, Logistic Regression).
- **Data Engineering:** Pandas & NumPy for financial ratio engineering and outlier filtering.
- **Data Store:** PostgreSQL for applicant profiles, balance sheet data, and underwriting decisions.
- **API & Interface:** Python REST endpoints and loan evaluation dashboard.

### 6. Tech Stack
`Python`, `Machine Learning`, `Scikit-learn`, `Pandas`, `NumPy`, `PostgreSQL`, `REST APIs`, `Data Analysis`.

### 7. My Contribution
- Designed the automated financial ratio calculation pipeline in Pandas to extract key credit indicators.
- Trained and evaluated ensemble classifiers on corporate financial profiles, achieving 85% agreement with underwriting decisions.
- Incorporated feature explainability routines to highlight key factors (e.g. debt coverage, revenue trends) driving risk scores.
- Built PostgreSQL schema for persistent loan application logging and real-time status tracking.

### 8. Challenges & Solutions
- **Challenge:** Ensuring regulatory explainability for machine learning decisions in corporate finance.  
  *Solution:* Extracted global and local feature importance rankings so loan officers receive clear explanations for risk flags on every application.
- **Challenge:** Handling variations in financial ratios across different corporate industries (e.g. heavy manufacturing vs. tech services).  
  *Solution:* Normalized financial attributes against industry-specific median benchmarks prior to model evaluation.

### 9. Results & Business Impact
- **Accuracy:** Reached **85% loan approval prediction accuracy** evaluated against historical underwriting committee decisions.
- **Turnaround Velocity:** Designed to cut manual loan evaluation review cycles by approximately **60%**.
- **Scale:** Evaluated and analyzed across a framework of **100+ corporate loan application workflows**.

---

## Project 13: MIDVA – Morphology-Informed Devanagari Vocabulary-Aware Tokenizer
**Research Project | NLP / Computational Linguistics**

### 1. Overview
MIDVA is a morphology-aware, vocabulary-informed tokenizer for Devanagari-based languages. It addresses inefficient subword segmentation in existing multilingual tokenizers by preserving meaningful linguistic units, reducing unnecessary fragmentation, and improving tokenization efficiency across low-resource Indian languages.

### 2. Problem Statement
Existing multilingual tokenizers often struggle with morphologically rich Indian languages. They frequently split meaningful words into multiple smaller subword units, increasing token counts and potentially losing important linguistic structure.

### 3. Key Features
- **Morphology-Aware Tokenization:** Considers linguistic structure rather than relying entirely on conventional subword segmentation.
- **Multilingual Support:** Hindi, Sanskrit, Nepali, Maithili, Marathi, Konkani, and Dogri.
- **Vocabulary Optimization:** A 64K ULM vocabulary to improve coverage and tokenization efficiency.
- **Model Benchmarking:** Compared against mBERT, XLM-R, and Mistral baselines.
- **Performance Evaluation:** Type-Token Ratio (TTR), Word Fragmentation Rate (WFR), and other linguistic metrics.

### 4. Tech Stack
`Python`, `NLP`, `Tokenization`, `Computational Linguistics`, `mBERT`, `XLM-R`, `Mistral`, `Statistical Evaluation`.

### 5. My Contribution
Worked on the tokenizer design, morphological analysis, vocabulary development, experimentation, and comparative evaluation. A major part was identifying fragmentation patterns in existing tokenizers and developing an approach that better preserves meaningful word structures in Devanagari-based languages.

### 6. Reported Results
- **Hindi WFR:** 28.54% → 5.88%
- **Sanskrit WFR:** 70.76% → 25.15%
- **TTR correlation (r):** 0.85
- **Vocabulary size:** 64K (ULM)
