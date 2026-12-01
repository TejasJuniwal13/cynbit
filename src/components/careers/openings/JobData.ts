
export type Job = {
  id: string;
  title: string;
  category: "Engineering" | "Business" | "Marketing";
  type: "Internship" | "Full-time";
  team: string;
  location: string;
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
};

export const jobs: Job[] = [
  // INTERNSHIPS — BUSINESS
  {
    id: "hr-talent-intern",
    title: "HR & Talent Acquisition Intern",
    category: "Business",
    type: "Internship",
    team: "People & Culture",
    location: "Remote / Jaipur",
    experience: "Fresher",
    description:
      "Help us build the team behind Cynbit by supporting recruitment, candidate communication and people operations.",
    responsibilities: [
      "Support candidate sourcing and recruitment coordination.",
      "Assist with interview scheduling and candidate communication.",
      "Help improve onboarding and people operations.",
    ],
    requirements: [
      "Strong communication and organisational skills.",
      "Interest in recruitment and people operations.",
      "Ability to work independently and follow through.",
    ],
  },
  {
    id: "business-development-intern",
    title: "Business Development Intern",
    category: "Business",
    type: "Internship",
    team: "Business Development",
    location: "Remote / Jaipur",
    experience: "Fresher",
    description:
      "Support client outreach, market research and business development initiatives.",
    responsibilities: [
      "Research potential clients and target industries.",
      "Support outreach and lead generation.",
      "Assist with maintaining client and prospect information.",
    ],
    requirements: [
      "Good written and verbal communication.",
      "Interest in technology businesses and sales.",
      "Comfort with research and professional outreach.",
    ],
  },

  // INTERNSHIPS — MARKETING
  {
    id: "campus-ambassador",
    title: "Campus Ambassador / Campus Relations Intern",
    category: "Marketing",
    type: "Internship",
    team: "Community & Partnerships",
    location: "Remote / Jaipur",
    experience: "Fresher",
    description:
      "Build connections between Cynbit and student communities, colleges and emerging talent.",
    responsibilities: [
      "Build relationships with college communities.",
      "Coordinate campus initiatives and activities.",
      "Help communicate Cynbit opportunities to students.",
    ],
    requirements: [
      "Active involvement in student communities.",
      "Strong communication and networking skills.",
      "Self-motivation and initiative.",
    ],
  },
  {
    id: "social-media-intern",
    title: "Social Media & Brand Intern",
    category: "Marketing",
    type: "Internship",
    team: "Brand & Communications",
    location: "Remote / Jaipur",
    experience: "Fresher",
    description:
      "Help shape Cynbit's digital presence through creative content and community engagement.",
    responsibilities: [
      "Assist with social media planning and publishing.",
      "Research content ideas and industry trends.",
      "Support brand communication and engagement.",
    ],
    requirements: [
      "Interest in social media and digital branding.",
      "Good writing and creative thinking.",
      "Familiarity with major social platforms.",
    ],
  },
  {
    id: "content-marketing-intern",
    title: "Content Marketing Intern",
    category: "Marketing",
    type: "Internship",
    team: "Content & Strategy",
    location: "Remote / Jaipur",
    experience: "Fresher",
    description:
      "Create clear, useful content that communicates our products, ideas and technical expertise.",
    responsibilities: [
      "Research and draft blogs, articles and website content.",
      "Support content calendars and campaign planning.",
      "Translate technical topics into accessible content.",
    ],
    requirements: [
      "Strong writing and research skills.",
      "Interest in technology and business.",
      "Attention to detail and willingness to learn.",
    ],
  },
  {
    id: "growth-marketing-intern",
    title: "Growth Marketing Intern",
    category: "Marketing",
    type: "Internship",
    team: "Growth",
    location: "Remote / Jaipur",
    experience: "Fresher",
    description:
      "Explore growth opportunities and support experiments across acquisition and engagement channels.",
    responsibilities: [
      "Research audiences and acquisition channels.",
      "Assist with campaign execution and tracking.",
      "Analyse performance and identify improvement areas.",
    ],
    requirements: [
      "Interest in growth, analytics and marketing.",
      "Analytical thinking and curiosity.",
      "Comfort working with data and experiments.",
    ],
  },
  {
    id: "digital-marketing-intern",
    title: "Digital Marketing Intern",
    category: "Marketing",
    type: "Internship",
    team: "Digital Marketing",
    location: "Remote / Jaipur",
    experience: "Fresher",
    description:
      "Support digital campaigns and strengthen Cynbit's online visibility.",
    responsibilities: [
      "Assist with digital marketing campaigns.",
      "Research SEO and online visibility opportunities.",
      "Track campaign performance and prepare reports.",
    ],
    requirements: [
      "Interest in digital marketing and SEO.",
      "Basic analytical and communication skills.",
      "Willingness to experiment and learn.",
    ],
  },

  // INTERNSHIPS — ENGINEERING
  {
    id: "qa-testing-intern",
    title: "QA Testing Intern",
    category: "Engineering",
    type: "Internship",
    team: "Quality Engineering",
    location: "Remote / Jaipur",
    experience: "Fresher",
    description:
      "Help ensure our software products are reliable, intuitive and ready for real-world use.",
    responsibilities: [
      "Test application workflows and identify defects.",
      "Write clear bug reports and reproduction steps.",
      "Work with developers to verify fixes.",
    ],
    requirements: [
      "Understanding of web application basics.",
      "Attention to detail and logical thinking.",
      "Interest in software quality and testing.",
    ],
  },
  {
    id: "ui-ux-design-intern",
    title: "UI/UX Design Intern",
    category: "Engineering",
    type: "Internship",
    team: "Product Design",
    location: "Remote / Jaipur",
    experience: "Fresher",
    description:
      "Turn complex workflows into intuitive, accessible and thoughtful digital experiences.",
    responsibilities: [
      "Assist with wireframes and interface design.",
      "Create prototypes and explore user journeys.",
      "Collaborate with engineering on design handoffs.",
    ],
    requirements: [
      "Understanding of UI/UX fundamentals.",
      "Familiarity with Figma or similar tools.",
      "A portfolio demonstrating design thinking.",
    ],
  },
  {
    id: "backend-developer-intern",
    title: "Backend Developer Intern",
    category: "Engineering",
    type: "Internship",
    team: "Core Engineering",
    location: "Remote / Jaipur",
    experience: "Fresher",
    description:
      "Build the backend systems, APIs and data foundations behind scalable software products.",
    responsibilities: [
      "Develop and maintain backend APIs.",
      "Work with databases and application logic.",
      "Collaborate on debugging, testing and performance.",
    ],
    requirements: [
      "Knowledge of at least one backend language.",
      "Understanding of APIs and databases.",
      "Problem-solving ability and willingness to learn.",
    ],
  },
  {
    id: "ai-ml-engineer-intern",
    title: "AI/ML Engineer Intern",
    category: "Engineering",
    type: "Internship",
    team: "AI Engineering",
    location: "Remote / Jaipur",
    experience: "Fresher",
    description:
      "Explore AI-powered systems, intelligent automation and practical machine learning applications.",
    responsibilities: [
      "Assist with AI/ML prototypes and experiments.",
      "Explore model integration and evaluation.",
      "Collaborate on AI-powered product features.",
    ],
    requirements: [
      "Python fundamentals and basic programming skills.",
      "Interest in machine learning and AI.",
      "Understanding of basic ML concepts is beneficial.",
    ],
  },
  {
    id: "fullstack-developer-intern",
    title: "Full Stack Developer Intern",
    category: "Engineering",
    type: "Internship",
    team: "Product Engineering",
    location: "Remote / Jaipur",
    experience: "Fresher",
    description:
      "Build end-to-end product experiences across frontend interfaces, backend services and databases.",
    responsibilities: [
      "Develop responsive frontend experiences.",
      "Integrate APIs and backend functionality.",
      "Contribute to testing and product improvements.",
    ],
    requirements: [
      "Knowledge of HTML, CSS and JavaScript.",
      "Familiarity with React or Next.js is beneficial.",
      "Understanding of APIs and Git.",
    ],
  },

  // FULL-TIME — BUSINESS
  {
    id: "business-development-executive",
    title: "Business Development Executive",
    category: "Business",
    type: "Full-time",
    team: "Growth Team",
    location: "Remote / Jaipur",
    experience: "Sales / Client Acquisition",
    description:
      "Build client relationships and identify business opportunities for Cynbit's technology services.",
    responsibilities: [
      "Identify and qualify potential clients.",
      "Manage outreach and business conversations.",
      "Support proposals and client acquisition.",
    ],
    requirements: [
      "Experience in sales or client acquisition.",
      "Strong communication and negotiation skills.",
      "Understanding of B2B business development.",
    ],
  },

  // FULL-TIME — MARKETING
  {
    id: "content-strategist",
    title: "Content Strategist",
    category: "Marketing",
    type: "Full-time",
    team: "Growth Team",
    location: "Remote / Jaipur",
    experience: "Content + SEO strategy",
    description:
      "Develop content strategies that strengthen brand positioning and generate meaningful engagement.",
    responsibilities: [
      "Develop content and SEO strategies.",
      "Plan editorial calendars and campaigns.",
      "Measure content performance and improve results.",
    ],
    requirements: [
      "Experience in content creation or strategy.",
      "Understanding of SEO fundamentals.",
      "Strong writing and research skills.",
    ],
  },
  {
    id: "growth-manager",
    title: "Growth Manager",
    category: "Marketing",
    type: "Full-time",
    team: "Growth Team",
    location: "Remote / Jaipur",
    experience: "Lead generation and growth",
    description:
      "Own growth initiatives across lead generation, acquisition channels and campaign performance.",
    responsibilities: [
      "Develop and execute growth strategies.",
      "Manage lead generation initiatives.",
      "Track metrics and optimise acquisition funnels.",
    ],
    requirements: [
      "Experience in growth or performance marketing.",
      "Analytical and strategic thinking.",
      "Ability to manage campaigns and initiatives.",
    ],
  },
  {
    id: "marketing-executive",
    title: "Marketing Executive",
    category: "Marketing",
    type: "Full-time",
    team: "Growth Team",
    location: "Remote / Jaipur",
    experience: "1–2 Years",
    description:
      "Help drive brand visibility and execute marketing initiatives across digital channels.",
    responsibilities: [
      "Execute marketing campaigns and activities.",
      "Coordinate brand and promotional initiatives.",
      "Monitor campaign results and prepare reports.",
    ],
    requirements: [
      "1–2 years of relevant experience.",
      "Understanding of digital marketing channels.",
      "Strong communication and execution skills.",
    ],
  },

  // FULL-TIME — ENGINEERING
  {
    id: "devops-cloud-engineer",
    title: "DevOps / Cloud Engineer",
    category: "Engineering",
    type: "Full-time",
    team: "Core Engineering",
    location: "Remote / Jaipur",
    experience: "AWS, Docker and CI/CD",
    description:
      "Build and maintain reliable cloud infrastructure and deployment workflows.",
    responsibilities: [
      "Manage cloud infrastructure and deployments.",
      "Build and maintain CI/CD pipelines.",
      "Improve monitoring, reliability and security.",
    ],
    requirements: [
      "Experience with AWS or another cloud platform.",
      "Knowledge of Docker and deployment pipelines.",
      "Understanding of Linux and networking.",
    ],
  },
  {
    id: "backend-developer",
    title: "Backend Developer",
    category: "Engineering",
    type: "Full-time",
    team: "Core Engineering",
    location: "Remote / Jaipur",
    experience: "1–3 Years",
    description:
      "Design and build reliable backend services, APIs and data systems for modern applications.",
    responsibilities: [
      "Design and implement backend APIs.",
      "Build database models and application services.",
      "Improve performance, reliability and maintainability.",
    ],
    requirements: [
      "1–3 years of backend development experience.",
      "Strong understanding of APIs and databases.",
      "Knowledge of backend architecture and debugging.",
    ],
  },
  {
    id: "ai-engineer",
    title: "AI Engineer",
    category: "Engineering",
    type: "Full-time",
    team: "Core Engineering",
    location: "Remote / Jaipur",
    experience: "1–3 Years",
    description:
      "Develop practical AI systems, intelligent workflows and autonomous agent experiences.",
    responsibilities: [
      "Build and integrate AI-powered systems.",
      "Work with LLMs, APIs and evaluation workflows.",
      "Improve the reliability of AI product experiences.",
    ],
    requirements: [
      "1–3 years of relevant engineering experience.",
      "Python and API development experience.",
      "Understanding of LLMs or machine learning systems.",
    ],
  },
  {
    id: "fullstack-developer",
    title: "Full Stack Developer",
    category: "Engineering",
    type: "Full-time",
    team: "Core Engineering",
    location: "Remote / Jaipur",
    experience: "1–3 Years",
    description:
      "Architect and develop complete digital products across frontend, backend and data layers.",
    responsibilities: [
      "Build and maintain full-stack applications.",
      "Design frontend experiences and backend integrations.",
      "Contribute to architecture and code quality.",
    ],
    requirements: [
      "1–3 years of full-stack development experience.",
      "Experience with modern frontend frameworks.",
      "Understanding of APIs, databases and deployment.",
    ],
  },
];
