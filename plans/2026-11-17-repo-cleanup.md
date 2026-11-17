# Resume repository cleanup

Scope: the three remaining repository tasks in TODO.md. LinkedIn remains deferred.

1. Lock current base and compact PDF output before editing; keep the publication regression test. Add targeted tests for canonical skill highlighting and batch failure reporting before changing those behaviors.
2. Remove unused batch `csvPath` and `topExperience`. Classify swallowed per-role errors as masking fallback behavior: continue collecting successful results, retain explicit failure diagnostics and the partial index, and finish nonzero if any render failed.
3. Consolidate skills into shared data used by both layouts. Preserve the base PDF's labels, order, highlighting, and content; retain intentional compact selections and normalize legacy Node/Claude highlight names. No new dependencies or broad layout redesign.
4. Track compact and batch entrypoints and any additional required inputs; expose consistent npm commands; create output directories on clean runs. Do not publish compact or role-specific resumes over the base website PDF.
5. Verify targeted tests, typecheck/static checks, fresh-install base/compact/batch generation, PDF text and rendered pages, and clean diffs. Update process documentation and TODO completion status.

Grounded fail-safe to preserve: base generation only replaces the stable published PDF after a successful render. No other compatibility shim is planned.

Review: use a separate reviewer for this plan and the final diff. Preserve intentional styling and resume claims. Existing task-list changes belong to this requested work.

## Completion evidence

- Separate plan and final code review approved without material findings.
- Added regression checks before behavior changes: the original compact CLI failed without an output directory, legacy aliases failed to highlight, and a partially failed batch incorrectly exited zero.
- Fresh dependency install passed all seven tests, typecheck, base build, and compact build. The batch regression runs the real CLI twice: 140 successes plus one deliberate failure, then all 141 successes after repair.
- Both base PDF pages render pixel-identically to the pre-cleanup PDF. Compact PDF remains one page and was visually inspected; only its Node/Claude labels were canonicalized.
- JavaScript syntax checks and diff whitespace checks passed. No lint or separate security scanner is configured; no dependencies were added.
- Swallowed batch failure behavior was replaced with explicit nonzero status. Existing atomic base-PDF publication and the two documented legacy skill aliases remain tested fail-safe/compatibility behavior.
- All scoped cleanup passes are complete. The compact resume's older experience wording and metrics are recorded separately in TODO.md for content review; LinkedIn remains deferred.
