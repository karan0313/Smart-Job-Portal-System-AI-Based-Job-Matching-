// ─── JOBS ──────────────────────────────────────────────────────────────────
export const JOBS = [
  {
    id: 1,
    title: "Senior React Developer",
    company: "TechCorp",
    logo: "TC",
    location: "Remote",
    type: "Full-time",
    salary: "$120k–$150k",
    skills: ["React", "TypeScript", "Node.js", "GraphQL"],
    exp: "4+ yrs",
    match: 97,
    posted: "2d ago",
    applicants: 34,
    status: "open",
  },
  {
    id: 2,
    title: "Full Stack Engineer",
    company: "InnovateLabs",
    logo: "IL",
    location: "San Francisco",
    type: "Hybrid",
    salary: "$110k–$140k",
    skills: ["React", "Spring Boot", "MongoDB", "Docker"],
    exp: "3+ yrs",
    match: 91,
    posted: "1d ago",
    applicants: 18,
    status: "open",
  },
  {
    id: 3,
    title: "Backend Java Developer",
    company: "DataStream",
    logo: "DS",
    location: "New York",
    type: "On-site",
    salary: "$100k–$130k",
    skills: ["Java", "Spring Boot", "PostgreSQL", "Kafka"],
    exp: "3+ yrs",
    match: 78,
    posted: "3d ago",
    applicants: 52,
    status: "open",
  },
  {
    id: 4,
    title: "Frontend Developer",
    company: "PixelStudio",
    logo: "PS",
    location: "Remote",
    type: "Contract",
    salary: "$80k–$100k",
    skills: ["React", "CSS", "Figma", "Vue.js"],
    exp: "2+ yrs",
    match: 85,
    posted: "5d ago",
    applicants: 27,
    status: "open",
  },
  {
    id: 5,
    title: "DevOps Engineer",
    company: "CloudBase",
    logo: "CB",
    location: "Austin",
    type: "Full-time",
    salary: "$115k–$145k",
    skills: ["AWS", "Docker", "Kubernetes", "Terraform"],
    exp: "4+ yrs",
    match: 62,
    posted: "1w ago",
    applicants: 41,
    status: "open",
  },
  {
    id: 6,
    title: "ML Engineer",
    company: "AIForward",
    logo: "AI",
    location: "Remote",
    type: "Full-time",
    salary: "$140k–$180k",
    skills: ["Python", "TensorFlow", "PyTorch", "NLP"],
    exp: "5+ yrs",
    match: 55,
    posted: "2w ago",
    applicants: 89,
    status: "open",
  },
];

// ─── APPLICANTS ────────────────────────────────────────────────────────────
export const APPLICANTS = [
  { id: 1, name: "Alex Johnson",   role: "React Developer",    skills: ["React", "TypeScript", "Node.js"],       exp: "4 yrs", match: 94, status: "shortlisted", avatar: "AJ" },
  { id: 2, name: "Priya Sharma",   role: "Full Stack Dev",     skills: ["React", "Spring Boot", "MongoDB"],      exp: "3 yrs", match: 89, status: "pending",     avatar: "PS" },
  { id: 3, name: "Mike Chen",      role: "Frontend Lead",      skills: ["React", "Vue.js", "TypeScript"],        exp: "6 yrs", match: 82, status: "rejected",    avatar: "MC" },
  { id: 4, name: "Sara Williams",  role: "Software Engineer",  skills: ["Java", "React", "PostgreSQL"],          exp: "2 yrs", match: 76, status: "pending",     avatar: "SW" },
  { id: 5, name: "Raj Patel",      role: "Backend Dev",        skills: ["Spring Boot", "MongoDB", "Docker"],     exp: "5 yrs", match: 91, status: "shortlisted", avatar: "RP" },
];

// ─── USERS (ADMIN) ─────────────────────────────────────────────────────────
export const USERS = [
  { id: 1, name: "Alex Johnson",  email: "alex@email.com",     role: "seeker",    joined: "Jan 2024", status: "active",    applications: 8  },
  { id: 2, name: "TechCorp HR",   email: "hr@techcorp.com",    role: "recruiter", joined: "Dec 2023", status: "active",    jobs: 12         },
  { id: 3, name: "Priya Sharma",  email: "priya@email.com",    role: "seeker",    joined: "Feb 2024", status: "active",    applications: 4  },
  { id: 4, name: "InnovateLabs",  email: "jobs@innovate.com",  role: "recruiter", joined: "Mar 2024", status: "suspended", jobs: 3          },
  { id: 5, name: "Mike Chen",     email: "mike@email.com",     role: "seeker",    joined: "Jan 2024", status: "active",    applications: 12 },
];

// ─── CURRENT USER PROFILE ──────────────────────────────────────────────────
export const MY_SKILLS = ["React", "TypeScript", "Spring Boot", "MongoDB", "Node.js", "Docker", "GraphQL"];

// ─── SIDEBAR CONFIG ────────────────────────────────────────────────────────
export const SIDEBARS = {
  seeker: [
    { id: "seeker-home",         label: "Dashboard",        icon: "🏠" },
    { id: "seeker-jobs",         label: "Browse Jobs",      icon: "🔍" },
    { id: "seeker-applications", label: "My Applications",  icon: "📝" },
    { id: "seeker-profile",      label: "My Profile",       icon: "👤" },
  ],
  recruiter: [
    { id: "recruiter-home",       label: "Dashboard",    icon: "🏠" },
    { id: "recruiter-jobs",       label: "My Postings",  icon: "💼" },
    { id: "recruiter-applicants", label: "Applicants",   icon: "👥" },
  ],
  admin: [
    { id: "admin-home",       label: "Overview",   icon: "📊" },
    { id: "admin-users",      label: "Users",      icon: "👥" },
    { id: "admin-analytics",  label: "Analytics",  icon: "📈" },
  ],
};

// ─── AUTH META ─────────────────────────────────────────────────────────────
export const AVATAR_COLORS   = { seeker: "#4f7cff", recruiter: "#7c5cff", admin: "#00d4aa" };
export const AVATAR_INITIALS = { seeker: "AJ",      recruiter: "TC",      admin: "AD"      };
export const ROLE_LABELS     = { seeker: "Job Seeker", recruiter: "Recruiter", admin: "Admin" };
export const DEFAULT_PAGES   = { seeker: "seeker-home", recruiter: "recruiter-home", admin: "admin-home" };
