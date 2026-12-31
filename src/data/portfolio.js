export const profile = {
  name: 'Alan S',
  firstName: 'Alan',
  initials: 'A',
  role: 'Aspiring Cybersecurity Professional',
  roles: [
    'Aspiring Cybersecurity Professional',
    'Ethical Hacking Enthusiast',
    'BCA Student & Builder',
    'Network Security Learner',
  ],
  tagline:
    'Passionate about securing digital environments, exploring vulnerabilities, and building a safer digital world.',
  status: 'OPEN TO LEARNING & OPPORTUNITIES',
  location: 'Kerala, India',
  email: 'email-alanshibu52@gmail.com',
  github: 'https://github.com/alanshibu-ux',
  githubHandle: 'alanshibu-ux',
  linkedin: 'https://www.linkedin.com/in/alan-s-h',
  linkedinHandle: 'alan-s-h',
  // Set to `${import.meta.env.BASE_URL}profile.jpg` after placing your photo inside public/
  profileImage: null,
  // Place your PDF in public/Alan-S-Resume.pdf to enable direct download
  resumeUrl: `${import.meta.env.BASE_URL}Alan-S-Resume.pdf`,
};

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export const stats = [
  { value: '10', suffix: '+', label: 'TOOLS & SKILLS EXPLORING' },
  { value: '03', suffix: '', label: 'PROJECT AREAS' },
  { value: '90', suffix: 'h', label: 'INTERNSHIP EXPERIENCE' },
  { value: '∞', suffix: '', label: 'WILLINGNESS TO LEARN' },
];

export const skillCategories = [
  'All',
  'Security Tools',
  'Foundations',
  'Development',
];

export const skills = [
  {
    name: 'Kali Linux',
    type: 'Environment',
    category: 'Foundations',
    summary: 'Primary workspace for security labs, CLI tooling, and system exploration.',
    icon: 'Terminal',
  },
  {
    name: 'Networking',
    type: 'Foundations',
    category: 'Foundations',
    summary: 'TCP/IP fundamentals, ports, protocols, DNS, HTTP, and packet flow.',
    icon: 'Network',
  },
  {
    name: 'Python',
    type: 'Programming',
    category: 'Development',
    summary: 'Scripting fundamentals for automation, parsing, and security practice.',
    icon: 'Code2',
  },
  {
    name: 'HTML · CSS · JS',
    type: 'Frontend Web',
    category: 'Development',
    summary: 'Building responsive interfaces and understanding client-side web behavior.',
    icon: 'Globe',
  },
  {
    name: 'PHP · MySQL',
    type: 'Web & Database',
    category: 'Development',
    summary: 'Server-side logic, relational schemas, and CRUD workflows for web apps.',
    icon: 'Database',
  },
  {
    name: 'Nmap',
    type: 'Reconnaissance',
    category: 'Security Tools',
    summary: 'Host discovery, port scanning, and service enumeration in lab networks.',
    icon: 'Radar',
  },
  {
    name: 'Burp Suite',
    type: 'Web Security',
    category: 'Security Tools',
    summary: 'Intercepting HTTP requests and testing web app behavior in authorized labs.',
    icon: 'Shield',
  },
  {
    name: 'Wireshark',
    type: 'Traffic Analysis',
    category: 'Security Tools',
    summary: 'Inspecting packet captures to trace protocols and spot unusual traffic.',
    icon: 'Activity',
  },
  {
    name: 'Splunk',
    type: 'Security Monitoring',
    category: 'Security Tools',
    summary: 'Exploring log ingestion, searching events, and basic alert visibility.',
    icon: 'SearchCheck',
  },
  {
    name: 'Active Directory',
    type: 'Identity & Access',
    category: 'Foundations',
    summary: 'Learning directory structure, authentication flows, and access concepts.',
    icon: 'LockKeyhole',
  },
];

export const projects = [
  {
    n: '01',
    title: 'Inventory Management System',
    category: 'APPLICATION DEVELOPMENT',
    summary:
      'A structured inventory workflow for managing items, records, and day-to-day operations.',
    details:
      'Designed as a practical full-stack application to streamline stock tracking, structured record storage, and daily administrative workflows. Built with a focus on clear data organization and dependable CRUD operations.',
    focus: [
      'Structured item catalog and record management',
      'Database-backed CRUD operations using relational tables',
      'Clean workflow for day-to-day inventory updates',
    ],
    tags: ['Web Development', 'Database', 'PHP / MySQL'],
    repoUrl: 'https://github.com/alanshibu-ux',
    icon: 'Code2',
    accent: 'blue',
  },
  {
    n: '02',
    title: 'Cybersecurity Lab Projects',
    category: 'HANDS-ON LEARNING',
    summary:
      'A collection of guided lab exercises exploring security concepts, tooling, and practical defensive workflows.',
    details:
      'Ongoing practical exercises conducted inside isolated lab environments. Focuses on strengthening Linux fluency, networking fundamentals, packet inspection, and repeatable documentation habits.',
    focus: [
      'Linux CLI workflows and environment setup in Kali Linux',
      'Network traffic observation and service exploration',
      'Clear notes covering concepts, commands, and takeaways',
    ],
    tags: ['Kali Linux', 'Networking', 'Security Tools'],
    repoUrl: 'https://github.com/alanshibu-ux',
    icon: 'Terminal',
    accent: 'green',
  },
  {
    n: '03',
    title: 'Vulnerability Assessment & Pentest Labs',
    category: 'SECURITY TESTING',
    summary:
      'Practice-based assessment labs focused on identifying, validating, and documenting security weaknesses in authorized environments.',
    details:
      'Structured security testing practice strictly within authorized lab targets. Covers reconnaissance, inspecting web application requests, validating findings responsibly, and learning how defenses mitigate each issue.',
    focus: [
      'Service discovery and enumeration using Nmap',
      'Web request interception and inspection with Burp Suite',
      'Documenting observations alongside remediation ideas',
    ],
    tags: ['Nmap', 'Burp Suite', 'Linux'],
    repoUrl: 'https://github.com/alanshibu-ux',
    icon: 'Radar',
    accent: 'cyan',
  },
];

export const timeline = [
  {
    date: 'EDUCATION',
    title: 'Bachelor of Computer Applications',
    org: 'Koshys Institute of Management Studies',
    description:
      'Building strong computer science fundamentals while steering coursework and self-study toward cybersecurity.',
    chip: 'BCA',
    tone: 'green',
    active: true,
  },
  {
    date: 'INTERNSHIP · 90 HOURS',
    title: 'Full Stack Development Intern',
    org: 'EduPhoenix Solutions',
    description:
      'Gained practical experience developing web applications, working across frontend interfaces and backend database workflows.',
    chip: 'Web Development',
    tone: 'blue',
    active: false,
  },
  {
    date: 'ONGOING',
    title: 'Cybersecurity Practical Training',
    org: 'Self-directed learning & labs',
    description:
      'Practicing reconnaissance, traffic analysis, web security testing, and defensive monitoring inside authorized lab environments.',
    chip: 'Hands-on Labs',
    tone: 'green',
    active: false,
  },
];

export const milestones = [
  {
    title: 'Certifications',
    detail: 'Ready to list verified credentials, issuers, and completion years.',
    tag: 'Upcoming',
  },
  {
    title: 'Workshops & CTFs',
    detail: 'Space reserved for hands-on workshops, CTF events, and lab badges.',
    tag: 'In Progress',
  },
  {
    title: 'Write-ups & Notes',
    detail: 'Documentation of ethical lab walkthroughs and security learnings.',
    tag: 'Planned',
  },
];
