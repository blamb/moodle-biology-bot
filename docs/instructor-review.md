# Items for the instructor

Running list of things that need the instructor's input, sign-off, or a heads-up.
Add to it whenever work turns up something only the instructor can settle; mark
items done rather than deleting them.

Status: **open** (not yet raised) · **asked** (waiting on a reply) · **done**

Last updated: 2026-12-16

## BIOL 1692

### Needs sign-off

| # | Item | Detail | Status |
|---|------|--------|--------|
| S1 | "Common pitfalls" list for the question generator | The 1592 list was about the nervous system, so I (Claude) wrote a new one for 1692. It was not supplied by the instructor. Full text below; it lives in `content/courses.json`. Should be confirmed, corrected or extended before the full question bank is built, since it shapes every generated question. | open |
| S2 | Unit ↔ textbook chapter pairing | Auto-matched on "Unit N" and listed in `content/1692/unit-mapping.yaml`. All 12 matched and the titles line up, but the instructor should confirm each lecture really pairs with that chapter. | open |
| S3 | Generated question bank | Once built: 12 units × 200 questions (Basic and Advanced; 30 multiple choice, 30 true/false, 30 fill-in-the-blank, 10 free response per level). Each passes an automated accuracy check, but the instructor should spot-check a sample per unit before students see it. Built 2026-12-10 (2,400 questions, all passed the automated check), before S1, I2 and I3 were answered; if any of those change, the affected units need rebuilding. Not yet reviewed by the instructor. | open |
| S4 | Extracted slide text stored in the code repository | The text of the lecture slides and speaker notes, the key terms, the study-guide questions and the practice exam are saved in the repo (as for 1592) so the deployed tool can read them. Confirm the instructor is comfortable with this, and confirm the repository is private. | open |

### Needs input

| # | Item | Detail | Status |
|---|------|--------|--------|
| I1 | Bank size and levels | Assumed the same shape as 1592 (two levels, 100 questions per level per unit). Confirm, or say if 1692 should differ. | open |
| I2 | Are Units 11 and 12 current? | Their slide files have no year in the name (`11 Digestive System.pptx`, `12 Cellular Respiration and Energy Metabolism.pptx`); the other ten say 2027. Confirm these are the versions to use. | open |
| I3 | Has the A&P II textbook changed for 2027? | The chapters in the repo were fetched in May 2026. If the Pressbooks text has been revised since, it needs re-fetching before the bank is built. | open |
| I4 | Unit titles shown to students | Taken from the slide file names, e.g. "Sensory System" (the textbook says "Sensory Systems"), "Lymphatic System and Immunity". Confirm or supply preferred titles. | open |
| I5 | Who pays for the one-time bank build | Roughly $60–120 of API usage (estimate only). Currently would go on Brian's key. | open |

### For notification

| # | Item | Detail | Status |
|---|------|--------|--------|
| N1 | Separate tool in Moodle | 1692 runs as its own deployment with its own database, so it needs its own registration in TRU Moodle and appears as "Human Anatomy Study Companion (BIOL 1692)". Deployed 2026-12-16 at `https://biol-1692-study-companion-production.up.railway.app`; registered and activated in the TRU Moodle sandbox on 2026-12-16 (not yet added to a course or launched); not registered in production Moodle. Student progress and the instructor dashboard are separate from 1592. | open |
| N2 | How the practice final is used | It is extracted as a style reference only (`content/1692/exam_style.json`). It is never shown to students, and at present the server does not feed it to the question generator either (same as 1592). | open |
| N3 | No introductory unit | 1592 had a "Unit 0" intro deck, which the tool skips. 1692 has none, so nothing is skipped. | open |
| N4 | Small errors noticed in the source files | Not fixed, since they are the instructor's files: (a) `BIOL 1692 Practice Final Exam.docx` (the student copy) is titled "…Practice Final Exam Key"; (b) in the key, the fill-in-the-blank answer "endometrium" is not highlighted like the others; (c) free-response answer 1 says "T3 and T3" (presumably T3 and T4); (d) spellings "defibrilator", "areteriole". | open |

### S1 — pitfalls text awaiting sign-off

1. Arteries carry blood AWAY from the heart and veins carry it TOWARD the heart — this is not the same as oxygenated vs deoxygenated. Pulmonary arteries carry deoxygenated blood and pulmonary veins carry oxygenated blood; say which circuit you mean.
2. "Left" and "right" for the heart mean the body's left and right, not the viewer's. Name the chamber or valve explicitly rather than relying on a side cue alone.
3. Afferent vs efferent is relative to a named structure (e.g. afferent arteriole enters the glomerulus, afferent lymphatic vessel enters the node). Always name the structure.
4. Do not conflate antigen with antibody, or humoral (B cell / antibody) with cell-mediated (T cell) immunity. A cue must point to exactly one.
5. Many hormones have more than one target or effect. If a stem asks for "the" hormone or "the" effect, make sure the cue excludes the other candidates.
6. Distinguish filtration, reabsorption and secretion in the nephron, and ventilation, external respiration, internal respiration and cellular respiration — these are different processes, not synonyms.

## BIOL 1592

| # | Item | Detail | Status |
|---|------|--------|--------|
| N5 | Tool name on new registrations | The name the tool offers during a new Moodle registration now includes the course code ("Human Anatomy Study Companion (BIOL 1592)"). The existing registration is unaffected. | open |
