// Mercedes-Benz India projects. Conceptual workflows only: no internal data,
// screenshots, links, names, go-live dates, thresholds or business logic.
// icon = a key in src/components/icons.js

export const mbCategories = [
  { id: 'automation', label: 'Intelligent Automation', count: 7 },
  { id: 'genai', label: 'Generative AI & Enterprise Agents', count: 5 },
  { id: 'digital', label: 'Digital Transformation', count: 2 },
  { id: 'ml', label: 'Machine Learning & Forecasting', count: 2 },
];

export const mbProjects = [
  // 1. Intelligent Automation
  { n: '01', cat: 'automation', title: 'Luxury Vehicle Incentive Automation', desc: 'Automated incentive statement preparation and personalised distribution.', tools: 'Power Automate · Excel · Outlook',
    flow: [['Master file', 'table'], ['Validation', 'check'], ['Partner statements', 'file'], ['Personal email', 'mail']] },
  { n: '02', cat: 'automation', title: 'Variable Incentive Automation', desc: 'Automated recurring variable incentive calculations, statement preparation and communication.', tools: 'Power Automate · Excel',
    flow: [['Scheme data', 'table'], ['Calculation', 'calc'], ['Statements', 'file'], ['Distribution', 'send']] },
  { n: '03', cat: 'automation', title: 'Other Incentive Scheme Automation', desc: 'Streamlined statement generation and reporting across different incentive schemes.', tools: 'Power Automate · Excel',
    flow: [['Scheme upload', 'upload'], ['Split + checks', 'split'], ['Standard statements', 'file'], ['Reporting', 'chart']] },
  { n: '04', cat: 'automation', title: 'Vehicle Delivery Incentive Automation', desc: 'Automated vehicle delivery-related incentive statements and communications.', tools: 'Power Automate · Excel · Outlook',
    flow: [['Delivery data', 'car'], ['Eligibility check', 'check'], ['Statements', 'file'], ['Email', 'mail']] },
  { n: '05', cat: 'automation', title: 'Refund Communication Automation', desc: 'Automated personalised refund notifications, reducing repetitive manual communication.', tools: 'Power Automate · Excel · Outlook',
    flow: [['Refund data', 'table'], ['Partner mapping', 'link'], ['Personal notification', 'bell'], ['Sent log', 'list']] },
  { n: '06', cat: 'automation', title: 'Employee Feedback Automation', desc: 'Digitised employee feedback submission, review and approval.', tools: 'Microsoft Forms · Power Automate · SharePoint',
    flow: [['Feedback form', 'form'], ['Manager review', 'user'], ['Approval', 'userCheck'], ['HR submission', 'inbox']] },
  { n: '07', cat: 'automation', title: 'Customer Claims Automation', desc: 'An intelligent approval workflow that simplifies customer claim processing and status tracking.', tools: 'Power Automate · AI classification · SharePoint',
    flow: [['Email intake', 'mail'], ['Classification', 'tag'], ['Approval routing', 'route'], ['Status tracking', 'activity']] },
  // 2. Generative AI & Enterprise Agents
  { n: '08', cat: 'genai', key: true, title: 'AI-Powered Invoice Validation', desc: 'AI-powered invoice information extraction, validation and exception management.', tools: 'Generative AI · Power Automate · SharePoint',
    flow: [['Invoice intake', 'inbox'], ['Auto-filing', 'folder'], ['AI extraction', 'sparkles'], ['Master validation', 'shield'], ['Smart routing', 'route']] },
  { n: '09', cat: 'genai', title: 'AI Tax Document Processing', desc: 'AI-assisted tax document analysis and response preparation.', tools: 'Generative AI · Power Automate · Teams',
    flow: [['Document upload', 'upload'], ['AI extraction', 'sparkles'], ['Routing + tracker', 'route'], ['Evidence review', 'search'], ['Draft response', 'pen']] },
  { n: '10', cat: 'genai', title: 'IT Compliance AI Agent', desc: 'An AI agent that helps with compliance-related knowledge discovery and assessment.', tools: 'Copilot Studio · Azure AI Foundry · SharePoint',
    flow: [['Question', 'message'], ['Application lookup', 'search'], ['Document Q&A', 'book'], ['Compliance scoring', 'gauge'], ['Grounded answer', 'check']] },
  { n: '11', cat: 'genai', key: true, title: 'Enterprise Policy AI Agent', desc: 'A conversational AI agent that simplifies employee access to policy information.', tools: 'Copilot Studio · Azure AI Foundry · SharePoint',
    flow: [['Employee question', 'message'], ['Department filter', 'filter'], ['Policy retrieval', 'book'], ['Answer with sources', 'quote']] },
  { n: '12', cat: 'genai', title: 'Financial Services Policy AI Agent', desc: 'A specialised AI knowledge agent for financial services policy discovery.', tools: 'Copilot Studio · Azure AI Foundry',
    flow: [['Question', 'message'], ['Knowledge base', 'database'], ['Retrieval', 'search'], ['Cited answer', 'quote']] },
  // 3. Digital Transformation
  { n: '13', cat: 'digital', title: 'IT Support Portal Modernisation', desc: 'Modernised an employee self-service portal to centralise IT resources, applications and support services.', tools: 'SharePoint · Power Platform',
    flow: [['Employee', 'user'], ['Self-service hub', 'layout'], ['Tickets · IT shop · apps', 'grid'], ['Resolved', 'check']] },
  { n: '14', cat: 'digital', title: 'Digital Quotation Application', desc: 'A digital application that simplifies quotation preparation and reduces manual data entry.', tools: 'Web app · GitHub Pages',
    flow: [['Quote type', 'list'], ['Model + powertrain', 'car'], ['Auto-filled pricing', 'calc'], ['Proforma quote', 'file']] },
  // 4. Machine Learning & Forecasting
  { n: '15', cat: 'ml', key: true, title: 'Cash Flow Forecasting', desc: 'A machine learning forecasting solution that uses historical patterns and business indicators to support financial planning.', tools: 'Python · Azure Databricks · ExtraTrees',
    flow: [['Historical cash flow', 'database'], ['Business signals', 'activity'], ['ML model', 'cpu'], ['Daily forecast', 'trend'], ['Cash planning', 'wallet']],
    metrics: [['94.4%', 'accuracy on monthly totals'], ['0.83', 'R² over an 8-month backtest']] },
  { n: '16', cat: 'ml', key: true, title: 'Sales Forecasting', desc: 'Machine learning models that forecast vehicle demand and support sales planning.', tools: 'Python · scikit-learn · feature engineering',
    flow: [['Sales history', 'database'], ['Demand drivers', 'activity'], ['ML models', 'cpu'], ['Monthly forecast', 'trend'], ['Sales planning', 'calendar']],
    metrics: [['88.1%', 'accuracy, 7 to 13 months ahead'], ['84.7%', 'accuracy, 1 to 3 months ahead']] },
];

export const coreResponsibility = {
  title: 'IT Business & Financial Operations',
  desc: 'Supporting IT financial planning, service agreement evaluation, procurement, invoice processing, budget management and global stakeholder coordination.',
  flow: [['Agreement review', 'search'], ['Purchase request', 'cart'], ['Invoice processing', 'file'], ['Budget tracking', 'wallet']],
};

export const strengths = [
  { t: 'Leadership & Ownership', d: 'End-to-end responsibility and initiative.', icon: 'flag' },
  { t: 'Quick Understanding', d: 'Understanding requirements and business challenges.', icon: 'zap' },
  { t: 'Collaboration', d: 'Effective cross-functional coordination.', icon: 'users' },
  { t: 'Execution & Responsiveness', d: 'Efficient delivery and responsiveness.', icon: 'send' },
  { t: 'Problem Solving', d: 'Practical and innovative solutions.', icon: 'sparkles' },
  { t: 'Quality & Reliability', d: 'Accuracy, consistency and efficiency.', icon: 'shield' },
  { t: 'Adaptability', d: 'Continuous learning and flexibility.', icon: 'refresh' },
  { t: 'Business Impact', d: 'Connecting technology with business value.', icon: 'trend' },
];
