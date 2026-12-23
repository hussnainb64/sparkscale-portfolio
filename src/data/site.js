// Single source of truth for all site content.
// Only real, supplied information lives here — no invented links, metrics or testimonials.

export const brand = {
  name: 'SparkScale',
  founder: 'Hussnain Ali',
  tagline: 'Building Digital Experiences That Scale.',
  email: 'sparkscale75@gmail.com',
  // Add real URLs here when they exist; empty values are hidden everywhere.
  socials: {
    linkedin: '',
    github: 'https://github.com/hussnainb64',
  },
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export const aboutPoints = [
  { title: 'Software Engineering', text: 'A foundation in software engineering principles — structure, maintainability and sound architecture.' },
  { title: 'Full-Stack Development', text: 'Interfaces, APIs and databases built end to end, so every layer fits together.' },
  { title: 'AI Engineering', text: 'Designing and building AI-powered features (intelligent assistants, LLM integrations and automation) that solve real problems.' },
  { title: 'Problem-Solving Mindset', text: 'Breaking complex requirements into clear, workable solutions.' },
  { title: 'Business-Focused', text: 'Software shaped around how a business actually operates and grows.' },
  { title: 'Continuous Learning', text: 'Always refining skills and adopting better tools and practices.' },
]

export const services = [
  {
    icon: 'Globe',
    title: 'Web Development',
    items: ['Modern responsive websites', 'Business websites', 'Landing pages', 'Performance optimization'],
  },
  {
    icon: 'Layers',
    title: 'Full-Stack Development',
    items: ['Frontend and backend systems', 'REST APIs', 'Database integration', 'Authentication systems'],
  },
  {
    icon: 'LayoutDashboard',
    title: 'Custom Management Systems',
    items: ['Inventory management', 'Billing and invoicing', 'Business dashboards', 'Reporting and analytics'],
  },
  {
    icon: 'PenTool',
    title: 'UI/UX Development',
    items: ['Modern interfaces', 'Responsive experiences', 'Interactive components', 'User-focused design'],
  },
  {
    icon: 'Sparkles',
    title: 'AI Engineering & Integration',
    items: ['AI-powered features', 'Intelligent assistants', 'LLM and API integrations', 'Workflow automation'],
  },
  {
    icon: 'Rocket',
    title: 'Website Deployment & Maintenance',
    items: ['Hosting configuration', 'Domain setup', 'Deployment', 'Ongoing maintenance'],
  },
]

export const projects = [
  {
    id: 'jalalpur',
    number: '01',
    title: 'Jalalpur Interior Wall Trend',
    category: 'Inventory Management System',
    description:
      'A business management platform designed to streamline inventory, billing, stock tracking, customer transactions, and business operations.',
    tech: ['React', 'Node.js', 'Express', 'MySQL', 'Prisma', 'Tailwind CSS'],
    features: ['Inventory management', 'Billing and invoicing', 'Customer records', 'Stock tracking', 'Business dashboard', 'Reporting'],
    preview: 'inventory',
    // Real screenshots, cropped to the app's content area (no personal or customer details).
    screens: [
      { src: '/projects/jalalpur/dashboard.webp', label: 'Dashboard', alt: 'Jalalpur Interior Wall Trend dashboard with low-stock alerts and stock and sales summary cards' },
      { src: '/projects/jalalpur/billing.webp', label: 'Generate bill', alt: 'Bill generation screen with product search, bill number, date and customer details' },
      { src: '/projects/jalalpur/returns.webp', label: 'Returns', alt: 'Returns screen showing return totals, restocked units and a searchable returns list' },
      { src: '/projects/jalalpur/stock.webp', label: 'Stock quantity', alt: 'Stock quantity screen listing total stock and stock status by category' },
      { src: '/projects/jalalpur/history.webp', label: 'History', alt: 'History archive of every bill, including returns and deleted bills, with PDF download' },
      { src: '/projects/jalalpur/maintenance.webp', label: 'Maintenance mode', alt: 'Owner-only maintenance mode dialog that temporarily locks employees out with a custom message' },
    ],
    liveUrl: 'https://www.jalalpurinterior.com/login',
    sourceUrl: '',
  },
  {
    id: 'sparkscale-ims',
    number: '02',
    title: 'SparkScale IMS',
    category: 'Manufacturing Inventory Software',
    description:
      'Desktop inventory and production software for manufacturers. It runs fully offline on the office network, with no internet needed, and can also be used online. Owners, administrators and employees each sign in to their own role, and the server enforces what each role can see and do.',
    tech: ['Electron', 'React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
    features: [
      'Works offline or online',
      'Owner, admin and employee roles',
      'Stock ledger and warehouses',
      'Purchasing and goods receipts',
      'Bills of materials and production',
      'Quality inspections',
      'Excel and PDF reports',
      'Backups and audit log',
    ],
    // Full 1280x800 app window. Server address, sign-in details and backup checksums are blurred.
    screenSize: [1280, 800],
    screens: [
      { src: '/projects/sparkscale/dashboard.webp', label: 'Dashboard', alt: 'SparkScale IMS dashboard with products, warehouses, low-stock, inventory value, purchase and production figures' },
      { src: '/projects/sparkscale/products.webp', label: 'Products', alt: 'Products list with type, available stock, minimum level, stock status, average cost and stock value' },
      { src: '/projects/sparkscale/stock.webp', label: 'Stock balances', alt: 'Stock balances per product and warehouse, with on-hand, reserved and available quantities' },
      { src: '/projects/sparkscale/reports.webp', label: 'Reports', alt: 'Reports overview covering inventory, purchasing, manufacturing and quality' },
      { src: '/projects/sparkscale/valuation.webp', label: 'Inventory valuation', alt: 'Inventory valuation report with filters and Excel and PDF export' },
      { src: '/projects/sparkscale/users.webp', label: 'Users & roles', alt: 'Users screen listing accounts with roles such as Owner/Admin, managers and Employee' },
      { src: '/projects/sparkscale/backups.webp', label: 'Backups', alt: 'Backups screen with backup history and safe restore instructions' },
      { src: '/projects/sparkscale/signin.webp', label: 'Sign in', alt: 'SparkScale IMS sign-in screen showing an encrypted connection to the office server' },
      { src: '/projects/sparkscale/server-setup.webp', label: 'Server setup', alt: 'First-run setup that connects the desktop app to the office server with its certificate' },
    ],
    liveUrl: '',
    sourceUrl: '',
  },
  {
    id: 'lexify',
    number: '03',
    title: 'Lexify',
    category: 'LegalTech Web Application',
    description:
      'A legal technology platform that lets people create, sign and send legal notices online, find lawyers near them and book appointments. An AI assistant answers questions in English, Urdu or Roman Urdu. Users, lawyers and administrators each have their own panel.',
    tech: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'React (admin panel)', 'Groq AI', 'Leaflet maps', 'jsPDF'],
    features: [
      'Legal notice generator',
      'AI legal assistant',
      'Digital signature pad',
      'Notice delivery by email',
      'Nearby lawyers on a map',
      'Appointment booking',
      'User and lawyer dashboards',
      'Admin panel',
    ],
    preview: 'legal',
    // Screenshots of the local build, signed in as a fictitious demo user. No real accounts or client data.
    screenSize: [1280, 800],
    screens: [
      { src: '/projects/lexify/home.webp', label: 'Home', alt: 'Lexify home page: Legal Notice Generator, create, sign and send legal notices online in minutes' },
      { src: '/projects/lexify/services.webp', label: 'Services', alt: 'Service cards for the legal notice generator, digital signature pad and notice delivery system' },
      { src: '/projects/lexify/generate-notice.webp', label: 'Generate notice', alt: 'Legal notice form with sender, recipient and notice type fields' },
      { src: '/projects/lexify/ai-assistant.webp', label: 'AI assistant', alt: 'AI legal assistant chat that answers in Urdu, English or Roman Urdu' },
      { src: '/projects/lexify/signature.webp', label: 'Digital signature', alt: 'Digital signature pad with a drawn signature and clear, save and download buttons' },
      { src: '/projects/lexify/find-lawyers.webp', label: 'Nearby lawyers', alt: 'Find nearby lawyers on a map, with filters for location, specialization and experience' },
      { src: '/projects/lexify/how-it-works.webp', label: 'How it works', alt: 'Three steps: fill the form, add a digital signature, generate and download the PDF' },
      { src: '/projects/lexify/user-dashboard.webp', label: 'User dashboard', alt: 'User dashboard with documents, appointments, saved lawyers and quick actions' },
      { src: '/projects/lexify/lawyer-panel.webp', label: 'Lawyer panel', alt: 'Lawyer panel with appointments, cases, earnings and generated notices' },
    ],
    liveUrl: '',
    sourceUrl: '',
  },
  {
    id: 'agentforge',
    number: '04',
    title: 'AgentForge',
    category: 'AI Agent Platform',
    description:
      'A platform for building, testing and running AI agents. You describe an agent in your own words and the builder sets it up, then give it knowledge bases to answer from and automations that run it on a schedule. Teams share a workspace with roles, credits and billing, and can publish their best agents to a moderated public directory.',
    tech: ['Google Gemini', 'Gemini Embedding', 'Retrieval (RAG)', 'AI agents', 'Workflow automation'],
    features: [
      'Create agents from a description',
      'Chat with answers from your documents',
      'Knowledge bases from files, text and web pages',
      'Scheduled and triggered automations',
      'Testing lab with prompt-injection checks',
      'Monitoring of runs, failures and credits',
      'Workspaces, members and roles',
      'Public agent directory',
    ],
    // Screenshots of a demo workspace (Brightleaf Studio) with sample agents. No real accounts or customer data.
    screenSize: [1280, 800],
    screens: [
      { src: '/projects/agentforge/overview.webp', label: 'Overview', alt: 'AgentForge workspace overview with available credits, agents, documents and members' },
      { src: '/projects/agentforge/create-agent.webp', label: 'Create an agent', alt: 'Create an AI agent by describing it in your own words, with model choice and starter templates' },
      { src: '/projects/agentforge/chat.webp', label: 'Agent chat', alt: 'Support Desk Assistant chat answering return and refund questions from its knowledge base' },
      { src: '/projects/agentforge/knowledge-base.webp', label: 'Knowledge base', alt: 'Help center knowledge base with documents, ways to add knowledge and the agents allowed to read it' },
      { src: '/projects/agentforge/automation-builder.webp', label: 'Automation builder', alt: 'Weekly market brief automation that runs on a schedule and asks an agent to write the brief' },
      { src: '/projects/agentforge/testing-lab.webp', label: 'Testing lab', alt: 'Agent tests including standard prompt-injection attacks, with version and repeat options' },
      { src: '/projects/agentforge/monitoring.webp', label: 'Monitoring', alt: 'Monitoring of agent runs, failures, slowest runs and credits, plus automation status' },
      { src: '/projects/agentforge/directory.webp', label: 'Agent directory', alt: 'Public agent directory with search, categories and moderated agents anyone can try' },
    ],
    liveUrl: '',
    sourceUrl: '',
  },
]

export const technologies = [
  { name: 'React', icon: 'siReact' },
  { name: 'JavaScript', icon: 'siJavascript' },
  { name: 'TypeScript', icon: 'siTypescript' },
  { name: 'Node.js', icon: 'siNodedotjs' },
  { name: 'Express.js', icon: 'siExpress' },
  { name: 'MongoDB', icon: 'siMongodb' },
  { name: 'Mongoose', icon: 'siMongoose' },
  { name: 'MySQL', icon: 'siMysql' },
  { name: 'PostgreSQL', icon: 'siPostgresql' },
  { name: 'Prisma', icon: 'siPrisma' },
  { name: 'Zod', icon: 'siZod' },
  { name: 'Electron', icon: 'siElectron' },
  { name: 'JWT', icon: 'siJsonwebtokens' },
  { name: 'Axios', icon: 'siAxios' },
  { name: 'Leaflet', icon: 'siLeaflet' },
  { name: 'jsPDF', icon: 'pdf' },
  { name: 'Groq AI', icon: 'ai' },
  { name: 'Tailwind CSS', icon: 'siTailwindcss' },
  { name: 'HTML5', icon: 'siHtml5' },
  { name: 'CSS3', icon: 'siCss' },
  { name: 'Git', icon: 'siGit' },
  { name: 'GitHub', icon: 'siGithub' },
  { name: 'REST APIs', icon: 'rest' },
  { name: 'Three.js', icon: 'siThreedotjs' },
]

export const philosophy = [
  {
    number: '01',
    title: 'Purpose First',
    text: 'Every project starts with understanding the problem.',
  },
  {
    number: '02',
    title: 'Built To Perform',
    text: 'Clean architecture, responsive design, and reliable functionality.',
  },
  {
    number: '03',
    title: 'Designed To Scale',
    text: 'Building digital solutions that can evolve with business needs.',
  },
]
