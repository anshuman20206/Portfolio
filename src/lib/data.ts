import { GraduationCap, Briefcase, Code, PenTool, BrainCircuit, Trophy, Star, CodeXml, Database, Settings, Figma, GitBranch, Lightbulb, Users, BarChart } from 'lucide-react';
import { FaJava } from 'react-icons/fa';
import { SiJavascript, SiReact, SiNodedotjs, SiBootstrap, SiMysql, SiFirebase, SiCplusplus, SiHtml5, SiCss3 } from 'react-icons/si';

export const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Skills', href: '/skills' },
  { name: 'Projects', href: '/projects' },
  { name: 'Research', href: '/research' },
  { name: 'Experience', href: '/experience' },
  { name: 'Achievements', href: '/achievements' },
];

export const experienceData = [
  {
    icon: Briefcase,
    date: 'May 2023 - July 2023',
    title: 'Frontend Development Intern',
    description: 'Built responsive websites and web applications, optimized performance by 20%, and created reusable React components for future projects.',
  },
  {
    icon: Users,
    date: '2022 - Present',
    title: 'Community Leader',
    description: 'Organized and led technical workshops and events, mentoring over 50 students in web development and competitive programming, fostering a collaborative learning environment.',
  },
  {
    icon: GraduationCap,
    date: '2021 - 2025',
    title: 'B.Tech in Computer Science',
    description: 'Final-year student at XYZ University, specializing in software engineering and artificial intelligence.',
  },
];

export const skillsData = {
    'Programming Languages': [
      { name: 'Java', icon: FaJava },
      { name: 'C++', icon: SiCplusplus },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'HTML', icon: SiHtml5 },
      { name: 'CSS', icon: SiCss3 },
    ],
    'Frameworks & Libraries': [
      { name: 'React.js', icon: SiReact },
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Bootstrap', icon: SiBootstrap },
      { name: 'JDBC', icon: CodeXml },
    ],
    'Databases': [
      { name: 'MySQL', icon: SiMysql },
      { name: 'Firebase Firestore', icon: SiFirebase },
      { name: 'Realtime Database', icon: Database },
    ],
    'Developer Tools': [
      { name: 'GitHub', icon: GitBranch },
      { name: 'VS Code', icon: Code },
      { name: 'Firebase IDX', icon: SiFirebase },
      { name: 'Figma', icon: Figma },
      { name: 'GitHub Actions', icon: Settings },
    ],
    'Core Concepts': [
      { name: 'OOP', icon: BrainCircuit },
      { name: 'REST APIs', icon: CodeXml },
      { name: 'JWT Authentication', icon: Lightbulb },
      { name: 'Agile Methodology', icon: Users },
      { name: 'SDLC', icon: Code },
      { name: 'Debugging', icon: Settings },
      { name: 'Responsive UI', icon: Figma },
      { name: 'Data Structures', icon: BarChart },
    ],
  };
  

export const projectsData = [
  {
    id: '1',
    title: 'Secure ATM Transaction System',
    description: 'A robust desktop application developed using Java and Swing, demonstrating core OOP principles. Features secure user authentication, transaction workflows, and a modular architecture for maintainability.',
    code: 'public class ATM { private Account userAccount; ... }',
    image: 'project-atm',
    tags: ['Java', 'Swing', 'OOP', 'Authentication'],
    repoUrl: 'https://github.com/anshuman20206/SecureATM-',
  },
  {
    id: '2',
    title: 'Campus Fusion',
    description: 'A real-time web application enabling student engagement, event participation, and collaborative learning. Built with React and Firebase services (Firestore, Auth) for a seamless, interactive experience.',
    code: 'const db = getFirestore(); ... useCollection(collection(db, "events"));',
    image: 'project-campus',
    tags: ['React', 'Firebase', 'SaaS', 'Community'],
    demoUrl: 'https://campusfussion.in',
    repoUrl: 'https://github.com/anshuman20206/CampusFusion',
  },
  {
    id: '3',
    title: 'Tech Deck – AI Developer Toolkit',
    description: 'An AI-powered web toolkit for developers featuring code summarization, explanation, and optimization tools. Integrated with Genkit AI to improve response time and user experience significantly.',
    code: 'const {output} = await summarizeCodePrompt({code: inputCode});',
    image: 'project-ai-toolkit',
    tags: ['AI', 'Next.js', 'Genkit', 'DevTools'],
    repoUrl: 'https://github.com/anshuman20206/ToolDeck',
  },
];

export const researchData = [
    {
        icon: BrainCircuit,
        title: 'Campus Fusion: A Unified Platform for Collaborative Learning and Campus Engagement',
        author: 'Anshuman Singh',
        journal: 'Department of Computer Science and Engineering, IEC College of Engineering and Technology, Greater Noida, India',
        date: 'April 2024',
        description: 'Student success relies on clear communication and teamwork, but many colleges still use scattered tools—group chats, notice boards, and instructor-led LMS systems. These share updates quickly yet struggle to keep knowledge alive, tailor it to individuals, or spark real student involvement. Campus Fusion fixes this. It’s a single, easy-to-use platform that brings together file sharing, event planning, and group collaboration. Shaped by student input and built step by step, it organizes content with smart keyword detection, clear tagging, and logical grouping. At its core is a hybrid ranking system that scores posts using three key signals: Engagement (E)—likes, replies, shares; Relevance (R)—topic and tag match; and Profile Context (P)—your subjects and study level. The impact is clear: suggestions improved from 65% to 85% accuracy, active use rose from 40% to 70%, and finding resources now takes just 3.2 seconds instead of 9.8. Unlike simple timelines or fixed tags, Campus Fusion keeps important notes and discussions in view. It’s a flexible, smart base for the next wave of student-focused digital campuses—where learning feels connected, personal, and driven by students themselves.',
        link: '/resume/Campus-Fusion.docx',
        keywords: [
            'Campus communication system', 
            'Personalized feed ranking', 
            'Student engagement', 
            'Hybrid scoring algorithm', 
            'Smart campus ecosystem'
        ],
    },
];

export const achievementsData = [
  {
    icon: Trophy,
    title: 'Hackathon Finalist (Top 5)',
    description: 'Recognized for developing an innovative solution for urban mobility in the "Hack for Good" 2023 hackathon.',
  },
  {
    icon: Star,
    title: 'Competitive Coding Milestone',
    description: 'Achieved a 4-star rating on CodeChef and a Specialist ranking on Codeforces through consistent problem-solving.',
  },
  {
    icon: Users,
    title: 'Leadership Contribution Award',
    description: 'Awarded for outstanding leadership and community building within the university\'s technical club.',
  },
  {
    icon: Lightbulb,
    title: 'Problem-Solving Excellence',
    description: 'Solved over 500+ problems on various competitive programming platforms, demonstrating strong analytical and algorithmic skills.',
  },
  {
    icon: Star,
    title: 'HackerRank Java Proficiency',
    description: 'Achieved a 5-star rating in Java on HackerRank, showcasing advanced proficiency in the language.',
  },
  {
    icon: Database,
    title: 'HackerRank SQL Proficiency',
    description: 'Earned a 3-star rating in SQL on HackerRank, demonstrating strong database querying and management skills.',
  },
  {
    icon: Users,
    title: 'Community Event Organizer',
    description: 'Successfully organized and executed multiple technical workshops and coding events for the student community.',
  }
];
