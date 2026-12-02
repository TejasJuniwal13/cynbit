
export type CaseStudyCategory =
  | "Software Development"
  | "Cloud Strategy"
  | "Digital Marketing";

export type CaseStudy = {
  slug: string;
  client: string;
  category: CaseStudyCategory;
  title: string;
  description: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "wizhealth-ai-diagnostic-triage",
    client: "WizHealth",
    category: "Software Development",
    title: "AI Diagnostic Triage: Enhancing Medical Efficiency",
    description:
      "Exploring how AI-powered diagnostic triage can support healthcare workflows and improve the efficiency of medical assessment.",
  },
  {
    slug: "pragya-healths-iot-patient-monitoring",
    client: "Pragya Healths",
    category: "Software Development",
    title: "IoT Remote Patient Monitoring for Rural Health",
    description:
      "A connected healthcare approach using IoT technology to support remote patient monitoring and access to health information.",
  },
  {
    slug: "wild-basil-food-transparency",
    client: "Wild Basil",
    category: "Software Development",
    title: "Blockchain-Lite Transparency for Sustainable Food",
    description:
      "Exploring digital traceability and transparent information flows across sustainable food supply chains.",
  },
  {
    slug: "sofiasa-legacy-erp-modernization",
    client: "Sofiasa",
    category: "Software Development",
    title: "Modernizing Legacy ERP for the Digital Era",
    description:
      "A modernization initiative focused on bringing legacy enterprise resource planning systems into a more adaptable digital environment.",
  },
  {
    slug: "econtentprep-adaptive-learning",
    client: "EContentPrep",
    category: "Software Development",
    title: "AI-Driven Adaptive Learning Pathways for EdTech",
    description:
      "An adaptive learning concept that uses AI to support more personalized digital learning experiences.",
  },
  {
    slug: "cloudy-tales-collaborative-engine",
    client: "Cloudy Tales",
    category: "Cloud Strategy",
    title: "Real-time Collaborative Engine for Digital Storytellers",
    description:
      "A cloud-oriented collaboration platform concept designed around real-time creative workflows.",
  },
  {
    slug: "urban-wardrobe-ar-virtual-try-on",
    client: "Urban Wardrobe",
    category: "Software Development",
    title: "AR Virtual Try-On: Redefining the Fashion Experience",
    description:
      "An augmented reality shopping experience designed to bring virtual product try-ons into digital fashion retail.",
  },
  {
    slug: "evento-real-time-ticketing",
    client: "Evento",
    category: "Software Development",
    title: "Scaling Real-time Ticketing for Major Entertainment",
    description:
      "A ticketing platform initiative focused on real-time interactions and the demands of entertainment events.",
  },
  {
    slug: "marketing-addict-campaign-optimization",
    client: "Marketing Addict",
    category: "Digital Marketing",
    title: "AI-Powered Campaign Optimization for Global Marketing",
    description:
      "An AI-led marketing initiative exploring campaign optimization and more informed digital marketing decisions.",
  },
  {
    slug: "elitevogue-headless-commerce",
    client: "EliteVogue",
    category: "Software Development",
    title: "Next-Gen Headless Commerce for Global Fashion",
    description:
      "A headless commerce approach designed to give fashion retail experiences greater flexibility across digital channels.",
  },
  {
    slug: "trendmart-local-seo-growth",
    client: "TrendMart",
    category: "Digital Marketing",
    title: "Hyper-local SEO Strategy for Retail Growth",
    description:
      "A local search strategy focused on improving discoverability for a retail business across relevant geographic markets.",
  },
  {
    slug: "careplus-health-cloud-migration",
    client: "CarePlus Health",
    category: "Cloud Strategy",
    title: "Migrating Critical Health Data to the Cloud",
    description:
      "A cloud migration initiative centered on moving critical healthcare data while prioritizing service continuity.",
  },
  {
    slug: "globalpay-cross-border-payments",
    client: "GlobalPay",
    category: "Software Development",
    title: "Revolutionizing Cross-border Payments",
    description:
      "A digital payments initiative focused on making cross-border payment experiences more accessible and scalable.",
  },
];

export const caseStudyCategories = [
  "All Success Stories",
  "Software Development",
  "Cloud Strategy",
  "Digital Marketing",
] as const;
