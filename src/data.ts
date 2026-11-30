import { ExperienceItem, ProjectItem, MosaicItem, CertificationItem, StatItem } from './types';

export const JOSH_BIO = {
  name: "Vishal Kumar",
  role: "Web & Software Developer",
  headline: "Web Developer | Software Developer | React.js | Node.js | MERN Stack | Building Modern Websites & Custom Software Solutions | Open to Freelance Projects",
  tagline: "Building modern websites, AI-powered applications, and custom software solutions with React.js, Node.js, and the MERN Stack.",
  location: "Kanpur Nagar, Uttar Pradesh, India",
  email: "vishalcse340@gmail.com",
  phone: "+91 7905239681",
  whatsapp: "https://wa.me/918279688358",
  github: "https://github.com/Vishalkumar79052",
  linkedin: "https://www.linkedin.com/in/vishal-kumar-79052v/",
  facebook: "https://www.facebook.com/profile.php?id=100075959205667",
  instagram: "https://www.instagram.com/kushawahav870?igsh=Z3Awc3IwcmVnaXBq",
  aboutParagraphs: [
    "I am an AI & Full-Stack Developer and a Computer Science & Engineering undergraduate at Roorkee Institute of Technology. Passionate about building highly interactive and modern web applications, I specialize in full-stack engineering and intelligent software workflows. My technical foundations span robust data structures, algorithms, and modular design patterns.",
    "My development stack centers around MongoDB, Express.js, React, and Node.js (MERN), as well as SQL and Java. I build and launch practical applications like my AI-based mock interview platform, which features real-time question generation with automated PDF reports, and robust scheduling utilities. I also completed virtual web development internships with Shadowfox and CodSoft, where I built responsive layouts and optimized user flows.",
    "Driven by continuous growth, I hold credentials like the Oracle AI Foundation Associate and Python training from IIT Bombay. Whether refining scalable schemas or crafting high-contrast custom layouts, I am committed to writing clean, high-performance code."
  ]
};

export const JOSH_STATS: StatItem[] = [
  { value: "7.0", label: "B.Tech CGPA" },
  { value: "10+", label: "Build Projects" },
  { value: "20+", label: "Certifications" }
];

export const ALL_EXPERIENCES: ExperienceItem[] = [
  {
    id: "codesphere-2026-hackathon",
    period: "March 2026",
    role: "2nd Place Winner — CodeSphere 2026 Hackathon",
    company: "ACIC SGTU and SGT University",
    location: "Gurugram, India",
    type: "36-Hour Hackathon",
    badge: "2nd Place Winner",
    featured: true,
    description:
      "Secured 2nd place among participating teams at the 36-hour CodeSphere 2026 Hackathon by developing Civix, a civic-tech web platform addressing real-world community challenges.",
    highlights: [
      "Secured 2nd place among participating teams at the 36-hour CodeSphere 2026 Hackathon.",
      "Collaborated with a team of five members named Shadow Fighter.",
      "Developed Civix, a civic-tech web platform focused on addressing real-world community challenges through technology.",
      "Worked on rapid prototyping, full-stack web development, problem-solving and project presentation.",
      "Demonstrated teamwork and agile development practices under strict time constraints."
    ],
    technologies: ["Full-Stack Web Development", "Rapid Prototyping", "Agile Practices"]
  },
  {
    id: "shadowfox-internship",
    period: "1 Month",
    role: "Web Development Intern",
    company: "ShadowFox",
    type: "Virtual Internship",
    description:
      "Completed a one-month virtual internship in web development focused on responsive layouts and interactive user experiences.",
    highlights: [
      "Completed a one-month virtual internship in web development.",
      "Built responsive web layouts and optimized user flows.",
      "Implemented interactive JavaScript interfaces using collaborative version control workflows."
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Responsive UI"]
  },
  {
    id: "codsoft-internship",
    period: "1 Month",
    role: "Web Development Intern",
    company: "CodSoft",
    type: "Virtual Internship",
    description:
      "Completed a one-month virtual internship in web development focused on building responsive pages, web utilities, and client-side state persistence.",
    highlights: [
      "Completed a one-month virtual internship in web development.",
      "Built responsive web layouts, page widgets, and web utilities.",
      "Integrated user state persistence through native browser local storage."
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Local Storage"]
  }
];

export const ALL_PROJECTS: ProjectItem[] = [
  {
    id: "ai-interview-project",
    title: "AI Mock Interview Platform",
    description:
      "Developed an AI-based mock interview platform to help users practice and improve interview skills.",
    features: [
      "Real-time interview question generation.",
      "Answer analysis and performance feedback.",
      "PDF report generation and download.",
      "Responsive full-stack application."
    ],
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "JWT",
      "Firebase",
      "Redux Toolkit",
      "OpenAI GPT-4o-mini",
      "Razorpay",
      "PDF.js"
    ],
    projectType: "Full-Stack AI Application",
    iconName: "message-square",
    featured: true,
    githubUrl: "https://github.com/Vishalkumar79052/AI_mearnProject",
    liveUrl: "https://ai-mearnproject-3.onrender.com/"
  },
  {
    id: "jewellery-ecommerce-store",
    title: "Jewellery E-Commerce Store",
    description:
      "Developed a full-stack jewellery e-commerce platform to showcase and manage jewellery products online.",
    features: [
      "Product management.",
      "Shopping cart.",
      "Customer management.",
      "Order processing.",
      "Responsive desktop and mobile interfaces.",
      "REST API integration with MongoDB."
    ],
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB"
    ],
    projectType: "Full-Stack E-Commerce",
    iconName: "shopping-bag",
    githubUrl: "https://github.com/Vishalkumar79052/my_personal_vishaljwellery-store"
  },
  {
    id: "personal-portfolio-website",
    title: "Personal Portfolio Website",
    description:
      "Developed a responsive personal portfolio website to showcase professional skills, projects, and career achievements.",
    features: [
      "Personal introduction.",
      "Technical skills.",
      "Project highlights.",
      "Contact information.",
      "Social media and GitHub integration.",
      "Responsive modern UI."
    ],
    technologies: ["HTML", "CSS", "JavaScript", "React.js"],
    projectType: "Frontend Web Application",
    iconName: "layout",
    githubUrl: "https://github.com/Vishalkumar79052/personal-portfolio_vishalkumar_79052",
    liveUrl: "https://vishalkumar.dpdns.org/"
  },
  {
    id: "todo-list-app",
    title: "To-Do List Application",
    description:
      "Developed a task management application with features like task creation, deletion, and scheduling.",
    features: [
      "Task creation.",
      "Task deletion.",
      "Task scheduling.",
      "Interactive task tracking."
    ],
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    projectType: "Frontend Application",
    iconName: "check-square",
    githubUrl: "https://github.com/Vishalkumar79052/My-to-do-app"
  }
];

export const MOSAIC_PROJECTS: MosaicItem[] = [
  {
    id: "vektor",
    title: "Vektor - Semantic Vector Sandbox",
    subtitle: "(Embeddings & Math)",
    description: "A mathematical sandbox built for visualizing vector multipliers, matrix transformations, and measuring semantic similarity between natural language coordinate vectors.",
    technologies: ["React", "TypeScript", "Linear Algebra", "Vector Math"],
    link: "#sandbox",
    imageAlt: "Semantic Similarity vector projection sandbox"
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "codesphere-2nd-place",
    name: "2nd Position - CodeSphere 36-Hour Hackathon",
    issuer: "ACIC SGTU Community Innovation Centre",
    iconName: "award"
  },
  {
    id: "codesphere-participation",
    name: "CodeSphere 36-Hour Hackathon Participant",
    issuer: "ACIC SGTU Community Innovation Centre",
    iconName: "award"
  },
  {
    id: "infosys-arduino",
    name: "Arduino Serial Communication",
    issuer: "Infosys Springboard",
    iconName: "award"
  },
  {
    id: "adya-buildathon",
    name: "AI Buildathon Hackathon",
    issuer: "Adya AI Launch Lab",
    iconName: "award"
  },
  {
    id: "unstop-hackdays",
    name: "HackDays Participation (Team Shadow Fighter)",
    issuer: "Galgotias College (Unstop)",
    iconName: "award"
  },
  {
    id: "oracle-ai",
    name: "Oracle AI Foundation Associate",
    issuer: "Oracle & OCI",
    iconName: "award"
  },
  {
    id: "shadowfox-internship",
    name: "Web Development Internship Certificate",
    issuer: "Shadowfox",
    iconName: "award"
  },
  {
    id: "codsoft-internship",
    name: "Web Development Virtual Internship",
    issuer: "CodSoft",
    iconName: "award"
  },
  {
    id: "python-iit-bombay",
    name: "Python 3.4.3 Training Certificate",
    issuer: "IIT Bombay",
    iconName: "award"
  },
  {
    id: "mongodb-students",
    name: "Introduction to MongoDB Program",
    issuer: "MongoDB for Students",
    iconName: "award"
  }
];
