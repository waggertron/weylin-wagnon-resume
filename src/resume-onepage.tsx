import React from "react";
import { Document, Page, Text, View, StyleSheet, Link, Font } from "@react-pdf/renderer";
import path from "path";
import { resumeData, compactSkillSections } from "./resume-data";

// Register Lora (serif) + Inter (UI text) — same families as the 2-page resume
const fontsDir = path.join(__dirname, "assets", "fonts");
Font.register({ family: "Lora", src: path.join(fontsDir, "Lora-Regular.ttf") });
Font.register({ family: "Lora-Bold", src: path.join(fontsDir, "Lora-Bold.ttf") });
Font.register({ family: "Lora-Italic", src: path.join(fontsDir, "Lora-Italic.ttf") });
Font.register({ family: "Inter", src: path.join(fontsDir, "Inter-Regular.ttf") });
Font.register({ family: "Inter-Bold", src: path.join(fontsDir, "Inter-Bold.ttf") });

// Color palette — matching the 2-page green scheme
const sidebarBg = "#1E2E1E";
const sidebarText = "#e0e0e0";
const sidebarMuted = "#b8ccb0";
const sidebarBorder = "#5e735e";
const accentGreen = "#3a4d3a";
const accentMid = "#6b8f6b";
const accentLight = "#5a8a5a";
const pillBg = "#455F45";
const pillText = "#dde8dd";
const bodyText = "#333333";
const mutedText = "#666666";
const lightText = "#888888";

const s = StyleSheet.create({
  page: {
    fontFamily: "Lora",
    fontSize: 10,
    color: bodyText,
    lineHeight: 1.4,
    letterSpacing: 0.3,
  },
  container: {
    flexDirection: "row",
    flex: 1,
  },

  // LEFT SIDEBAR
  sidebar: {
    width: 175,
    backgroundColor: sidebarBg,
    color: sidebarText,
    paddingTop: 18,
    paddingBottom: 14,
    paddingLeft: 14,
    paddingRight: 12,
  },
  sidebarSectionTitle: {
    fontSize: 8,
    fontFamily: "Inter-Bold",
    color: sidebarMuted,
    textTransform: "uppercase",
    letterSpacing: 1.5,
    marginTop: 12,
    marginBottom: 2,
    paddingBottom: 3,
    borderBottom: `0.75 solid ${sidebarBorder}`,
  },
  contactItem: {
    marginBottom: 3,
  },
  contactLabel: {
    fontSize: 6.5,
    fontFamily: "Inter-Bold",
    color: sidebarMuted,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 0,
  },
  contactValue: {
    fontSize: 8,
    color: "#ccc",
  },
  contactLink: {
    fontSize: 8,
    color: "#ccc",
    textDecoration: "none",
  },

  // Skill pills
  skillCategory: {
    marginTop: 4,
    marginBottom: 3,
  },
  skillCategoryLabel: {
    fontSize: 8,
    fontFamily: "Inter-Bold",
    color: sidebarMuted,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 1,
    paddingBottom: 1,
    borderBottom: `0.5 solid ${sidebarBorder}`,
  },
  pillRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 2,
  },
  pill: {
    backgroundColor: pillBg,
    color: pillText,
    fontSize: 7,
    fontFamily: "Inter-Bold",
    paddingHorizontal: 5,
    paddingTop: 2,
    paddingBottom: 3,
    borderRadius: 2,
    lineHeight: 1,
  },
  pillHighlight: {
    backgroundColor: accentMid,
    color: "#ffffff",
    fontSize: 7,
    fontFamily: "Inter-Bold",
    paddingHorizontal: 5,
    paddingTop: 2,
    paddingBottom: 3,
    borderRadius: 2,
    lineHeight: 1,
  },

  // Education
  eduSchool: {
    fontSize: 8.5,
    fontFamily: "Lora-Bold",
    color: "#fff",
  },
  eduDegree: {
    fontSize: 8,
    color: "#ccc",
    marginTop: 1,
  },
  eduDate: {
    fontSize: 7.5,
    color: sidebarMuted,
    marginTop: 1,
  },

  interestsText: {
    fontSize: 8,
    color: "#ccc",
    lineHeight: 1.4,
  },

  // MAIN CONTENT
  main: {
    flex: 1,
    paddingTop: 26,
    paddingBottom: 18,
    paddingLeft: 24,
    paddingRight: 28,
  },
  nameHeader: {
    marginBottom: 8,
    paddingBottom: 8,
    borderBottom: `2 solid ${accentMid}`,
  },
  name: {
    fontSize: 24,
    fontFamily: "Lora",
    color: accentGreen,
    letterSpacing: 0.8,
    marginBottom: 6,
    lineHeight: 1.1,
  },
  titleLine: {
    fontSize: 10,
    fontFamily: "Lora",
    color: accentMid,
    letterSpacing: 0.3,
  },
  taglineLine: {
    fontSize: 8.5,
    fontFamily: "Lora-Italic",
    color: lightText,
    marginTop: 3,
  },

  mainSectionTitle: {
    fontSize: 10,
    fontFamily: "Lora-Bold",
    color: accentGreen,
    textTransform: "uppercase",
    letterSpacing: 1.5,
    marginTop: 6,
    marginBottom: 6,
    paddingBottom: 4,
    borderBottom: `1.5 solid ${accentMid}`,
  },

  expEntry: {
    marginBottom: 6,
  },
  expHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 2,
  },
  expTitleRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 6,
  },
  expCompany: {
    fontSize: 10.5,
    fontFamily: "Lora-Bold",
    color: accentLight,
  },
  expSeparator: {
    fontSize: 10,
    color: mutedText,
  },
  expRole: {
    fontSize: 10,
    fontFamily: "Lora-Bold",
    color: accentGreen,
  },
  expDate: {
    fontSize: 9,
    color: mutedText,
  },
  bulletRow: {
    flexDirection: "row",
    marginBottom: 1.5,
  },
  expDescription: {
    fontSize: 8.5,
    color: mutedText,
    lineHeight: 1.4,
    marginBottom: 4,
  },
  bulletChar: {
    width: 10,
    fontSize: 8,
    color: accentMid,
    paddingTop: 0.5,
  },
  bulletText: {
    flex: 1,
    fontSize: 8.5,
    color: "#444",
    lineHeight: 1.4,
  },
  boldText: {
    fontFamily: "Lora-Bold",
  },

  // Earlier roles — compact single block
  earlierText: {
    fontSize: 8.5,
    color: "#444",
    lineHeight: 1.5,
  },
  earlierCompany: {
    fontFamily: "Lora-Bold",
    color: accentLight,
  },
});

const metricStyle = StyleSheet.create({
  metric: {
    fontFamily: "Lora-Bold",
    color: accentGreen,
    textDecoration: "underline",
  },
});

// Renders **bold** and ~~metric~~ inline markup, matching the 2-page resume
const renderInline = (text: string) =>
  text.split(/(\*\*[^*]+\*\*|~~[^~]+~~)/).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <Text key={i} style={s.boldText}>{part.slice(2, -2)}</Text>;
    }
    if (part.startsWith("~~") && part.endsWith("~~")) {
      return <Text key={i} style={metricStyle.metric}>{part.slice(2, -2)}</Text>;
    }
    return <Text key={i}>{part}</Text>;
  });

const Bullet = ({ text }: { text: string }) => (
  <View style={s.bulletRow}>
    <Text style={s.bulletChar}>{"•"}</Text>
    <Text style={s.bulletText}>{renderInline(text)}</Text>
  </View>
);

const Pill = ({ text, highlight }: { text: string; highlight?: boolean }) => (
  <Text style={highlight ? s.pillHighlight : s.pill}>{text}</Text>
);

// Curated, condensed content for the one-pager. Featured roles keep headline
// metrics; older roles collapse into a single "Earlier" line. Uplabs omitted.
const featured = [
  {
    company: "Syntrologie AI",
    description: resumeData.experience[0].description,
    role: "Lead Full Stack Engineer (AI)",
    date: "2025 – Present",
    bullets: [
      "Architected platform infrastructure from scratch — design system, B2B auth, CI/CD, and automated type generation across a Next.js / FastAPI microservices codebase, cutting deployment time by ~~50%~~",
      "Cut cloud costs ~~40%~~ via Karpenter node right-sizing and KEDA autoscaling, and drove testing from zero to ~~95% coverage~~ across unit, integration, and Playwright E2E suites",
    ],
  },
  {
    company: "Coinbase (Contract)",
    role: "Senior Software Engineer, Content",
    date: "2024",
    bullets: [
      "Cut annual operating costs over ~~$100k~~ by streamlining the content modeling framework across business units, editorial, and localization workflows, with zero-downtime cache and firewall replacement at peak traffic",
    ],
  },
  {
    company: "Nivelo",
    role: "Senior Software Engineer, Backend",
    date: "2023",
    bullets: [
      "Enabled reliable processing of ~~$1B+/month~~ in payroll by leading core backend API upgrades, and modernized a legacy monolith into independently deployable, versioned service modules",
    ],
  },
  {
    company: "One Finance",
    role: "Senior Software Engineer, Platform",
    date: "2021 – 2022",
    bullets: [
      "Prevented over ~~$40k/week~~ in fraud losses with a real-time TensorFlow detection API, and blocked credential-stuffing attacks via a low-latency Go WAF on AWS WAF, Lambda, and Redis",
    ],
  },
  {
    company: "Whip Media",
    role: "Backend Engineer",
    date: "2019 – 2021",
    bullets: [
      "Scaled the public TVDB v4 API to ~~30B+ requests/month~~ with full v2/v3 backward compatibility, and decomposed 2 cornerstone monoliths into horizontally scalable microservices",
    ],
  },
];

const earlier = [
  { company: "Bitmob", detail: "Lead Engineer, Fullstack — grew a contracting marketplace from zero to ~~$4M~~ valuation at exit" },
  { company: "Gravity Brands", detail: "Backend Engineer — supported ~~$45M/year~~ in e-commerce revenue on Django/Node + serverless AWS" },
  { company: "Codesmith", detail: "Director of Machine Learning — built an advanced ML course for mid-to-senior engineers" },
  { company: "FACT", detail: "Manager — migrated health records to a HIPAA-compliant database and automated billing/reporting" },
];

export const ResumeOnePage = () => {
  const d = resumeData;

  return (
    <Document>
      <Page size="LETTER" style={s.page}>
        <View style={s.container}>

          {/* LEFT SIDEBAR */}
          <View style={s.sidebar}>
            <Text style={s.sidebarSectionTitle}>Contact</Text>
            <View style={s.contactItem}>
              <Text style={s.contactLabel}>Email</Text>
              <Link src={`mailto:${d.contact.email}`} style={s.contactLink}>
                <Text>{d.contact.email}</Text>
              </Link>
            </View>
            <View style={s.contactItem}>
              <Text style={s.contactLabel}>Phone</Text>
              <Text style={s.contactValue}>{d.contact.phone}</Text>
            </View>
            <View style={s.contactItem}>
              <Text style={s.contactLabel}>Location</Text>
              <Text style={s.contactValue}>{d.contact.location}</Text>
            </View>
            <View style={s.contactItem}>
              <Text style={s.contactLabel}>LinkedIn</Text>
              <Link src={`https://${d.contact.linkedin}`} style={s.contactLink}>
                <Text>{d.contact.linkedin}</Text>
              </Link>
            </View>
            <View style={s.contactItem}>
              <Text style={s.contactLabel}>Portfolio</Text>
              <Link src={`https://${d.contact.portfolio}`} style={s.contactLink}>
                <Text>{d.contact.portfolio}</Text>
              </Link>
            </View>
            <View style={s.contactItem}>
              <Text style={s.contactLabel}>GitHub</Text>
              <Link src={`https://${d.contact.github}`} style={s.contactLink}>
                <Text>{d.contact.github}</Text>
              </Link>
            </View>

            <Text style={s.sidebarSectionTitle}>Core Skills</Text>

            {compactSkillSections.map(section => (
              <View key={section.label} style={s.skillCategory} wrap={false}>
                <Text style={s.skillCategoryLabel}>{section.label}</Text>
                <View style={s.pillRow}>
                  {section.items.map(name => (
                    <Pill key={name} text={name} highlight={section.highlighted.includes(name)} />
                  ))}
                </View>
              </View>
            ))}

            <Text style={s.sidebarSectionTitle}>Education</Text>
            <Text style={s.eduSchool}>{d.education.school}</Text>
            <Text style={s.eduDegree}>{d.education.degree}</Text>
            <Text style={s.eduDate}>{d.education.date}</Text>
          </View>

          {/* MAIN CONTENT */}
          <View style={s.main}>
            <View style={s.nameHeader}>
              <Text style={s.name}>{d.name}</Text>
              <Text style={s.titleLine}>{d.title}</Text>
              <Text style={s.taglineLine}>{d.tagline}</Text>
            </View>

            <Text style={s.mainSectionTitle}>Experience</Text>
            {featured.map((exp, i) => (
              <View key={i} style={s.expEntry} wrap={false}>
                <View style={s.expHeader}>
                  <View style={s.expTitleRow}>
                    <Text style={s.expCompany}>{exp.company}</Text>
                    <Text style={s.expSeparator}>|</Text>
                    <Text style={s.expRole}>{exp.role}</Text>
                  </View>
                  <Text style={s.expDate}>{exp.date}</Text>
                </View>
                {exp.description ? <Text style={s.expDescription}>{exp.description}</Text> : null}
                {exp.bullets.map((bullet, j) => (
                  <Bullet key={j} text={bullet} />
                ))}
              </View>
            ))}

            <Text style={s.mainSectionTitle}>Earlier</Text>
            {earlier.map((e, i) => (
              <View key={i} style={s.bulletRow} wrap={false}>
                <Text style={s.bulletChar}>{"•"}</Text>
                <Text style={s.earlierText}>
                  <Text style={s.earlierCompany}>{e.company}</Text>
                  {" — "}
                  {renderInline(e.detail)}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </Page>
    </Document>
  );
};
