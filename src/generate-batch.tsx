import React from "react";
import { renderToFile } from "@react-pdf/renderer";
import { Resume } from "./resume";
import path from "path";
import fs from "fs";

// Role customization config
interface RoleConfig {
  company: string;
  role: string;
  titleOverride?: string;
  highlightSkills?: string[];
}

const outputDir = path.resolve(__dirname, "..", "outputs", "resumes");

// Mapping of company+role to customization
const roleConfigs: RoleConfig[] = [
  // Whatnot roles - marketplace, search, growth
  { company: "Whatnot", role: "Software Engineer - Discovery (Search)", titleOverride: "Senior Full Stack Engineer | Search & Discovery | Marketplace Scale", highlightSkills: ["Go", "Python", "TypeScript", "React", "Next.js", "AWS", "Docker", "Kubernetes", "PostgreSQL", "DynamoDB", "Redis", "Microservices", "API Design"] },
  { company: "Whatnot", role: "Software Engineer - Buyer Growth", titleOverride: "Senior Full Stack Engineer | Growth Engineering | Marketplace & AI", highlightSkills: ["React", "Next.js", "TypeScript", "Python", "Node", "AWS", "PostgreSQL", "Redis", "TensorFlow", "LLMs", "API Design", "CI/CD"] },
  { company: "Whatnot", role: "Software Engineer - Merchant Tooling", titleOverride: "Senior Full Stack Engineer | Integrations & Data Pipelines | E-Commerce Platform", highlightSkills: ["Python", "TypeScript", "JavaScript", "React", "Next.js", "Node", "AWS", "PostgreSQL", "Redis", "REST APIs", "API Design", "Microservices", "Docker", "Kubernetes"] },
  { company: "Whatnot", role: "Software Engineer - New Grad", titleOverride: "Senior Full Stack Engineer | Backend & Platform | AI & Web Apps", highlightSkills: ["React", "Next.js", "TypeScript", "Python", "Node", "AWS", "PostgreSQL", "Redis", "Docker", "Kubernetes"] },
  { company: "Whatnot", role: "Software Engineer Intern (Summer 2026)", titleOverride: "Senior Full Stack Engineer | Backend & Platform | AI & Web Apps", highlightSkills: ["React", "Next.js", "TypeScript", "Python", "Node", "AWS", "PostgreSQL", "Redis"] },
  { company: "Whatnot", role: "Software Engineer - Customer Experience", titleOverride: "Senior Full Stack Engineer | Customer Experience | Platform", highlightSkills: ["React", "Next.js", "TypeScript", "Python", "Node", "AWS", "PostgreSQL", "Redis", "API Design"] },
  { company: "Whatnot", role: "Software Engineer - Seller Growth", titleOverride: "Senior Full Stack Engineer | Growth Engineering | Marketplace", highlightSkills: ["React", "Next.js", "TypeScript", "Python", "Node", "AWS", "PostgreSQL", "Redis", "TensorFlow", "API Design"] },
  { company: "Whatnot", role: "Software Engineer - CIAM", titleOverride: "Senior Full Stack Engineer | Identity & Security | Platform", highlightSkills: ["TypeScript", "Python", "Node", "AWS", "Kubernetes", "Docker", "PostgreSQL", "Redis", "API Design", "CI/CD", "TDD"] },
  { company: "Whatnot", role: "Software Engineer - AI Dev Tools", titleOverride: "Senior Full Stack Engineer | AI Engineering | Developer Tools", highlightSkills: ["Python", "TypeScript", "LLMs", "Claude", "Prompt Eng.", "React", "Next.js", "FastAPI", "AWS", "Docker", "API Design"] },
  { company: "Whatnot", role: "Software Engineer - Payments", titleOverride: "Senior Full Stack Engineer | Payments & Fintech | Backend", highlightSkills: ["Python", "Go", "TypeScript", "Node", "PostgreSQL", "Redis", "AWS", "Kubernetes", "Stripe", "API Design", "Microservices"] },
  { company: "Whatnot", role: "Software Engineer - Performance Marketing", titleOverride: "Senior Full Stack Engineer | Growth & Analytics | Full Stack", highlightSkills: ["React", "Next.js", "TypeScript", "Python", "Node", "AWS", "PostgreSQL", "Redis", "TensorFlow", "API Design"] },
  { company: "Whatnot", role: "Software Engineer - Search & Discovery Platform", titleOverride: "Senior Full Stack Engineer | Search Systems | Distributed Infrastructure", highlightSkills: ["Go", "Python", "TypeScript", "AWS", "Docker", "Kubernetes", "PostgreSQL", "DynamoDB", "Redis", "Microservices"] },

  // Snap
  { company: "Snap Inc.", role: "Software Engineer iOS (L4+)", titleOverride: "Senior Software Engineer | Platform & Mobile | Performance Systems", highlightSkills: ["TypeScript", "React", "Next.js", "Python", "AWS", "Docker", "Kubernetes", "CI/CD", "TDD", "API Design"] },

  // Riot Games
  { company: "Riot Games", role: "Staff Software Engineer (UI) - League of Legends", titleOverride: "Staff Software Engineer | UI Architecture | Design Systems", highlightSkills: ["TypeScript", "React", "Next.js", "CSS", "HTML", "JS", "Node", "CI/CD", "TDD", "API Design"] },
  { company: "Riot Games", role: "Senior Software Engineer Services - Esports Platform", titleOverride: "Senior Software Engineer | Backend Services | High-Throughput APIs", highlightSkills: ["Go", "Python", "AWS", "Kubernetes", "Docker", "PostgreSQL", "Redis", "Microservices", "API Design", "CI/CD"] },
  { company: "Riot Games", role: "Staff Software Engineer (Services) - LoL Motivations", titleOverride: "Staff Software Engineer | ML & Backend Services | Behavioral Systems", highlightSkills: ["Python", "Go", "TensorFlow", "AWS", "Kubernetes", "PostgreSQL", "Redis", "Microservices", "API Design", "LLMs"] },
  { company: "Riot Games", role: "Staff Software Engineer (Build Platforms) - Valorant", titleOverride: "Staff Software Engineer | Build Platforms | CI/CD Infrastructure", highlightSkills: ["Go", "Python", "Kubernetes", "Terraform", "Docker", "AWS", "CI/CD", "API Design", "Microservices"] },
  { company: "Riot Games", role: "Software Engineering Intern (Summer 2026)", titleOverride: "Senior Full Stack Engineer | Backend & Platform | AI & Web Apps", highlightSkills: ["Go", "Python", "TypeScript", "React", "AWS", "Kubernetes", "Docker", "PostgreSQL", "Redis", "CI/CD"] },

  // Dropbox
  { company: "Dropbox", role: "Senior Fullstack Product SE - Core Media & Intelligence", titleOverride: "Senior Full Stack Engineer | AI & Media | Product Engineering", highlightSkills: ["React", "Next.js", "TypeScript", "Python", "FastAPI", "AWS", "PostgreSQL", "LLMs", "Claude", "Prompt Eng.", "TensorFlow"] },
  { company: "Dropbox", role: "Full Stack Software Engineer - Dash Experiences", titleOverride: "Senior Full Stack Engineer | Search & AI | Product Engineering", highlightSkills: ["React", "Next.js", "TypeScript", "Python", "LLMs", "Claude", "Prompt Eng.", "AWS", "PostgreSQL", "Redis", "API Design"] },
  { company: "Dropbox", role: "Senior Fullstack Product SE - DocSend", titleOverride: "Senior Full Stack Engineer | Content Platforms | Product Engineering", highlightSkills: ["React", "Next.js", "TypeScript", "Python", "Node", "AWS", "PostgreSQL", "API Design", "CI/CD", "TDD"] },
  { company: "Dropbox", role: "Senior Fullstack Product SE - Corporate IT", titleOverride: "Senior Full Stack Engineer | Internal Tools | Platform", highlightSkills: ["React", "Next.js", "TypeScript", "Python", "Node", "AWS", "PostgreSQL", "CI/CD", "API Design"] },
  { company: "Dropbox", role: "Full-Stack Product SE - Simplify Sharing", titleOverride: "Senior Full Stack Engineer | Product Engineering | Web Apps", highlightSkills: ["React", "Next.js", "TypeScript", "Python", "Node", "AWS", "PostgreSQL", "API Design"] },
  { company: "Dropbox", role: "iOS Software Engineer - Mobile Infrastructure", titleOverride: "Senior Software Engineer | Mobile Infrastructure | Platform", highlightSkills: ["TypeScript", "React", "Python", "AWS", "Docker", "Kubernetes", "CI/CD", "TDD", "API Design"] },
  { company: "Dropbox", role: "Senior Full Stack Product SE", titleOverride: "Senior Full Stack Engineer | Product Engineering | Web & Backend", highlightSkills: ["React", "Next.js", "TypeScript", "Python", "Node", "AWS", "PostgreSQL", "API Design", "CI/CD"] },
  { company: "Dropbox", role: "Staff Fullstack SE - Growth Monetization", titleOverride: "Staff Full Stack Engineer | Growth & Monetization | AI & Web", highlightSkills: ["React", "Next.js", "TypeScript", "Python", "Node", "AWS", "PostgreSQL", "Redis", "LLMs", "TensorFlow", "API Design"] },

  // Boeing
  { company: "Boeing", role: "Software Engineer-Developer (Senior)", titleOverride: "Senior Software Engineer | Backend & Platform | High-Reliability Systems", highlightSkills: ["Python", "Go", "TypeScript", "AWS", "Docker", "Kubernetes", "Terraform", "PostgreSQL", "CI/CD", "TDD", "API Design"] },
  { company: "Boeing", role: "Software Engineer-Developer (Associate/Experienced)", titleOverride: "Software Engineer | Backend & Platform | Scalable Systems", highlightSkills: ["Python", "Go", "TypeScript", "AWS", "Docker", "Kubernetes", "Terraform", "PostgreSQL", "CI/CD", "TDD"] },
  { company: "Boeing", role: "Atlassian Software Engineer - Millennium Space Systems", titleOverride: "Senior Software Engineer | Platform & Developer Tools | Infrastructure", highlightSkills: ["Python", "TypeScript", "AWS", "Docker", "Kubernetes", "Terraform", "CI/CD", "API Design", "PostgreSQL"] },
  { company: "Boeing", role: "Flight Software Engineer (Associate/Experienced/Senior)", titleOverride: "Senior Software Engineer | Systems Programming | Mission-Critical Software", highlightSkills: ["Python", "Go", "AWS", "Docker", "Kubernetes", "Terraform", "CI/CD", "TDD", "API Design"] },

  // Anduril
  { company: "Anduril Industries", role: "Early Career Software Engineer", titleOverride: "Senior Software Engineer | Backend & Platform | ML & Security Systems", highlightSkills: ["Go", "Python", "TypeScript", "AWS", "Kubernetes", "Terraform", "Docker", "TensorFlow", "PostgreSQL", "Redis", "CI/CD"] },
  { company: "Anduril Industries", role: "Software Engineer Intern (Jun 2026)", titleOverride: "Senior Software Engineer | Backend & Platform | ML & Security Systems", highlightSkills: ["Go", "Python", "TypeScript", "AWS", "Kubernetes", "Terraform", "Docker", "TensorFlow"] },

  // SpaceX
  { company: "SpaceX", role: "Software Engineering (multiple roles)", titleOverride: "Senior Software Engineer | Backend & Infrastructure | High-Reliability Systems", highlightSkills: ["Go", "Python", "TypeScript", "AWS", "Kubernetes", "Terraform", "Docker", "CI/CD", "TDD", "PostgreSQL", "Redis"] },
  { company: "SpaceX", role: "Software Engineering Internship/Co-op (Summer 2026)", titleOverride: "Senior Software Engineer | Backend & Infrastructure | Scalable Systems", highlightSkills: ["Go", "Python", "TypeScript", "AWS", "Kubernetes", "Terraform", "Docker", "CI/CD", "TDD"] },

  // Deepgram
  { company: "Deepgram", role: "Backend Software Engineer - Engine Team (Voice Agent)", titleOverride: "Senior Backend Engineer | AI & ML Systems | High-Performance APIs", highlightSkills: ["Python", "Go", "FastAPI", "TensorFlow", "PyTorch", "AWS", "Docker", "Kubernetes", "Redis", "PostgreSQL", "LLMs", "NLP"] },
  { company: "Deepgram", role: "Backend Software Engineer - Active Learning Team", titleOverride: "Senior Backend Engineer | ML Pipelines | Data Infrastructure", highlightSkills: ["Python", "Go", "TensorFlow", "PyTorch", "Scikit-Learn", "AWS", "Docker", "Kubernetes", "PostgreSQL", "Redis", "NLP"] },
  { company: "Deepgram", role: "Backend Engineer - Inference Services", titleOverride: "Senior Backend Engineer | AI Inference | High-Performance Systems", highlightSkills: ["Python", "Go", "FastAPI", "TensorFlow", "PyTorch", "AWS", "Docker", "Kubernetes", "Redis", "LLMs"] },

  // ServiceTitan
  { company: "ServiceTitan", role: "Multiple engineering roles", titleOverride: "Senior Full Stack Engineer | Backend & Platform | SaaS at Scale", highlightSkills: ["TypeScript", "Python", "React", "Next.js", "Node", "AWS", "Kubernetes", "Docker", "PostgreSQL", "Redis", "Microservices", "API Design"] },

  // Disney/Hulu
  { company: "Disney/Hulu", role: "Software Engineer (12+ roles)", titleOverride: "Senior Full Stack Engineer | Streaming & Media | Backend at Scale", highlightSkills: ["Go", "Python", "TypeScript", "React", "Node", "AWS", "Kubernetes", "Docker", "PostgreSQL", "Redis", "Microservices", "API Design"] },
  { company: "Disney", role: "Media Systems Engineer II (Project Hire)", titleOverride: "Senior Software Engineer | Media Infrastructure & Cloud | Automation & Monitoring", highlightSkills: ["Python", "Node", "AWS", "Docker", "Kubernetes", "Terraform", "CI/CD", "Linux", "REST APIs", "Microservices", "Prometheus"] },
  { company: "Disney", role: "Software Engineer II - Device Control", titleOverride: "Senior Full Stack Engineer | Developer Tooling & Streaming | React & Node", highlightSkills: ["React", "Next.js", "TypeScript", "JavaScript", "Node", "Express", "AWS", "Docker", "REST APIs", "CI/CD", "TDD", "API Design"] },
  { company: "Disney", role: "Software Developer in Test II", titleOverride: "Senior Software Engineer | Test Automation & Quality | CI/CD & Python", highlightSkills: ["Python", "TypeScript", "CI/CD", "TDD", "Playwright", "Pytest", "Docker", "AWS", "REST APIs", "API Design", "Linux", "Git"] },
  { company: "Disney", role: "Sr Software Engineer - Content Platform Engineering (88317519248)", titleOverride: "Senior Full Stack Engineer | Content Platforms & Media | Backend at Scale", highlightSkills: ["Python", "JavaScript", "TypeScript", "React", "AWS", "Docker", "Kubernetes", "Terraform", "PostgreSQL", "Redis", "REST APIs", "GraphQL", "Microservices", "CI/CD"] },
  { company: "Disney", role: "Senior Software Engineer - AI Core Engineering (90921191648)", titleOverride: "Senior Software Engineer | AI Platform & LLM Systems | Python & Cloud", highlightSkills: ["Python", "LLMs", "Claude API", "FastAPI", "AWS", "Docker", "Kubernetes", "REST APIs", "API Design", "CI/CD", "TDD", "Microservices"] },
  { company: "Disney", role: "Senior Software Engineer - Platform Infrastructure (92167402896)", titleOverride: "Senior Software Engineer | Platform Engineering & Infrastructure | Python, Go & Cloud", highlightSkills: ["Python", "Go", "TypeScript", "AWS", "Kubernetes", "Docker", "Terraform", "CI/CD", "REST APIs", "Microservices", "Linux", "API Design"] },
  { company: "Disney", role: "Senior Software Engineer - Production Platform Foundations (92435935696)", titleOverride: "Senior Software Engineer | Cloud Infrastructure & Automation | AWS & Python", highlightSkills: ["Python", "AWS", "Terraform", "Docker", "Kubernetes", "CI/CD", "Linux", "REST APIs", "Microservices", "Git", "API Design", "Prometheus"] },
  { company: "Disney", role: "Senior Software Engineer - Build Tooling (92659209152)", titleOverride: "Senior Software Engineer | Build Systems & Developer Tooling | CI/CD & Cloud", highlightSkills: ["Python", "TypeScript", "Go", "AWS", "Docker", "Kubernetes", "Terraform", "CI/CD", "TDD", "Git", "Linux", "REST APIs"] },
  { company: "Disney", role: "Senior Software Engineer - Build Tooling Infrastructure (92441786160)", titleOverride: "Senior Software Engineer | Build Infrastructure & CI/CD | Platform Engineering", highlightSkills: ["Python", "TypeScript", "Go", "AWS", "Docker", "Kubernetes", "Terraform", "CI/CD", "TDD", "Git", "Linux", "Microservices"] },
  { company: "Disney", role: "Senior Software Engineer - ESPN Content Enhancements (87858074496)", titleOverride: "Senior Full Stack Engineer | Content Platforms & Streaming | Backend at Scale", highlightSkills: ["Python", "TypeScript", "React", "Next.js", "Node", "AWS", "Docker", "Kubernetes", "PostgreSQL", "Redis", "REST APIs", "CI/CD"] },
  { company: "Disney", role: "Senior Software Engineer - Database (93236930960)", titleOverride: "Senior Software Engineer | Database & Backend Systems | Data Infrastructure", highlightSkills: ["Python", "PostgreSQL", "DynamoDB", "Redis", "AWS", "Docker", "Kubernetes", "Terraform", "REST APIs", "Microservices", "CI/CD", "Linux"] },
  { company: "Disney", role: "Sr Software Engineer - Content Platform Engineering Glendale (92060003760)", titleOverride: "Senior Full Stack Engineer | Content Platforms & AI | Media Pipelines", highlightSkills: ["Python", "JavaScript", "TypeScript", "AWS", "Docker", "Kubernetes", "Terraform", "PostgreSQL", "Redis", "TensorFlow", "REST APIs", "GraphQL", "CI/CD"] },
  { company: "Disney", role: "Sr Software Engineer - Media Platform Alliance (92969433536)", titleOverride: "Senior Full Stack Engineer | Media Platform & Streaming | Backend at Scale", highlightSkills: ["Python", "TypeScript", "Go", "AWS", "Docker", "Kubernetes", "PostgreSQL", "Redis", "REST APIs", "Microservices", "CI/CD", "API Design"] },
  { company: "Disney", role: "Principal Software Engineer - Ad Platform (91842072928)", titleOverride: "Principal Software Engineer | Ad Platform & Distributed Systems | Backend at Scale", highlightSkills: ["Python", "TypeScript", "AWS", "Docker", "Kubernetes", "Terraform", "Redis", "DynamoDB", "REST APIs", "Microservices", "CI/CD", "API Design"] },
  { company: "Disney", role: "Principal Software Engineer - Playback (89300382000)", titleOverride: "Principal Software Engineer | Streaming & Media | Platform Architecture", highlightSkills: ["Python", "TypeScript", "React", "AWS", "Docker", "Kubernetes", "REST APIs", "Microservices", "CI/CD", "TDD", "API Design", "Distributed Systems"] },
  { company: "Disney", role: "Lead Full Stack Engineer - Ad Decisioning (87870104080)", titleOverride: "Lead Full Stack Engineer | Ad Tech & UI Systems | React, Node & Cloud", highlightSkills: ["React", "Next.js", "TypeScript", "Node", "Express", "AWS", "Docker", "Kubernetes", "Terraform", "Redis", "DynamoDB", "REST APIs", "CI/CD"] },
  { company: "Disney", role: "Principal Full Stack SE - Ad Experiences (87823378000)", titleOverride: "Principal Full Stack Engineer | Ad Platform & Streaming | React, Node & Cloud", highlightSkills: ["React", "Next.js", "TypeScript", "Node", "Express", "AWS", "Docker", "Kubernetes", "Terraform", "Redis", "REST APIs", "Microservices", "CI/CD"] },
  { company: "Disney", role: "Lead Software Engineer - Data Streaming (93125194224)", titleOverride: "Lead Software Engineer | Data Streaming & Integration | Platform Engineering", highlightSkills: ["Python", "TypeScript", "AWS", "Kubernetes", "Docker", "Terraform", "REST APIs", "Microservices", "CI/CD", "Event-Driven Architecture", "API Design", "Redis"] },
  { company: "Disney", role: "Sr Software Engineer - Licensing AI Systems (87036116144)", titleOverride: "Senior Software Engineer | AI Systems & Licensing | Python & Cloud", highlightSkills: ["Python", "TypeScript", "LLMs", "AWS", "Docker", "Kubernetes", "Terraform", "REST APIs", "CI/CD", "TDD", "API Design", "Microservices"] },
  { company: "Disney", role: "Lead Software Engineer - Licensing AI Systems (86564722480)", titleOverride: "Lead Software Engineer | AI Systems & Licensing | Python & Cloud", highlightSkills: ["Python", "TypeScript", "LLMs", "AWS", "Docker", "Kubernetes", "Terraform", "REST APIs", "CI/CD", "TDD", "API Design", "Microservices"] },
  { company: "Disney", role: "Principal SDET (93125193968)", titleOverride: "Principal Software Engineer | Test Automation & Quality Architecture | CI/CD & Python", highlightSkills: ["Python", "TypeScript", "CI/CD", "TDD", "Playwright", "Pytest", "Docker", "AWS", "Kubernetes", "REST APIs", "API Design", "Git"] },
  { company: "Disney", role: "Senior Software Engineer (88160109024)", titleOverride: "Senior Full Stack Engineer | Streaming & Platform | Backend at Scale", highlightSkills: ["Python", "TypeScript", "React", "Node", "AWS", "Docker", "Kubernetes", "PostgreSQL", "Redis", "REST APIs", "Microservices", "CI/CD"] },
  { company: "Disney", role: "Senior Software Engineer NY (92888821312)", titleOverride: "Senior Full Stack Engineer | Streaming & Platform | Backend at Scale", highlightSkills: ["Python", "TypeScript", "React", "Node", "AWS", "Docker", "Kubernetes", "PostgreSQL", "Redis", "REST APIs", "Microservices", "CI/CD"] },
  { company: "Disney", role: "Senior Software Engineer SM-1 (92820203408)", titleOverride: "Senior Full Stack Engineer | Streaming & Platform | Backend at Scale", highlightSkills: ["Python", "TypeScript", "React", "Node", "AWS", "Docker", "Kubernetes", "PostgreSQL", "Redis", "REST APIs", "Microservices", "CI/CD"] },
  { company: "Disney", role: "Senior Software Engineer SM-2 (92820203376)", titleOverride: "Senior Full Stack Engineer | Streaming & Platform | Backend at Scale", highlightSkills: ["Python", "TypeScript", "React", "Node", "AWS", "Docker", "Kubernetes", "PostgreSQL", "Redis", "REST APIs", "Microservices", "CI/CD"] },
  { company: "Disney", role: "Senior Software Engineer NY-1 (92822792160)", titleOverride: "Senior Full Stack Engineer | Streaming & Platform | Backend at Scale", highlightSkills: ["Python", "TypeScript", "React", "Node", "AWS", "Docker", "Kubernetes", "PostgreSQL", "Redis", "REST APIs", "Microservices", "CI/CD"] },
  { company: "Disney", role: "Senior Software Engineer NY-2 (92822792144)", titleOverride: "Senior Full Stack Engineer | Streaming & Platform | Backend at Scale", highlightSkills: ["Python", "TypeScript", "React", "Node", "AWS", "Docker", "Kubernetes", "PostgreSQL", "Redis", "REST APIs", "Microservices", "CI/CD"] },
  { company: "Disney", role: "Senior Software Engineer Glendale-SF (91916427712)", titleOverride: "Senior Full Stack Engineer | Streaming & Platform | Backend at Scale", highlightSkills: ["Python", "TypeScript", "React", "Node", "AWS", "Docker", "Kubernetes", "PostgreSQL", "Redis", "REST APIs", "Microservices", "CI/CD"] },

  // Freeform
  { company: "Freeform", role: "Principal Software Engineer", titleOverride: "Principal Software Engineer | AI Platform | Systems Architecture", highlightSkills: ["Python", "Go", "TypeScript", "AWS", "Kubernetes", "Terraform", "Docker", "TensorFlow", "PostgreSQL", "CI/CD", "TDD", "Microservices"] },
  { company: "Freeform", role: "Senior Software Engineer", titleOverride: "Senior Software Engineer | AI & Backend | High-Reliability Systems", highlightSkills: ["Go", "Python", "AWS", "Kubernetes", "Docker", "Terraform", "CI/CD", "TDD", "PostgreSQL", "Microservices"] },
  { company: "Freeform", role: "Senior Software Engineer - Factory Software C++", titleOverride: "Senior Software Engineer | Systems Programming | Real-Time & ML", highlightSkills: ["Go", "Python", "TensorFlow", "AWS", "Docker", "Kubernetes", "CI/CD", "TDD"] },
  { company: "Freeform", role: "Senior Software Engineer (Embedded)", titleOverride: "Senior Software Engineer | Embedded & Platform | Real-Time Systems", highlightSkills: ["Go", "Python", "Docker", "Kubernetes", "Terraform", "AWS", "CI/CD", "TDD"] },
  { company: "Freeform", role: "Senior Software Engineer (Edge Data & Telemetry)", titleOverride: "Senior Software Engineer | Data Pipelines | Edge Infrastructure", highlightSkills: ["Go", "Python", "AWS", "Kubernetes", "Docker", "Terraform", "PostgreSQL", "DynamoDB", "Redis", "TensorFlow"] },
  { company: "Freeform", role: "Software Engineer (Edge Data & Telemetry)", titleOverride: "Software Engineer | Data Pipelines | Edge Infrastructure", highlightSkills: ["Go", "Python", "AWS", "Kubernetes", "Docker", "PostgreSQL", "DynamoDB", "Redis"] },

  // Doximity
  { company: "Doximity", role: "Software Engineer (Ruby/Rails) - Advertising Platform", titleOverride: "Senior Software Engineer | Backend & API | Ad Platform Engineering", highlightSkills: ["Python", "TypeScript", "Node", "PostgreSQL", "Redis", "AWS", "Docker", "Kubernetes", "API Design", "CI/CD", "TDD", "Microservices"] },

  // Scopely
  { company: "Scopely", role: "Lead Software Engineer", titleOverride: "Lead Software Engineer | Backend at Scale | Real-Time Systems", highlightSkills: ["Go", "Python", "TypeScript", "AWS", "Kubernetes", "Docker", "PostgreSQL", "DynamoDB", "Redis", "Microservices", "API Design"] },

  // True Anomaly
  { company: "True Anomaly", role: "Software Engineer I - Front End", titleOverride: "Full Stack Engineer | Frontend & Data Visualization | React & TypeScript", highlightSkills: ["React", "Next.js", "TypeScript", "HTML", "CSS", "JS", "Node", "Python", "API Design", "CI/CD", "TDD"] },
  { company: "True Anomaly", role: "Software Engineer - Spacecraft Simulation", titleOverride: "Senior Software Engineer | Simulation & ML | High-Performance Systems", highlightSkills: ["Python", "Go", "TensorFlow", "PyTorch", "AWS", "Docker", "PostgreSQL", "CI/CD", "TDD"] },

  // Rinse
  { company: "Rinse", role: "Software Engineer (Fullstack)", titleOverride: "Senior Full Stack Engineer | React & Django | Logistics Platforms", highlightSkills: ["React", "TypeScript", "Python", "Django", "Node", "PostgreSQL", "AWS", "Docker", "CSS", "REST APIs", "API Design"] },

  // Dandy
  { company: "Dandy", role: "Software Engineer II - 3D/CAD", titleOverride: "Full Stack Engineer | Complex UI & Backend | TypeScript & Python", highlightSkills: ["TypeScript", "React", "Next.js", "Python", "Node", "AWS", "PostgreSQL", "CI/CD", "TDD", "API Design"] },

  // PwC
  { company: "PwC", role: "Software Engineer Senior Associate", titleOverride: "Senior Full Stack Engineer | Cloud & Security | AI & Platform", highlightSkills: ["Python", "Go", "TypeScript", "AWS", "Kubernetes", "Terraform", "Docker", "TensorFlow", "CI/CD", "PostgreSQL", "API Design"] },

  // Bestow
  { company: "Bestow", role: "Frontend Software Engineer II", titleOverride: "Full Stack Engineer | Frontend Architecture | React & TypeScript", highlightSkills: ["React", "Next.js", "TypeScript", "HTML", "CSS", "JS", "Node", "CI/CD", "TDD", "API Design"] },
  { company: "Bestow", role: "Staff Frontend Software Engineer", titleOverride: "Staff Full Stack Engineer | Frontend Architecture | Design Systems", highlightSkills: ["React", "Next.js", "TypeScript", "HTML", "CSS", "JS", "Node", "CI/CD", "TDD", "API Design"] },
  { company: "Bestow", role: "Staff Backend Engineer (Go)", titleOverride: "Senior Backend Engineer | Go & Platform | Infrastructure", highlightSkills: ["Go", "Python", "AWS", "Kubernetes", "Docker", "Terraform", "PostgreSQL", "Redis", "CI/CD", "TDD", "Microservices", "API Design"] },
  { company: "Bestow", role: "Staff Backend Engineer (Implementation & Platform)", titleOverride: "Senior Backend Engineer | Platform Engineering | Go & Infrastructure", highlightSkills: ["Go", "Python", "AWS", "Kubernetes", "Docker", "Terraform", "PostgreSQL", "Redis", "CI/CD", "Microservices"] },
  { company: "Bestow", role: "Senior Backend Engineer (Go)", titleOverride: "Senior Backend Engineer | Go & Backend | Scalable Systems", highlightSkills: ["Go", "Python", "AWS", "Docker", "Kubernetes", "PostgreSQL", "Redis", "CI/CD", "TDD", "API Design", "Microservices"] },

  // AMP
  { company: "AMP", role: "Software Engineer - Cloud", titleOverride: "Senior Software Engineer | Cloud Infrastructure | AI & Robotics", highlightSkills: ["Python", "Go", "AWS", "Kubernetes", "Terraform", "Docker", "CI/CD", "PostgreSQL", "Redis", "TensorFlow"] },

  // Others - use generic tailored titles
  { company: "iManage", role: "Software Engineer (Japanese/English)", titleOverride: "Senior Full Stack Engineer | Backend & Platform | Enterprise Software", highlightSkills: ["Python", "TypeScript", "Node", "PostgreSQL", "AWS", "Docker", "CI/CD", "TDD", "API Design"] },
  { company: "Applied Systems", role: "Software Engineer / Sr Software Engineer", titleOverride: "Senior Full Stack Engineer | Backend & Platform | SaaS Modernization", highlightSkills: ["Python", "TypeScript", "React", "Node", "AWS", "Docker", "PostgreSQL", "CI/CD", "TDD", "Microservices"] },
  { company: "Circle (Community)", role: "Senior Full-Stack Software Engineer - CMS", titleOverride: "Senior Full Stack Engineer | Content Platforms | React & Node", highlightSkills: ["React", "Next.js", "TypeScript", "Node", "Python", "PostgreSQL", "AWS", "CI/CD", "TDD", "API Design"] },
  { company: "Circle (Community)", role: "Senior Full-Stack Software Engineer - CRM", titleOverride: "Senior Full Stack Engineer | CRM & Platform | React & Backend", highlightSkills: ["React", "Next.js", "TypeScript", "Node", "Python", "PostgreSQL", "AWS", "CI/CD", "API Design"] },
  { company: "Zefr", role: "Staff Site Reliability Engineer", titleOverride: "Staff Engineer | SRE & Infrastructure | AI Platform Operations", highlightSkills: ["Go", "Python", "AWS", "Kubernetes", "Terraform", "Docker", "Prometheus", "CI/CD", "PostgreSQL", "Redis"] },
  { company: "Zefr", role: "Principal Site Reliability Engineer", titleOverride: "Principal Engineer | SRE & Infrastructure | AI Platform Architecture", highlightSkills: ["Go", "Python", "AWS", "Kubernetes", "Terraform", "Docker", "Prometheus", "CI/CD", "PostgreSQL", "Redis"] },
  { company: "Hermes Health", role: "Rust Backend Engineer", titleOverride: "Senior Backend Engineer | Systems Programming | Healthcare", highlightSkills: ["Go", "Python", "PostgreSQL", "Docker", "AWS", "CI/CD", "TDD", "API Design", "Microservices"] },
  { company: "GOAT Group", role: "Backend Engineer", titleOverride: "Senior Backend Engineer | Go & Distributed Systems | Marketplace", highlightSkills: ["Go", "Python", "DynamoDB", "Redis", "PostgreSQL", "AWS", "Docker", "Kubernetes", "Microservices", "API Design"] },
  { company: "Hightouch", role: "Backend/Platform Engineer", titleOverride: "Senior Platform Engineer | Distributed Systems | Data Infrastructure", highlightSkills: ["Go", "Python", "TypeScript", "AWS", "Kubernetes", "Docker", "Terraform", "PostgreSQL", "Redis", "Microservices"] },
  { company: "Regal.ai", role: "Senior Backend Engineer", titleOverride: "Senior Backend Engineer | AI & Backend | Python & TypeScript", highlightSkills: ["Python", "TypeScript", "Node", "FastAPI", "GraphQL", "PostgreSQL", "Redis", "AWS", "Docker", "LLMs", "Claude", "Prompt Eng."] },
  { company: "Breezy", role: "AI Product Engineer", titleOverride: "Senior Full Stack Engineer | AI Product Engineering | LLMs & Web", highlightSkills: ["TypeScript", "React", "Node", "PostgreSQL", "Python", "LLMs", "Claude", "Prompt Eng.", "FastAPI", "AWS"] },

  // YC startups - tailored generics
  { company: "GOAT Group", role: "Engineering (YC-backed - multiple)", titleOverride: "Senior Backend Engineer | Go & Distributed Systems | Marketplace Scale", highlightSkills: ["Go", "Python", "TypeScript", "DynamoDB", "Redis", "PostgreSQL", "AWS", "Docker", "Kubernetes", "Microservices"] },
  { company: "Icarus", role: "Engineering (YC-backed)", titleOverride: "Senior Software Engineer | ML & Backend | Autonomous Systems", highlightSkills: ["Python", "Go", "TensorFlow", "AWS", "Kubernetes", "Docker", "Terraform", "CI/CD", "PostgreSQL"] },
  { company: "Splash Inc.", role: "Engineering (YC-backed)", titleOverride: "Senior Software Engineer | Backend & Platform | Autonomous Systems", highlightSkills: ["Go", "Python", "AWS", "Kubernetes", "Docker", "Terraform", "CI/CD", "TDD", "PostgreSQL", "Redis"] },
  { company: "Merlin AI", role: "Engineering (YC-backed)", titleOverride: "Senior Full Stack Engineer | AI Platform | Construction Tech", highlightSkills: ["Python", "TypeScript", "React", "Next.js", "FastAPI", "LLMs", "Claude", "Prompt Eng.", "PostgreSQL", "AWS"] },
  { company: "Yondu", role: "Engineering (YC-backed)", titleOverride: "Senior Software Engineer | ML & Backend | Robotics Infrastructure", highlightSkills: ["Python", "Go", "TensorFlow", "AWS", "Kubernetes", "Docker", "CI/CD", "PostgreSQL", "Redis"] },
  { company: "Oversteer", role: "Engineering (YC-backed)", titleOverride: "Senior Full Stack Engineer | AI & Web Automation | Browser Agents", highlightSkills: ["TypeScript", "Python", "React", "Node", "LLMs", "Claude", "Prompt Eng.", "AWS", "PostgreSQL"] },
  { company: "AnythingLLM", role: "Engineering (YC-backed)", titleOverride: "Senior Full Stack Engineer | AI & LLMs | Open Source", highlightSkills: ["Python", "TypeScript", "React", "LLMs", "Claude", "Prompt Eng.", "TensorFlow", "PyTorch", "NLP", "Docker", "AWS"] },
  { company: "Paragon", role: "Engineering (YC-backed)", titleOverride: "Senior Backend Engineer | API & Integration Platform | Distributed Systems", highlightSkills: ["Go", "Python", "TypeScript", "Node", "AWS", "Kubernetes", "Docker", "PostgreSQL", "Redis", "API Design", "Microservices"] },
  { company: "Embrace", role: "Engineering (YC-backed)", titleOverride: "Senior Software Engineer | Platform & Observability | Infrastructure", highlightSkills: ["Go", "Python", "TypeScript", "AWS", "Kubernetes", "Docker", "Terraform", "Prometheus", "CI/CD", "PostgreSQL"] },
  { company: "BlueCargo", role: "Engineering (YC-backed)", titleOverride: "Senior Full Stack Engineer | Backend & Logistics | Data Systems", highlightSkills: ["Python", "TypeScript", "React", "Node", "AWS", "PostgreSQL", "Docker", "Kubernetes", "API Design"] },
  { company: "Curri", role: "Engineering (YC-backed)", titleOverride: "Senior Full Stack Engineer | Logistics Platform | Backend & Web", highlightSkills: ["Python", "TypeScript", "React", "Node", "AWS", "PostgreSQL", "Docker", "Kubernetes", "API Design", "Microservices"] },
  { company: "Relativity Space", role: "Engineering (YC-backed)", titleOverride: "Senior Software Engineer | Backend & Infrastructure | Aerospace", highlightSkills: ["Go", "Python", "AWS", "Kubernetes", "Terraform", "Docker", "CI/CD", "TDD", "PostgreSQL"] },
  { company: "Stackup", role: "Engineering (YC-backed)", titleOverride: "Senior Backend Engineer | Blockchain & Fintech | Security Systems", highlightSkills: ["Go", "Python", "TypeScript", "Node", "AWS", "Docker", "Kubernetes", "PostgreSQL", "Redis", "CI/CD"] },

  // Eve
  { company: "Eve", role: "Software Engineer Full Stack - GTM", titleOverride: "Senior Full Stack Engineer | GTM Engineering | React & Backend", highlightSkills: ["React", "Next.js", "TypeScript", "Python", "Node", "AWS", "PostgreSQL", "API Design", "CI/CD"] },

  // Assembled
  { company: "Assembled", role: "Software Engineer - AI Agents", titleOverride: "Senior Full Stack Engineer | AI Agents | LLMs & Backend", highlightSkills: ["Python", "TypeScript", "LLMs", "Claude", "Prompt Eng.", "React", "Node", "FastAPI", "AWS", "PostgreSQL"] },

  // SoFi
  { company: "SoFi", role: "Senior Full Stack Software Engineer", titleOverride: "Senior Full Stack Engineer | Fintech | Backend & Web", highlightSkills: ["TypeScript", "React", "Next.js", "Python", "Node", "AWS", "PostgreSQL", "Kubernetes", "Docker", "API Design", "Stripe"] },

  // GitLab
  { company: "GitLab", role: "Intermediate Backend Engineer - SRM", titleOverride: "Backend Engineer | Security & Platform | Go & Infrastructure", highlightSkills: ["Go", "Python", "AWS", "Kubernetes", "Docker", "Terraform", "PostgreSQL", "CI/CD", "TDD", "API Design"] },
  { company: "GitLab", role: "Staff Backend Engineer - Software Supply Chain Security", titleOverride: "Staff Backend Engineer | Security & Infrastructure | Go & Platform", highlightSkills: ["Go", "Python", "AWS", "Kubernetes", "Docker", "Terraform", "CI/CD", "TDD", "PostgreSQL", "API Design"] },
  { company: "GitLab", role: "Senior Backend (Go) Engineer - Gitlab Delivery", titleOverride: "Senior Backend Engineer | Go & DevOps | Platform Infrastructure", highlightSkills: ["Go", "Python", "AWS", "Kubernetes", "Docker", "Terraform", "CI/CD", "PostgreSQL", "API Design", "Microservices"] },

  // Red 6
  { company: "Red 6", role: "Senior Backend Engineer", titleOverride: "Senior Backend Engineer | High-Performance Systems | AR/Defense", highlightSkills: ["Go", "Python", "AWS", "Docker", "Kubernetes", "PostgreSQL", "Redis", "CI/CD", "TDD", "API Design"] },

  // Granted
  { company: "Granted", role: "Backend Engineer Agentic AI (Staff+)", titleOverride: "Staff Backend Engineer | AI Agents | LLMs & Infrastructure", highlightSkills: ["Python", "Go", "LLMs", "Claude", "Prompt Eng.", "FastAPI", "AWS", "Kubernetes", "Docker", "PostgreSQL"] },

  // Magnite
  { company: "Magnite", role: "Senior Engineer Backend APIs", titleOverride: "Senior Backend Engineer | API Engineering | Ad Tech at Scale", highlightSkills: ["Go", "Python", "AWS", "PostgreSQL", "Redis", "Docker", "Kubernetes", "API Design", "Microservices", "REST APIs"] },
  { company: "Magnite", role: "Staff Engineer Backend APIs", titleOverride: "Staff Backend Engineer | API Architecture | Ad Tech at Scale", highlightSkills: ["Go", "Python", "AWS", "PostgreSQL", "Redis", "Docker", "Kubernetes", "API Design", "Microservices", "REST APIs"] },

  // Coinbase
  { company: "Coinbase", role: "Senior Staff SE Backend - Risk Platform", titleOverride: "Senior Staff Engineer | Risk & ML Platform | Backend at Scale", highlightSkills: ["Go", "Python", "TensorFlow", "AWS", "Kubernetes", "Docker", "PostgreSQL", "Redis", "Microservices", "API Design"] },
  { company: "Coinbase", role: "Senior SE Backend - Blockchain Platform (Staking)", titleOverride: "Senior Backend Engineer | Blockchain & Platform | Distributed Systems", highlightSkills: ["Go", "Python", "TypeScript", "AWS", "Kubernetes", "Docker", "PostgreSQL", "Redis", "Microservices"] },
  { company: "Coinbase", role: "Senior SE Backend - Consumer Retail Cash", titleOverride: "Senior Backend Engineer | Fintech & Consumer | Backend at Scale", highlightSkills: ["Go", "Python", "TypeScript", "AWS", "Kubernetes", "Docker", "PostgreSQL", "Redis", "Stripe", "API Design"] },
  { company: "Coinbase", role: "Senior SE Backend - Platform (Core AI Automation)", titleOverride: "Senior Backend Engineer | AI Platform | Automation & Infrastructure", highlightSkills: ["Python", "Go", "LLMs", "Claude", "Prompt Eng.", "TensorFlow", "AWS", "Kubernetes", "Docker", "PostgreSQL"] },

  // Hex, Affirm, Jellyfish
  { company: "Hex", role: "Software Engineer Backend (Product)", titleOverride: "Senior Backend Engineer | Data & Product | Python & TypeScript", highlightSkills: ["Python", "TypeScript", "PostgreSQL", "Redis", "AWS", "Docker", "API Design", "React", "Node"] },
  { company: "Affirm", role: "Senior SE Backend (PMI Integrations)", titleOverride: "Senior Backend Engineer | Fintech & Integrations | API Design", highlightSkills: ["Python", "Go", "TypeScript", "AWS", "Kubernetes", "Docker", "PostgreSQL", "Redis", "API Design", "Stripe", "Microservices"] },
  { company: "Jellyfish", role: "Senior Backend Engineer - APIs Data & Scale", titleOverride: "Senior Backend Engineer | API & Data Systems | Backend at Scale", highlightSkills: ["Python", "Go", "TypeScript", "AWS", "PostgreSQL", "Redis", "Docker", "Kubernetes", "API Design", "Microservices"] },

  // Misc
  { company: "Clerkie", role: "Back-End Engineer", titleOverride: "Senior Backend Engineer | AI & Fintech | Python & API Design", highlightSkills: ["Python", "TypeScript", "Node", "PostgreSQL", "AWS", "Docker", "LLMs", "API Design", "CI/CD"] },
  { company: "Coterie Insurance", role: "Backend Engineer", titleOverride: "Senior Backend Engineer | Insurance Platform | Scalable Systems", highlightSkills: ["Python", "TypeScript", "Node", "AWS", "Docker", "PostgreSQL", "API Design", "CI/CD", "TDD", "Microservices"] },
  { company: "City Storage Systems", role: "Staff Backend Engineer", titleOverride: "Staff Backend Engineer | Platform & Infrastructure | Backend at Scale", highlightSkills: ["Go", "Python", "TypeScript", "AWS", "Kubernetes", "Docker", "PostgreSQL", "Redis", "Microservices", "API Design"] },
  { company: "Calm", role: "Senior Full-Stack Engineer", titleOverride: "Senior Full Stack Engineer | Consumer Web | React & Backend", highlightSkills: ["React", "Next.js", "TypeScript", "Python", "Node", "AWS", "PostgreSQL", "Redis", "API Design", "CI/CD"] },
  { company: "Scribd", role: "Senior Full Stack Engineer", titleOverride: "Senior Full Stack Engineer | Content Platform | React & Backend", highlightSkills: ["React", "Next.js", "TypeScript", "Python", "Node", "PostgreSQL", "AWS", "Docker", "API Design", "CI/CD"] },
  { company: "Relativity Space", role: "Senior Software Engineer Backend", titleOverride: "Senior Backend Engineer | Infrastructure | Aerospace Systems", highlightSkills: ["Go", "Python", "AWS", "Kubernetes", "Docker", "Terraform", "PostgreSQL", "CI/CD", "TDD", "API Design"] },
  { company: "BuildOps", role: "Head of AI Center of Excellence", titleOverride: "Senior AI Engineer | LLM Architecture | Full Stack & Platform", highlightSkills: ["Python", "LLMs", "Claude", "Prompt Eng.", "TensorFlow", "PyTorch", "FastAPI", "React", "AWS", "Docker"] },
  { company: "BuildOps", role: "Founding Engineer - Agentic Business Transformation", titleOverride: "Senior Full Stack Engineer | AI Agents | Platform Architecture", highlightSkills: ["Python", "TypeScript", "LLMs", "Claude", "Prompt Eng.", "React", "FastAPI", "AWS", "PostgreSQL", "Docker"] },
  { company: "Hermeus", role: "Cybersecurity Engineer", titleOverride: "Senior Software Engineer | Security & Platform | Infrastructure", highlightSkills: ["Go", "Python", "AWS", "Kubernetes", "Docker", "Terraform", "CI/CD", "TDD"] },
  { company: "TikTok/ByteDance", role: "Software Engineer (multiple)", titleOverride: "Senior Full Stack Engineer | Backend & Platform | AI & Web Apps", highlightSkills: ["Go", "Python", "TypeScript", "React", "AWS", "Kubernetes", "Docker", "PostgreSQL", "Redis", "LLMs", "Microservices"] },
  { company: "Netflix", role: "Software Engineer", titleOverride: "Senior Full Stack Engineer | Backend & Platform | Streaming at Scale", highlightSkills: ["Go", "Python", "TypeScript", "React", "AWS", "Kubernetes", "Docker", "PostgreSQL", "Redis", "Microservices", "API Design"] },
  { company: "Meta", role: "Software Engineer (multiple)", titleOverride: "Senior Full Stack Engineer | Backend & Platform | AI & Web Apps", highlightSkills: ["Python", "TypeScript", "React", "Go", "AWS", "Kubernetes", "Docker", "PostgreSQL", "Redis", "LLMs", "Microservices"] },
  { company: "Google/YouTube", role: "Software Engineer (multiple)", titleOverride: "Senior Full Stack Engineer | Backend & Platform | Distributed Systems", highlightSkills: ["Go", "Python", "TypeScript", "AWS", "Kubernetes", "Docker", "PostgreSQL", "Redis", "Microservices", "API Design", "TensorFlow"] },
  { company: "Amazon", role: "Software Engineer (multiple)", titleOverride: "Senior Full Stack Engineer | Backend & Platform | AWS & Microservices", highlightSkills: ["Go", "Python", "TypeScript", "AWS", "Kubernetes", "Docker", "DynamoDB", "PostgreSQL", "Redis", "Microservices", "API Design"] },
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60);
}

async function main() {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log(`Generating ${roleConfigs.length} customized resumes...`);
  const results: { company: string; role: string; filename: string }[] = [];

  for (let i = 0; i < roleConfigs.length; i++) {
    const config = roleConfigs[i];
    const filename = `Weylin_Wagnon_resume_${slugify(config.company)}_${slugify(config.role)}.pdf`;
    const outputPath = path.join(outputDir, filename);

    console.log(`[${i + 1}/${roleConfigs.length}] ${config.company} - ${config.role}`);

    try {
      await renderToFile(
        <Resume
          titleOverride={config.titleOverride}
          highlightSkillsOverride={config.highlightSkills}
        />,
        outputPath,
      );
      results.push({ company: config.company, role: config.role, filename });
    } catch (err) {
      console.error(`  FAILED: ${err}`);
    }
  }

  // Write results index
  const indexPath = path.join(outputDir, "index.json");
  fs.writeFileSync(indexPath, JSON.stringify(results, null, 2));
  console.log(`\nGenerated ${results.length} of ${roleConfigs.length} resumes. Index at ${indexPath}`);
  const failedCount = roleConfigs.length - results.length;
  if (failedCount > 0) {
    console.error(`Failed to generate ${failedCount} resume(s). See the per-role errors above.`);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error("Failed:", err);
  process.exit(1);
});
