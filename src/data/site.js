// All portfolio content lives here. Edit text in this file; pages read from it.

export const profile = {
  name: 'Bhuman Wadekar',
  short: 'BW',
  role: 'AI Engineer',
  location: 'Pune, India',
  email: 'bhumanajaywadekar@gmail.com',
  phone: '+91 95527 95508',
  github: 'https://github.com/Bhuman-17',
  linkedin: 'https://www.linkedin.com/in/bhuman-wadekar-b0478a200',
  resume: '/docs/Bhuman_Wadekar_Resume.pdf',
  status: 'AI ENGINEER · BUILDING AI AGENTS & AUTOMATIONS',
  taglineStart: 'I build AI systems that change',
  phrases: [
    'how teams work.',
    'how finance forecasts cash.',
    'how sales plans the next quarter.',
    'how invoices get validated.',
    'how analysts research markets.',
    'how people plan their week.',
  ],
  motto: 'Learn · Upskill · Elevate',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Experience', href: '/experience/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Credentials', href: '/credentials/' },
  { label: 'Contact', href: '/contact/' },
];

export const stats = [
  { n: '17', l: 'AI agent & automation initiatives' },
  { n: '7', l: 'functional areas served' },
  { n: '25+', l: 'agents across two live apps' },
  { n: '9.11', l: 'engineering CGPA' },
];

// Tools: icon is a file in /public/tools (optional). use = shown on hover.
export const toolGroups = [
  {
    name: 'Agentic & Generative AI',
    tools: [
      { name: 'LangGraph', icon: 'langgraph', mono: true, use: 'orchestrates 13 agents in FinDoc and 12+ in AIm, with checkpoints and human review.' },
      { name: 'LangChain', icon: 'langchain', mono: true, use: 'tools, retrievers and prompt pipelines across my agent projects.' },
      { name: 'CrewAI', use: 'an offline crew in AIm that turns evaluation runs into a ranked fix list.' },
      { name: 'LlamaIndex', use: 'LlamaParse table extraction for financial reports in FinDoc.' },
      { name: 'OpenAI', use: 'gpt-5.4-mini and embeddings behind FinDoc and AIm.' },
      { name: 'Langfuse', use: 'traces every agent step and stores evaluation datasets.' },
      { name: 'MCP', use: 'FinDoc ships an MCP server so other AI clients can use its tools.' },
      { name: 'ElevenLabs', use: 'voice for "Talk to Fin" in FinDoc.' },
    ],
  },
  {
    name: 'Automation & Apps',
    tools: [
      { name: 'Copilot Studio', icon: 'copilot-studio', use: 'enterprise policy and compliance agents at Mercedes-Benz India.' },
      { name: 'Azure AI Foundry', icon: 'azure-ai-foundry', use: 'model access for enterprise AI agents.' },
      { name: 'Power Automate', icon: 'power-automate', use: 'invoice validation, approvals and dealer-statement workflows.' },
      { name: 'Power Apps', icon: 'power-apps', use: 'business apps for enterprise teams.' },
      { name: 'SharePoint', icon: 'sharepoint', use: 'IT Support Connect, a self-service portal.' },
    ],
  },
  {
    name: 'Data & Analytics',
    tools: [
      { name: 'Power BI', icon: 'power-bi', use: 'dashboards at eClerx and Implenia, and in my analytics projects.' },
      { name: 'SQL', icon: 'sql', use: 'data quality checks and allow-listed agent queries.' },
      { name: 'Databricks', icon: 'databricks', use: 'cash-flow forecasting with ExtraTrees on Azure Databricks.' },
      { name: 'Excel', icon: 'excel', use: 'data profiling and validation at scale.' },
    ],
  },
  {
    name: 'ML & Development',
    tools: [
      { name: 'Python', icon: 'python', use: 'every number my agents report is computed in tested Python.' },
      { name: 'FastAPI', use: 'the REST API layer for FinDoc and AIm.' },
      { name: 'PostgreSQL', icon: 'postgresql', use: 'app data plus pgvector hybrid search.' },
      { name: 'pgvector', use: 'vector search fused with BM25 for cited answers.' },
      { name: 'scikit-learn', icon: 'scikit-learn', use: 'forecasting and prediction models.' },
      { name: 'React', use: 'front ends for FinDoc and AIm.' },
      { name: 'Docker', use: 'containers for the FinDoc and AIm APIs on Render.' },
    ],
  },
];

export const experience = [
  {
    slug: 'mercedes-benz', cover: '/img/cover-mercedes.jpg',
    company: 'Mercedes-Benz India',
    role: 'Graduate Engineer Trainee, AI & Automation',
    when: 'Feb 2026 - Present',
    whenShort: '2026 - now',
    where: 'Pune · Hybrid',
    logo: '/logos/mercedes-star.png',
    summary: 'Bringing AI agents, intelligent automation and ML forecasting into the daily work of seven functional areas.',
  },
  {
    slug: 'eclerx', cover: '/img/cover-eclerx.jpg',
    company: 'eClerx Services',
    role: 'Analyst, Data Analytics',
    when: 'Jan 2025 - Feb 2026',
    whenShort: '2025 - 2026',
    where: 'Mumbai · Remote',
    logo: '/logos/eclerx-seal.png',
    summary: 'Turning large, messy product datasets into reliable, analysis-ready data and reports.',
  },
  {
    slug: 'implenia', cover: '/img/cover-implenia.jpg',
    company: 'Implenia India',
    role: 'Project Intern',
    when: 'Sep 2023 - May 2024',
    whenShort: '2023 - 2024',
    where: 'Chakan · On-site',
    logo: null,
    summary: 'Operations analytics for laser-cutting efficiency that led to a published research paper.',
  },
  {
    slug: 'mercedes-benz-internship', cover: '/img/cover-internship.jpg',
    company: 'Mercedes-Benz India',
    role: 'Intern, Assembly',
    when: 'Feb 2023 - May 2023',
    whenShort: '2023',
    where: 'Chakan · On-site',
    logo: '/logos/mercedes-star.png',
    summary: 'Assembly process analysis on Maybach, S-Class, EQS and E-Class lines.',
  },
];

export const mercedesAreas = [
  { dept: 'Sales', work: 'Dealer-incentive automations and an ML sales forecasting model.' },
  { dept: 'Finance', work: 'AI invoice validation and cash-flow forecasting.' },
  { dept: 'Taxation', work: 'AI-assisted tax notice processing.' },
  { dept: 'Customer Experience', work: 'Claims approval automation with human review.' },
  { dept: 'HR', work: 'Feedback approval workflow.' },
  { dept: 'IT', work: 'IT Support Connect portal and the IT PR, PO and invoice cycle.' },
  { dept: 'Compliance', work: 'Access-compliance review agent and policy knowledge agents.' },
  { dept: 'Digitalisation', work: 'Proforma Quotation web app for Sales.' },
];

export const mercedesFlows = [
  {
    name: 'AI invoice validation',
    stack: 'Generative AI · Power Automate · SharePoint · business rules',
    stages: [
      ['Invoice in', 'Invoices arrive by email or upload and are picked up automatically.'],
      ['Auto-filing', 'Each invoice is filed into the right week and partner folder with no manual sorting.'],
      ['AI extraction', 'A generative AI model reads the document and pulls out key fields such as tax IDs, batch references and amounts.'],
      ['Master checks', 'Extracted fields are checked against master data and totals, so mismatches are caught before payment.'],
      ['Smart routing', 'Clean invoices go straight through; exceptions go to the right team with the reason attached.'],
    ],
  },
  {
    name: 'Policy knowledge agent',
    stack: 'Copilot Studio · Azure AI Foundry · SharePoint',
    stages: [
      ['Question', 'An employee asks a policy question in plain language.'],
      ['Retrieve', 'The agent searches approved policy documents for the passages that answer it.'],
      ['Grounded answer', 'It answers only from those passages and shows which document each part came from.'],
      ['Hand-off', 'If the documents do not cover it, it says so and points to the right contact.'],
    ],
  },
  {
    name: 'Approval automation',
    stack: 'Power Automate · AI classification · human in the loop',
    stages: [
      ['Email intake', 'Requests arrive by email and are captured as structured cases.'],
      ['Classify', 'AI classifies each request so it can be routed correctly.'],
      ['Route', 'Each case goes to the right approver based on its type.'],
      ['Human approval', 'A person approves or rejects. Nothing is decided by the model alone.'],
      ['Status tracking', 'Every case has a live status that requesters and teams can see.'],
    ],
  },
  {
    name: 'Dealer statements',
    stack: 'Power Automate · Excel · Outlook',
    stages: [
      ['Master upload', 'One master file is uploaded for an incentive scheme.'],
      ['Split + check', 'The data is validated and split per dealer automatically.'],
      ['Statements', 'A standard statement is generated for every dealer.'],
      ['Personal email', 'Each dealer receives their own statement by personalised email.'],
    ],
  },
];

export const projects = [
  {
    slug: 'findoc', name: 'FinDoc', cat: 'agentic', featured: true, live: true,
    tagline: 'Multi-agent AI analyst for Indian markets.',
    desc: 'Answers questions on Indian stocks, mutual funds and uploaded financial reports, with a clickable source for every figure.',
    stack: ['LangGraph', 'FastAPI', 'pgvector', 'Langfuse', 'React'],
    spec: { Agents: '13 · Investment Board of 12 + Critic', Eval: '16 / 19 SLOs met', Status: 'Live' },
    image: '/video/findoc-poster.jpg', preview: '/video/findoc-preview.mp4', video: 'https://cdn.jsdelivr.net/gh/Bhuman-17/Bhuman-17.github.io@main/media/findoc-demo.mp4', poster: '/video/findoc-poster.jpg',
    links: { case: '/projects/findoc/', live: 'https://findoc-sooty.vercel.app', code: 'https://github.com/Bhuman-17/findoc' },
  },
  {
    slug: 'aim', name: 'AIm', cat: 'agentic', featured: true, live: true,
    tagline: 'AI planning assistant.',
    desc: 'One message in, a checked plan on your calendar out. Re-plans when life changes.',
    stack: ['LangGraph', 'CrewAI', 'FastAPI', 'React', 'Auth0'],
    spec: { Agents: '12+ · Safety Gate to Planner to Critic', Eval: '113-prompt safety red-team passed', Status: 'Live' },
    image: '/video/aim-poster.jpg', preview: '/video/aim-preview.mp4', video: 'https://cdn.jsdelivr.net/gh/Bhuman-17/Bhuman-17.github.io@main/media/aim-demo.mp4', poster: '/video/aim-poster.jpg',
    links: { case: '/projects/aim/', live: 'https://aim-six-psi.vercel.app', code: 'https://github.com/Bhuman-17/aim' },
  },
  {
    slug: 'shipment-predictor', name: 'Shipment Delay & Risk Predictor', cat: 'ml', second: true,
    tagline: 'Weather-aware logistics prediction.',
    desc: 'Predicts whether vegetable shipments from Nashik to Dubai arrive on time, estimates delay days and gives a risk score from 0 to 100, with weather-aware inputs for monsoon, cyclone, heat and fog.',
    stack: ['scikit-learn', 'Streamlit', 'Plotly', 'Python'],
    spec: { Models: 'Delay classifier + 2 regressors', Output: 'On time / delayed · delay days · risk 0-100', Route: 'Nashik to Dubai' },
    art: 'route',
    links: { case: '/projects/ml/#shipment-predictor', code: 'https://github.com/Bhuman-17/Shipment-Predictor' },
  },
  {
    slug: 'car-price', name: 'Car Price Prediction', cat: 'ml', second: true, live: true,
    tagline: 'Used-car valuation app.',
    desc: 'Estimates the fair selling price of a used car from brand, age, kilometres, fuel, transmission, mileage, engine and power, served as an interactive Streamlit app.',
    stack: ['Random Forest', 'scikit-learn', 'Streamlit', 'Pandas'],
    spec: { Model: 'Random Forest regressor pipeline', Inputs: '10 car specifications', Status: 'Live on Streamlit' },
    image: '/shots/car-price-app.jpg',
    links: { case: '/projects/ml/#car-price', code: 'https://github.com/Bhuman-17/Random-Forest-Regression---Car-Price-Prediction', live: 'https://bhuman-17-random-forest-regression---car-price-predi-app-1tytbr.streamlit.app/' },
  },
  {
    slug: 'honda-engine', name: 'Honda Engine Recommender', cat: 'ml',
    tagline: 'ML recommendation web app.',
    desc: 'Recommends the best-fit Honda engine series and specifications from user needs, with the top 3 closest matches.',
    stack: ['Random Forest', 'Flask', 'Python'],
    spec: { Models: 'Classifier + regressor', Output: 'Top 3 matches' },
    image: '/shots/honda-prediction.jpg',
    links: { case: '/projects/ml/#honda-engine', code: 'https://github.com/Bhuman-17/Honda-Engine-Recommender' },
  },
  {
    slug: 'yolo', name: 'YOLOv11 Object Detection', cat: 'ml',
    tagline: 'Computer vision web app.',
    desc: 'Flask app running a fine-tuned YOLOv11 model on uploaded images, videos and live webcam.',
    stack: ['Ultralytics YOLO', 'OpenCV', 'Flask'],
    links: { case: '/projects/ml/#yolo', code: 'https://github.com/Bhuman-17/YOLO-image-detection-' },
  },
  {
    slug: 'churn', name: 'Customer Churn ANN', cat: 'ml', live: true,
    tagline: 'Neural network classifier.',
    desc: 'Predicts customer churn with an artificial neural network, served through a Streamlit app.',
    stack: ['TensorFlow', 'Keras', 'Streamlit'],
    links: { case: '/projects/ml/#churn', code: 'https://github.com/Bhuman-17/Churn-Model_ANN', live: 'https://bhuman-17-churn-model-ann-app-zvljoy.streamlit.app/' },
  },
  {
    slug: 'mb-enterprise', name: '16 enterprise AI & automation projects', cat: 'enterprise',
    tagline: 'Mercedes-Benz India.',
    desc: 'Invoice validation, policy and compliance agents, incentive automations, digital apps and ML forecasting, each shown as its own conceptual workflow.',
    stack: ['Copilot Studio', 'Power Automate', 'Azure Databricks', 'SharePoint'],
    spec: { Projects: '16 across 4 categories', 'Functional areas': '7' },
    links: { case: '/experience/mercedes-benz/#projects' },
  },
];

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'agentic', label: 'Agentic & GenAI', page: '/projects/ai/' },
  { id: 'ml', label: 'Machine Learning', page: '/projects/ml/' },
  { id: 'enterprise', label: 'Enterprise', page: '/experience/mercedes-benz/#projects' },
];

export const credentials = [
  { title: 'AI White Belt Tech', org: 'Mercedes-Benz Learning · Mercedes-Benz Group AG', year: '2026', detail: 'Security and governance, LLMs and prompting, agentic AI for software development, AI tools for software teams', image: '/img/cert-mb-ai-white-belt-tech.jpg' },
  { title: 'AI White Belt Basic', org: 'Mercedes-Benz Learning · Mercedes-Benz Group AG', year: '2026', detail: 'AI workplace tools, LLM fundamentals and prompting, introduction to agentic AI, AI security and governance', image: '/img/cert-mb-ai-white-belt-basic.jpg' },
  { title: 'Building Agentic AI Systems', org: 'NIIT', year: '2026', detail: '300 hours · grade: Excellent · Certificate No. 25AAST00100220', image: '/img/cert-niit-agentic-ai.jpg' },
  { title: 'Skill of the Year 2025 on Generative AI', org: 'Technical University of Munich × eClerx', year: '2025', detail: 'Certificate No. 25.EE1161-251583', image: '/img/cert-tum-genai.jpg' },
  { title: 'Machine Learning with Python', org: 'IBM', year: '2025', detail: 'Credential ID ML0101EN', image: '/img/cert-ibm-ml.jpg' },
  { title: 'Python for Data Science', org: 'IBM', year: '2025', detail: 'Credential ID PY0101EN', image: '/img/cert-ibm-python.jpg' },
  { title: 'Data Analysis with Python', org: 'IBM', year: '2025', detail: 'Credential ID DA0101EN', image: '/img/cert-ibm-data-analysis.jpg' },
];

export const awards = [
  { title: 'Spot Star Award', org: 'Mercedes-Benz India · 2026', note: '"You are spotted doing a great job!"', image: '/img/spot-star-card.jpg', photo: '/img/spot-star-award.jpg' },
  { title: 'Certificate of Appreciation', org: 'Mercedes-Benz India · internship', image: '/img/cert-mercedes-appreciation.jpg' },
  { title: 'Internship completion', org: 'Implenia India', image: '/img/cert-implenia.jpg' },
];

export const sports = [
  { title: 'SSFL Cup 2026 · Winners', org: 'Open age football tournament', image: '/img/football-ssfl-winners.jpg' },
  { title: 'MBRDI Pune Football · Winners', org: 'Corporate football tournament', image: '/img/football-mbrdi-winner.jpg' },
  { title: 'Football · Runners-up', org: 'Club tournament', image: '/img/football-runner-up.jpg' },
  { title: 'Tournament winners · Team Pelicans', org: 'Mercedes-Benz India football', image: '/img/football-winners.jpg' },
];

export const paper = {
  title: 'Optimizing Laser Cutting Efficiency through Splitting Techniques: An Innovative Approach to Material Utilization',
  journal: 'International Journal of Innovative Research in Computer and Communication Engineering (IJIRCCE)',
  issue: 'Vol. 12, Issue 6, June 2024',
  image: '/img/cert-ijircce.jpg',
};

// Learning Lab tags. Repos not listed here show as "Personal".
export const repoTags = {
  findoc: 'Capstone',
  aim: 'Personal',
  'Shipment-Predictor': 'Personal',
  'Honda-Engine-Recommender': 'Personal',
  'SAP-KPI-Automation-Dashboard': 'Personal',
  'YOLO-image-detection-': 'Coursework',
  'CNN-Image-classifier': 'Coursework',
  'Salary-Predictor-Linear-Regression': 'Coursework',
  'Random-Forest-Regression---Car-Price-Prediction': 'Coursework',
  'Employee-Attrition---Logistic-Regression': 'Coursework',
  'Churn-Model_ANN': 'Coursework',
  'Multiple-linear-regression': 'Coursework',
};
export const hiddenRepos = ['Bhuman-17.github.io', 'desktop-tutorial'];
