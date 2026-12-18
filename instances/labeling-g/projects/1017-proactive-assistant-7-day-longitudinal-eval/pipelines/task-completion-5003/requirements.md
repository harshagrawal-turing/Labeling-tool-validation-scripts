# Requirements - labeling-g / 1017-proactive-assistant-7-day-longitudinal-eval / task-completion-5003

> Trigger 5003 is the batch re-run path of Task Completion (created 3 Dec 2026, all 8 completion
> judges). It runs the same `pa7d-validator-completion` script as 5001, so it has the same
> requirements: see [task-completion-5001/requirements.md](../task-completion-5001/requirements.md).
> Keep `validation.js` here byte-identical to 5001's; any change to one is made to both.

## Change notes

- 2026-12-14 - first version; same requirements as 5001.
- 2026-12-14 - script v1.13.19 (`patches/patch_v11319.py` in agentic-reviewer-qd): the same file in a seed's request and action screenshot fields is now a note for the lead, not a block, so a rater can add supporting real-world action screenshots (including the request screenshot again). An action screenshot named before its seed day gets a note that it may be a supporting screenshot. Matches QD-8, QD-10 and QD-12 of 14 Dec. Port the patch into `src/validator.template.js` with SC-1 before any rebuild. Not deployed.

## User clarifications - 14 Dec 2026 (supersede conflicting proposals above)

- Day 1 normally follows setup; a proactive message on setup day makes it Day 1. After rework, the newly designated Day 1 may be any day.
- The mid-week seed and RWA may occur on different days, in either order, provided both fall within Day 3-4. Do not enforce same-day or seed-before-RWA ordering at mid-week.
- Model confirmation is an advisory QD-7 responsibility at Seed Validation 1 only: infer Agent Gemini on Hydrogen or Helium (both accepted, 19 Dec 2026) from supplied seed screenshots or explicit seed-field text; flag absent/conflicting confirmation in readable evidence. Technical input failures are not rater defects. Do not add screenshot/model inference to validation scripts, mid-week, or completion checks.
- Do not introduce a three-run voting formula.
- Across seed types, do not reject a valid later-delivery/watch/recurrence request solely because the assistant responds immediately. The older proposed immediate-reply blocker is superseded.
- QD-side implementation in this change: QD-7 Check 5 only. Script runtime code is unchanged; timing and other runtime changes await approval and matching QD work. Follow the approved-clarifications section in the QD project's requirements.md.