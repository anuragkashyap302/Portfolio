import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import postmanLogo from './assets/tech_logo/postman.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';

import gopratleLogo from './assets/company_logo/Logo_cjqrdz.svg';
import sricityLogo from './assets/company_logo/sricitylogo.png';

import iiitsLogo from './assets/education_logo/iiitsLogo.jpg';
import nhsLogo from './assets/education_logo/bsa_logo.png';
import rvmLogo from './assets/education_logo/vps_logo.png';

import quickstayLogo from './assets/work_logo/project4.png';
import aisaasLogo from './assets/work_logo/project2.png';
import barberqLogo from './assets/work_logo/project1.png';
import pingupLogo from './assets/work_logo/project3.png';
import hospitalmanagementLogo from './assets/work_logo/project5.png';
import digitalheroesLogo from './assets/work_logo/project6.png';

export const SkillsInfo = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'C', logo: cLogo },
      { name: 'SQL', icon: 'sql' },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React.js', logo: reactjsLogo },
      { name: 'Next.js', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Axios', icon: 'axios' },
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'SASS', logo: sassLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', logo: nodejsLogo },
      { name: 'Express.js', logo: expressjsLogo },
      { name: 'REST APIs', icon: 'api' },
      { name: 'Socket.IO', icon: 'socket' },
      { name: 'JWT', icon: 'jwt' },
      { name: 'RBAC', icon: 'rbac' },
      { name: 'Multer', icon: 'multer' },
      { name: 'Inngest', icon: 'inngest' },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'Redis', icon: 'redis' },
      { name: 'Firebase', logo: firebaseLogo },
    ],
  },
  {
    title: 'Core CS',
    skills: [
      { name: 'OOP', icon: 'oop' },
      { name: 'DBMS', icon: 'dbms' },
      { name: 'Operating Systems', icon: 'os' },
      { name: 'Computer Networks', icon: 'networks' },
      { name: 'System Design', icon: 'design' },
      { name: 'Distributed Systems', icon: 'distributed' },
    ],
  },
  {
    title: 'Developer Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'Docker', icon: 'docker' },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Thunder Client', icon: 'thunder' },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Render', icon: 'render' },
      { name: 'AWS', icon: 'aws' },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: gopratleLogo,
    logoWide: true,
    role: "Full Stack Developer Intern",
    company: "GoPratle",
    date: "Oct 2026 – Present",
    location: "Remote",
    desc: "Reduced redundant database queries by adding client-side debouncing to search and autocomplete, and prevented MongoDB memory exhaustion by enforcing server-side query limits and pagination on discovery and event APIs. Built a referral and partner attribution system that rewards professionals only after a referee’s first completed booking, and tracks partner roster commissions in a dedicated ledger without adding a new user role. Eliminated duplicate event records using ref-based locking in the multi-step event creation flow, and added role-state sanitization across Planner, Performer, and Crew registration forms to prevent inconsistent data.",
    skills: ["MongoDB", "Node.js", "React", "REST APIs", "Full Stack"],
  },
  {
    id: 1,
    img: sricityLogo,
    role: "Team Lead",
    company: "Hostel Management System for IIIT Sricity",
    date: "2025 – Present",
    location: "Remote",
    desc: "Developed a production-ready MERN-based hostel complaint system used by 1500+ students. Implemented role-based access control for caretakers, wardens, and chief wardens. Designed and optimized RESTful APIs.",
    skills: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Collaboration"],
  },
];

export const education = [
  {
    id: 0,
    img: iiitsLogo,
    school: "Indian Institute of Information Technology, Sri City",
    date: "Aug 2023 – Present",
    grade: "8.69 CGPA",
    desc: "Pursuing a Bachelor of Technology (B.Tech) in Electronics and Communication Engineering. I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge",
    degree: "Bachelor of Technology - Electronics & Communication Engineering",
  },
  {
    id: 1,
    img: nhsLogo,
    school: "New Horizon School",
    grade: "89%",
    desc: "Completed Class XII under CBSE board with Physics, Chemistry, and Mathematics as core subjects. Actively involved in science exhibitions and technical projects that strengthened analytical and problem-solving skills.",
    degree: "CBSE (XII) - Science (PCM)",
  },
  {
    id: 2,
    img: rvmLogo,
    school: "R.V.M High School",
    grade: "91%",
    desc: "Completed Class X under CBSE board with a strong foundation in Science and Mathematics. Actively engaged in extracurricular and academic competitions.",
    degree: "CBSE (X) - Science with Computer",
  },
];

export const projects = [
  {
    id: 0,
    title: "BarberQ",
    description:
      "A MERN barber booking platform for discovering barbers by city, ratings, reviews, pricing, and availability. Includes real-time booking, secure payments, and an admin dashboard with email notifications for barbers, services, bookings, and analytics.",
    image: barberqLogo,
    tags: ["React JS", "Node.js", "MongoDB", "JWT", "Express.js", "Full Stack"],
    github: "https://github.com/anuragkashyap302/BarberQ",
    webapp: "https://barber-q-lemon.vercel.app/",
  },
  {
    id: 1,
    title: "Sutra AI - AI SaaS Platform",
    description:
      "An AI-powered SaaS platform for creators to generate articles, blogs, and images, as well as remove backgrounds and objects. Multiple AI tools sit behind a modern React UI and a production backend.",
    image: aisaasLogo,
    tags: ["NextJS", "PostgreSQL", "PgVector", "Google-Gemini", "Clip-Drop", "ImageKit", "SaaS"],
    github: "https://github.com/anuragkashyap302/QuickAI",
    webapp: "https://quick-ai-client-delta.vercel.app/",
  },
  {
    id: 2,
    title: "DIGITAL HEROES-A Golf Performance and Charity Draw Platform",
    description:
      "A golf performance and charity draw platform that allows users to track their golf performance, participate in charity draws, and win prizes.",
    image: digitalheroesLogo,
    tags: ["React JS", "Node.js", "Supabase", "Postgres", "Tailwind CSS", "Stripe"],
    github: "https://github.com/anuragkashyap302/Digital-Heroes",
    webapp: "https://digital-heroes-anurag.vercel.app/",
  },
  {
    id: 3,
    title: "OrbitX",
    description:
      "A full-stack social media platform with secure authentication, profile management, and a scalable client-server architecture. Includes real-time messaging, posts, stories, follow/unfollow, friend requests, user search, and personalized news feeds, plus optimized media storage and background job processing.",
    image: pingupLogo,
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Clerk", "Inngest", "ImageKit"],
    github: "https://github.com/anuragkashyap302/PingUp",
    webapp: "https://pingit-up.vercel.app/",
  },
  {
    id: 4,
    title: "QuickStay – Hotel Booking Website",
    description:
      "A full-stack platform that allows users to register hotels and book rooms seamlessly. Features include hotel registration, room booking, and a fully responsive interface built with the MERN stack.",
    image: quickstayLogo,
    tags: ["MongoDB", "Express.js", "React", "Node.js", "Full Stack"],
    github: "https://github.com/anuragkashyap302/HOTEL-BOOKING",
    webapp: "https://quickstay-dusky-kappa.vercel.app/",
  },
  {
    id: 5,
    title: "MediCare",
    description:
      "A full-stack hospital management system for patients, doctors, staff, and admins with role-based access. Covers appointment scheduling, healthcare service booking, doctor and department management, and patient records through REST APIs and responsive dashboards.",
    image: hospitalmanagementLogo,
    tags: ["React JS", "Node.js", "MongoDB", "JWT", "Express.js", "Full Stack"],
    github: "https://github.com/anuragkashyap302/MediCare",
    webapp: "https://medicare-frontend-8miz.onrender.com/",
  },
];
