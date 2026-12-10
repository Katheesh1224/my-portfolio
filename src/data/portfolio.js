export const profile = {
  name: 'Gobikatheesh Karunakaran', shortName: 'Gobikatheesh', title: 'Full Stack Software Engineer',
  summary: 'I design and build thoughtful digital experiences, from responsive interfaces to the systems that power them.',
  email: 'kgobi24lk@gmail.com', location: 'Kalmunai, Sri Lanka',
  githubUrl: 'https://github.com/Katheesh1224', linkedinUrl: 'https://www.linkedin.com/in/gobikatheesh-karunakaran/',
  canonicalBase: 'https://gobikatheesh-portfolio.netlify.app', resumeUrl: '/GobikatheeshCV_FullStack.pdf',
};

export const experiences = [
  { id: 'ticketyboo', organization: 'TicketyBoo', role: 'Founder & Full-Stack Software Engineer', period: 'Jan 2026 — Present', projectSlugs: ['ticketyboo'], contributions: [
    'Founded and independently developed an online movie ticket booking platform connecting cinema audiences and theatre partners.',
    'Architected Node.js and Express microservices for authentication, movies, showtimes, bookings, theatres and payments.',
    'Engineered Redis-based seat locking and booking validation to prevent concurrent double bookings.',
    'Integrated PayHere payments, webhook verification, idempotency, refunds and ticket confirmations.',
    'Built JWT authentication, role-based access, QR ticket verification, and administration and theatre partner portals.',
  ] },
  { id: 'uoj', organization: 'University of Jaffna', role: 'Programmer cum System Analyst', period: 'May 2025 — Present', projectSlugs: ['myuoj'], contributions: [
    'Designed and developed MyUOJ using React, Node.js, Express and MariaDB for student enrollment and academic administration.',
    'Built a microservices-based backend and REST APIs for communication between academic workflow modules.',
    'Designed relational schemas and efficient queries with MariaDB and Sequelize, including validation and entity relationships.',
    'Developed enrollment, academic renewal, subject selection and examination workflows with role-based authorization.',
    'Maintained GitHub Actions and Docker delivery pipelines and collaborated with academic and administrative teams.',
  ] },
  { id: 'velxgen', organization: 'Velxgen', role: 'Software Engineer', period: 'Mar 2024 — Present', projectSlugs: ['velx-pos'], contributions: [
    'Designed, developed and maintained VELX-POS, a React and Laravel point-of-sale and inventory platform.',
    'Built reusable billing, product management, inventory and administration interfaces.',
    'Implemented modular Laravel REST APIs, request validation and structured business logic.',
    'Developed inventory and transaction workflows with authenticated, role-protected access.',
  ] },
  { id: 'velxgen-intern', organization: 'Velxgen', role: 'Intern Software Engineer', period: 'Jun 2023 — Mar 2024', projectSlugs: ['velx-pos'], contributions: [
    'Contributed React interfaces, Laravel endpoints and SQL queries to VELX-POS under senior engineer mentorship.',
    'Implemented CRUD operations, form validation and API integration for product and inventory management.',
    'Participated in sprint planning, code reviews, testing and collaborative troubleshooting.',
  ] },
];

export const projects = [
  {
    slug: 'ticketyboo', title: 'TicketyBoo', category: 'Cinema & ticketing', role: 'Founder & Full-Stack Software Engineer', organization: 'TicketyBoo',
    period: 'Jan 2026 — Present', periodLabel: 'Role period', coverKey: 'ticketyboo', galleryKeys: [],
    summary: 'From choosing a film to scanning a ticket. An online cinema booking platform built end to end.',
    technologies: ['Node.js', 'Express.js', 'MariaDB', 'Sequelize', 'Redis', 'PayHere', 'JWT'],
    challenge: 'Bring movie discovery, theatre schedules, reservations and payments into one coherent platform while keeping seat bookings consistent under concurrent demand.',
    contributions: ['Founded and independently developed the platform, owning architecture, UI/UX, technical decisions and deployment.', 'Separated authentication, movies, showtimes, bookings, theatres and payments into focused backend services.', 'Built administration and theatre partner portals alongside audience-facing booking workflows.'],
    implementation: ['Redis-based distributed seat locks and booking validation prevent simultaneous reservations for the same seat.', 'Verified payment webhooks, idempotent payment handling and refund workflows coordinate payment state with bookings.', 'JWT and role-based access secure portals; QR ticket verification supports the cinema admission workflow.'],
    outcome: 'A centralized cinema reservation product covering the journey from booking to ticket verification.',
    links: [{ label: 'Visit website', href: 'https://www.ticketyboo.lk' }],
  },
  {
    slug: 'myuoj', title: 'MyUOJ', category: 'University management', role: 'Programmer cum System Analyst', organization: 'University of Jaffna',
    period: 'May 2025 — Present', periodLabel: 'Role period', coverKey: 'myuoj', galleryKeys: [],
    summary: 'Connecting student enrollment and academic administration through a unified university platform.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MariaDB', 'Sequelize', 'Docker', 'GitHub Actions'],
    challenge: 'Translate interdependent academic processes into maintainable digital workflows for students, staff and administrators.',
    contributions: ['Designed and developed student enrollment, academic renewal, subject selection and examination management workflows.', 'Collaborated with academic departments, administrative personnel and technical teams to analyze and deliver requirements.', 'Designed data models and validation to maintain consistency across academic operations.'],
    implementation: ['Independently maintained microservices communicate through REST APIs.', 'MariaDB and Sequelize model academic relationships and support efficient queries.', 'Role-based authorization serves distinct user groups; Docker and GitHub Actions support consistent builds and deployment.'],
    outcome: 'Digitized academic workflows that reduce reliance on manual processes and organize student records.', links: [],
  },
  {
    slug: 'velx-pos', title: 'VELX-POS', category: 'Retail & inventory', role: 'Software Engineer', organization: 'Velxgen',
    period: 'Jun 2023 — Present', periodLabel: 'Role periods: internship, then engineer', coverKey: 'velx-pos', galleryKeys: [],
    summary: 'A connected point-of-sale and inventory system for the everyday rhythm of retail.',
    technologies: ['React.js', 'Laravel', 'PHP', 'SQL', 'REST APIs'],
    challenge: 'Connect retail billing, products, stock and sales records in responsive interfaces backed by dependable business logic.',
    contributions: ['Contributed frontend components, CRUD endpoints and SQL during the internship from Jun 2023 to Mar 2024.', 'As Software Engineer from Mar 2024, designed, developed and maintained reusable billing, inventory and administration modules.', 'Built secure workflows and frontend/backend integration with the product team.'],
    implementation: ['Reusable React components keep interfaces consistent across retail operations.', 'Modular Laravel REST APIs apply request validation and structured business logic.', 'Relational records support stock and transactions; role-based authorization protects sensitive operations.'],
    outcome: 'A full-stack retail platform supporting billing, inventory tracking and daily business operations.', links: [],
  },
  {
    slug: 'gynecology-ward-management', title: 'Gynecology Ward Management System', category: 'Healthcare · Final-year project', role: 'Full-stack developer', organization: null,
    period: 'Nov 2023 — Oct 2024', periodLabel: 'Project period', coverKey: 'gynecology', galleryKeys: ['gynecology'],
    summary: 'Digitizing patient information, appointments and administration in a gynecology ward.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Tailwind CSS', 'JWT'],
    challenge: 'Structure patient and appointment information into connected workflows while restricting access to patient-related functionality.',
    contributions: ['Designed and developed the full-stack system as a final-year project.', 'Built patient information, appointment scheduling and administrative workflows.', 'Designed relational schemas for patient, appointment and clinical records.'],
    implementation: ['Node and Express REST APIs apply validation and structured request handling.', 'MySQL relationships organize the clinical and appointment data.', 'JWT authentication and role-based authorization protect restricted workflows.'],
    outcome: 'A structured digital platform for ward information and administrative operations.',
    links: [{ label: 'View source', href: 'https://github.com/Katheesh1224/Gynecology' }],
  },
  {
    slug: 'appointment-booking', title: 'Appointment Booking System', category: 'Booking platform', role: 'Full-stack developer', organization: null,
    period: 'Feb 2025 — Apr 2025', periodLabel: 'Project period', coverKey: 'appointment', galleryKeys: ['appointment'],
    summary: 'A centralized web application for creating and managing appointment reservations.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Tailwind CSS', 'JWT'],
    challenge: 'Make reservations manageable through one web interface, with persistent records, validation and distinct user permissions.',
    contributions: ['Designed and implemented the full-stack booking application.', 'Developed APIs for creating, retrieving and updating appointments.', 'Integrated persistent appointment and user data with backend validation.'],
    implementation: ['Express REST endpoints connect responsive React screens with booking operations.', 'MySQL stores users and appointment records.', 'JWT authentication and role-based authorization protect restricted functions.'],
    outcome: 'A centralized reservation workflow with authenticated access and persistent appointment data.',
    links: [{ label: 'View source', href: 'https://github.com/Katheesh1224/appointment-booking-system' }],
  },
  {
    slug: 'complaint-management', title: 'Complaint Management System', category: 'University workflows', role: 'Frontend contributor', organization: 'University project',
    period: 'May 2023 — Aug 2023', periodLabel: 'Project period', coverKey: 'complaint', galleryKeys: [],
    summary: 'Responsive interfaces for registering, tracking and handling university grievances.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    challenge: 'Translate complaint registration and status tracking into usable interfaces for students and staff.',
    contributions: ['Contributed as a frontend developer, working with backend developers on the wider system.', 'Built responsive registration, information display and status-tracking interfaces.', 'Supported integration and testing of the complaint workflows.'],
    implementation: ['HTML, CSS and JavaScript interfaces emphasize navigation, accessibility and responsive behavior.', 'Coordinated frontend data exchange with PHP-based application services.'],
    outcome: 'Frontend workflows supporting digital submission and tracking of university complaints.', links: [],
  },
  {
    slug: 'personal-portfolio', title: 'Personal Portfolio', category: 'Design & development', role: 'Designer & developer', organization: null,
    period: 'Aug 2024 — Nov 2024', periodLabel: 'Original project period', coverKey: 'portfolio', galleryKeys: ['portfolio'],
    summary: 'A personal home for professional experience, technical skills and selected software projects.',
    technologies: ['React.js', 'Tailwind CSS'],
    challenge: 'Present engineering experience and project work in a responsive, maintainable personal website.',
    contributions: ['Designed and developed the original portfolio.', 'Created reusable React components and responsive layouts.', 'Connected project showcases, experience and professional profile links.'],
    implementation: ['A component-based React application with Tailwind styling.', 'Consistent typography and reusable presentation patterns across portfolio sections.'],
    outcome: 'A centralized presentation of engineering work. This case study describes the original 2024 portfolio, before the current redesign.',
    links: [{ label: 'Visit portfolio', href: 'https://gobikatheesh-portfolio.netlify.app' }],
  },
];

export const homeProjectSlugs = ['ticketyboo', 'myuoj', 'velx-pos', 'gynecology-ward-management', 'appointment-booking', 'complaint-management'];
export const featuredProjectSlugs = ['ticketyboo', 'myuoj', 'velx-pos'];
export const getProjectBySlug = slug => projects.find(project => project.slug === slug);

export const capabilities = [
  { id: 'frontend', title: 'Frontend engineering', summary: 'Responsive, reusable interfaces that connect thoughtful design with real application workflows.', tags: ['React.js', 'Next.js', 'HTML & CSS', 'Tailwind CSS', 'React Native'], illustrationKey: 'interface' },
  { id: 'backend', title: 'Backend & APIs', summary: 'Structured application services, clear API contracts and modular architecture built around business needs.', tags: ['Node.js', 'NestJS', 'Express.js', 'Laravel', 'REST APIs', 'Microservices'], illustrationKey: 'services' },
  { id: 'data', title: 'Databases & data modeling', summary: 'Relational models, validation and efficient queries that keep connected workflows consistent.', tags: ['MySQL', 'MariaDB', 'PostgreSQL', 'MongoDB', 'Firebase', 'Sequelize'], illustrationKey: 'database' },
  { id: 'cloud', title: 'Cloud & DevOps', summary: 'Containerized services and automated delivery pipelines, from reproducible builds to deployment.', tags: ['AWS', 'Docker', 'Kubernetes', 'GitHub Actions', 'Terraform', 'Linux'], illustrationKey: 'cloud' },
  { id: 'security', title: 'Authentication & transactions', summary: 'Protected workflows, role-based permissions and reliable transaction handling for connected products.', tags: ['JWT', 'RBAC', 'Redis', 'PayHere', 'Webhook verification', 'Idempotency'], illustrationKey: 'security' },
  { id: 'practices', title: 'Engineering practices', summary: 'Maintainable code, shared understanding and iterative delivery throughout the software lifecycle.', tags: ['Git & GitHub', 'Jest', 'Agile / Scrum', 'Code review', 'Technical documentation'], illustrationKey: 'practice' },
];

export const education = { degree: 'Bachelor of Science in Computer Science', institution: 'University of Jaffna', studyPeriod: 'Oct 2021 — Dec 2024', graduation: 'February 2026' };
export const professionalDevelopment = [
  { id: 'gessomi', title: 'GeSSoMI Summer School', subject: 'AI & Machine Learning', providers: ['Google Research', 'University of Melbourne', 'University of Jaffna'], year: '2024' },
  { id: 'ai-horizons', title: 'AI Horizons', subject: 'Real-World AI Applications', providers: ['Google Research Award', 'University of Jaffna'], year: '2024' },
  { id: 'explorecsr', title: 'Google exploreCSR Symposium', subject: 'AI Research', providers: ['Department of Computer Science, University of Jaffna'], year: '2024' },
  { id: 'deep-learning', title: 'Mastering Deep Learning', subject: 'Hands-on professional development', providers: ['IEEE Computer Society'], year: '2024' },
  { id: 'ieee-summer', title: 'IEEE Summer School', subject: 'Computational Intelligence', providers: ['IEEE Computational Intelligence Society'], year: '2023' },
  { id: 'sl-swcs', title: "SL-SWCS’23", subject: 'Sri Lanka Student Workshop on Computer Science', providers: ['University of Jaffna'], year: '2023' },
  { id: 'research-methods', title: 'Research Methods in Computer Science', subject: 'Theory and Ethics', providers: ['University of Jaffna'], year: '2023' },
];

export const faqs = [
  { id: 'stack', question: 'What technologies do you work with?', answer: 'My work spans React and Next.js interfaces, Node.js, Express and Laravel backends, relational databases, and Docker-based delivery. The Expertise page brings the full stack together.' },
  { id: 'projects', question: 'What kinds of projects have you built?', answer: 'Cinema ticketing with TicketyBoo, academic administration with MyUOJ, retail operations with VELX-POS, and healthcare, appointment and complaint management projects.' },
  { id: 'architecture', question: 'Do you work across the full stack?', answer: 'Yes. My experience includes responsive interfaces, REST APIs, microservices, database design, authentication, deployment and troubleshooting.' },
  { id: 'delivery', question: 'How do you approach software delivery?', answer: 'I start with the workflow and data model, build and integrate focused application modules, and use code review, testing and automated delivery to support maintainable releases.' },
  { id: 'case-studies', question: 'Where can I explore your work?', answer: 'Visit the Projects page for case studies covering the context, my contributions and implementation choices. Public websites and source repositories are linked where available.' },
  { id: 'contact', question: 'How can we start a conversation?', answer: 'Use the Contact page or email kgobi24lk@gmail.com with a little context about your project, team or opportunity.' },
];
