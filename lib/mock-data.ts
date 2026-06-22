export type Job = {
  id: string
  title: string
  company: string
  companyInitials: string
  location: string
  type: "Full-time" | "Part-time" | "Contract" | "Internship" | "Freelance"
  category: string
  salaryMin: number
  salaryMax: number
  currency: string
  remote: boolean
  postedDays: number
  applicants: number
  verified: boolean
  description: string
  responsibilities: string[]
  requirements: string[]
  benefits: string[]
  skills: string[]
}

export type Application = {
  id: string
  jobId: string
  jobTitle: string
  company: string
  appliedDays: number
  status: "Applied" | "Reviewed" | "Shortlisted" | "Interview" | "Rejected"
  matchScore: number
}

export type Applicant = {
  id: string
  name: string
  initials: string
  title: string
  location: string
  appliedFor: string
  matchScore: number
  experience: string
  status: "New" | "Reviewed" | "Shortlisted" | "Interview"
  skills: string[]
}

export const JOB_CATEGORIES = [
  "Technology",
  "Finance & Accounting",
  "Healthcare",
  "Education",
  "Engineering",
  "Sales & Marketing",
  "Agriculture",
  "Hospitality",
  "Construction",
  "Administration",
]

export const LOCATIONS = [
  "Harare",
  "Bulawayo",
  "Mutare",
  "Gweru",
  "Kwekwe",
  "Masvingo",
  "Victoria Falls",
  "Remote",
]

export const jobs: Job[] = [
  {
    id: "frontend-engineer-harare",
    title: "Senior Frontend Engineer",
    company: "Sasai Technologies",
    companyInitials: "ST",
    location: "Harare",
    type: "Full-time",
    category: "Technology",
    salaryMin: 2200,
    salaryMax: 3500,
    currency: "USD",
    remote: true,
    postedDays: 2,
    applicants: 47,
    verified: true,
    description:
      "We are building the next generation of digital products for the Zimbabwean market. As a Senior Frontend Engineer you will lead the development of fast, accessible web experiences used by millions across Africa.",
    responsibilities: [
      "Build and maintain responsive web applications with React and Next.js",
      "Collaborate with designers to deliver pixel-perfect interfaces",
      "Mentor junior engineers and uphold code quality standards",
      "Optimise performance and accessibility across devices",
    ],
    requirements: [
      "5+ years of professional frontend experience",
      "Expert knowledge of React, TypeScript and modern CSS",
      "Experience with performance optimisation and testing",
      "Strong communication and collaboration skills",
    ],
    benefits: ["Remote-friendly", "Medical aid", "Annual learning budget", "Performance bonus"],
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Testing"],
  },
  {
    id: "accountant-bulawayo",
    title: "Management Accountant",
    company: "Econet Wireless",
    companyInitials: "EW",
    location: "Bulawayo",
    type: "Full-time",
    category: "Finance & Accounting",
    salaryMin: 1500,
    salaryMax: 2400,
    currency: "USD",
    remote: false,
    postedDays: 5,
    applicants: 112,
    verified: true,
    description:
      "Join our finance team to drive financial planning, analysis and reporting that supports strategic decision making across the business.",
    responsibilities: [
      "Prepare monthly management accounts and variance analysis",
      "Support budgeting and forecasting processes",
      "Ensure compliance with statutory and tax requirements",
      "Partner with department heads on cost control",
    ],
    requirements: [
      "Professional qualification (ACCA, CIMA or CA)",
      "3+ years in a management accounting role",
      "Strong Excel and ERP system skills",
      "Excellent attention to detail",
    ],
    benefits: ["Medical aid", "Pension", "Staff airtime", "13th cheque"],
    skills: ["ACCA", "Financial Reporting", "Budgeting", "Excel", "SAP"],
  },
  {
    id: "registered-nurse-mutare",
    title: "Registered General Nurse",
    company: "Cimas Health Group",
    companyInitials: "CH",
    location: "Mutare",
    type: "Full-time",
    category: "Healthcare",
    salaryMin: 900,
    salaryMax: 1400,
    currency: "USD",
    remote: false,
    postedDays: 1,
    applicants: 23,
    verified: true,
    description:
      "We are seeking a compassionate Registered General Nurse to deliver high-quality patient care at our Mutare medical centre.",
    responsibilities: [
      "Provide direct nursing care to patients",
      "Administer medication and monitor patient vitals",
      "Maintain accurate patient records",
      "Support doctors during procedures",
    ],
    requirements: [
      "Diploma or degree in General Nursing",
      "Valid practising certificate with the Nurses Council",
      "2+ years clinical experience",
      "Strong interpersonal skills",
    ],
    benefits: ["Medical aid", "Shift allowance", "Continued education", "Uniform provided"],
    skills: ["Patient Care", "Clinical Skills", "Record Keeping", "Emergency Response"],
  },
  {
    id: "digital-marketer-remote",
    title: "Digital Marketing Specialist",
    company: "Nyaradzo Group",
    companyInitials: "NG",
    location: "Remote",
    type: "Contract",
    category: "Sales & Marketing",
    salaryMin: 1000,
    salaryMax: 1800,
    currency: "USD",
    remote: true,
    postedDays: 7,
    applicants: 89,
    verified: false,
    description:
      "Own our digital channels and grow our online presence through data-driven campaigns across social, search and email.",
    responsibilities: [
      "Plan and execute multi-channel marketing campaigns",
      "Manage social media content and community",
      "Analyse campaign performance and report on ROI",
      "Run paid advertising on Meta and Google",
    ],
    requirements: [
      "3+ years in digital marketing",
      "Hands-on experience with Meta Ads and Google Ads",
      "Strong copywriting and analytics skills",
      "Portfolio of past campaigns",
    ],
    benefits: ["Fully remote", "Flexible hours", "Performance incentives"],
    skills: ["SEO", "Meta Ads", "Google Analytics", "Copywriting", "Email Marketing"],
  },
  {
    id: "civil-engineer-harare",
    title: "Civil Engineer",
    company: "Bitumen World",
    companyInitials: "BW",
    location: "Harare",
    type: "Full-time",
    category: "Engineering",
    salaryMin: 1800,
    salaryMax: 2800,
    currency: "USD",
    remote: false,
    postedDays: 10,
    applicants: 54,
    verified: true,
    description:
      "Lead the design and supervision of road and infrastructure projects that connect communities across Zimbabwe.",
    responsibilities: [
      "Design road and drainage infrastructure",
      "Supervise site works and contractors",
      "Ensure projects meet quality and safety standards",
      "Prepare technical reports and cost estimates",
    ],
    requirements: [
      "Degree in Civil Engineering",
      "Registration with ECZ is an advantage",
      "4+ years in road construction projects",
      "Proficiency in AutoCAD and Civil 3D",
    ],
    benefits: ["Company vehicle", "Medical aid", "Site allowance", "Pension"],
    skills: ["AutoCAD", "Civil 3D", "Project Management", "Structural Design"],
  },
  {
    id: "software-intern-gweru",
    title: "Software Engineering Intern",
    company: "Sasai Technologies",
    companyInitials: "ST",
    location: "Gweru",
    type: "Internship",
    category: "Technology",
    salaryMin: 300,
    salaryMax: 500,
    currency: "USD",
    remote: true,
    postedDays: 3,
    applicants: 134,
    verified: true,
    description:
      "A 12-month industrial attachment for university students to gain hands-on experience building real products with a modern engineering team.",
    responsibilities: [
      "Assist in developing features under mentorship",
      "Write and run automated tests",
      "Participate in code reviews and stand-ups",
      "Document technical work",
    ],
    requirements: [
      "Currently studying Computer Science or related",
      "Basic knowledge of JavaScript or Python",
      "Eager to learn and collaborate",
      "Available for 12 months",
    ],
    benefits: ["Mentorship", "Stipend", "Possible full-time offer", "Remote-friendly"],
    skills: ["JavaScript", "Python", "Git", "Problem Solving"],
  },
  {
    id: "farm-manager-masvingo",
    title: "Farm Operations Manager",
    company: "Tanganda Tea",
    companyInitials: "TT",
    location: "Masvingo",
    type: "Full-time",
    category: "Agriculture",
    salaryMin: 1200,
    salaryMax: 2000,
    currency: "USD",
    remote: false,
    postedDays: 14,
    applicants: 38,
    verified: true,
    description:
      "Manage day-to-day farm operations, optimise yields and lead a team of agricultural workers on our estate.",
    responsibilities: [
      "Plan and oversee crop production cycles",
      "Manage labour, equipment and inputs",
      "Monitor crop health and irrigation",
      "Report on productivity and costs",
    ],
    requirements: [
      "Degree or diploma in Agriculture",
      "5+ years farm management experience",
      "Knowledge of modern farming techniques",
      "Strong leadership skills",
    ],
    benefits: ["Accommodation", "Produce allowance", "Medical aid", "Transport"],
    skills: ["Crop Management", "Team Leadership", "Irrigation", "Budgeting"],
  },
  {
    id: "graphic-designer-freelance",
    title: "Freelance Graphic Designer",
    company: "Creative Hub ZW",
    companyInitials: "CH",
    location: "Remote",
    type: "Freelance",
    category: "Sales & Marketing",
    salaryMin: 500,
    salaryMax: 1200,
    currency: "USD",
    remote: true,
    postedDays: 4,
    applicants: 67,
    verified: false,
    description:
      "We connect talented designers with brands across Africa. Take on diverse projects from branding to social media design on a flexible basis.",
    responsibilities: [
      "Design brand identities and marketing collateral",
      "Create social media graphics and ad creatives",
      "Collaborate with clients to refine concepts",
      "Deliver assets in required formats",
    ],
    requirements: [
      "Strong portfolio of design work",
      "Proficiency in Figma and Adobe Creative Suite",
      "Reliable internet connection",
      "Ability to meet deadlines",
    ],
    benefits: ["Flexible projects", "Work from anywhere", "Build your portfolio"],
    skills: ["Figma", "Illustrator", "Photoshop", "Branding", "Typography"],
  },
]

export const applications: Application[] = [
  {
    id: "app-1",
    jobId: "frontend-engineer-harare",
    jobTitle: "Senior Frontend Engineer",
    company: "Sasai Technologies",
    appliedDays: 2,
    status: "Shortlisted",
    matchScore: 92,
  },
  {
    id: "app-2",
    jobId: "digital-marketer-remote",
    jobTitle: "Digital Marketing Specialist",
    company: "Nyaradzo Group",
    appliedDays: 6,
    status: "Interview",
    matchScore: 78,
  },
  {
    id: "app-3",
    jobId: "software-intern-gweru",
    jobTitle: "Software Engineering Intern",
    company: "Sasai Technologies",
    appliedDays: 3,
    status: "Reviewed",
    matchScore: 84,
  },
  {
    id: "app-4",
    jobId: "accountant-bulawayo",
    jobTitle: "Management Accountant",
    company: "Econet Wireless",
    appliedDays: 9,
    status: "Applied",
    matchScore: 65,
  },
]

export const applicants: Applicant[] = [
  {
    id: "cand-1",
    name: "Tatenda Moyo",
    initials: "TM",
    title: "Senior Frontend Engineer",
    location: "Harare",
    appliedFor: "Senior Frontend Engineer",
    matchScore: 94,
    experience: "6 years",
    status: "Shortlisted",
    skills: ["React", "TypeScript", "Next.js", "GraphQL"],
  },
  {
    id: "cand-2",
    name: "Rumbidzai Chikore",
    initials: "RC",
    title: "Full Stack Developer",
    location: "Remote",
    appliedFor: "Senior Frontend Engineer",
    matchScore: 88,
    experience: "5 years",
    status: "Interview",
    skills: ["React", "Node.js", "TypeScript", "AWS"],
  },
  {
    id: "cand-3",
    name: "Farai Ncube",
    initials: "FN",
    title: "Frontend Developer",
    location: "Bulawayo",
    appliedFor: "Senior Frontend Engineer",
    matchScore: 81,
    experience: "4 years",
    status: "Reviewed",
    skills: ["Vue", "React", "CSS", "Figma"],
  },
  {
    id: "cand-4",
    name: "Chipo Dube",
    initials: "CD",
    title: "Junior Developer",
    location: "Gweru",
    appliedFor: "Software Engineering Intern",
    matchScore: 76,
    experience: "1 year",
    status: "New",
    skills: ["JavaScript", "Python", "Git"],
  },
  {
    id: "cand-5",
    name: "Tawanda Sibanda",
    initials: "TS",
    title: "UI Engineer",
    location: "Harare",
    appliedFor: "Senior Frontend Engineer",
    matchScore: 72,
    experience: "3 years",
    status: "New",
    skills: ["React", "Tailwind CSS", "Accessibility"],
  },
]

export const employerJobs = [
  {
    id: "frontend-engineer-harare",
    title: "Senior Frontend Engineer",
    status: "Active" as const,
    applicants: 47,
    views: 1240,
    postedDays: 2,
  },
  {
    id: "software-intern-gweru",
    title: "Software Engineering Intern",
    status: "Active" as const,
    applicants: 134,
    views: 3010,
    postedDays: 3,
  },
  {
    id: "ux-designer-closed",
    title: "Product Designer",
    status: "Closed" as const,
    applicants: 58,
    views: 1890,
    postedDays: 32,
  },
  {
    id: "qa-draft",
    title: "QA Engineer",
    status: "Draft" as const,
    applicants: 0,
    views: 0,
    postedDays: 0,
  },
]

export function getJob(id: string): Job | undefined {
  return jobs.find((j) => j.id === id)
}

export function formatSalary(job: Pick<Job, "salaryMin" | "salaryMax" | "currency">) {
  const fmt = (n: number) => `${n >= 1000 ? `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k` : n}`
  return `${job.currency} ${fmt(job.salaryMin)}–${fmt(job.salaryMax)}/mo`
}

export function timeAgo(days: number) {
  if (days === 0) return "Today"
  if (days === 1) return "Yesterday"
  if (days < 7) return `${days} days ago`
  const weeks = Math.floor(days / 7)
  return `${weeks} ${weeks === 1 ? "week" : "weeks"} ago`
}

export type Company = {
  id: string
  name: string
  initials: string
  industry: string
  location: string
  size: string
  founded: number
  verified: boolean
  rating: number
  reviewCount: number
  openJobs: number
  description: string
  website: string
  benefits: string[]
}

export type Notification = {
  id: string
  title: string
  body: string
  time: string
  read: boolean
  type: "application" | "message" | "job" | "system"
}

export type Message = {
  id: string
  name: string
  initials: string
  role: string
  preview: string
  time: string
  unread: number
  messages: { from: "me" | "them"; text: string; time: string }[]
}

export type AdminUser = {
  id: string
  name: string
  email: string
  role: "Job Seeker" | "Employer" | "Recruiter" | "Admin"
  status: "Active" | "Pending" | "Suspended"
  joinedDays: number
  verified: boolean
}

export type AdminJob = {
  id: string
  title: string
  company: string
  status: "Active" | "Pending" | "Flagged" | "Closed"
  applicants: number
  postedDays: number
}

export type Course = {
  id: string
  title: string
  provider: string
  category: string
  duration: string
  level: "Beginner" | "Intermediate" | "Advanced"
  enrolled: number
  rating: number
  certificate: boolean
  description: string
  modules: string[]
}

export type Assessment = {
  id: string
  title: string
  category: string
  duration: string
  questions: number
  completions: number
  difficulty: "Easy" | "Medium" | "Hard"
}

export type SalaryRole = {
  role: string
  category: string
  min: number
  max: number
  median: number
  currency: string
  trend: "up" | "down" | "stable"
}

export const companies: Company[] = [
  {
    id: "sasai-technologies",
    name: "Sasai Technologies",
    initials: "ST",
    industry: "Technology",
    location: "Harare",
    size: "500–1,000",
    founded: 2019,
    verified: true,
    rating: 4.6,
    reviewCount: 128,
    openJobs: 12,
    description:
      "Sasai builds digital products for African markets, from fintech to super-apps. We're one of Zimbabwe's fastest-growing tech employers.",
    website: "sasai.com",
    benefits: ["Remote-friendly", "Medical aid", "Learning budget", "Stock options"],
  },
  {
    id: "econet-wireless",
    name: "Econet Wireless",
    initials: "EW",
    industry: "Telecommunications",
    location: "Harare",
    size: "5,000+",
    founded: 1998,
    verified: true,
    rating: 4.3,
    reviewCount: 412,
    openJobs: 28,
    description:
      "Econet is Zimbabwe's leading mobile network operator, driving connectivity and digital innovation across the region.",
    website: "econet.co.zw",
    benefits: ["Medical aid", "Pension", "Staff airtime", "13th cheque"],
  },
  {
    id: "cimas-health",
    name: "Cimas Health Group",
    initials: "CH",
    industry: "Healthcare",
    location: "Harare",
    size: "1,000–5,000",
    founded: 1946,
    verified: true,
    rating: 4.1,
    reviewCount: 89,
    openJobs: 15,
    description:
      "Cimas provides medical aid, clinical services and wellness programmes to individuals and corporates across Zimbabwe.",
    website: "cimas.co.zw",
    benefits: ["Medical aid", "Shift allowance", "Training", "Uniform"],
  },
  {
    id: "nyaradzo-group",
    name: "Nyaradzo Group",
    initials: "NG",
    industry: "Financial Services",
    location: "Harare",
    size: "1,000–5,000",
    founded: 2001,
    verified: true,
    rating: 4.4,
    reviewCount: 156,
    openJobs: 8,
    description:
      "Nyaradzo is a leading funeral assurance and financial services group with a strong community focus.",
    website: "nyaradzo.co.zw",
    benefits: ["Medical aid", "Pension", "Performance bonus"],
  },
  {
    id: "bitumen-world",
    name: "Bitumen World",
    initials: "BW",
    industry: "Construction",
    location: "Harare",
    size: "500–1,000",
    founded: 2005,
    verified: true,
    rating: 4.0,
    reviewCount: 67,
    openJobs: 6,
    description:
      "Bitumen World specialises in road construction, earthworks and infrastructure development across Southern Africa.",
    website: "bitumenworld.co.zw",
    benefits: ["Company vehicle", "Site allowance", "Medical aid"],
  },
  {
    id: "creative-hub-zw",
    name: "Creative Hub ZW",
    initials: "CH",
    industry: "Creative & Media",
    location: "Remote",
    size: "50–200",
    founded: 2017,
    verified: false,
    rating: 4.2,
    reviewCount: 34,
    openJobs: 4,
    description:
      "A collective connecting freelance designers, writers and creatives with brands across Africa.",
    website: "creativehubzw.com",
    benefits: ["Flexible hours", "Remote work", "Portfolio support"],
  },
]

export const notifications: Notification[] = [
  {
    id: "n1",
    title: "Application shortlisted",
    body: "Sasai Technologies shortlisted you for Senior Frontend Engineer.",
    time: "2 hours ago",
    read: false,
    type: "application",
  },
  {
    id: "n2",
    title: "New message",
    body: "Econet Wireless HR sent you a message about your application.",
    time: "5 hours ago",
    read: false,
    type: "message",
  },
  {
    id: "n3",
    title: "Interview scheduled",
    body: "Your interview for Digital Marketing Specialist is tomorrow at 10:00 AM.",
    time: "Yesterday",
    read: true,
    type: "application",
  },
  {
    id: "n4",
    title: "New job match",
    body: "92% match: Full Stack Developer at Sasai Technologies.",
    time: "Yesterday",
    read: true,
    type: "job",
  },
  {
    id: "n5",
    title: "Profile viewed",
    body: "3 employers viewed your profile this week.",
    time: "2 days ago",
    read: true,
    type: "system",
  },
  {
    id: "n6",
    title: "CV score updated",
    body: "Your resume score improved to 84 after your latest edits.",
    time: "3 days ago",
    read: true,
    type: "system",
  },
]

export const conversations: Message[] = [
  {
    id: "conv-1",
    name: "Econet HR",
    initials: "EH",
    role: "Employer",
    preview: "We'd like to schedule a phone screen...",
    time: "10:32 AM",
    unread: 2,
    messages: [
      { from: "them", text: "Hi Tatenda, thank you for applying to the Management Accountant role.", time: "Mon 9:00 AM" },
      { from: "them", text: "We'd like to schedule a phone screen. Are you available Thursday afternoon?", time: "10:32 AM" },
      { from: "me", text: "Thank you! Thursday after 2 PM works well for me.", time: "10:45 AM" },
    ],
  },
  {
    id: "conv-2",
    name: "Sasai Recruiting",
    initials: "SR",
    role: "Employer",
    preview: "Great profile — can you share your portfolio?",
    time: "Yesterday",
    unread: 0,
    messages: [
      { from: "them", text: "Hi Tatenda, your application for Senior Frontend Engineer stood out.", time: "Yesterday" },
      { from: "them", text: "Great profile — can you share your portfolio or GitHub?", time: "Yesterday" },
      { from: "me", text: "Absolutely — here's my GitHub: github.com/tmoyo", time: "Yesterday" },
    ],
  },
  {
    id: "conv-3",
    name: "ZimHire Support",
    initials: "ZS",
    role: "System",
    preview: "Welcome to ZimHire! Here are tips to get started.",
    time: "3 days ago",
    unread: 0,
    messages: [
      { from: "them", text: "Welcome to ZimHire! Complete your profile to unlock AI job matching.", time: "3 days ago" },
      { from: "them", text: "Tip: Upload your CV or use the AI CV Builder to boost your match scores.", time: "3 days ago" },
    ],
  },
]

export const adminUsers: AdminUser[] = [
  { id: "u1", name: "Tatenda Moyo", email: "tatenda@email.com", role: "Job Seeker", status: "Active", joinedDays: 45, verified: true },
  { id: "u2", name: "Econet Wireless", email: "hr@econet.co.zw", role: "Employer", status: "Active", joinedDays: 120, verified: true },
  { id: "u3", name: "Rumbidzai Chikore", email: "r.chikore@email.com", role: "Job Seeker", status: "Active", joinedDays: 12, verified: false },
  { id: "u4", name: "TalentFind ZW", email: "info@talentfind.co.zw", role: "Recruiter", status: "Pending", joinedDays: 3, verified: false },
  { id: "u5", name: "Fake Jobs Ltd", email: "contact@fakejobs.xyz", role: "Employer", status: "Suspended", joinedDays: 8, verified: false },
  { id: "u6", name: "Farai Ncube", email: "farai.n@email.com", role: "Job Seeker", status: "Active", joinedDays: 90, verified: true },
]

export const adminJobs: AdminJob[] = [
  { id: "frontend-engineer-harare", title: "Senior Frontend Engineer", company: "Sasai Technologies", status: "Active", applicants: 47, postedDays: 2 },
  { id: "accountant-bulawayo", title: "Management Accountant", company: "Econet Wireless", status: "Active", applicants: 112, postedDays: 5 },
  { id: "fake-role", title: "Work from home — earn $5000/day", company: "Fake Jobs Ltd", status: "Flagged", applicants: 3, postedDays: 1 },
  { id: "digital-marketer-remote", title: "Digital Marketing Specialist", company: "Nyaradzo Group", status: "Pending", applicants: 0, postedDays: 0 },
  { id: "ux-designer-closed", title: "Product Designer", company: "Sasai Technologies", status: "Closed", applicants: 58, postedDays: 32 },
]

export const courses: Course[] = [
  {
    id: "c1",
    title: "Excel for Finance Professionals",
    provider: "ZimHire Academy",
    category: "Finance",
    duration: "6 hours",
    level: "Intermediate",
    enrolled: 2340,
    rating: 4.7,
    certificate: true,
    description:
      "Master spreadsheets for budgeting, forecasting and financial reporting — skills every finance role in Zimbabwe demands.",
    modules: ["Excel essentials", "Pivot tables & lookups", "Financial modelling", "Dashboards & reporting"],
  },
  {
    id: "c2",
    title: "Introduction to React & Next.js",
    provider: "ZimHire Academy",
    category: "Technology",
    duration: "12 hours",
    level: "Beginner",
    enrolled: 4120,
    rating: 4.8,
    certificate: true,
    description:
      "Learn modern web development with React and Next.js. Build real projects and prepare for junior developer roles.",
    modules: ["JavaScript refresher", "React fundamentals", "Components & state", "Next.js routing & APIs", "Deploying your app"],
  },
  {
    id: "c3",
    title: "Professional Communication",
    provider: "British Council ZW",
    category: "Soft Skills",
    duration: "4 hours",
    level: "Beginner",
    enrolled: 1890,
    rating: 4.5,
    certificate: true,
    description:
      "Write clearer emails, present with confidence, and communicate professionally in the workplace.",
    modules: ["Business writing", "Meetings & presentations", "Active listening", "Cross-cultural communication"],
  },
  {
    id: "c4",
    title: "Project Management Fundamentals",
    provider: "PMI Zimbabwe",
    category: "Management",
    duration: "8 hours",
    level: "Intermediate",
    enrolled: 980,
    rating: 4.6,
    certificate: true,
    description:
      "Plan, execute and deliver projects on time. Ideal for team leads and aspiring project managers.",
    modules: ["Project lifecycle", "Scoping & planning", "Risk management", "Stakeholder communication"],
  },
  {
    id: "c5",
    title: "Data Analysis with Python",
    provider: "ZimHire Academy",
    category: "Technology",
    duration: "16 hours",
    level: "Advanced",
    enrolled: 1560,
    rating: 4.9,
    certificate: true,
    description:
      "Analyse datasets with Python, pandas and visualisation libraries. Build portfolio-ready analysis projects.",
    modules: ["Python for data", "pandas & NumPy", "Data cleaning", "Visualisation", "Capstone project"],
  },
  {
    id: "c6",
    title: "Customer Service Excellence",
    provider: "ZimHire Academy",
    category: "Hospitality",
    duration: "3 hours",
    level: "Beginner",
    enrolled: 3210,
    rating: 4.4,
    certificate: true,
    description:
      "Deliver outstanding service across retail, hospitality and call-centre environments.",
    modules: ["Service mindset", "Handling complaints", "Phone & chat etiquette", "Going the extra mile"],
  },
]

export const assessments: Assessment[] = [
  { id: "a1", title: "JavaScript Fundamentals", category: "Technology", duration: "30 min", questions: 25, completions: 8420, difficulty: "Medium" },
  { id: "a2", title: "English Proficiency (B2)", category: "Language", duration: "45 min", questions: 40, completions: 12300, difficulty: "Medium" },
  { id: "a3", title: "Logical Reasoning", category: "Aptitude", duration: "25 min", questions: 20, completions: 6780, difficulty: "Easy" },
  { id: "a4", title: "Financial Accounting", category: "Finance", duration: "40 min", questions: 30, completions: 3450, difficulty: "Hard" },
  { id: "a5", title: "Personality & Work Style", category: "Personality", duration: "15 min", questions: 50, completions: 9100, difficulty: "Easy" },
  { id: "a6", title: "React & TypeScript", category: "Technology", duration: "35 min", questions: 28, completions: 2890, difficulty: "Hard" },
]

export const salaryData: SalaryRole[] = [
  { role: "Software Engineer", category: "Technology", min: 1200, max: 4000, median: 2200, currency: "USD", trend: "up" },
  { role: "Frontend Developer", category: "Technology", min: 1000, max: 3500, median: 2000, currency: "USD", trend: "up" },
  { role: "Accountant", category: "Finance", min: 800, max: 2800, median: 1600, currency: "USD", trend: "stable" },
  { role: "Registered Nurse", category: "Healthcare", min: 700, max: 1500, median: 1100, currency: "USD", trend: "stable" },
  { role: "Digital Marketer", category: "Sales & Marketing", min: 600, max: 2200, median: 1300, currency: "USD", trend: "up" },
  { role: "Civil Engineer", category: "Engineering", min: 1400, max: 3200, median: 2100, currency: "USD", trend: "stable" },
  { role: "Farm Manager", category: "Agriculture", min: 900, max: 2200, median: 1500, currency: "USD", trend: "up" },
  { role: "Graphic Designer", category: "Creative", min: 400, max: 1500, median: 800, currency: "USD", trend: "stable" },
]

export const seekerProfile = {
  fullName: "Tatenda Moyo",
  email: "tatenda@email.com",
  phone: "+263 77 234 5678",
  location: "Harare",
  title: "Senior Frontend Engineer",
  bio: "Frontend engineer with 6 years building accessible, high-performance web apps. Passionate about design systems and mentoring.",
  skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "GraphQL", "Testing"],
  education: "BSc Computer Science — University of Zimbabwe, 2018",
  experience: "6 years",
  resumeScore: 84,
  profileStrength: 72,
}

export function getCompany(id: string): Company | undefined {
  return companies.find((c) => c.id === id)
}

export function getCourse(id: string): Course | undefined {
  return courses.find((c) => c.id === id)
}

export function getCompanyJobs(companyName: string): Job[] {
  return jobs.filter((j) => j.company === companyName)
}
