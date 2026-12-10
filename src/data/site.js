// Single source of truth for all site content.
// Only real, supplied information lives here — no invented links, metrics or testimonials.

export const brand = {
  name: 'SparkScale',
  founder: 'Hussnain Ali',
  tagline: 'Building Digital Experiences That Scale.',
  email: 'sparkscale75@gmail.com',
  phoneDisplay: '+92 371 4129991',
  whatsappNumber: '923714129991',
  whatsappUrl: 'https://wa.me/923714129991',
  // Add real URLs here when they exist; empty values are hidden everywhere.
  socials: {
    linkedin: '',
    github: '',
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
    title: 'AI Integration',
    items: ['AI-powered features', 'Intelligent assistants', 'API integrations', 'Workflow automation'],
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
    id: 'lexify',
    number: '02',
    title: 'Lexify',
    category: 'LegalTech Web Application',
    description:
      'A legal technology platform designed to simplify legal notice generation and connect users with legal professionals.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'AI integrations'],
    features: ['AI-powered legal assistance', 'Legal notice generation', 'Lawyer directory', 'Appointment booking', 'Document generation'],
    preview: 'legal',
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
  { name: 'MySQL', icon: 'siMysql' },
  { name: 'Prisma', icon: 'siPrisma' },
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
