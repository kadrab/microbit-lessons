# micro:bit lessons

MakeCode learning materials for children aged 8–12. Weekly lessons and cumulative homework are separate. Repository and agent documentation is in English. Each week and the cumulative homework pack include their README and instructor guide in both English and Turkish. New weekly lessons and review packs must provide the same bilingual documents. Task cards inside MakeCode source files include the same explanation in Turkish and English, with a task title, story, goal, rules, and tests.

## Weekly lessons

| Week | Topic | Material | Turkish guide |
|---|---|---|---|
| [1 — Getting started](haftalar/hafta-01-tanisma/README.md) | LED icons and A/B button events | A reconstructed introductory lesson note; no original standalone source files were found. | [Türkçe](haftalar/hafta-01-tanisma/README.tr.md) |
| [2 — Introduction to conditions](haftalar/hafta-02-kosullara-giris/README.md) | One `if`, then `if/else` | Two introductory tasks, an optional two-button challenge, and three clearly labelled additional exercises. | [Türkçe](haftalar/hafta-02-kosullara-giris/README.tr.md) |
| [3 — IF/ELSE puzzles](haftalar/hafta-03-if-else-bulmacalari/README.md) | Combining and nesting decisions | Five core tasks and task 6 as homework. | [Türkçe](haftalar/hafta-03-if-else-bulmacalari/README.tr.md) |
| [4 — Repetition workshop](haftalar/hafta-04-tekrar-atolyesi/README.md) | Fixed-count `for`, then `for` with `if/else` | Five core tasks and task 6 as homework. | [Türkçe](haftalar/hafta-04-tekrar-atolyesi/README.tr.md) |
| [5 — The robot's memory](haftalar/hafta-05-robotun-hafizasi/README.md) | One numeric variable: store, increase, reset, then combine with familiar `for` and `if/else` | Five core tasks with supplied pieces and task 6 as independent homework. | [Türkçe](haftalar/hafta-05-robotun-hafizasi/README.tr.md) |
| [6 — Chance machine](haftalar/hafta-06-sans-makinesi/README.md) | Random integers, remembering one result, then familiar `if/else` and `for` | Five core tasks with supplied pieces and task 6 as independent homework. | [Türkçe](haftalar/hafta-06-sans-makinesi/README.tr.md) |
| [7 — PIKO's chance sign](haftalar/hafta-07-sans-tabelasi/README.md) | Position a paper pointer with one servo, then direct it using the stored die result | Five block puzzles, one independent homework task, and illustrated wiring and assembly guides. | [Türkçe](haftalar/hafta-07-sans-tabelasi/README.tr.md) |
| [8 — PIKO’s greenhouse fan](haftalar/hafta-08-sera-fani/README.md) | External analog input, a room reference, periodic sampling and two switching thresholds | Five block puzzles, independent fan-controller homework and an illustrated bench card. | [Türkçe](haftalar/hafta-08-sera-fani/README.tr.md) |
| [9 — PIKO’s smart goal counter](haftalar/hafta-09-akilli-kale/README.md) | Trace power, P2 light input and P0 audio output. Remember a blocked goal to count each entry once. | Five block puzzles, independent rematch homework, four illustrations and an interactive bench card. | [Türkçe](haftalar/hafta-09-akilli-kale/README.tr.md) |

The [plan for weeks 10–14](haftalar/hafta-09-akilli-kale/INSTRUCTOR.md#next-weeks) ([Türkçe](haftalar/hafta-09-akilli-kale/INSTRUCTOR.tr.md#sonraki-haftalar)) connects the wireless scoreboard to a project the children choose, prototype, test and present.

New weekly lessons follow the **five core tasks + one homework task** format. The smaller introductory weeks have not been expanded or presented as newly completed six-task lessons.

## Review homework every four weeks

After completing the preparation for weeks **4, 8, 12, and each later multiple of four**, prepare a separate **ten-task review pack**, progressing from easy to hard. Each pack covers the four-week block ending there: weeks 1–4, then 5–8, then 9–12. It is additional to the week's five core tasks and task 06 homework and does not consume a new week number. No separate request for the review pack is needed when preparing a checkpoint week.

The [ten-level review pack](odevler/ilk-04-hafta-10-seviye/README.md) ([Türkçe](odevler/ilk-04-hafta-10-seviye/README.tr.md)) combines skills from the first four weeks. **It is not week 5.** The first nine levels provide the required pieces; level 10 is built independently.

The [weeks 5–8 review pack](odevler/hafta-05-08-10-seviye/README.md) ([Türkçe](odevler/hafta-05-08-10-seviye/README.tr.md)) revisits variables, chance, servo positioning and the sensor-controlled fan in ten levels. Levels 01–09 provide the pieces and level 10 is independent.

Later packs use `odevler/hafta-AA-BB-10-seviye/` with the same bilingual documents and student/solution/package split. Reuse a pack already present for a block instead of creating duplicates.

## Directory layout

All existing weeks and cumulative homework use the following bilingual document layout, which is also required for new weeks. Both languages share the same student sources, solutions, and packages.

```text
README.md              # English overview
README.tr.md           # Turkish overview
INSTRUCTOR.md          # English teaching instructions
INSTRUCTOR.tr.md       # Turkish teaching instructions
etkinlikler/           # unfinished sources for children
cozumler/              # completed solutions for adults
paketler/              # current student and solution ZIPs
verify_logic.cjs       # useful logic checks, where available
```

Open a child's source file, paste its complete contents into MakeCode's JavaScript view, and switch to Blocks. The source files are not files to copy directly to the micro:bit drive. Keep solutions with the adult until the children have attempted the task.

Each source card starts with Turkish task instructions and their complete English translation: task number/title and story, `HEDEF:` / `GOAL:`, `KURAL:` / `RULE:`, and `DENEME:` / `TEST:`. Student and solution files share the same card. Preserve the blank line between the leading `/* ... */` task comment and executable code. The comment can appear as an open workspace card; its size and position may need adjustment. Additional week-2 exercises use their original fill-in format rather than the ready-block rule; see that week's guide.

## Repository rules

- [Agent instructions](AGENTS.md), [workflow](agent/README.md), and [weekly template](agent/LESSON_TEMPLATE.md) define how to prepare future material.
- Each new week and four-week review pack requires `README.md` and `INSTRUCTOR.md` in English, plus `README.tr.md` and `INSTRUCTOR.tr.md` in Turkish, with complete equivalent content and working links between languages.
- Source task cards are bilingual too, including existing tasks and additional exercises. Keep both languages equivalent and rebuild the packages whenever source comments change.
- Student files, solutions, and ZIP packages are kept separate.
- There are no retained archives, backups, legacy delivery copies, or `kontrol/` report folders.
- Useful checks remain as runnable scripts at lesson roots. They print results without creating report directories.
- `graphify-out/` is generated tooling output and is excluded by `.gitignore`.

## Validation and review

Run `node verify_task_comments.cjs` from the repository root to check required bilingual headings, task numbers, comment/code spacing, and matching cards in student/solution pairs. This structural check does not verify translation meaning, MakeCode rendering, or physical-device behavior.

The source programs were preserved while their locations changed. The retained logic checks use mocked MakeCode APIs; they do not establish physical-device behavior. Run a lesson's verifier with `node path/to/verify_logic.cjs` when checking a relevant change.

During the earlier directory reorganization, all four retained verifier scripts passed. The eight ZIP packages were checked for integrity and exact equality with their 56 source files. Relative Markdown links and the student/solution folder split were also checked. The subsequent Turkish documentation update checked document completeness and relative links, and confirmed that all source files, verifier scripts, and ZIP packages remained unchanged. No new browser or physical-device test was performed for these directory and documentation changes.
