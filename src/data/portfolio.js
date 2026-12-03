/**
 * ============================================================
 *  EDIT YOUR PORTFOLIO CONTENT HERE
 *  Everything shown on the site comes from this one file.
 * ============================================================
 */

// Path to your resume. Replace public/Surya_Resume.pdf with your own file
// (keep the same name) and the Resume buttons will download it.
export const RESUME_URL = `${import.meta.env.BASE_URL}Surya_Resume.pdf`

export const profile = {
  name: 'P. Surya Kasi Viswanadham',
  shortName: 'Surya',
  initials: 'SK',
  title: 'Full Stack Developer | Java Developer | Computer Science Engineering Student',
  rotatingRoles: [
    'Full Stack Developer',
    'Java Developer',
    'Backend Engineering Enthusiast',
    'CSE Student at KL University',
  ],
  tagline:
    'I build backend-driven web applications with Java, Spring Boot and React, and I care about clean, maintainable code.',
  location: 'India',
  // Put a photo in /public (for example public/profile.jpg) and set it to 'profile.jpg'.
  // Leave empty to show your initials instead.
  photo: '',
  // Replace with your professional email. Never shown as a link until it contains "@".
  email: '2400032683cse1@gmail.com',
  github: 'https://github.com/Surya082006',
  linkedin:
    'https://www.linkedin.com/in/surya-kasi-viswanadham-palacharla-57b6b0366/',
  // Optional: create a free form at https://formspree.io and paste the endpoint
  // (looks like https://formspree.io/f/abcdwxyz). Leave empty to use the
  // visitor's email app (mailto) once your email is set.
  formEndpoint: '',
}

export const about = {
  paragraphs: [
    "I'm a third-year Computer Science and Engineering student at KL University, graduating in 2028. I got into programming through Java and stayed for the problem solving. These days most of my time goes into backend development with Spring Boot, with React on the frontend when a project needs a face.",
    "I enjoy understanding how systems fit together: how services find each other, how requests are authenticated, how data is stored and kept consistent. Working on a microservices project showed me how much of software engineering is about clear boundaries and communication between parts.",
    "Outside of coursework I keep practising data structures and algorithms, learning AWS, and exploring AI, large language models and cybersecurity. I'm looking for a software engineering role where I can keep learning from experienced engineers and contribute to real products.",
  ],
  highlights: [
    { label: 'Focus', value: 'Backend & Full Stack' },
    { label: 'Main language', value: 'Java' },
    { label: 'Currently learning', value: 'AWS, DSA, RAG systems' },
    { label: 'Looking for', value: 'Internships & SDE roles' },
  ],
  interests: [
    'Artificial Intelligence',
    'Large Language Models',
    'Cybersecurity',
    'Malware Analysis',
    'Cloud Computing',
  ],
}

// icon names map to components in src/components/Skills.jsx
export const skillGroups = [
  {
    title: 'Programming Languages',
    icon: 'code',
    items: ['Java', 'C', 'JavaScript'],
  },
  {
    title: 'CS Fundamentals',
    icon: 'cpu',
    items: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'Problem Solving'],
  },
  {
    title: 'Frontend Development',
    icon: 'layout',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Vite'],
  },
  {
    title: 'Backend Development',
    icon: 'server',
    items: ['Java', 'Spring Boot', 'REST APIs', 'Microservices Architecture', 'Hibernate'],
  },
  {
    title: 'Databases',
    icon: 'database',
    items: ['MySQL', 'PostgreSQL'],
  },
  {
    title: 'Cloud & Tools',
    icon: 'cloud',
    items: ['Amazon Web Services (AWS)', 'Git', 'GitHub', 'VS Code', 'Spring Tool Suite (STS)'],
  },
]

export const interests = {
  title: 'Additional Interests',
  items: [
    'Artificial Intelligence',
    'Large Language Models',
    'Cybersecurity',
    'Malware Analysis',
    'Cloud Computing',
  ],
}

/**
 * PROJECTS - add, remove or reorder freely.
 * - github: repository URL. Leave '' to hide the GitHub button.
 *   (Currently set to your GitHub profile until you add the repo links.)
 * - demo:   live URL. Leave '' to hide the Live Demo button.
 * - status: small badge shown on the card.
 */
export const projects = [
  {
    id: 'bibliotech',
    featured: true,
    title: 'Bibliotech',
    subtitle: 'Academic Resource & Circulation Management Platform',
    status: 'Team Project',
    description:
      'A backend-oriented academic resource and circulation management platform built with a microservices architecture. It manages books, users, authentication, loan transactions and fines across independent services.',
    contribution:
      'My contribution: the Book Service (book management and availability) and Eureka service discovery setup.',
    features: [
      'Book CRUD operations',
      'Book availability management',
      'Borrowing functionality',
      'Service registration and discovery with Eureka',
      'REST API architecture',
    ],
    services: [
      'Book Service',
      'User Service',
      'Authentication Service',
      'Loan Service',
      'Fine Service',
      'API Gateway',
      'Eureka Server',
    ],
    tech: [
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'Microservices',
      'Eureka',
      'API Gateway',
      'JWT',
      'REST APIs',
    ],
    github: 'https://github.com/Surya082006',
    demo: '',
  },
  {
    id: 'portfolio',
    featured: false,
    title: 'Personal Developer Portfolio',
    subtitle: 'This website',
    status: 'Live',
    description:
      'A responsive developer portfolio presenting my skills, projects, education, certifications and coding journey. Built from reusable React components with content kept in a single data file.',
    features: [
      'Component-based React architecture',
      'Fully responsive layout',
      'Content editable from one data file',
    ],
    tech: ['React.js', 'Vite', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Surya082006',
    demo: '',
  },
  {
    id: 'ai-assistant',
    featured: false,
    title: 'University AI Assistant',
    subtitle: 'Student AI project',
    status: 'In Development',
    description:
      'A learning project exploring a university-focused assistant that answers student questions from authorised university documents such as syllabi and handbooks, using retrieval-augmented generation.',
    features: [
      'Document processing pipeline',
      'Embeddings and semantic search',
      'RAG with a large language model',
      'Streamlit interface',
    ],
    tech: ['Python', 'Streamlit', 'Embeddings', 'Semantic Search', 'RAG', 'LLMs'],
    github: 'https://github.com/Surya082006',
    demo: '',
  },
]

export const education = {
  degree: 'B.Tech in Computer Science and Engineering',
  university: 'KL University',
  location: 'India',
  currentYear: '3rd Year',
  graduation: '2028',
  showCgpa: true, // set to false to hide the CGPA
  cgpa: '9.00',
  coursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Database Management',
    'Software Engineering',
    'Cloud Computing',
  ],
}

/**
 * CERTIFICATIONS
 * - confirmed: false keeps a certification hidden. Set it to true ONLY once completed.
 * - credentialId / url: fill in when you have them. Empty values are not shown.
 */
export const certifications = [
  {
    id: 'aws-ccp',
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    confirmed: true,
    credentialId: '',
    url: 'https://www.credly.com/badges/2d2a9c1f-2ea5-4bd2-a1b0-abb074663a1b/public_url',
    note: 'Foundational knowledge of AWS cloud services, security, pricing and architecture.',
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot Certification',
    issuer: 'GitHub',
    confirmed: true, // change to true after you have confirmed completion
    credentialId: '',
    url: 'https://learn.microsoft.com/api/credentials/share/en-us/PALACHARLASURYAKASIVISWANADHAM-4783/4D4A7C7381535635?sharingId=57A724868C0A3D47',
    note: 'AI-assisted development with GitHub Copilot.',
  },
]

export const coding = {
  intro:
    'I treat problem solving as a daily habit. Consistent practice on core concepts matters more to me than chasing numbers.',
  focusAreas: [
    {
      icon: 'braces',
      title: 'Data Structures & Algorithms',
      text: 'Arrays, strings, linked lists, stacks, queues, trees, graphs, recursion, sorting and searching, dynamic programming.',
    },
    {
      icon: 'coffee',
      title: 'Java Problem Solving',
      text: 'Solving problems in Java with the Collections framework and writing clean, readable solutions.',
    },
    {
      icon: 'server',
      title: 'Backend Development',
      text: 'Building REST APIs with Spring Boot, working with PostgreSQL and designing service-based systems.',
    },
    {
      icon: 'cpu',
      title: 'CS Fundamentals',
      text: 'Object-oriented design, databases, operating systems and computer networks.',
    },
  ],
  // Add your profile URLs. Empty ones show an "Add profile" placeholder.
  profiles: [
    { name: 'LeetCode', url: '', handle: '' },
    { name: 'HackerRank', url: '', handle: '' },
    { name: 'GitHub', url: 'https://github.com/Surya082006', handle: 'Surya082006' },
  ],
  milestones: [
    { title: 'Core Java and OOP', status: 'Completed' },
    { title: 'Spring Boot and REST APIs', status: 'Completed' },
    { title: 'Microservices with Eureka and API Gateway', status: 'Completed' },
    { title: 'AWS Cloud Practitioner', status: 'Completed' },
    { title: 'Data Structures and Algorithms practice', status: 'Ongoing' },
    { title: 'RAG and LLM applications', status: 'Exploring' },
  ],
}
