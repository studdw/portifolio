// =============================================================
//  English version of the site content (default language).
//  Non-text fields (images, URLs, code snippets) are reused
//  from content.pt.js — only the texts are translated here.
// =============================================================

import * as pt from './content.pt.js'

// merges translated fields into the base list, item by item (same order)
const mergeList = (base, over) => base.map((item, i) => ({ ...item, ...(over[i] || {}) }))

export const profile = {
  ...pt.profile,
  role: 'IT & Data',
  headline: 'I turn data into decisions and manual processes into automation.',
  intro:
    "I'm a Young Talent at Libbs Farmacêutica, in the Innovation and Business Development Directorate. I work at the border between business and technology: I build dashboards, automate workflows and turn market databases into analyses that support portfolio decisions.",
  location: 'São Paulo, SP — Brazil',
}

export const stack = [
  'Python',
  'SQL',
  'Git',
  'Github',
  'Supabase',
  'Power BI / DAX',
  'Power Automate',
  'Advanced Excel',
  'SAP',
  'React',
  'AWS',
  'Streamlit',
  'Microsoft Copilot 365',
  'Claude',
]

export const stackGroups = [
  {
    id: 'dados',
    label: 'Data & BI',
    descricao: 'Modeling, metrics and visualization for decision-making.',
    items: ['Power BI', 'DAX', 'SQL', 'SQLite', 'Advanced Excel', 'Big Data', 'Power Query'],
  },
  {
    id: 'dev',
    label: 'Development',
    descricao: 'From data-collection automation to the interface the team uses.',
    items: ['Python', 'Java', 'React', 'Tailwind CSS', 'Streamlit', 'Playwright', 'Pandas'],
  },
  {
    id: 'plataformas',
    label: 'Platforms',
    descricao: 'Where the processes run and the data lives.',
    items: ['Power Automate', 'SharePoint', 'Microsoft Forms', 'Microsoft Teams', 'Supabase', 'SAP', 'AWS', 'Microsoft 365', 'Vercel'],
  },
]

export const stats = [
  { value: '6', label: 'data, AI and automation projects delivered' },
  { value: '3', label: 'fronts: BI, automation and market intelligence' },
  { value: '100%', label: 'focus on processes that run on their own' },
]

// ----------------------------- ABOUT -----------------------------

export const about = {
  title: 'About',
  lead:
    'I like problems that start with a messy spreadsheet and end in a dashboard someone uses every week.',
  paragraphs: [
    "I started by looking at pharmaceutical market data — PMB and IQVIA databases, market share, CAGR, NCM classification — and quickly realized the most valuable part wasn't the number itself, but the path to it: how to collect it, how to standardize it and how to deliver it so leadership can read it in thirty seconds.",
    'From there I went from operating tools to building them: Python scripts to collect and clean data, DAX measures to keep metrics consistent, Power Automate flows to eliminate manual steps, and React and Streamlit applications when the team needed something with an interface.',
    'Today my focus is exactly that combination — data analysis, automation and digital product development — applied to real business problems, with deliverables that outlive the presentation.',
  ],
  education: [
    {
      title: 'Technical Degree in Administration',
      org: 'In progress',
      detail: 'Management, finance and accounting applied to reading the business.',
    },
    {
      title: 'AWS Technical Essentials',
      org: 'AWS Skill Builder',
      detail: 'Cloud fundamentals, compute, storage and security.',
    },
    {
      title: 'Young Talents Program',
      org: 'Libbs Farmacêutica',
      detail: 'Innovation projects presented directly to leadership.',
    },
  ],
  values: [
    {
      title: 'Accuracy before looks',
      text: 'A wrong number on a pretty dashboard is worse than a raw spreadsheet. I validate the calculation before thinking about layout.',
    },
    {
      title: 'Automate the repetitive',
      text: "If a task repeats every week, it becomes a flow. The team's time goes back to analysis.",
    },
    {
      title: 'Simplicity that communicates',
      text: 'Clean interface, clear hierarchy and the key information up front.',
    },
  ],
}

// --------------------------- PROJECTS ----------------------------

const projectsEn = {
  'pesquisa-de-precos': {
    title: 'Price Research by Molecule',
    category: 'Development',
    badge: 'v2 live',
    role: 'Concept, development and deployment',
    summary:
      'Web application that researches drug prices by molecule from real sources — the official CMED/Anvisa database, the Drogaria São Paulo API and Ultrafarma HTML — and delivers a ready-to-use Excel spreadsheet.',
    highlights: [
      'Real data: CMED/Anvisa, Drogaria São Paulo API and Ultrafarma HTML extraction',
      'Up to 15 molecules per search, with caching and filters by pharmacy and laboratory',
      'Excel export ready for analysis · deployed on Vercel',
    ],
    problem:
      'Drug price tracking was done by hand: open each pharmacy, search molecule by molecule, copy values and build a spreadsheet. The first version automated this with AI reading the pages, but the AI sometimes misread or "invented" presentations — and a price cannot be approximated.',
    solution:
      'I rebuilt the system from scratch using only structured sources: the official CMED/Anvisa table as the maximum price reference (PMC), the public Drogaria São Paulo API and direct extraction from the Ultrafarma HTML. Results are normalized into a single table, with laboratory, discount and unit price identified, and exported to an Excel file ready for the team.',
    versions: [
      {
        date: 'First version',
        status: 'discontinued',
        title: 'Prototype with AI reading the pages',
        text:
          "Streamlit + Playwright opened each pharmacy's search and an AI model (Gemini) interpreted the page to build the report. It worked as a proof of concept, but depended on the AI's reading.",
        points: [
          'Streamlit interface with an AI API key',
          'Collection via automated browser (Playwright)',
          'AI extracted product, presentation and price',
          'Results required manual checking',
        ],
      },
      {
        date: 'Current version',
        status: 'live',
        title: 'Real databases, own application and Vercel deployment',
        text:
          'Complete rewrite: no AI in the path of the number. Each source is read in the most reliable way possible and the result becomes a single table with direct Excel export.',
        points: [
          'CMED/Anvisa as the official price base (PMC)',
          'Drogaria São Paulo API and Ultrafarma HTML',
          'Up to 15 molecules per search, with caching',
          'Ready-to-use Excel with one click',
        ],
      },
    ],
    changes: [
      { label: 'Data source', before: 'AI interpreting the page', after: 'Official CMED, API and structured HTML' },
      { label: 'Reliability', before: 'Manual checking required', after: 'Price exactly as in the source' },
      { label: 'Search', before: '1 molecule at a time', after: 'Up to 15 molecules at once' },
      { label: 'Delivery', before: 'Report to review', after: 'Ready-to-use Excel spreadsheet' },
      { label: 'Access', before: 'Local Streamlit app', after: 'Web application on Vercel with login' },
    ],
    process: [
      {
        title: 'Lessons from v1',
        text: 'I mapped where the first version went wrong: almost always in the AI interpretation (swapped presentation, promotional price mistaken). The conclusion was to take AI out of the path of the number.',
      },
      {
        title: 'Choosing the sources',
        text: 'For each source, the most stable way of reading it: the official CMED/Anvisa file, the public Drogaria São Paulo API and direct parsing of the Ultrafarma HTML.',
      },
      {
        title: 'Normalization',
        text: 'All sources converge to the same format: molecule, pharmacy, product, laboratory, quantity, price, "from" price, discount and unit price.',
      },
      {
        title: 'Interface',
        text: 'Search for several molecules at once, pharmacy selection, summary cards per molecule (lowest price, average, maximum, laboratories) and a table with filters.',
      },
      {
        title: 'Excel and deployment',
        text: 'Export of the filtered table to a ready-to-use Excel file and publication on Vercel with login access and caching to avoid repeating searches.',
      },
    ],
    results: [
      { value: '3 real sources', label: 'CMED/Anvisa, Drogaria São Paulo and Ultrafarma' },
      { value: '0 AI on price', label: 'the number is always the same as the source' },
      { value: '1 click', label: 'from search to ready Excel spreadsheet' },
    ],
    gallery: [
      { caption: 'v2 — search for several molecules and pharmacy selection.' },
      { caption: 'v2 — summary per molecule and table with filters and Excel export.' },
      { caption: 'v1 — Streamlit prototype with AI (discontinued).' },
      { caption: 'v1 — AI-generated report, which required checking.' },
    ],
    code: [
      {
        label: 'CMED/Anvisa database',
        description:
          'Reads the official CMED price list and filters by molecule, using the PMC as the maximum consumer price reference.',
      },
      {
        label: 'Drogaria São Paulo API',
        description:
          "Queries the pharmacy's search API, which already returns price, \"from\" price and brand structured — no page interpretation.",
      },
      {
        label: 'Ultrafarma HTML',
        description:
          'Direct extraction from the search page HTML with selectors, no automated browser and no AI.',
      },
      {
        label: 'Ready-to-use Excel',
        description:
          'Consolidates the sources, calculates discount and unit price and generates the formatted spreadsheet.',
      },
    ],
    stackDetail: [
      { name: 'React', use: 'Search interface, summary cards and table with filters' },
      { name: 'Python', use: 'Collection, normalization and business rules' },
      { name: 'CMED/Anvisa', use: 'Official maximum consumer price base (PMC)' },
      { name: 'APIs & HTML', use: 'Drogaria São Paulo API and Ultrafarma HTML parsing' },
      { name: 'Excel', use: 'Consolidated spreadsheet ready for use' },
      { name: 'Vercel', use: 'Deployment, login access and caching' },
    ],
  },

  'sprint-relampago': {
    title: 'Lightning Sprint: an online Scrum game',
    category: 'Development',
    badge: 'New',
    role: 'Group project: game concept and development of the digital version',
    summary:
      "Real-time multiplayer game to practice Scrum and the semester's tools (SIPOC, flowchart, empathy map, AS-IS / TO-BE). Each team becomes the Scrum Team of a startup, gets a surprise theme and solves its cards in a 5-minute Sprint, right in the browser.",
    highlights: [
      'Full match: joining the room, Planning, Sprint, Review and final scoreboard on the big screen',
      'All screens updated at the same time, with timer, Daily and requirement change',
      "10 cards, one semester tool in each, with automatic grading on 8 of them",
    ],
    problem:
      "The course challenge at SENAI was to create a game to practice agile methodologies and review the tools seen in the semester. Our group's first version was on paper, which limited the dynamic: no shared timer, no automatic grading and no scoreboard between teams.",
    solution:
      'I took the game beyond paper and built the digital version. The whole room joins by phone or computer with the code on the big screen, chooses PO and Scrum Master, and each person receives a card. Timer, Daily, requirement change, grades and scoreboard are synchronized across all screens, with a Supabase database and Vercel deployment, at no cost and with nothing to install.',
    process: [
      {
        title: 'From paper to digital',
        text: 'We started from the paper game rules and decided what needed to become a screen: room with code, roles, cards, timer and scoreboard.',
      },
      {
        title: 'Match flow',
        text: 'Five moments: Join, Planning (the wheel picks the theme and the PO hands out the cards), 5-minute Sprint, Review with Retrospective and Result.',
      },
      {
        title: '10-card backlog',
        text: "Each card applies a semester tool to the round's theme. Eight are drag, connect and sort, with automatic grading; the two drawing cards are graded by the Company.",
      },
      {
        title: 'Real time and security',
        text: "Supabase keeps all screens up to date. The answer key stays protected on the server and the PO's question is truly anonymous.",
      },
      {
        title: 'Scoring and deployment',
        text: 'The grade combines card performance, Sprint Goal, Daily and Retrospective. The site runs on Vercel and there is a plan B: if the internet goes down, we use the paper version.',
      },
    ],
    results: [
      { value: '5 minutes', label: 'per Sprint, with teams of 5 to 6 people' },
      { value: '10 cards', label: 'covering Scrum, process mapping and Design Thinking' },
      { value: 'R$ 0', label: 'free Vercel and Supabase plans' },
    ],
    gallery: [
      { caption: "Round theme drawn by the wheel: problem, team mission and tools." },
      { caption: 'SIPOC card during the Sprint, with timer and team board.' },
      { caption: 'Requirement change at 2:00 and Daily: the PO decides who swaps cards.' },
      { caption: 'Result: podium and scoreboard with cards, Goal, Daily and Retrospective.' },
    ],
    code: [
      {
        label: 'Team scoring',
        description:
          'Scoreboard rules in a single function: average of the card grades (the requirement-change card counts double) plus bonuses. Simplified version.',
      },
      {
        label: 'Real time with Supabase',
        description:
          'Each screen subscribes to room changes; when something changes in the database, local state is updated. Table names simplified.',
      },
      {
        label: 'Sprint events',
        description: 'Timeline of the 5-minute Sprint: what triggers at each moment.',
      },
    ],
    stackDetail: [
      { name: 'React', use: 'Game screens, interactive cards and team board' },
      { name: 'JavaScript', use: 'Match rules, scoring and synchronization' },
      { name: 'Tailwind CSS', use: 'Responsive interface, with two themes: white and red, blue and black' },
      { name: 'Supabase', use: 'Database and real time across all screens' },
      { name: 'Vercel', use: 'Hosting: students just open the address in the browser' },
    ],
  },

  'leads-juridico': {
    title: 'AI Lead Radar',
    category: 'AI',
    badge: 'New',
    role: 'Concept, development and AI integration',
    summary:
      'Internal system for a legal consultancy that centralizes leads from all channels, uses AI to classify the area of law, urgency and conversion chance, and makes sure no contact goes unanswered.',
    highlights: [
      'Automatic AI triage: area, urgency, summary and conversion score',
      'Visual pipeline from first contact to signed contract',
      'Deadline and cooling-lead alerts, with follow-up suggestions',
    ],
    problem:
      "Contacts from potential clients arrived via WhatsApp, website, Instagram and referrals, each in a different place. There was no way to know which cases were most urgent, who was handling each person or how many leads had gone unanswered — and in law, being slow to reply can mean missing a client's deadline.",
    solution:
      'I built an internal system that receives leads from all channels in one place. As soon as a lead comes in, the AI reads the message, identifies the area of law, the urgency and the documents mentioned, and generates a summary and a conversion score. The team works in a visual pipeline, receives deadline and stalled-lead alerts, and follows the funnel on a lead-capture dashboard.',
    process: [
      {
        title: 'Understanding the intake',
        text: 'I mapped with the team where leads came from, which questions were asked in triage and at which point contacts were lost.',
      },
      {
        title: 'Unified intake',
        text: 'Integration of the intake channels into a single base, creating the lead automatically with source, time and conversation history.',
      },
      {
        title: 'AI triage',
        text: 'Structured prompt that returns JSON with area, sub-area, urgency, documents mentioned, summary and score — validated before saving, so the flow never breaks.',
      },
      {
        title: 'Pipeline and alerts',
        text: 'Kanban by stage (new, qualified, in contact, consultation scheduled, hired), with deadline alerts and alerts for leads with no reply for over 48h.',
      },
      {
        title: 'Lead-capture dashboard',
        text: "Month's funnel, conversion by area, lead source, first-response time and a list of AI-suggested priorities.",
      },
    ],
    results: [
      { value: 'Minutes', label: 'first-response time, previously measured in hours' },
      { value: 'One place', label: 'all intake channels centralized' },
      { value: 'No forgotten lead', label: 'automatic follow-up alerts' },
    ],
    gallery: [
      { caption: 'Lead-capture dashboard: funnel, conversion by area and AI priorities.' },
      { caption: 'Lead pipeline ordered by AI score.' },
      { caption: 'Lead detail with the conversation and AI analysis.' },
    ],
    code: [
      {
        label: 'AI lead triage',
        description:
          'The AI receives the conversation and returns a structured JSON, which is validated before being saved.',
      },
      {
        label: 'Pipeline priority',
        description:
          'The AI score is combined with business rules to order who should be served first.',
      },
      {
        label: 'Follow-up alert',
        description: 'Query used by the routine that notifies the owner about stalled leads.',
      },
    ],
    stackDetail: [
      { name: 'Python', use: 'Business rules, integrations and scheduled routines' },
      { name: 'LLM (AI)', use: 'Triage, summary, score and message suggestion' },
      { name: 'React', use: 'Pipeline, lead detail and lead-capture dashboard' },
      { name: 'PostgreSQL', use: 'Single base of leads, stages and history' },
      { name: 'Pydantic', use: 'Validation of the AI response before saving' },
    ],
  },

  'dashboard-budget': {
    title: 'New Products Budget Dashboard',
    category: 'BI',
    role: 'Modeling, measures and dashboard design',
    summary:
      'Dashboard to track the new-products budget, with a planned vs. actual view and breakdown by project.',
    highlights: [
      'Modeling and DAX measures in Power BI',
      'Base prepared in Excel with XLOOKUP and SUMIFS',
      'Executive view for follow-up meetings',
    ],
    problem:
      'New-products budget tracking was scattered across separate spreadsheets per project. Consolidating planned vs. actual was laborious, the number changed depending on who put it together, and there was no single view for the follow-up meeting.',
    solution:
      'I modeled a single base with a projects table, calendar and entries, created DAX measures to standardize the metrics and designed a dashboard with an executive view at the top and breakdown by project below.',
    process: [
      {
        title: 'Consolidating the bases',
        text: 'Unified the per-project spreadsheets into a standardized structure, using XLOOKUP and SUMIFS to cross cost centers and categories.',
      },
      {
        title: 'Modeling',
        text: 'Star schema with an entries fact table and project, category and calendar dimensions.',
      },
      {
        title: 'DAX measures',
        text: 'Created planned, actual, balance, % consumption and variance measures, ensuring the same calculation in every visual.',
      },
      {
        title: 'Executive layout',
        text: 'Indicator cards at the top, monthly evolution in the middle and a detailed table per project, with visual highlight for budget overruns.',
      },
      {
        title: 'Refresh routine',
        text: 'Standardized the load so that refreshing the dashboard became a simple, repeatable step.',
      },
    ],
    results: [
      { value: 'Single source', label: 'no more divergence between spreadsheets' },
      { value: 'Planned vs. actual', label: 'visible by project and by month' },
      { value: 'Meeting-ready', label: 'dashboard replaced manual consolidation' },
    ],
    gallery: [
      { caption: 'Developer view: Dashboard home page — inside the BI tool' },
      { caption: 'Monthly evolution / General charts.' },
      { caption: 'Breakdown by project in the budget' },
    ],
    code: [
      {
        label: 'Base measures — DAX',
        description: 'Main budget indicators, always calculated from the same source.',
      },
      {
        label: 'Cumulative and comparison',
        description: 'Year-to-date actual and comparison with the same period of the previous year.',
      },
      {
        label: 'Overrun alert',
        description: 'Measure used in conditional formatting to highlight projects above budget.',
      },
      {
        label: 'Excel preparation',
        description: 'Formulas used to consolidate the source spreadsheets before loading.',
      },
    ],
    stackDetail: [
      { name: 'Power BI', use: 'Modeling, visuals and publishing' },
      { name: 'DAX', use: 'Budget measures, cumulative values and alerts' },
      { name: 'Power Query', use: 'Loading and cleaning the source bases' },
      { name: 'Excel', use: 'Prior consolidation with XLOOKUP and SUMIFS' },
    ],
  },

  'automacao-pagamentos': {
    title: 'Payment Request Automation',
    category: 'Automation',
    badge: 'v2 live',
    role: 'Process design and flow building',
    summary:
      'End-to-end digital flow that standardized the opening of requests and now follows the order to the end: real-time status, confirmation via Teams card and automatic reading of Coupa emails.',
    highlights: [
      'Real-time status: sent, awaiting confirmation, confirmed, declined and order placed',
      'Teams card that follows the order and only closes when it is placed',
      'Flow that reads Coupa approval and rejection emails and updates the item on its own',
    ],
    problem:
      'Payment requests arrived by email, each in a different format. Information was missing, orders sat idle with nobody knowing who had them, and there was no consolidated record of what had been requested. Even after the first automation, the requester still could not see which stage the order was in, and Coupa feedback had to be tracked by hand.',
    solution:
      'The form remains the single entry point, and each request creates a status item in the SharePoint list. A Teams card asks for confirmation of the PR (purchase requisition) opening, and a second flow reads Coupa emails, extracts the PR number, the PO (purchase order) number and the rejection reason, and updates the item. The requester is notified at each change and follows the status in real time.',
    versions: [
      {
        date: 'First version',
        status: 'previous',
        title: 'Form, approval and SharePoint record',
        text:
          'Standardized entry via Forms, approval orchestrated in Power Automate and centralized record in a SharePoint list, notifying the requester at each decision.',
        points: [
          'Form with required fields',
          'Approval with approved and rejected paths',
          'SharePoint list as history',
          'Status: in approval, approved and rejected',
        ],
      },
      {
        date: 'Current version',
        status: 'live',
        title: 'Real-time status, Teams card and Coupa feedback',
        text:
          'The flow now follows the order until it is placed: PR confirmation via Teams card and automatic status update from Coupa emails.',
        points: [
          'Five statuses: sent, awaiting confirmation, confirmed, declined and order placed',
          'Teams card to confirm or cancel the PR opening',
          'Reading of Coupa emails (PR, PO and rejection reason)',
          'Card stays open until the order is placed',
        ],
      },
    ],
    changes: [
      { label: 'Status', before: 'In approval, approved and rejected', after: 'Sent, awaiting confirmation, confirmed, declined and order placed' },
      { label: 'Updates', before: 'At each approver decision', after: 'In real time, including from Coupa' },
      { label: 'Confirmation', before: 'Standard Power Automate approval', after: 'Teams card with confirm or cancel' },
      { label: 'End of cycle', before: 'Flow ended at the decision', after: 'Card follows the order until it is placed' },
      { label: 'Coupa feedback', before: 'Manual tracking', after: 'Email read and item updated automatically' },
    ],
    process: [
      {
        title: 'Entry and attachment check',
        text: 'Each Forms response triggers the flow. A condition checks the attachment: without a photo, the flow sends an email; with a photo, it parses the response JSON and gets the file content by path.',
      },
      {
        title: 'Status record',
        text: 'In parallel, the flow creates the item in the SharePoint status list, which becomes the single source of tracking.',
      },
      {
        title: 'Confirmation in Teams',
        text: 'The flow builds a card and sends it in Teams to the person responsible for opening the PR. If they confirm, the status becomes PR opened and the requester is notified; if they cancel, the status becomes cancelled.',
      },
      {
        title: 'Coupa feedback',
        text: 'A second flow is triggered when a Coupa email arrives. If it is an approval or rejection, it extracts the PR number, PO number and rejection reason from the subject and body.',
      },
      {
        title: 'Update and notification',
        text: 'The flow looks up the item in the list by the extracted reference; if found, it updates the status and notifies the requester.',
      },
    ],
    results: [
      { value: 'Live status', label: 'from submission to order placed' },
      { value: 'No typing', label: 'PR, PO and reason extracted from the Coupa email' },
      { value: 'Single entry', label: 'no more loose requests by email' },
    ],
    gallery: [
      { caption: 'Request form with required fields.' },
      { caption: 'v2 — Forms trigger, attachment check and status item creation.' },
      { caption: 'v2 — Teams card and decision: PR opened or cancelled.' },
      { caption: 'v2 — flow triggered by the Coupa email.' },
      { caption: 'v2 — extraction of PR, PO and reason, item lookup and status update.' },
      { caption: 'Tracking list in SharePoint with status.' },
      { caption: 'v1 — approval flow (previous version).' },
    ],
    code: [
      {
        label: 'Flow 1: from request to Teams',
        description: 'Logical design of the flow triggered by Forms.',
      },
      {
        label: 'Flow 2: Coupa feedback',
        description: 'Flow triggered when the Coupa email arrives, which updates the order status.',
      },
      {
        label: 'Status stages',
        description: 'Stages the requester follows, from submission to order placed.',
      },
      {
        label: 'SharePoint list fields',
        description: 'Structure of the list that records and gives traceability to each request.',
      },
    ],
    stackDetail: [
      { name: 'Microsoft Forms', use: 'Standardized entry with required fields' },
      { name: 'Power Automate', use: 'Orchestration, email reading and status updates' },
      { name: 'SharePoint', use: 'Centralized record and order status' },
      { name: 'Microsoft Teams', use: 'PR opening confirmation card' },
      { name: 'Outlook', use: 'Trigger from Coupa emails and requester notifications' },
      { name: 'Coupa', use: 'Procurement system: source of PR, PO and rejection reason' },
    ],
  },

  'inteligencia-de-mercado': {
    title: 'Pharmaceutical Market Intelligence',
    category: 'Data',
    role: 'Analysis, consolidation and presentation',
    summary:
      'Recurring analyses of PMB and IQVIA databases to read channels, molecule evolution, launches and competitive positioning.',
    highlights: [
      'Market share, CAGR and evolution by channel (retail and institutional)',
      'Portfolio NCM classification and research',
      'Data consolidation into reports and executive presentations',
    ],
    problem:
      'Market databases arrive large, with many product lines, molecule presentations and channel cuts. Answering simple questions — how a class evolved, who launched what in recent years, how much each channel weighs — meant redoing the same manual work every time.',
    solution:
      'I structured a repeatable processing and analysis workflow: standardizing the bases, consistent calculation of share, evolution and CAGR, clear separation between retail and institutional, and delivery as editable spreadsheets and presentations ready for leadership.',
    process: [
      {
        title: 'Base standardization',
        text: 'Cleaning product and laboratory names, adjusting types and organizing by year, channel and molecule.',
      },
      {
        title: 'Channel cut',
        text: 'Separation between retail and institutional (No Retail), ensuring each reading uses the correct cut.',
      },
      {
        title: 'Indicators',
        text: 'Calculation of market share, year-over-year evolution and CAGR, validating the numbers before any chart.',
      },
      {
        title: 'Reading launches',
        text: 'Identifying new products by period to map competitive movement in the class.',
      },
      {
        title: 'Delivery',
        text: 'Editable spreadsheets with tabs separated by analysis type and executive presentations with the reading ready.',
      },
    ],
    results: [
      { value: 'Repeatable process', label: 'same analysis, no starting from scratch' },
      { value: 'Retail vs. institutional', label: 'standardized channel cut' },
      { value: 'Decision-ready', label: 'delivered in executive format' },
    ],
    gallery: [
      { caption: 'Class evolution by year and by channel.' },
      { caption: 'Market share of the main players.' },
      { caption: 'Consolidated spreadsheet with evolution and units-per-year tabs.' },
    ],
    code: [
      {
        label: 'Base processing',
        description: 'Standardization of the market base and creation of the channel cut.',
      },
      {
        label: 'Share, evolution and CAGR',
        description: 'Indicators always calculated the same way, to avoid divergence between analyses.',
      },
      {
        label: 'Launches in the period',
        description: 'Identification of products that started to exist in the base within a window of years.',
      },
      {
        label: 'Supporting Excel formulas',
        description: 'Calculations used in the spreadsheets delivered to the team.',
      },
    ],
    stackDetail: [
      { name: 'Advanced Excel', use: 'SUMIFS, XLOOKUP and base consolidation' },
      { name: 'Python / pandas', use: 'Processing and indicator calculation' },
      { name: 'Power BI', use: 'Visualization and reading by channel' },
      { name: 'PowerPoint', use: 'Executive presentation of results' },
    ],
  },
}

export const projects = pt.projects.map((base) => {
  const o = projectsEn[base.slug] || {}
  return {
    ...base,
    ...o,
    versions: base.versions && o.versions ? mergeList(base.versions, o.versions) : base.versions,
    gallery: o.gallery ? mergeList(base.gallery, o.gallery) : base.gallery,
    code: o.code ? mergeList(base.code, o.code) : base.code,
  }
})

export const getProject = (slug) => projects.find((p) => p.slug === slug)

// ---------------------------- ASK ME -----------------------------

export const askMe = {
  avatar: pt.askMe.avatar,
  titulo: 'Ask me',
  subtitulo: 'Quick answers about how I work',
  placeholder: 'Pick a question below 👇',
  perguntas: [
    {
      pergunta: 'How do you start a new project?',
      resposta:
        "By understanding the pain before the tool. I ask who uses it, how often and what is blocking them today — only then do I decide whether it becomes a dashboard, an automated flow or a script. A lot of what looks like a technology problem is actually a process problem.",
    },
    {
      pergunta: 'What do you do at Libbs?',
      resposta:
        "I work in the New Products Management, within the Innovation Directorate. In practice, I support portfolio decisions with market analysis and build the tools the team uses: Power BI dashboards, Power Automate automations and in-house Python applications.",
    },
    {
      pergunta: 'Data or development?',
      resposta:
        "Both, and that's exactly where I'm most effective. Analyzing well tells me what needs to exist; knowing how to develop lets me build it. Delivering the number along with the tool that keeps it updated is worth far more than just delivering the slide.",
    },
  ],
}

// -------------------------- CERTIFICATIONS -------------------------

export const certificationsProfileUrl = pt.certificationsProfileUrl

const certsEn = [
  {
    title: 'AWS Technical Essentials',
    date: 'Sep 2026',
    description:
      'Fundamentals of cloud computing and the main AWS services: EC2, S3, RDS, VPC, IAM, Lambda and DynamoDB, plus security, networking and billing models.',
    skills: ['Cloud', 'AWS', 'Data Engineering'],
  },
  {
    title: 'Inside Cybersecurity',
    date: 'Sep 2026',
    description:
      'Information security concepts, attack vectors and protection best practices applied to the corporate environment.',
    skills: ['Cybersecurity', 'IT'],
  },
  {
    title: 'Python for Data',
    date: 'Aug 2026',
    description:
      'Data manipulation and analysis with Python, from cleaning databases to extracting indicators.',
    skills: ['Python', 'Data Analysis'],
  },
  {
    title: 'SQLite Online',
    date: 'Aug 2026',
    description:
      'Relational database modeling and queries: joins, aggregations and structuring data for analysis.',
    skills: ['SQL', 'SQLite', 'Databases'],
  },
  {
    title: 'Excel',
    date: 'Aug 2026',
    description:
      'Advanced functions, database organization and building analytical spreadsheets to support decisions.',
    skills: ['Excel', 'Microsoft 365'],
  },
  {
    title: 'Big Data',
    date: 'May 2026',
    description:
      'Fundamentals of large data volumes, architecture and analytical application in a business context.',
    skills: ['Big Data', 'Data Analysis'],
  },
  {
    title: 'Java: Applying Object Orientation',
    date: 'May 2026',
    description:
      'Classes, inheritance, encapsulation and polymorphism — object-oriented foundations applied in Java.',
    skills: ['Java', 'OOP'],
  },
]

export const certifications = mergeList(pt.certifications, certsEn)

// --------------------------- EXPERIENCE ----------------------------

export const experience = [
  {
    ...pt.experience[0],
    role: 'Young Talent — Innovation and Business Development',
    period: 'Current',
    area: 'New Products Management — Retail',
    description:
      "Working in the new products area, supporting portfolio decisions with market data analysis and building digital solutions for the team's processes.",
    bullets: [
      'Development of Power BI dashboards to track budget and performance of new products.',
      'Automation of internal processes with Power Automate, Forms and SharePoint, reducing manual steps and rework.',
      'Market analyses with PMB and IQVIA databases: market share, CAGR, evolution by channel, launches and NCM.',
      'Building in-house Python tools to collect and process recurring data.',
      'Preparing executive presentations and support materials for leadership.',
      'Participation in the Young Talents program, presenting innovation projects.',
    ],
  },
]

export const skillGroups = [
  {
    title: 'Data & BI',
    items: ['Power BI', 'DAX', 'SQL', 'Advanced Excel', 'XLOOKUP / SUMIFS', 'Data modeling'],
  },
  {
    title: 'Development',
    items: ['Python', 'React', 'Vite', 'Tailwind CSS', 'Streamlit', 'Playwright', 'HTML / CSS'],
  },
  {
    title: 'Automation & Platforms',
    items: ['Power Automate', 'Microsoft Forms', 'SharePoint', 'Microsoft Teams', 'Supabase', 'SAP', 'Microsoft 365', 'AWS'],
  },
  {
    title: 'Business',
    items: [
      'Market intelligence',
      'Competitive analysis',
      'Process management',
      'Executive presentations',
      'Pharmaceutical sector',
    ],
  },
]
