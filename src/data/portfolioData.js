export const profile = {
  brandMark: 'RITIK.KUMAR',
  firstName: 'RITIK',
  lastName: 'KUMAR',
  fullName: 'Ritik Kumar',
  roleBadge: 'WILP Scholar Trainee @ Wipro',
  headline: 'IT Systems · Cloud Fundamentals · Full-Stack Web',
  tagline:
    'Building responsive web applications and mastering Linux administration, shell scripting, and cloud infrastructure.',
  location: 'Ranchi, Jharkhand, India',
  // Replace with your preferred personal email & social links before deploying
  email: 'ritik.kumar@wipro.com',
  workAffiliation: 'Wipro (WILP – WASE)',
  githubUrl: 'https://github.com/',
  linkedinUrl: 'https://www.linkedin.com/',
  portraitSrc: '/ritik-portrait.png',
  aboutParagraphs: [
    'Motivated IT Professional and Scholar Trainee (WILP – WASE) at Wipro with hands-on grounding in Linux administration, system troubleshooting, shell scripting, and networking fundamentals.',
    'Backed by a Bachelor of Computer Application (CGPA: 8.79) and full-stack web engineering skills across React, Node.js, Spring Boot, and MySQL—bridging reliable infrastructure with clean user experiences.',
  ],
  snapshotStats: [
    { label: 'Current Role', value: 'Wipro (WILP–WASE)', sub: 'Scholar Trainee' },
    { label: 'Education', value: '8.79 CGPA', sub: 'BCA · 2022–2025' },
    { label: 'Core Focus', value: 'Full-Stack + Cloud', sub: 'React · Node · Linux · GCP' },
    { label: 'Based In', value: 'Ranchi, IN', sub: 'Open to Relocation & Remote' },
  ],
  strengths: [
    'Analytical & System Troubleshooting',
    'Fast Adaptability Across Stacks',
    'Collaborative Engineering Mindset',
  ],
  languages: ['English', 'Hindi'],
  interests: ['Cricket', 'Cooking'],
};

export const projects = [
  {
    id: 'ecommerce-platform',
    index: '01',
    title: 'Full Stack E-Commerce Web Application',
    category: 'Web Application',
    year: '2025',
    status: 'Featured',
    summary:
      'End-to-end storefront featuring user authentication, product catalog management, order workflows, and responsive UI.',
    problem:
      'Needed a cohesive shopping flow uniting authentication, product discovery, and order tracking without cluttering the interface.',
    approach:
      'Structured modular storefront views, authentication gates, and clean cart/order state handling tailored for mobile and desktop viewports.',
    highlights: [
      'User authentication & account session flow',
      'Product catalog management & order data handling',
      'Responsive UI built for seamless multi-device browsing',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    accentFrom: '#38BDF8',
    accentTo: '#1D4ED8',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: 'eduzone-platform',
    index: '02',
    title: 'EduZone – Educational Platform',
    category: 'Learning Hub',
    year: '2024',
    status: 'Featured',
    summary:
      'Dedicated study-material portal for BCA students focused on structured content organization, accessible navigation, and fast study workflows.',
    problem:
      'BCA students often lose time hunting across scattered PDFs and inconsistent links when preparing for semester exams.',
    approach:
      'Organized semester-wise study resources behind a clear hierarchy, lightweight responsive cards, and intuitive navigation landmarks.',
    highlights: [
      'Curated study material hub tailored for BCA coursework',
      'Accessible, distraction-free navigation architecture',
      'Responsive layout optimized for mobile & laptop reading',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    accentFrom: '#A78BFA',
    accentTo: '#4F46E5',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: 'linux-ops-toolkit',
    index: '03',
    title: 'Linux Health & Automation Toolkit',
    category: 'Systems & Shell',
    year: '2025',
    status: 'Blueprint Slot',
    summary:
      'Recommended showcase slot for your shell scripting & Linux administration scripts—system resource audits, log checks, and automated backups.',
    problem:
      'Demonstrates the Wipro WILP infrastructure side of your profile alongside your web development work.',
    approach:
      'Package 2–3 clean Bash scripts with clear README documentation, sample terminal output, and automated cron scheduling.',
    highlights: [
      'CPU, memory, disk & service health diagnostics',
      'Automated log rotation & summary reporting',
      'Highlights Linux fundamentals & shell scripting mastery',
    ],
    stack: ['Linux', 'Shell Scripting', 'Networking'],
    accentFrom: '#34D399',
    accentTo: '#059669',
    repoUrl: '',
    liveUrl: '',
  },
  {
    id: 'cloud-fullstack-api',
    index: '04',
    title: 'React + REST API Cloud Service',
    category: 'Full-Stack & Cloud',
    year: '2025',
    status: 'Blueprint Slot',
    summary:
      'Recommended showcase slot combining your React.js frontend, Node.js/Express or Spring Boot backend, MySQL schema, and cloud deployment.',
    problem:
      'Proves end-to-end engineering across the modern frameworks and cloud platforms listed on your resume.',
    approach:
      'Deploy a clean CRUD/dashboard app backed by MySQL and hosted on AWS, Azure, or GCP with documented API endpoints.',
    highlights: [
      'Component-driven React.js UI paired with RESTful API',
      'Relational MySQL persistence & clean schema design',
      'Deployed on cloud infrastructure (AWS / Azure / GCP)',
    ],
    stack: ['React.js', 'Node.js', 'Spring Boot', 'MySQL', 'GCP'],
    accentFrom: '#F472B6',
    accentTo: '#DB2777',
    repoUrl: '',
    liveUrl: '',
  },
];

export const skillCategories = [
  { id: 'all', label: 'All' },
  { id: 'systems', label: 'Systems & Cloud' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & DB' },
  { id: 'languages', label: 'Languages' },
];

export const skills = [
  { name: 'Linux Administration', category: 'systems', level: 'Core' },
  { name: 'Shell Scripting', category: 'systems', level: 'Core' },
  { name: 'Virtualization', category: 'systems', level: 'Infra' },
  { name: 'Networking Fundamentals', category: 'systems', level: 'Infra' },
  { name: 'AWS', category: 'systems', level: 'Cloud' },
  { name: 'Microsoft Azure', category: 'systems', level: 'Cloud' },
  { name: 'Google Cloud Platform (GCP)', category: 'systems', level: 'Cloud' },
  { name: 'React.js', category: 'frontend', level: 'UI' },
  { name: 'JavaScript (ES6+)', category: 'frontend', level: 'Web' },
  { name: 'HTML5', category: 'frontend', level: 'Web' },
  { name: 'CSS3', category: 'frontend', level: 'Web' },
  { name: 'Node.js', category: 'backend', level: 'API' },
  { name: 'Express.js', category: 'backend', level: 'API' },
  { name: 'Spring Boot', category: 'backend', level: 'Java' },
  { name: 'MySQL', category: 'backend', level: 'Database' },
  { name: 'Java', category: 'languages', level: 'OOP' },
  { name: 'Python', category: 'languages', level: 'Scripting' },
  { name: 'C++', category: 'languages', level: 'Core' },
  { name: 'C', category: 'languages', level: 'Systems' },
];

export const timeline = [
  {
    period: 'Present',
    title: 'Scholar Trainee (WILP – WASE)',
    organization: 'Wipro',
    badge: 'Experience',
    description:
      'Working across IT infrastructure fundamentals including Linux administration, system troubleshooting, shell scripting, and enterprise networking.',
  },
  {
    period: '2022 – 2025',
    title: 'Bachelor of Computer Application (BCA)',
    organization: 'Dr. Shyama Prasad Mukherjee University',
    badge: 'CGPA: 8.79',
    description:
      'Built strong foundations in data structures, programming (C, C++, Java, Python), database systems (MySQL), and full-stack web engineering.',
  },
  {
    period: '2020 – 2022',
    title: 'Intermediate in Science',
    organization: 'RTC Inter College',
    badge: '87.2%',
    description: 'Higher secondary science curriculum with analytical and mathematical focus.',
    compact: true,
  },
  {
    period: '2019 – 2020',
    title: 'Matriculation',
    organization: 'RTC High School',
    badge: '86.2%',
    description: 'Secondary schooling foundation.',
    compact: true,
  },
];
