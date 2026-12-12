# Preparing the next lesson

These instructions guide future work in this repository. They do not create a scheduled task or generate lessons automatically. Follow the root `AGENTS.md` and use [the lesson template](LESSON_TEMPLATE.md).

## Start with actual progress

Read the user's latest update and the previous instructor guide. Distinguish material that was prepared, completed together, and left as homework. File existence is not evidence that the children completed a task.

Describe the audience as **children aged 8–12** (Turkish: **8–12 yaş aralığındaki çocuklar**), without exact personal ages. The current learners previously found variables difficult. Use prediction, arranging supplied blocks, testing, and explanation. Choose the next concept based on what they can explain, not just whether their code happened to run.

## Standard weekly assignment: five plus one

Every newly generated weekly lesson at the current stage has **six numbered tasks**:

| Tasks | Purpose | Starter material |
|---|---|---|
| 01–05 | Five core classwork tasks, increasing in difficulty | All required blocks are supplied in deliberately incorrect positions. |
| 06 | One homework task combining already learned ideas | A task comment only, unless the user asks for supplied materials. |

Homework must not introduce an unexplained concept. Do not interpret this format as five classwork tasks plus six homework tasks. The existing smaller introductory lessons remain as they are until the user requests their expansion.

## Review homework every four weeks

Preparing week **4, 8, 12, or any later multiple of four** includes a separate ten-task review pack. First finish the week's lesson preparation and checks; then prepare the review pack before delivering the work. Do not wait for a separate request. This is a preparation rule, not a scheduled automation or a claim that the children have completed the lessons.

Each pack reviews the four weeks ending at that checkpoint: **1–4, then 5–8, then 9–12**, and so on. Read those four weeks' materials, identify their main concepts, and distribute them across ten progressively harder tasks. Start with familiar single-skill practice, then combine skills and require more independent reasoning. Do not teach a new concept in a review task; earlier prerequisites may be reused.

At the current stage, tasks **01–09** supply all required blocks in deliberately wrong positions; task **10** supplies only a task comment for independent construction unless the user requests starter materials. Provide ten unfinished sources and ten matching solutions. This pack is additional to the ending week's normal five core tasks and task 06 homework, and does not consume a week number.

Keep the first pack at `odevler/ilk-04-hafta-10-seviye/`. Name later packs `odevler/hafta-AA-BB-10-seviye/`, using zero-padded start and end weeks; for example, weeks 5–8 use `odevler/hafta-05-08-10-seviye/`. Reuse and update the existing directory for a block instead of creating duplicate packs. Each pack has direct `etkinlikler/`, `cozumler/`, and `paketler/` folders, separate child and solution ZIPs, and the four complete bilingual documents described below. Link it from the ending week's English and Turkish READMEs and from the root lesson index. Do not create empty directories for future blocks.

## Files and folders

```text
haftalar/hafta-NN-short-topic/
  README.md
  README.tr.md
  INSTRUCTOR.md
  INSTRUCTOR.tr.md
  etkinlikler/
    01-task-cocuklar.js
    ...
    06-homework-cocuklar.js
  cozumler/
    01-task-cozum.js
    ...
    06-homework-cozum.js
  gorseller/                   # when the lesson uses an external circuit
    01-baglanti.png
  paketler/
    hafta-NN-cocuklar.zip
    hafta-NN-cozumler.zip
  verify_logic.cjs             # only when useful
```

Keep sources directly in the student or solution folder. Existing MakeCode `.ts` sources may retain that extension; new files should match the surrounding lesson convention. Children can work in Blocks rather than writing JavaScript.

Repository-level documentation, agent instructions, and templates remain in English. For every new weekly lesson and four-week review pack, create both language versions of both documents:

| Purpose | English | Turkish |
|---|---|---|
| Lesson overview, goals, task list, and file links | `README.md` | `README.tr.md` |
| Detailed teaching flow, prompts, hints, expected results, and test cases | `INSTRUCTOR.md` | `INSTRUCTOR.tr.md` |

All four are required. Translate the complete content and keep the pairs synchronized whenever either language changes. Do not replace a translation with a short summary. Each README links to its other-language version and its same-language instructor guide; each instructor guide links to its counterpart. Task numbering, targets, allowed changes, homework, examples, timing, and validation claims must match in both languages.

This rule applies when creating new weekly lessons and review packs. Maintain the existing bilingual documents when revising their content. Task cards inside `.js` and `.ts` must also contain both Turkish and English, including when revising existing weekly lessons, review packs, or additional exercises. Preserve the existing Turkish directory names shown above.

## Task design and comments

Teach a new concept alone before combining it with known ones. Explain whether a button triggers an event or is checked while held, and whether the device reads an input once or on each turn.

Put the same task card at the top of each child source and its matching solution in one starred `/* ... */` comment. Write the Turkish version first: task number and title, a short story, `HEDEF:`, `KURAL:`, and `DENEME:`. Follow it with the complete English equivalent: `TASK`, `STORY:`, `GOAL:`, `RULE:`, and `TEST:`. Use `DENEME:` consistently, not the older `DENE:` heading. See [the template's bilingual example](LESSON_TEMPLATE.md#bilingual-source-task-card).

Keep the two versions equivalent, not one full task and one summary. Inputs, outcomes, repeat counts, thresholds, timing, permitted changes, hints, and test cases must agree. Update both languages together and translate any instructional inline comments as well. Do not put the answer or solution-specific instructions in the child card; solution code stays in `cozumler/`.

Write `HEDEF:` and `GOAL:` in short, natural sentences in each language. Say what the child does, what the device should do in response and how the child will know the task is complete. Name both quantities in a comparison, such as “half the first light reading”. Group settings such as tone frequency and timing in `KURAL:` and `RULE:`. For a difficult rule, use a short physical example or a concrete test in `DENEME:` and `TEST:`. Read each version aloud and check that a child can follow it without seeing the other language or the solution.

Preserve a blank line after the closing `*/` and before any executable code. Independent homework sources remain comment-only. A workspace comment may need resizing or repositioning in MakeCode. The additional week-2 exercises use this card format too, while retaining their distinct fill-in permissions.

If the task says “move only,” the completed program must use the same blocks, conditions, constants, and repeat counts. Make any permission to change values, duplicate blocks, or search the toolbox explicit.

### Designing the starting blocks

For future weekly tasks 01–05 and review tasks 01–09, build and test the solution first. Give children all the required pieces in a deliberately mixed arrangement that still runs in MakeCode. Keep fixed event headers, hardware setup and safe shutdown blocks in place.

- **Warm-up:** Give the child a real choice about order or placement. For example, showing a saved reading before taking the new one makes the display lag one press behind.
- **Middle tasks:** Mix actions across meaningful boundaries. Children might decide what happens once, what repeats and which response belongs to each condition.
- **Final guided tasks:** Require at least two independent decisions. For example, a misplaced reset can erase the score each round, while a misplaced beep can sound on every reading. Fixing either one should leave another observable problem to solve.

Check the starting arrangement in Blocks. Moving a whole ready-made stack into one obvious gap, swapping identical pieces or shifting a stack around the canvas does not create a meaningful puzzle. Vary the mistakes across tasks and avoid filler blocks. Keep the exact repairs in the instructor guide so the child can reason from the observed behavior.

## Wiring diagrams

For each distinct physical circuit in a lesson or review pack, create a full-colour wiring diagram in `gorseller/`. If the build grows in stages, show the complete wiring at each stage and identify the added or changed leads. Tasks with identical connections can share a verified drawing. Use the Week 9 [light sensor](../haftalar/hafta-09-akilli-kale/gorseller/01-isik-sensoru.png) and [added speaker](../haftalar/hafta-09-akilli-kale/gorseller/02-hoparlor.png) as visual references.

- Draw the actual boards and components in a recognisable orientation. Show both ends of every lead at the correct labelled terminals. Make crossings and junctions unambiguous.
- Distinguish supply, ground and signals with consistent colours and text labels. Show the power source, any separate supply, relevant polarity and shared grounds. Use arrows for input and output signal direction.
- Put a short Turkish-first, English-second key beside the drawing. Explain each lead's purpose, identify pins that should stay free and include one simple observation children can try. Add a reminder to disconnect power before changing leads and check the wiring with an adult.
- Embed each diagram at the corresponding setup step in both languages of the README and instructor guide. Include the image files in both ZIPs so children and adults can use them offline.

## Keep the repository lean

Keep only current lessons, completed solutions, current packages, and useful runnable checks. Do not add archives, backups, old package copies, deferred exercises, screenshots, or persistent control-report folders. Existing additional exercises can live directly in `etkinlikler/` and `cozumler/` with clear labels in the guide.

Keep `graphify-out/` ignored by Git. Useful verifiers should print their result and run with file-relative paths; they must not recreate `kontrol/`.

## Delivery checklist

1. Confirm task descriptions and solutions agree, including timing and input-change behavior. Check that each source has the required Turkish and English headings, complete equivalent content, and the same task card in its student/solution pair. Keep instructional inline comments bilingual too.
2. Run each guided starter and solution against the same concrete test from the card. Confirm the starter visibly misses a target, the solution meets it and the block inventories match. For the hardest puzzles, check that one obvious move cannot fix the whole task. Keep weekly 06 and review 10 comment-only unless the user asks otherwise.
3. Run `node verify_task_comments.cjs` from the repository root for structural source-card checks; separately review translation meaning. Run other checks that meaningfully cover the change. Verify newly changed block structure and comment behavior in MakeCode when applicable.
4. For external circuits, open each rendered diagram and trace every lead against the manufacturer's pinout, the MakeCode pin assignments and the written steps. Check that labels and arrows are legible. Build separate student and solution ZIPs. Rebuild both after card or diagram changes and verify integrity, member counts and exact copies of the relevant sources and diagrams in each ZIP.
5. Check that the four required weekly documents are complete, that English and Turkish content agrees, and that the language-switch and source links work. Use the 8–12 audience range wherever ages are mentioned. Update the root lesson index. Do not invent progress or validation results.
6. If the week number is divisible by four, finish the weekly preparation first, then prepare and check the review pack: exactly ten child/solution pairs, increasing difficulty, coverage of the correct four-week block, tasks 01–09 supplied and task 10 independent, four bilingual documents, separate verified ZIPs, and links from the ending week and root index. Reuse an existing pack for that block.
7. Give the user a concise review summary, including the review pack when due and distinguishing local/browser evidence from physical-device testing.
8. Wait for explicit authorization before committing or pushing.
