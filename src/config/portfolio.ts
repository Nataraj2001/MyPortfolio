export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  highlightsHeading: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  githubUrl: string;
  demoUrl: string;
  confidentialityNote?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  designation: string;
  durationLabel: string;
  startDate: string;
  endDate: string;
  employmentNote: string;
  project: string;
  clientDomain: string;
  location: string;
  technologies: string[];
  responsibilities: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: "server" | "layout" | "database" | "wrench" | "cloud";
  skills: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location?: string;
  yearLabel: string;
  type: "Degree" | "Diploma";
}

export interface HighlightMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export const RESUME_LOCAL_FILENAME = "Nataraj_Lakkundi_Resume.pdf";

export const portfolioConfig = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000",
  personal: {
    name: "Nataraj Lakkundi",
    shortName: "Nataraj",
    initials: "NL",
    title: "Java Full Stack Developer",
    heroRoles: "Java Full Stack Developer | Software Engineer",
    tagline:
      "Building scalable applications, powerful backend systems and seamless user experiences.",
    availabilityBadge: "AVAILABLE FOR IMMEDIATE JOINING",
    employmentStatus: "Immediate Joiner",
    experienceYears: "1.6 Years",
    previousCompany: "Brillio",
    previousDesignation: "Associate Engineer",
    currentLocation: "Bangalore, India",
    preferredLocations: "PAN India",
    summary:
      "Java Full Stack Developer with 1.6 years of professional experience in developing scalable backend applications and RESTful APIs using Java, Spring Boot and React.js. Experienced in microservices architecture, SQL optimization, API integration, CI/CD pipelines and enterprise application development. Contributed to telecom domain applications and delivered performance improvements through optimized backend logic and database queries.",
  },
  contact: {
    heading: "Let's Build Something Great Together!",
    description:
      "I'm actively looking for opportunities in Java Full Stack Development, Backend Development and Software Engineering.",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "",
    linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() || "",
    githubUrl: process.env.NEXT_PUBLIC_GITHUB_URL?.trim() || "",
    resumeExternalUrl: process.env.NEXT_PUBLIC_RESUME_URL?.trim() || "",
    location: "Bangalore, India",
    preferredLocations: "PAN India",
  },
  aboutPillars: [
    {
      title: "Enterprise Application Development",
      description:
        "1.6 years of hands-on software engineering experience at Brillio building reliable, maintainable enterprise systems in Agile/Scrum teams.",
      iconName: "building" as const,
    },
    {
      title: "Performance Optimization",
      description:
        "Refined SQL queries and backend business logic in production workflows, achieving a 30% reduction in data retrieval time.",
      iconName: "gauge" as const,
    },
    {
      title: "API Integration & Microservices",
      description:
        "Designed RESTful APIs with Java & Spring Boot and connected distributed microservices cleanly via Feign Client.",
      iconName: "network" as const,
    },
    {
      title: "CI/CD & Automated Testing",
      description:
        "Contributed to continuous integration workflows, unit testing, and release readiness using Jenkins, Git, Maven, and JUnit.",
      iconName: "shieldCheck" as const,
    },
  ],
  experiences: [
    {
      id: "brillio-associate-engineer",
      company: "Brillio",
      designation: "Associate Engineer",
      durationLabel: "1.6 Years",
      // Configure exact joining & last working dates via NEXT_PUBLIC_BRILLIO_START_DATE / NEXT_PUBLIC_BRILLIO_END_DATE or edit directly below
      startDate: process.env.NEXT_PUBLIC_BRILLIO_START_DATE?.trim() || "",
      endDate: process.env.NEXT_PUBLIC_BRILLIO_END_DATE?.trim() || "",
      employmentNote: "Previous Role • Completed Tenure (Immediate Joiner)",
      project: "Site Project Management (SPM)",
      clientDomain: "Telecom",
      location: "Bangalore, India",
      technologies: [
        "Java",
        "Spring Boot",
        "React.js",
        "HTML5",
        "SQL",
        "Hibernate",
        "Feign Client",
        "Maven",
        "REST APIs",
        "Microservices",
        "Git",
        "Jenkins",
        "JUnit",
        "Postman",
        "Tomcat",
      ],
      responsibilities: [
        "Developed and maintained scalable RESTful APIs using Java and Spring Boot for telecom site management operations.",
        "Optimized SQL queries and backend logic, reducing data retrieval time by 30%.",
        "Integrated multiple microservices using Feign Client to enable seamless inter-service communication.",
        "Contributed to CI/CD pipelines and automated testing using Jenkins, Git and JUnit.",
        "Participated in Agile/Scrum activities, including daily stand-ups, sprint activities and production releases.",
      ],
    },
  ] satisfies ExperienceItem[],
  projects: [
    {
      id: "site-project-management",
      title: "Site Project Management (SPM)",
      category: "Enterprise Telecom Application",
      description:
        "An enterprise application in the telecom domain designed to support site project management operations.",
      highlightsHeading: "Key Contributions",
      highlights: [
        "Developed backend REST APIs using Java and Spring Boot.",
        "Optimized database queries and application performance.",
        "Integrated microservices using Feign Client.",
        "Contributed to automated testing and CI/CD workflows.",
      ],
      technologies: [
        "Java",
        "Spring Boot",
        "Microservices",
        "Hibernate",
        "SQL",
        "Feign Client",
        "Jenkins",
        "JUnit",
      ],
      image: "/images/projects/spm-preview.svg",
      imageAlt:
        "Site Project Management microservices and telecom workflow visual preview",
      githubUrl: process.env.NEXT_PUBLIC_SPM_GITHUB_URL?.trim() || "",
      demoUrl: process.env.NEXT_PUBLIC_SPM_DEMO_URL?.trim() || "",
      confidentialityNote:
        "Enterprise project summary kept high-level to respect client confidentiality.",
    },
    {
      id: "loan-management-system",
      title: "Loan Management System",
      category: "Full Stack Web Application",
      description:
        "A full stack loan management application that supports employee operations, loan processing workflows and ticket tracking.",
      highlightsHeading: "Key Features",
      highlights: [
        "Role-Based Access Control (RBAC).",
        "Authentication and authorization.",
        "Employee management.",
        "Dashboard and reporting.",
        "Ticket tracking.",
        "First-login password change functionality.",
        "Responsive user interface.",
      ],
      technologies: [
        "Java",
        "Spring Boot",
        "React.js",
        "MySQL",
        "REST APIs",
        "Maven",
        "Git",
      ],
      image: "/images/projects/loan-preview.svg",
      imageAlt:
        "Loan Management System role-based dashboard and ticket tracking visual preview",
      githubUrl: process.env.NEXT_PUBLIC_LOAN_GITHUB_URL?.trim() || "",
      demoUrl: process.env.NEXT_PUBLIC_LOAN_DEMO_URL?.trim() || "",
    },
  ] satisfies ProjectItem[],
  skillCategories: [
    {
      id: "backend",
      title: "Backend",
      subtitle: "Server-side architecture & APIs",
      iconName: "server",
      skills: ["Java", "Spring Boot", "REST APIs", "Microservices", "Hibernate"],
    },
    {
      id: "frontend",
      title: "Frontend",
      subtitle: "Responsive interfaces & UI logic",
      iconName: "layout",
      skills: ["React.js", "JavaScript", "HTML5", "CSS3"],
    },
    {
      id: "database",
      title: "Database",
      subtitle: "Relational & NoSQL persistence",
      iconName: "database",
      skills: ["MySQL", "SQL", "MongoDB"],
    },
    {
      id: "tools",
      title: "Tools",
      subtitle: "Build, testing, CI/CD & runtime",
      iconName: "wrench",
      skills: ["Git", "GitHub", "Jenkins", "Maven", "Postman", "JUnit", "Tomcat"],
    },
    {
      id: "cloud-additional",
      title: "Cloud & Additional",
      subtitle: "Cloud ecosystem & secondary stack",
      iconName: "cloud",
      skills: ["AWS", "Python", "Django"],
    },
  ] satisfies SkillCategory[],
  education: [
    {
      id: "be-ise",
      degree: "Bachelor of Engineering",
      field: "Information Science and Engineering",
      institution: "Vidyavardhaka College of Engineering",
      yearLabel: "Graduation Year: 2024",
      type: "Degree",
    },
    {
      id: "diploma-jss",
      degree: "Diploma",
      field: "Technical Education",
      institution: "JSS K H Kabbur Institute of Technology, Dharwad",
      location: "Dharwad, Karnataka",
      yearLabel: "Completed prior to B.E.",
      type: "Diploma",
    },
  ] satisfies EducationItem[],
  highlights: [
    {
      id: "exp-1-6",
      value: "1.6 Years",
      label: "Professional Experience",
      detail:
        "Production software engineering experience delivering full stack enterprise modules at Brillio.",
    },
    {
      id: "perf-30",
      value: "30% Faster",
      label: "Data Retrieval Time",
      detail:
        "Achieved measurable latency improvements through SQL query tuning and backend logic optimization.",
    },
    {
      id: "enterprise",
      value: "Enterprise",
      label: "Application Development",
      detail:
        "Contributed to mission-aligned telecom domain software within structured Agile/Scrum sprints.",
    },
    {
      id: "microservices",
      value: "REST & Feign",
      label: "Microservices Integration",
      detail:
        "Built Spring Boot RESTful services and integrated inter-service communication with Feign Client.",
    },
    {
      id: "cicd",
      value: "CI/CD & QA",
      label: "Automated Testing Exposure",
      detail:
        "Hands-on contribution to Jenkins pipelines, Git workflows, Postman validation, and JUnit testing.",
    },
  ] satisfies HighlightMetric[],
} as const;

export const navSections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;
