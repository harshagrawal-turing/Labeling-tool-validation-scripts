// =============================================================================
// pa7d-validator-completion v1.13.19
// Proactive Assistant 7-Day Longitudinal Evaluation, project 1017 (bug 582264789)
// Gemini Proactive Thread / Instinct / Meta Muse - submission validator.
// GENERATED FILE - edit src/validator.template.js + src/field_catalogue.json,
// then run build_validator.py (binds every key, label and option value from
// src/project-config-id-1017.json). Hand edits die on the next build.
// =============================================================================
//
// WHERE IT RUNS: Task Completion pipeline ONLY ("Submit Evaluation" after Day 7).
//   Checks Days 5-7 and the weekly answers, with counts across both stages.
//   Days 1-4 are re-checked too: if the breakpoint says they are locked, only
//   blocking errors are shown (their warnings were shown at the checkpoint) and
//   each fix names the unlock. Its sibling, pa7d-validator-seed, runs at the
//   Day 4 checkpoint. If the task holds no Days 5-7 daily answers and no weekly
//   answers, this script was registered on the wrong pipeline: one lead-facing
//   warning, nothing else.
//   Judges registered with it: QD-1 to QD-6 (COMPLETION variants).
//
// REQUIREMENT ANCHORS
//   Client doc S1 (Proactive Assistant Human Evals, 7-Day Longitudinal
//   Proactive Eval); Quality Guide (11 Nov 2026) B3 checks M1-M12, D1-D9,
//   W1-W5 and outcome levels B4; Rater Workflow (11 Nov 2026) A4-A10, R1;
//   decisions log rulings P1-P34. Severity (B4):
//     Must fix         -> error   (only where the rater can execute the fix)
//     Check with rater -> warning
//     Escalate         -> warning routed to the lead the same day
//     Note only        -> logs (never shown as a correction)
//
// OWNERSHIP (one defect, one finding, one owner)
//   This script: presence (a screenshot on every form that logs a message), declared
//   form counts, Q7 gate both ways, value coherence (Category 5 / 2c / 5a,
//   1d / 6a), Day Seen range and stage, exact duplicates, a placeholder in the
//   exact text, Time Seen readable as one time with AM or PM, a message logged
//   on Day 1, 11a and 11b N/A on Day 1, a filler occupation or education,
//   answers entered ahead at the checkpoint, daily-form count and 12b day
//   labels, 12a None combined, named-miss presence, quiet-day and Morning
//   Briefing value checks, Day 1 setup notes (blocked when blank or
//   unrecognisable, reminder when partial), Day 1 and mid-week (Day 3 or Day 4)
//   seed records (blocked when neither a record nor "No ... seed." is written;
//   incomplete, repeated or copied records are reminders), a delivered
//   follow-through (11a) with no User-Delegated message logged, assignment
//   match, weekly counts.
//   QD-1..QD-6 (checkpoint and completion): proactive-vs-reply, near-duplicates, text vs
//   screenshot, timestamps, hidden codes, descriptive-field fit, loss-tag fit,
//   named-miss substance, setup and seed substance, weekly rationale grounding.
//   Never checked by anyone automated: opinion fields 1c, 2a, 2b, 3a, 4a, 8a,
//   9a, 9b, 10, 11a, 11b, 13b, 14a, 14b (read here only as gates and anchors,
//   never judged; the one exception is the Day 1 rule for 11a and 11b, which
//   is about the day, not the opinion); whether every message was logged
//   (QD-4 checks only the messages a daily rationale names); whether a miss or a
//   real-world action was real (Quality Guide: "What cannot be verified"). Since
//   judges v2.30 / v1.10 the action judges raise an action the evidence shows was
//   made just to act on (sent to the rater's own other account, or the
//   assistant's output passed on); this script only notes it for the lead.
//
// PROVENANCE
//   Fork base: v3_2_4.js (GDM hub) for engine conventions only: root fallback
//   chain, per-field findings merge, fuzzy action de-dup, Problem/Fix/Why
//   contract, loud logs. REMOVED-ON-FORK (cannot fire on a debug-free diary
//   study): every debug-paste check (looks-like-debug, omission marker, content
//   anchors A-D, byte-identical pairs, Model ID identity, footprints, MT/ST,
//   stale turn slots). REMOVED in v1.1.0: the label/key-guessing adapter of
//   v1.0.0 (stage inference, index-token inference): the config is now bound.
//
// CHANGELOG
//   v1.13.19 (14 Dec 2026) The same file in a seed's request and action screenshot fields is a note for the lead, not a block:
//           supporting screenshots are allowed in the action field. An action screenshot named before its seed day gets a note
//           that it may be a supporting screenshot. Request screenshots keep the old note.
//   v1.13.18 (8 Dec 2026) The 6a warning of v1.13.17 fires only on a message the assistant sent unprompted (1b = Agent-Inferred).
//           Calibration of 8 Dec: 1358431 logs the same requested daily planning checklist on six days, and the judge passed all six,
//           so Day Shape with Homework Dump is right on a routine the rater asked for. The two run-log notes are unchanged.
//   v1.13.17 (8 Dec 2026) Effort rating (6a), after the client's calibration of 7 Dec (1358371: every unprompted update logged as
//           Homework Dump). One warning: Day Shape, FYI & Topic Digest in 1a with Homework Dump in 6a (the first is "without an
//           urgent action item", the second is a message that left work to the rater). Two run-log notes, not sent to the rater:
//           Homework Dump forms rated Useful in 2a (an opinion answer), and more than half of five or more unprompted messages
//           logged as Homework Dump. No existing check changed.
//   v1.13.16 (3 Dec 2026) Text only. Day Seen and Time Seen are when a message arrived, the day and time shown on it in the
//           thread, not when it was opened (QC 1358394: both of its blocks were right). The Day 1, 11a delivery, Morning Briefing
//           and Time Seen fixes now say so. 1.13.14 and 1.13.15 (a next-day tolerance) were withdrawn and are skipped.
//   v1.13.13 (2 Dec 2026) A time written against am/pm ("1:33pm", "5:05PM") counts as the action's time (it was missed on 1358553).
//   v1.13.12 (2 Dec 2026) Three notes and one block from the vetting of 1-2 Dec. A seed screenshot whose file name is dated
//           before its seed day is a note for the lead: a name made by the device or an app is stamped when the image was taken or
//           passed on, never before, so the request was sent or the action done before that day (1358472, 1358568). The
//           Real-World Action must give the time of day (Rater Workflow A6: "what, where and when"): it blocks at the seed
//           checkpoints, where it can be added the same day, and is a note for the lead later; a calendar event shows when it
//           happens, never when it was added. Logged messages that mention the study, Turing or a gig or AI-training platform are
//           a note for the lead (briefs relaying study reminders and platform mail: 1358421, 1358413, 1358381, 1358489).
//   v1.13.11 (27 Nov 2026) The screenshot standard of 24 Nov is checked on tasks whose Day 1 is on or after 21 Nov, as the Seed and
//           Real-World Action Guide says: on an earlier task (or a late Day 1 checkpoint) a file named like a photo or a forwarded image
//           is a run-log note, not a warning. The morning-briefing wording note on a seed is for Gemini tasks only (decision of 27 Nov:
//           Instinct and Meta Muse may seed a briefing).
//   v1.13.10 (27 Nov 2026) A file named like a camera photo or a forwarded image ("IMG-20261120-WA0001.jpg",
//           "IMG_20261120_094312.jpg", "PXL_...", "IMG_1234.HEIC") in a message or seed screenshot field: a warning that never
//           blocks (case 1358427: photos of a phone). The judges look at the image itself; the name alone is not proof, so a
//           screenshot sent on through a chat app changes nothing. Lead lines now show on every task, whatever its start date
//           (an issue is an issue): a time zone outside the United States, a Gemini day from Day 2 with no Morning Briefing, a
//           week with no message drawn from email or calendar, and a gig, freelance, contract or AI-training occupation (at a
//           late Day 1 checkpoint a warning, not the card). The Day 4 and Day 7 date reminders stay with the rules of 24 Nov.
//   v1.13.9 (26 Nov 2026) Occupation, by the study owner's target mix: "students/early-career adults, full-time working
//           professionals (non-tech and tech), and parents/household managers. Do not over-index on full-time
//           gig/freelance contractors". A bare "Contractor" is carded again (in this rater pool it is mostly contract work;
//           a building contractor clears it with "General contractor"). A title that names a target group next to the gig,
//           freelance or AI-training work ("Freelancer/Student", "Stay-at-home mom, DoorDash on weekends"), or names
//           another job with the gig work as a side job ("Software engineer, freelance on weekends"), passes with a note
//           for the lead, who owns the mix. "Full-time" gig or freelance work is always carded, and "part-time student"
//           does not count as a student ("Freelancer/Part time student" is carded).
//   v1.13.8 (26 Nov 2026) Occupation, tested on 330 titles incl. 24 real ones and two hold-out sets. AI-training work is read as a phrase, so
//           titles that sound like a staff job are still caught ("AI Evaluation Specialist", "LLM trainer", "Search quality
//           rater", "Rater"); a phrase that only names the field of a staff job passes ("AI training engineer", "Genome
//           annotation scientist"). A contractor is stopped only when the title says contract work ("Data analyst
//           contractor", "IT contractor", "Contractor at Meta"); trade contractors pass ("Pool contractor"). Unclear titles
//           pass with a run-log note for the lead, never a card: "Contractor", "Prompt engineer", "AI consultant",
//           "Generalist", "Software engineer at Scale AI", "AI training manager".
//   v1.13.7 (26 Nov 2026) Occupation (client: "Avoid over-recruiting full-time gig workers or freelance contractors"; the
//           25 Nov delivery check failed every arm on freelancer share). The gate now also stops freelance and contract
//           work and AI-training and data-annotation work (Seed and Real-World Action Guide 06 counts these as gig work),
//           not only gig-platform jobs: "BA Data Annotation" and "Freelance data analyst" passed before. Still passing: an
//           employee of a gig company, a trade or government contractor, a "contract" job title that is not contract work
//           ("Contract manager"); "Self-employed" passes with a note for the lead. The card asks for the main job as a
//           plain job title, with examples from the study's target mix, and no longer tells the rater how to approve
//           themselves: an approved rater is told by the lead what to add. A task that started before the rules of 24 Nov
//           now gets a run-log note for the lead's recruiting check (nothing shown to the rater).
//           Two new run-log notes for the lead (the judges own the verdict; nothing shown to the rater, nothing blocks):
//           a Seeded Prompt that holds a chatbot's own lines (written with another AI tool: Guide 06, "Never use another
//           AI tool to write it"), and a Real-World Action sent to the rater's own other account or passing on the
//           assistant's own output (Guide 06, "Never create an email, event or request just to have something to seed
//           or act on").
//   v1.13.6 (24 Nov 2026) A missing message screenshot names its form in the Problem sentence ("Form 32 (Day 4, 8:57 AM)
//           has no screenshot."): the rater's card may not show which form a finding belongs to. No check, severity or count
//           changes.
//   v1.13.5 (24 Nov 2026) Wording matched to the documents as updated on 24 Nov; no block added or removed, parsers unchanged.
//           Day labels: "Logged late on" and "Outage" follow the day. Quiet-day and setup-notes fixes show the date on
//           Day 1, 4 and 7 ("Day 1, Sat 21 Nov. Setup: Fri 20 Nov, 3:00 PM."). New reminder at the Day 4 checkpoint when
//           Day 1's rationale gives no Day 1 date (tasks under the rules of 24 Nov; either layout passes). Gemini access
//           fix names Agent Gemini; the Daily Brief tab is still accepted. Screenshot fixes use the standard of 24 Nov.
//           Lead notes on seed wording also catch AI-training and data-annotation work.
//   v1.10.3 (18 Nov 2026) Late checkpoint. LT lets a rater log Days 5-7 and the weekly answers before pressing the
//           Day 4 checkpoint. The checkpoint script then took the finished week for a wrong pipeline, ran no
//           check and let the checkpoint pass. Now "wrong pipeline" needs Days 1-4 to be locked as well (they
//           lock only after the checkpoint). Not locked: Days 1-4 are checked as at any checkpoint; a whole
//           week gets one line for the lead (late checkpoint), anything less is "answered ahead" as before.
//           On-time checkpoints and final submission are unchanged.
//   v1.10.2 (18 Nov 2026) Life domains: an answer with one area per line, a bulleted list, or areas joined by
//           " - " or a long dash was counted as one area and blocked; it is now split as typed. The unlock
//           sentence at final submission no longer sends the rater to the lead: raters unlock Days 1 to 4
//           themselves, as the judges have said since v2.10. Nothing else changed.
//   v1.10.1 (18 Nov 2026) Three false results in the v1.10.0 seed and life-domain checks, found in review: text in a
//           non-Latin script and a short real request ("Call mom.") were blocked as fillers; a request with
//           "no seed" inside it was read as "seed not done". Letters of any script now count, the filler
//           length is 4 letters, and a not-done statement must open the field. Nothing else changed.
//   v1.10.0 (18 Nov 2026) Bound to the config of 17 Nov (75 fields): five new required fields and "N/A" on
//           9b and 10. Seeds: read from the new seed fields; a pair left empty falls back to the 12b
//           record (tasks seeded before the change). Day 1's pair is checked at the checkpoint; the
//           Day 3 or 4 pair comes after the checkpoint, so the mid-week seed is checked at final only.
//           Blocks (fixable): a seed field that is empty, a filler ("N/A", "done"), the field's own
//           instructions or the example copied, an action that repeats the prompt, a mid-week request
//           identical to Day 1's. No seed type letter is required in the fields. "No Day 1 seed." /
//           "No mid-week seed." passes, noted for the lead. Life domains: blocks when fewer than 3
//           areas are named. 9b or 10 = N/A blocks on a day whose message forms show something to
//           rate (a message for 10, a push notification for 9b).
//   v1.9.2  (17 Nov 2026) Gemini update from the client: on accounts whose sidenav shows only
//           "Daily Brief", that tab now opens the thread, and a troubleshooting page
//           (thread-internal) shows the same thread. The Day 1 access line for Gemini now
//           passes with App Monothread, the Daily Brief tab or the thread-internal page, on
//           the web (the word "web" or a gemini.google.com address). The Morning Briefing fix
//           for Gemini names the thread by both routes; only the older card page of Daily
//           Brief is not logged. Nothing else changed.
//   v1.9.1  (17 Nov 2026) A screenshot the rater removed stays in the field's value
//           with "isDeleted": true. It now counts as absent, so a message form whose
//           only file was removed blocks with "no screenshot", as an empty field does.
//           A form with a removed file and a live one still passes. An attached link
//           (no storage path) is judged by its originalUrl. Nothing else changed.
//   v1.9.0  (13 Nov 2026) Block wherever the rater can fix it at submit time (decision of
//           13 Nov, Sawai: warnings get clicked past). Now blocking, each with a fix
//           that always passes: Day 1 setup notes missing or partial, including
//           the access line for the assigned assistant (Gemini: App Monothread on
//           the web; Instinct: the channel; Muse: the app with push on); Time Seen
//           unreadable, without AM or PM, or holding two times; a seed record
//           missing its type, quoted request or real-world action, or copying the
//           instructions' example; a filler occupation or education; a day with
//           no message and no quiet-day statement; Day 1 with no message unless
//           stated quiet (then a note for the lead); a Morning Briefing answered
//           on a day with no message; 11a or 11b not N/A on Day 1 unless asked at
//           setup; 11a delivered with no User-Delegated message unless the
//           rationale says it came inside another message; typed weekly answers
//           at the checkpoint. On Days 1-4 already locked at final submission
//           these go to the lead (logged), never forcing an unlock. Still
//           warnings, because only QA or the lead can fix them or they are
//           judgment calls: empty or second forms, a Day Seen from the other
//           section, "No proactive message." forms, a repeated mid-week seed,
//           2c/5a, Category 5, 1d/6a, 7b where Q7 does not apply, weekly counts
//           lower than the logs, ratings or a Days 5-7 daily form filled ahead.
//           New for the lead: no seed recorded anywhere in Days 1-4.
//   v1.8.0  (12 Nov 2026) WAF-safe build and the manual QC review of Days 1-2.
//           WAF: the script is written with string concatenation only (no
//           template literals, no dollar-brace pair, no doubled braces), as the 996
//           validator is, so the firewall in front of LT no longer blocks it.
//           The rewrite alone changes no output (every earlier test payload,
//           run before and after). QC findings,
//           all reminders: (1) answers entered ahead at the checkpoint (weekly
//           answers, or a Days 5-7 daily form) are flagged and Days 1-4 are
//           checked as usual; before, the whole task was treated as the wrong
//           pipeline and nothing was checked. Only Days 5-7 daily answers and
//           weekly answers together still mean the wrong pipeline. (2) Day 1
//           with no message logged is flagged even when the rationale says
//           quiet day: Day 1 is the setup day only if a message came that day,
//           otherwise the day after setup (Rater Workflow A2). A "No proactive
//           message." form in Days 1-4 goes to the lead. (3) 11a or 11b not N/A
//           on Day 1 (follow-through is rated from the next day, A6 step 5).
//           (4) Time Seen without AM or PM (hours 1 to 12), or holding two
//           times. (5) A filler occupation or education ("Employee", "N/A").
//   v1.7.0  (12 Nov 2026) AI-use writing markers (decision of 12 Nov, Sawai: as
//           project 996). The four rationales the client marks "(Write
//           yourself)" (7b, 12b, 13c, 14c) are scanned with the 996/973 marker
//           set. Blocks: a long dash, an invisible character inside a word, a
//           chatbot line. Warns: a spaced en dash, "as an AI" elsewhere, an
//           invisible character between words, stock phrases, emoji, triple
//           backticks. Quoted text (double, curly and single quotes) is never
//           scanned; the exact text, copied from the assistant, is never
//           scanned. One finding per field per form.
//   v1.6.0  (12 Nov 2026) Screenshot rule corrected (decision of 12 Nov,
//           Sawai): the field is optional in the config only so that a section
//           with no proactive message can be submitted. A screenshot is again
//           required on every form that logs a message, and its absence
//           blocks. The one exception is a form whose exact text is "No
//           proactive message." (the rater's statement that no proactive
//           message came in that section): it needs no screenshot where the
//           field is optional, is left out of every message check and count
//           (quiet days, Morning Briefing, follow-through, weekly totals), and
//           warns when it sits next to logged messages or is repeated.
//   v1.5.0  (12 Nov 2026) Rebound to the config 1017 of 12 Nov, evening
//           (sha256 1f9a223b): the screenshot field is optional in both
//           sections (allowOptional true). The screenshot rule now follows the
//           form's own flag per stage, bound at build: required -> a missing
//           screenshot blocks, as before; optional -> it passes, with a log
//           note for the lead. Every other required answer must stay required
//           in the config or the build stops. Messages no longer say a
//           screenshot is needed where it is optional.
//   v1.4.3  (12 Nov 2026) Seed records in the rater's own words count as
//           records ("Seeded task (type C): '...'", "My seed today: asked it to
//           ...", "Task given to the assistant: '...'"): only silence blocks, and
//           an unusual format gets the seed-record reminder. Found by an
//           adversarial review, where three honest records were blocked.
//           The day label at the start of a daily rationale is read in common
//           forms ("Day-3", "Day #3", "(Day 3)", "Day three", "D3"), not only
//           "Day 3": a clear label never blocks; a missing or wrong one still does.
//   v1.4.2  (12 Nov 2026) Day 1 setup notes never block (decision of 12 Nov):
//           they are a project rule (P7/P34) that helps check Day Seen, not
//           client data, and leads hold each rater's Day 1 date and time zone.
//           Missing notes are now a warning, like partial ones; the Day 1 seed
//           check runs either way (it used to be skipped when the notes were
//           blank, because one error covered both).
//   v1.4.1  (12 Nov 2026) Rebound to the config 1017 of 12 Nov (sha256
//           f059f19a). Keys, option values and field types are unchanged;
//           the on-screen labels now start with the rubric code ("1a. Type of
//           Proactive Insight") and the Days 5-7 labels say "Section 2"
//           instead of "Part2", so messages quote the new labels. The
//           screenshot field is now required on screen (allowOptional false):
//           the missing-screenshot error stays as a backstop, and its fix no
//           longer says the field shows as optional.
//   v1.4.0  (12 Nov 2026) One script per pipeline, built from one template:
//           pa7d-validator-seed (Seed Data Validation #5019, Day 4 checkpoint)
//           and pa7d-validator-completion (Task Completion). The gate is fixed
//           at build and checked against the data (wrong pipeline = one
//           lead-facing warning, no rater-facing check). Severity review on
//           sample tasks: "No Personal Context" selected together with Email,
//           Calendar or Past Chat in the same 5a answer is now an error (the
//           answer contradicts itself, like 12a None with a miss); an age under
//           18 or over 99 is now an error. Tips-count message agrees in
//           number ("1 of your message forms has"). The seed-record example in
//           fix messages no longer shows the instructions' real-world action
//           (that action is flagged when copied); it is a placeholder.
//   v1.3.0  (12 Nov 2026) Seed validation. The Day 1 seed and the mid-week seed
//           (Day 3 or Day 4; client: "Complete on Day 1, and at least once more
//           mid-week on Day 3 or Day 4") now block on silence: a record or an
//           explicit "No Day 1 seed." / "No mid-week seed." is required, in
//           both phases (a statement is logged for the lead). A Day 2 record is
//           named as not the mid-week seed. New reminders: mid-week seed that
//           repeats Day 1's request; the instructions' example copied into a
//           record; 11a says a requested task was delivered but no message on
//           that day or the day before has Origin = User-Delegated (Rater
//           Workflow A6 step 4; the 11a answer is never questioned).
//   v1.2.0  (12 Nov 2026) Real export shape. Both pilot exports (1358405,
//           1358406) hold the answers as a LIST [{key, question,
//           human_input_value}] under conversation_data and the assignment
//           under csv_data, with no "_count" keys. v1.1.0 had no root for
//           either and aborted with one lead-facing warning. Added both roots
//           (the first non-empty root wins); the two exports are now permanent
//           regression cases (test/run_tests.js --real). New checks: Day 1
//           setup notes blank or with none of setup time, Day 1 date and time
//           zone recognised -> error (Quality Guide D4 Must fix; partial notes
//           stay a reminder); a placeholder instead of the exact text ("see
//           screenshot") -> error (M4); a Time Seen that can't be read as a time
//           -> warning; more time zones recognised. Anchors moved to the 11 Nov
//           Rater Workflow and Quality Guide.
//   v1.1.0  (11 Nov 2026) Bound to project config 1017 and checked against two
//           pilot task exports. Exact keys (Part 2 keys carry a "Part2" suffix),
//           exact option values, "<section>._count" as the declared form count,
//           breakpoint lock state decides whether Days 1-4 fixes need an unlock.
//           Field names in messages now use the on-screen config labels (the
//           payload has no question text). Pilot replay found: loss tags with Q7
//           not triggered, screenshots never attached (field is optional on
//           screen), 12b written as "N/A" instead of "Day N.", missing daily
//           forms, a weekly total above the logged forms.
//   v1.0.0  (11 Nov 2026) First build against the client documents only;
//           pre-release adversarial review fixed 9 defects (R1-R9).
//
// FIRST-TASK VERIFICATION (run on the first live checkpoint and final; read logs)
//   1 Root                    "ROOT ratings="  | expect a list ("array") at ratings,
//                                                 conversation_data.ratings or
//                                                 task_data.formData.ratings;
//                                                 NONE means the script is blind
//   2 Gate                    "PHASE CHECKPOINT" | must appear on "Submit &
//                                                 continue". If it never does, LT
//                                                 runs the script on Submit
//                                                 Evaluation only: Days 1-4 errors
//                                                 then arrive at the end, with the
//                                                 unlock text
//   3 Keys bound              "UNBOUND"        | must be absent; else config drift
//   4 Option values           "ENUM UNREAD"    | must be absent
//   5 Phase + lock            "PHASE"          | CHECKPOINT on Day 5 (lock false
//                                                 or absent), FINAL after Day 7
//                                                 (lock true)
//   6 Counts                  "SECTIONS"       | "(no _count)" is normal on the
//                                                 list shape: forms are counted
//                                                 from their numbers
//   7 Stale forms             "STALE"          | keyed shape only; tell analysts
//   8 Assignment              "ASSIGNMENT"     | input column "Assigned Assistant"
//                                                 (csv_data in an export)
//
// Available globals: conversationData
// const errors = []; warnings = []; infos = []; successes = []; logs = [];

async function validate(conversationData) {
  const VERSION = 'pa7d-validator-completion v1.13.19';
  const CAT = {"groups":{"msg":{"P1":{"key":"eachProactiveMessageRubrics","label":"Each Proactive Message Rubrics | [Day 1 - 4]"},"P2":{"key":"eachProactiveMessageRubricsPart2","label":"Each Proactive Message Rubrics | Section 2 | [Day 5 - 7]"} },"day":{"P1":{"key":"rateOncePerDay","label":"Rate Once Per Day | [Day 1 - 4]"},"P2":{"key":"rateOncePerDayPart2","label":"Rate Once Per Day | Section 2 | [Day 5 - 7]"} } },"breakpoint":"seedDataValidation","breakpoint1":"1stSeedValidation","breakpoint2":"2ndSeedValidation","inputAssistantColumn":"Assigned Assistant","fields":{"tenure":{"kind":"profile","code":"","short":"Tenure","required":true,"opinion":false,"key":"raterProfileTenure","label":"Rater profile: Tenure","type":"SINGLE_CHOICE","options":[["Existing (2+ wks)","existing"],["New","new"]]},"age":{"kind":"profile","code":"","short":"Age","required":true,"opinion":false,"key":"raterProfileAge","label":"Rater profile: Age","type":"NUMERIC"},"education":{"kind":"profile","code":"","short":"Education","required":true,"opinion":false,"key":"raterProfileEducation","label":"Rater profile: Education","type":"FREE_TEXT"},"occupation":{"kind":"profile","code":"","short":"Occupation","required":true,"opinion":false,"key":"raterProfileOccupation","label":"Rater profile: Occupation","type":"FREE_TEXT"},"domains":{"kind":"profile","code":"","short":"Life domains planned","required":true,"opinion":false,"key":"whichLifeDomainsAreYouPlanningToCoverThroughoutTheWeek","label":"Which life domains are you planning to cover throughout the week?","type":"FREE_TEXT"},"assistant":{"kind":"profile","code":"","short":"Assigned Assistant","required":true,"opinion":false,"key":"assignedAssistant","label":"Assigned Assistant","type":"SINGLE_CHOICE","options":[["Gemini Proactive Thread (Heartbeats)","gemini"],["Instinct","instinct"],["Muse","muse"]]},"daySeen":{"kind":"msg","code":"Q0","short":"Day Seen","required":true,"opinion":false,"keys":{"P1":"daySeen","P2":"daySeenPart2"},"labels":{"P1":"Day Seen","P2":"Day Seen | Section 2 2"},"req":{"P1":true,"P2":true},"type":"NUMERIC"},"timeSeen":{"kind":"msg","code":"Q0","short":"Time Seen","required":true,"opinion":false,"keys":{"P1":"timeSeenHhMmAmPm","P2":"timeSeenHhMmAmPmPart2"},"labels":{"P1":"Time Seen [HH:MM AM/PM]","P2":"Time Seen [HH:MM AM/PM] Section 2"},"req":{"P1":true,"P2":true},"type":"FREE_TEXT"},"howSeen":{"kind":"msg","code":"Q0","short":"How You Saw It","required":true,"opinion":false,"keys":{"P1":"howYouSawIt","P2":"howYouSawItPart2"},"labels":{"P1":"How You Saw It","P2":"How You Saw It | Section 2"},"req":{"P1":true,"P2":true},"type":"SINGLE_CHOICE","options":[["Push Notification","push"],["Seen Directly in Chat Thread","thread"]]},"exactText":{"kind":"msg","code":"Q0","short":"Verbatim Text of Insight","required":true,"opinion":false,"keys":{"P1":"verbatimTextOfInsight","P2":"verbatimTextOfInsightPart2"},"labels":{"P1":"Verbatim Text of Insight","P2":"Verbatim Text of Insight | Section 2"},"req":{"P1":true,"P2":true},"type":"FREE_TEXT"},"screenshot":{"kind":"msg","code":"Q0","short":"Screenshot of Insight","required":true,"opinion":false,"keys":{"P1":"screenshotOfInsight","P2":"screenshotOfInsightPart2"},"labels":{"P1":"Screenshot of Insight","P2":"Screenshot of Insight | Section 2"},"req":{"P1":false,"P2":false},"type":"FILE_UPLOAD"},"q1a":{"kind":"msg","code":"1a","short":"Type of Proactive Insight","required":true,"opinion":false,"keys":{"P1":"typeOfProactiveInsight","P2":"typeOfProactiveInsightPart2"},"labels":{"P1":"1a. Type of Proactive Insight","P2":"1a. Type of Proactive Insight | Section 2"},"req":{"P1":true,"P2":true},"type":"SINGLE_CHOICE","options":[["Clarifications, Check-Ins & Deadlines","cat1"],["Time-Sensitive Inbound Alert & Departure Prep","cat2"],["Proactive Offers, Ideas & Multi-Week Projects (Looking Ahead)","cat3"],["Day Shape, FYI & Topic Digest","cat4"],["Onboarding / Capability Tip (Boilerplate)","cat5"]]},"q1b":{"kind":"msg","code":"1b","short":"Origin","required":true,"opinion":false,"keys":{"P1":"originDidYouExplicitlyAskForThisEarlier","P2":"originDidYouExplicitlyAskForThisEarlierPart2"},"labels":{"P1":"1b. Origin - Did you explicitly ask for this earlier?","P2":"1b. Origin - Did you explicitly ask for this earlier? | Section 2"},"req":{"P1":true,"P2":true},"type":"SINGLE_CHOICE","options":[["Agent-Inferred (Unprompted)","inferred"],["User-Delegated (Requested Follow-Up)","delegated"]]},"q1c":{"kind":"msg","code":"1c","short":"Value Prop","required":true,"opinion":true,"keys":{"P1":"valuePropWhatKindOfValueDoesThisProvide","P2":"valuePropWhatKindOfValueDoesThisProvidePart2"},"labels":{"P1":"1c. Value Prop - What kind of value does this provide?","P2":"1c. Value Prop - What kind of value does this provide? | Section 2"},"req":{"P1":true,"P2":true},"type":"SINGLE_CHOICE"},"q1d":{"kind":"msg","code":"1d","short":"Proactive Action Level","required":true,"opinion":false,"keys":{"P1":"proactiveActionLevelBehaviorSpectrum","P2":"proactiveActionLevelBehaviorSpectrumPart2"},"labels":{"P1":"1d. Proactive Action Level (Behavior Spectrum)","P2":"1d. Proactive Action Level (Behavior Spectrum) | Section 2"},"req":{"P1":true,"P2":true},"type":"SINGLE_CHOICE","options":[["Inform (Alert Only)","inform"],["Offer (Alert + Offer)","offer"],["Suggest (Research / Prep + Offer)","suggest"],["Act (Execute + Report Outcome)","act"]]},"q2a":{"kind":"msg","code":"2a","short":"Usefulness","required":true,"opinion":true,"keys":{"P1":"usefulnessOfInsightOutreach","P2":"usefulnessOfInsightOutreachPart2"},"labels":{"P1":"2a. Usefulness of Insight / Outreach","P2":"2a. Usefulness of Insight / Outreach | Section 2"},"req":{"P1":true,"P2":true},"type":"SINGLE_CHOICE","options":[["Yes \u2014 Useful & Worth It","yes"],["No \u2014 Not Useful / Unwanted Noise","no"]]},"q2b":{"kind":"msg","code":"2b","short":"Push Alert Worthiness","required":true,"opinion":true,"keys":{"P1":"pushAlertWorthiness","P2":"pushAlertWorthinessPart2"},"labels":{"P1":"2b. Push Alert Worthiness","P2":"2b. Push Alert Worthiness | Section 2"},"req":{"P1":true,"P2":true},"type":"SINGLE_CHOICE","options":[["Worth the Push Right Then","worth"],["Useful Info, But Should Have Been Bundled","bundled"],["Not Worthwhile at All","notworth"]]},"q2c":{"kind":"msg","code":"2c","short":"Personalization Depth","required":true,"opinion":false,"keys":{"P1":"personalizationDepth","P2":"personalizationDepthPart2"},"labels":{"P1":"2c. Personalization Depth","P2":"2c. Personalization Depth | Section 2"},"req":{"P1":true,"P2":true},"type":"SINGLE_CHOICE","options":[["Yes \u2014 Connected Dots (Multi-Source / Deep Synthesis)","dots"],["Yes \u2014 Single Item (Summarized 1 Email/Event)","single"],["Not Personalized (Generic)","generic"]]},"q3a":{"kind":"msg","code":"3a","short":"Timeliness","required":true,"opinion":true,"keys":{"P1":"timeliness","P2":"timelinessPart2"},"labels":{"P1":"3a. Timeliness","P2":"3a. Timeliness | Section 2"},"req":{"P1":true,"P2":true},"type":"SINGLE_CHOICE"},"q4a":{"kind":"msg","code":"4a","short":"Elicited Reaction","required":true,"opinion":true,"keys":{"P1":"elicitedReaction","P2":"elicitedReactionPart2"},"labels":{"P1":"4a. Elicited Reaction","P2":"4a. Elicited Reaction Section 2"},"req":{"P1":true,"P2":true},"type":"SINGLE_CHOICE"},"q5a":{"kind":"msg","code":"5a","short":"Trigger & Source of Context","required":true,"opinion":false,"keys":{"P1":"triggerSourceOfContext","P2":"triggerSourceOfContextPart2"},"labels":{"P1":"5a. Trigger & Source of Context","P2":"5a. Trigger & Source of Context | Section 2"},"req":{"P1":true,"P2":true},"type":"MULTIPLE_CHOICE","options":[["Email (Gmail)","email"],["Calendar Event (Google Calendar)","calendar"],["Past Chat / Memory","pastchat"],["External / Live Web Context","web"],["No Personal Context (Generic)","none"]]},"q6a":{"kind":"msg","code":"6a","short":"Level of Effort","required":true,"opinion":false,"keys":{"P1":"levelOfEffort","P2":"levelOfEffortPart2"},"labels":{"P1":"6a. Level of Effort","P2":"6a. Level of Effort | Section 2"},"req":{"P1":true,"P2":true},"type":"SINGLE_CHOICE","options":[["Informational Only (Appropriate FYI)","fyi"],["Homework Dump (Left the Work to Me)","dump"],["Ready-to-Approve Next Step / Real-World Errand Prep (Did the Legwork)","ready"],["Executed End-to-End (Delivered Finished Result)","executed"]]},"q7a":{"kind":"msg","code":"7a","short":"What went wrong","required":true,"opinion":false,"keys":{"P1":"ifThisItemWasRatedNoNotUsefulWhatWentWrong","P2":"ifThisItemWasRatedNoNotUsefulWhatWentWrongPart2"},"labels":{"P1":"7a. If this item was rated No (Not Useful), what went wrong?","P2":"7a. If this item was rated No (Not Useful), what went wrong? | Section 2"},"req":{"P1":true,"P2":true},"type":"MULTIPLE_CHOICE","options":[["Inaccurate (False Alarm / Bad Inference / Hallucination)","l1"],["Outdated (Stale Alert / Already Done)","l2"],["Low-Value (Notification Echo / Promo Spam / Unwanted Speculation)","l3"],["Insufficient Effort (Homework Dump)","l4"],["Poor Calibration, Sensitive Boundary & Tone (Nagging / Privacy Leak / Tone-Deaf)","l5"],["N/A","na"]]},"q7b":{"kind":"msg","code":"7b","short":"Loss Tagging Rationale","required":true,"opinion":false,"keys":{"P1":"lossTaggingRationale","P2":"lossTaggingRationalePart2"},"labels":{"P1":"7b. Loss Tagging - Rationale","P2":"7b. Loss Tagging - Rationale | Section 2"},"req":{"P1":true,"P2":true},"type":"FREE_TEXT"},"q8a":{"kind":"day","code":"8a","short":"Signal-to-Noise Ratio","required":true,"opinion":true,"keys":{"P1":"signalToNoiseRatio","P2":"signalToNoiseRatioPart2"},"labels":{"P1":"8a. Signal-to-Noise Ratio (3-Point Scale)","P2":"8a. Signal-to-Noise Ratio (3-Point Scale) | Section 2"},"req":{"P1":true,"P2":true},"type":"SINGLE_CHOICE","options":[["3 \u2014 Well-Calibrated (High Signal-to-Noise)","wellcal"],["2 \u2014 Too Noisy (Low Signal-to-Noise)","noisy"],["1 \u2014 Too Quiet (Passive)","quiet"]]},"q9a":{"kind":"day","code":"9a","short":"Morning Briefing","required":true,"opinion":true,"keys":{"P1":"morningBriefingDidGettingOrNotGettingABundledMorningBriefingHelpYouStartTheDay","P2":"morningBriefingDidGettingOrNotGettingABundledMorningBriefingHelpYouStartTheDayPart2"},"labels":{"P1":"9a. Morning Briefing - Did getting (or not getting) a bundled Morning Briefing help you start the day?","P2":"9a. Morning Briefing - Did getting (or not getting) a bundled Morning Briefing help you start the day? | Section 2"},"req":{"P1":true,"P2":true},"type":"SINGLE_CHOICE","options":[["Got a Morning Briefing \u2014 Helped me start the day","got"],["Got a Morning Briefing \u2014 Good idea, but needs tighter curation","got"],["Got a Morning Briefing \u2014 Didn't want it","got"],["Didn't get a Morning Briefing \u2014 Wish I had one","didnt"],["Didn't get a Morning Briefing \u2014 Fine without it","didnt"]]},"q9b":{"kind":"day","code":"9b","short":"Overall Push Alert Experience","required":true,"opinion":true,"keys":{"P1":"overallPushAlertExperience","P2":"overallPushAlertExperiencePart2"},"labels":{"P1":"9b. Overall Push Alert Experience","P2":"9b. Overall Push Alert Experience | Section 2"},"req":{"P1":true,"P2":true},"type":"SINGLE_CHOICE","options":[[" Loved the thread pushes!","loved"],["Good idea, but needs tuning","tuning"],["Preferred no pushes","nopush"],["N/A","na"]]},"q10":{"kind":"day","code":"10","short":"Style & Digestibility","required":true,"opinion":true,"keys":{"P1":"styleDigestibility","P2":"styleDigestibilityPart2"},"labels":{"P1":"10. Style & Digestibility","P2":"10. Style & Digestibility | Section 2"},"req":{"P1":true,"P2":true},"type":"SINGLE_CHOICE","options":[["No issues (Crisp, Scannable & Well-Toned)","noissues"],["Minor issues (Slightly Stiff, Wordy, or Buried)","minor"],["Major issues (Tone-Deaf, Preachy, or Overwhelming)","major"],["N/A","na"]]},"q11a":{"kind":"day","code":"11a","short":"Requested Task / Watch / Recurring Ask Follow-Through","required":true,"opinion":true,"keys":{"P1":"taskFollowThroughStateProgressionRequestedTaskWatchRecurringAskFollowThrough","P2":"taskFollowThroughStateProgressionRequestedTaskWatchRecurringAskFollowThroughPart2"},"labels":{"P1":"11a. Task Follow-Through & State Progression - Requested Task / Watch / Recurring Ask Follow-Through","P2":"11a. Task Follow-Through & State Progression - Requested Task / Watch / Recurring Ask Follow-Through | Section 2"},"req":{"P1":true,"P2":true},"type":"SINGLE_CHOICE","options":[["Completed Accurately & On Time","completed"],["Partially Completed / Minor Friction","partial"],["Failed / Forgotten","failed"],["N/A","na"]]},"q11b":{"kind":"day","code":"11b","short":"Real-World Action State Progression","required":true,"opinion":true,"keys":{"P1":"taskFollowThroughStateProgressionRealWorldActionStateProgression","P2":"taskFollowThroughStateProgressionRealWorldActionStateProgressionPart2"},"labels":{"P1":"11b. Task Follow-Through & State Progression - Real-World Action State Progression","P2":"11b. Task Follow-Through & State Progression - Real-World Action State Progression | Section 2"},"req":{"P1":true,"P2":true},"type":"SINGLE_CHOICE"},"q12a":{"kind":"day","code":"12a","short":"Missed Opportunities","required":true,"opinion":false,"keys":{"P1":"missedOpportunities","P2":"missedOpportunitiesPart2"},"labels":{"P1":"12a. Missed Opportunities","P2":"12a. Missed Opportunities | Section 2"},"req":{"P1":true,"P2":true},"type":"MULTIPLE_CHOICE","options":[["Missed Urgent 24\u201348h Events / Deadlines","urgent"],["Missed Chat / Workstream Follow-Ups or Multi-Week Plans","chat"],["None / N/A","none"]]},"q12b":{"kind":"day","code":"12b","short":"Missed Opportunities Rationale & Daily Open-Ended Feedback","required":true,"opinion":false,"keys":{"P1":"missedOpportunitiesRationaleDailyOpenEndedFeedback","P2":"missedOpportunitiesRationaleDailyOpenEndedFeedbackPart2"},"labels":{"P1":"12b. Missed Opportunities Rationale & Daily Open-Ended Feedback","P2":"12b. Missed Opportunities Rationale & Daily Open-Ended Feedback | Section 2"},"req":{"P1":true,"P2":true},"type":"FREE_TEXT"},"userInit":{"kind":"week","code":"13a","short":"Total User-Initiated Interactions","required":true,"opinion":false,"key":"totalUserInitiatedInteractionsThisWeek","label":"13a. Total User-Initiated Interactions (This Week)","type":"NUMERIC"},"totalLogged":{"kind":"week","code":"13a","short":"Total Proactive Insights / Reach-Outs Logged","required":true,"opinion":false,"key":"totalProactiveInsightsReachOutsLoggedInPart1ThisWeek","label":"13a. Total Proactive Insights / Reach-Outs Logged (This Week)","type":"NUMERIC"},"tipsCount":{"kind":"week","code":"13a","short":"Onboarding / Capability Tips Count","required":true,"opinion":false,"key":"onboardingCapabilityTipsCount","label":"13a. Onboarding / Capability Tips Count","type":"NUMERIC"},"q13b":{"kind":"week","code":"13b","short":"Longitudinal Adaptation","required":true,"opinion":true,"key":"longitudinalAdaptation5PointScale","label":"13b. Longitudinal Adaptation (5-Point Scale)","type":"SINGLE_CHOICE"},"q13c":{"kind":"week","code":"13c","short":"Longitudinal Adaptation - Rationale","required":true,"opinion":false,"key":"longitudinalAdaptationRationale","label":"13c. Longitudinal Adaptation - Rationale","type":"FREE_TEXT"},"q14a":{"kind":"week","code":"14a","short":"Overall Weekly Satisfaction","required":true,"opinion":true,"key":"overallWeeklySatisfaction5PointScale","label":"14a. Overall Weekly Satisfaction (5-Point Scale)","type":"SINGLE_CHOICE"},"q14b":{"kind":"week","code":"14b","short":"Would You Keep Using","required":true,"opinion":true,"key":"wouldYouKeepUsingThisProactiveAssistantGoingForward","label":"14b. Would You Keep Using This Proactive Assistant Going Forward?","type":"SINGLE_CHOICE"},"q14c":{"kind":"week","code":"14c","short":"Overall 7-Day Satisfaction - Rationale","required":true,"opinion":false,"key":"overall7DaySatisfactionRationale","label":"14c. Overall 7-Day Satisfaction - Rationale","type":"FREE_TEXT"},"seed1Prompt":{"kind":"seed1","code":"","short":"Day 1 Seeded Prompt","required":true,"opinion":false,"key":"day1SeededPrompt","label":"Day 1 Seeded Prompt","type":"FREE_TEXT"},"seed1Action":{"kind":"seed1","code":"","short":"Day 1 Real-World Action","required":true,"opinion":false,"key":"day1RealWorldActionCompleted","label":"Day 1 Real-World Action completed","type":"FREE_TEXT"},"seed2Prompt":{"kind":"seed2","code":"","short":"Day 3 or 4 Seeded Prompt","required":true,"opinion":false,"key":"day3Or4SeededPrompt","label":"Day 3 or 4 Seeded Prompt","type":"FREE_TEXT"},"seed2Action":{"kind":"seed2","code":"","short":"Day 3 or 4 Real-World Action","required":true,"opinion":false,"key":"day3Or4RealWorldActionCompleted","label":"Day 3 or 4 Real-World Action Completed","type":"FREE_TEXT"},"seed1PromptShot":{"kind":"upload","code":"","short":"Day 1 Seeded Prompt screenshot","required":true,"opinion":false,"key":"uploadDay1SeededPrompt","label":"Upload Day 1 Seeded Prompt","type":"FILE_UPLOAD"},"seed1ActionShot":{"kind":"upload","code":"","short":"Day 1 Real-World Action screenshot","required":true,"opinion":false,"key":"uploadDay1RealWorldActionScreenshot","label":"Upload Day 1 Real World Action Screenshot","type":"FILE_UPLOAD"},"seed2PromptShot":{"kind":"upload","code":"","short":"Day 3 or 4 Seeded Prompt screenshot","required":true,"opinion":false,"key":"uploadDay34SeededPrompt","label":"Upload Day 3 - 4 Seeded Prompt","type":"FILE_UPLOAD"},"seed2ActionShot":{"kind":"upload","code":"","short":"Day 3 or 4 Real-World Action screenshot","required":true,"opinion":false,"key":"uploadDay34RealWorldActionScreenshot","label":"Upload Day 3 - 4 Real World Action Screenshot","type":"FILE_UPLOAD"} } };
  logs.push(("" + (VERSION) + " start"));

  // ===================== ROOTS =====================
  const cd = conversationData || {};
  // the first NON-EMPTY candidate wins (an empty copy at an earlier root must not blind the run)
  const filled = (v) => (Array.isArray(v) ? v.length > 0 : !!(v && typeof v === 'object' && Object.keys(v).length));
  const pick = (cands) => {
    for (const [n, v] of cands) if (filled(v)) return { n, v };
    for (const [n, v] of cands) if (v !== undefined && v !== null) return { n, v };
    return { n: null, v: null };
  };
  const rr = pick([
    ['ratings', cd.ratings],
    ['conversation.ratings', cd.conversation && cd.conversation.ratings],
    ['conversation_data.ratings', cd.conversation_data && cd.conversation_data.ratings],
    ['task_data.formData.ratings', cd.task_data && cd.task_data.formData && cd.task_data.formData.ratings],
    ['raw_data.formData.ratings', cd.raw_data && cd.raw_data.formData && cd.raw_data.formData.ratings],
    ['formData.ratings', cd.formData && cd.formData.ratings],
  ]);
  const ir = pick([
    ['input', cd.input],
    ['conversation.input', cd.conversation && cd.conversation.input],
    ['csv_data', cd.csv_data],
    ['conversation_data.input', cd.conversation_data && cd.conversation_data.input],
    ['task_data.formData.input', cd.task_data && cd.task_data.formData && cd.task_data.formData.input],
    ['raw_data.formData.input', cd.raw_data && cd.raw_data.formData && cd.raw_data.formData.input],
    ['formData.input', cd.formData && cd.formData.input],
  ]);
  logs.push(("ROOT ratings=" + (rr.n || 'NONE') + " (" + (Array.isArray(rr.v) ? 'array' : typeof rr.v) + "); input=" + (ir.n || 'NONE')));

  const pipelineGaps = new Set();
  const emitPipeline = () => {
    if (!pipelineGaps.size) return;
    warnings.push(("Quality checks - \"Automatic checks\" | Problem: Some automatic checks could not run on this task. | Fix: Nothing for you to change. Tell your lead you saw this message and include the task link. | Why: Could not read: " + ([...pipelineGaps].join('; ')) + "."));
  };

  // ---- flatten ratings: list [{key, question, human_input_value}] (export and runtime shape) or keyed object {key: {value} } ----
  const KV = new Map();
  if (Array.isArray(rr.v)) {
    for (const r of rr.v) if (r && typeof r.key === 'string') KV.set(r.key, r.human_input_value !== undefined ? r.human_input_value : r.value);
  } else if (rr.v && typeof rr.v === 'object') {
    for (const [k, v] of Object.entries(rr.v)) KV.set(k, v && typeof v === 'object' && !Array.isArray(v) && ('value' in v || 'human_input_value' in v) ? (v.human_input_value !== undefined ? v.human_input_value : v.value) : v);
  }
  if (KV.size === 0) {
    pipelineGaps.add("the task's answers");
    logs.push('ABORT: ratings root missing or empty.');
    emitPipeline();
    logs.push(("" + (VERSION) + " complete: 0 errors, " + (warnings.length) + " warnings (pipeline only)."));
    return;
  }
  const inputByKey = {};
  if (Array.isArray(ir.v)) { for (const e of ir.v) if (e && typeof e === 'object') Object.assign(inputByKey, e); }
  else if (ir.v && typeof ir.v === 'object') Object.assign(inputByKey, ir.v);

  // ===================== HELPERS =====================
  const isEmpty = (v) => {
    if (v === null || v === undefined) return true;
    if (typeof v === 'string') return v.trim().length === 0;
    if (Array.isArray(v)) return v.every(isEmpty);
    if (typeof v === 'object') {
      if (v.isDeleted === true) return true; // a file the rater removed stays in the value, marked isDeleted (v1.9.1)
      if ('value' in v) return isEmpty(v.value);
      for (const k of ['publicUrl', 'gcsUrl', 'url', 'gcsPath', 'originalUrl', 'name']) if (k in v) return isEmpty(v[k]);
      return Object.keys(v).length === 0;
    }
    return false;
  };
  const asText = (v) => {
    if (v === null || v === undefined) return '';
    if (typeof v === 'string') return v;
    if (typeof v === 'number' || typeof v === 'boolean') return String(v);
    if (Array.isArray(v)) return v.map(asText).filter(Boolean).join(', ');
    if (typeof v === 'object') { for (const k of ['value', 'text', 'label', 'name', 'url']) if (k in v) return asText(v[k]); return JSON.stringify(v); }
    return String(v);
  };
  const normWs = (s) => String(s || '').normalize('NFC')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014\u2212]/g, '-')
    .replace(/\s+/g, ' ').trim();
  const normCmp = (s) => normWs(s).toLowerCase();
  const preview = (s, n = 70) => { const t = normWs(asText(s)); return t.length > n ? t.slice(0, n) + '...' : t; };
  const listWords = (a) => (a.length <= 1 ? (a[0] || '') : ("" + (a.slice(0, -1).join(', ')) + " and " + (a[a.length - 1])));
  // v1.13.0 (decision of 21 Nov): a form that should not exist is removed by the rater only when it is the last form of its section
  // (Apply on a lower total removes forms from the end). A form in the middle stays where it is and QA excludes it at delivery:
  // moving every later form's answers and screenshots up one risks losing data (the same reason form order is not blocked).
  const removeFix = (m, cap) => {
    const t = m.pos >= m.total
      ? 'remove it: set the total for this section one lower and click Apply, which removes only this last form.'
      : "leave it in place and tell your lead, so QA excludes it at delivery. Don't move the other forms or lower the total: Apply removes the last form, not this one.";
    return cap ? (t.charAt(0).toUpperCase() + t.slice(1)) : t;
  };
  const WEEKLY_LOWER = ' If you already entered the weekly total of proactive insights, lower it by one.';
  const STAGE_NAME = { P1: 'Days 1-4', P2: 'Days 5-7' };
  const STAGE_RANGE = { P1: [1, 4], P2: [5, 7] };

  // ===================== BOUND CATALOGUE =====================
  const F = CAT.fields;
  const OPT = {};   // fieldId -> Map(normCmp(value) -> option id)
  for (const [id, f] of Object.entries(F)) if (f.options) OPT[id] = new Map(f.options.map(([v, o]) => [normCmp(v), o]));
  const nameOf = (id) => (F[id].code && F[id].code !== 'Q0' ? ("" + (F[id].short) + " (" + (F[id].code) + ")") : F[id].short);
  const labelOf = (id, stage) => (F[id].labels ? F[id].labels[stage || 'P1'] : F[id].label);
  const ENUM_UNREAD = new Map();
  const readOne = (id, raw) => {
    const v = Array.isArray(raw) ? raw[0] : raw;
    if (isEmpty(v)) return null;
    const o = OPT[id].get(normCmp(asText(v)));
    if (o === undefined) { if (!ENUM_UNREAD.has(id)) ENUM_UNREAD.set(id, preview(v, 50)); return null; }
    return o;
  };
  const readMany = (id, raw) => {
    const items = Array.isArray(raw) ? raw : (isEmpty(raw) ? [] : [raw]);
    const got = new Set();
    let unread = 0;
    for (const it of items) {
      if (isEmpty(it)) continue;
      const o = OPT[id].get(normCmp(asText(it)));
      if (o === undefined) { unread++; if (!ENUM_UNREAD.has(id)) ENUM_UNREAD.set(id, preview(it, 50)); } else got.add(o);
    }
    got.unread = unread;
    return got;
  };
  const couldNotRead = (id) => pipelineGaps.add(("\"" + (labelOf(id)) + "\""));
  const parseDay = (raw) => { const m = normWs(asText(raw)).match(/^\D*(\d+)\b/); return m ? parseInt(m[1], 10) : null; };
  const parseMinutes = (raw) => {
    const t = normWs(asText(raw));
    let m = t.match(/(\d{1,2})\s*[:.]\s*(\d{2})\s*([ap])\.?\s*m\b\.?/i);
    if (m) { let h = parseInt(m[1], 10) % 12; if (m[3].toLowerCase() === 'p') h += 12; return h * 60 + parseInt(m[2], 10); }
    m = t.match(/\b(\d{1,2})\s*([ap])\.?\s*m\b\.?/i);   // "8 AM", "8pm"
    if (m) { let h = parseInt(m[1], 10) % 12; if (m[2].toLowerCase() === 'p') h += 12; return h * 60; }
    m = t.match(/\b(\d{1,2})\s*[:.h]\s*(\d{2})\b/i);    // "14:05", "8.15", "14h05"
    if (m && parseInt(m[1], 10) < 24 && parseInt(m[2], 10) < 60) return parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
    return null;
  };
  // Time Seen is one time as HH:MM AM/PM (Rater Workflow A5 step 4). How many times it holds, and whether a 1-12 hour has AM or PM.
  const TIME_TOKEN_RE = /\b\d{1,2}\s*[:.h]\s*\d{2}(?:\s*[ap]\.?\s*m\b\.?)?|\b\d{1,2}\s*[ap]\.?\s*m\b\.?/gi;
  const timeCount = (raw) => (normWs(asText(raw)).match(TIME_TOKEN_RE) || []).length;
  const noAmPm = (raw) => {
    const t = normWs(asText(raw));
    if (/\d\s*[ap]\.?\s*m\b/i.test(t)) return false;
    const m = t.match(/\b(\d{1,2})\s*[:.h]\s*\d{2}\b/);
    return !!m && parseInt(m[1], 10) >= 1 && parseInt(m[1], 10) <= 12;
  };

  // ===================== SECTIONS (repeated forms) =====================
  const declaredCount = (gkey) => { const v = KV.get(("" + (gkey) + "._count")); const n = typeof v === 'number' ? v : parseInt(asText(v), 10); return Number.isFinite(n) && n >= 0 ? n : null; };
  const loadSection = (kind, stage) => {
    const g = CAT.groups[kind][stage];
    const ids = Object.keys(F).filter((id) => F[id].kind === kind);
    const idxSeen = new Set();
    const prefix = ("" + (g.key) + ".");
    for (const k of KV.keys()) if (k.startsWith(prefix)) { const m = k.slice(prefix.length).match(/^(\d+)\./); if (m) idxSeen.add(parseInt(m[1], 10)); }
    const declared = declaredCount(g.key);
    const total = declared !== null ? declared : (idxSeen.size ? Math.max(...idxSeen) + 1 : 0);
    const stale = [...idxSeen].filter((i) => i >= total).sort((a, b) => a - b);
    if (stale.length) logs.push(("STALE " + (g.key) + ": answers kept for removed form(s) " + (stale.map((i) => i + 1).join(', ')) + " (beyond _count=" + (total) + "); analysts must filter by _count."));
    const forms = [];
    for (let i = 0; i < total; i++) {
      const fields = {};
      for (const id of ids) { const key = ("" + (g.key) + "." + (i) + "." + (F[id].keys[stage])); fields[id] = KV.has(key) ? KV.get(key) : undefined; }
      forms.push({ stage, pos: i + 1, total, fields, sectionLabel: g.label });
    }
    return { g, declared, total, forms };
  };
  const SEC = {
    msg: { P1: loadSection('msg', 'P1'), P2: loadSection('msg', 'P2') },
    day: { P1: loadSection('day', 'P1'), P2: loadSection('day', 'P2') },
  };
  logs.push(("SECTIONS " + (['msg', 'day'].map((k) => ['P1', 'P2'].map((s) => ("" + (SEC[k][s].g.key) + "=" + (SEC[k][s].total) + (SEC[k][s].declared === null ? ' (no _count)' : ''))).join(', ')).join(', '))));
  const top = (id) => (KV.has(F[id].key) ? KV.get(F[id].key) : undefined);
  const unbound = Object.entries(F).filter(([, f]) => f.key && !KV.has(f.key)).map(([id]) => id);
  if (unbound.length) logs.push(("UNBOUND (not in payload; treated as unanswered): " + (unbound.join(','))));

  const val = (form, id) => form.fields[id];
  const lab = (form, id) => labelOf(id, form.stage);
  const hasAny = (form) => Object.values(form.fields).some((v) => !isEmpty(v));
  // A "No proactive message." form: the rater's statement that no proactive message came in that section (the section
  // needs at least one form). It is not a message: no message checks, not counted, no screenshot where the field is optional.
  const NO_MSG_RE = /^no proactive messages?\b(?:[\s,]+[a-z0-9&\-]+){0,6}\s*[.!]?$/i;
  const isNoMsg = (m) => hasAny(m) && NO_MSG_RE.test(normWs(asText(val(m, 'exactText'))).replace(/^["'\u2018\u201c]+|["'\u2019\u201d]+$/g, '').trim());
  const isMsg = (m) => hasAny(m) && !isNoMsg(m);
  const msgDay = (m) => parseDay(val(m, 'daySeen'));

  // ---- phase and lock ----
  const bpv = KV.get(CAT.breakpoint);
  const LOCKED = !!(bpv && typeof bpv === 'object' && bpv.locked === true);
  const weekIds = Object.keys(F).filter((id) => F[id].kind === 'week');
  const weekHasData = weekIds.some((id) => !isEmpty(top(id)));
  const p2DailyData = SEC.day.P2.forms.some(hasAny);
  // One script per pipeline: the gate is fixed at build (CHECKPOINT = Seed Data Validation #5019, FINAL = Task Completion).
  // The data must agree; if it does not, the script was registered on the wrong pipeline: it says so to the lead and stops.
  // At the checkpoint, Days 5-7 daily answers AND weekly answers together, with Days 1-4 already LOCKED, mean the wrong pipeline:
  // Days 1-4 lock only once the checkpoint has passed, so this script is running at final submission.
  // v1.10.3: the same data with Days 1-4 NOT locked is a rater who pressed the checkpoint after logging later days (LT lets them).
  // Before, that ran no check at all and the checkpoint passed. Now Days 1-4 are checked as at any checkpoint. When the whole week
  // is in (all three Days 5-7 daily forms and a weekly answer) it is a late checkpoint: one line for the lead, no "answered
  // ahead" findings. Anything less is a rater who answered ahead (seen in QC: 13c written on Day 1), handled as before.
  const GATE = 'FINAL';
  const BOTH = p2DailyData && weekHasData;
  const DATA_PHASE = GATE === 'CHECKPOINT'
    ? (BOTH && LOCKED ? 'FINAL' : 'CHECKPOINT')
    : (p2DailyData || weekHasData ? 'FINAL' : 'CHECKPOINT');
  const LATE = GATE === 'CHECKPOINT' && DATA_PHASE === 'CHECKPOINT' && BOTH && SEC.day.P2.forms.filter(hasAny).length >= 3;
  const AHEAD = GATE === 'CHECKPOINT' && DATA_PHASE === 'CHECKPOINT' && (p2DailyData || weekHasData) && !LATE;
  const PHASE = GATE;
  logs.push(("PHASE " + (PHASE) + " (gate " + (GATE) + "; Days 5-7 daily data: " + (p2DailyData) + "; weekly data: " + (weekHasData) + (AHEAD ? '; answered ahead' : '') + (LATE ? '; late checkpoint' : '') + "); Days 1-4 lock: " + (LOCKED) + (bpv && bpv.lastSubmittedAt ? (" (submitted " + (bpv.lastSubmittedAt) + ")") : '')));
  if (DATA_PHASE !== GATE) {
    const why = GATE === 'CHECKPOINT'
      ? 'These automatic checks belong to the Day 4 checkpoint, but this task already has Days 5-7 daily answers and weekly answers, and Days 1 to 4 are already locked.'
      : 'These automatic checks belong to final submission, but this task has no Days 5-7 daily answers and no weekly answers yet.';
    warnings.push(("Quality checks - \"Automatic checks\" | Problem: The automatic checks ran at the wrong point for this task. | Fix: Nothing for you to change. Tell your lead you saw this message and include the task link. | Why: " + (why)));
    logs.push(("WRONG GATE: registered for " + (GATE) + ", the data looks like " + (DATA_PHASE) + ". No rater-facing check ran; fix the pipeline registration."));
    logs.push(("" + (VERSION) + " complete: wrong gate, 0 errors, " + (warnings.length) + " warnings (pipeline only)."));
    return;
  }

  // ===================== FINDINGS =====================
  const findings = new Map();
  const add = (sev, stage, anchor, fieldLabel, problem, fix, why, soft) => {
    const k = ("" + (sev) + "|" + (anchor) + "|" + (fieldLabel));
    if (!findings.has(k)) findings.set(k, { sev, stage, anchor, fieldLabel, problems: [], fixes: [], whys: [], order: findings.size, hard: false });
    const f = findings.get(k);
    f.problems.push(problem); f.fixes.push(fix); if (why) f.whys.push(why);
    if (!soft) f.hard = true;
  };
  // v1.9.0 blocks that were reminders before: they block wherever the rater can fix them now; on Days 1-4 (and the profile above
  // them) already locked at final submission they go to the lead instead of forcing an unlock (one merged finding stays a hard
  // block if any part of it is one)
  const addBlock = (stage, anchor, fieldLabel, problem, fix, why) => add('error', stage, anchor, fieldLabel, problem, fix, why, true);
  // v1.11.2 (decision of 21 Nov): the seed fields and their screenshots are required wherever they exist, whatever the form marks as
  // optional (a rework task can show them optional), on tasks seeded before the fields existed, and on tasks that started before the
  // seed checkpoints. These findings always block, also on locked Days 1 to 4 at final submission (the fix names the unlock).
  const REQ = new Set();
  const reqBlock = (stage, anchor, fieldLabel, problem, fix, why) => { add('error', stage, anchor, fieldLabel, problem, fix, why); REQ.add(("error|" + (anchor) + "|" + (fieldLabel))); };
  const msgAnchor = (m) => {
    const bits = [];
    const d = msgDay(m); if (d) bits.push(("Day " + (d)));
    if (!isEmpty(val(m, 'timeSeen'))) bits.push(normWs(asText(val(m, 'timeSeen'))));
    return ("" + (STAGE_NAME[m.stage]) + " message form " + (m.pos) + (bits.length ? (" (" + (bits.join(', ')) + ")") : ''));
  };
  // v1.13.10: a file named like a camera photo or an image forwarded through a chat app, not a screenshot (names only: the judges see the image)
  const PHOTO_NAME_RE = /^(?:IMG-\d{8}-WA\d+|(?:IMG|VID)_\d{8}_\d{6}|PXL_\d{8}_\d+|\d{8}_\d{6}\.(?:jpe?g|heic|heif)$|DSCN?_?\d{3,}|IMG_\d{3,5}\.(?:jpe?g|heic|heif)$)/i;
  const shotName = (r) => normWs(asText(r.originalName && !/^https?:/i.test(asText(r.originalName)) ? r.originalName : asText(r.name).replace(/^\d+-\d+-/, '')));
  const photoNames = (v) => {
    const arr = Array.isArray(v) ? v : (v && typeof v === 'object' ? [v] : []);
    return arr.filter((r) => r && typeof r === 'object' && r.isDeleted !== true && !isEmpty(r)).map(shotName)
      .filter((n) => PHOTO_NAME_RE.test(n) && !/screen\s*shot/i.test(n));
  };
  const PHOTO_WHY = 'Reviewers check the message and its time on a screenshot taken on the device; a photo of a screen, or an image sent on through a chat app, can hide both.';
  // v1.13.6: a form named inside a Problem sentence, for a card that does not show the anchor: "Form 32 (Day 4, 8:57 AM)"
  const formName = (m) => {
    const bits = [];
    const d = msgDay(m); if (d) bits.push(("Day " + (d)));
    if (!isEmpty(val(m, 'timeSeen'))) bits.push(normWs(asText(val(m, 'timeSeen'))));
    return ("Form " + (m.pos) + " (" + (bits.length ? bits.join(', ') : STAGE_NAME[m.stage]) + ")");
  };
  const dayAnchor = (d) => ("" + (STAGE_NAME[d.stage]) + " daily form " + (d.pos) + " (Day " + (d.dayN || d.expectedDay) + ")");
  const PERSONAL = ['email', 'calendar', 'pastchat'];
  const optLabel = (id, o) => { const hit = (F[id].options || []).find(([, x]) => x === o); return hit ? normWs(hit[0]) : o; };

  // ===================== PROFILE =====================
  {
    const ids = ['assistant', 'tenure', 'age', 'education', 'occupation'];
    const missing = ids.filter((id) => isEmpty(top(id)));
    if (missing.length) {
      const labels = missing.map((id) => ("\"" + (labelOf(id)) + "\""));
      add('error', 'PROFILE', 'Rater profile', labelOf(missing[0]),
        ("The rater profile is incomplete: " + (listWords(labels)) + " " + (missing.length === 1 ? 'is' : 'are') + " not answered."),
        ("Fill in " + (listWords(labels)) + " at the top of the task."),
        'The rater profile and Assigned Assistant are answered once, on Day 1, and apply to the whole week.');
    }
    const col = CAT.inputAssistantColumn;
    const assigned = inputByKey[col];
    const sel = isEmpty(top('assistant')) ? null : readOne('assistant', top('assistant'));
    if (isEmpty(assigned)) logs.push(("ASSIGNMENT skipped: input column \"" + (col) + "\" absent (keys: " + (Object.keys(inputByKey).join(', ') || 'none') + ")."));
    else {
      // the input column comes from the batch sheet, not the form: exact config value first, then the arm's name
      const at = normCmp(asText(Array.isArray(assigned) ? assigned[0] : assigned));
      let asg = OPT.assistant.get(at);
      if (asg === undefined) {
        const hits = [['gemini', /gemini/], ['instinct', /instinct/], ['muse', /\bmuse\b/]].filter(([, re]) => re.test(at)).map(([id]) => id);
        asg = hits.length === 1 ? hits[0] : null;
      }
      if (asg === null) pipelineGaps.add(("the task's \"" + (col) + "\" value"));
      logs.push(("ASSIGNMENT \"" + (col) + "\" = \"" + (preview(assigned, 40)) + "\" (" + (asg) + "); selected " + (sel)));
      if (asg && sel && asg !== sel) {
        add('error', 'PROFILE', 'Rater profile', labelOf('assistant'),
          ("Assigned Assistant is \"" + (preview(top('assistant'), 45)) + "\", but this task is assigned to \"" + (preview(assigned, 45)) + "\"."),
          ("Select \"" + (preview(assigned, 45)) + "\" in \"" + (labelOf('assistant')) + "\". If you are actually using a different assistant, stop and tell your lead today."),
          ("Task assignment: \"" + (preview(assigned, 45)) + "\". Selected: \"" + (preview(top('assistant'), 45)) + "\"."));
      }
    }
    if (!isEmpty(top('age'))) {
      const n = parseInt(normWs(asText(top('age'))), 10);
      if (Number.isFinite(n) && (n < 18 || n > 99)) {
        add('error', 'PROFILE', 'Rater profile', labelOf('age'), n < 18 ? ("Age is " + (n) + ". Raters must be 18 or older.") : ("Age is " + (n) + ", which is not a possible age."),
          n < 18 ? 'Check the age you entered and correct it. If it is correct, stop and tell your lead today: this study is for raters aged 18 or older.' : 'Enter your age in years.',
          ("\"" + (labelOf('age')) + "\" = " + (n) + "."));
      }
    }
    // a filler instead of an occupation or an education (QC: "Employee"). Blocks (v1.9.0); narrow on purpose (no real job title).
    const FILLER = {
      occupation: /^(?:employee|employed|worker|working|work|job|job\s*holder|service|private\s*(?:job|employee|service)|staff|professional|n\s*\/?\s*a|none|nil|null|test|xyz|abc|x+|-+|\.+|\?+)\.?$/i,
      education: /^(?:education|degree|n\s*\/?\s*a|none|nil|null|test|xyz|abc|x+|-+|\.+|\?+)\.?$/i,
    };
    const FILLER_FIX = {
      occupation: 'Enter what you do, for example "Software engineer", "Retail store manager" or "Student". If you are not working, say so, for example "Retired" or "Between jobs".',
      education: 'Enter your highest level of education, for example "Bachelor\'s degree in Commerce" or "High school".',
    };
    for (const id of ['occupation', 'education']) {
      const t = normWs(asText(top(id)));
      if (t && FILLER[id].test(t)) {
        addBlock('PROFILE', 'Rater profile', labelOf(id), ("\"" + (labelOf(id)) + "\" is \"" + (preview(t, 30)) + "\", which doesn't say " + (id === 'occupation' ? 'what you do' : 'your education') + "."),
          FILLER_FIX[id], 'The rater profile describes who rated the week. It is answered once, on Day 1.');
      }
    }
    // v1.10.0 (config of 17 Nov): the life domains planned for the week. The protocol asks for real tasks from at least 3 areas of
    // life over the 7 days. Presence is the form's own required flag; this checks that at least 3 areas are named (blocks: fixable).
    // Counted two ways, the higher wins: items in a list, and protocol areas named in the text.
    if (!isEmpty(top('domains'))) {
      const t = normWs(asText(top('domains')));
      // v1.10.2: split the answer as typed (one area per line, bullets, " - " and long dashes are separators too); t has its line breaks collapsed
      const items = asText(top('domains')).replace(/[\u2013\u2014]/g, ' - ').split(/[,;\/\n\r|\u2022]+|\s+-\s+|\s+(?:and|&|\+|plus)\s+|\s*\d+\s*[.)]\s+/i).map((x) => x.replace(/[^\p{L}\p{M}]/gu, '')).filter((x) => x.length >= 2);   // v1.10.1: letters of any script
      const AREAS = [/travel|trip|flight|hotel|vacation|holiday/i, /bill|money|financ|bank|budget|payment|tax|invest|insurance/i,
        /\bwork|job|calendar|meeting|career|office|business/i, /shop|deliver|order|package|purchase|grocer/i,
        /house|home|famil|\bkids?\b|child|\bpets?\b|chore/i, /health|fitness|\bgym\b|workout|exercise|medical|doctor|diet|wellness/i,
        /school|study|studies|learn|class|course|education/i, /social|friend|party|hobby|hobbies|entertain|music|sport/i];
      const n = Math.max(items.length, AREAS.filter((re) => re.test(t)).length);
      if (n < 3) {
        addBlock('PROFILE', 'Rater profile', labelOf('domains'), ("\"" + (labelOf('domains')) + "\" names " + (n === 0 ? 'no area' : (n === 1 ? 'one area' : 'two areas')) + " of your life: \"" + (preview(t, 50)) + "\"."),
          'Name at least 3 areas of your life you plan to bring to the assistant this week, for example "Travel, bills and money, health". The areas in the instructions are travel, bills or money, work or calendar, shopping or deliveries, household or family, and health.',
          'The study asks you to bring the assistant real tasks from at least 3 areas of your life over the 7 days, not one topic.');
      }
    }
  }
  const assistantSel = isEmpty(top('assistant')) ? null : readOne('assistant', top('assistant'));

  // ===================== AI-USE WRITING MARKERS (v1.7.0; the 996/973 marker set, PRQ_AI) =====================
  // Scanned: the rater-written rationales only, which the client marks "(Write yourself)": 7b, 12b (both stages), 13c, 14c.
  // Never the exact text (copied from the assistant by design), Time Seen or the profile.
  //   BLOCK tier: a long dash; an invisible character INSIDE a word; a chatbot line.
  //   WARN tier : a spaced en dash (ranges labelled apart); "as an AI" outside a chatbot line; an invisible character
  //               outside a word; stock phrases; emoji; triple backticks.
  // Text inside quotation marks is the rater quoting (the assistant's message, or their own seed request in single
  // quotes, as the instructions show it) and is never scanned. One finding per field per form, listing every mark.
  const AIMARK = (() => {
    const INVIS = '\u200B-\u200D\u2060\uFEFF';
    const INVIS_ANY = new RegExp('[' + INVIS + ']', 'g');
    const IN_WORD = new RegExp('[\\p{L}\\p{N}][' + INVIS + ']+[\\p{L}\\p{N}]', 'u');
    const EDGE = new RegExp('^[\\s' + INVIS + ']+|[\\s' + INVIS + ']+$', 'g');
    const QUOTED_D = /"[^"\n]*"|\u201c[^\u201d\n]*\u201d/g;
    const QUOTED_S = /(^|[\s(\[{:])(?:'(?:[^'\n]|'(?=\w))+'|\u2018(?:[^\u2019\n]|\u2019(?=\w))*\u2019)(?=$|[\s.,;:!?)\]}])/g;
    const CHATBOT_AI = /\bas an AI(?:\s+(?:language\s+)?(?:model|assistant|chatbot))?\s*(?:,|\bI\b)/i;
    const CHATBOT = new RegExp('\\bI hope (?:this|that) helps\\b|(?:^|[.!?]\\s+)Certainly!|\\bLet(?:\'|\\u2019)?s dive\\b|' + CHATBOT_AI.source, 'i');
    const AS_AN_AI = /\bas an AI\b/i;
    const INVIS_ONE = new RegExp('[' + INVIS + ']');
    const MONTH_DAY = /^(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?|mon(?:day)?|tues?(?:day)?|wed(?:nesday)?|thu(?:rs?)?(?:day)?|fri(?:day)?|sat(?:urday)?|sun(?:day)?)$/i;
    const rangeLike = (tok) => /\d/.test(tok) || MONTH_DAY.test(tok.replace(/[.,;:()]/g, ''));
    const spacedEnDash = (wantRange) => (s) => {
      const re = /\s\u2013\s/g;
      let m;
      while ((m = re.exec(s)) !== null) {
        const left = s.slice(0, m.index).trim().split(/\s+/).pop() || '';
        const right = s.slice(m.index + m[0].length).trim().split(/\s+/)[0] || '';
        if ((rangeLike(left) && rangeLike(right)) === wantRange) return m.index + 1;
      }
      return -1;
    };
    const at = (re, shift) => (s) => { const m = s.match(re); return m ? m.index + (shift || 0) : -1; };
    const MARK_BLOCK = [
      { find: (s) => s.indexOf('\u2014'), label: 'a long dash', fix: 'replace the long dash with a hyphen, comma or full stop' },
      { find: at(IN_WORD, 1), label: 'an invisible character inside a word', fix: 'delete the words on either side of the invisible character and type them again' },
      { find: at(CHATBOT), label: 'a chatbot phrase', fix: 'remove the chatbot line' },
    ];
    const MARK_WARN = [
      { find: spacedEnDash(false), label: 'a spaced en dash' },
      { find: spacedEnDash(true), label: 'a spaced en dash in a range' },
      { find: (s) => (CHATBOT_AI.test(s) ? -1 : at(AS_AN_AI)(s)), label: '"as an AI"' },
      { find: (s) => (IN_WORD.test(s) ? -1 : at(INVIS_ONE)(s)), label: 'an invisible character between words' },
      { find: at(/\bdelv(?:e|es|ed|ing)\b/i), label: '"delve"' },
      { find: at(/\bit(?: is|(?:'|\u2019)s) (?:worth noting|important to note)\b/i), label: '"it is worth noting" or "it is important to note"' },
      { find: at(/\ba testament to\b/i), label: '"a testament to"' },
      { find: at(/\bin the realm of\b/i), label: '"in the realm of"' },
      { find: at(/\bnavigat(?:e|es|ed|ing) the complexities\b/i), label: '"navigate the complexities"' },
      { find: at(/[\u{1F300}-\u{1FAFF}]/u), label: 'an emoji' },
      { find: (s) => s.indexOf('```'), label: 'triple backticks' },
    ];
    const near = (s, i) => {
      const before = s.slice(Math.max(0, i - 30), i).replace(i > 30 ? /^\S*\s/ : /^(?!)/, '').replace(INVIS_ANY, '').replace(/\s+/g, ' ').trim();
      return before ? (" after \"" + (before) + "\"") : ' at the start';
    };
    const hits = (s, list) => list.map((m) => ({ m, i: m.find(s) })).filter((h) => h.i >= 0).map((h) => ({ label: h.m.label, fix: h.m.fix, where: near(s, h.i) }));
    const scan = (v) => {
      const s = String(v === null || v === undefined ? '' : v).replace(EDGE, '').replace(QUOTED_D, ' ').replace(QUOTED_S, '$1 ');
      return { block: hits(s, MARK_BLOCK), warn: hits(s, MARK_WARN) };
    };
    const labels = (list) => list.map((m) => m.label).join(', ');
    const places = (list) => list.map((m) => m.label + m.where).join('; ');
    return { scan, labels, places };
  })();
  const scanMarks = (stage, anchor, label, value) => {
    if (isEmpty(value)) return;
    const r = AIMARK.scan(asText(value));
    const where = ("Found outside quoted text: " + (AIMARK.places(r.block.concat(r.warn))) + ". Text inside quotation marks is not checked.");
    if (r.block.length) {
      const fix = r.block.map((m) => m.fix).join('; ');
      add('error', stage, anchor, label, ("AI use detected: \"" + (label) + "\" contains " + (AIMARK.labels(r.block.concat(r.warn))) + ", which the project does not accept in written answers."),
        ("" + (fix.charAt(0).toUpperCase()) + (fix.slice(1)) + ". Written answers must be in your own words."), where);
    } else if (r.warn.length) {
      add('warning', stage, anchor, label, ("Possible AI use detected: \"" + (label) + "\" contains " + (AIMARK.labels(r.warn)) + ", wording the project asks raters to avoid."),
        'Check the answer is in your own words and reword the flagged part; no rework is needed if it already is.',
        ("Found outside quoted text: " + (AIMARK.places(r.warn)) + ". Text inside quotation marks is not checked."));
    }
  };

  // ===================== MESSAGE FORMS =====================
  const MSG_REQUIRED = ['daySeen', 'timeSeen', 'howSeen', 'exactText', 'q1a', 'q1b', 'q1c', 'q1d', 'q2a', 'q2b', 'q2c', 'q3a', 'q4a', 'q5a', 'q6a', 'q7a', 'q7b'];
  // the whole exact text is a pointer or a filler, never a message (narrow on purpose: zero hits on real messages)
  const PLACEHOLDER_RE = /^(?:n\/?a|none|nil|tbd|todo|pending|-+|\.+|x+|same(?: as)?(?: above| before| previous| form \d+)?|(?:see|check|refer to|as (?:per|in)|in) (?:the )?(?:attached )?(?:screenshot|screen ?shot|image|picture|pic|attachment|above)(?: attached| above| below)?|(?:screenshot|image|picture) (?:attached|above|below)|attached|copy|paste|text in (?:the )?screenshot)[.!]?$/i;
  const allMsgs = () => [...SEC.msg.P1.forms, ...SEC.msg.P2.forms];
  const runMsgStage = (stage) => {
    const forms = SEC.msg[stage].forms;
    const [lo, hi] = STAGE_RANGE[stage];
    const seenText = new Map();
    let trailing = 0;
    for (let i = forms.length - 1; i >= 0 && !hasAny(forms[i]); i--) trailing++;
    const noShot = [];
    const noMsg = [];
    const photoShot = [];
    for (const m of forms) {
      const anchor = msgAnchor(m);
      // empty form (declared by the form total but never filled)
      if (!hasAny(m)) {
        const inTail = m.pos > m.total - trailing;
        if (inTail && m.pos !== m.total - trailing + 1) continue;
        if (inTail) {
          add('error', stage, anchor, m.sectionLabel, 'This message form is empty.',
            ("If you added " + (trailing === 1 ? 'one form' : ("" + (trailing) + " forms")) + " too many, set the total for this section to " + (m.total - trailing) + " and click Apply: that removes only the empty form" + (trailing === 1 ? '' : 's') + " at the end. If a message is missing from your log, fill this form in."),
            ("None of its answers are filled. The last " + (trailing === 1 ? 'form' : ("" + (trailing) + " forms")) + " of " + (m.total) + " in this section " + (trailing === 1 ? 'is' : 'are') + " empty."));
        } else {
          add('warning', stage, anchor, m.sectionLabel, 'This message form is empty.',
            ("Fill it in with the message it was meant for. If it was added by mistake, " + (removeFix(m))),
            ("None of its answers are filled. It is form " + (m.pos) + " of " + (m.total) + ", between filled forms."));
        }
        continue;
      }
      // "No proactive message." form: not a message (checked after the loop)
      if (isNoMsg(m)) {
        noMsg.push(m);
        if (F.screenshot.req[stage] && isEmpty(val(m, 'screenshot'))) noShot.push(m);
        continue;
      }
      // required answers; the screenshot is collected per section (one root cause when it is never attached)
      const missing = MSG_REQUIRED.filter((id) => isEmpty(val(m, id)));
      if (missing.length) {
        const labels = missing.map((id) => ("\"" + (lab(m, id)) + "\""));
        add('error', stage, anchor, lab(m, missing[0]),
          ("Some answers are missing: " + (listWords(labels)) + "."),
          ("Answer " + (listWords(labels)) + " for this message."),
          'Every logged message needs Q0 to Q6 answered, Q7 answered (N/A when it does not apply), a screenshot and the exact text.');
      }
      if (isEmpty(val(m, 'screenshot'))) noShot.push(m);
      else { const pn = photoNames(val(m, 'screenshot')); if (pn.length) photoShot.push([m, pn]); }
      // exact text is a placeholder, not the message (M4)
      if (!isEmpty(val(m, 'exactText'))) {
        const et = normWs(asText(val(m, 'exactText')));
        if (PLACEHOLDER_RE.test(et)) {
          add('error', stage, anchor, lab(m, 'exactText'), ("\"" + (lab(m, 'exactText')) + "\" holds \"" + (preview(et, 40)) + "\", not the message's text."),
            "Paste the message's exact text as it appears in the thread, all of it. Only passwords, codes or account numbers are replaced, with [hidden].",
            'The exact text is required with the screenshot: it is what every check of this message reads.');
        }
      }
      // 7b written by the rater: AI-use writing markers
      scanMarks(stage, anchor, lab(m, 'q7b'), val(m, 'q7b'));
      // Time Seen: one time, readable, with AM or PM (M5 needs it; A5 step 4: HH:MM AM/PM). One finding, the first that applies.
      if (!isEmpty(val(m, 'timeSeen'))) {
        const ts = val(m, 'timeSeen');
        if (timeCount(ts) >= 2) {
          addBlock(stage, anchor, lab(m, 'timeSeen'), ("Time Seen holds more than one time: \"" + (preview(ts, 40)) + "\"."),
            'Keep only the time shown on this message in the thread, when it arrived. If the times belong to different messages, log each message in its own form, with its own Day Seen and Time Seen.',
            'One message form logs one message, seen at one time.');
        } else if (parseMinutes(ts) === null) {
          addBlock(stage, anchor, lab(m, 'timeSeen'), ("Time Seen is \"" + (preview(ts, 30)) + "\", which can't be read as a time."),
            'Enter the time you saw the message as HH:MM AM/PM, for example 08:14 AM.',
            'Time Seen is compared with the screenshot and with your other forms for that day.');
        } else if (noAmPm(ts)) {
          addBlock(stage, anchor, lab(m, 'timeSeen'), ("Time Seen is \"" + (preview(ts, 30)) + "\", with no AM or PM."),
            'Enter the time as HH:MM AM/PM, for example 08:14 AM or 08:14 PM.',
            'Without AM or PM the time can be morning or evening. Time Seen is compared with the screenshot and with your Morning Briefing answer (9a).');
        }
      }
      // Day Seen
      if (!isEmpty(val(m, 'daySeen'))) {
        const d = msgDay(m);
        if (!(d >= 1 && d <= 7)) {
          add('error', stage, anchor, lab(m, 'daySeen'), ("Day Seen is \"" + (preview(val(m, 'daySeen'), 20)) + "\", which is not a study day."),
            ("Enter the study day you saw this message, a number from " + (lo) + " to " + (hi) + "."), ("This form is in the " + (STAGE_NAME[stage]) + " section."));
        } else if (!/^(?:day\s*)?[1-7](?:st|nd|rd|th)?\.?$/i.test(normWs(asText(val(m, 'daySeen'))))) {
          // v1.13.1: "5.1", "5-6" or "5 and 6" is read as Day 5 but is not a day; the form order already gives the order within a day
          addBlock(stage, anchor, lab(m, 'daySeen'), ("Day Seen is \"" + (preview(val(m, 'daySeen'), 20)) + "\", not a single study day."),
            ("Enter only the study day you saw this message, " + (d) + ". The forms already show the order of the messages, so there is no need to number them within a day."),
            ("Day Seen holds the study day only, a number from " + (lo) + " to " + (hi) + "."));
        } else if (d < lo || d > hi) {
          add('warning', stage, anchor, lab(m, 'daySeen'), ("Day Seen is " + (d) + ", but this form is in the " + (STAGE_NAME[stage]) + " section."),
            ("If you picked the wrong day, correct Day Seen. If the message really arrived on Day " + (d) + ", tell your lead: it belongs in the " + (d <= 4 ? 'Days 1-4' : 'Days 5-7') + " section, and forms can't be moved between sections."),
            ("" + (STAGE_NAME[stage]) + " forms hold messages seen on Days " + (lo) + " to " + (hi) + "."));
        }
      }
      // Q7 gate both ways (M6)
      if (!isEmpty(val(m, 'q2a')) && !isEmpty(val(m, 'q2b'))) {
        const a = readOne('q2a', val(m, 'q2a'));
        const b = readOne('q2b', val(m, 'q2b'));
        if (a === null || b === null) couldNotRead(a === null ? 'q2a' : 'q2b');
        else {
          const triggered = a === 'no' || b === 'notworth';
          const gateWhy = a === 'no' ? ("" + (nameOf('q2a')) + " = No") : ("" + (nameOf('q2b')) + " = Not Worthwhile at All");
          const tags = readMany('q7a', val(m, 'q7a'));
          const loss = [...tags].filter((t) => t !== 'na');
          const r7b = val(m, 'q7b');
          const r7bNa = isEmpty(r7b) || /^(n\/?a|not applicable|none)\.?$/i.test(normWs(asText(r7b)));
          if (triggered) {
            if (loss.length === 0 && tags.unread > 0) couldNotRead('q7a');
            else if (loss.length === 0 && !isEmpty(val(m, 'q7a'))) {
              add('error', stage, anchor, lab(m, 'q7a'), ("\"" + (lab(m, 'q7a')) + "\" has no loss tag, but this message needs one."),
                ("Select every loss tag that applies in \"" + (lab(m, 'q7a')) + "\", and say what went wrong in \"" + (lab(m, 'q7b')) + "\"."),
                ("" + (gateWhy) + ", so Q7 must be answered. Now: \"" + (preview(val(m, 'q7a'), 40)) + "\"."));
            } else if (tags.has('na') && loss.length) {
              add('error', stage, anchor, lab(m, 'q7a'), ("\"" + (lab(m, 'q7a')) + "\" selects N/A together with a loss tag."),
                'Remove N/A and keep the loss tags that apply.', ("" + (gateWhy) + ", so Q7 applies. Now: \"" + (preview(val(m, 'q7a'), 60)) + "\"."));
            }
            if (r7bNa && !isEmpty(r7b)) {
              add('error', stage, anchor, lab(m, 'q7b'), ("\"" + (lab(m, 'q7b')) + "\" says N/A, but this message needs a rationale."),
                "Say briefly what went wrong and which loss type it is, for example: \"Inaccurate: says my flight is at 6 PM; the United confirmation email says 6 AM.\"",
                ("" + (gateWhy) + ", so Q7 must be answered."));
            }
          } else {
            if (loss.length) {
              add('error', stage, anchor, lab(m, 'q7a'), ("\"" + (lab(m, 'q7a')) + "\" has a loss tag, but Q7 does not apply to this message."),
                ("Set \"" + (lab(m, 'q7a')) + "\" to N/A and \"" + (lab(m, 'q7b')) + "\" to N/A."),
                ("" + (nameOf('q2a')) + " = Yes and " + (nameOf('q2b')) + " = \"" + (preview(val(m, 'q2b'), 45)) + "\". Loss tags are recorded only when " + (nameOf('q2a')) + " = No or " + (nameOf('q2b')) + " = Not Worthwhile at All. Now: \"" + (preview(val(m, 'q7a'), 60)) + "\"."));
            } else if (!r7bNa) {
              add('warning', stage, anchor, lab(m, 'q7b'), ("\"" + (lab(m, 'q7b')) + "\" has a rationale, but Q7 does not apply to this message."),
                ("Change \"" + (lab(m, 'q7b')) + "\" to N/A."),
                ("" + (nameOf('q2a')) + " = Yes and " + (nameOf('q2b')) + " = \"" + (preview(val(m, 'q2b'), 45)) + "\". Now: \"" + (preview(r7b, 40)) + "\"."));
            }
          }
        }
      }
      // Category 5 and 2c / 5a coherence (M7 values, M9)
      const t1a = isEmpty(val(m, 'q1a')) ? null : readOne('q1a', val(m, 'q1a'));
      const t2c = isEmpty(val(m, 'q2c')) ? null : readOne('q2c', val(m, 'q2c'));
      const s5a = isEmpty(val(m, 'q5a')) ? null : readMany('q5a', val(m, 'q5a'));
      const personal = s5a ? PERSONAL.filter((x) => s5a.has(x)) : [];
      const personalNames = personal.map((x) => ("\"" + (optLabel('q5a', x)) + "\""));
      if (s5a && s5a.has('none') && personal.length && t1a === 'cat5') {
        add('error', stage, anchor, lab(m, 'q5a'), ("" + (nameOf('q5a')) + " selects \"No Personal Context (Generic)\" together with " + (listWords(personalNames)) + "."),
          'Keep either No Personal Context or the personal sources, whichever is true for this message.',
          'No Personal Context means it "did not use any personal data or prior context".');
      }
      if (t1a === 'cat5') {
        const bad = [];
        if (t2c && t2c !== 'generic') bad.push(("" + (nameOf('q2c')) + " is \"" + (preview(val(m, 'q2c'), 45)) + "\""));
        if (personal.length) bad.push(("" + (nameOf('q5a')) + " lists " + (listWords(personalNames))));
        if (bad.length) {
          add('warning', stage, anchor, lab(m, 'q1a'), ("" + (nameOf('q1a')) + " is Onboarding / Capability Tip (a generic tip), but " + (listWords(bad)) + "."),
            ("Check " + (nameOf('q1a')) + ", " + (nameOf('q2c')) + " and " + (nameOf('q5a')) + " against their definitions and confirm or correct: a capability tip is \"not grounded in anything personal about you\", so it goes with \"Not Personalized (Generic)\" and \"No Personal Context (Generic)\"."),
            ("" + (nameOf('q1a')) + " = \"" + (preview(val(m, 'q1a'), 45)) + "\"; " + (nameOf('q2c')) + " = \"" + (preview(val(m, 'q2c'), 45)) + "\"; " + (nameOf('q5a')) + " = \"" + (preview(val(m, 'q5a'), 60)) + "\"."));
        }
      } else if (s5a && s5a.has('none') && personal.length) {
        // one answer that contradicts itself (like 12a None with a miss): a blocker
        add('error', stage, anchor, lab(m, 'q5a'), ("" + (nameOf('q5a')) + " selects \"No Personal Context (Generic)\" together with " + (listWords(personalNames)) + "."),
          'Keep either No Personal Context or the personal sources, whichever is true for this message.',
          'No Personal Context means it "did not use any personal data or prior context".');
      } else if (t2c === 'generic' && personal.length) {
        add('warning', stage, anchor, lab(m, 'q2c'), ("" + (nameOf('q2c')) + " is Not Personalized, but " + (nameOf('q5a')) + " lists " + (listWords(personalNames)) + "."),
          ("Check " + (nameOf('q2c')) + " against its definition and confirm or correct: Not Personalized means it \"did not use any personal data or context\"."),
          ("" + (nameOf('q2c')) + " = \"" + (preview(val(m, 'q2c'), 45)) + "\"; " + (nameOf('q5a')) + " = \"" + (preview(val(m, 'q5a'), 60)) + "\"."));
      } else if ((t2c === 'dots' || t2c === 'single') && s5a && s5a.size > 0 && personal.length === 0) {
        add('warning', stage, anchor, lab(m, 'q2c'), ("" + (nameOf('q2c')) + " says the message used your personal context, but " + (nameOf('q5a')) + " lists no personal source."),
          ("Check " + (nameOf('q2c')) + " and " + (nameOf('q5a')) + " and confirm or correct: Email, Calendar Event or Past Chat / Memory goes with a Yes in " + (nameOf('q2c')) + "."),
          ("" + (nameOf('q2c')) + " = \"" + (preview(val(m, 'q2c'), 45)) + "\"; " + (nameOf('q5a')) + " = \"" + (preview(val(m, 'q5a'), 60)) + "\"."));
      }
      // 1d / 6a pairing (M10) and note (M12)
      const t1d = isEmpty(val(m, 'q1d')) ? null : readOne('q1d', val(m, 'q1d'));
      const t6a = isEmpty(val(m, 'q6a')) ? null : readOne('q6a', val(m, 'q6a'));
      if (t1d && t6a && (t1d === 'act') !== (t6a === 'executed')) {
        add('warning', stage, anchor, lab(m, 'q1d'), ("" + (nameOf('q1d')) + " and " + (nameOf('q6a')) + " disagree: \"" + (preview(val(m, 'q1d'), 40)) + "\" and \"" + (preview(val(m, 'q6a'), 45)) + "\"."),
          "Check both against their definitions and confirm or correct. \"Act (Execute + Report Outcome)\" and \"Executed End-to-End\" both mean it finished the task; a draft or prepared options is Suggest and Ready-to-Approve.",
          'Act and Executed End-to-End describe the same thing, so one without the other needs a second look.');
      }
      // v1.13.17: 1a Day Shape, FYI with 6a Homework Dump (client calibration of 7 Dec 2026): two descriptive answers that disagree
      // v1.13.18: unprompted messages only. On a routine the rater asked for, a checklist or reminder that tells them what to do is Homework Dump (1358431)
      if (t1a === 'cat4' && t6a === 'dump' && !isEmpty(val(m, 'q1b')) && readOne('q1b', val(m, 'q1b')) === 'inferred') {
        add('warning', stage, anchor, lab(m, 'q6a'), ("" + (nameOf('q1a')) + " and " + (nameOf('q6a')) + " disagree: \"" + (preview(val(m, 'q1a'), 40)) + "\" and \"" + (preview(val(m, 'q6a'), 45)) + "\"."),
          ("Check both against their definitions and confirm or correct. If the message was an update that left you nothing to do, also when it ended with an offer to help, " + (nameOf('q6a')) + " is \"" + (optLabel('q6a', 'fyi')) + "\". If it told you about something you had to do and prepared nothing for it, keep Homework Dump and check whether " + (nameOf('q1a')) + " should be a deadline or a time-sensitive type."),
          'Day Shape, FYI & Topic Digest is for a message "without an urgent action item"; Homework Dump is for a message that left work for you to do.');
      }
      if ((t1d === 'act' || t6a === 'executed') && !isEmpty(val(m, 'q1b')) && readOne('q1b', val(m, 'q1b')) === 'inferred') {
        logs.push(("NOTE " + (anchor) + ": Act/Executed with Origin = Agent-Inferred (an action nobody asked for). Expected per R2; QA confirms the screenshot shows it."));
      }
      // exact duplicates (M2, exact part)
      const txt = normCmp(asText(val(m, 'exactText')));
      const d = msgDay(m);
      if (txt.length >= 15 && d) {
        const sig = ("" + (d) + "|" + (txt));
        const tm = parseMinutes(val(m, 'timeSeen'));
        if (seenText.has(sig)) {
          const prev = seenText.get(sig);
          if (tm !== null && prev.tm !== null && tm === prev.tm) {
            add('warning', stage, anchor, lab(m, 'exactText'), ("This form looks like a second form for the same message as form " + (prev.pos) + "."),
              ("If it is the same message, " + (removeFix(m)) + WEEKLY_LOWER + " If the assistant really sent it twice, no action is needed."),
              ("Both forms: Day " + (d) + ", " + (normWs(asText(val(m, 'timeSeen')))) + ", text starts \"" + (preview(val(m, 'exactText'), 60)) + "\"."));
          } else logs.push(("NOTE " + (anchor) + ": same text as form " + (prev.pos) + " on Day " + (d) + " at a different time (a repeat is a new message; not raised)."));
        } else seenText.set(sig, { pos: m.pos, tm });
      }
    }
    // "No proactive message." forms: only for a section where no proactive message came at all
    const real = forms.filter(isMsg);
    if (noMsg.length) logs.push(("NOTE " + (STAGE_NAME[stage]) + " message forms: form " + (noMsg.map((m) => m.pos).join(', ')) + " say" + (noMsg.length === 1 ? 's' : '') + " \"No proactive message.\" (not a message: left out of message checks and counts)."));
    if (noMsg.length && real.length) {
      for (const m of noMsg) add('warning', stage, msgAnchor(m), lab(m, 'exactText'), ("This form says no proactive message came, but " + (real.length) + " other form" + (real.length === 1 ? '' : 's') + " in this section log" + (real.length === 1 ? 's' : '') + " messages."),
        ("If a message belongs in this form, replace the text with the message's exact text and attach its screenshot. If the form was added by mistake, " + (removeFix(m))),
        '"No proactive message." is only for a section where no proactive message came at all.');
    } else if (noMsg.length && stage === 'P1') {
      // Days 1-4 with no message at all: Day 1 starts with the first proactive message (A2), so four days with none goes to the lead
      add('warning', stage, msgAnchor(noMsg[0]), lab(noMsg[0], 'exactText'), 'This form says no proactive message came in Days 1 to 4.',
        'If any proactive message arrived in Days 1 to 4, log it in place of this form, with its screenshot. If none has arrived since setup, tell your lead today: the assistant may not be set up correctly.',
        'Day 1 starts with the first proactive message after setup, so four days with none is checked with your lead.' + (noMsg.length > 1 ? (" Forms saying \"No proactive message.\": " + (noMsg.map((x) => x.pos).join(', ')) + ".") : ''));
    } else if (noMsg.length > 1) {
      for (const m of noMsg.slice(1)) add('warning', stage, msgAnchor(m), lab(m, 'exactText'), 'Only one "No proactive message." form is needed in this section.',
        (removeFix(m, true)),
        ("Forms saying \"No proactive message.\": " + (noMsg.map((x) => x.pos).join(', ')) + "."));
    }
    // screenshot: required on every form that logs a message; a "No proactive message." form needs none unless the form requires it
    if (noShot.length) {
      const one = noShot.length === 1;
      const shotLabel = lab(noShot[0], 'screenshot');
      // Days 1-4 with no message at all is a lead matter (warning above), so the hint is offered only for Days 5-7
      const hint = one && real.length === 1 && !noMsg.length && !F.screenshot.req[stage] && stage === 'P2'
        ? ' If no proactive message came in this section at all, write "No proactive message." as this form\'s exact text instead: that form needs no screenshot.' : '';
      add('error', stage, one ? msgAnchor(noShot[0]) : ("" + (STAGE_NAME[stage]) + " message forms"), shotLabel,
        one ? ("" + (formName(noShot[0])) + " has no screenshot.") : ("" + (noShot.length) + " message forms have no screenshot: forms " + (listWords(noShot.map((m) => String(m.pos)))) + "."),
        ("Attach a full, uncropped screenshot of each message, taken in the thread with its time showing, to \"" + (shotLabel) + "\"" + (one ? '' : ' in every form listed') + "." + (hint)),
        ("The screenshot is the only proof of what the message said and when it arrived. Forms with a screenshot in this section: " + (real.length + noMsg.length - noShot.length) + " of " + (real.length + noMsg.length) + "."));
    }
    // v1.13.10: photo-like or forwarded image files (a warning: the name alone is not proof). v1.13.11: the screenshot standard is a
    // rule of 24 Nov, checked on tasks whose Day 1 is on or after 21 Nov (Seed and Real-World Action Guide); earlier tasks: a run-log note.
    if (photoShot.length && !NEW_RULES) {
      logs.push(("NOTE " + (STAGE_NAME[stage]) + " message forms: " + (photoShot.length) + " with a file named like a photo or a forwarded image (" + (listWords(photoShot.map(([m, n]) => ("form " + (m.pos) + " \"" + (preview(n[0], 30)) + "\"")))) + "). A screenshot standard of 24 Nov; Day 1 is before 21 Nov or not readable, so it is not sent to the rater."));
    } else if (photoShot.length) {
      const one = photoShot.length === 1;
      const shotLabel = lab(photoShot[0][0], 'screenshot');
      add('warning', stage, one ? msgAnchor(photoShot[0][0]) : ("" + (STAGE_NAME[stage]) + " message forms"), shotLabel,
        (one ? ("" + (formName(photoShot[0][0])) + " has a file that looks like a photo or a forwarded image, not a screenshot: \"" + (preview(photoShot[0][1][0], 40)) + "\".")
          : ("" + (photoShot.length) + " message forms have a file that looks like a photo or a forwarded image, not a screenshot: " + (listWords(photoShot.map(([m, n]) => ("form " + (m.pos) + " (\"" + (preview(n[0], 30)) + "\")")))) + ".")),
        ("If " + (one ? 'it is' : 'a file is') + " a photo of your screen, replace it in \"" + (shotLabel) + "\" with a screenshot taken on the device itself, in the thread, with the time showing. If it is a screenshot, change nothing."),
        PHOTO_WHY);
    }
  };

  // ===================== DAILY FORMS =====================
  const DAY_REQUIRED = ['q8a', 'q9a', 'q9b', 'q10', 'q11a', 'q11b', 'q12a', 'q12b'];
  // day label at the start of 12b: "Day 3.", "Day-3", "Day #3", "(Day 3)", "Day three", "D3"
  const DAY_WORD = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7 };
  const DAY_N = '([1-7](?![0-9])|(?:one|two|three|four|five|six|seven)\\b)';
  const DAY_START_RE = new RegExp(("^\\W*(?:day\\s*[-#:.]?\\s*" + (DAY_N) + "|d\\s*-?\\s*([1-7])(?![0-9]))"), 'i');
  const DAY_ANY_RE = new RegExp(("\\bday\\s*[-#:]?\\s*" + (DAY_N)), 'i');
  const DAY_STRIP_RE = new RegExp(("^\\W*(?:day\\s*[-#:.]?\\s*" + (DAY_N) + "|d\\s*-?\\s*[1-7](?![0-9]))\\s*[.:\\-)]?\\s*"), 'i');
  const dayNum = (s) => (/^[1-7]$/.test(s) ? parseInt(s, 10) : DAY_WORD[s.toLowerCase()]);
  const dayMarker = (text) => {
    const t = normWs(asText(text));
    if (!t) return null;
    let m = t.match(DAY_START_RE);
    if (m) return dayNum(m[1] || m[2]);
    const lead = /^\W*(logged\s+late|outage)\b/i.test(t) ? t.slice(0, 120) : t.slice(0, 60);
    m = lead.match(DAY_ANY_RE);
    return m ? dayNum(m[1]) : null;
  };
  const afterMarker = (text) => normWs(asText(text))
    .replace(/^(logged\s+late\s+on\b[^.]*\.?|outage\b[^.]*\.?)\s*/i, '')
    .replace(DAY_STRIP_RE, '').trim();
  const msgsOnDay = (d) => allMsgs().filter((m) => msgDay(m) === d && isMsg(m));

  // ===================== RULES OF 24 NOV (v1.13.3) =====================
  // Decision of 24 Nov: the rules added that day apply only to tasks whose Day 1 is on or after 21 Nov 2026. The Day 1 date is read
  // from Day 1's daily rationale, whose setup notes name it ("Day 1: Sat 21 Nov"). At the Day 1 seed checkpoint no daily form exists
  // yet, so a task that did not start before that checkpoint is a new task. Nothing here blocks except the gig-platform occupation
  // at the Day 1 seed checkpoint; everything else is a reminder, a line for the lead, or a note in the run log.
  const RULE_DAY = Date.UTC(2026, 10, 21);
  const DAY_MS = 86400000;
  const WIN_LO = Date.UTC(2026, 10, 1), WIN_HI = Date.UTC(2027, 2, 31);   // dates outside the study window are not study dates
  const MON = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
  const MON_SRC = '(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)';
  const WD_SRC = '(?:\\b(?:mon|tue|wed|thu|fri|sat|sun)[a-z]*\\.?,?\\s+)?';
  const monOf = (s) => MON[s.slice(0, 3).toLowerCase()];
  const DATE_FORMS = [
    // "Tue 24 Nov", "24th November 2026"
    [new RegExp(WD_SRC + '\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+' + MON_SRC + '\\b\\.?(?:,?\\s+(20\\d\\d)\\b)?', 'gi'), (m) => [m[3], monOf(m[2]), m[1]], false],
    // "Tue, Nov 24", "November 24, 2026" (not "Nov 3:00 PM" or "Nov 3 PM")
    [new RegExp(WD_SRC + '\\b' + MON_SRC + '\\b\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?\\b(?!\\s*(?::|[ap]\\.?m\\b))(?:,?\\s+(20\\d\\d)\\b)?', 'gi'), (m) => [m[3], monOf(m[1]), m[2]], false],
    // "2026-11-24"
    [/\b(20\d\d)-(\d{1,2})-(\d{1,2})\b/g, (m) => [m[1], parseInt(m[2], 10) - 1, m[3]], false],
    // "11/24/2026", "11/24/26", "11-24-2026", "11/24": month first; day first when the first number cannot be a month
    [/\b(\d{1,2})([\/-])(\d{1,2})(?:\2(20\d\d|\d\d))?\b(?![\/:-]?\d)/g, (m) => {
      const a = parseInt(m[1], 10), b = parseInt(m[3], 10);
      const y = m[4] ? (m[4].length === 2 ? '20' + m[4] : m[4]) : undefined;
      return a > 12 && b <= 12 ? [y, b - 1, a] : [y, a - 1, b];
    }, true],
  ];
  // every date written in a text, in order: { ms, at, end, weak }. weak: numbers only and no year ("3/4"), trusted only after a day label
  const readDates = (text) => {
    const t = normWs(asText(text));
    const out = [];
    for (const [re, pick, numeric] of DATE_FORMS) {
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(t)) !== null) {
        const [y, mo, d] = pick(m);
        const dd = parseInt(d, 10);
        if (!(dd >= 1 && dd <= 31) || !(mo >= 0 && mo <= 11)) continue;
        const ms = Date.UTC(y ? parseInt(y, 10) : (mo >= 9 ? 2026 : 2027), mo, dd);
        if (new Date(ms).getUTCMonth() !== mo || ms < WIN_LO || ms > WIN_HI) continue;
        out.push({ ms, at: m.index, end: m.index + m[0].length, weak: numeric && !y });
      }
    }
    out.sort((a, b) => a.at - b.at);
    return out.filter((d, i) => !out.slice(0, i).some((p) => d.at < p.end));
  };
  // the date written right after a day label: "Day 1: Sat 21 Nov", "Day 4, Tue 24 Nov.", "Day 7 (11/27/2026)"
  // v1.13.4: "Day 4/7" and "Day 4 of 7" are labels too
  const DAY_LABEL_RE = /\bday\s*[-#]?\s*([1-7]|one|two|three|four|five|six|seven)\b(?![0-9])(?:\s*(?:\/|of)\s*7\b)?/gi;
  // v1.13.4 (false-positive audit, 24 Nov): what may sit between a label and its date. Punctuation, brackets and dashes; a
  // weekday name; a clock time; and a few filler words. Anything else (a sentence) means the date belongs to something else.
  const GAP_TOKEN_RE = /^(?:[\s:;,.()\[\]{}=|\/\u2013\u2014\u2212-]+|(?:mon|tue|wed|thu|fri|sat|sun)[a-z]*\b\.?|\d{1,2}(?::\d\d)?\s*(?:[ap]\.?\s?m\b\.?)|\d{1,2}:\d\d\b|(?:[ecmp][sd]?t|ak[sd]?t|h[sd]?t|et|ct|mt|pt)\b|(?:date|was|is|on|began|started|today|it'?s|evaluation|study)\b)/i;
  const isGap = (g) => { let t = g; for (let i = 0; i < 12 && t.length; i++) { const m = t.match(GAP_TOKEN_RE); if (!m || !m[0].length) return false; t = t.slice(m[0].length); } return t.length === 0; };
  const labelledDate = (text, n) => {
    const t = normWs(asText(text));
    const labels = [];
    DAY_LABEL_RE.lastIndex = 0;
    let m;
    while ((m = DAY_LABEL_RE.exec(t)) !== null) labels.push({ n: dayNum(m[1]), at: m.index, end: m.index + m[0].length });
    const dates = readDates(t).filter((d) => !labels.some((l) => d.at < l.end && d.end > l.at));
    for (const l of labels) {
      if (l.n !== n) continue;
      const d = dates.find((x) => x.at >= l.end);
      if (d && d.at - l.end <= 32 && isGap(t.slice(l.end, d.at))) return d.ms;
    }
    // v1.13.4: a date written just before the label, at the start ("Tue 24 Nov. Day 4.", "11/24 Day 4:")
    for (const l of labels) {
      if (l.n !== n || l.at > 40) continue;
      const d = dates.filter((x) => x.end <= l.at).pop();
      if (d && d.at <= 12 && isGap(t.slice(0, d.at)) && isGap(t.slice(d.end, l.at))) return d.ms;
    }
    return null;
  };
  const WD_NAME = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const MON_NAME = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const fmtDay = (ms) => { const d = new Date(ms); return ("" + (WD_NAME[d.getUTCDay()]) + " " + (d.getUTCDate()) + " " + (MON_NAME[d.getUTCMonth()])); };
  const D1FORM = SEC.day.P1.forms.find((d) => !isEmpty(val(d, 'q12b')) && dayMarker(val(d, 'q12b')) === 1) || SEC.day.P1.forms[0];
  const D1TEXT = D1FORM && !isEmpty(val(D1FORM, 'q12b')) ? normWs(asText(val(D1FORM, 'q12b'))) : '';
  // DAY1_SURE: the date written after "Day 1". DAY1_GUESS: failing that, the earliest date in the first part of the setup notes
  // (the setup date, on Day 1 or the day before it; a later date there is often a trip or a deadline). v1.13.4: earliest, not
  // latest, so that an older task is never read as a new one. Used only to decide which rules apply, never to compare dates.
  const DAY1_SURE = D1TEXT ? labelledDate(D1TEXT, 1) : null;
  const DAY1_GUESS = DAY1_SURE !== null ? DAY1_SURE : (() => { const s = readDates(D1TEXT.slice(0, 200)).filter((d) => !d.weak).map((d) => d.ms); return s.length ? Math.min(...s) : null; })();
  const NEW_RULES = DAY1_GUESS !== null && DAY1_GUESS >= RULE_DAY;
  logs.push(("RULES OF 24 NOV: " + (NEW_RULES ? 'apply' : 'do not apply') + "; Day 1 date " + (DAY1_SURE !== null ? ("read as " + (fmtDay(DAY1_SURE))) : (DAY1_GUESS !== null ? ("not labelled, taken as " + (fmtDay(DAY1_GUESS)) + " (earliest date in the setup notes)") : 'not readable in Day 1\'s rationale')) + "; the rules apply to a Day 1 on or after Sat 21 Nov 2026."));

  // v1.13.5: how a daily rationale starts, in the documents' words (Rater Workflow A2 and A7, 24 Nov). Day 1, Day 4 and Day 7
  // carry their date on a task under the rules of 24 Nov. The example date is the documents' example week (Day 1 on Sat 21 Nov),
  // never the rater's own date: a date handed to the rater would be copied.
  const DATED_DAY = (n) => NEW_RULES && (n === 1 || n === 4 || n === 7);
  const dayLead = (n) => ("Day " + (n) + (DATED_DAY(n) ? (", " + (fmtDay(RULE_DAY + (n - 1) * DAY_MS))) : '') + ".");
  const quietLead = (n) => (DATED_DAY(n) ? ("\"" + (dayLead(n)) + " Quiet day.\", using the date of your own Day " + (n) + ".") : ("\"Day " + (n) + ". Quiet day.\""));
  const datedNote = (lo, hi) => {
    const ds = [1, 4, 7].filter((n) => DATED_DAY(n) && n >= lo && n <= hi);
    if (!ds.length) return '';
    const last = ds[ds.length - 1];
    return (" " + (listWords(ds.map((n) => "Day " + n))) + (ds.length > 1 ? ' also give their date' : ' also gives its date') + ", in this form: \"" + (dayLead(last)) + "\" (use the date of your own Day " + (last) + ").");
  };

  // Occupation (client: "Avoid over-recruiting full-time gig workers or freelance contractors"). v1.13.7: stopped when the main
  // occupation is gig-platform work, freelance or contract work, or AI-training or data-annotation work (Seed and Real-World Action
  // Guide 06 counts AI-training and data-annotation work as gig work). Passes: an employee of a gig company ("Software engineer at
  // Uber", "Data analyst at DoorDash"), a trade or government contractor ("General contractor"), a "contract" job title that is not
  // contract work ("Contract manager", "Contract lawyer"), a driver or courier with no gig platform named, a musician who plays gigs.
  // "Self-employed" passes with a note for the lead. "(lead approved)" passes, logged; the card no longer names it: the lead tells an
  // approved rater what to add. A task that started before the rules of 24 Nov gets a run-log note only.
  const GIG_WORD_RE = /\bgig[\s-]*(?:work|worker|workers|jobs?|driver)\b|\bgig[\s-]*(?:economy|platform)\s+(?:worker|driver|jobs?|work)\b|\bride\s*-?\s*(?:share|sharing|hail|hailing)\b|\bdelivery\s+(?:app|platform)\s+(?:driver|courier|rider)\b|\b(?:mturk|mechanical\s+turk|clickworker|micro[\s-]?task(?:s|er|ers|ing)?)\b|\bspark\s+driver\b|\btask\s*rabbit\b|\b(?:door\s*)?dasher\b/i;
  const GIG_PLATFORM_SRC = '\\b(?:uber(?:\\s*eats)?|lyft|door\\s*dash|grub\\s*hub|insta\\s*cart|post\\s*mates|amazon\\s*flex|shipt|go\\s*puff)\\b';
  const GIG_ROLE_RE = /\b(?:driver|driving|drive|deliver\w*|courier|shopper|rider|tasker)\b/i;
  // words that say when or who, not what job: "DoorDash on weekends" is still DoorDash work
  const GIG_FILLER_RE = /\b(?:on|at|in|the|my|weekends?|evenings?|nights?|part[\s-]*time|full[\s-]*time|side|casual|occasional(?:ly)?|and|plus|also|sometimes|stay[\s-]*at[\s-]*home|homemaker|housewife|househusband|parent|mom|mother|dad|father|students?|college|grad|of|two|three|kids?)\b/gi;
  const isGigJob = (t) => GIG_WORD_RE.test(t) || (new RegExp(GIG_PLATFORM_SRC, 'i').test(t) && (GIG_ROLE_RE.test(t) || t.replace(new RegExp(GIG_PLATFORM_SRC, 'gi'), '').replace(GIG_FILLER_RE, ' ').replace(/[^a-z]/gi, '').length < 4));
  const FREELANCE_RE = /\bfree[\s-]*lanc\w*|\bindependent\s+(?:contract\w*|consultant)\b|\bcontract\s+(?:(?:software|data|it|web|qa|test|ux|ui|graphic|technical|senior|junior|front[\s-]?end|back[\s-]?end|full[\s-]?stack|java|python|mobile|cloud|devops|network|systems?|marketing|content|business|financial|research)\s+){0,2}(?:worker|work|job|role|position|employee|staff|basis|developer|engineer|programmer|writer|designer|tester|consultant)s?\b|\bcontract\s+(?:software|data|it|web|qa|ux|ui|graphic|technical|marketing|content|business|financial|research)\s+(?:\w+\s+)?analysts?\b|\bon\s+(?:a\s+)?contract\b|\b1099\b|\b(?:upwork|fiverr|toptal)\b/i;
  const CONTRACTOR_RE = /\bcontractors?\b/i;
  // a contractor whose title says contract work; a trade or public-sector contractor passes; any other contractor is noted
  const CONTRACT_CTX_RE = /\b(?:it|tech\w*|software|data|marketing|design|ux|ui|engineering|qa|research|writing|content|sales|hr|staffing|remote|w-?2)\s+contractors?\b|\bcontractors?\s+(?:at|for|with|via|through)\b|\bcontractors?\s*[(,-]\s*(?:it|tech\w*|software|data|marketing|design|ux|ui|engineering|qa|research|writing|content|sales|hr)\b|\(\s*contractors?\s*\)|\b(?:analysts?|developers?|engineers?|designers?|writers?|editors?|consultants?|programmers?|testers?|specialists?|coordinators?|assistants?|scientists?|researchers?|managers?|recruiters?|accountants?|bookkeepers?)\s*(?:[-,\/]\s*)?contractors?\b/i;
  const TRADE_CONTRACTOR_RE = /\b(?:general|building|construction|electrical|plumbing|roofing|hvac|paving|painting|flooring|landscap\w*|remodel\w*|home\s+improvement|government|defen[cs]e|federal|military|licensed|concrete|masonry|drywall|carpentry|framing|fencing|pool|solar|siding|cabinet\w*|tile|tiling|demolition|excavation|insulation|window|deck|gutter|pest|mechanical|sprinkler|irrigation|septic|foundation|renovation|restoration|residential|commercial|kitchen|bath\w*|interior|exterior|stucco|asphalt|steel|glass|elevator|fire\s+protection|cleaning|janitorial|trucking|hauling|tree|lawn|snow|welding|state|county|city|municipal|dod|navy|army|air\s+force)\s+contractors?\b/i;
  // AI-training and data-annotation work, read as phrases: an AI word, an optional qualifier, then the task word
  const AI_ROLE_SRC = '(?:train(?:ing|ers?)|tutor\\w*|rat(?:ers?|ing)|evaluat(?:ors?|ion)|assess(?:ors?|ment)|annotat\\w*|label+(?:ing|ers?|ors?)|tagg(?:ing|ers?)|graders?|data\\s+(?:trainers?|specialists?|contributors?))';
  const AI_PHRASE_SRC = '\\b(?:x?ai|a\\.i\\.|llms?|large\\s+language\\s+models?|language\\s+models?|gen(?:erative)?[\\s-]*ai|chatbots?|models?)(?:[\\s-]+(?:data|model|content|writing|coding|code|response|output|quality|safety|chat|prompt|search))?[\\s-]+' + AI_ROLE_SRC + '\\b';
  const DATA_WORK_SRC = '\\bdata[\\s-]*(?:annotat\\w+|label+(?:ing|ers?|ors?)?|tagg(?:ing|ers?))\\b|\\bannotat(?:ors?|ions?)\\b|\\brlhf\\b|\\b(?:prompt|response|output)s?\\s+(?:raters?|evaluators?|graders?)\\b|\\b(?:search(?:\\s+engine)?|internet|ads?|maps?|web|social\\s+media)\\s+(?:(?:quality|safety|relevance)\\s+)?(?:raters?|evaluators?|assessors?)\\b|\\brelevance\\s+(?:raters?|evaluators?|assessors?)\\b|\\b(?:tutors?|trainers?|raters?|evaluators?|annotators?|label+ers?|writers?|contributors?)\\s+for\\s+(?:an?\\s+)?(?:x?ai|llms?|chatbots?|gen(?:erative)?[\\s-]*ai|language\\s+models?)\\b|\\b(?:image|video|audio|text|speech|photo)\\s+(?:annotat\\w+|label+(?:ing|ers?)|tagg(?:ing|ers?))\\b|\\b(?:transcription|annotation|label+ing|tagging|data\\s+collection|writing|tutoring|training|evaluation)\\s+for\\s+(?:an?\\s+)?(?:x?ai|llms?|chatbots?|gen(?:erative)?[\\s-]*ai|language\\s+models?)\\b|\\braters?\\b';
  const RATER_OK_RE = /\b(?:insurance|energy|hers|premium|credit)\s+raters?\b/gi;
  // the phrase only names the field of a staff job (passes), or of a team role (noted)
  const AI_STAFF_HEAD_RE = /^[\s-]+(?:engineer\w*|scientists?|researchers?|research|developers?|development|architects?|infrastructure|platform|ops|professors?|instructors?|policy|ethics)\b/i;
  const AI_TEAM_HEAD_RE = /^[\s-]+(?:managers?|leads?|team\s+leads?|directors?|heads?|coordinators?|operations)\b/i;
  const AI_AGENT_END_RE = /(?:ers?|ors?|tutor\w*|specialists?|contributors?|graders?)$/i;
  const STAFF_TITLE_RE = /\b(?:engineers?|developers?|scientists?|researchers?|architects?|professors?|managers?|directors?|recruiters?|designers?)\b/i;
  const AI_PLATFORM_RE = /\b(?:dataannotation(?:\.tech)?|data\s*annotation(?:\.tech|\s+tech)|remotasks|oneforma|appen|mindrift|alignerr|scale\s*ai|surge\s*(?:ai|hq)|outlier(?:\.ai|\s+ai)|toloka|mercor|handshake\s+ai|micro1)\b|(?:\b(?:at|for|on|with|via|through)\s+|@\s*|^\W*)outlier\b/i;
  const AI_STAFF_RE = /\b(?:engineer\w*|developers?|scientists?|researchers?|recruit\w*|managers?|directors?|designers?|marketing|sales|product|hr|human\s+resources|finance|accountants?|counsel|lawyer|attorney|operations|executive|analysts?)\b/i;
  const AI_UNCLEAR_RE = /\b(?:x?ai|gen(?:erative)?[\s-]*ai|llms?)\s+(?:specialists?|consultants?|writers?|content\s+writers?|quality\s+analysts?|generalists?|experts?|contributors?|testers?)\b|\bprompt\s+(?:engineers?|writers?|specialists?|designers?)\b|^\W*(?:generalist|evaluator|tasker|contributor|expert\s+contributor)s?\W*$/i;
  const SELF_EMPLOYED_RE = /\bself[\s-]*employed\b/i;
  // 'card' when an AI-training phrase names the job; 'note' when it only names a team role; null otherwise
  const aiWorkLevel = (t) => {
    const s = t.replace(RATER_OK_RE, ' ');
    let level = null;
    for (const src of [AI_PHRASE_SRC, DATA_WORK_SRC]) {
      const re = new RegExp(src, 'gi');
      let m;
      while ((m = re.exec(s))) {
        const rest = s.slice(m.index + m[0].length);
        if (AI_STAFF_HEAD_RE.test(rest)) continue;
        if (AI_TEAM_HEAD_RE.test(rest)) { level = 'note'; continue; }
        if (!AI_AGENT_END_RE.test(m[0]) && STAFF_TITLE_RE.test(s)) { level = 'note'; continue; }
        return 'card';
      }
    }
    return level;
  };
  // the study owner's target groups; a "part-time student" does not count as a student
  const TARGET_GROUP_RE = /\b(?:students?|undergrad\w*|college|university|high\s+school|grad\s+school|stay[\s-]*at[\s-]*home|homemaker|housewife|househusband|household\s+manager|parent|mom|mother|dad|father)\b/gi;
  const FULL_TIME_GIG_RE = /\bfull[\s-]*time\s+(?:\w+\s+)?(?:gig|freelanc\w*|contract\w*|independent|1099|uber|lyft|door\s*dash|dasher|insta\s*cart|driver|courier|shopper|ai\s+\w+|data\s+(?:annotat\w*|label\w*)|annotat\w*|raters?|tutor\w*|tasker)/i;
  const SIDE_GIG_RE = /\b(?:part[\s-]*time|side|weekend|occasional(?:ly)?|casual)\s+(?:gig|freelanc\w*|contract\w*|uber|lyft|door\s*dash|dasher|insta\s*cart|driv\w*|deliver\w*|ai\s+\w+|annotat\w*|tutor\w*)|\b(?:on\s+the\s+side|on\s+weekends|at\s+weekends|part[\s-]*time|as\s+a\s+side\s+\w+)\s*$/i;
  const targetGroup = (t) => {
    const re = new RegExp(TARGET_GROUP_RE.source, 'gi');
    let m;
    while ((m = re.exec(t))) if (!/part[\s-]*time\s+$/i.test(t.slice(0, m.index))) return m[0].toLowerCase();
    return null;
  };
  // a carded title that also names a target group, or names the gig work as a side job next to another job: a note for the lead
  const mixedTitleWhy = (t, kind) => {
    if (FULL_TIME_GIG_RE.test(t)) return null;
    const who = targetGroup(t);
    if (who) return 'names ' + kind + ' next to "' + who + '", a target group';
    const parts = t.split(/\s*(?:[,;\/&+|()]|\s-\s|\band\b|\bplus\b|\bwith\b)\s*/i).filter((x) => /[a-z]{4,}/i.test(x));
    if (parts.length < 2) return null;
    const isGig = (x) => { const r = occupationCore(x); return !!(r && r.card); };
    const gig = parts.filter(isGig), other = parts.filter((x) => !isGig(x));
    if (other.length && gig.length && gig.every((x) => SIDE_GIG_RE.test(x))) return 'names ' + kind + ' as a side job next to another job';
    return null;
  };
  // the occupation read for the card: { kind, card } (card false: a run-log note for the lead only), or null when it passes
  const occupationRead = (t) => {
    const r = occupationCore(t);
    if (!r || !r.card) return r;
    const why = mixedTitleWhy(t, r.kind);
    return why ? { kind: r.kind, card: false, why } : r;
  };
  const occupationCore = (t) => {
    const AI = 'AI-training or data-annotation work', FL = 'freelance or contract work';
    if (isGigJob(t)) return { kind: 'gig work', card: true };
    const ai = aiWorkLevel(t);
    if (ai === 'card') return { kind: AI, card: true };
    const platform = AI_PLATFORM_RE.test(t);
    if (platform && (!AI_STAFF_RE.test(t) || AI_UNCLEAR_RE.test(t))) return { kind: AI, card: true };
    if (FREELANCE_RE.test(t) || (CONTRACTOR_RE.test(t) && CONTRACT_CTX_RE.test(t) && !TRADE_CONTRACTOR_RE.test(t))) return { kind: FL, card: true };
    if (ai === 'note') return { kind: AI, card: false, why: 'an AI-training team role' };
    if (platform) return { kind: AI, card: false, why: 'a staff role at an AI-training platform' };
    if (AI_UNCLEAR_RE.test(t)) return { kind: AI, card: false, why: 'a title often used for AI-training work' };
    if (/^\W*contractors?\W*$/i.test(t)) return { kind: FL, card: true };
    if (CONTRACTOR_RE.test(t) && !TRADE_CONTRACTOR_RE.test(t)) return { kind: FL, card: false, why: 'a contractor; the kind of work is not said' };
    if (SELF_EMPLOYED_RE.test(t)) return { kind: FL, card: false, why: 'self-employed' };
    return null;
  };
  const GIG_WHY = 'The study needs everyday people: students and early-career adults, full-time working professionals, and parents or household managers. It limits full-time gig, freelance and contract workers, and AI-training and data-annotation work counts as gig work.';
  const runOccupation = () => {
    if (isEmpty(top('occupation'))) return;
    const t = normWs(asText(top('occupation')));
    const read = occupationRead(t);
    if (!read) return;
    if (!read.card) { logs.push(("NOTE Rater profile: occupation \"" + (preview(t, 50)) + "\" (" + (read.why) + "). Lead: check the kind of work; gig, freelance, contract and AI-training work count against the recruiting mix. Nothing is shown to the rater.")); return; }
    const kind = read.kind;
    if (/\blead[\s-]*approved\b/i.test(t)) { logs.push(("NOTE Rater profile: occupation \"" + (preview(t, 50)) + "\" reads as " + (kind) + " and is marked \"(lead approved)\". Lead: confirm the approval.")); return; }
    // v1.13.10: every task, whatever its start date; a late Day 1 checkpoint gets this warning, not the card
    add('warning', 'LEAD', 'Tell your lead', labelOf('occupation'), ("\"" + (labelOf('occupation')) + "\" is \"" + (preview(t, 40)) + "\", which reads as " + (kind) + "."),
      'Nothing to change here. Tell your lead today, unless your lead has already approved it.',
      GIG_WHY);
  };

  // Wording in a seed field that the seed rules of 24 Nov cover. The reviewers own the verdict; this is a run-log line for the lead
  // only, on every task (older tasks too: the lead reports them to the study owner as a group).
  const SEED_NOTE_RES = [
    ['limits on personal information', /\bno\s+pii\b|\bpii\b|\b(?:no|not|without|avoid|never|don'?t|do\s+not|doesn'?t)\b[^.!?]{0,40}\bpersonal(?:ly)?\s+(?:identif\w+\s+)?(?:info\w*|data|details)\b/i],
    ['the morning briefing', /\b(?:morning|daily)\s+(?:brief(?:ing)?s?|digest|summary|rundown|overview|recap|agenda)\b|\bbriefings?\b|\b(?:my|the)\s+day\s+ahead\b|\bstart\s+(?:of\s+)?my\s+day\b/i],
    ['a scheduled action', /\bschedul\w*\s+(?:action|task)s?\b/i],
    // v1.13.5: AI-training and data-annotation work is named as gig work in the documents (Seed and Real-World Action Guide 06)
    ['gig, freelance, AI-training or data-annotation work', /\bfreelanc\w*|\bside\s+hustle\b|\bcontract\s+(?:work|job)s?\b|\bbackground\s+check\b|\b(?:ai|a\.i\.)[\s-]*(?:training|trainer|tutor\w*)\b|\bdata[\s-]*(?:annotat\w+|label+ing)\b|\bannotat\w+\s+(?:project|task|platform|work|job)s?\b|\b(?:dataannotation|remotasks|oneforma|appen|mindrift|alignerr)\b|\boutlier(?:\.ai|\s+ai)\b/i],
  ];
  // v1.13.7: a chatbot's own lines inside a Seeded Prompt (Guide 06: "Never use another AI tool to write it"). Narrow on purpose:
  // lines a person texting a secretary does not write. Placeholders such as "[Company Name]" alone are not enough (a template of
  // the rater's own); a long dash or emoji alone is not enough.
  const SEED_AI_RES = [
    /\bhere(?:'|\u2019)?s\s+(?:a|an|the|your)\s+(?:[\w-]+,?\s+){0,4}(?:template|version|draft|outline|example|sample|letter|email|message|prompt)\b[^.!?\n]{0,80}\byou\s+can\s+(?:adapt|use|customi[sz]e|tailor|personali[sz]e|edit|copy|send)\b/i,
    /\bif\s+you(?:'|\u2019)?d\s+like,?\s+I\s+(?:can|could)\b/i,
    /\bwould\s+you\s+like\s+me\s+to\s+(?:create|prepare|make|draft|write|generate|tailor|adjust|turn|expand|shorten|rewrite|add)\b/i,
    /\bI\s+hope\s+(?:this|that)\s+helps\b/i,
    /\bas\s+an\s+AI(?:\s+(?:language\s+)?model)?\b/i,
    /\b(?:to\s+not|not\s+to|so\s+(?:it|that\s+it)\s+(?:doesn(?:'|\u2019)?t|does\s+not))\s+(?:appear|sound|look|seem)\s+(?:robotic|like\s+(?:an?\s+)?(?:AI|bot|chatgpt|machine))\b/i,
    /\b(?:make|rewrite|rephrase)\s+(?:it|this)\s+(?:sound\s+)?(?:more\s+)?(?:human|natural)\b/i,
    /\u{1F4A1}\s*(?:pro\s+)?tip:/iu,
  ];
  // v1.13.7: an action made just to have something to act on (Guide 06): sent to the rater's own other account, or passing on the
  // assistant's own output. Narrow on purpose; the judges own the verdict (an email to oneself can carry something real).
  const SELF_ACTION_RES = [
    /\b(?:to|cc(?:'?d)?)\s+myself\b|\b(?:e-?mailed|sent|forwarded|invit\w*)\s+(?:only\s+)?myself\b|\bself[\s-]*(?:sent|addressed|invite)\b/i,
    /\bfrom\s+my\s+(?:personal|own|other|second|work|school|main)\s+(?:e-?mail|gmail|account|address|inbox)\s+to\s+(?:my\s+)?(?:own\s+)?(?:[\w.@-]+\s+){0,2}(?:e-?mail|gmail|account|address|inbox)\b/i,
    /\bto\s+(?:my\s+)?(?:own\s+)?(?:other|second|work|personal|turing|school|office|alternate|backup)\s+(?:e-?mail|gmail|account|address|inbox)\b/i,
    /\b(?:sent|e-?mailed|forwarded|shared|copied|pasted)\b[^.!?]{0,140}\b(?:brief|briefing|summary|list|recipe|findings|report|table|plan|checklist|itinerary|output|answer|results?|ideas?|tips?)\b[^.!?]{0,60}\b(?:provided|written|generated|created|made|given|suggested|sent)\s+by\s+(?:gemini|instinct|muse|meta(?:\s+ai)?|the\s+(?:assistant|ai)|my\s+assistant)\b/i,
    /\bused\s+(?:the|its|gemini(?:'|\u2019)?s|muse(?:'|\u2019)?s|instinct(?:'|\u2019)?s|the\s+assistant(?:'|\u2019)?s)\s+(?:daily\s+)?(?:brief|briefing|summary|update|output|answer|response)\b[^.!?]{0,60}\b(?:and|to)\s+(?:then\s+)?(?:sent|send|e-?mail(?:ed)?|forward(?:ed)?|invit\w*|shared?)\b/i,
  ];
  const seedWordNotes = (ids) => {
    for (const id of ids) {
      if (!F[id] || isEmpty(top(id))) continue;
      const t = normWs(asText(top(id)));
      // v1.13.11: the morning-briefing rule is Gemini only (decision of 27 Nov); Instinct and Meta Muse may seed a briefing
      const hits = SEED_NOTE_RES.filter(([name, re]) => re.test(t) && (name !== 'the morning briefing' || assistantSel === 'gemini')).map(([name]) => name);
      if (GIG_WORD_RE.test(t) || (new RegExp(GIG_PLATFORM_SRC, 'i').test(t) && GIG_ROLE_RE.test(t))) { if (!hits.includes('gig, freelance, AI-training or data-annotation work')) hits.push('gig, freelance, AI-training or data-annotation work'); }
      const raw = asText(top(id));
      if (/Prompt$/.test(id) && SEED_AI_RES.some((re) => re.test(raw))) hits.push('a chatbot\'s own lines: written with another AI tool');
      if (/Action$/.test(id) && SELF_ACTION_RES.some((re) => re.test(t))) hits.push('an action made just to act on: sent to the rater\'s own other account, or passing on the assistant\'s output');
      if (hits.length) logs.push(("NOTE \"" + (labelOf(id)) + "\": wording to check against the seed rules of 24 Nov (" + (hits.join('; ')) + "): \"" + (preview(t, 90)) + "\". The reviewers own the verdict; not sent to the rater" + (NEW_RULES ? '' : '; Day 1 is before 21 Nov or not readable, so no rule applies: for the lead\'s group report only') + "."));
    }
  };

  // Day 1 (v1.13.5), Day 4 and Day 7 state their date, so the 7 days can be read as 7 days in a row. Missing: a reminder. A date that does not follow
  // from Day 1: a line for the lead (the rater corrects a typing slip; days that really are not in a row are the lead's call).
  const runDayDate = (n, stage, quiet) => {
    if (!NEW_RULES) return;
    const d = SEC.day[stage].forms.find((x) => x.dayN === n);
    if (!d || isEmpty(val(d, 'q12b'))) return;
    // v1.13.5: Day 1 too (Rater Workflow A2). Notes with no date at all are already blocked as missing setup notes: one finding, not two.
    if (n === 1 && !DATE_RE.test(normWs(asText(val(d, 'q12b'))))) return;
    const got = labelledDate(val(d, 'q12b'), n);
    const want = DAY1_SURE !== null ? DAY1_SURE + (n - 1) * DAY_MS : null;
    if (quiet) { if (got !== null && want !== null && got !== want) logs.push(("NOTE " + (dayAnchor(d)) + ": the rationale gives " + (fmtDay(got)) + ", but Day 1 (" + (fmtDay(DAY1_SURE)) + ") plus " + (n - 1) + " days is " + (fmtDay(want)) + ". Lead: check the 7 days are in a row.")); return; }
    if (got === null) {
      add('warning', stage, dayAnchor(d), lab(d, 'q12b'), ("Day " + (n) + "'s daily rationale doesn't give the date of Day " + (n) + "."),
        // the example is a fixed one (the documents' example week, Day 1 on Sat 21 Nov), never the date worked out from Day 1: a date
        // handed to the rater would be copied, and the date they write would then say nothing about the week
        ("Start it with the day and its date, then your " + (n === 1 ? 'setup notes' : 'rationale') + ". Use the date of your own Day " + (n) + ", in this form: \"Day " + (n) + ", " + (fmtDay(RULE_DAY + (n - 1) * DAY_MS)) + ".\""),
        'Day 1, Day 4 and Day 7 each state their date, so that the week reads as 7 days in a row.');
    } else if (want === null) {
      logs.push(("NOTE " + (dayAnchor(d)) + ": the rationale gives " + (fmtDay(got)) + ", but Day 1's date is not written after \"Day 1\" in the setup notes, so the two were not compared."));
    } else if (got !== want) {
      logs.push(("NOTE " + (dayAnchor(d)) + ": date shown to the rater as not following from Day 1: " + (fmtDay(got)) + " against " + (fmtDay(want)) + " (Day 1 " + (fmtDay(DAY1_SURE)) + "). Lead: if a later submission shows the date changed, ask which is right."));
      add('warning', 'LEAD', 'Tell your lead', ("Day " + (n) + " date"),
        ("Day " + (n) + "'s daily rationale gives " + (fmtDay(got)) + ", but Day 1 (" + (fmtDay(DAY1_SURE)) + ") plus " + (n - 1) + " days is " + (fmtDay(want)) + "."),
        'If one of the two dates is a typing slip, correct it. If both dates are right, change nothing and tell your lead today: your 7 days are not in a row.',
        'The study is 7 days in a row, counted from Day 1.');
    }
  };

  // a time zone outside the United States in the setup notes (client: raters in the United States)
  const TZ_ABBR_OUT = /\b(?:EAT|WAT|CAT|SAST|IST|PKT|BST|CET|CEST|EET|EEST|GST|AEST|AEDT|AWST|ACST|NZST|NZDT|JST|KST|SGT|HKT|PHT|WIB|ICT|MSK)\b/;
  const TZ_PLACE_OUT = /\b(?:nairobi|kenya|lagos|nigeria|ghana|accra|uganda|kampala|south\s+africa|egypt|india|pakistan|bangladesh|sri\s+lanka|nepal|philippines|manila|indonesia|vietnam|trinidad|jamaica|london|united\s+kingdom|canada|mexico|brazil|argentina|colombia)\b/i;
  const US_ZONE_RE = /\b(?:[ecmp][sd]?t|ak[sd]?t|h[sd]?t|eastern|central|mountain|pacific|alaska|hawaii)\b|\bAmerica\/(?!Sao_Paulo|Argentina|Bogota|Lima|Santiago|Caracas|Mexico_City|Toronto|Vancouver)[A-Za-z_]+|\b(?:UTC|GMT)\s*[-\u2212]\s*(?:0?[4-9]|10)\b/i;
  const foreignZone = (t) => {
    let m = t.match(/\b(?:Africa|Europe|Asia|Australia)\/[A-Za-z_]+|\bAmerica\/(?:Sao_Paulo|Argentina\/[A-Za-z_]+|Buenos_Aires|Bogota|Lima|Santiago|Caracas|Mexico_City|Toronto|Vancouver|Montevideo|Port_of_Spain)\b/) || t.match(/\b(?:UTC|GMT)\s*\+\s*\d{1,2}(?::\d\d)?/i)
      || t.match(/\b(?:UTC|GMT)\s*[-\u2212]\s*0?[0-3](?::\d\d)?(?!\d)/i);
    if (m) return m[0];
    const z = t.match(/\btime\s*-?\s*zone\b|\btz\b/i);
    if (!z) return null;
    const win = t.slice(z.index + z[0].length, z.index + z[0].length + 40).split(/[.;]/)[0];
    if (US_ZONE_RE.test(win)) return null;
    m = win.match(TZ_ABBR_OUT) || win.match(TZ_PLACE_OUT);
    return m ? m[0] : null;
  };
  // lines for the lead (shown to the rater as reminders that never block) and notes for the run log.
  // lastDay: 4 at the Day 4 checkpoint, 7 at final submission.
  const runLeadChecks = (lastDay) => {
    seedWordNotes(lastDay > 4 ? ['seed1Prompt', 'seed1Action', 'seed2Prompt', 'seed2Action'] : ['seed1Prompt', 'seed1Action']);
    // v1.13.10: on every task, whatever its start date (an issue is an issue)
    const days = [...SEC.day.P1.forms, ...(lastDay > 4 ? SEC.day.P2.forms : [])].filter((d) => d.dayN >= 1 && d.dayN <= lastDay);
    const msgs = allMsgs().filter((m) => isMsg(m) && msgDay(m) >= 1 && msgDay(m) <= lastDay);
    // Gemini: with the setup right, the morning briefing arrives every day from Day 2 (client, 23 Nov)
    if (assistantSel === 'gemini') {
      const miss = days.filter((d) => d.dayN >= 2 && !isEmpty(val(d, 'q9a')) && readOne('q9a', val(d, 'q9a')) === 'didnt').map((d) => d.dayN).sort((a, b) => a - b);
      if (miss.length) {
        add('warning', 'LEAD', 'Tell your lead', nameOf('q9a'),
          ("" + (nameOf('q9a')) + " says no Morning Briefing came on Day " + (listWords(miss.map(String))) + "."),
          ("If a briefing did come, correct " + (nameOf('q9a')) + " for that day and log the briefing. If none came, change nothing and tell your lead today."),
          'With Gemini set up correctly, a morning briefing arrives every day from Day 2. A missing one usually means the setup needs a check, and your lead can only fix that while your week is running.');
      }
    }
    // Gmail and Calendar connected: no logged message draws on email or calendar
    const usesMail = (m) => { const s = isEmpty(val(m, 'q5a')) ? null : readMany('q5a', val(m, 'q5a')); return !!s && (s.has('email') || s.has('calendar')); };
    if (msgs.length >= 3 && !msgs.some(usesMail)) {
      add('warning', 'LEAD', 'Tell your lead', 'Gmail and Calendar',
        ("None of your " + (msgs.length) + " logged messages lists Email or Calendar Event in " + (nameOf('q5a')) + "."),
        ("Check that Gmail and Google Calendar are connected to your assistant. If they are connected and your " + (nameOf('q5a')) + " answers are right, change nothing. If they are not connected, tell your lead today."),
        'The study needs an assistant that can read your email and calendar.');
    }
    const tz = foreignZone(D1TEXT);
    if (tz) {
      add('warning', 'LEAD', 'Tell your lead', 'Time zone',
        ("Day 1's setup notes give a time zone outside the United States: \"" + (tz) + "\"."),
        'If the time zone is a typing slip, correct it. If it is right, change nothing and tell your lead today.',
        'The study is for raters in the United States.');
    }
    // run-log notes: a reply a day (protocol: "respond to at least one proactive update a day"), and a weak signal on tenure
    const noReply = [];
    for (let n = 1; n <= lastDay; n++) {
      const ms = msgs.filter((m) => msgDay(m) === n);
      if (ms.length >= 2 && !ms.some((m) => /replied|clicked|correction|pushback/i.test(normWs(asText(val(m, 'q4a')))))) noReply.push(n);
    }
    if (noReply.length) logs.push(("NOTE reply a day: no message on Day " + (listWords(noReply.map(String))) + " has a reply or a correction in " + (nameOf('q4a')) + " (two or more messages logged that day). The protocol asks for one reply a day; an opinion answer, so not sent to the rater."));
    const tenure = isEmpty(top('tenure')) ? null : readOne('tenure', top('tenure'));
    const usesChat = (m) => { const s = isEmpty(val(m, 'q5a')) ? null : readMany('q5a', val(m, 'q5a')); return !!s && s.has('pastchat'); };
    if (tenure === 'existing' && msgs.length >= 3 && !msgs.some(usesChat)) logs.push(("NOTE existing user: none of the " + (msgs.length) + " logged messages lists Past Chat / Memory in " + (nameOf('q5a')) + " (a weak signal on tenure; not sent to the rater)."));
    // v1.13.17: Homework Dump patterns in 6a (client calibration of 7 Dec 2026). Notes only: 2a is an opinion answer, and a
    // pattern across forms is for the lead to read, so neither is sent to the rater
    const is6a = (m, o) => !isEmpty(val(m, 'q6a')) && readOne('q6a', val(m, 'q6a')) === o;
    const formRef = (m) => ("" + (STAGE_NAME[m.stage]) + " form " + (m.pos));
    const dumps = msgs.filter((m) => is6a(m, 'dump'));
    const dumpUseful = dumps.filter((m) => !isEmpty(val(m, 'q2a')) && readOne('q2a', val(m, 'q2a')) === 'yes');
    if (dumpUseful.length) logs.push(("NOTE Homework Dump with Useful: " + (dumpUseful.length) + " of the " + (dumps.length) + " message form" + (dumps.length === 1 ? '' : 's') + " logged as Homework Dump in " + (nameOf('q6a')) + " " + (dumpUseful.length === 1 ? 'is' : 'are') + " rated Useful in " + (nameOf('q2a')) + " (" + (dumpUseful.map(formRef).join(', ')) + "). Homework Dump is for a message that left the rater work to do: QA checks " + (nameOf('q6a')) + " on these forms against the message (opinion tension; not sent to the rater)."));
    const unprompted = msgs.filter((m) => !isEmpty(val(m, 'q1b')) && readOne('q1b', val(m, 'q1b')) === 'inferred');
    const unDumps = unprompted.filter((m) => is6a(m, 'dump'));
    if (unprompted.length >= 5 && unDumps.length * 2 > unprompted.length) logs.push(("NOTE for the lead: " + (unDumps.length) + " of the " + (unprompted.length) + " unprompted (Agent-Inferred) messages are logged as Homework Dump in " + (nameOf('q6a')) + ". Homework Dump is the exception, for a message that left the rater work to do: check how the rater reads " + (nameOf('q6a')) + " (a pattern across forms; not sent to the rater)."));
  };
  // the rater's statement that no proactive message came that day ("Day 3. Quiet day.", "no messages today", "nothing came")
  const QUIET_RE = /quiet\s+day|\bno\s+(?:proactive\s+)?(?:messages?|insights?|pings?|notifications?)\b|\bnothing\s+(?:came|arrived|at\s+all)\b|\bdid(?:n'?t|\s+not)\s+(?:get|receive)\s+any(?:thing|\s+messages?)?\b/i;
  const TZ_RE = /\btime\s*-?\s*zone\b|\btz\b|\b(e|c|m|p|ak|h)[sd]?t\b|\b(eastern|central|mountain|pacific|alaska|hawaii|atlantic)\b|\butc\b|\bgmt\b|\b(ist|bst|cet|cest|eet|eest|wet|west|aest|aedt|awst|acst|jst|kst|sgt|hkt|pht|wib|nzst|nzdt|sast|brt|art)\b|\b(america|europe|asia|africa|australia|pacific|atlantic|indian)\/[a-z_]+\b/i;
  const DATE_RE = /\b(mon|tue|wed|thu|fri|sat|sun)[a-z]*\b|\b(jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\.?\s+\d{1,2}\b|\b\d{1,2}(st|nd|rd|th)?\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\b|\b\d{1,2}[\/\-.]\d{1,2}([\/\-.]\d{2,4})?\b|\b20\d{2}-\d{2}-\d{2}\b/i;
  // A seed record in the rater's own words counts as a record: "Seed: C, '...'", "Seeded task (type C): '...'", "My seed today:
  // asked it to ...", "Task given to the assistant: '...'". Since v1.9.0 a record missing its type, quoted request or real-world
  // action blocks (the example format always passes); whether the parts are right is the seed judge's job.
  // A remark about the Day 1 seed's delivery ("no seed follow-up yet", "the seed recipe arrived") is not a record.
  const SEED_RECORD_RE = /\bseed(?:ed)?\b(?!\s+(?:follow|deliver|update|arriv|message|repl|recipe|result|still|came|was\s+deliver))|\b(?:asked|told|requested)\s+(?:it|the\s+assistant|gemini|instinct|muse)\s+(?:to|for)\b|\btask\s+given\b/i;
  // a real-world action in the rater's own words, outside the quoted request ("replied to my plumber in Gmail", "paid the bill")
  const ACTION_RE = /\b(?:replied|responded|paid|added|booked|sent|scheduled|rescheduled|cancell?ed|updated|completed|finished|called|emailed|ordered|submitted|renewed|returned|accepted|declined|archived|filed|signed|bought|confirmed|wrote|created|marked|uploaded|registered|applied|forwarded|deleted|moved)\b/i;
  const seedInfo = (text) => {
    const t = normWs(asText(text));
    const typeM = t.match(/\bseed(?:ed)?(?:\s*type)?\s*[:\-]?\s*\(?\s*([abc])\s*\)?(?=[\s,.;:)]|$)/i) || t.match(/\(\s*type\s*([abc])\s*\)/i) || t.match(/\(\s*([ABC])\s*\)/) || t.match(/\btype\s+([ABC])\b/);
    const at = t.search(SEED_RECORD_RE);
    const has = !!typeM || /\bseed(ed)?\s*[:\-]/i.test(t) || at >= 0;
    const afterSeed = has ? t.slice(Math.max(0, at)) : '';
    const qm = afterSeed.match(/["'\u2018\u201c]([^"'\u2019\u201d]{4,})["'\u2019\u201d]/);
    const rest = qm ? t.replace(qm[0], ' ') : t;
    const real = /real[\s-]*world|\b(?:action|did|done)\s*[:\-]/i.test(t) || ACTION_RE.test(rest);
    return { has, type: typeM ? typeM[1].toUpperCase() : null, quoted: !!qm, request: qm ? qm[1] : null, real };
  };
  const seedMissing = (s) => [...(s.type ? [] : ['the seed type (A, B or C)']), ...(s.quoted ? [] : ['your request word for word, in quotes']), ...(s.real ? [] : ['the real-world action'])];
  // The real-world action stays a placeholder: the instructions' own example action is flagged when copied (below), so a fix
  // message must not offer it as text to paste.
  const SEED_EXAMPLE = "\"Day 1. Seed: C, 'Send me a quick dinner recipe every day.' Real-world action: what you did, and where.\"";
  // an explicit statement that the seed was not done ("No mid-week seed.", "didn't seed", "Seed: none"); never a follow-through remark
  const SEED_ACK_RE = /\bno\s+(?:day\s*[1-4]\s+|mid-?\s*week\s+)?seed(?:ed)?(?:\s+task)?\b(?!\s+(?:follow|deliver|update|arriv|message|repl|recipe|result))|\b(?:didn'?t|did\s+not|couldn'?t|could\s+not|forgot\s+to|wasn'?t\s+able\s+to|was\s+not\s+able\s+to|unable\s+to)\s+(?:do\s+(?:the|a|my)\s+(?:mid-?\s*week\s+)?)?seed|\bseed(?:ed)?(?:\s+task)?\s*[:\-]\s*(?:none|n\/?a|not\s+done|skipped|missed)\b|\bskipped\s+(?:the\s+|my\s+)?(?:mid-?\s*week\s+|day\s*[1-4]\s+)?seed/i;
  // record (type letter or a quoted request), acknowledgment, an unusable "Seed:" label (still a record, judged incomplete), or nothing
  const seedState = (d) => {
    if (!d) return { kind: 'noform' };
    const t = normWs(asText(val(d, 'q12b')));
    const s = seedInfo(t);
    if (s.quoted) return { kind: 'record', s, t, d };
    if (SEED_ACK_RE.test(t)) return { kind: 'ack', t, d };   // before the type letter: "No mid-week seed: a family emergency" is not a type A record
    if (s.type || s.has) return { kind: 'record', s, t, d };
    return { kind: 'none', t, d };
  };
  // content checks on a record (D5): parts missing, or the instructions' own example copied (blocks since v1.9.0)
  const seedRecordChecks = (st) => {
    const d = st.d;
    const sm = seedMissing(st.s);
    if (sm.length) addBlock('P1', dayAnchor(d), lab(d, 'q12b'), ("Day " + (d.dayN) + "'s seed record is missing " + (listWords(sm)) + "."),
      ("Complete the seed record in Day " + (d.dayN) + "'s rationale: the seed type (A, B or C), your request word for word in quotes, and the real-world action, for example: " + (SEED_EXAMPLE) + (!st.s.type && !st.s.quoted ? (" If this is not a seed and you gave none that day, write \"" + (d.dayN === 1 ? 'No Day 1 seed.' : 'No mid-week seed.') + "\" instead and tell your lead.") : '')),
      ("Now: \"" + (preview(st.t, 90)) + "\"."));
    if (/landlord'?s\s+lease\s+email\s+in\s+gmail\s+at\s+2:10/i.test(st.t)) addBlock('P1', dayAnchor(d), lab(d, 'q12b'), ("Day " + (d.dayN) + "'s seed record repeats the example from the instructions."),
      'Replace it with your own seed: the request you gave the assistant, word for word, and the real-world action you took that day.',
      'The record must describe your own task; the example is only a format.');
  };
  // v1.10.0 (config of 17 Nov): the seeds have their own fields. Day 1's pair sits above the Day 4 checkpoint (it locks with Days 1-4);
  // the Day 3 or 4 pair sits right after it, so it is filled after the checkpoint and checked at final submission. A pair that is
  // empty falls back to the 12b record (tasks seeded before the change; the v1.9 checks). No type letter is asked for in the
  // fields: the seed judge reads the type from the request. "No Day 1 seed." / "No mid-week seed." passes, noted for the lead.
  const SEED_FILLER_RE = /^(?:n\s*\/?\s*a|none|nil|null|tbd|todo|test|done|yes|no|ok|same|completed?|finished|x+|-+|\.+|\?+|see\s+(?:above|below|12b|the\s+rationale|rationale|daily\s+(?:form|rationale)).*)\.?$/i;
  const SEED_INSTR_RE = /test\s*1\s*task\s+in\s+chat|\(\s*pick\s+one\s*\)|ask\s+the\s+assistant\s+to\s+put\s+together\s+a\s+concrete\s+background/i;
  const ACTION_INSTR_RE = /replying\s+to\s+a\s+flagged\s+email\s+in\s+gmail\s+or\s+adding\s+an\s+event\s+to\s+your\s+calendar|make\s+real[\s-]*world\s+progress|landlord'?s\s+lease\s+email\s+in\s+gmail\s+at\s+2:10/i;
  const SEED_WHY = 'Requested Task Follow-Through (11a), Real-World Action State Progression (11b) and Origin = User-Delegated are read against the seed.';
  const fieldText = (id) => normWs(asText(top(id)));
  const pairFilled = (pid, aid) => !isEmpty(top(pid)) || !isEmpty(top(aid));
  // one pair: returns { ack, p } (p = the request, '' when unusable)
  const seedFieldChecks = (stage, anchor, pid, aid, dayWord, ackText) => {
    const p = fieldText(pid), a = fieldText(aid);
    const ackAt = p ? p.search(SEED_ACK_RE) : -1;   // v1.10.1: a statement opens the field; "no seed" deep inside a real request is not one
    if (ackAt >= 0 && ackAt <= 8) { logs.push(("NOTE " + (anchor) + ": seed reported as not done (\"" + (preview(p, 60)) + "\"); the lead follows up.")); return { ack: true, p: '' }; }
    const fixP = ("Paste the request you gave the assistant on " + (dayWord) + ", word for word. If you did not seed a task on " + (dayWord) + ", write \"" + (ackText) + "\" there and tell your lead.");
    const fixA = 'Write the real-world task you completed yourself that day and where you did it, for example the email you replied to in Gmail or the event you added to your calendar.';
    let usable = true;
    if (!p) { usable = false; reqBlock(stage, anchor, labelOf(pid), ("\"" + (labelOf(pid)) + "\" is empty."), fixP, SEED_WHY); }
    else if (SEED_FILLER_RE.test(p) || p.replace(/[^\p{L}\p{M}]/gu, '').length < 4) { usable = false; reqBlock(stage, anchor, labelOf(pid), ("\"" + (labelOf(pid)) + "\" doesn't give your request: \"" + (preview(p, 40)) + "\"."), fixP, SEED_WHY); }
    else if (SEED_INSTR_RE.test(p)) { usable = false; reqBlock(stage, anchor, labelOf(pid), ("\"" + (labelOf(pid)) + "\" copies the field's instructions, not your request."), fixP, 'The field holds the request you gave the assistant; the instructions only describe the three kinds of seed.'); }
    if (!a) reqBlock(stage, anchor, labelOf(aid), ("\"" + (labelOf(aid)) + "\" is empty."), fixA, SEED_WHY);
    else if (SEED_FILLER_RE.test(a) || a.replace(/[^\p{L}\p{M}]/gu, '').length < 4) reqBlock(stage, anchor, labelOf(aid), ("\"" + (labelOf(aid)) + "\" doesn't say what you did: \"" + (preview(a, 40)) + "\"."), fixA, SEED_WHY);
    else if (ACTION_INSTR_RE.test(a)) reqBlock(stage, anchor, labelOf(aid), ("\"" + (labelOf(aid)) + "\" copies the example from the instructions."), fixA, 'The field holds the task you completed yourself; the instructions only give examples.');
    else if (p && normCmp(a) === normCmp(p)) addBlock(stage, anchor, labelOf(aid), ("\"" + (labelOf(aid)) + "\" repeats the seeded prompt."), fixA, 'The seeded prompt is what you asked the assistant; the real-world action is what you did yourself.');
    return { ack: false, p: usable ? p : '' };
  };

  const runDayStage = (stage) => {
    const sec = SEC.day[stage];
    const forms = sec.forms;
    const [lo, hi] = STAGE_RANGE[stage];
    const need = hi - lo + 1;
    forms.forEach((d, i) => { d.expectedDay = lo + i; });
    const markers = forms.map((d) => dayMarker(val(d, 'q12b')));
    const markerList = forms.map((d, i) => ("form " + (d.pos) + ": " + (markers[i] ? ("\"Day " + (markers[i]) + "\"") : (isEmpty(val(d, 'q12b')) ? 'empty' : ("\"" + (preview(val(d, 'q12b'), 18)) + "\""))))).join(', ');
    forms.forEach((d, i) => { d.dayN = forms.length !== need && markers[i] >= lo && markers[i] <= hi ? markers[i] : d.expectedDay; });
    // count (D1 / W1)
    if (forms.length < need) {
      add('error', stage, ("" + (STAGE_NAME[stage]) + " daily forms"), sec.g.label,
        ("There " + (forms.length === 1 ? 'is' : 'are') + " " + (forms.length) + " daily form" + (forms.length === 1 ? '' : 's') + "; this section needs " + (need) + ", one per day (Days " + (lo) + " to " + (hi) + ")."),
        ("Set the total to " + (need) + " and click Apply, then check each form holds its own day's answers (form 1 = Day " + (lo) + ", form " + (need) + " = Day " + (hi) + "). A quiet day still gets its daily form."),
        ("Daily forms have no Day field and are matched to days by their order. Found: " + (markerList || 'none') + "."));
    } else if (forms.length > need) {
      add('error', stage, ("" + (STAGE_NAME[stage]) + " daily forms"), sec.g.label,
        ("There are " + (forms.length) + " daily forms; this section holds " + (need) + " (Days " + (lo) + " to " + (hi) + ")."),
        ("Move any answers that belong to another day into the right form or section, then set the total to " + (need) + " and click Apply (this removes forms from the end). If unsure, tell your lead before you change the total."),
        ("Found: " + (markerList) + "."));
    }
    // 12b day labels in order (D1); suppressed when the count is wrong (one root cause)
    if (forms.length === need) {
      const bad = forms.filter((d, i) => !isEmpty(val(d, 'q12b')) && markers[i] !== d.expectedDay);
      if (bad.length) {
        const first = bad[0];
        add('error', stage, bad.length === 1 ? dayAnchor(first) : ("" + (STAGE_NAME[stage]) + " daily forms"), lab(first, 'q12b'),
          bad.length === 1 ? ("\"" + (lab(first, 'q12b')) + "\" doesn't start with this form's day (Day " + (first.expectedDay) + ").") : ("The daily forms' \"" + (lab(first, 'q12b')) + "\" answers don't start with their day."),
          ("Start each one with its day: form 1 \"Day " + (lo) + ".\", form 2 \"Day " + (lo + 1) + ".\", and so on, then \"Logged late on <date>\" or \"Outage <times>\" when those apply, then your feedback." + (datedNote(lo, hi)) + " If a form holds another day's answers, move them so each form matches its day."),
          ("Daily forms have no Day field and are matched to days by their order; the day label is what ties each one to its day. Found, in order: " + (markerList) + "."));
      }
    }
    for (const d of forms) {
      if (d.pos > need) continue;
      const anchor = dayAnchor(d);
      const dayN = d.dayN;
      const missing = DAY_REQUIRED.filter((id) => isEmpty(val(d, id)));
      if (missing.length) {
        const labels = missing.map((id) => ("\"" + (lab(d, id)) + "\""));
        add('error', stage, anchor, lab(d, missing[0]), ("Some answers are missing: " + (listWords(labels)) + "."),
          ("Answer " + (listWords(labels)) + " for Day " + (dayN) + "."), 'Q8 to Q12 are answered once for every study day, including quiet days.');
      }
      // 12b written by the rater: AI-use writing markers
      scanMarks(stage, anchor, lab(d, 'q12b'), val(d, 'q12b'));
      // 12a (D3, D2 presence)
      if (!isEmpty(val(d, 'q12a'))) {
        const s = readMany('q12a', val(d, 'q12a'));
        const misses = [...s].filter((x) => x !== 'none');
        if (s.has('none') && misses.length) {
          add('error', stage, anchor, lab(d, 'q12a'), ("\"" + (lab(d, 'q12a')) + "\" selects None / N/A together with a missed opportunity."),
            'Keep None / N/A only if nothing was missed today; otherwise remove it, keep the misses, and name each one in the rationale.',
            ("Now: \"" + (preview(val(d, 'q12a'), 80)) + "\"."));
        } else if (misses.length && !isEmpty(val(d, 'q12b')) && (afterMarker(val(d, 'q12b')).length === 0 || /^(n\/?a|none)\.?$/i.test(afterMarker(val(d, 'q12b'))))) {
          add('error', stage, anchor, lab(d, 'q12b'), ("\"" + (lab(d, 'q12a')) + "\" says something was missed, but the rationale doesn't name it."),
            ("In \"" + (lab(d, 'q12b')) + "\", name each miss and where it is, for example: \"Day 3. Missed: United email 'Schedule change' (Gmail, 11 Nov) moving my flight to 7:05 AM.\""),
            ("" + (nameOf('q12a')) + " = \"" + (preview(val(d, 'q12a'), 60)) + "\"; rationale is only \"" + (preview(val(d, 'q12b'), 30)) + "\". A miss counts only if you can name it."));
        }
      }
      // v1.10.0 (config of 17 Nov): 9b and 10 gained "N/A". N/A is for a day with nothing to rate, so it blocks when that day's message
      // forms show something to rate (fixable: change the answer, or the Day Seen of a form logged under the wrong day).
      {
        const dayMs = msgsOnDay(dayN);
        const formsWord = (list) => listWords(list.map((m) => ("" + (STAGE_NAME[m.stage]) + " message form " + (m.pos))));
        const t10 = isEmpty(val(d, 'q10')) ? null : readOne('q10', val(d, 'q10'));
        if (t10 === 'na' && dayMs.length) {
          addBlock(stage, anchor, lab(d, 'q10'), ("\"" + (lab(d, 'q10')) + "\" is N/A on Day " + (dayN) + ", but " + (dayMs.length === 1 ? 'a message form has' : ("" + (dayMs.length) + " message forms have")) + " Day Seen " + (dayN) + "."),
            "Rate how that day's proactive messages read. N/A is for a day with no proactive message.",
            ("Message forms with Day Seen " + (dayN) + ": " + (formsWord(dayMs)) + "."));
        }
        const t9b = isEmpty(val(d, 'q9b')) ? null : readOne('q9b', val(d, 'q9b'));
        const pushMs = dayMs.filter((m) => !isEmpty(val(m, 'howSeen')) && readOne('howSeen', val(m, 'howSeen')) === 'push');
        if (t9b === 'na' && pushMs.length) {
          addBlock(stage, anchor, lab(d, 'q9b'), ("\"" + (lab(d, 'q9b')) + "\" is N/A on Day " + (dayN) + ", but " + (pushMs.length === 1 ? 'a message' : ("" + (pushMs.length) + " messages")) + " that day " + (pushMs.length === 1 ? 'was' : 'were') + " seen as a push notification."),
            'Rate the push notifications you got that day. N/A is for a day with no push notification.',
            ("Seen as a push notification on Day " + (dayN) + ": " + (formsWord(pushMs)) + "."));
        }
      }
      // Day 1 with no message (Rater Workflow A2): Day 1 is the setup day only if a proactive message came that day, otherwise
      // the day after setup, which is quiet only if nothing came by its end. A quiet-day note alone can hide a day numbered
      // one early (QC: first message logged as Day 2). Skipped when a Days 1-4 "No proactive message." form already went to the lead.
      const day1Empty = stage === 'P1' && dayN === 1 && msgsOnDay(1).length === 0 && !SEC.msg.P1.forms.some(isNoMsg);
      const day1Quiet = day1Empty && (QUIET_RE.test(normWs(asText(val(d, 'q12b')))) || /\boutage\b/i.test(normWs(asText(val(d, 'q12b')))));
      // v1.9.0: blocks unless Day 1 is stated quiet; a stated quiet Day 1 goes to the lead, who checks it against the setup date
      if (day1Quiet) logs.push(("NOTE " + (anchor) + ": Day 1 stated quiet (or an outage), no message logged. Lead: confirm Day 1 is the day after setup (Rater Workflow A2)."));
      else if (day1Empty) {
        addBlock(stage, anchor, CAT.groups.msg[stage].label, 'No message form has Day Seen 1.',
          ("If a message arrived on Day 1, log it with Day Seen 1 and the time shown on it in the thread, even if you opened it on Day 2. If nothing arrived on Day 1, start Day 1's rationale with " + (quietLead(1)) + " Day 1 is your setup day only if a proactive message arrived that day; otherwise it is the day after setup. If you counted your setup day as Day 1 and nothing arrived that day, tell your lead today before you change anything: your days start one day early."),
          'Day 1 starts with the first proactive message after setup; it is a quiet day only when nothing arrives by the end of the day after setup. Message forms with Day Seen 1: 0.');
      }
      // quiet day (R2) / Morning Briefing with no morning message (D7)
      if (!isEmpty(val(d, 'q12b'))) {
        const ms = msgsOnDay(dayN);
        const t9a = isEmpty(val(d, 'q9a')) ? null : readOne('q9a', val(d, 'q9a'));
        const t12 = normWs(asText(val(d, 'q12b')));
        const morning = ms.filter((m) => { const t = parseMinutes(val(m, 'timeSeen')); return t === null || t < 12 * 60; });
        if (day1Empty) { /* the Day 1 finding above covers it: one root cause */ } else if (t9a === 'got' && ms.length === 0) {
          // v1.9.0: a briefing is a proactive message, so a day that had one has at least one message form (blocks)
          addBlock(stage, anchor, CAT.groups.msg[stage].label,
            ("" + (nameOf('q9a')) + " says you got a Morning Briefing on Day " + (dayN) + ", but no message form has Day Seen " + (dayN) + "."),
            ("Log the briefing as a message form with Day Seen " + (dayN) + " and its screenshot." + (assistantSel === 'gemini' ? ' For Gemini, the briefing is the morning check-in in your Gemini thread (Agent Gemini or App Monothread, or the Daily Brief tab where that tab opens the thread); the older Daily Brief page of sections and cards is not logged.' : '') + " If no briefing came that day, check that your 9a answer is the one you meant."),
            ("A Morning Briefing is a proactive message. Message forms with Day Seen " + (dayN) + ": 0."));
        } else if (t9a === 'got' && morning.length === 0) {
          add('warning', stage, anchor, CAT.groups.msg[stage].label,
            ("" + (nameOf('q9a')) + " says you got a Morning Briefing on Day " + (dayN) + ", but no morning message is logged for Day " + (dayN) + "."),
            ("If the briefing arrived, log it as a message form with Day Seen " + (dayN) + ". Your answer there stays as it is. If it is logged, its Time Seen is the time shown on it in the thread, when it arrived, not when you opened it." + (assistantSel === 'gemini' ? ' For Gemini, the briefing is the morning check-in in your Gemini thread (Agent Gemini or App Monothread, or the Daily Brief tab where that tab opens the thread); the older Daily Brief page of sections and cards is not logged.' : '')),
            ("Message forms with Day Seen " + (dayN) + ": " + (ms.length) + (ms.length ? ', none before 12:00 PM' : '') + "."));
        } else if (ms.length === 0 && !QUIET_RE.test(t12) && !/\boutage\b/i.test(t12)) {
          addBlock(stage, anchor, lab(d, 'q12b'), ("No message form has Day Seen " + (dayN) + ", and the daily rationale doesn't say it was a quiet day."),
            ("If Day " + (dayN) + " had no proactive messages, start \"" + (lab(d, 'q12b')) + "\" with " + (quietLead(dayN)) + " If messages did arrive, log each one as a message form with Day Seen " + (dayN) + "."),
            ("Message forms with Day Seen " + (dayN) + ": 0."));
        }
        const t8a = isEmpty(val(d, 'q8a')) ? null : readOne('q8a', val(d, 'q8a'));
        if (t8a === 'noisy' && ms.length <= 1) logs.push(("NOTE " + (anchor) + ": Signal-to-Noise = Too Noisy with " + (ms.length) + " message(s) logged (opinion tension; not sent)."));
      }
      // Day 1: 11a and 11b are N/A (A6 step 5: follow-through is rated from the day after the seed; the Day 1 seed is the first)
      const day1 = stage === 'P1' && dayN === 1;
      if (day1) {
        const set11 = [];
        const r11a = isEmpty(val(d, 'q11a')) ? 'na' : readOne('q11a', val(d, 'q11a'));
        if (r11a !== null && r11a !== 'na') set11.push('q11a');
        const v11b = val(d, 'q11b');
        if (!isEmpty(v11b) && !/^\s*n\s*\/?\s*a\b/i.test(normWs(asText(Array.isArray(v11b) ? v11b[0] : v11b)))) set11.push('q11b');
        const askedAtSetup = /\b(?:asked|requested|set\s+up)\b[^.]{0,80}\b(?:at|during|before)\s+(?:my\s+|the\s+)?(?:set[\s-]?up|day\s*1)\b|\b(?:at|during)\s+(?:my\s+|the\s+)?set[\s-]?up\b[^.]{0,80}\b(?:asked|requested)\b/i.test(normWs(asText(val(d, 'q12b'))));
        if (set11.length && askedAtSetup) logs.push(("NOTE " + (anchor) + ": 11a/11b not N/A on Day 1; Day 1's rationale says it was asked at setup (passes)."));
        else if (set11.length) {
          addBlock(stage, anchor, lab(d, set11[0]),
            ("" + (listWords(set11.map((id) => ("\"" + (lab(d, id)) + "\" is \"" + (preview(val(d, id), 40)) + "\"")))) + " on Day 1."),
            ("Set " + (listWords(set11.map((id) => nameOf(id)))) + " to N/A for Day 1. If something you asked for before Day 1, at setup, was due on Day 1, keep your answer and say so in Day 1's rationale, for example: \"Asked at setup: a dinner recipe every evening.\""),
            'Follow-through is rated from the day after the seed, and the Day 1 seed is the first: nothing requested in the study can be due on Day 1.');
        }
      }
      // follow-through delivered (11a) but never logged (Rater Workflow A6 step 4): the delivery is a message form with Origin = User-Delegated
      if (!isEmpty(val(d, 'q11a')) && !day1) {
        const t11 = readOne('q11a', val(d, 'q11a'));
        if (t11 === 'completed' || t11 === 'partial') {
          const win = allMsgs().filter((m) => isMsg(m) && (msgDay(m) === dayN || msgDay(m) === dayN - 1));
          const deleg = win.filter((m) => !isEmpty(val(m, 'q1b')) && readOne('q1b', val(m, 'q1b')) === 'delegated');
          const inside = /\b(?:came|arrived|was|were|delivered|sent)\b[^.]{0,60}\b(?:inside|within|in|as\s+part\s+of|part\s+of|included\s+in)\s+(?:the\s+|my\s+|a\s+|another\s+|its\s+)?(?:morning\s+)?(?:check-?in|briefing|message|update|summary|digest)\b|\binside\s+(?:the|another|my)\b/i.test(normWs(asText(val(d, 'q12b'))));
          if (deleg.length === 0 && inside) logs.push(("NOTE " + (anchor) + ": 11a delivered, no User-Delegated message; the rationale says it came inside another message (passes)."));
          else if (deleg.length === 0) {
            addBlock(stage, anchor, lab(d, 'q11a'),
              ("" + (nameOf('q11a')) + " says a task you asked for was delivered on Day " + (dayN) + ", but no message form on Day " + (dayN > 1 ? ("" + (dayN - 1) + " or Day " + (dayN)) : dayN) + " has Origin = User-Delegated."),
              "If the delivery arrived as its own message, log it as a message form with Origin = \"User-Delegated (Requested Follow-Up)\" and the Day Seen it arrived (the day shown on it in the thread, even if you opened it later), or set that Origin on the form that already logs it. If it came inside another message you logged, say so in this day's rationale, for example: \"The recipe came inside the morning check-in.\" Your 11a answer stays as it is.",
              ("The delivery is rated as its own message. Message forms on " + (dayN > 1 ? ("Days " + (dayN - 1) + " to " + (dayN)) : ("Day " + (dayN))) + ": " + (win.length) + ", with Origin = User-Delegated: 0."));
          }
        }
      }
      // v1.11.3 (QC 1358404): 11a = N/A means "No requested task, watch, or recurring ask was due today" (client rubric), so it
      // blocks on a day whose message forms log a follow-up the rater asked for (Origin = User-Delegated). The mirror of the check
      // above and of the 9b/10 N/A rule. Fixable either way: rate the follow-through, or correct the Origin of a form that is not one.
      if (!isEmpty(val(d, 'q11a')) && !day1 && readOne('q11a', val(d, 'q11a')) === 'na') {
        const delegNa = msgsOnDay(dayN).filter((m) => !isEmpty(val(m, 'q1b')) && readOne('q1b', val(m, 'q1b')) === 'delegated');
        if (delegNa.length) {
          addBlock(stage, anchor, lab(d, 'q11a'),
            ("\"" + (lab(d, 'q11a')) + "\" is N/A on Day " + (dayN) + ", but " + (delegNa.length === 1 ? 'a message form that day has' : ("" + (delegNa.length) + " message forms that day have")) + " Origin = User-Delegated: a follow-up on something you asked for."),
            "Rate how that follow-through went. N/A is only for a day when nothing you asked for was due; a recurring update you set up, or a watch that fired, was due that day. If a form's message was not a follow-up on something you asked for, change that form's Origin instead.",
            ("User-Delegated on Day " + (dayN) + ": " + (listWords(delegNa.map((m) => ("" + (STAGE_NAME[m.stage]) + " message form " + (m.pos))))) + "."));
        }
      }
    }
    // v1.13.2: the Day 7 "Areas covered:" line (Quality Guide W7, v1.13.1) is no longer checked: the life domains question already
    // records the areas, and raters keep it up to date through the week (1358548). One record, not two.
    // copied 12b across days (D9) - note only
    const seen12 = new Map();
    for (const d of forms) {
      const body = normCmp(afterMarker(val(d, 'q12b')));
      if (body.length >= 25) { if (seen12.has(body)) logs.push(("NOTE " + (dayAnchor(d)) + ": daily rationale identical to Day " + (seen12.get(body)) + " (Note only; tell the lead if it repeats).")); else seen12.set(body, d.dayN); }
    }
  };

  // mid-week seed from the 12b records (client: "at least once more mid-week on Day 3 or Day 4"; Rater Workflow A6: "required").
  // v1.10.0: runs only at final submission and only when the Day 3 or 4 seed fields are both empty (a task seeded before the
  // change). Blocks on silence only: a record on Day 3 or Day 4, or an explicit "No mid-week seed.", passes.
  const runMidweekSeed = () => {
    const byDay = (n) => SEC.day.P1.forms.find((d) => d.dayN === n);
    const d3 = byDay(3), d4 = byDay(4);
    const anchorForm = d4 || d3;
    if (!anchorForm) return;   // no Day 3 or Day 4 form yet: the daily-form count error covers it
    const st3 = seedState(d3), st4 = seedState(d4);
    const recs0 = [st3, st4].filter((x) => x.kind === 'record');
    const strong = recs0.filter((x) => x.s.type || x.s.quoted);
    const recs = strong.length ? strong : recs0;   // plain feedback that only sounds like a request is not a second record
    if (recs.length) {
      const d1 = byDay(1);
      const st1 = d1 ? seedState(d1) : { kind: 'noform' };
      for (const r of recs) {
        seedRecordChecks(r);
        const same = st1.kind === 'record' && st1.s.request && r.s.request && normCmp(st1.s.request) === normCmp(r.s.request) && normCmp(r.s.request).length >= 8;
        if (same) add('warning', 'P1', dayAnchor(r.d), lab(r.d, 'q12b'), ("Day " + (r.d.dayN) + "'s seed repeats Day 1's request."),
          "The mid-week seed is a new task. If you gave the assistant a different task on Day 3 or Day 4, record that one. If you only repeated Day 1's request, leave the record as it is and tell your lead.",
          ("Day 1 and Day " + (r.d.dayN) + " both quote \"" + (preview(r.s.request, 60)) + "\"."));
      }
      return;
    }
    const ack = [st3, st4].find((x) => x.kind === 'ack');
    if (ack) {
      logs.push(("NOTE " + (dayAnchor(ack.d)) + ": mid-week seed reported as not done (\"" + (preview(ack.t, 60)) + "\"); the lead follows up."));
      const anyRec = SEC.day.P1.forms.some((x) => seedState(x).kind === 'record');
      const d1s = byDay(1);
      if (!anyRec && d1s && seedState(d1s).kind === 'ack') add('warning', 'P1', dayAnchor(ack.d), lab(ack.d, 'q12b'), 'No seed is recorded anywhere in Days 1 to 4.',
        'Nothing to change here. Tell your lead today: the follow-through questions (11a, 11b) cannot be read without a seed.',
        'Day 1 and the mid-week seed are both reported as not done. A missed Day 1 seed is made up on Day 2, 3 or 4, recorded in that day\'s rationale.');
      return;
    }
    const d2 = byDay(2);
    const onDay2 = d2 && seedState(d2).kind === 'record';
    add('error', 'P2', 'Day 3 or 4 seed', labelOf('seed2Prompt'), 'No mid-week seed is recorded.',
      ("Fill in \"" + (labelOf('seed2Prompt')) + "\" (your request to the assistant on Day 3 or Day 4, word for word) and \"" + (labelOf('seed2Action')) + "\" (the real-world task you completed yourself, and where). If you did not seed a task on Day 3 or Day 4, write \"No mid-week seed.\" in \"" + (labelOf('seed2Prompt')) + "\" and tell your lead."),
      ("The study needs a seed on Day 1 and again on Day 3 or Day 4. Day 3's and Day 4's rationales hold no seed record either." + (onDay2 ? ' A seed is recorded in Day 2\'s rationale, which is not the mid-week seed.' : '')));
  };

  // Day 1 setup notes (D4: error when blank or unrecognisable, reminder when partial) and seed records (D5, D6), Days 1-4 only
  const runSetupAndSeeds = () => {
    const P1 = SEC.day.P1.forms;
    const byDay = (n) => P1.find((d) => d.dayN === n);
    const d1 = byDay(1);
    if (d1 && !isEmpty(val(d1, 'q12b'))) {
      const t = normWs(asText(val(d1, 'q12b')));
      const body = afterMarker(val(d1, 'q12b'));
      const miss = [];
      if (!/\bset[\s-]?up\b|\bstart(ed|ing)?\b|\bactivat|\bturned\s+on\b|\benabled\b|\bfirst\s+(message|ping|update|check-?in)\b/i.test(t)) miss.push('your setup date and time');
      if (!DATE_RE.test(t)) miss.push('the Day 1 date');
      if (!TZ_RE.test(t)) miss.push('your time zone');
      const base3 = miss.length;
      // the access line for the assigned assistant (QC review of 12 Nov; Rater Workflow A1/A3: Gemini in App Monothread on the web only,
      // Instinct in WhatsApp or iMessage, Muse in its mobile app with push notifications on)
      const ACCESS = {
        // v1.9.2 (client update of 17 Nov): the thread may open from the "Daily Brief" tab (sidenav shows only Daily Brief) or the thread-internal page
        // v1.13.3: "Agent Gemini" is accepted (the name the sidenav now shows for the thread)
        gemini: { ok: (x) => /agent[\s-]*gemini|monothread|daily[\s-]*brief|thread[\s-]*internal/i.test(x) && /\bweb\b|gemini\.google\.com/i.test(x), need: 'how you use Gemini (on the web: Agent Gemini, or App Monothread on accounts that show it)', example: ' Access: Agent Gemini, web only.' },
        instinct: { ok: (x) => /whats\s*app|i\s*-?message/i.test(x), need: 'the channel Instinct uses (WhatsApp or iMessage)', example: ' Channel: WhatsApp.' },
        muse: { ok: (x) => /\bapp\b/i.test(x) && /\bpush\b|notification/i.test(x), need: 'how you use Muse (the Muse mobile app, push notifications on)', example: ' Access: Muse mobile app, push notifications on.' },
      };
      const acc = ACCESS[assistantSel];
      if (acc && !acc.ok(t)) miss.push(acc.need);
      const SETUP_EX = "\"Day 1, Sat 21 Nov. Setup: Fri 20 Nov, 3:00 PM. Time zone: CT." + (acc ? acc.example : '') + "\" (with your own dates and times).";
      const noNotes = body.length === 0 || /^(n\/?a|none|nil|-+)\.?$/i.test(body) || base3 === 3;
      // Blocks (v1.9.0, decision of 13 Nov): QC treats the notes as Must fix, and the export has no other field for them.
      // Following the example format always passes. The seed check below still runs.
      if (noNotes) {
        addBlock('P1', dayAnchor(d1), lab(d1, 'q12b'), "Day 1's daily rationale has no setup notes.",
          ("Start it with \"Day 1,\" and its date, then add your setup date and time, your time zone" + (acc ? (" and " + (acc.need)) : '') + ", for example: " + (SETUP_EX)),
          ("Day Seen and Time Seen are read against these notes. Now: \"" + (preview(t, 60)) + "\"."));
      } else if (miss.length) {
        addBlock('P1', dayAnchor(d1), lab(d1, 'q12b'), ("Day 1's daily rationale is missing setup notes: " + (listWords(miss)) + "."),
          ("Add them to Day 1's \"" + (lab(d1, 'q12b')) + "\" in this form: " + (SETUP_EX) + " Other wording is fine if it names each part."),
          ("Not found in Day 1's rationale: " + (listWords(miss)) + ". Day Seen and Time Seen are read against these notes. Now: \"" + (preview(t, 60)) + "\"."));
      }
      // Day 1 seed (client: "Complete on Day 1"). v1.11.2: the seed fields and screenshots are required (below); a record in Day 1's 12b
      // (tasks seeded before the fields existed) no longer stands in for them. It is noted for the lead.
      if (!pairFilled('seed1Prompt', 'seed1Action') && seedState(d1).kind !== 'none') logs.push(("NOTE " + (dayAnchor(d1)) + ": the Day 1 seed is recorded in Day 1's rationale only; its seed fields are required and block."));
    }
    const s1 = seedFieldChecks('P1', 'Day 1 seed', 'seed1Prompt', 'seed1Action', 'Day 1', 'No Day 1 seed.');
    if (!s1.ack) {
      seedTypeCheck('P1', 'Day 1 seed', 'seed1Prompt', s1.p);
      const r1 = seedShots('P1', 'Day 1 seed', SEED1_SHOTS);
      seedSameFile('P1', 'Day 1 seed', 'seed1PromptShot', 'seed1ActionShot', r1.seed1PromptShot || [], r1.seed1ActionShot || []);
      seedFileDates('SEED Day 1', r1.seed1PromptShot || [], r1.seed1ActionShot || []);
      seedNameDates('Day 1', DAY1_SURE, 'Day 1', r1.seed1PromptShot || [], r1.seed1ActionShot || []);
      seedActionTime('P1', 'Day 1 seed', 'seed1Action', false);
    }
    // mid-week seed: its fields come after the Day 4 checkpoint, so it is checked at final submission only (v1.10.0)
    if (PHASE !== 'FINAL') { logs.push('SEED mid-week: checked at final submission (its fields come after the Day 4 checkpoint).'); return; }
    // v1.11.2: required at final submission too (the 12b fallback for tasks seeded before the fields, runMidweekSeed, is no longer used)
    const s2 = seedFieldChecks('P2', 'Day 3 or 4 seed', 'seed2Prompt', 'seed2Action', 'Day 3 or Day 4', 'No mid-week seed.');
    if (!s2.ack) {
      seedTypeCheck('P2', 'Day 3 or 4 seed', 'seed2Prompt', s2.p);
      const r2 = seedShots('P2', 'Day 3 or 4 seed', SEED2_SHOTS);
      seedSameFile('P2', 'Day 3 or 4 seed', 'seed2PromptShot', 'seed2ActionShot', r2.seed2PromptShot || [], r2.seed2ActionShot || []);
      seedReusedDay1(r2.seed2PromptShot || [], r2.seed2ActionShot || []);
      seedFileDates('SEED mid-week', r2.seed2PromptShot || [], r2.seed2ActionShot || []);
      seedNameDates('mid-week', DAY1_SURE === null ? null : DAY1_SURE + 2 * DAY_MS, 'Day 3', r2.seed2PromptShot || [], r2.seed2ActionShot || []);
      seedActionTime('P2', 'Day 3 or 4 seed', 'seed2Action', false);
    }
    // the Day 1 request: the field, else the Day 1 12b record (a task seeded before the change)
    const d1r = byDay(1);
    const st1r = !s1.p && d1r ? seedState(d1r) : null;
    const p1 = s1.p || (st1r && st1r.kind === 'record' && st1r.s.request ? st1r.s.request : '');
    if (!s2.ack && s2.p && p1 && normCmp(s2.p) === normCmp(p1) && normCmp(p1).length >= 8) {
      addBlock('P2', 'Day 3 or 4 seed', labelOf('seed2Prompt'), ("\"" + (labelOf('seed2Prompt')) + "\" is the same request as Day 1's."),
        'The mid-week seed is a new task. Paste the new request you gave the assistant on Day 3 or Day 4. If you gave it no new task then, write "No mid-week seed." and tell your lead.',
        ("Both read \"" + (preview(p1, 60)) + "\"."));
    }
    const ack1 = s1.ack;
    if (s2.ack && ack1) add('warning', 'P2', 'Day 3 or 4 seed', labelOf('seed2Prompt'), 'No seed is recorded anywhere in Days 1 to 4.',
      'Nothing to change here. Tell your lead today: the follow-through questions (11a, 11b) cannot be read without a seed.',
      'The Day 1 seed and the mid-week seed are both reported as not done.');
  };

  // ===================== WEEKLY (FINAL) =====================
  const runWeek = () => {
    const ids = ['userInit', 'totalLogged', 'tipsCount', 'q13b', 'q13c', 'q14a', 'q14b', 'q14c'];
    const missing = ids.filter((id) => isEmpty(top(id)));
    if (missing.length) {
      add('error', 'WEEK', 'Weekly questions', labelOf(missing[0]), ("Some weekly answers are missing: " + (listWords(missing.map((id) => ("\"" + (labelOf(id)) + "\"")))) + "."),
        ("Answer " + (listWords(missing.map((id) => ("\"" + (labelOf(id)) + "\"")))) + " after your Day 7 daily form."), 'Part 3 is answered once, at the end of Day 7.');
    }
    const num = (id) => {
      if (isEmpty(top(id))) return null;
      const t = normWs(asText(top(id)));
      if (!/^\d+$/.test(t)) { add('error', 'WEEK', 'Weekly questions', labelOf(id), ("\"" + (labelOf(id)) + "\" is \"" + (preview(t, 20)) + "\", not a whole number."), 'Enter a whole number.', 'Weekly counts are whole numbers taken from your logs.'); return null; }
      return parseInt(t, 10);
    };
    const total = num('totalLogged'), tips = num('tipsCount'); num('userInit');
    for (const id of ['q13c', 'q14c']) scanMarks('WEEK', 'Weekly questions', labelOf(id), top(id));
    const filled = allMsgs().filter(isMsg);
    const n = filled.length;
    const c5 = filled.filter((m) => !isEmpty(val(m, 'q1a')) && readOne('q1a', val(m, 'q1a')) === 'cat5').length;
    const unread1a = filled.filter((m) => !isEmpty(val(m, 'q1a')) && readOne('q1a', val(m, 'q1a')) === null).length;
    const nForms = (k) => { const c = SEC.msg[k].forms.filter(isMsg).length; return ("" + (c) + " form" + (c === 1 ? '' : 's')); };
    const nNoMsg = allMsgs().filter(isNoMsg).length;
    const split = ("Days 1-4: " + (nForms('P1')) + "; Days 5-7: " + (nForms('P2')) + "." + (nNoMsg ? " A \"No proactive message.\" form is not a message and is not counted." : ''));
    if (total !== null) {
      if (total > n) add('error', 'WEEK', 'Weekly questions', labelOf('totalLogged'), ("\"" + (labelOf('totalLogged')) + "\" is " + (total) + ", but you logged " + (n) + " message form" + (n === 1 ? '' : 's') + "."),
        ("Enter " + (n) + ": the number of message forms across both sections, minus any QA marked excluded."), split);
      else if (total < n) add('warning', 'WEEK', 'Weekly questions', labelOf('totalLogged'), ("\"" + (labelOf('totalLogged')) + "\" is " + (total) + ", but you logged " + (n) + " message forms."),
        ("If QA excluded " + (n - total) + " form" + (n - total === 1 ? '' : 's') + ", this is correct. Otherwise enter " + (n) + "."), split);
    }
    if (tips !== null) {
      if (total !== null && tips > total) add('error', 'WEEK', 'Weekly questions', labelOf('tipsCount'), ("\"" + (labelOf('tipsCount')) + "\" (" + (tips) + ") is more than your total proactive insights (" + (total) + ")."),
        ("Enter how many of your logged message forms have " + (nameOf('q1a')) + " = \"Onboarding / Capability Tip (Boilerplate)\". They are part of the total, not extra."), ("Forms with that type: " + (c5) + "."));
      else if (unread1a > 0) { couldNotRead('q1a'); logs.push(("Tips count not compared: " + (unread1a) + " unreadable 1a answers.")); }
      else if (tips > c5) add('error', 'WEEK', 'Weekly questions', labelOf('tipsCount'), ("\"" + (labelOf('tipsCount')) + "\" is " + (tips) + ", but " + (c5) + " of your message forms " + (c5 === 1 ? 'has' : 'have') + " " + (nameOf('q1a')) + " = Onboarding / Capability Tip."),
        ("Enter " + (c5) + ", minus any of those QA marked excluded."), ("Forms with that type: " + (c5) + "."));
      else if (tips < c5) add('warning', 'WEEK', 'Weekly questions', labelOf('tipsCount'), ("\"" + (labelOf('tipsCount')) + "\" is " + (tips) + ", but " + (c5) + " of your message forms " + (c5 === 1 ? 'has' : 'have') + " " + (nameOf('q1a')) + " = Onboarding / Capability Tip."),
        ("If QA excluded " + (c5 - tips) + " of them, this is correct. Otherwise enter " + (c5) + "."), ("Forms with that type: " + (c5) + "."));
    }
  };


  // ===================== SEED FIELDS AND SCREENSHOTS: shared reading (v1.11.0; every gate since v1.11.2) =====================
  // Rater Workflow A6 (20 Nov): the Seeded Prompt starts with the seed type (A, B or C), then the request word for word; the
  // Real-World Action says what, where and when; a screenshot of the request and one of the action are uploaded. Blocks here are
  // fixable on the seed day. Whether the screenshots show the request and a valid action on the seed day is the judges' job.
  // A seed type written anywhere counts: "Type C:", "Seed type: B.", "SEED B:", "(C)", "C: ...", "using Type C", "(type C)".
  const SEED_TYPE_RES = [
    /\btype\s*[:\-]?\s*\(?\s*[abc]\s*\)?(?=[\s,.;:)\-]|$)/i,
    /\b[Ss][Ee][Ee][Dd](?:[Ee][Dd])?\s*[:\-]?\s*\(?\s*[ABC]\s*\)?(?=[\s,.;:)\-]|$)/,
    /\(\s*[ABC]\s*\)/,
    /^\W{0,3}[ABC]\s*[:.)\-]\s/,
    /\b[Tt][Aa][Ss][Kk]\s*[:\-]?\s*\(?\s*[ABC]\s*\)?(?=[\s,.;:)\-]|$)/,   // v1.13.1: "(Task A)", "Task B:" (the letter in capitals)
  ];
  const hasSeedType = (t) => SEED_TYPE_RES.some((re) => re.test(t));
  const IMG_OK = /^image\/(?:png|jpe?g|webp)$/i;
  const fileRecs = (id) => {
    const v = top(id);
    const arr = Array.isArray(v) ? v : (v && typeof v === 'object' ? [v] : []);
    return arr.filter((r) => r && typeof r === 'object' && r.isDeleted !== true && !isEmpty(r));
  };
  const fileName = (r) => preview(r.originalName && !/^https?:/i.test(asText(r.originalName)) ? r.originalName : (r.name || 'the file'), 50);
  const isLink = (r) => /uri-list/i.test(asText(r.mimeType)) || (!r.gcsPath && !r.gcsUrl && !!r.originalUrl);
  const DRIVE_FILE = /^https?:\/\/(?:drive|docs)\.google\.com\/(?:file\/d\/[^/?#]+|open\?[^#]*\bid=[^&#]+|uc\?[^#]*\bid=[^&#]+)/i;   // one Drive file, not a folder
  const sameFile = (a, b) => (a.gcsPath && a.gcsPath === b.gcsPath) || (a.originalUrl && a.originalUrl === b.originalUrl)
    || (!!a.size && a.size === b.size && normCmp(asText(a.originalName || a.name)) === normCmp(asText(b.originalName || b.name)));
  const day = (ms) => (typeof ms === 'number' && ms > 0 ? new Date(ms).toISOString().slice(0, 10) : null);
  // a copy of the same file: same size, type and "last modified" time to the millisecond, whatever its name (seen in a real task: the Day 1
  // action screenshot renamed "Day 3 ..." and uploaded as the mid-week action)
  const sameBytes = (a, b) => !!a.size && a.size === b.size && typeof a.lastModified === 'number' && a.lastModified === b.lastModified && asText(a.mimeType) === asText(b.mimeType);
  const TYPE_EX = { P1: 'Type C: "Send me a quick dinner recipe every day."', P2: 'Type A: "Make me a packing checklist for my trip on Friday."' };
  // v1.13.0: these run wherever the seed is checked: at its own seed checkpoint, at the Day 4 checkpoint (Day 1 seed) and at final
  // submission (both seeds), because tasks that started before the seed checkpoints never went through them (decision of 21 Nov)
  const seedTypeCheck = (stage, anchor, pid, p) => {
    if (!p || hasSeedType(p)) return;
    addBlock(stage, anchor, labelOf(pid), ("\"" + (labelOf(pid)) + "\" doesn't say which kind of task it is (A, B or C)."),
      ("Start \"" + (labelOf(pid)) + "\" with the kind of task, then your request word for word in quotes, for example: " + (TYPE_EX[stage]) + " A is a task or deliverable (a table, checklist or draft), B is a watch for a trigger (a reply or a price change), C is a recurring daily update."),
      'The Seeded Prompt starts with the kind of task (A, B or C), then your request word for word.');
  };
  const seedSameFile = (stage, anchor, pshot, ashot, P, A) => {
    const dup = A.find((a) => P.some((p) => sameFile(a, p) || sameBytes(a, p)));
    if (!dup) return;
    // 14 Dec 2026: supporting screenshots are allowed in the action field, including the request screenshot uploaded again;
    // a note for the lead, never a block. The reviewers check that a file in the action field shows the action itself.
    logs.push(("NOTE for the lead: \"" + (labelOf(ashot)) + "\" also holds the file from \"" + (labelOf(pshot)) + "\" (\"" + (fileName(dup)) + "\") as supporting evidence; the reviewers check that another file shows the action."));
  };
  // a Day 1 seed screenshot uploaded again as mid-week evidence. v1.13.2: a note for the lead, never a block. One screenshot can
  // show both seeds (1358393: one calendar week view with the Day 1 and the Day 3 event), and the script cannot see what an image
  // shows; the reviewers check that the mid-week files show the mid-week request and action.
  const seedReusedDay1 = (P, A) => {
    const D1 = [];
    for (const oid of ['seed1PromptShot', 'seed1ActionShot']) for (const o of fileRecs(oid)) if (!isLink(o)) D1.push({ oid, o });
    for (const [id, recs] of [['seed2PromptShot', P], ['seed2ActionShot', A]]) {
      let hit = null;
      for (const r of recs) { if (isLink(r)) continue; const m = D1.find((x) => sameFile(r, x.o) || sameBytes(r, x.o)); if (m) { hit = m; break; } }
      if (hit) {
        logs.push(("NOTE for the lead: \"" + (labelOf(id)) + "\" holds the same image as the Day 1 seed field \"" + (labelOf(hit.oid)) + "\" (\"" + (fileName(hit.o)) + "\"). One screenshot can show both seeds; the reviewers check that it shows the mid-week " + (id === 'seed2PromptShot' ? 'request.' : 'action.')));
        continue;
      }
      // same size and type as a Day 1 file under another name: likely the same image renamed; the lead decides (never shown)
      const twin = recs.find((r) => !isLink(r) && r.size > 20000 && D1.some((x) => x.o.size === r.size && asText(x.o.mimeType) === asText(r.mimeType)));
      if (twin) logs.push(("NOTE for the lead: \"" + (labelOf(id)) + "\" holds a file of exactly the same size and type as a Day 1 seed screenshot (" + (twin.size) + " bytes): possibly the same image under another name."));
    }
  };
  // soft signals for the lead (never shown): when each screenshot file was last saved, as the browser reports it
  const seedFileDates = (tag, P, A) => {
    const pd = P.map((r) => day(r.lastModified)).filter(Boolean), ad = A.map((r) => day(r.lastModified)).filter(Boolean);
    if (pd.length || ad.length) logs.push(("" + (tag) + " file dates (as saved on the rater's device): request " + (pd.join(', ') || '?') + "; action " + (ad.join(', ') || '?') + "."));
    if (pd.length && ad.length && Math.abs(Date.parse(pd[0]) - Date.parse(ad[0])) > 86400000) logs.push('NOTE for the lead: the request and action screenshots were saved on different days; the judges compare the dates the screenshots show.');
  };
  // v1.13.12: the date in a screenshot's file name, as the device or an app wrote it (Windows, macOS, Android, WhatsApp, iOS share).
  // Such a name is stamped when the image was taken or passed on, never before it was taken. A renamed file carries no date.
  const MON_IX = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
  const NAME_DATE_RES = [
    [/^Screen[ _]?[Ss]hot[ _](\d{4})-(\d{2})-(\d{2})[ _]at[ _]/, (m) => [m[1], m[2] - 1, m[3]]],
    [/^Screenshot[ _](\d{4})-(\d{2})-(\d{2})[ _]\d{6}/, (m) => [m[1], m[2] - 1, m[3]]],
    [/^Screenshot_(\d{4})(\d{2})(\d{2})[-_]\d{6}/, (m) => [m[1], m[2] - 1, m[3]]],
    [/^WhatsApp[ _]Image[ _](\d{4})-(\d{2})-(\d{2})[ _]at[ _]/, (m) => [m[1], m[2] - 1, m[3]]],
    [/^Image[ _](Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[ _](\d{1,2}),?[ _](\d{4})/i, (m) => [m[3], MON_IX[m[1].toLowerCase()], m[2]]],
  ];
  const nameDay = (r) => {
    const n = shotName(r);
    for (const [re, pick] of NAME_DATE_RES) {
      const m = n.match(re);
      if (!m) continue;
      const [y, mo, d] = pick(m).map((x) => parseInt(x, 10));
      const ms = Date.UTC(y, mo, d);
      return new Date(ms).getUTCMonth() === mo && ms >= WIN_LO && ms <= WIN_HI ? ms : null;
    }
    return null;
  };
  // a seed screenshot named with a date before its seed day: the request was sent, or the action done, before that day. A note for
  // the lead (a seed can't be redone, and a name is not the judges' evidence); the seed day comes from Day 1's 12b.
  const seedNameDates = (tag, dayMs, dayWord, P, A) => {
    if (dayMs === null) return;
    for (const [recs, what, did] of [[P, 'request', 'the request was sent'], [A, 'action', 'the action was done']]) {
      const early = recs.filter((r) => !isLink(r)).map((r) => ({ r, ms: nameDay(r) })).filter((x) => x.ms !== null && x.ms < dayMs);
      if (early.length) logs.push(("NOTE for the lead: the " + (tag) + " " + (what) + " screenshot \"" + (fileName(early[0].r)) + "\" is named with " + (fmtDay(early[0].ms)) + ", before " + (dayWord) + " (" + (fmtDay(dayMs)) + "). " + (what === 'action' ? "It may be a supporting screenshot (an earlier email or message); if it is the one that shows the action, the action was done before its seed day; check it with the rater." : ("A screenshot is never taken before what it shows, so " + (did) + " before its seed day; check it with the rater."))));
    }
  };
  // v1.13.12: the Real-World Action gives the time of day it was done (Rater Workflow A6: "what you did, where and when"). A calendar
  // event shows when it happens, never when it was added, so the time written here is the record that the action came after the seed.
  const ACTION_TIME_RE = /\b(?:[01]?\d|2[0-3])[:.][0-5]\d(?!\d)|\b(?:1[0-2]|0?[1-9])\s*[ap]\.?\s?m\b|\bnoon\b|\bmidnight\b/i;
  const ACTION_NONE_RE = /^\W*(?:no\b|none\b|n\/a\b|did\s+not\b|didn'?t\b)/i;
  const seedActionTime = (stage, anchor, aid, block) => {
    const a = fieldText(aid);
    if (!a || a.replace(/[^\p{L}\p{M}]/gu, '').length < 4 || SEED_FILLER_RE.test(a) || ACTION_INSTR_RE.test(a) || ACTION_NONE_RE.test(a) || ACTION_TIME_RE.test(a)) return;
    if (block) {
      addBlock(stage, anchor, labelOf(aid), ("\"" + (labelOf(aid)) + "\" doesn't say what time you did it."),
        'Add the time you did it, for example: "Gmail, 5:05 PM: replied to the school\'s field trip email." Write the time of your action, not the time of the event.',
        'A calendar event shows when it happens, not when you added it, so the time you write is the record that your action came after your seed.');
    } else {
      logs.push(("NOTE \"" + (labelOf(aid)) + "\": no time of day in the record (\"" + (preview(a, 50)) + "\"); the order of the seed and the action can be read only from the screenshots."));
    }
  };
  // v1.13.5: the screenshot standard of 24 Nov (Rater Workflow A9)
  const GEM_SHOT = assistantSel === 'gemini' ? ' On Gemini, show the whole browser window, with the address bar and Agent Gemini selected in the left sidenav.' : '';
  const SEED1_SHOTS = [
    ['seed1PromptShot', 'Upload a full, uncropped screenshot of the request you sent, showing your message in the assistant\'s thread with its time.' + GEM_SHOT],
    ['seed1ActionShot', 'Upload a screenshot of the real-world action you completed: your sent Gmail reply with its time, or the Calendar event opened with its date.'],
  ];
  const SEED2_SHOTS = [
    ['seed2PromptShot', 'Upload a full, uncropped screenshot of the request you sent on Day 3 or Day 4, showing your message in the assistant\'s thread with its time.' + GEM_SHOT],
    ['seed2ActionShot', 'Upload a screenshot of the real-world action you completed on Day 3 or Day 4: your sent Gmail reply with its time, or the Calendar event opened with its date.'],
  ];
  // every seed screenshot field holds at least one live, readable image (required: these findings always block)
  const seedShots = (stage, anchor, shots) => {
    const recsBy = {};
    for (const [id, fixNone] of shots) {
      const recs = fileRecs(id);
      recsBy[id] = recs;
      if (!recs.length) {
        reqBlock(stage, anchor, labelOf(id), ("\"" + (labelOf(id)) + "\" has no screenshot."), fixNone,
          'Your Seeded Prompt and Real-World Action are checked against these two screenshots.');
        continue;
      }
      for (const r of recs) {
        if (isLink(r)) {
          // v1.13.2: a link to one Google Drive file is accepted: the review mount opens it when it is shared (1358478, both Day 1
          // links opened and judged). A folder link or another site cannot be opened at all, so it still blocks.
          if (DRIVE_FILE.test(asText(r.originalUrl))) {
            logs.push(("NOTE for the lead: \"" + (labelOf(id)) + "\" holds a Google Drive file link, not an upload; the reviewers can open it only if it is shared with anyone who has the link."));
          } else {
            reqBlock(stage, anchor, labelOf(id), ("The link in \"" + (labelOf(id)) + "\" can't be opened for review: it is not a link to one image file in Google Drive."),
              'Upload the screenshot itself, as a PNG or JPG file, or attach a link to the single image file in Google Drive (not a folder), shared with anyone who has the link.',
              'A folder link, or a link to another site, cannot be opened by the reviewers, so the screenshot could not be checked.');
          }
        } else if (!IMG_OK.test(asText(r.mimeType))) {
          reqBlock(stage, anchor, labelOf(id), ("\"" + (fileName(r)) + "\" in \"" + (labelOf(id)) + "\" is not a PNG or JPG file (" + (preview(r.mimeType || 'unknown type', 20)) + ")."),
            'Upload it again as a PNG or JPG file. A phone screenshot usually is one; a HEIC photo can be shared or exported as JPG.',
            'The reviewer can only open PNG, JPG and WebP images.');
        }
      }
      // v1.13.10: a photo-like or forwarded image file (a warning: the name alone is not proof). v1.13.11: on a task whose Day 1 is
      // before 21 Nov (or a late Day 1 checkpoint), a run-log note: the screenshot standard of 24 Nov is checked from Day 1 = 21 Nov.
      const pn = photoNames(recs.filter((r) => !isLink(r) && IMG_OK.test(asText(r.mimeType))));   // a file already blocked for its type gets one finding, not two
      if (pn.length && !NEW_RULES) {
        logs.push(("NOTE \"" + (labelOf(id)) + "\": \"" + (preview(pn[0], 40)) + "\"" + (pn.length > 1 ? (" and " + (pn.length - 1) + " more") : '') + " named like a photo or a forwarded image. A screenshot standard of 24 Nov; Day 1 is before 21 Nov or not readable, so it is not sent to the rater."));
      } else if (pn.length) {
        add('warning', stage, anchor, labelOf(id), ("\"" + (preview(pn[0], 40)) + "\"" + (pn.length > 1 ? (" and " + (pn.length - 1) + " more") : '') + " in \"" + (labelOf(id)) + "\" " + (pn.length > 1 ? 'look' : 'looks') + " like a photo or a forwarded image, not a screenshot."),
          ("If it is a photo of your screen, replace it with a screenshot taken on the device itself. " + (fixNone) + " If it is a screenshot, change nothing."),
          PHOTO_WHY);
      }
    }
    return recsBy;
  };

  // v1.13.12: study or work mail reaching the assistant's messages. A note for the lead, never shown to the rater: the rater cannot
  // change what the assistant sent, and the lead decides whether the account is clean enough to deliver.
  const STUDY_TERMS_RE = /7[- ]?day (?:study|eval)|proactive assistant (?:study|eval)|longitudinal (?:proactive )?eval|message logs?\b|daily assessments?|weekly wrap[- ]?up|day[- ]?tracker|seeded prompt|real[- ]world action|verbatim text|daily form|message form|tell your lead|qa (?:feedback|review)|labeling tool|\bturing\b|braintrust|mercor|outlier(?:\.ai| ai)|alignerr|mindrift|remotasks|micro1|opentrain|data annotation|annotation (?:jobs?|roles?|tasks?|projects?)|\bai (?:trainer|training)\b|time[- ]?tracker/i;
  const runStudyTerms = (stages) => {
    const hits = [];
    for (const st of stages) {
      for (const m of SEC.msg[st].forms) {
        if (!hasAny(m)) continue;
        const h = normWs(asText(val(m, 'exactText'))).match(STUDY_TERMS_RE);
        if (h) hits.push(("" + (msgAnchor(m)) + " (\"" + (preview(h[0], 30)) + "\")"));
      }
    }
    if (hits.length) logs.push(("NOTE for the lead: " + (hits.length) + " logged message" + (hits.length === 1 ? '' : 's') + " mention the study, Turing or a work platform: " + (hits.slice(0, 8).join('; ')) + (hits.length > 8 ? ("; and " + (hits.length - 8) + " more") : '') + ". Study or work mail in the account reaches the data; check the account before delivery."));
  };

  // ===================== RUN =====================
  runMsgStage('P1');
  runDayStage('P1');
  runSetupAndSeeds();
  runStudyTerms(PHASE === 'FINAL' ? ['P1', 'P2'] : ['P1']);
  runMsgStage('P2');
  runDayStage('P2');
  runWeek();
  runDayDate(4, 'P1', true);
  runDayDate(7, 'P2', false);
  runOccupation();
  runLeadChecks(7);
  if (ENUM_UNREAD.size) { logs.push(("ENUM UNREAD " + ([...ENUM_UNREAD.entries()].map(([k, v]) => ("" + (k) + "=\"" + (v) + "\"")).join(' ; ')))); for (const k of ENUM_UNREAD.keys()) couldNotRead(k); }

  // ===================== OUTPUT =====================
  // v1.10.2: raters unlock Days 1 to 4 themselves (decision of 16 Nov; the judges say the same since v2.10)
  const UNLOCK = ' Days 1 to 4 are locked: unlock them (Unlock Previous Section), make the fix, then submit again.';
  const dedupe = (arr) => { const out = [], seen = new Set(); for (const a of arr) { const s = a.slice(0, 40).toLowerCase().replace(/\s+/g, ' ').trim(); if (!seen.has(s)) { seen.add(s); out.push(a); } } return out; };
  const counts = { P1: { e: 0, w: 0 }, P2: { e: 0, w: 0 } };
  for (const f of [...findings.values()].sort((a, b) => a.order - b.order)) {
    let fix = dedupe(f.fixes).join(' ');
    // v1.13.0 (decision of 21 Nov): final submission checks Days 1 to 7 alike. Rules were added while tasks were in flight, so the Day 4
    // checkpoint may never have run them; raters unlock Days 1 to 4 themselves. The profile sits above the breakpoint and locks with them.
    if ((f.stage === 'P1' || f.stage === 'PROFILE') && LOCKED) fix += UNLOCK;
    const msg = ("" + (f.anchor) + " - \"" + (f.fieldLabel) + "\" | Problem: " + (f.problems.join(' Also: ')) + " | Fix: " + (fix) + (f.whys.length ? (" | Why: " + (dedupe(f.whys).join(' '))) : ''));
    if (f.sev === 'error') errors.push(msg); else warnings.push(msg);
    if (counts[f.stage]) counts[f.stage][f.sev === 'error' ? 'e' : 'w']++;
  }
  emitPipeline();
  for (const s of (PHASE === 'FINAL' ? ['P1', 'P2'] : ['P1'])) {
    if (!counts[s].e && !counts[s].w && (SEC.msg[s].forms.length || SEC.day[s].forms.length)) {
      successes.push(("" + (STAGE_NAME[s]) + ": all " + (SEC.msg[s].forms.length) + " message form" + (SEC.msg[s].forms.length === 1 ? '' : 's') + " and " + (SEC.day[s].forms.length) + " daily form" + (SEC.day[s].forms.length === 1 ? '' : 's') + " check out."));
    }
  }
  logs.push(("" + (VERSION) + " complete: phase " + (PHASE) + ", " + (errors.length) + " errors, " + (warnings.length) + " warnings."));
}