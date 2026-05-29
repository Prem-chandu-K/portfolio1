import { useState, useEffect, useRef } from "react";


// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §1  PERSONAL INFO  
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const ME = {
  firstName:  "Kakarla",
  lastName:   "Prem Chandu",
  fullName:   "Kakarla Prem Chandu",
  roles:      ["Backend Developer", "Data Analyst", "Full Stack Engineer", "Python Developer"],
  tagline:   "Passionate Computer Science graduate specializing in backend development, full-stack applications, and data analytics. Experienced in building scalable web solutions, REST APIs, and data-driven dashboards that solve real-world business challenges.",
  email:      "premchandukakarla@gmail.com",
  phone:      "+91 94918 27999",
  location:   "Hyderabad · Open to remote",
  linkedin:   "https://www.linkedin.com/in/kakarla-prem-chandu-0555a832a/",            
  github:     "https://github.com/Prem-chandu-K",              
  resumePdf:  "/Kakarla_Prem_Chandu_ATS.pdf", 
  cgpa:       "9.09",
  degree:     "B.Tech in Computer Science & Engineering",
  university: "Vel Tech Rangarajan Dr.Sagunthala R&D Institute of Science and Technology",
  eduPeriod:  "2020 – 2024",
  eduCity:    "Chennai",
  aboutP1:    "Currently working as a Developer Intern, gaining hands-on experience in backend development, API design, database management, and business analytics. I have built full-stack applications, data analysis dashboards, and enterprise-grade solutions using modern technologies",
  aboutP2:    "My strengths include backend engineering with Flask and Spring Boot, data analysis with Python and Power BI, and building responsive user interfaces with React. I continuously learn new technologies and enjoy transforming ideas into practical solutions",
  contactBlurb: "Looking for full-time roles in backend development, data analysis, or full-stack engineering. Fresh perspective, real project experience, fast learner — let's talk.",
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §2  INTERNSHIP  
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const INTERNSHIP = {
  role:    "Python Intern",
  company: "Asian Technology Solutions",
  city:    "Hyderabad, India",
  period:  "Jun 2025 – Present",
  bullets: [
  { icon: "⚡", text: "Engineered Flask backend services with scalable RESTful APIs and MySQL integration" },
  { icon: "📊", text: "Analyzed 10K+ records using Python (Pandas, NumPy) for data cleaning and exploratory data analysis" },
  { icon: "📈", text: "Built interactive Power BI dashboards to track KPIs and business performance metrics" },
  { icon: "🔐", text: "Implemented secure authentication and authorization mechanisms for application security" },
  { icon: "🚀", text: "Optimized database queries and backend workflows, improving application performance" },
  { icon: "🔄", text: "Participated in all phases of the Software Development Life Cycle (SDLC) from requirement analysis to deployment and maintenance" },
  { icon: "🧪", text: "Conducted API testing and debugging using Postman to ensure application reliability" },
  { icon: "🔀", text: "Managed source code using Git and GitHub, enabling efficient collaboration and version control" }
],
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §3  PROJECTS  
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const PROJECTS = [
  {
    id: 1, role: "backend",
    title:   "E-Commerce Web Application",
    tags:    ["Python", "Flask", "SQLAlchemy", "JWT", "Razorpay"],
    tagline: "Full-stack shopping platform with secure payments",
    emoji: "🛒", color: "#f97316",
     github:"https://github.com/Prem-chandu-K/CopVizz-Ecommerce",
    summary:  "A production-ready e-commerce app with Flask, JWT auth, product browsing, cart & wishlist, and live Razorpay payment integration.",
    problem:  "Building a secure, scalable store that handles auth, product management, and payments without compromising performance.",
    solution: "JWT + HTTP-only cookies for auth, server-side filtering & pagination for products, and Razorpay webhook verification for payments.",
    features: [
      "JWT authentication with secure cookie management",
      "Product catalog — search, filter, sort & pagination",
      "Cart and wishlist management",
      "Razorpay payment gateway with server-side verification",
      "RESTful API architecture with SQLAlchemy ORM",
    ],
    tech: {
      Backend:  ["Python", "Flask", "SQLAlchemy"],
      Database: ["MySQL"],
      Auth:     ["JWT"],
      Payments: ["Razorpay"],
      Tools:    ["Postman", "Git"],
    },
    outcomes: [
      "Complete checkout flow with live payment integration",
      "Secure sessions preventing token forgery attacks",
      "Efficient browsing with server-side pagination",
    ],
  },
  {
    id: 2, role: "backend",
    title:   "GODAVARI: Tourism Management System",
    tags:    ["Spring Boot", "Angular", "JWT", "MySQL", "Docker"],
    tagline: "Scalable tourism platform with Docker deployment",
    emoji: "🏞️", color: "#06b6d4",
    github:"https://github.com/Prem-chandu-K/Godavari_TourismApplication",
    summary:  "Full-stack tourism platform with role-based access, package listings, booking management, and Docker containerization.",
    problem:  "Tourism platforms often lack scalability, have insecure APIs, and are painful to deploy — this project tackled all three at once.",
    solution: "Spring Boot backend with JWT + RBAC, Angular frontend, and Docker for clean environment parity across deployments.",
    features: [
      "Role-based access control (Admin & User)",
      "Tour package listings with booking operations",
      "JWT-secured REST API with Spring Security",
      "Optimized queries via Spring Data JPA",
      "Docker containerization for easy deployment",
      "Responsive Angular frontend",
    ],
    tech: {
      Backend:  ["Java", "Spring Boot", "Spring Security"],
      Frontend: ["Angular", "TypeScript"],
      Database: ["MySQL"],
      DevOps:   ["Docker"],
      Auth:     ["JWT"],
    },
    outcomes: [
      "Seamless full-stack Angular + Spring Boot integration",
      "Role-gated endpoints preventing unauthorized access",
      "One-command Docker environment setup",
    ],
  },
  {
    id: 3, role: "backend",
    title:   "Job Application Tracker",
    tags:    ["Spring Boot", "Thymeleaf", "JPA", "MySQL"],
    tagline: "Dashboard to organize and analyze your job hunt",
    emoji: "📋", color: "#a855f7",
    github:"https://github.com/Prem-chandu-K/Job-Tracker-Application",
    summary:  "Spring Boot web app to log applications, track statuses, search by company/role, and visualize offer vs rejection outcomes.",
    problem:  "Tracking dozens of applications across companies, roles, and interview stages in spreadsheets becomes chaotic fast.",
    solution: "MVC app with Spring Boot + Thymeleaf — structured CRUD, status filtering, and a dashboard for outcome analytics.",
    features: [
      "CRUD for companies, roles, and application entries",
      "Status tracking (Applied → Interviewed → Offered / Rejected)",
      "Search and filter by company or role",
      "Dashboard with offer / rejection outcome analytics",
      "Clean server-rendered Thymeleaf UI",
    ],
    tech: {
      Backend:  ["Java", "Spring Boot", "Thymeleaf"],
      ORM:      ["Spring Data JPA"],
      Database: ["MySQL"],
      Tools:    ["Eclipse", "Git"],
    },
    outcomes: [
      "Replaced chaotic spreadsheet tracking entirely",
      "Visual dashboard revealing application outcome patterns",
      "Fast filtering for quick status lookups",
    ],
  },
  {
    id: 4, role: "data",
    title:   "Retail Data Analysis & Power BI Dashboard",
    tags:    ["Python", "Pandas", "NumPy", "Power BI", "MySQL"],
    tagline: "Raw retail data → actionable business insights",
    emoji: "📊", color: "#10b981",
    github:"https://github.com/Prem-chandu-K/Retail-sales-Analytics",
    summary:  "End-to-end analytics pipeline: cleaned raw retail data, performed EDA, engineered features, and delivered Power BI dashboards.",
    problem:  "Dirty retail data — missing values, duplicates, outliers — made it impossible to trust any business insight derived from it.",
    solution: "Automated Pandas cleaning pipeline, EDA to surface patterns, feature engineering, and Power BI dashboards with KPI tracking.",
    features: [
      "Data cleaning: missing values, duplicates & outliers",
      "Exploratory Data Analysis (EDA) with Python",
      "Feature engineering for revenue & demand signals",
      "Top product and seasonal demand identification",
      "Power BI dashboards with KPI tracking",
    ],
    tech: {
      Analysis:       ["Python", "Pandas", "NumPy", "Matplotlib"],
      Visualization:  ["Power BI"],
      Database:       ["MySQL"],
      Tools:          ["Excel", "VS Code"],
    },
    outcomes: [
      "Reliable, clean dataset powering downstream reporting",
      "Seasonal demand insights informing inventory decisions",
      "Executive-ready Power BI dashboard adopted by stakeholders",
    ],
  },
  {
    id: 5, role: "data",
    title:   "Sales & Employee Performance Analytics",
    tags:    ["Python", "Pandas", "Matplotlib", "MySQL"],
    tagline: "10K+ records analyzed for operational insights",
    emoji: "📈", color: "#f59e0b",
    github:"https://github.com/Prem-chandu-K",
    summary:  "Analyzed 10K+ records of retail and employee data to surface KPIs: revenue by category, absenteeism impact, productivity trends.",
    problem:  "Management had no visibility into how employee attendance patterns correlated with sales performance and productivity.",
    solution: "SQL + Python pipeline for large-scale cleaning & EDA, followed by KPI visualizations and dashboards for decision-makers.",
    features: [
      "Processing and cleaning 10K+ record datasets",
      "Employee attendance & sales data EDA",
      "KPI dashboards: revenue by category",
      "Absenteeism impact quantification",
      "Productivity and performance trend charts",
    ],
    tech: {
      Analysis:      ["Python", "Pandas", "NumPy"],
      Visualization: ["Matplotlib", "Power BI"],
      Database:      ["MySQL", "SQL"],
    },
    outcomes: [
      "Quantified revenue impact of absenteeism",
      "Clear productivity KPIs guiding HR decisions",
      "Reusable analytics pipeline for ongoing reporting",
    ],
  },
  {
    id: 6, role: "data",
    title:   "Restaurant Ordering & Billing System",
    tags:    ["Python", "MySQL", "Git"],
    tagline: "Automated billing with full audit trail",
    emoji: "🍽️", color: "#ec4899",
    github:"https://github.com/Prem-chandu-K/Restaurant-Billing-System",
    summary:  "Python-MySQL restaurant system with role-based access, automated order processing, GST billing, audit logging, and invoice export.",
    problem:  "Manual billing caused pricing errors, stock miscounts, and missing audit trails — making revenue tracking unreliable.",
    solution: "Python CLI backed by MySQL: role-based access, automated GST, transaction audit logs, and invoice export functionality.",
    features: [
      "Role-based access (manager / staff)",
      "Automated order processing + stock updates",
      "Discount & GST billing engine",
      "Audit logs for every transaction",
      "Revenue reports and invoice export",
    ],
    tech: {
      Backend:  ["Python"],
      Database: ["MySQL"],
      Tools:    ["Git", "GitHub"],
    },
    outcomes: [
      "Zero billing errors after automation rollout",
      "Complete audit trail for all restaurant transactions",
      "Invoice export improving billing accuracy",
    ],
  },
  {
    id: 7, role: "both", isTaskApp: true,
    title:   "Task Manager App",
    tags:    ["React", "JavaScript", "Hooks", "CSS"],
    tagline: "Live React app — interactive inside this portfolio",
    emoji: "✅", color: "#7c6aff",
    github:"https://github.com/Prem-chandu-K",
    summary:  "Fully functional task manager with categories, priority levels, due dates, filters, and live stats — built in React with zero external dependencies.",
    problem:  "Needed a real React project demonstrating frontend skills with state management and clean UI directly in the portfolio.",
    solution: "React hooks-based task manager with dynamic filtering, priority management, category tagging, and live stats. Runs inside this page.",
    features: [
      "Add, complete, and delete tasks",
      "Priority levels: High / Medium / Low",
      "Category tags: Dev / Data / Learning / Job Hunt",
      "Due date tracking with overdue awareness",
      "Filter by status and priority",
      "Live summary stats",
    ],
    tech: {
      Frontend: ["React", "JavaScript", "CSS"],
      State:    ["useState", "useEffect"],
      Runtime:  ["In-browser, zero dependencies"],
    },
    outcomes: [
      "Demonstrates React proficiency directly on the resume",
      "Production-quality interactive UX with no libraries",
      "Proves component thinking and state management skills",
    ],
  },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §4  SKILLS  
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const SKILLS = [
  { cat: "Languages",     icon: "💻", color: "#7c6aff",
    items: [{ name:"Python", level:90 }, { name:"Java", level:85 }, { name:"PL/SQL", level:90 }] },
    { cat: "Frontend",      icon: "🎨", color: "#f97316",
    items: [{ name:"React.js", level:80 }, { name:"Angular", level:80 }] },
  { cat: "Backend",       icon: "⚙️", color: "#06b6d4",
    items: [{ name:"Flask", level:85 }, { name:"Spring Boot", level:82 }, { name:"REST APIs", level:88 }] },
  { cat: "Data Analysis", icon: "📊", color: "#10b981",
    items: [{ name:"Pandas", level:95 }, { name:"NumPy", level:85 }, { name:"Matplotlib", level:75 }, { name:"EDA", level:92 }] },
  { cat: "Databases",     icon: "🗄️", color: "#a855f7",
    items: [{ name:"MySQL", level:92 }] },
  { cat: "Tools",         icon: "🛠️", color: "#f59e0b",
    items: [{ name:"Power BI", level:88 }, { name:"Git/GitHub", level:85 }, { name:"Postman", level:85 }, { name:"VS Code", level:92 }] },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §5  CERTIFICATIONS  
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const CERTS = [
  { name: "Java Full Stack Development",    issuer: "Edu Bridge × Capgemini", icon: "☕", color: "#f97316" },
  { name: "AWS Academy Cloud Foundations",  issuer: "Amazon Web Services",    icon: "☁️", color: "#f59e0b" },
  { name: "TCS ION Career Edge",            issuer: "TCS",                    icon: "🎯", color: "#06b6d4" },
  { name: "Data Analysis Essentials",       issuer: "Cisco",                  icon: "📊", color: "#10b981" },
  { name: "SQL for Data Analysis",          issuer: "Udacity",                icon: "🔢", color: "#a855f7" },
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §6  THEME TOKENS 
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const THEME = {
  dark:  { bg:"#080810", card:"#10101c", border:"#1c1c30", text:"#e8e8f8", muted:"#6060a0", accent:"#6d5aff", accent2:"#ff5c9e", sub:"#0c0c18" },
  light: { bg:"#f8f7ff", card:"#ffffff", border:"#e2e2f5", text:"#18182e", muted:"#7070a0", accent:"#4a38d4", accent2:"#d41865", sub:"#eeeefc" },
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §7  GLOBAL CSS 
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const buildCSS = (t) => `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html  { scroll-behavior: smooth; }
  body  { overflow-x: hidden; }
  ::-webkit-scrollbar       { width: 3px; }
  ::-webkit-scrollbar-thumb { background: ${t.accent}; border-radius: 99px; }

  @keyframes fadeUp { from { opacity:0; transform:translateY(18px) } to { opacity:1; transform:translateY(0) } }
  @keyframes blink  { 0%,100%{opacity:1} 50%{opacity:0} }
  @keyframes float  { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-14px) scale(1.04)} }
  @keyframes spin   { to { transform: rotate(360deg) } }

  .fadein { animation: fadeUp 0.5s ease both; }
  .blob   { animation: float 6s ease-in-out infinite; }

  .card { background:${t.card}; border:1px solid ${t.border}; border-radius:18px; transition:transform 0.22s ease, box-shadow 0.22s ease; }
  .card:hover { transform:translateY(-5px); box-shadow:0 14px 44px ${t.accent}1c; }

  .tag { display:inline-block; padding:3px 10px; border-radius:99px; font-size:10px; font-weight:600; font-family:'JetBrains Mono',monospace; border:1px solid ${t.border}; color:${t.muted}; }

  .btn-primary { background:linear-gradient(135deg,${t.accent},${t.accent2}); color:#fff; border:none; border-radius:10px; padding:10px 22px; font-size:13px; font-weight:700; cursor:pointer; font-family:inherit; transition:transform 0.18s, box-shadow 0.18s; letter-spacing:.02em; }
  .btn-primary:hover { transform:translateY(-2px); box-shadow:0 8px 28px ${t.accent}55; }

  .btn-outline { background:transparent; color:${t.accent}; border:1.5px solid ${t.accent}; border-radius:10px; padding:9px 20px; font-size:13px; font-weight:600; cursor:pointer; font-family:inherit; transition:all 0.18s; }
  .btn-outline:hover { background:${t.accent}18; transform:translateY(-2px); }

  .nav-link { font-size:13px; font-weight:600; cursor:pointer; padding:6px 11px; border-radius:8px; transition:all 0.18s; text-transform:capitalize; color:${t.muted}; background:none; border:none; font-family:inherit; }
  .nav-link:hover, .nav-link.active { color:${t.accent}; background:${t.accent}14; }

  .pgbtn { width:34px; height:34px; border-radius:8px; display:flex; align-items:center; justify-content:center; cursor:pointer; font-weight:700; font-size:13px; border:1.5px solid ${t.border}; background:${t.card}; color:${t.text}; transition:all 0.18s; font-family:inherit; }
  .pgbtn.on { background:${t.accent}; border-color:${t.accent}; color:#fff; }
  .pgbtn:hover:not(.on) { border-color:${t.accent}; color:${t.accent}; }

  /* Section label */
  .sl { font-size:11px; font-weight:700; color:${t.accent}; font-family:'JetBrains Mono',monospace; letter-spacing:.12em; margin-bottom:12px; display:block; }
  /* Section heading */
  .sh { font-size:clamp(24px,5vw,38px); font-weight:800; letter-spacing:-0.03em; line-height:1.1; }
  /* Animated live dot */
  .live-dot { width:7px; height:7px; border-radius:50%; background:#10b981; display:inline-block; animation:blink 2s ease infinite; }

  /* Gradient text — uses a CSS class so theme key forces repaint cleanly */
  .grad { display:inline-block; background:linear-gradient(135deg,${t.accent},${t.accent2}); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; color:transparent; }

  @media (max-width:700px) {
    .desktop-nav { display:none !important; }
    .two-col     { grid-template-columns:1fr !important; }
    .hamb        { display:flex !important; }
  }
  @media (min-width:701px) { .hamb { display:none !important; } }
`;

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §8  UTILITY COMPONENTS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

/** Gradient text wrapper — key prop forces CSS repaint on theme toggle */
function GradText({ children, themeKey }) {
  return <span key={themeKey} className="grad">{children}</span>;
}

/** "Kakarla" — each letter bounces & gets a unique colour on hover */
function KakarlaText({ accent }) {
  const [hovered, setHovered] = useState(null);
  const PALETTE = ["#7c6aff","#9b59ff","#b44dff","#cc44ff","#e040ff","#f03dcc","#ff3da0"];
  return (
    <span style={{ display:"inline-flex", gap:"0.01em", cursor:"default" }}>
      {ME.firstName.split("").map((ch, i) => {
        const hot  = hovered === i;
        const near = hovered !== null && Math.abs(hovered - i) === 1;
        return (
          <span
            key={i}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{
              display:    "inline-block",
              color:      hot ? PALETTE[i] : near ? PALETTE[i] + "bb" : "currentColor",
              transform:  hot  ? "translateY(-6px) scale(1.18)"
                        : near ? "translateY(-2px) scale(1.06)"
                        : "translateY(0) scale(1)",
              transition: "transform 0.18s cubic-bezier(0.34,1.56,0.64,1), color 0.18s ease",
              textShadow: hot ? `0 4px 20px ${PALETTE[i]}88` : "none",
            }}
          >{ch}</span>
        );
      })}
    </span>
  );
}

/** Typewriter — cycles through role strings */
function Typewriter({ words, color }) {
  const [idx,  setIdx]  = useState(0);
  const [text, setText] = useState("");
  const [del,  setDel]  = useState(false);
  useEffect(() => {
    const word  = words[idx];
    const delay = del ? 45 : 85;
    const timer = setTimeout(() => {
      if (!del) {
        setText(word.slice(0, text.length + 1));
        if (text.length + 1 === word.length) setTimeout(() => setDel(true), 1500);
      } else {
        setText(word.slice(0, text.length - 1));
        if (text.length - 1 === 0) { setDel(false); setIdx((i) => (i + 1) % words.length); }
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [text, del, idx, words]);
  return (
    <span style={{ color }}>
      {text}
      <span style={{ borderRight:`2px solid ${color}`, marginLeft:1, animation:"blink 1s step-end infinite" }}>&nbsp;</span>
    </span>
  );
}

/** Animated skill bar — fills on scroll into view */
function SkillBar({ name, level, color, animate }) {
  return (
    <div style={{ marginBottom:12 }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
        <span style={{ fontSize:13, fontWeight:600 }}>{name}</span>
        <span style={{ fontSize:11, fontWeight:700, color, fontFamily:"'JetBrains Mono',monospace" }}>{level}%</span>
      </div>
      <div style={{ height:5, borderRadius:99, background:"rgba(128,128,128,0.12)", overflow:"hidden" }}>
        <div style={{ height:"100%", borderRadius:99, background:`linear-gradient(90deg,${color}bb,${color})`, width: animate ? `${level}%` : "0%", transition:"width 1.3s cubic-bezier(0.4,0,0.2,1)", transitionDelay:"0.1s" }} />
      </div>
    </div>
  );
}

/** Reusable modal overlay */
function Modal({ onClose, t, children }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);
  return (
    <div
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      style={{ position:"fixed", inset:0, background:"#00000092", backdropFilter:"blur(8px)", zIndex:500, display:"flex", alignItems:"flex-start", justifyContent:"center", padding:"16px", overflowY:"auto" }}
    >
      <div style={{ background:t.card, border:`1px solid ${t.border}`, borderRadius:22, maxWidth:760, width:"100%", margin:"auto", position:"relative", animation:"fadeUp 0.3s ease" }}>
        <button onClick={onClose} style={{ position:"absolute", top:16, right:16, width:32, height:32, borderRadius:8, border:`1px solid ${t.border}`, background:t.bg, cursor:"pointer", fontSize:14, color:t.text, zIndex:1 }}>✕</button>
        {children}
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §9  TASK APP (live demo)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const PRI_COLOR = { High:"#ef4444", Medium:"#f59e0b", Low:"#10b981" };
const TASK_CATS = ["Dev","Data","Learning","Job Hunt"];

function TaskApp({ t }) {
  const [tasks, setTasks] = useState([
    { id:1, title:"Build portfolio website",    cat:"Dev",      priority:"High",   done:true,  due:"2025-06-30" },
    { id:2, title:"Review Spring Boot concepts", cat:"Learning", priority:"Medium", done:false, due:"2025-07-10" },
    { id:3, title:"Analyze retail dataset",      cat:"Data",     priority:"High",   done:false, due:"2025-07-05" },
    { id:4, title:"Apply to 3 companies today",  cat:"Job Hunt", priority:"High",   done:false, due:"2025-07-01" },
    { id:5, title:"Update Power BI dashboard",   cat:"Data",     priority:"Low",    done:true,  due:"2025-06-28" },
  ]);
  const [input,     setInput]     = useState("");
  const [cat,       setCat]       = useState("Dev");
  const [priority,  setPriority]  = useState("Medium");
  const [due,       setDue]       = useState("");
  const [filter,    setFilter]    = useState("all");
  const [priFilter, setPriFilter] = useState("all");

  const add    = ()  => { if (!input.trim()) return; setTasks(p => [...p, { id:Date.now(), title:input, cat, priority, done:false, due }]); setInput(""); setDue(""); };
  const toggle = id  => setTasks(p => p.map(x => x.id===id ? { ...x, done:!x.done } : x));
  const remove = id  => setTasks(p => p.filter(x => x.id !== id));

  const visible = tasks.filter(x => {
    const byStatus = filter==="all" || (filter==="done" && x.done) || (filter==="active" && !x.done);
    const byPri    = priFilter==="all" || x.priority===priFilter;
    return byStatus && byPri;
  });
  const stats = { total:tasks.length, done:tasks.filter(x=>x.done).length, urgent:tasks.filter(x=>x.priority==="High"&&!x.done).length };

  return (
    <div>
      {/* Stats row */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:18 }}>
        {[["Total",stats.total,"📝",t.accent],["Done",stats.done,"✅","#10b981"],["Urgent",stats.urgent,"🔥","#ef4444"]].map(([l,v,ic,c])=>(
          <div key={l} style={{ background:t.bg, border:`1px solid ${t.border}`, borderRadius:10, padding:"12px 8px", textAlign:"center" }}>
            <div style={{ fontSize:18, marginBottom:4 }}>{ic}</div>
            <div style={{ fontSize:20, fontWeight:800, color:c, lineHeight:1 }}>{v}</div>
            <div style={{ fontSize:10, color:t.muted, fontWeight:700, marginTop:3 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Input row */}
      <div style={{ background:t.bg, border:`1px solid ${t.border}`, borderRadius:12, padding:14, marginBottom:14 }}>
        <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&add()} placeholder="Add a task and press Enter…" style={{ width:"100%", background:"transparent", border:"none", outline:"none", fontSize:13, color:t.text, marginBottom:10 }} />
        <div style={{ display:"flex", gap:7, flexWrap:"wrap", alignItems:"center" }}>
          {TASK_CATS.map(c=>(
            <button key={c} onClick={()=>setCat(c)} style={{ padding:"3px 11px", borderRadius:99, fontSize:11, fontWeight:700, border:`1.5px solid ${cat===c?t.accent:t.border}`, background:cat===c?`${t.accent}20`:"transparent", color:cat===c?t.accent:t.muted, cursor:"pointer", fontFamily:"inherit" }}>{c}</button>
          ))}
          <select value={priority} onChange={e=>setPriority(e.target.value)} style={{ marginLeft:"auto", background:t.card, border:`1px solid ${t.border}`, borderRadius:7, padding:"3px 8px", color:t.text, fontSize:11, fontFamily:"inherit", width:"auto" }}>
            {["High","Medium","Low"].map(p=><option key={p}>{p}</option>)}
          </select>
          <input type="date" value={due} onChange={e=>setDue(e.target.value)} style={{ background:t.card, border:`1px solid ${t.border}`, borderRadius:7, padding:"3px 8px", color:t.text, fontSize:11, fontFamily:"inherit", width:"auto" }} />
          <button onClick={add} style={{ padding:"4px 16px", background:t.accent, border:"none", borderRadius:7, color:"#fff", fontWeight:700, fontSize:12, cursor:"pointer", fontFamily:"inherit" }}>+ Add</button>
        </div>
      </div>

      {/* Filter bar */}
      <div style={{ display:"flex", gap:7, marginBottom:12, flexWrap:"wrap" }}>
        {["all","active","done"].map(f=>(
          <button key={f} onClick={()=>setFilter(f)} style={{ padding:"4px 12px", borderRadius:99, fontSize:11, fontWeight:600, border:`1.5px solid ${filter===f?t.accent:t.border}`, background:filter===f?`${t.accent}20`:"transparent", color:filter===f?t.accent:t.muted, cursor:"pointer", textTransform:"capitalize", fontFamily:"inherit" }}>{f}</button>
        ))}
        <div style={{ marginLeft:"auto", display:"flex", gap:5 }}>
          {["all","High","Medium","Low"].map(p=>(
            <button key={p} onClick={()=>setPriFilter(p)} style={{ padding:"4px 10px", borderRadius:99, fontSize:10, fontWeight:700, border:`1.5px solid ${priFilter===p?(PRI_COLOR[p]||t.accent):t.border}`, background:priFilter===p?`${PRI_COLOR[p]||t.accent}18`:"transparent", color:priFilter===p?(PRI_COLOR[p]||t.accent):t.muted, cursor:"pointer", fontFamily:"inherit" }}>{p}</button>
          ))}
        </div>
      </div>

      {/* Task list */}
      <div style={{ display:"grid", gap:7, maxHeight:320, overflowY:"auto" }}>
        {visible.length===0 && <div style={{ textAlign:"center", color:t.muted, padding:20, fontSize:13 }}>No tasks match this filter</div>}
        {visible.map(task=>(
          <div key={task.id} style={{ display:"flex", gap:10, alignItems:"center", padding:"10px 14px", background:t.bg, border:`1px solid ${t.border}`, borderRadius:10, opacity:task.done?0.6:1, transition:"opacity 0.18s" }}>
            <button onClick={()=>toggle(task.id)} style={{ width:20, height:20, borderRadius:5, border:`2px solid ${task.done?"#10b981":t.border}`, background:task.done?"#10b981":"transparent", cursor:"pointer", flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.18s" }}>
              {task.done&&<span style={{ color:"#fff", fontSize:10 }}>✓</span>}
            </button>
            <div style={{ flex:1, minWidth:0 }}>
              <p style={{ fontSize:13, fontWeight:600, textDecoration:task.done?"line-through":"none", color:task.done?t.muted:t.text, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{task.title}</p>
              <div style={{ display:"flex", gap:7, marginTop:3, flexWrap:"wrap" }}>
                <span style={{ fontSize:10, fontWeight:700, padding:"1px 7px", borderRadius:99, background:`${t.accent}18`, color:t.accent }}>{task.cat}</span>
                <span style={{ fontSize:10, fontWeight:700, color:PRI_COLOR[task.priority] }}>● {task.priority}</span>
                {task.due&&<span style={{ fontSize:10, color:t.muted }}>📅 {task.due}</span>}
              </div>
            </div>
            <button onClick={()=>remove(task.id)} style={{ background:"none", border:"none", cursor:"pointer", color:t.muted, fontSize:18, padding:2 }} onMouseEnter={e=>e.target.style.color="#ef4444"} onMouseLeave={e=>e.target.style.color=t.muted}>×</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §10  CONTACT SUB-COMPONENTS
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

/** Right column — contact rows that navigate on click + resume download */
function ContactCards({ t }) {
  const [feedback, setFeedback] = useState(null);

  // All values pulled from §1 ME object — no duplication
  const rows = [
    { key:"email", icon:"📧", label:"Email",    value:ME.email,    color:"#7c6aff", href:`mailto:${ME.email}`,                    hint:"Open mail" },
    { key:"phone", icon:"📱", label:"Phone",    value:ME.phone,    color:"#06b6d4", href:`tel:${ME.phone.replace(/\s/g,"")}`,     hint:"Call"      },
    { key:"loc",   icon:"📍", label:"Location", value:ME.location, color:"#f97316", href:null,                                    hint:null        },
    { key:"li",    icon:"💼", label:"LinkedIn", value:"Connect on LinkedIn", color:"#0a66c2", href:ME.linkedin, hint:"Open ↗"    },
    { key:"gh",    icon:"🐙", label:"GitHub",   value:"View repositories",  color:"#a855f7", href:ME.github,   hint:"Open ↗"    },
  ];

  const handleRow = row => {
    if (!row.href) return;
    setFeedback(row.key);
    setTimeout(() => setFeedback(null), 2000);
    if (row.href.startsWith("mailto:") || row.href.startsWith("tel:")) {
      window.location.href = row.href;
    } else {
      window.open(row.href, "_blank");
    }
  };

  const handleResume = () => {
    const a = document.createElement("a");
    a.href = ME.resumePdf;
    a.download = `${ME.fullName.replace(/\s+/g,"_")}_Resume.pdf`;
    a.click();
    setFeedback("resume");
    setTimeout(() => setFeedback(null), 2500);
  };

  return (
    <div style={{ display:"grid", gap:9 }}>
      {rows.map(row => {
        const clickable = !!row.href;
        const active    = feedback === row.key;
        return (
          <div
            key={row.key}
            onClick={() => handleRow(row)}
            style={{ display:"flex", gap:13, alignItems:"center", padding:"12px 15px", background:t.card, border:`1.5px solid ${active?row.color+"99":t.border}`, borderRadius:13, cursor:clickable?"pointer":"default", transition:"all 0.18s", userSelect:"none" }}
            onMouseEnter={e => { if (clickable) { e.currentTarget.style.borderColor=row.color+"70"; e.currentTarget.style.transform="translateX(4px)"; }}}
            onMouseLeave={e => { e.currentTarget.style.borderColor=active?row.color+"99":t.border; e.currentTarget.style.transform="translateX(0)"; }}
          >
            <div style={{ width:36, height:36, borderRadius:10, background:`${row.color}18`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, flexShrink:0 }}>{row.icon}</div>
            <div style={{ flex:1, minWidth:0 }}>
              <p style={{ fontSize:10, fontWeight:700, color:t.muted, letterSpacing:".07em", textTransform:"uppercase", marginBottom:2 }}>{row.label}</p>
              <p style={{ fontSize:12, fontWeight:600, color:t.text, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{row.value}</p>
            </div>
            {clickable && (
              <span style={{ fontSize:10, fontWeight:700, padding:"3px 9px", borderRadius:99, background:`${row.color}14`, border:`1px solid ${row.color}44`, color:row.color, fontFamily:"'JetBrains Mono',monospace", flexShrink:0 }}>
                {row.hint}
              </span>
            )}
          </div>
        );
      })}

      {/* Resume download */}
      <button
        onClick={handleResume}
        style={{ marginTop:4, width:"100%", padding:"13px", background:feedback==="resume"?"linear-gradient(135deg,#10b981,#059669)":`linear-gradient(135deg,${t.accent},${t.accent2})`, border:"none", borderRadius:13, color:"#fff", fontWeight:700, fontSize:14, cursor:"pointer", fontFamily:"inherit", display:"flex", alignItems:"center", justifyContent:"center", gap:9, transition:"all 0.22s", boxShadow:`0 4px 18px ${t.accent}44` }}
        onMouseEnter={e => e.currentTarget.style.transform="translateY(-2px)"}
        onMouseLeave={e => e.currentTarget.style.transform="translateY(0)"}
      >
        {feedback==="resume" ? <>✓ Opening download…</> : <><span style={{ fontSize:16 }}>📄</span> Download Resume</>}
      </button>
    </div>
  );
}

/** Left column — intent pills with contextual reply */
function ContactIntent({ t }) {
  const [selected, setSelected] = useState(null);
  const intents = [
    { label:"🔀 Full-stack role",   msg:"Comfortable across the stack — Python, Java, React, Angular. Happy to discuss!" },
    { label:"⚙️ Backend role",      msg:"Love it! I have hands-on Flask + Spring Boot experience and can contribute from day one." },
    { label:"📊 Data analyst role", msg:"Great fit! I work with Pandas, Power BI, and SQL on real datasets daily. Let's talk." },
    { label:"🤝 Collaborate",       msg:"Always open to interesting projects and open-source collaboration. Drop me a message!" },
    { label:"👋 Just connecting",   msg:"Happy to expand my network! Reach out via LinkedIn or email anytime." },
  ];

  return (
    <div>
      <p style={{ fontSize:10, fontWeight:700, color:t.muted, letterSpacing:".09em", textTransform:"uppercase", marginBottom:10 }}>What brings you here?</p>
      <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:selected?14:0 }}>
        {intents.map(it=>(
          <button
            key={it.label}
            onClick={()=>setSelected(selected?.label===it.label?null:it)}
            style={{ padding:"7px 14px", borderRadius:99, fontSize:12, fontWeight:600, border:`1.5px solid ${selected?.label===it.label?t.accent:t.border}`, background:selected?.label===it.label?`${t.accent}18`:t.card, color:selected?.label===it.label?t.accent:t.muted, cursor:"pointer", fontFamily:"inherit", transition:"all 0.18s" }}
          >{it.label}</button>
        ))}
      </div>
      {selected && (
        <div style={{ padding:"14px 16px", borderRadius:12, background:`${t.accent}0c`, border:`1px solid ${t.accent}30`, animation:"fadeUp 0.22s ease" }}>
          <p style={{ fontSize:13, color:t.text, lineHeight:1.75 }}>{selected.msg}</p>
          <a href={`mailto:${ME.email}`} style={{ display:"inline-flex", alignItems:"center", gap:5, marginTop:10, fontSize:12, fontWeight:700, color:t.accent, textDecoration:"none" }}>
            📧 {ME.email} →
          </a>
        </div>
      )}
    </div>
  );
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// §11  MAIN PORTFOLIO COMPONENT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export default function Portfolio() {
  const [dark,          setDark]          = useState(true);
  const [roleFilter,    setRoleFilter]    = useState("all");
  const [page,          setPage]          = useState(1);
  const [caseStudy,     setCaseStudy]     = useState(null);
  const [taskModal,     setTaskModal]     = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen,      setMenuOpen]      = useState(false);
  const [skillsVisible, setSkillsVisible] = useState(false);
  const [activeSkill,   setActiveSkill]   = useState(0);
  const skillsRef = useRef(null);
  const PER_PAGE  = 3;

  const t        = dark ? THEME.dark : THEME.light;
  const themeKey = dark ? "d" : "l"; // forces gradient repaint on theme toggle

  // Track active nav section via IntersectionObserver
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); }),
      { threshold: 0.3 }
    );
    document.querySelectorAll("section[id]").forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  // Trigger skill bar fill animation when section scrolls into view
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setSkillsVisible(true); },
      { threshold: 0.15 }
    );
    if (skillsRef.current) obs.observe(skillsRef.current);
    return () => obs.disconnect();
  }, []);

  // Project filter + pagination
  const filtered   = PROJECTS.filter(p => roleFilter==="all" || p.role===roleFilter || p.role==="both");
  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paged      = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const scrollTo  = id => { document.getElementById(id)?.scrollIntoView({ behavior:"smooth" }); setMenuOpen(false); };
  const NAV_LINKS = ["home","about","projects","skills","education","contact"];

  // ── SHARED INLINE STYLE HELPERS ──────────────────────────────────────────────
  const S = {
    section:  (bg) => ({ padding:"88px 20px", background: bg ?? t.bg }),
    inner:    { maxWidth:1000, margin:"0 auto" },
    twoCol:   { display:"grid", gridTemplateColumns:"1fr 1fr", gap:44, alignItems:"start" },
    flexRow:  (gap=12) => ({ display:"flex", gap, flexWrap:"wrap" }),
    card:     (extra={}) => ({ ...extra }),
  };

  // ─────────────────────────────────────────────────────────────────────────────
  return (
    <div style={{ background:t.bg, color:t.text, fontFamily:"'Plus Jakarta Sans',sans-serif", minHeight:"100vh", overflowX:"hidden" }}>
      <style>{buildCSS(t)}</style>

      {/* ─── NAVBAR ─────────────────────────────────────────────────────────── */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:200, background:`${t.bg}f0`, backdropFilter:"blur(20px)", borderBottom:`1px solid ${t.border}`, height:56, padding:"0 20px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <button onClick={()=>scrollTo("home")} style={{ fontWeight:800, fontSize:18, letterSpacing:"-0.05em", cursor:"pointer", display:"flex", alignItems:"center", gap:7, background:"none", border:"none", color:t.text, fontFamily:"inherit" }}>
          <span style={{ width:27, height:27, borderRadius:7, background:`linear-gradient(135deg,${t.accent},${t.accent2})`, display:"inline-flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:13, fontWeight:900 }}>P</span>
          Prem<span style={{ color:t.accent2 }}>.</span>
        </button>

        <div className="desktop-nav" style={{ display:"flex", gap:2 }}>
          {NAV_LINKS.map(l=>(
            <button key={l} className={`nav-link${activeSection===l?" active":""}`} onClick={()=>scrollTo(l)}>{l}</button>
          ))}
        </div>

        <div style={{ display:"flex", gap:8, alignItems:"center" }}>
          <button onClick={()=>setDark(!dark)} style={{ width:35, height:35, borderRadius:9, border:`1px solid ${t.border}`, background:t.card, cursor:"pointer", fontSize:15, display:"flex", alignItems:"center", justifyContent:"center" }}>
            {dark ? "☀️" : "🌙"}
          </button>
          <button className="hamb" onClick={()=>setMenuOpen(o=>!o)} style={{ display:"none", width:35, height:35, borderRadius:9, border:`1px solid ${t.border}`, background:t.card, cursor:"pointer", alignItems:"center", justifyContent:"center", fontSize:17 }}>☰</button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div style={{ position:"fixed", top:56, left:0, right:0, zIndex:199, background:`${t.bg}f8`, backdropFilter:"blur(20px)", borderBottom:`1px solid ${t.border}`, padding:"12px 16px", display:"flex", flexDirection:"column", gap:2 }}>
          {NAV_LINKS.map(l=>(
            <button key={l} className="nav-link" style={{ textAlign:"left", width:"100%", padding:"10px 12px" }} onClick={()=>scrollTo(l)}>{l}</button>
          ))}
        </div>
      )}

      {/* ─── HERO ───────────────────────────────────────────────────────────── */}
      <section id="home" style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", padding:"80px 20px 60px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, background:`radial-gradient(ellipse 60% 50% at 65% 45%,${t.accent}1a,transparent 70%)`, pointerEvents:"none" }} />
        <div className="blob" style={{ position:"absolute", top:"12%", right:"4%", width:240, height:240, borderRadius:"55% 45% 60% 40%/45% 60% 40% 55%", background:`linear-gradient(135deg,${t.accent}16,${t.accent2}10)`, filter:"blur(36px)", pointerEvents:"none" }} />
        <div className="blob" style={{ position:"absolute", bottom:"18%", left:"2%", width:160, height:160, borderRadius:"50%", background:`${t.accent2}0c`, filter:"blur(28px)", pointerEvents:"none", animationDelay:"2s" }} />

        <div style={{ maxWidth:800, width:"100%", textAlign:"center" }} className="fadein">
          {/* Status badge */}
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"6px 16px", borderRadius:99, border:"1px solid #10b98140", background:"#10b98112", marginBottom:26 }}>
            <span className="live-dot" />
            <span style={{ fontSize:11, fontWeight:700, color:"#10b981", fontFamily:"'JetBrains Mono',monospace" }}>Open to full-time opportunities · {ME.eduCity === "Chennai" ? "Hyderabad" : ME.location.split("·")[0].trim()}</span>
          </div>

          {/* Name */}
          <h1 style={{ fontSize:"clamp(36px,8vw,74px)", fontWeight:800, letterSpacing:"-0.04em", lineHeight:1.05, marginBottom:16 }}>
            <KakarlaText accent={t.accent} />{" "}
            <GradText themeKey={themeKey}>{ME.lastName}</GradText>
          </h1>

          {/* Typewriter role */}
          <div style={{ fontSize:"clamp(16px,3.5vw,26px)", fontWeight:700, marginBottom:18, letterSpacing:"-0.02em", minHeight:"1.5em" }}>
            <Typewriter words={ME.roles} color={t.accent} />
          </div>

          <p style={{ fontSize:"clamp(13px,2.2vw,16px)", color:t.muted, maxWidth:540, margin:"0 auto 32px", lineHeight:1.8 }}>
            {ME.tagline}
          </p>

          <div style={{ display:"flex", gap:11, justifyContent:"center", flexWrap:"wrap", marginBottom:36 }}>
            <button className="btn-primary" onClick={()=>scrollTo("projects")}>Explore Projects</button>
            <button className="btn-outline"  onClick={()=>scrollTo("contact")}>Get in Touch</button>
          </div>

          {/* Tech pills */}
          <div style={{ display:"flex", gap:9, justifyContent:"center", flexWrap:"wrap" }}>
            {[["🐍 Python","#7c6aff"],["⚙️ Flask","#06b6d4"],["📊 Power BI","#10b981"],["☕ Spring Boot","#f97316"],["⚛️ React","#06b6d4"],["🗄️ MySQL","#f59e0b"]].map(([s,c])=>(
              <span key={s} style={{ padding:"4px 13px", borderRadius:99, fontSize:11, fontWeight:600, border:`1px solid ${c}44`, background:`${c}12`, color:c }}>{s}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT ──────────────────────────────────────────────────────────── */}
      <section id="about" style={S.section(t.sub)}>
        <div style={S.inner}>
          <span className="sl"> ABOUT ME</span>
          <div style={S.twoCol} className="two-col">
            {/* Copy */}
            <div>
              <h2 className="sh" style={{ marginBottom:18 }}>Versatile developer.<br />Analytical thinker.</h2>
              <p style={{ color:t.muted, lineHeight:1.85, fontSize:14, marginBottom:14 }}>{ME.aboutP1}</p>
              <p style={{ color:t.muted, lineHeight:1.85, fontSize:14, marginBottom:22 }}>{ME.aboutP2}</p>
              <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
                <a href={`mailto:${ME.email}`}   style={{ textDecoration:"none" }}><button className="btn-primary">📧 Email Me</button></a>
                <a href={`tel:${ME.phone.replace(/\s/g,"")}`} style={{ textDecoration:"none" }}><button className="btn-outline">📱 Call</button></a>
              </div>
            </div>

            {/* Stat cards + role fit */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              {[
                { label:"CGPA",     value:ME.cgpa,   icon:"🎓", c:t.accent  },
                { label:"Projects", value:"7",        icon:"🚀", c:"#06b6d4" },
                { label:"Certs",    value:"5",        icon:"📜", c:"#10b981" },
                { label:"Status",   value:"Open",     icon:"💼", c:"#f97316" },
              ].map(s=>(
                <div key={s.label} className="card" style={{ padding:20, textAlign:"center" }}>
                  <div style={{ fontSize:24, marginBottom:7 }}>{s.icon}</div>
                  <div style={{ fontSize:24, fontWeight:800, letterSpacing:"-0.04em", color:s.c }}>{s.value}</div>
                  <div style={{ fontSize:10, color:t.muted, fontWeight:700, marginTop:3, textTransform:"uppercase", letterSpacing:".07em" }}>{s.label}</div>
                </div>
              ))}

              {/* I'm a great fit for */}
              <div className="card" style={{ padding:18, gridColumn:"span 2" }}>
                <p style={{ fontSize:10, fontWeight:700, color:t.muted, letterSpacing:".08em", textTransform:"uppercase", marginBottom:12 }}>I'm a great fit for</p>
                {[
                  { i:"🔀", l:"Full-stack roles",    d:"React · Angular · Python · Java" },
                  { i:"⚙️", l:"Backend roles",      d:"Flask · Spring Boot · REST APIs" },
                  { i:"📊", l:"Data analyst roles",  d:"Pandas · Power BI · SQL · EDA"  },
                ].map(r=>(
                  <div key={r.l} style={{ display:"flex", gap:11, alignItems:"center", padding:"9px 12px", borderRadius:9, background:t.bg, border:`1px solid ${t.border}`, marginBottom:8 }}>
                    <span style={{ fontSize:18 }}>{r.i}</span>
                    <div>
                      <p style={{ fontWeight:700, fontSize:12 }}>{r.l}</p>
                      <p style={{ fontSize:10, color:t.muted, fontFamily:"'JetBrains Mono',monospace" }}>{r.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── INTERNSHIP ─────────────────────────────────────────────────────── */}
      <section id="internship" style={S.section()}>
        <div style={S.inner}>
          <span className="sl"> EXPERIENCE</span>
          <h2 className="sh" style={{ marginBottom:32 }}>Where I've Worked</h2>
          <div className="card" style={{ padding:"28px 30px" }}>
            {/* Header */}
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:12, marginBottom:24 }}>
              <div>
                <h3 style={{ fontSize:20, fontWeight:800, marginBottom:3 }}>{INTERNSHIP.role}</h3>
                <p style={{ color:t.accent, fontWeight:700 }}>{INTERNSHIP.company}</p>
                <p style={{ color:t.muted, fontSize:12, marginTop:3 }}>📍 {INTERNSHIP.city}</p>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:7, padding:"7px 15px", borderRadius:99, border:"1px solid #10b98140", background:"#10b98112" }}>
                <span className="live-dot" />
                <span style={{ fontSize:11, fontWeight:700, color:"#10b981", fontFamily:"'JetBrains Mono',monospace" }}>{INTERNSHIP.period}</span>
              </div>
            </div>
            {/* Bullets */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }} className="two-col">
              {INTERNSHIP.bullets.map((b,i)=>(
                <div key={i} style={{ display:"flex", gap:11, alignItems:"flex-start", padding:"12px 14px", borderRadius:11, background:t.sub, border:`1px solid ${t.border}` }}>
                  <span style={{ fontSize:15, flexShrink:0, marginTop:1 }}>{b.icon}</span>
                  <p style={{ color:t.muted, fontSize:12, lineHeight:1.65 }}>{b.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── PROJECTS ───────────────────────────────────────────────────────── */}
      <section id="projects" style={S.section(t.sub)}>
        <div style={S.inner}>
          <span className="sl"> PROJECTS</span>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:12, marginBottom:22 }}>
            <h2 className="sh">Things I've Built</h2>
            <span style={{ color:t.muted, fontSize:11, fontFamily:"'JetBrains Mono',monospace" }}>
              {(page-1)*PER_PAGE+1}–{Math.min(page*PER_PAGE, filtered.length)} of {filtered.length}
            </span>
          </div>

          {/* Role filter tabs */}
          <div style={{ display:"flex", gap:9, marginBottom:26, flexWrap:"wrap" }}>
            {[["all","All Projects",""],["backend","Backend / Full-Stack","⚙️"],["data","Data Analysis","📊"]].map(([v,l,ic])=>(
              <button key={v} onClick={()=>{ setRoleFilter(v); setPage(1); }} style={{ padding:"7px 16px", borderRadius:99, fontSize:12, fontWeight:700, border:`1.5px solid ${roleFilter===v?t.accent:t.border}`, background:roleFilter===v?`${t.accent}1c`:"transparent", color:roleFilter===v?t.accent:t.muted, cursor:"pointer", display:"flex", alignItems:"center", gap:6, fontFamily:"inherit", transition:"all 0.18s" }}>
                {ic&&<span>{ic}</span>}{l}
              </button>
            ))}
          </div>

          {/* Project cards */}
          <div style={{ display:"grid", gap:18, marginBottom:28 }}>
            {paged.map((proj,i)=>(
              <div key={proj.id} className="card fadein" style={{ padding:"26px 28px", borderLeft:`3px solid ${proj.color}`, animationDelay:`${i*0.07}s` }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:12, marginBottom:14 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:13 }}>
                    <div style={{ width:46, height:46, borderRadius:12, background:`${proj.color}1c`, border:`1px solid ${proj.color}40`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>{proj.emoji}</div>
                    <div>
                      <h3 style={{ fontSize:17, fontWeight:800, marginBottom:2 }}>{proj.title}</h3>
                      <p style={{ color:t.muted, fontSize:12 }}>{proj.tagline}</p>
                    </div>
                  </div>
                  <span style={{ fontSize:9, fontWeight:700, padding:"4px 11px", borderRadius:99, background:`${proj.color}16`, color:proj.color, textTransform:"uppercase", letterSpacing:".07em", fontFamily:"'JetBrains Mono',monospace", alignSelf:"flex-start" }}>
                    {proj.role==="data"?"Data":proj.role==="both"?"Full Stack":"Backend"}
                  </span>
                </div>
                <p style={{ color:t.muted, fontSize:13, lineHeight:1.7, marginBottom:16 }}>{proj.summary}</p>
                <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:20 }}>
                  {proj.tags.map(tag=><span key={tag} className="tag">{tag}</span>)}
                </div>
                <div style={{ display:"flex", gap:9, flexWrap:"wrap" }}>
                  {proj.isTaskApp
                    ? <button className="btn-primary" onClick={()=>setTaskModal(true)}>🚀 Launch App</button>
                    : <a
                       href={proj.github}
                       target="_blank"
                       rel="noopener noreferrer"
                      className="btn-primary"
                      style={{ textDecoration: "none" }}
                        >
                      🔗 GitHub
                    </a>
                  }
                  <button className="btn-outline" onClick={()=>setCaseStudy(proj)}>📋 Details</button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{ display:"flex", gap:7, justifyContent:"center" }}>
              <button className="pgbtn" onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1} style={{ opacity:page===1?.4:1 }}>←</button>
              {Array.from({length:totalPages},(_,i)=>(
                <button key={i} className={`pgbtn${page===i+1?" on":""}`} onClick={()=>setPage(i+1)}>{i+1}</button>
              ))}
              <button className="pgbtn" onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages} style={{ opacity:page===totalPages?.4:1 }}>→</button>
            </div>
          )}
        </div>
      </section>

      {/* ─── SKILLS ─────────────────────────────────────────────────────────── */}
      <section id="skills" ref={skillsRef} style={S.section()}>
        <div style={S.inner}>
          <span className="sl"> SKILLS</span>
          <h2 className="sh" style={{ marginBottom:28 }}>Tech Stack</h2>

          {/* Category tabs */}
          <div style={{ display:"flex", gap:8, marginBottom:22, flexWrap:"wrap" }}>
            {SKILLS.map((s,i)=>(
              <button key={s.cat} onClick={()=>setActiveSkill(i)} style={{ padding:"6px 14px", borderRadius:99, fontSize:11, fontWeight:700, border:`1.5px solid ${activeSkill===i?s.color:t.border}`, background:activeSkill===i?`${s.color}1c`:"transparent", color:activeSkill===i?s.color:t.muted, cursor:"pointer", fontFamily:"inherit", display:"flex", alignItems:"center", gap:5, transition:"all 0.18s" }}>
                {s.icon} {s.cat}
              </button>
            ))}
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }} className="two-col">
            {/* Skill bars */}
            <div className="card" style={{ padding:26 }}>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20 }}>
                <span style={{ fontSize:22 }}>{SKILLS[activeSkill].icon}</span>
                <div>
                  <h4 style={{ fontWeight:800, fontSize:15 }}>{SKILLS[activeSkill].cat}</h4>
                  <p style={{ fontSize:11, color:t.muted }}>{SKILLS[activeSkill].items.length} skills</p>
                </div>
              </div>
              {SKILLS[activeSkill].items.map(s=>(
                <SkillBar key={s.name} name={s.name} level={s.level} color={SKILLS[activeSkill].color} animate={skillsVisible} />
              ))}
            </div>

            {/* All tech bubble cloud */}
            <div className="card" style={{ padding:26 }}>
              <h4 style={{ fontSize:10, fontWeight:700, color:t.muted, letterSpacing:".09em", textTransform:"uppercase", marginBottom:18 }}>All Technologies</h4>
              <div style={{ display:"flex", flexWrap:"wrap", gap:9 }}>
                {SKILLS.map(cat=>cat.items.map(s=>(
                  <span
                    key={s.name+cat.cat}
                    style={{ padding:"5px 13px", borderRadius:99, fontSize:11, fontWeight:600, background:`${cat.color}14`, border:`1px solid ${cat.color}38`, color:cat.color, cursor:"default", transition:"transform 0.18s" }}
                    onMouseEnter={e=>e.target.style.transform="scale(1.08)"}
                    onMouseLeave={e=>e.target.style.transform="scale(1)"}
                  >{s.name}</span>
                )))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── EDUCATION + CERTS ──────────────────────────────────────────────── */}
      <section id="education" style={S.section(t.sub)}>
        <div style={{ ...S.inner, display:"grid", gridTemplateColumns:"1fr 1fr", gap:44, alignItems:"start" }} className="two-col">

          {/* Education */}
          <div>
            <span className="sl"> EDUCATION</span>
            <h2 className="sh" style={{ marginBottom:28 }}>Academic Background</h2>
            <div className="card" style={{ padding:28 }}>
              <div style={{ fontSize:34, marginBottom:14 }}>🎓</div>
              <h3 style={{ fontSize:16, fontWeight:800, marginBottom:7 }}>{ME.degree}</h3>
              <p style={{ color:t.accent, fontWeight:700, marginBottom:5 }}>{ME.university}</p>
              <p style={{ color:t.muted, fontSize:12, marginBottom:18 }}>📍 {ME.eduCity} &nbsp;|&nbsp; {ME.eduPeriod}</p>
              <div style={{ display:"inline-flex", alignItems:"center", gap:9, padding:"9px 18px", borderRadius:99, background:`${t.accent}14`, border:`1px solid ${t.accent}40` }}>
                <span style={{ fontSize:16 }}>⭐</span>
                <span style={{ fontWeight:900, fontSize:20, color:t.accent }}>{ME.cgpa}</span>
                <span style={{ color:t.muted, fontSize:11, fontWeight:600 }}>/ 10 CGPA</span>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <span className="sl" style={{ color:t.accent2 }}> CERTIFICATIONS</span>
            <h2 className="sh" style={{ marginBottom:28 }}>Credentials</h2>
            <div style={{ display:"grid", gap:10 }}>
              {CERTS.map(c=>(
                <div key={c.name} className="card" style={{ padding:16, display:"flex", gap:12, alignItems:"center" }}>
                  <div style={{ width:40, height:40, borderRadius:11, background:`${c.color}1c`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{c.icon}</div>
                  <div>
                    <p style={{ fontWeight:700, fontSize:12 }}>{c.name}</p>
                    <p style={{ color:t.muted, fontSize:11, marginTop:2 }}>{c.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CONTACT ────────────────────────────────────────────────────────── */}
      <section id="contact" style={{ ...S.section(), position:"relative", overflow:"hidden" }}>
        {/* Background blobs */}
        <div style={{ position:"absolute", top:"-10%", right:"-5%", width:320, height:320, borderRadius:"50%", background:`radial-gradient(circle,${t.accent}12,transparent 70%)`, pointerEvents:"none" }} />
        <div style={{ position:"absolute", bottom:"-8%", left:"-4%", width:240, height:240, borderRadius:"50%", background:`radial-gradient(circle,${t.accent2}0c,transparent 70%)`, pointerEvents:"none" }} />

        <div style={S.inner}>
          <span className="sl"> CONTACT</span>
          <div style={S.twoCol} className="two-col">

            {/* Left — headline + intent pills */}
            <div>
              <h2 className="sh" style={{ marginBottom:12 }}>
                Let's build something{" "}
                <GradText themeKey={themeKey}>great.</GradText>
              </h2>
              <p style={{ color:t.muted, lineHeight:1.85, fontSize:13, marginBottom:24 }}>{ME.contactBlurb}</p>
              <div style={{ display:"inline-flex", alignItems:"center", gap:10, padding:"10px 16px", borderRadius:12, border:"1px solid #10b98140", background:"#10b98110", marginBottom:28 }}>
                <span className="live-dot" />
                <div>
                  <p style={{ fontSize:12, fontWeight:700, color:"#10b981" }}>Available for opportunities</p>
                  <p style={{ fontSize:10, color:t.muted, marginTop:1 }}>Hyderabad · Open to remote</p>
                </div>
              </div>
              <ContactIntent t={t} />
            </div>

            {/* Right — contact rows + resume */}
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              <p style={{ fontSize:10, fontWeight:700, color:t.muted, letterSpacing:".09em", textTransform:"uppercase", marginBottom:2 }}>Reach me directly</p>
              <ContactCards t={t} />
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─────────────────────────────────────────────────────────── */}
      <footer style={{ textAlign:"center", padding:"24px 20px", borderTop:`1px solid ${t.border}`, color:t.muted, fontSize:11 }}>
        <p>Designed & built in React · <span style={{ color:t.accent, fontWeight:700 }}>{ME.fullName}</span> · {new Date().getFullYear()}</p>
      </footer>

      {/* ─── CASE STUDY MODAL ───────────────────────────────────────────────── */}
      {caseStudy && (
        <Modal onClose={()=>setCaseStudy(null)} t={t}>
          <div style={{ padding:"clamp(20px,4vw,36px)" }}>
            {/* Title row */}
            <div style={{ display:"flex", alignItems:"center", gap:13, marginBottom:22, paddingRight:40 }}>
              <div style={{ width:48, height:48, borderRadius:13, background:`${caseStudy.color}1c`, border:`1px solid ${caseStudy.color}40`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>{caseStudy.emoji}</div>
              <div>
                <h2 style={{ fontSize:20, fontWeight:800, marginBottom:5 }}>{caseStudy.title}</h2>
                <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>{caseStudy.tags.map(tg=><span key={tg} className="tag">{tg}</span>)}</div>
              </div>
            </div>
            <div style={{ display:"grid", gap:18 }}>
              <p style={{ color:t.muted, lineHeight:1.8, fontSize:13 }}>{caseStudy.summary}</p>

              {/* Problem / Solution */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }} className="two-col">
                {[["🎯 PROBLEM","#f97316",caseStudy.problem],["💡 SOLUTION","#10b981",caseStudy.solution]].map(([lbl,c,txt])=>(
                  <div key={lbl} style={{ padding:16, borderRadius:13, background:t.sub, border:`1px solid ${t.border}` }}>
                    <p style={{ fontSize:10, fontWeight:700, color:c, letterSpacing:".1em", marginBottom:9, fontFamily:"'JetBrains Mono',monospace" }}>{lbl}</p>
                    <p style={{ color:t.muted, fontSize:12, lineHeight:1.7 }}>{txt}</p>
                  </div>
                ))}
              </div>

              {/* Features */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }} className="two-col">
                {caseStudy.features.map((f,i)=>(
                  <div key={i} style={{ display:"flex", gap:9, padding:"9px 12px", borderRadius:9, background:t.sub, border:`1px solid ${caseStudy.color}28` }}>
                    <span style={{ color:caseStudy.color, fontWeight:800, flexShrink:0 }}>→</span>
                    <p style={{ color:t.muted, fontSize:12, lineHeight:1.6 }}>{f}</p>
                  </div>
                ))}
              </div>

              {/* Tech stack */}
              <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
                {Object.entries(caseStudy.tech).map(([cat,items])=>(
                  <div key={cat}>
                    <p style={{ fontSize:9, fontWeight:700, color:t.muted, marginBottom:5, textTransform:"uppercase", letterSpacing:".07em" }}>{cat}</p>
                    <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>{items.map(s=><span key={s} className="tag">{s}</span>)}</div>
                  </div>
                ))}
              </div>

              {/* Outcomes */}
              {caseStudy.outcomes.map((o,i)=>(
                <div key={i} style={{ display:"flex", gap:10, padding:"10px 14px", borderRadius:9, background:t.sub, border:`1px solid ${caseStudy.color}28` }}>
                  <span style={{ color:caseStudy.color, fontWeight:800 }}>✓</span>
                  <p style={{ color:t.muted, fontSize:12 }}>{o}</p>
                </div>
              ))}
            </div>
          </div>
        </Modal>
      )}

      {/* ─── TASK APP MODAL ─────────────────────────────────────────────────── */}
      {taskModal && (
        <Modal onClose={()=>setTaskModal(false)} t={t}>
          <div style={{ padding:"18px 22px", borderBottom:`1px solid ${t.border}`, display:"flex", alignItems:"center", gap:10, paddingRight:50 }}>
            <span style={{ fontSize:20 }}>✅</span>
            <div>
              <h3 style={{ fontSize:16, fontWeight:800 }}>Task Manager App</h3>
              <p style={{ fontSize:11, color:t.muted }}>Built with React · Live interactive demo</p>
            </div>
          </div>
          <div style={{ padding:22 }}><TaskApp t={t} /></div>
        </Modal>
      )}
    </div>
  );
}