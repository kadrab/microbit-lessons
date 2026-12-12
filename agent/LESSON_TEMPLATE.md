# Week NN — Lesson title

This is an English authoring template, not an additional lesson. Replace placeholders when the user requests a new weekly lesson. Deliver four complete files for that week: `README.md` and `INSTRUCTOR.md` in English, and `README.tr.md` and `INSTRUCTOR.tr.md` in Turkish. Keep each language pair equivalent and update both versions together.

Use this outline for the lesson overview. Put detailed teaching prompts, hints, expected results, and test cases into the two instructor guides. Each README links to its counterpart and its same-language instructor guide; each instructor guide links to its counterpart. Do not add links to files that have not been created.

**Prerequisites:** Concepts the children can already explain.

**Audience:** Children aged 8–12. Use an age range in both languages, not exact personal ages.

**Learning goal:** One new concept or a clearly stated consolidation goal.

**Format:** Five core classwork tasks and one homework task, numbered 01–06.

| Task | Role | Story and observable target | Supplied materials and permitted changes |
|---|---|---|---|
| 01 | Classwork | Familiar starting point | Ready blocks; move only |
| 02 | Classwork | Small increase in difficulty | Ready blocks; move only |
| 03 | Classwork | Apply the main idea | Ready blocks; move only |
| 04 | Classwork | Combine with an established idea | Ready blocks; move only |
| 05 | Classwork | Most demanding guided task | Ready blocks; move only |
| 06 | Homework | Independently combine learned ideas | Task comment only, unless otherwise requested |

Use the [starting-block progression](README.md#designing-the-starting-blocks) for the guided tasks. Plan what children must figure out and which trial will expose the initial mistake. The last guided puzzles should require at least two independent decisions.

## Files

Add valid relative links to `etkinlikler/`, `cozumler/`, `paketler/`, the counterpart README, and the instructor guide in the same language. Student and solution ZIPs must be separate. Do not include solutions in the student package.

## Circuit setup

Include this section when children wire external components. Follow the [wiring diagram guide](README.md#wiring-diagrams). For each setup, place the bilingual drawing next to the tasks that use it. Show what connects where, how power and signals travel, and what children should observe when they try it. Check the rendered diagram against the hardware and program, then verify it opens offline from both ZIPs.

## Bilingual source task card

For every `.js` or `.ts` child source and matching solution, use the same leading starred comment. Write Turkish first and the complete English translation second. Keep the task number/title, story, `HEDEF:` / `GOAL:`, `KURAL:` / `RULE:`, and `DENEME:` / `TEST:`. Use `DENEME:`, not `DENE:`. The example below illustrates the format; adapt the actual task, supplied pieces, and tests to the lesson.

```javascript
/*
 * GÖREV 1 — ÜÇ KALP, BİR SELAM
 * HİKÂYE: PİKO arkadaşına üç kalple selam verecek.
 * HEDEF: A’ya bir kez basıp bırak. Ekranda bir kalp üç kez yanıp sönsün.
 * PİKO selamını bitirince ekranda bir onay işareti kalsın.
 * KURAL: Kalp her söndüğünde ekran 400 ms boş kalsın.
 * A düğmesinin başlığını yerinde bırak. Yalnızca hazır blokları taşı.
 * Blok ekleme, silme veya kopyalama. Değerleri değiştirme.
 * DENEME: Onay işareti görünene kadar kaç kalp saydın?
 * A’ya tekrar bastığında selam baştan başlıyor mu?
 *
 * TASK 1 — THREE HEARTS, ONE GREETING
 * STORY: PIKO wants to say hello to a friend with three hearts.
 * GOAL: Press and release A once. A heart should blink three times.
 * When PIKO finishes the greeting, a check mark should stay on the screen.
 * RULE: Each time the heart disappears, leave the screen blank for 400 ms.
 * Keep the A button event in place. Only move the supplied blocks.
 * Do not add, remove or copy blocks or change their values.
 * TEST: How many hearts did you count before the check mark appeared?
 * Does the greeting start again when you press A a second time?
 */

```

Preserve one blank line after the closing `*/` before executable code. For independent homework, provide only the card, with no executable starter. The same rule applies to four-week review packs and revisions of existing tasks, including additional exercises. Keep any instructional inline comments bilingual. Translate every input, result, count, threshold, timing constraint, permission, hint, and test; do not replace either language with a summary or reveal the solution in the child card. Update both languages and both files in a pair together, then rebuild the separate child and solution ZIPs.

## Teaching flow

Give an estimated duration, role changes, a predict → build → test → explain sequence, and progressive hints. Put detailed answers in the instructor guide or solution folder.

## Test cases and completion criteria

State expected results for meaningful input cases. Include boundaries and changes during execution when relevant. Progress depends on the child's explanation, not only on a working image.

## Validation

Record only checks actually performed. Distinguish local mocked logic, MakeCode block conversion, simulator behavior, and physical-device testing. Keep useful runnable checks at the lesson root; do not create a `kontrol/` or archive directory.

Before delivery, check bilingual source-card completeness, required headings, student/solution card equality, and preserved comment/code spacing. Check that all four required Markdown files exist, their links resolve, and both languages describe the same tasks, rules, homework, examples, and validation results. Turkish files must be full translations, not placeholders or summaries.

## Four-week review checkpoint

If week NN is divisible by four, finish the weekly preparation above first. Then prepare a **separate ten-task review pack** before delivering the work; no additional user request is needed. Review weeks NN−3 through NN (1–4 after week 4, 5–8 after week 8, and so on). Earlier prerequisites may be reused, but the pack must cover the main concepts of that four-week block and introduce no unexplained concept.

Progress from easy single-skill practice to harder combinations of learned skills. At the current stage, tasks 01–09 have all required blocks supplied in deliberately wrong positions; task 10 has only a task comment unless the user requests starter materials. Provide ten matching child and solution sources, separate verified ZIPs, and complete `README.md`, `README.tr.md`, `INSTRUCTOR.md`, and `INSTRUCTOR.tr.md` documents.

Use `odevler/ilk-04-hafta-10-seviye/` for weeks 1–4 and `odevler/hafta-AA-BB-10-seviye/` for later four-week blocks, with direct `etkinlikler/`, `cozumler/`, and `paketler/` children. Reuse a pack already present for that block. Link the completed pack from both weekly README versions and the root index; do not add links to future files. Check task count, difficulty progression, concept coverage, bilingual consistency, source/package equality, and relevant logic and Blocks behavior.

This review pack is additional to the week's five core tasks and task 06 homework. It never consumes another week number. Do not generate future weeks or infer that prepared lessons have been completed.
