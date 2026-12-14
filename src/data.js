import {
  SiAngular,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiSass,
} from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa';
import { LuBriefcase, LuLayers, LuAward, LuGraduationCap, LuMail, LuPhone } from 'react-icons/lu';

export const profile = {
  name: 'Megha N J',
  firstName: 'Megha',
  role: 'Software Engineer | Frontend Development',
  location: 'Thrissur, Kerala, India',
  tagline:
    'I build responsive, production-ready interfaces in Angular and React, taking features from Figma design through API integration to completion.',
  summary: [
    'Software Engineer with 2.5 years of frontend development experience at Cloudstack Automation Private Limited, building production features in Angular and React for campaign, automation and workflow orchestration products.',
    'I independently own features from implementation through completion: turning Figma designs into responsive interfaces, integrating backend APIs in close collaboration with the backend team, and maintaining existing functionality. I enjoy building complex, interactive interfaces with form validation, state handling and AI-powered functionality.',
  ],
  email: 'njmegha00@gmail.com',
  phone: '+91 9605470949',
  linkedin: 'https://www.linkedin.com/in/megha-nj-contact',
  linkedinLabel: 'linkedin.com/in/megha-nj-contact',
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
  { value: '2.5+', label: 'Years Experience', icon: LuBriefcase },
  { value: '3', label: 'Production Products', icon: LuLayers },
  { value: '2', label: 'Awards & Recognition', icon: LuAward },
  { value: 'MCA', label: 'Master of Computer Application', icon: LuGraduationCap },
];

export const socials = [
  { label: 'LinkedIn', href: profile.linkedin, icon: FaLinkedinIn, external: true },
  { label: 'Email', email: true, icon: LuMail },
  { label: 'Phone', href: `tel:${profile.phone.replace(/\s/g, '')}`, icon: LuPhone },
];

// Core stack shown as cards (all used in production at Cloudstack).
export const coreSkills = [
  { name: 'Angular', group: 'Framework', note: 'We-Connect', icon: SiAngular },
  { name: 'React.js', group: 'Library', note: 'Lead Engine', icon: SiReact },
  { name: 'TypeScript', group: 'Language', note: 'Production', icon: SiTypescript },
  { name: 'JavaScript', group: 'Language', note: 'Production', icon: SiJavascript },
  { name: 'Tailwind CSS', group: 'Styling', note: 'Production', icon: SiTailwindcss },
  { name: 'SCSS', group: 'Styling', note: 'Production', icon: SiSass },
];

// Everything else from the resume, grouped.
export const skillGroups = [
  { title: 'Frameworks & Libraries', items: ['Angular', 'React.js', 'Redux Toolkit'] },
  { title: 'Languages', items: ['JavaScript', 'TypeScript', 'HTML5', 'Python'] },
  {
    title: 'Styling & UI',
    items: ['SCSS', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'MDBootstrap', 'React Bootstrap', 'Responsive Design'],
  },
  { title: 'API Integration', items: ['REST API Integration'] },
  {
    title: 'Practices',
    items: ['Figma-to-UI Implementation', 'Form Validation', 'Reusable UI Components', 'Debugging & Feature Maintenance'],
  },
  { title: 'AI Tools', items: ['ChatGPT', 'Claude', 'Antigravity'] },
  { title: 'Tools', items: ['Git', 'VS Code', 'Vite'] },
];

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Cloudstack Automation Private Limited',
    duration: '2.5 Years',
    current: true,
    tags: ['We-Connect · Angular', 'Lead Engine / Orchestrator · React', 'We-Link'],
    points: [
      'Own frontend feature development independently from implementation through completion across three products: We-Connect (Angular), Lead Engine / Orchestrator (React) and We-Link.',
      'Translate Figma designs into responsive user interfaces using Angular with Bootstrap and SCSS, and React with Tailwind CSS.',
      'Integrate backend REST APIs and collaborate directly with backend developers to connect frontend features with backend services.',
      'Build complex, interactive interfaces with form validation, save-state handling and client-side validation logic.',
      'Develop and maintain core application modules, including AI-powered functionality.',
      'Implement reusable UI functionality, debug and fix issues, and improve user experience across existing features.',
    ],
  },
  {
    role: 'MEA(R)N Full Stack Web Development Intern',
    company: 'Luminar Technolab',
    duration: '3 Months',
    tags: ['React.js', 'Angular', 'Node.js', 'Express.js', 'MongoDB'],
    points: [
      'Built web applications using React.js and Angular with HTML5, CSS3, Tailwind CSS, MDBootstrap and React Bootstrap.',
      'Developed RESTful APIs with Node.js and Express.js, used MongoDB and Mongoose for CRUD operations and schema design, and managed code with Git.',
    ],
  },
];

export const projects = [
  {
    title: 'We-Connect',
    overview: 'Angular platform for campaign management and automation.',
    points: [
      'Delivered new features end to end, from implementation through completion.',
      'Built responsive interfaces from Figma designs using Bootstrap and SCSS.',
      'Developed core campaign and automation modules, including AI-powered functionality.',
    ],
    tags: ['Angular', 'TypeScript', 'Bootstrap', 'SCSS', 'REST APIs'],
    thumb: 'campaign',
  },
  {
    title: 'Lead Engine / Orchestrator',
    overview: 'React application for designing and orchestrating campaign workflows.',
    points: [
      'Built interactive workflow interfaces and configuration panels.',
      'Implemented form validation, save-state handling and checks that block incomplete or invalid configurations.',
      'Integrated backend APIs and contributed to AI-assisted functionality.',
    ],
    tags: ['React', 'Tailwind CSS', 'REST APIs'],
    thumb: 'workflow',
  },
  {
    title: 'We-Link',
    overview: 'Frontend development focused on billing-related functionality and new feature interfaces.',
    points: [
      'Developed user interfaces for billing-related functionality and new features.',
      'Implemented frontend improvements and feature-related UI changes.',
    ],
    tags: ['Frontend', 'Billing UI'],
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

export const awards = ['Collaboration Champion', 'Tech Catalyst Award'];

export const certifications = ['MEA(R)N Full Stack Web Development', 'Python'];
