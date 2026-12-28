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
    summary:
      "Building core marketplace, AI onboarding, and payment reliability systems in Node.js, MongoDB, and React for an event-talent platform.",
    highlights: [
      {
        label: "P2P Referral & Escrow Engine",
        detail:
          "Designed a 20% platform-fee referral and commission engine with a 48-hour escrow state machine in Node.js & MongoDB, ensuring idempotent payouts and refund reconciliation.",
      },
      {
        label: "AI Resume Parser",
        detail:
          "Built a Gemini Flash parser with a strict JSON schema to map PDF profiles to platform taxonomy and auto-fill the 4-step registration wizard, with 5MB PDF validation and rate limiting.",
      },
      {
        label: "P0 Security Remediation",
        detail:
          "Hardened authentication and messaging by securing WebSocket handshakes against IDOR and eliminating credential leaks in browser logs (OWASP A09).",
      },
      {
        label: "Query Optimization & Webhooks",
        detail:
          "Cut database queries by 75% per session using 300ms debouncing and paginated limits; verified Cashfree/Razorpay webhooks with HMAC-SHA256 and an AWS SQS notification consumer.",
      },
    ],
    skills: [
      "Node.js",
      "MongoDB",
      "React",
      "Gemini Flash",
      "WebSockets",
      "AWS SQS",
      "Cashfree / Razorpay",
    ],
  },
  {
    id: 1,
    img: sricityLogo,
    role: "Team Lead / Backend Developer",
    company: "Hostel Complaint Management System — IIIT Sricity",
    date: "Jan 2026 – Present",
    location: "IIIT Sricity",
    summary:
      "Led a team of 3 to replace paper-based hostel issue tracking with a production MERN platform serving 1,500+ students.",
    highlights: [
      {
        label: "APIs & 7-Role Access Control",
        detail:
          "Architected 35+ RESTful APIs for auth and complaint tracking with 7-role RBAC (students, caretakers, wardens, chief wardens) and Cloudinary media uploads.",
      },
      {
        label: "Escalation & Bulk Import",
        detail:
          "Implemented 6 complaint categories, 4 priority levels, auto-escalation, email alerts, staff analytics, and a Multer/XLSX bulk-import pipeline with row-level validation and duplicate checks for 500+ student records.",
      },
    ],
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "React",
      "RBAC",
      "Multer",
      "Cloudinary",
      "Nodemailer",
    ],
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
    subtitle: "Barber Booking & Payments Platform",
    description:
      "Multi-role barber booking platform with real-time Socket.IO chat, live queue-position tracking, concurrency-safe slot locking, Stripe Checkout, Redis caching, and Docker Compose setup.",
    highlights: [
      {
        label: "3-Role Architecture & Real-Time Queue",
        detail:
          "Built dedicated flows for customers (discover, book, pay), barbers (accept bookings and chat via Socket.IO), and admins (services, barbers, analytics), plus a live queue-position tracker.",
      },
      {
        label: "Concurrency & Stripe Payments",
        detail:
          "Prevented double-booking with slot-locking logic and engineered 15+ JWT-authenticated REST APIs alongside Stripe Checkout with server-side verification and Nodemailer confirmation emails.",
      },
      {
        label: "Caching, Indexing & Docker",
        detail:
          "Accelerated read-heavy endpoints with Redis (ioredis) caching and MongoDB compound indexes, and containerized client, admin, and server services with Docker Compose.",
      },
    ],
    image: barberqLogo,
    tags: [
      "React 19",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Redis",
      "Socket.IO",
      "Stripe",
      "JWT",
      "Docker",
      "Cloudinary",
    ],
    github: "https://github.com/anuragkashyap302/BarberQ",
    webapp: "https://barber-q-lemon.vercel.app/",
  },
  {
    id: 1,
    title: "Sutra AI",
    subtitle: "AI SaaS & Document Search Platform",
    description:
      "Full-stack AI SaaS platform featuring 6+ generative tools, an HTML5 Canvas image editor, atomic credit enforcement, and a sub-50ms PostgreSQL pgvector hybrid RAG search engine.",
    highlights: [
      {
        label: "6+ Generative AI Tools",
        detail:
          "Delivered article writing, image generation, background removal, and ATS resume review workflows powered by Gemini API, ClipDrop, and Cloudinary.",
      },
      {
        label: "HTML5 Canvas Editor & Credit Safety",
        detail:
          "Created an HTML5 Canvas editor for object removal and AI-based replacement on high-res images, enforcing credit limits across 7+ protected routes via Clerk and atomic DB updates.",
      },
      {
        label: "Hybrid RAG Search (<50ms)",
        detail:
          "Architected a hybrid RAG engine combining vector and keyword search in PostgreSQL (pgvector) with rank fusion, achieving sub-50ms retrieval and source citations from uploaded PDFs.",
      },
    ],
    image: aisaasLogo,
    tags: [
      "Next.js 15",
      "TypeScript",
      "Drizzle ORM",
      "PostgreSQL (pgvector)",
      "Gemini API",
      "Clerk",
      "HTML5 Canvas",
      "Cloudinary",
    ],
    github: "https://github.com/anuragkashyap302/QuickAI",
    webapp: "https://quick-ai-client-delta.vercel.app/",
  },
  {
    id: 2,
    title: "OrbitX",
    subtitle: "Real-Time Social Media Platform",
    description:
      "Full-stack social platform with Clerk auth, Redux Toolkit state management, real-time messaging, stories, personalized feeds, and Inngest background job processing.",
    highlights: [
      {
        label: "Social Graph & Messaging",
        detail:
          "Built posts, stories, follow/unfollow, friend requests, user search, personalized feeds, and real-time messaging on a React 19 + Redux Toolkit frontend.",
      },
      {
        label: "Background Jobs & Media Pipeline",
        detail:
          "Integrated Inngest for asynchronous background workflows, ImageKit for optimized media delivery, and Zod + Helmet + rate limiting on Express 5 APIs.",
      },
    ],
    image: pingupLogo,
    tags: [
      "React 19",
      "Redux Toolkit",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Clerk",
      "Inngest",
      "ImageKit",
    ],
    github: "https://github.com/anuragkashyap302/PingUp",
    webapp: "https://pingit-up.vercel.app/",
  },
  {
    id: 3,
    title: "Digital Heroes",
    subtitle: "Golf Performance & Charity Draw Platform",
    description:
      "Full-stack golf performance tracking and charity draw platform backed by Supabase PostgreSQL, Express security middleware, Stripe payments, and Framer Motion UI.",
    highlights: [
      {
        label: "Performance & Draw Mechanics",
        detail:
          "Built interactive score tracking and charity draw workflows with Framer Motion animations and Supabase authentication and storage.",
      },
      {
        label: "Secure Payments & APIs",
        detail:
          "Implemented Express REST APIs with JWT verification, Helmet, rate limiting, and Stripe payment processing.",
      },
    ],
    image: digitalheroesLogo,
    tags: [
      "React 18",
      "Node.js",
      "Express.js",
      "Supabase",
      "PostgreSQL",
      "Stripe",
      "Tailwind CSS",
      "Framer Motion",
    ],
    github: "https://github.com/anuragkashyap302/Digital-Heroes",
    webapp: "https://digital-heroes-anurag.vercel.app/",
  },
  {
    id: 4,
    title: "QuickStay",
    subtitle: "Hotel Booking & Property Platform",
    description:
      "Full-stack hotel listing and room booking platform with Clerk authentication, Svix webhook sync, Stripe payments, Cloudinary uploads, and automated booking emails.",
    highlights: [
      {
        label: "Hotel & Room Management",
        detail:
          "Enabled property owners to register hotels, upload room media via Multer & Cloudinary, and manage availability from a responsive dashboard.",
      },
      {
        label: "Auth Webhooks & Checkout",
        detail:
          "Integrated Clerk with Svix webhook verification, Stripe Checkout for room reservations, and Nodemailer for booking confirmations.",
      },
    ],
    image: quickstayLogo,
    tags: [
      "React 19",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Clerk",
      "Stripe",
      "Cloudinary",
      "Svix",
    ],
    github: "https://github.com/anuragkashyap302/HOTEL-BOOKING",
    webapp: "https://quickstay-dusky-kappa.vercel.app/",
  },
  {
    id: 5,
    title: "MediCare",
    subtitle: "Hospital Management & Appointment System",
    description:
      "Multi-role healthcare platform for patients, doctors, and admins featuring appointment scheduling, separate admin/patient portals, Stripe payments, and Cloudinary records.",
    highlights: [
      {
        label: "Multi-Portal Role Access",
        detail:
          "Built separate patient and admin React 19 interfaces with Clerk and JWT role-based access for doctors, staff, and administrators.",
      },
      {
        label: "Appointments & Payments",
        detail:
          "Implemented department and doctor management, slot scheduling, Stripe payment integration, and Cloudinary media storage.",
      },
    ],
    image: hospitalmanagementLogo,
    tags: [
      "React 19",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Clerk",
      "JWT",
      "Stripe",
      "Cloudinary",
    ],
    github: "https://github.com/anuragkashyap302/MediCare",
    webapp: "https://medicare-frontend-8miz.onrender.com/",
  },
];
