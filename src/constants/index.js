// ─── NAVIGATION ────────────────────────────────────────────
export const navLinks = [
  { id: "about",    title: "About"    },
  { id: "work",     title: "Work"     },
  { id: "contact",  title: "Contact"  },
];

// ─── SERVICES (About section cards) ────────────────────────
export const services = [
  { title: "Full Stack Software Engineer", icon: "https://cdn-icons-png.flaticon.com/512/1005/1005141.png" },
  { title: "Data Analyst",           icon: "https://cdn-icons-png.flaticon.com/512/919/919851.png"  },
  { title: "Backend Developer",      icon: "https://cdn-icons-png.flaticon.com/512/2906/2906274.png" },
  { title: "Problem Solver",         icon: "https://cdn-icons-png.flaticon.com/512/2103/2103633.png" },
];

// ─── TECHNOLOGIES ───────────────────────────────────────────
export const technologies = [
  { name: "HTML 5",      icon: "https://cdn-icons-png.flaticon.com/512/732/732212.png" },
  { name: "CSS 3",       icon: "https://cdn-icons-png.flaticon.com/512/732/732190.png" },
  { name: "JavaScript",  icon: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png" },
  { name: "TypeScript",  icon: "https://cdn-icons-png.flaticon.com/512/919/919832.png" },
  { name: "React JS",    icon: "https://cdn-icons-png.flaticon.com/512/1126/1126012.png" },
  { name: "Node JS",     icon: "https://cdn-icons-png.flaticon.com/512/5968/5968322.png" },
  { name: "MongoDB",     icon: "https://cdn-icons-png.flaticon.com/512/919/919836.png" },
  { name: "Three JS",    icon: "https://cdn-icons-png.flaticon.com/512/2530/2530048.png" },
  { name: "git",         icon: "https://cdn-icons-png.flaticon.com/512/2111/2111288.png" },
  { name: "figma",       icon: "https://cdn-icons-png.flaticon.com/512/5968/5968705.png" },
  { name: "Python",      icon: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png" },
  { name: "Tailwind CSS",icon: "https://cdn-icons-png.flaticon.com/512/5968/5968097.png" },
  { name: "Pandas",      icon: "https://cdn-icons-png.flaticon.com/512/4492/4492311.png" },
  { name: "SQL",         icon: "https://cdn-icons-png.flaticon.com/512/2772/2772128.png" },
];

// ─── EXPERIENCES ────────────────────────────────────────────
export const experiences = [
  {
    title: "Software Engineer",
    company_name: "Pronterra",
    iconBg: "#383E56",
    date: "March 2026 – Present",
    points: [
      "Developing and maintaining software solutions at Pronterra.",
    ],
  },
  {
    title: "Freelancer",
    company_name: "Freelance",
    iconBg: "#E6DEDD",
    date: "2024 – Present",
    points: [
      "Delivering high-quality freelance projects across web development and data analytics.",
      "Collaborating with diverse clients to gather requirements and deliver custom solutions.",
    ],
  },
  {
    title: "Data Analyst",
    company_name: "Independent",
    iconBg: "#383E56",
    date: "July 2025 – Feb 2026",
    points: [
      "Analyzed complex datasets using Pandas, NumPy, and SQL to derive actionable business insights.",
      "Developed interactive dashboards in PowerBI to visualize key performance indicators.",
      "Built machine learning models to predict trends and optimize data-driven decision making.",
    ],
  },
  {
    title: "Full Stack Developer Intern",
    company_name: "ExcelR",
    iconBg: "#E6DEDD",
    date: "Dec 2024 – Jun 2025",
    points: [
      "Developed and maintained full-stack web applications using React.js and Node.js.",
      "Collaborated with cross-functional teams to ship features on tight deadlines.",
      "Integrated REST APIs and optimized SQL/NoSQL database queries for performance.",
      "Participated in code reviews and contributed to team best practices.",
    ],
  },
];

// ─── TESTIMONIALS ───────────────────────────────────────────
export const testimonials = [
  {
    testimonial:
      "Bushra delivered clean, maintainable code under pressure. She's one of the best interns we've worked with.",
    name: "Mentor",
    designation: "Tech Lead",
    company: "ExcelR Solutions",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "Her ability to pick up new frameworks and turn designs into pixel-perfect UIs is impressive.",
    name: "Colleague",
    designation: "Senior Developer",
    company: "ExcelR Solutions",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
  {
    testimonial:
      "An exceptional problem solver. Bushra seamlessly bridged our data analytics needs with a robust full-stack solution.",
    name: "Client",
    designation: "Product Manager",
    company: "Tech Solutions",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
];

// ─── PROJECTS ──────────────────────────────────────────────
export const projects = [
  {
    name: "Sales Data Analytics Dashboard",
    description:
      "A full-stack data analytics platform. Built the backend with Python and SQL to aggregate data, and the frontend with React to visualize interactive KPIs.",
    tags: [
      { name: "python",   color: "blue-text-gradient"  },
      { name: "react",    color: "green-text-gradient" },
      { name: "sql",      color: "pink-text-gradient"  },
    ],
    image: "/sales.png",
  },
  {
    name: "KhanSaab E-Commerce",
    description:
      "A full-featured e-commerce storefront built with React + Vite. Features product listing, cart, WhatsApp CTA, Zod phone validation, and a responsive bento-style category layout.",
    tags: [
      { name: "react",    color: "blue-text-gradient"  },
      { name: "vite",     color: "green-text-gradient" },
      { name: "tailwind", color: "pink-text-gradient"  },
    ],
    image: "/ecommerce2.png",
  },
  {
    name: "Scholarship Portal",
    description:
      "React-based scholarship website with Navy/Gold design system, Google Translate integration, mobile-responsive drawer nav, and modal scroll fixes.",
    tags: [
      { name: "react",    color: "blue-text-gradient"  },
      { name: "css",      color: "green-text-gradient" },
      { name: "ux",       color: "pink-text-gradient"  },
    ],
    image: "/scholarship2.png",
  },
  {
    name: "LMS Platform",
    description:
      "A comprehensive Learning Management System featuring interactive video streaming, real-time course progress tracking, and an intuitive dashboard for both educators and students.",
    tags: [
      { name: "nextjs",     color: "blue-text-gradient"  },
      { name: "postgresql", color: "green-text-gradient" },
      { name: "tailwind",   color: "pink-text-gradient"  },
    ],
    image: "/lms2.png",
  },
  {
    name: "AI Content Generator",
    description:
      "A SaaS platform utilizing OpenAI APIs to generate blog posts, social media captions, and product descriptions with a sleek dark-mode UI.",
    tags: [
      { name: "react",      color: "blue-text-gradient"  },
      { name: "openai",     color: "green-text-gradient" },
      { name: "express",    color: "pink-text-gradient"  },
    ],
    image: "/aicontent.png",
  },
  {
    name: "Finance Tracker App",
    description:
      "A personal finance dashboard that visualizes income, expenses, and savings goals using interactive charts and dynamic budget planning.",
    tags: [
      { name: "react",      color: "blue-text-gradient"  },
      { name: "chartjs",    color: "green-text-gradient" },
      { name: "firebase",   color: "pink-text-gradient"  },
    ],
    image: "/portfolio.png",
  },
];

