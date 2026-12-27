# Saheel Kakaiya — Software Engineering & AI Portfolio

> **AI & Data Science Engineer | Full-Stack & GenAI Developer**  
> Hands-on enterprise experience across **Volkswagen Group Digital Solutions India (VWGDS)** and **Tata Consultancy Services (TCS)**.

---

## 🌟 Highlight Figures & Metrics

- 🔐 **3,000+** PKI Smart Cards configured across 3 enterprise sites with 0 defects
- 🎯 **98%** IT service ticket forecasting accuracy with XGBoost
- ⚡ **<200 ms** Heuristic A* indoor route computation across 3 buildings and 8 floors
- 📄 **5,000+** Multimodal GST invoices processed via Gemini & RAG with 98% accuracy
- 🤖 **81%–90%** Projected ticket reduction via Agentic AI automated L1 troubleshooting (PoC projection)
- 🚀 **12+** Production and research engineering projects across AI, Full-Stack, and Big Data

---

## 🧭 The Site

The design borrows from the indoor navigation project: the hero is a floorplan, and a real A* search routes from the visitor to the cursor.

- 12 projects and 1 enterprise milestone, each with a full case study, a shareable `#project/<id>` link and a drawing of how it works
- Project search, company and topic filters, and clickable technology tags
- Skills directory that shows which projects used each skill
- Dark and light themes, keyboard support and reduced-motion support

---

## 📂 Repository Structure

```text
PORTFOLIO/
├── index.html               # Page structure and static copy
├── server.py                # Static server (serves only index.html and assets/)
├── render.yaml              # Render deployment
├── PROJECTS_PORTFOLIO.md    # Long-form case studies
└── assets/
    ├── css/
    │   ├── tokens.css       # Colours, type scale, themes
    │   ├── base.css         # Reset, buttons, shared elements
    │   ├── sections.css     # Page sections and project drawings
    │   └── case-study.css   # Case study view
    ├── js/
    │   ├── projects-data.js # All content: profile, experience, projects, skills
    │   ├── hero-map.js      # Hero floorplan and A* search
    │   ├── visuals.js       # One drawing per project
    │   ├── render.js        # About, experience, skills, education
    │   ├── projects.js      # Project list, filters, case studies
    │   ├── motion.js        # Entrance and scroll animation
    │   └── app.js           # Theme, navigation, start-up
    ├── fonts/               # Archivo (self-hosted, OFL licence)
    ├── vendor/              # Motion, trimmed to the functions used (MIT licence)
    ├── img/                 # Favicon and social preview
    └── resume/              # Resume PDF
```

### Updating content

Edit `assets/js/projects-data.js`:

- **Add a project:** copy an existing entry in `projects`. A drawing in `visuals.js` under the same `id` is optional.
- **Add a repository or demo link:** fill in the project's `links`, e.g. `links: [{ label: "GitHub", url: "https://..." }]`.
- **Add role dates or a location:** fill in `period`, `start`, `end` and `location` in `experience`. Roles with dates also appear on the timeline.
- **Replace the resume:** overwrite `assets/resume/Saheel_Kakaiya_Resume.pdf`.

---

## 🚀 Quick Start (Running Locally)

### Option 1: Direct File Open (Zero Dependencies)
Simply double-click `index.html` in your file explorer, or right-click and open with your preferred browser (Chrome, Edge, Firefox, Safari).  
*No Node.js, Python, or web server installation is required.*

### Option 2: Python Local Server
Run the included `server.py` script from the portfolio folder:
```powershell
python server.py
```
This hosts the site at `http://localhost:3000`.

### Option 3: Node / npx serve
```bash
npx serve .
```

---

## 🌐 Deployment

### Deploying to Render
The included `render.yaml` configures a free Python web service that serves the portfolio files with `server.py`. Its build command installs dependencies from `requirements.txt`; the app currently uses only Python's standard library. Free web services spin down after inactivity, so the first request after a pause may take longer.

1. Push this folder to a GitHub repository.
2. In Render, choose **New** > **Blueprint** and connect that repository.
3. Confirm the `saheel-portfolio` Python web service and deploy.

### Deploying to GitHub Pages
1. Initialize a git repository and push this folder to a GitHub repository (e.g. `username.github.io` or `portfolio`):
   ```bash
   git init
   git add .
   git commit -m "feat: complete interactive portfolio website"
   git remote add origin https://github.com/your-username/portfolio.git
   git push -u origin main
   ```
2. On GitHub, navigate to **Settings** > **Pages**.
3. Under **Branch**, select `main` and root `/`, then click **Save**.
4. Your portfolio will be live at `https://your-username.github.io/portfolio/` within minutes!

### Deploying to Vercel
The site is static, so there is nothing to build. `vercel.json` turns framework detection off and `.vercelignore` keeps the Python server and notes out of the deployment.

1. Go to [vercel.com/new](https://vercel.com/new), sign in with GitHub and import this repository.
2. Leave the framework preset as **Other**, the root directory as `./` and the build settings empty.
3. Click **Deploy**. Later pushes to `main` update the live site automatically.

---

## 📑 Portfolio Contents & Project Directory

### Section 1: Volkswagen Group Digital Solutions India (VWGDS)
1. **PKI Acknowledgement Letter System** (`React.js`, `Node.js`, `Express.js`, `JWT`, `SMB Share`, `PDF Generation`)
2. **Smart Indoor Navigation System** (`React.js`, `Node.js`, `Prisma`, `PostgreSQL`, `Python`, `A* Algorithm`)
3. **Operational Analytics & FTE Forecasting System** (`React.js`, `FastAPI`, `Pandas`, `XGBoost`, `Recharts`)
4. **IT Asset Reconciliation Platform** (`React.js`, `FastAPI`, `Pandas`, `Tailwind CSS`, `Pytest`, `FIFO Logic`)
5. **Laptop Asset Replacement Booking Portal** (`Power Apps`, `SharePoint Online`, `Power Automate`, `M365`)
6. **Agentic AI IT Support System** (`Python`, `FastAPI`, `Azure OpenAI`, `LangGraph`, `LangChain`, `RAG`, `PowerShell`)
7. **Enterprise Activity: PKI Card Rebranding & Configuration** (3,000+ Smart Cards, 3 Campuses, Zero Defects)

### Section 2: Tata Consultancy Services (TCS) Internship
8. **AI-Powered GST Invoice Processing System** (`Google Gemini API`, `LangChain`, `RAG`, `Flask`, `PostgreSQL`, `Docker`)
9. **Customer Review Sentiment Analysis & Insights** (`Python`, `Scikit-learn`, `TensorFlow/Keras`, `LSTM`, `Streamlit`)

### Section 3: Academic & Personal Research
10. **Smart Quick-Commerce Inventory & Demand Prediction** (`Apache Spark`, `PySpark`, `Java Spring Boot`, `React.js`, `LSTM`)
11. **Big Data Recommendation System – Apriori Algorithm** (`PySpark`, `Apache Spark`, `Hadoop`, `HBase`, `Redis`)
12. **Credit Card Fraud Detection with Reinforcement Learning** (`TensorFlow`, `DQN`, `Apache Kafka`, `Scikit-learn`)
13. **Corporate Loan Approval & Risk Assessment System** (`Python`, `Scikit-learn`, `Pandas`, `PostgreSQL`, `REST APIs`)

---

## 📬 Contact & Links

- **Name:** Saheel Kakaiya
- **Email:** [saheelkakaiya23@gmail.com](mailto:saheelkakaiya23@gmail.com)
- **Phone:** +91 9892520137
- **LinkedIn:** [linkedin.com/in/saheel-kakaiya2310](https://www.linkedin.com/in/saheel-kakaiya2310/)
- **Education:** B.Tech in CSE (Artificial Intelligence & Data Science), MIT WPU Pune (2022–2026)
