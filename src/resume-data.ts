interface CoreSkillSection {
  label: string;
  items: string[];
  highlighted: string[];
  compact: { omit: string[]; append: string[]; highlighted: string[] };
}

// Canonical skill labels and presentation order. Compact selectors preserve
// the intentionally shorter one-page selection without a second skill catalog.
const coreSkillSections: CoreSkillSection[] = [
  {
    label: "Languages",
    items: ["JavaScript", "Python", "Go", "TypeScript", "SQL"],
    highlighted: ["JavaScript", "Python", "Go", "TypeScript"],
    compact: { omit: [], append: ["Node.js"], highlighted: ["JavaScript", "Python", "Go", "Node.js"] },
  },
  {
    label: "Backend",
    items: ["Node.js", "Express", "FastAPI", "Flask", "Gin", "Django", "Nginx"],
    highlighted: ["Express", "FastAPI", "Flask"],
    compact: { omit: ["Node.js", "Nginx"], append: [], highlighted: ["Express", "FastAPI", "Flask"] },
  },
  {
    label: "Infra",
    items: ["AWS", "Docker", "Kubernetes", "Terraform", "Linux", "Argo", "Kafka"],
    highlighted: ["AWS", "Docker", "Kubernetes"],
    compact: { omit: ["Kafka"], append: [], highlighted: ["AWS", "Docker", "Kubernetes"] },
  },
  {
    label: "Data",
    items: ["PostgreSQL", "DynamoDB", "MongoDB", "Redis", "MySQL", "GraphQL"],
    highlighted: ["PostgreSQL", "DynamoDB", "MongoDB", "Redis", "MySQL"],
    compact: { omit: ["GraphQL"], append: [], highlighted: ["PostgreSQL", "DynamoDB", "MongoDB", "Redis"] },
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "HTML", "CSS", "Tailwind", "WebSockets", "SSE"],
    highlighted: ["React", "Next.js", "HTML", "CSS"],
    compact: { omit: ["SSE"], append: [], highlighted: ["React", "Next.js"] },
  },
  {
    label: "AI & ML",
    items: ["LLMs", "Claude API", "Codex", "Gemini", "Cursor", "DeepSeek", "Prompt Eng.", "Instructor", "LangChain", "RAG", "MLOps", "PyTorch", "Scikit-Learn"],
    highlighted: ["LLMs", "Claude API", "Prompt Eng."],
    compact: { omit: ["Codex", "Gemini", "Cursor", "DeepSeek", "Instructor", "MLOps", "Scikit-Learn"], append: ["TensorFlow"], highlighted: ["LLMs", "Claude API", "Prompt Eng."] },
  },
  {
    label: "Practices",
    items: ["API Design", "System Design", "CI/CD", "TDD", "GitOps", "Microservices", "CQRS", "Event-Driven", "Serverless"],
    highlighted: ["API Design"],
    compact: { omit: ["GitOps", "CQRS", "Event-Driven"], append: [], highlighted: ["API Design"] },
  },
];

const additionalSkillSections = [
  { label: "Libraries", items: ["SQLAlchemy", "GORM", "Prisma", "Pydantic", "Axios", "Socket.io", "Pandas", "NumPy", "Boto3", "Jest"] },
  { label: "Services", items: ["Stripe", "PayPal", "HyperWallet", "Twilio", "Algolia", "CloudSearch", "Contentful", "Sentry", "Datadog", "Shopify", "Squarespace", "Stytch"] },
  { label: "Cloud", items: ["EC2", "S3", "SQS", "Lambda", "SNS", "SES", "Secrets Mgr", "EKS", "ECS", "ECR", "Step Functions", "WAF", "CloudFront", "CodeDeploy", "Terraform Cloud", "GitHub Actions"] },
  { label: "Additional Skills", items: ["Distributed Systems", "Docker Compose", "Prometheus", "Grafana", "OpenAPI", "OAuth", "Git", "Playwright", "Pytest", "FFMPEG", "TensorFlow", "NLP"] },
];

export const compactSkillSections = coreSkillSections.map(section => ({
  label: section.label,
  items: section.items.filter(name => !section.compact.omit.includes(name)).concat(section.compact.append),
  highlighted: section.compact.highlighted,
}));

// Existing batch configurations use these older names for canonical labels.
export function normalizeSkillName(name: string): string {
  if (name === "Node") return "Node.js";
  if (name === "Claude") return "Claude API";
  return name;
}

export const resumeData = {
  name: "Weylin Wagnon",
  title: "Senior Software Engineer | Applied AI & LLM Systems | Backend & Fullstack",
  tagline: "Let's build big, bold things, but let's never forget who we build them for",
  contact: {
    linkedin: "linkedin.com/in/weylin-wagnon",
    email: "weylinwagnon@gmail.com",
    github: "github.com/waggertron",
    portfolio: "waggertron.github.io/weylin",
    blog: "tinyurl.com/here-be-dragons",
    location: "Los Angeles, CA",
    phone: "(310) 855 4382",
  },
  skills: {
    core: coreSkillSections,
    additional: additionalSkillSections,
  },
  experience: [
    {
      company: "Syntrologie AI",
      description: "AI-powered commerce platform that helps brands personalize storefronts with conversational shopping assistants and product pages tailored to shopper intent.",
      role: "Senior Software Engineer",
      date: "2025 \u2013 Present",
      bullets: [
        "Reduced LLM response errors in website DOM analysis by implementing structured extraction with ~~Instructor and Pydantic~~, validating outputs against reusable data models for downstream services",
        "Added integration and component tests for embedding-provider boundaries and Redis wiki caching, covering AI data dependencies and recovery behavior to catch regressions during rapid AI-assisted development",
        "Implemented ~~end-to-end CI/CD and infrastructure as code~~ with Terraform, GitHub Actions, Docker, Kubernetes, and Argo CD, automating provisioning and deployments with rollout and health checks to support rapid AI-assisted development while maintaining production reliability",
        "Moved workflow analysis and segment generation into ~~Redis/RQ background workers~~, connecting FastAPI endpoints and frontend result retrieval for asynchronous processing",
        "Built live analysis progress updates with FastAPI Server-Sent Events and React, giving users visibility into long-running processing workflows",
        "Established shared contracts and access controls across Next.js and FastAPI, automating TypeScript generation from OpenAPI in CI and enforcing role-based API permissions with regression coverage",
      ],
    },
    {
      company: "Coinbase (Contract)",
      role: "Senior Software Engineer, Content",
      date: "2024",
      bullets: [
        "Reduced annual operating costs by over ~~$100k~~ by simplifying content models shared across business units, editorial teams, localization workflows, and partner integrations",
        "Automated hundreds of manual content workflows with a content model management system supporting scripted migrations, schema validation, rollback, and scheduled deployments",
        "Coordinated cache and firewall replacement across active teams with phased rollout and real-time monitoring, maintaining zero downtime during peak traffic",
      ],
    },
    {
      company: "Nivelo",
      role: "Senior Software Engineer, Backend",
      date: "2023",
      bullets: [
        "Supported ~~$1B+/month~~ in payroll processing by upgrading core APIs for transaction validation, disbursement, and compliance reporting",
        "Designed an application framework to modernize a legacy monolith incrementally, separating services behind shared contracts and versioned interfaces for independent deployment",
        "Established a senior-junior mentorship program with regular code reviews and quarterly goals to support engineers' technical growth",
      ],
    },
    {
      company: "One Finance",
      role: "Senior Software Engineer, Platform",
      date: "2021 \u2013 2022",
      bullets: [
        "Prevented over ~~$40k/week~~ in fraud losses by implementing a real-time machine learning scoring API with TensorFlow, Python, and Flask to flag suspicious transactions",
        "Built and maintained ~~Kubernetes infrastructure with Terraform and Argo GitOps~~ for CI/CD, supporting automated rollbacks and canary deployments",
        "Mitigated credential stuffing with a Go service integrating AWS WAF, Lambda, and Redis for rate limiting, IP reputation scoring, and automated threat blocking",
      ],
    },
    {
      company: "Whip Media",
      role: "Backend Engineer",
      date: "2019 \u2013 2021",
      bullets: [
        "Led development of the public TVDB v4 API serving ~~30B+ requests/month~~, preserving compatibility with v2 and v3 integrations and partner applications",
        "Built distributed search and indexing workflows with SQS, SNS, CloudSearch, and Algolia, supporting real-time updates, ranking, and synonym expansion",
        "Automated media keyframe extraction with FFMPEG and DynamoDB, integrating acquisition pipelines across upstream providers and content formats",
        "Decomposed two core monoliths into independently deployable microservices with shared contracts and horizontal scaling",
      ],
    },
    {
      company: "Bitmob",
      role: "Lead Engineer, Fullstack",
      date: "2018 \u2013 2019",
      bullets: [
        "Led full-stack development of a software contracting marketplace from inception to a ~~$4M valuation~~ at exit, using React, Node.js, Express, PostgreSQL, and AWS Lambda",
        "Built a unified contractor payment system integrating HyperWallet, Stripe, and PayPal, with automated reconciliation and transaction reporting",
        "Orchestrated long-running cross-service workflows with AWS Step Functions and Lambda, adding retry handling and persistent state",
        "Built bidirectional repository synchronization across GitHub, GitLab, and Bitbucket, including webhook notifications and automated conflict resolution",
      ],
    },
    {
      company: "Gravity Brands",
      role: "Backend Software Engineer",
      date: "2017 \u2013 2018",
      bullets: [
        "Supported ~~$45M/year~~ in e-commerce revenue by optimizing Django and Node.js services and leading a migration to AWS Lambda microservices with API Gateway",
      ],
    },
    {
      company: "Codesmith",
      role: "Director of Machine Learning",
      date: "2016 \u2013 2017",
      bullets: [
        "Created an advanced machine learning course for mid-to-senior engineers covering statistical learning and neural network models",
      ],
    },
    {
      company: "FACT",
      role: "Manager (Behavioral Health Services)",
      date: "2010 \u2013 2016",
      bullets: [
        "Migrated health records to a HIPAA-compliant database and integrated Google Apps to automate billing, data collection, and patient reporting",
      ],
    },
  ],
  consulting: {
    role: "Independent Software Consultant",
    date: "2018 \u2013 Present",
    bullets: [
      "Built media management dashboards for video editing workflows and multi-user content organization workflows",
      "Developed dining management web apps supporting online ordering with menus and business information",
      "Built contractor websites for service inquiries and appointment scheduling",
      "Developed social media management tools for organizing content and scheduling posts",
      "Built SMS fleet management tools to support large-scale business communications",
    ],
  },
  education: {
    school: "UC San Diego",
    degree: "Human Biology",
    note: "it was fascinating though!",
    date: "2008 \u2013 2012",
  },
  interests: "Writing, trust engineering, HCI, poetry, standup comedy, evolutionary psychology, behavioral economics, lockpicking",
};
