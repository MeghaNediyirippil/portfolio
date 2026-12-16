import {
  SiAngular,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiSass,
} from 'react-icons/si';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { LuBriefcase, LuLayers, LuAward, LuGraduationCap, LuMail, LuPhone } from 'react-icons/lu';

export const profile = {
  name: 'Megha N J',
  firstName: 'Megha',
  role: 'Software Engineer | Frontend Development (Angular · React)',
  location: 'Thrissur, Kerala, India',
  tagline:
    'I build production frontends in Angular and React, owning features end to end, from Figma design to a fully integrated, working UI.',
  summary: [
    'Software Engineer with 2.6 years of experience building production frontends in Angular and React for campaign automation and workflow orchestration products at Cloudstack Automation Private Limited.',
    'I am known for owning features end to end, from Figma design to fully integrated, working UI, and for close collaboration with backend teams. I have delivered AI-powered features, interactive workflow interfaces and complex validation logic, and was recognised with the Collaboration Champion and Tech Catalyst awards.',
  ],
  email: 'meghadev00@gmail.com',
  phone: '+91 9605470949',
  linkedin: 'https://www.linkedin.com/in/megha-nj-contact',
  linkedinLabel: 'linkedin.com/in/megha-nj-contact',
  github: 'https://github.com/MeghaNediyirippil',
  githubLabel: 'github.com/MeghaNediyirippil',
};

export const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

export const stats = [
  { value: '2.6+', label: 'Years Experience', icon: LuBriefcase },
  { value: '3', label: 'Production Products', icon: LuLayers },
  { value: '2', label: 'Awards & Recognition', icon: LuAward },
  { value: 'MCA', label: 'Master of Computer Application', icon: LuGraduationCap },
];

export const socials = [
  { label: 'LinkedIn', href: profile.linkedin, icon: FaLinkedinIn, external: true },
  { label: 'GitHub', href: profile.github, icon: FaGithub, external: true },
  { label: 'Email', email: true, icon: LuMail },
  { label: 'Phone', href: `tel:${profile.phone.replace(/\s/g, '')}`, icon: LuPhone },
];

// Core stack shown as cards (all used in production at Cloudstack).
export const coreSkills = [
  { name: 'Angular', group: 'Framework', note: 'We-Connect', icon: SiAngular },
  { name: 'React.js', group: 'Library', note: 'Orchestrator · We-Link', icon: SiReact },
  { name: 'TypeScript', group: 'Language', note: 'Production', icon: SiTypescript },
  { name: 'JavaScript', group: 'Language', note: 'Production', icon: SiJavascript },
  { name: 'Tailwind CSS', group: 'Styling', note: 'Design systems', icon: SiTailwindcss },
  { name: 'SCSS', group: 'Styling', note: 'Production', icon: SiSass },
];

// Everything else from the resume, grouped.
export const skillGroups = [
  {
    title: 'Frameworks & Libraries',
    items: ['Angular', 'React.js', 'Redux Toolkit', 'React Flow', 'Radix UI', 'Chart.js'],
  },
  { title: 'Languages', items: ['JavaScript', 'TypeScript', 'HTML5', 'CSS3'] },
  {
    title: 'Styling & UI',
    items: ['SCSS', 'Tailwind CSS', 'Bootstrap', 'Light/Dark Theming', 'Responsive Design'],
  },
  { title: 'APIs & Integrations', items: ['REST APIs'] },
  {
    title: 'Architecture & Practices',
    items: [
      'Micro-frontends (Module Federation)',
      'API Caching',
      'Figma-to-UI',
      'Form Validation',
      'Reusable Components',
    ],
  },
  { title: 'AI Tools', items: ['ChatGPT', 'Claude', 'Antigravity'] },
  { title: 'Tools', items: ['Git', 'GitLab', 'Figma', 'VS Code', 'Vite'] },
];

// Points are either plain strings or [label, text] pairs (label shown in bold).
export const experience = [
  {
    role: 'Software Engineer / Frontend Developer',
    company: 'Cloudstack Automation Private Limited',
    duration: 'June 2024 – Present',
    current: true,
    tags: ['We-Connect · Angular', 'Orchestrator · React', 'We-Link · React'],
    points: [
      ['Frontend development', 'Develop and maintain frontend features using Angular, TypeScript, Bootstrap, SCSS, HTML and CSS.'],
      ['Design to code', 'Convert Figma designs into responsive, user-friendly interfaces.'],
      ['API integration', 'Integrate REST APIs and collaborate with backend developers to deliver application features.'],
      ['Independent ownership', 'Independently build frontend modules, UI enhancements and new functionality.'],
      ['Quality assurance', 'Perform functional testing, debugging, UI validation and regression testing before production releases.'],
      ['Cross-functional delivery', 'Collaborate with cross-functional teams to troubleshoot issues and ship features across development, staging and production environments.'],
    ],
  },
  {
    role: 'MEA(R)N Full Stack Web Development Intern',
    company: 'Luminar Technolab',
    duration: '3 Months',
    tags: ['React.js', 'Angular', 'Node.js', 'Express.js', 'MongoDB', 'Git'],
    points: [
      'Built full stack web applications with React.js, Angular, Node.js, Express.js and MongoDB, using Git for version control.',
    ],
  },
];

export const projects = [
  {
    title: 'We-Connect',
    kind: 'LinkedIn automation, email automation & lead generation platform',
    metric: '75% faster · Better performance & usability',
    overview:
      'Cloud-based platform that helps sales, marketing and recruiting teams run LinkedIn and email outreach campaigns, AI-assisted messaging and multi-channel sequences from a single dashboard.',
    points: [
      ['Core modules', 'Built and enhanced Contacts, Inbox, Campaign Management, Campaign Overview and AI Business Snapshot.'],
      ['Multi-Sender', 'Sender account management, account selection, daily action limits and sender-based campaign filtering.'],
      ['White Label', 'Customization with dynamic company branding and UI configuration.'],
      ['UI redesign & theming', 'Application-wide redesign, navigation and settings improvements, plus light and dark mode.'],
      ['Performance & usability', 'Made the app 75% faster, improving overall performance and usability.'],
    ],
    tags: ['Angular', 'TypeScript', 'Bootstrap', 'SCSS'],
    thumb: 'campaign',
  },
  {
    title: 'Lead Engine / Orchestrator',
    kind: 'Visual campaign flow builder',
    metric: '58% better performance & usability',
    overview:
      'Drag-and-drop flow builder for creating and running LinkedIn automation campaigns, delivered as an independently deployed micro-frontend inside the We-Connect platform.',
    points: [
      ['Campaign canvas builder', 'Drag-and-drop canvas with React Flow and React DnD on React 19, TypeScript and Vite 7.'],
      ['Micro-frontend architecture', 'Shipped as a Module Federation micro-frontend inside We-Connect, built and deployed independently.'],
      ['Performance & usability', 'Improved usability and performance by 58%, including API caching with TanStack Query.'],
      ['Design system', 'Reusable component library on Tailwind CSS 4 with light and dark themes.'],
      ['Smart validation', 'Checks that block invalid connections and incomplete configurations before save.'],
    ],
    tags: ['React 19', 'TypeScript', 'Vite 7', 'React Flow', 'React DnD', 'TanStack Query', 'Tailwind CSS 4'],
    thumb: 'workflow',
  },
  {
    title: 'We-Link',
    kind: 'LinkedIn API analytics platform',
    metric: '30% user growth · Launched on Product Hunt',
    overview:
      'LinkedIn API analytics dashboard with real-time updates, webhook management and subscription billing, launched on Product Hunt.',
    points: [
      ['Analytics dashboard', 'Chart.js visualizations, dynamic lists, webhook management and real-time updates via Socket.IO.'],
      ['Billing', 'Integrated Stripe subscription billing.'],
      ['Accessible component system', 'Accessible, reusable components with Radix UI and Tailwind CSS.'],
      ['Growth', 'Helped grow the user base by 30% and launch the product on Product Hunt.'],
    ],
    tags: ['React', 'Redux', 'Chart.js', 'Socket.IO', 'Stripe', 'Radix UI', 'Tailwind CSS'],
    thumb: 'billing',
  },
];

export const education = [
  {
    degree: 'Master of Computer Application',
    school: 'CCSIT Dr JMC, Aranattukara, Thrissur',
    university: 'University of Calicut',
    years: '2019 – 2022',
  },
  {
    degree: 'Bachelor of Computer Application',
    school: 'Sree Narayana Guru College of Advanced Studies, Nattika, Thrissur',
    university: 'University of Calicut',
    years: '2016 – 2019',
  },
];

export const awards = [
  {
    title: 'Collaboration Champion',
    org: 'Cloudstack Automation',
    note: 'For working seamlessly with every team member and adapting quickly to new teams across project changes.',
  },
  {
    title: 'Tech Catalyst Award',
    org: 'Cloudstack Automation',
    note: 'For switching rapidly between Angular and React to deliver across different projects.',
  },
];

export const certifications = [
  { title: 'MEA(R)N Full Stack Web Development', issuer: 'Luminar Technolab', date: 'November 2023' },
];
