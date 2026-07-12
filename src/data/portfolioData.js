/**
 * portfolioData.js
 * ---------------------------------------------------------------------------
 * Single source of truth for everything the AI Portfolio Assistant is allowed
 * to talk about. Nothing about Rachana is hard-coded into the chatbot logic —
 * the assistant only ever reasons over what's in this file.
 *
 * Each entry that benefits from it carries an `aliases` array: alternate
 * phrasings a visitor might use. These aliases power the lightweight
 * semantic search in `src/utils/semanticSearch.js`, which is what lets
 * "coding agent", "autonomous coding", "GitHub AI" and "AI Software Engineer"
 * all resolve to the same project without any hard-coded keyword rules in
 * the chat logic itself.
 * ---------------------------------------------------------------------------
 */

export const PERSON = {
  name: "Rachana Valluri",
  roles: ["AI Software Engineer", "Full Stack Developer", "Generative AI Engineer"],
  tagline:
    "Building intelligent AI-powered software using LLMs, Agentic AI, Cloud Computing, and Full Stack technologies.",
  availability: "Available for opportunities",
};

export const ABOUT = {
  headline: "Engineering intelligent software, end to end.",
  badges: [
    "B.Tech, Computer Science (AI & ML)",
    "SR University",
    "CGPA: 8.2 / 10.0",
    "AI Software Engineer",
    "Full Stack Developer",
  ],
  paragraphs: [
    "I'm an AI Software Engineer and Full Stack Developer studying Computer Science with a specialization in AI & ML at SR University. My work sits at the intersection of Generative AI, Machine Learning, and Agentic AI — building systems that reason, plan, and act, not just respond.",
    "I care as much about the full stack around a model as the model itself — designing REST APIs, cloud infrastructure, and interfaces that make AI genuinely usable. Outside of AI, I'm drawn to scalable software engineering and Cloud Computing, and I'm constantly learning by shipping real, end-to-end projects.",
  ],
  highlights: [
    { title: "Artificial Intelligence", desc: "LLM-powered systems, multi-agent orchestration, and applied ML." },
    { title: "Machine Learning", desc: "TensorFlow, PyTorch, computer vision, and transformer architectures." },
    { title: "Full Stack Development", desc: "React, Next.js, FastAPI, and production-grade REST services." },
    { title: "Cloud & DevOps", desc: "AWS, Azure, GCP, Docker, Kubernetes, and CI/CD pipelines." },
    { title: "Multi-Agent Systems", desc: "LangGraph and ReAct-driven autonomous agent architectures." },
    { title: "Continuous Learning", desc: "Always shipping, always iterating — research-driven engineering." },
  ],
  aliases: ["about rachana", "who is rachana", "who are you", "tell me about yourself", "introduce yourself", "background"],
};

export const EDUCATION = {
  degree: "B.Tech, Computer Science (AI & ML)",
  institution: "SR University",
  gpa: "8.2 / 10.0 CGPA",
  aliases: [
    "education", "cgpa", "gpa", "degree", "university", "college",
    "where are you studying", "what is your cgpa", "academic background",
  ],
};

export const EXPERIENCE = [
  {
    role: "Technical Intern",
    company: "byteXL",
    period: "June 2026 – Aug 2026",
    points: [
      "Developed production-ready features across the full software development lifecycle, from design through testing and deployment.",
      "Built and executed unit tests to validate feature behavior before release, and diagnosed application defects by tracing errors through logs and stack traces.",
      "Collaborated with mentors and peers using Git and GitHub for version control, pull requests, code reviews, and branch management.",
    ],
    aliases: ["experience", "internship", "work experience", "job", "bytexl", "where have you worked", "professional experience"],
  },
];

export const SKILLS = [
  { category: "Languages", items: ["Python", "Java", "JavaScript", "TypeScript", "HTML", "CSS"] },
  { category: "AI & Machine Learning", items: ["TensorFlow", "PyTorch", "Keras", "Hugging Face", "Vision Transformers", "YOLO", "OpenCV"] },
  { category: "Generative AI", items: ["GPT-4", "LangGraph", "LangChain", "Prompt Engineering", "ReAct", "Multi-Agent Systems", "RAG"] },
  { category: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "shadcn/ui"] },
  { category: "Backend", items: ["Node.js", "Express", "FastAPI", "REST APIs", "Firebase", "Supabase"] },
  { category: "Databases", items: ["MongoDB", "MySQL", "PostgreSQL", "SQLite", "Redis"] },
  { category: "Cloud & DevOps", items: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "Git", "GitHub Actions", "CI/CD"] },
  { category: "Other", items: ["Figma", "Problem Solving", "Data Structures", "Algorithms", "System Design"] },
];

export const SKILLS_ALIASES = [
  "skills", "technologies", "tech stack", "what does she know",
  "programming languages", "what languages do you know",
  "cloud technologies", "which databases have you used", "databases",
];

export const PROJECTS = [
  {
    slug: "ai-software-engineer",
    title: "AI Software Engineer",
    tagline: "An autonomous coding agent that reads, understands, and ships code.",
    flagship: true,
    repo: "https://github.com/VRachana2802/AI-Software-Engineer",
    tech: ["Python", "FastAPI", "React", "GPT-4", "LangGraph", "ReAct", "RAG", "GitHub API", "PostgreSQL", "Redis", "Docker", "Kubernetes", "GitHub Actions"],
    overview:
      "A flagship multi-agent system that connects directly to GitHub repositories, understands their codebase through a retrieval-augmented pipeline, and autonomously performs engineering tasks — from generating features to reviewing pull requests.",
    problem:
      "Engineering teams lose significant time on repetitive, well-scoped work: understanding unfamiliar codebases, writing boilerplate tests, and reviewing routine pull requests. Most AI coding tools operate on isolated snippets rather than reasoning about a repository as a whole.",
    solution:
      "Architected a multi-agent orchestration layer using LangGraph and the ReAct reasoning pattern, paired with a RAG pipeline that indexes an entire repository for context-aware retrieval. The system reasons step-by-step over real GitHub repositories, using GPT-4 to plan and execute engineering actions.",
    features: [
      "Full repository analysis with GitHub API integration",
      "Conversational AI chat grounded in the actual codebase",
      "Automated feature generation from natural-language specs",
      "Bug diagnosis and fix generation from stack traces",
      "Pull request review and inline feedback",
      "Deep code understanding via a RAG retrieval pipeline",
      "Automated unit test generation",
      "Auto-generated documentation",
      "One-click deployment pipeline",
    ],
    architecture:
      "React front end talking to a FastAPI backend, which coordinates a LangGraph agent graph. Each agent node (analysis, coding, review, testing) shares state through Redis, persists results in PostgreSQL, and is containerized with Docker for Kubernetes deployment. GitHub Actions drives CI/CD end-to-end.",
    challenges:
      "Keeping agent context grounded across large repositories without exceeding context limits required careful chunking and retrieval-ranking in the RAG layer, along with guardrails to stop agents from looping on ambiguous tasks.",
    future:
      "Expanding multi-repo reasoning, adding a feedback loop from merged PRs to improve future suggestions, and supporting self-hosted LLMs for private codebases.",
    aliases: [
      "ai software engineer", "coding agent", "autonomous coding", "github ai",
      "repository ai", "code review agent", "flagship project", "best project",
      "autonomous coding agent", "ai coding assistant",
    ],
  },
  {
    slug: "instastartup",
    title: "InstaStartup",
    tagline: "One prompt in. A deployed SaaS product out.",
    repo: "https://github.com/VRachana2802/InstaStartup-",
    tech: ["GPT-4", "LangGraph", "Next.js", "Tailwind CSS", "Firebase", "Supabase", "GitHub Actions", "Vercel"],
    overview:
      "A multi-agent startup builder that turns a single natural-language prompt into a fully generated, deployed SaaS product — coordinating four autonomous agents that each own a different part of the build.",
    problem:
      "Going from an idea to a working, deployed product involves dozens of disconnected steps across product definition, engineering, design, and marketing — most of which are repeated in nearly identical form for every new project.",
    solution:
      "Designed a LangGraph-coordinated multi-agent architecture where four specialized agents collaborate autonomously, each handing off structured output to the next, fully automating the path from idea to deployment.",
    features: [
      "Prompt-to-startup generation from a single input",
      "PM Agent — scopes the product and defines requirements",
      "Engineer Agent — generates the application code",
      "Designer Agent — produces the UI and visual system",
      "Marketing Agent — drafts positioning and launch copy",
      "Automated deployment pipeline to production",
    ],
    architecture:
      "A LangGraph orchestration graph routes structured hand-offs between the PM, Engineer, Designer, and Marketing agents. The generated app is scaffolded in Next.js and Tailwind CSS, backed by Firebase or Supabase, and shipped automatically through GitHub Actions to Vercel.",
    challenges:
      "Getting agents to agree on a consistent product spec without human intervention — solved with a shared structured schema that every agent reads from and writes back to.",
    future:
      "Adding a QA Agent to test generated apps before deployment, and support for custom design systems per generated product.",
    aliases: ["instastartup", "startup builder", "prompt to saas", "multi agent startup", "startup generator"],
  },
  {
    slug: "prayana-ai",
    title: "Prayana AI",
    tagline: "An AI travel planner that builds your trip around you.",
    tech: ["React", "Next.js", "GPT-4", "REST APIs"],
    overview:
      "An AI-powered travel planning dashboard that generates personalized itineraries, tracks budgets, and prepares travelers for their trip end-to-end.",
    problem:
      "Trip planning is scattered across itinerary docs, budget spreadsheets, and packing lists — with no single place that adapts recommendations to the traveler.",
    solution:
      "Built a travel dashboard where an AI planning engine generates day-by-day itineraries and recommendations, kept in sync with a live budget tracker and packing checklist.",
    features: [
      "AI-generated day-by-day itinerary planning",
      "Budget planner with live tracking",
      "Personalized travel recommendations",
      "Smart packing checklist",
      "Multi-language support",
      "Modern, map-driven travel dashboard",
    ],
    architecture:
      "A React/Next.js front end presents itineraries generated by an LLM planning engine, with trip data synced across the budget and packing modules in real time.",
    challenges: "Balancing itinerary personalization with realistic pacing and travel-time constraints.",
    future: "Real-time collaborative trip planning for groups, and integration with live pricing APIs.",
    aliases: ["prayana", "prayana ai", "travel planner", "trip planner ai"],
  },
  {
    slug: "shecare",
    title: "SheCare",
    tagline: "A women's safety and health platform built for urgent moments.",
    repo: "https://github.com/VRachana2802/shecare",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    overview:
      "A full-stack women's safety application enabling real-time emergency alerts, live location sharing, and health tracking — designed with a healthcare-inspired, mobile-first interface for fast access under pressure.",
    problem:
      "In an emergency, every second and every extra tap matters. Existing safety apps are often cluttered or slow to act on when they're needed most.",
    solution:
      "Built a focused, mobile-first safety platform with secure authentication and a REST API layer, structured around MongoDB schemas and Express middleware for fast, reliable access to critical features.",
    features: [
      "Modern, calm-under-pressure dashboard",
      "One-tap Emergency SOS",
      "Live location sharing",
      "Safe zone mapping",
      "Emergency contact management",
      "Health tracking features",
    ],
    architecture:
      "React front end, Express.js REST API, MongoDB for data persistence, with secure authentication middleware protecting health and location data.",
    challenges: "Designing an interface fast enough to use under stress, while still keeping sensitive health and location data secure.",
    future: "Wearable integration for automatic SOS triggers, and community-verified safe zones.",
    aliases: ["shecare", "she care", "women safety app", "safety platform"],
  },
  {
    slug: "smart-campus-ai-portal",
    title: "Smart Campus AI Portal",
    tagline: "A unified, AI-assisted portal for campus life.",
    tech: ["React", "Node.js", "AI Integration"],
    overview: "A campus portal concept bringing academic and administrative services into a single AI-assisted interface.",
    problem: "Campus services are often spread across disconnected systems, making simple tasks harder than they should be.",
    solution: "A unified portal design centralizing campus information with AI assistance layered on top for quick, natural-language access.",
    features: ["Centralized campus services", "AI-assisted navigation", "Unified student dashboard"],
    architecture: "Full-stack web application with an AI assistant layer for natural-language queries across campus data.",
    challenges: "Structuring fragmented campus data sources into one consistent model.",
    future: "Expanding integrations with academic and administrative systems.",
    aliases: ["smart campus", "campus portal", "campus ai"],
  },
  {
    slug: "campus-share",
    title: "Campus Share",
    tagline: "A peer-to-peer sharing platform for campus communities.",
    tech: ["React", "Node.js", "MongoDB"],
    overview: "A platform enabling students to share resources and information within their campus community.",
    problem: "Students often lack an easy, trusted way to share resources with peers on campus.",
    solution: "Built a lightweight sharing platform connecting students directly, with a simple, approachable interface.",
    features: ["Peer resource sharing", "Community-driven listings", "Simple, mobile-friendly UI"],
    architecture: "React front end with a Node.js and MongoDB backend.",
    challenges: "Designing for trust between users in a peer-to-peer context.",
    future: "Adding verification and rating systems for listings.",
    aliases: ["campus share", "peer to peer sharing", "resource sharing app"],
  },
  {
    slug: "hostel-management",
    title: "Hostel Management System",
    tagline: "Streamlining student records and room allocation.",
    repo: "https://github.com/VRachana2802/hostel-management",
    tech: ["HTML", "CSS", "JavaScript", "Node.js"],
    overview: "A hostel management system built to streamline student records, room allocation, and administrative workflows for hostel staff.",
    problem: "Manual hostel administration — tracking room assignments and student records on paper or spreadsheets — is slow and error-prone.",
    solution: "Built CRUD-based REST APIs to manage student profiles, room assignments, and administrative data, backed by a persistent database layer.",
    features: [
      "Student profile management",
      "Room allocation workflows",
      "CRUD-based REST APIs",
      "Persistent data storage",
      "Responsive administrative interface",
    ],
    architecture: "A responsive front end built with HTML, CSS, and JavaScript, communicating with a Node.js backend and a database persistence layer via REST APIs.",
    challenges: "Modeling room and student relationships to avoid double-allocation and keep records consistent.",
    future: "Adding automated billing and a student-facing self-service portal.",
    aliases: ["hostel management", "hostel system", "room allocation system"],
  },
  {
    slug: "tourism-data-analysis",
    title: "Tourism Data Analysis",
    tagline: "Turning raw tourism data into readable insight.",
    tech: ["Python", "Data Analysis"],
    overview: "A data analysis project exploring tourism trends to surface patterns useful for planning and decision-making.",
    problem: "Raw tourism datasets are hard to interpret without structured analysis and visualization.",
    solution: "Applied data analysis techniques in Python to clean, explore, and visualize tourism trends.",
    features: ["Data cleaning and exploration", "Trend visualization", "Insight summaries"],
    architecture: "Python-based data analysis pipeline using standard data science tooling.",
    challenges: "Handling inconsistent and incomplete data sources.",
    future: "Extending the analysis with predictive trend modeling.",
    aliases: ["tourism data analysis", "tourism project", "data analysis project"],
  },
];

export const ACHIEVEMENTS = [
  { title: "Figma Design Hackathon — Winner", desc: "1st Place, for design and user-experience craft under time pressure." },
  { title: "University Semester Topper", desc: "Department of Computer Science (AI & ML)." },
  { title: "Top Performer — Graph Theory", desc: "Recognized for top academic performance in the subject." },
  { title: "Flipkart Grid — Participant", desc: "Competed in Flipkart's national engineering challenge." },
  {
    title: "CERN Short-Term Internship Programme",
    desc: "Applied to the CERN Short-Term Internship Programme, reflecting a strong interest in international research and advanced engineering environments.",
  },
];

export const ACHIEVEMENTS_ALIASES = ["achievements", "awards", "accomplishments", "hackathons", "wins"];

export const CERTIFICATIONS = [
  {
    category: "AI & Cloud",
    items: [
      { name: "Microsoft Certified: Azure AI Fundamentals (AI-900)", org: "Microsoft" },
      { name: "AWS Certified Cloud Practitioner", org: "Amazon Web Services (AWS)" },
    ],
  },
  {
    category: "Programming",
    items: [{ name: "Python (Basic)", org: "HackerRank" }],
  },
  {
    category: "Artificial Intelligence & Machine Learning",
    items: [{ name: "Artificial Intelligence & Machine Learning", org: "Infosys Springboard" }],
  },
  {
    category: "Computer Science",
    items: [
      { name: "Computer Communications and Networks", org: "Saylor Academy" },
      { name: "Discrete Mathematics", org: "Great Learning Academy" },
    ],
  },
  {
    category: "Data & AI",
    items: [{ name: "Matrix Certification", org: "The University of Hong Kong (HKU)" }],
  },
];

export const CERTIFICATIONS_ALIASES = ["certifications", "certificates", "certs", "credentials"];

export const LINKS = {
  github: "https://github.com/VRachana2802",
  linkedin: "https://www.linkedin.com/in/vallurirachana/",
  email: "rachanavalluri6@gmail.com",
};

export const CONTACT_ALIASES = ["contact", "reach", "email", "hire", "get in touch", "how can i contact you"];
export const RESUME_ALIASES = ["resume", "cv", "show me your resume"];
export const GITHUB_ALIASES = ["github", "github projects", "repositories", "repos", "open source"];

/**
 * Everything above assembled into one object, plus a flat list of
 * "searchable entries" used by the semantic search module. Each entry has:
 *   id        - stable identifier
 *   type      - about | education | experience | skills | project | achievement | certification | contact | resume | github
 *   title     - human label
 *   aliases   - alternate phrasings
 *   text      - a compact plain-text summary (kept short; full detail is
 *               looked up separately so the LLM context stays lean)
 */
export const PORTFOLIO_DATA = {
  person: PERSON,
  about: ABOUT,
  education: EDUCATION,
  experience: EXPERIENCE,
  skills: SKILLS,
  projects: PROJECTS,
  achievements: ACHIEVEMENTS,
  certifications: CERTIFICATIONS,
  links: LINKS,
};

function projectSummary(p) {
  return `${p.title} — ${p.tagline} (${p.tech.slice(0, 4).join(", ")})`;
}

export const SEARCH_ENTRIES = [
  {
    id: "about",
    type: "about",
    title: "About Rachana",
    aliases: ABOUT.aliases,
    text: `${ABOUT.headline} ${ABOUT.paragraphs.join(" ")}`,
  },
  {
    id: "education",
    type: "education",
    title: "Education",
    aliases: EDUCATION.aliases,
    text: `${EDUCATION.degree} at ${EDUCATION.institution}, ${EDUCATION.gpa}.`,
  },
  {
    id: "experience",
    type: "experience",
    title: "Experience",
    aliases: EXPERIENCE.flatMap((e) => e.aliases || []),
    text: EXPERIENCE.map((e) => `${e.role} at ${e.company} (${e.period})`).join("; "),
  },
  {
    id: "skills",
    type: "skills",
    title: "Skills",
    aliases: SKILLS_ALIASES,
    text: SKILLS.map((s) => `${s.category}: ${s.items.join(", ")}`).join(" | "),
  },
  ...PROJECTS.map((p) => ({
    id: `project:${p.slug}`,
    type: "project",
    title: p.title,
    aliases: p.aliases,
    text: projectSummary(p),
    ref: p.slug,
  })),
  {
    id: "achievements",
    type: "achievement",
    title: "Achievements",
    aliases: ACHIEVEMENTS_ALIASES,
    text: ACHIEVEMENTS.map((a) => a.title).join(", "),
  },
  {
    id: "certifications",
    type: "certification",
    title: "Certifications",
    aliases: CERTIFICATIONS_ALIASES,
    text: CERTIFICATIONS.flatMap((c) => c.items.map((i) => i.name)).join(", "),
  },
  {
    id: "contact",
    type: "contact",
    title: "Contact",
    aliases: CONTACT_ALIASES,
    text: `Email ${LINKS.email}, LinkedIn, or GitHub.`,
  },
  {
    id: "resume",
    type: "resume",
    title: "Resume",
    aliases: RESUME_ALIASES,
    text: "Resume is viewable and downloadable from the Resume section.",
  },
  {
    id: "github",
    type: "github",
    title: "GitHub",
    aliases: GITHUB_ALIASES,
    text: `GitHub profile: ${LINKS.github}`,
  },
];

export default PORTFOLIO_DATA;
