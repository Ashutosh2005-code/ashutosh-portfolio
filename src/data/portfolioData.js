export const profile = {
  name: 'Ashutosh Acharya',
  firstName: 'Ashutosh',
  lastName: 'Acharya',
  brandMark: 'AA',
  positioning: 'React Developer | Frontend Developer | B.Tech CSE Student',
  availability: 'Open to React & Frontend Internships',
  location: 'Gunupur, Odisha, India',
  email: 'soashutosh@gmail.com',
  githubUrl: 'https://github.com/Ashutosh2005-code',
  githubLabel: 'github.com/Ashutosh2005-code',
  linkedinUrl: 'https://www.linkedin.com/in/ashutosh-acharya-997996246',
  linkedinLabel: 'linkedin.com/in/ashutosh-acharya-997996246',
  resumeUrl: '/resume.pdf',
  resumeFileName: 'Ashutosh_Acharya_Resume.pdf',
  university: 'GIET University, Odisha',
  universityLocation: 'Gunupur, Odisha',
  degree: 'B.Tech in Computer Science and Engineering (AI & ML)',
  studyPeriod: '2024 – 2028',
  academicStatus: 'Undergraduate Student — Sixth Semester',
  graduationYear: '2028',
  roles: ['React Developer', 'Frontend Developer', 'Web Developer'],
  heroHeadlineStart: 'Building Modern Web Experiences with',
  heroHeadlineAccent: 'React.',
  heroIntro:
    "I'm a React Developer focused on building responsive, interactive, and user-friendly web applications. I enjoy transforming ideas into clean, functional digital experiences using modern frontend technologies.",
  aboutParagraphs: [
    'I am a B.Tech Computer Science and Engineering (AI & ML) student at GIET University, Odisha (2024–2028), focusing my development work on React and frontend engineering.',
    'My core interest is building responsive, maintainable web interfaces using JavaScript, React.js, HTML5, and CSS3. Through practical projects like my React e-commerce storefront and personal portfolio, I practice breaking interfaces into reusable components, structuring clean layouts, and improving usability across desktop and mobile screens.',
    'Alongside frontend development, I continue strengthening my foundations in Java, Data Structures and Algorithms, and web fundamentals (REST APIs and databases). I am actively seeking internship and entry-level opportunities where I can contribute to real engineering teams and ship production software.',
  ],
  configFocus: ['React.js', 'JavaScript', 'Responsive UI', 'Java & DSA'],
  footerTagline:
    'React Developer & Frontend Developer · Built with React, Vite, Tailwind CSS, Framer Motion, and Three.js.',
  resumeIntro:
    'Review my resume for a concise summary of my React and frontend development skills, practical web projects, technical learning, and academic background as I apply for internship and entry-level software development roles.',
  contactHeadingStart: "Let's Build Something",
  contactHeadingAccent: 'Great Together.',
  contactIntro:
    "I'm open to React Developer internships, frontend development opportunities, and collaborations on meaningful web projects. Feel free to connect with me.",
  contactCardNote:
    'Reach out directly for React Developer internships, frontend roles, or collaborative web projects.',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Journey' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export const highlights = [
  {
    id: 'role',
    icon: 'Code2',
    label: 'Primary Focus',
    value: 'React & Frontend',
    detail: 'Component-driven web interfaces',
  },
  {
    id: 'degree',
    icon: 'GraduationCap',
    label: 'Education',
    value: 'B.Tech CSE (AI & ML)',
    detail: 'GIET University, Odisha',
  },
  {
    id: 'graduation',
    icon: 'CalendarClock',
    label: 'Study Timeline',
    value: '2024 – 2028',
    detail: 'Sixth Semester Undergraduate',
  },
  {
    id: 'foundation',
    icon: 'Layers',
    label: 'Core Foundations',
    value: 'Java, JS & DSA',
    detail: 'OOP, SQL & Web Basics',
  },
];

export const skillCategories = [
  {
    id: 'frontend',
    icon: 'Layout',
    title: 'Frontend Development',
    accent: 'violet',
    description:
      'Core stack for building responsive layouts, reusable React components, and interactive browser interfaces.',
    coreItems: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
    projectItems: ['Tailwind CSS'],
  },
  {
    id: 'programming',
    icon: 'Terminal',
    title: 'Programming & Core Concepts',
    accent: 'cyan',
    description:
      'Languages and CS fundamentals I study regularly and am comfortable discussing in technical interviews.',
    coreItems: ['Java', 'Python', 'OOP', 'DSA Fundamentals'],
    projectItems: [],
  },
  {
    id: 'backend',
    icon: 'Database',
    title: 'Backend & Databases',
    accent: 'blue',
    description:
      'Foundational familiarity with server-side concepts, REST APIs, and structured or document databases.',
    coreItems: ['Flask', 'REST API Fundamentals', 'MongoDB', 'SQL'],
    projectItems: [],
  },
  {
    id: 'tools',
    icon: 'Wrench',
    title: 'Tools & Platforms',
    accent: 'cyan',
    description:
      'Daily workflow tools used for version control, code editing, project setup, and live deployment.',
    coreItems: ['Git', 'GitHub', 'VS Code'],
    projectItems: ['Vite'],
  },
];

export const projects = [
  {
    id: 'ecommerce-website',
    number: '01',
    title: 'E-Commerce Website',
    category: 'React Frontend',
    status: 'Live Project',
    preview: 'ecommerce',
    previewImage: '/images/ecommerce-preview.webp',
    previewAlt: 'Screenshot of NOVA e-commerce website built with React.js showing hero banner and product navigation',
    description:
      'A React-based e-commerce frontend application built to practice component-driven UI development, structured page layouts, and live deployment.',
    purpose:
      'Built to apply React fundamentals in a realistic storefront layout with a clean, usable interface.',
    features: [
      'Component-based frontend structure in React.js',
      'Reusable UI elements and structured page layouts',
      'User-facing shopping interface focused on usability',
      'Deployed live on Vercel for public access',
    ],
    implementation:
      'Structured the React project directory, composed reusable UI components, debugged frontend issues, and handled deployment to Vercel.',
    technologies: ['React.js'],
    deploymentNote: null,
    liveUrl: 'https://e-commerce-web-site1.vercel.app/',
    repoUrl: 'https://github.com/Ashutosh2005-code/E-commerce-web-site',
  },
  {
    id: 'personal-portfolio',
    number: '02',
    title: 'Personal Developer Portfolio',
    category: 'Portfolio',
    status: 'Live Project',
    preview: 'portfolio',
    description:
      'A responsive personal developer portfolio designed to present frontend skills, real projects, academic background, and contact channels clearly to recruiters.',
    purpose:
      'Created to give hiring teams a fast, accessible overview of my React and frontend development work.',
    features: [
      'Responsive multi-section layout across desktop and mobile',
      'Interactive navigation with active section indicator',
      'Dynamic project filtering and keyword search',
      'Dedicated skills, journey, resume preview, and contact sections',
    ],
    implementation:
      'Originally built with HTML5, CSS3, and JavaScript, then upgraded into a modular React, Vite, and Tailwind CSS application and deployed live on Vercel.',
    technologies: ['React.js', 'Vite', 'Tailwind CSS', 'HTML5', 'CSS3', 'JavaScript'],
    deploymentNote: null,
    liveUrl: 'https://ashutosh-portfolio-bice-iota.vercel.app/',
    repoUrl: 'https://github.com/Ashutosh2005-code/ashutosh-portfolio',
  },
];

export const journeyItems = [
  {
    id: 'android-iot-club',
    type: 'Experience & Activities',
    badge: 'Campus Technical Club',
    title: 'Technical Co-Lead',
    organization: 'Android IoT Club',
    period: 'GIET University',
    location: 'Gunupur, Odisha',
    description:
      'Collaborated with club peers to help students understand foundational Android development and introductory Expo / React Native concepts through hands-on workshops.',
    highlights: [
      'Supported juniors learning development fundamentals during club workshops',
      'Coordinated technical sessions alongside fellow student organizers',
      'Practiced explaining concepts clearly and troubleshooting beginner code issues',
    ],
    tags: [
      'Technical Collaboration',
      'Peer Mentoring',
      'Workshop Coordination',
      'Expo / React Native',
      'Android Basics',
    ],
    accent: 'cyan',
  },
  {
    id: 'giet-university',
    type: 'Education',
    badge: '2024 – 2028',
    title: 'B.Tech in Computer Science and Engineering (AI & ML)',
    organization: 'GIET University, Odisha',
    period: 'Sixth Semester · Expected 2028',
    location: 'Gunupur, Odisha',
    description:
      'Undergraduate program covering core computer science fundamentals—including Object-Oriented Programming, Data Structures and Algorithms, SQL, and software engineering—alongside my primary focus on React and frontend web development.',
    tags: [
      'Object-Oriented Programming',
      'DSA Fundamentals',
      'Database Management & SQL',
      'AI & Machine Learning (Specialization)',
    ],
    accent: 'violet',
  },
];
