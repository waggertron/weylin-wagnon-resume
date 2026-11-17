# Tasks

- [ ] Update LinkedIn to reflect the current resume. Compare the profile with `src/resume-data.ts`, then update the headline, About section, and experience entries. Deferred at Weylin's request; no LinkedIn changes have been made.
- [x] Consolidate skill lists across resume data and layouts, including consistent names for batch highlighting (`Node.js` versus `Node`, `Claude API` versus `Claude`). Base rendered pages verified pixel-identical; compact selection preserved with canonical labels.
- [x] Clean up batch generation: remove unused `csvPath` and `topExperience` declarations, and return a nonzero exit status when any resume fails to generate. Verified partial failure/recovery across all 141 roles.
- [x] Finish build-input tracking for the one-page and batch generators. Clean dependency install, seven regression tests, typecheck, and base/compact builds pass using only tracked or newly allowed inputs.
- [ ] Review the compact resume's existing curated experience content against the current base resume. It still uses an older Syntrologie title and metrics; preserved during the structural cleanup rather than revising accomplishments without a content review.
- [x] Publish the latest resume at `outputs/resume.pdf`, update both website links, and make the base build refresh the stable PDF after successful generation. Deployed and verified on GitHub Pages.
