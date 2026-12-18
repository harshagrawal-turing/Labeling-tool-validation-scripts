# Requirements - labeling-g / 1017-proactive-assistant-7-day-longitudinal-eval / day4-checkpoint-5019

> Script side of project 1017 ("582264789 | EVAL - Proactive Assistant - 7-Day Longitudinal Proactive
> Eval"), Day 4 Checkpoint (trigger 5019). Built from the merged handoff of 13 Dec 2026. The project-wide rules (client
> rules, seed, RWA and logging rules, rulings of 12-13 Dec, open rulings R1-R14) and the QD side live
> in agentic-reviewer-qd: instances/labeling-g/projects/proactive-assistant-7-day-longitudinal-proactive-eval-1017/requirements.md. This file does not repeat them; rule ids (C1, S3, A2, L1, R12 ...) point there.
>
> Task ids are 1358xxx; short ids use the last three digits. No rater names, emails or tokens here.

## Context

- **Script:** `pa7d-validator-seed` v1.13.19 (v1.13.18 plus patch_v11319), a generated file (built from `src/validator.template.js` +
  `src/field_catalogue.json` + `src/project-config-id-1017.json` by `build_validator.py`; none of
  them is in this repo). Hand edits are lost on the next build.
- **Breakpoint:** seedDataValidation.
- **Live status:** **Unconfirmed.** Read the version line printed in one recent 5019 run.
- **Judges in the same pipeline:** QD-1, QD-2, QD-3, QD-4, QD-6 (seed variants).
- **Blocking:** only script errors block. The judges (Agentic Reviewer) are advisory.
- **Severity (Quality Guide B4):** Must fix = error (only where the rater can do the fix); Check with
  rater = warning; Escalate = warning routed to the lead the same day; Note only = logs.

## What the script checks today

Runs at "Submit & continue" on the seedDataValidation breakpoint (on Day 5, before any Day 5
logging). Checks the profile and the whole Days 1-4 stage.

Checks (current, v1.13.19; v1.13.18 plus the supporting-screenshot note):
- Every message form: a screenshot on every form that logs a message; the exact text present and not
  a placeholder ("see screenshot", "same as above"); Time Seen readable as one time with AM or PM;
  Day Seen is a study day of its stage; exact duplicates (same day, time and text); declared form
  counts.
- Q7 gate both ways: loss tags and a rationale when 2a = No or 2b = Not Worthwhile at All, N/A
  otherwise, N/A never with a loss tag.
- Value coherence: Category 5 tip with personal sources; 2c Not Personalized with Email, Calendar or
  Past Chat in 5a; 5a No Personal Context with a personal source; 1d Act without 6a Executed
  End-to-End, or the reverse.
- Daily forms: four forms with 12b day labels in order; 12a None combined with a miss; a miss with no
  12b; 11a and 11b N/A on Day 1; 9b or 10 N/A on a day with something to rate; quiet-day and Morning
  Briefing value checks; a delivered follow-through (11a) with no User-Delegated message that day or
  the day before.
- Day 1 setup notes: blocked when blank or unrecognisable, reminder when partial.
- Both seed records (blocked when neither a record nor "No ... seed." is written).
- Answers entered ahead (weekly answers or a Days 5-7 daily form): reminder, Days 1-4 checked as
  usual. Both Days 5-7 daily answers and weekly answers present: wrong pipeline, one lead warning.
- 6a (v1.13.17/18): warning on 1a = Day Shape, FYI & Topic Digest with 6a = Homework Dump on an
  unprompted message (1b = Agent-Inferred); run-log notes for Homework Dump rated Useful and for more
  than half of five or more unprompted messages logged as Homework Dump.
- Lead lines: time zone outside the US; Gemini day from Day 2 with no Morning Briefing; no message
  drawn from email or calendar; gig or AI-training occupation; messages mentioning the study, Turing
  or a gig platform.

## Changes required

| # | Change | Source | Status | Expected on test tasks |
|---|---|---|---|---|
| SC-1 | Port `patches/patch_v11317.py`, `patch_v11318.py` and `patch_v11319.py` into `src/validator.template.js` before any rebuild. The scripts are generated; a rebuild from the current template drops the 8 Dec 6a warning and notes. | Handoffs 2, 3; bundle README | Needed | Rebuilt script equals v1.13.19 byte for byte (or differs only in its build stamp). |
| SC-2 | Confirm which version runs live and record it in `metadata.yml` (`deployed`). | Merged START-HERE | Needed | Version line of one recent run copied into metadata. |
| SC-4 | Warning for consecutive message forms whose Time Seen is within 2 minutes (possible same-topic bubbles split into several forms; L1 one message = one form). Warning only: the judge decides whether they are one message. | Handoff 1 #8 | Draft | 507, 522, 565 warn; tasks with spaced messages do not. |
| SC-6 | Extend the study / gig term list behind the lead notes (messages and seed wording): Turing, Mercor, Handshake, micro1, Terac, Jibble, Snorkel, Deel, Codefeast, CrowdGen, Sovrano, Claru, Applause, Appen, TELUS, "789", "proactive-assistant-eval". Text only: screenshots are the judges' job. Follow ruling L4: minor background items are not flagged. | Handoff 1 #11 | Draft | 365, 522, 568 produce notes; no new block anywhere. |
| SC-9 | Proposed 8 Dec, not yet ruled (form-rule conflicts note): 1d vs 6a pairs beyond Act / Executed (Inform with Ready-to-Approve, Suggest with Informational or Homework Dump); loss tag 4 vs 6a; 9b, Style and 11a rated on a day with nothing to rate; 9b rated with no push; rater spread on 6a, 1a, 1d, 2c, 11b as a run-log note. | Form-rule conflicts note, 8 Dec | Blocked on R12 | - |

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