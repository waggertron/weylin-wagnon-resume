import { test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { Resume } from "./resume";
import { ResumeOnePage } from "./resume-onepage";

function pills(element: React.ReactNode): { text: string; highlight?: boolean }[] {
  const result: { text: string; highlight?: boolean }[] = [];
  function visit(node: React.ReactNode) {
    if (!React.isValidElement<{ text: string; highlight?: boolean; children?: React.ReactNode }>(node)) return;
    if (typeof node.type === "function" && node.type.name === "Pill") {
      result.push({ text: node.props.text, highlight: node.props.highlight });
    }
    React.Children.forEach(node.props.children, visit);
  }
  visit(element);
  return result;
}

test("standard skill labels, ordering, and default highlights stay stable", () => {
  const actual = pills(Resume());
  assert.deepEqual(actual.map(skill => skill.text), [
    "JavaScript", "Python", "Go", "TypeScript", "SQL",
    "Node.js", "Express", "FastAPI", "Flask", "Gin", "Django", "Nginx",
    "AWS", "Docker", "Kubernetes", "Terraform", "Linux", "Argo", "Kafka",
    "PostgreSQL", "DynamoDB", "MongoDB", "Redis", "MySQL", "GraphQL",
    "React", "Next.js", "HTML", "CSS", "Tailwind", "WebSockets", "SSE",
    "LLMs", "Claude API", "Codex", "Gemini", "Cursor", "DeepSeek", "Prompt Eng.", "Instructor", "LangChain", "RAG", "MLOps", "PyTorch", "Scikit-Learn",
    "API Design", "System Design", "CI/CD", "TDD", "GitOps", "Microservices", "CQRS", "Event-Driven", "Serverless",
    "SQLAlchemy", "GORM", "Prisma", "Pydantic", "Axios", "Socket.io", "Pandas", "NumPy", "Boto3", "Jest",
    "Stripe", "PayPal", "HyperWallet", "Twilio", "Algolia", "CloudSearch", "Contentful", "Sentry", "Datadog", "Shopify", "Squarespace", "Stytch",
    "EC2", "S3", "SQS", "Lambda", "SNS", "SES", "Secrets Mgr", "EKS", "ECS", "ECR", "Step Functions", "WAF", "CloudFront", "CodeDeploy", "Terraform Cloud", "GitHub Actions",
    "Distributed Systems", "Docker Compose", "Prometheus", "Grafana", "OpenAPI", "OAuth", "Git", "Playwright", "Pytest", "FFMPEG", "TensorFlow", "NLP",
  ]);
  assert.deepEqual(actual.filter(skill => skill.highlight).map(skill => skill.text), [
    "JavaScript", "Python", "Go", "TypeScript", "Express", "FastAPI", "Flask",
    "AWS", "Docker", "Kubernetes", "PostgreSQL", "DynamoDB", "MongoDB", "Redis", "MySQL",
    "React", "Next.js", "HTML", "CSS", "LLMs", "Claude API", "Prompt Eng.", "API Design",
  ]);
});

test("an explicit empty highlight override suppresses every default highlight", () => {
  assert.deepEqual(pills(Resume({ highlightSkillsOverride: [] })).filter(skill => skill.highlight), []);
});

test("the compact resume retains its curated selection and highlights", () => {
  const actual = pills(ResumeOnePage());
  assert.deepEqual(actual.map(skill => skill.text), [
    "JavaScript", "Python", "Go", "TypeScript", "SQL", "Node.js",
    "Express", "FastAPI", "Flask", "Gin", "Django",
    "AWS", "Docker", "Kubernetes", "Terraform", "Linux", "Argo",
    "PostgreSQL", "DynamoDB", "MongoDB", "Redis", "MySQL",
    "React", "Next.js", "HTML", "CSS", "Tailwind", "WebSockets",
    "LLMs", "Claude API", "Prompt Eng.", "LangChain", "RAG", "PyTorch", "TensorFlow",
    "API Design", "System Design", "CI/CD", "TDD", "Microservices", "Serverless",
  ]);
  assert.deepEqual(actual.filter(skill => skill.highlight).map(skill => skill.text), [
    "JavaScript", "Python", "Go", "Node.js", "Express", "FastAPI", "Flask", "AWS", "Docker", "Kubernetes",
    "PostgreSQL", "DynamoDB", "MongoDB", "Redis", "React", "Next.js", "LLMs", "Claude API", "Prompt Eng.", "API Design",
  ]);
});

test("legacy batch names highlight their canonical skill labels", () => {
  const actual = pills(Resume({ highlightSkillsOverride: ["Node", "Claude"] }));
  assert.deepEqual(actual.filter(skill => skill.highlight).map(skill => skill.text), ["Node.js", "Claude API"]);
});
