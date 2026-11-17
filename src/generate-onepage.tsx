import React from "react";
import { renderToFile } from "@react-pdf/renderer";
import { ResumeOnePage } from "./resume-onepage";
import path from "path";
import { mkdir } from "node:fs/promises";

const outputDir = path.resolve(__dirname, "..", "outputs");
const date = new Date().toISOString().slice(0, 10);
const outputPath = path.join(outputDir, `${date}-resume-cv-weylin-wagnon-onepage.pdf`);

async function main() {
  console.log(`Generating one-page resume PDF...`);
  await mkdir(outputDir, { recursive: true });
  await renderToFile(<ResumeOnePage />, outputPath);
  console.log(`Saved to ${outputPath}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
