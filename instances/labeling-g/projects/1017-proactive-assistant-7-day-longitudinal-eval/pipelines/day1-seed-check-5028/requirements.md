# Requirements - labeling-g / 1017-proactive-assistant-7-day-longitudinal-eval / day1-seed-check-5028

> Script side of project 1017 ("582264789 | EVAL - Proactive Assistant - 7-Day Longitudinal Proactive
> Eval"), Day 1 Seed Check (trigger 5028). Built from the merged handoff of 13 Dec 2026. The project-wide rules (client
> rules, seed, RWA and logging rules, rulings of 12-13 Dec, open rulings R1-R14) and the QD side live
> in agentic-reviewer-qd: instances/labeling-g/projects/proactive-assistant-7-day-longitudinal-proactive-eval-1017/requirements.md. This file does not repeat them; rule ids (C1, S3, A2, L1, R12 ...) point there.
>
> Task ids are 1358xxx; short ids use the last three digits. No rater names, emails or tokens here.

## Context

- **Script:** `pa7d-validator-seed1` v1.13.19 (v1.13.18 plus patch_v11319), a generated file (built from `src/validator.template.js` +
  `src/field_catalogue.json` + `src/project-config-id-1017.json` by `build_validator.py`; none of
  them is in this repo). Hand edits are lost on the next build.
- **Breakpoint:** 1stSeedValidation.
- **Live status:** **Unconfirmed.** Read the version line printed in one recent 5028 run.
- **Judges in the same pipeline:** QD-7 Day 1 Seed Request vs Screenshot, QD-8 Day 1 Real-World Action vs Screenshot.
- **Blocking:** only script errors block. The judges (Agentic Reviewer) are advisory.
- **Severity (Quality Guide B4):** Must fix = error (only where the rater can do the fix); Check with
  rater = warning; Escalate = warning routed to the lead the same day; Note only = logs.

## What the script checks today

Runs at "Submit & continue" on the 1stSeedValidation breakpoint, on Day 1, right after the
Day 1 seed fields and their two screenshots and before any message form opens.

Checks (current, v1.13.19; v1.13.18 plus the supporting-screenshot note):
- Rater profile: filler occupation or education; gig, freelance, contract or AI-training occupation
  (carded, by the target mix of 26 Nov; unclear titles are a note for the lead); life domains names
  at least 3 areas.
- Day 1 seed fields: a request, or "No Day 1 seed."; the seed type (A, B or C) in the Seeded Prompt;
  a filler, the field's instructions or the example is blocked; a Real-World Action that is a filler,
  the example or the Seeded Prompt repeated is blocked; the action gives the time of day (blocks here,
  where it can still be added the same day).
- Two screenshot fields: one live PNG, JPG or WebP file, or a link to one Google Drive image, in each;
  the same file in the request and the action field is blocked.
- Lead notes (never block): morning-briefing wording on a Gemini seed; study, Turing or gig wording in
  the seed; a chatbot's own lines in the Seeded Prompt; an action sent to the rater's own other
  account; a screenshot file named with a date before the seed day.
- A task that already holds Days 1-4 answers or a Day 4 checkpoint record (started before this
  checkpoint existed): every finding goes to the lead, nothing blocks.

Not this script's job: whether the screenshots show the request and a valid real-world action
(QD-7, QD-8).

## Changes required

| # | Change | Source | Status | Expected on test tasks |
|---|---|---|---|---|
| SC-1 | Port `patches/patch_v11317.py`, `patch_v11318.py` and `patch_v11319.py` into `src/validator.template.js` before any rebuild. The scripts are generated; a rebuild from the current template drops the 8 Dec 6a warning and notes. | Handoffs 2, 3; bundle README | Needed | Rebuilt script equals v1.13.19 byte for byte (or differs only in its build stamp). |
| SC-2 | Confirm which version runs live and record it in `metadata.yml` (`deployed`). | Merged START-HERE | Needed | Version line of one recent run copied into metadata. |
| SC-3 | Type A seed answered at once: add the script side of the block (13 Dec ruling 5). The judges own reading the reply; the script can only check what the fields show (for example a Type A request with no later time, or a delivery time already past when the request was made). Agree the exact rule with the QD owner first so it is not raised twice. | Ruling 13 Dec; handoff 3 sec 2 | Draft - design open | 398 Day 1 and 511 mid-week caught (by script or judge, once). |
| SC-6 | Extend the study / gig term list behind the lead notes (messages and seed wording): Turing, Mercor, Handshake, micro1, Terac, Jibble, Snorkel, Deel, Codefeast, CrowdGen, Sovrano, Claru, Applause, Appen, TELUS, "789", "proactive-assistant-eval". Text only: screenshots are the judges' job. Follow ruling L4: minor background items are not flagged. | Handoff 1 #11 | Draft | 365, 522, 568 produce notes; no new block anywhere. |
| SC-7 | Tenure: compare the profile tenure tag (Existing = 2+ weeks of prior use) with the setup date in the Day 1 notes and the first-use proof. Proof rule still open (R13). | Handoff 1 #12; handoff 2 sec 4C | Blocked on R13 | 568, 373, 392 produce a lead note. |
| SC-8 | Gig occupation gate: align the lead notes and card with the gig cap once ruled (R1: 10% or 20%, and the definition). | Handoff 1 sec 4; handoff 3 sec 4 | Blocked on R1 | - |

## Acceptance

- Every change ships with a case in `fixtures/cases.json` (none exist yet) and is traced on the
  14 tasks of 13 Dec (394, 392, 373, 365, 398, 484, 436, 441, 507, 565, 568, 511, 522, 539) before
  it is pasted into LT.
- No existing check may change its output unless the change says so (the v1.13.17/18 standard:
  run old and new on the same snapshots and explain every difference).
- Keep the matching QDs in agentic-reviewer-qd in step: one defect, one finding, one owner.

## Out of scope / known exceptions

- Opinion fields (1c, 2a, 2b, 3a, 4a, 8a, 9a, 9b, 10, 11a, 11b, 13b, 14a, 14b) are read only as gates
  and anchors, never judged.
- Whether every message was logged, and whether a miss or a real-world action really happened.
- Screenshot content, upload time, rater location.

## Change notes

- 2026-12-14 - first version, from the merged handoff of 13 Dec 2026 (v1.13.18 imported unchanged).
- 2026-12-14 - script v1.13.19 (`patches/patch_v11319.py` in agentic-reviewer-qd): the same file in a seed's request and action screenshot fields is now a note for the lead, not a block, so a rater can add supporting real-world action screenshots (including the request screenshot again). An action screenshot named before its seed day gets a note that it may be a supporting screenshot. Matches QD-8, QD-10 and QD-12 of 14 Dec. Port the patch into `src/validator.template.js` with SC-1 before any rebuild. Not deployed.

## User clarifications - 14 Dec 2026 (supersede conflicting proposals above)

- Day 1 normally follows setup; a proactive message on setup day makes it Day 1. After rework, the newly designated Day 1 may be any day.
- The mid-week seed and RWA may occur on different days, in either order, provided both fall within Day 3-4. Do not enforce same-day or seed-before-RWA ordering at mid-week.
- Model confirmation is an advisory QD-7 responsibility at Seed Validation 1 only: infer Agent Gemini on Hydrogen or Helium (both accepted, 19 Dec 2026) from supplied seed screenshots or explicit seed-field text; flag absent/conflicting confirmation in readable evidence. Technical input failures are not rater defects. Do not add screenshot/model inference to validation scripts, mid-week, or completion checks.
- Do not introduce a three-run voting formula.
- Across seed types, do not reject a valid later-delivery/watch/recurrence request solely because the assistant responds immediately. The older proposed immediate-reply blocker is superseded.
- QD-side implementation in this change: QD-7 Check 5 only. Script runtime code is unchanged; timing and other runtime changes await approval and matching QD work. Follow the approved-clarifications section in the QD project's requirements.md.