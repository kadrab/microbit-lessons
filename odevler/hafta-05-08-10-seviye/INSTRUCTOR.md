# Instructor guide · Weeks 5–8 review

[Türkçe](INSTRUCTOR.tr.md) · [English task list and pictures](README.md)

This review is for children aged 8–12. First ask each child to explain how B can read a number that A stored. They can start in sequence when they can increment a counter, store a die roll, choose a servo stop and save a greenhouse reading as the reference. If a step is unfamiliar, revisit the corresponding week listed at the end and act out two examples by hand.

## Session flow

- Try two or three puzzles in about 20–30 minutes. The final task can take a session of its own. Introduce the pack after the week’s five classwork tasks and separate sixth homework task.
- Read the task card aloud. One child predicts what will happen after A or B and shows it with paper. The other runs the code, moves a group of blocks and repeats the same example. Swap roles.
- Before giving a hint, ask “Which value changed? Which block changed it?” Have one of two successful examples use an exact boundary or a repeated input. Briefly press and release one button and wait for each run to finish.
- Tasks 01–09 require only rearranging supplied blocks. Keep the startup and button headings in place. Keep the values and pieces provided, without adding, deleting or duplicating. Only task 10 asks children to choose the pieces.

## Prepare the table

**01–04.** The display and two paper tickets are enough. Like a real die, the program can roll the same value twice. Act out example pairs on paper instead of waiting for an exact sequence in the simulator.

**05–06.** Prepare a positional servo, micro:bit, USB data cable, suitable separate servo supply and paper pointer. Disconnect both supplies to check P0 → signal, external positive → servo supply, and common GND. Leave the board’s 3V ring unused with the servo. Mark the actual stops. Move a paper pointer by hand if necessary. [Servo wiring](../../haftalar/hafta-07-sans-tabelasi/gorseller/01-baglanti.png) · [Pointer stops](../../haftalar/hafta-07-sans-tabelasi/gorseller/03-duraklar.png)

**07–10.** Unplug USB, disconnect the supplies, remove the motor’s AA cell and disconnect the servo. For 07–08 wire the external sensor board’s 3V and GND pads to the matching micro:bit rings and the middle thermometer output to P1. For 09–10 add P0 to relay IN and connect relay GND to the sensor board’s second GND. Cell negative goes to OUT−, OUT+ to one motor terminal, and the other motor terminal to cell positive. An adult secures the motor and clears the blades’ path. Transfer the program first. Disconnect power and check the connections before the test. [Motor](../../haftalar/hafta-08-sera-fani/gorseller/01-motor.png) · [Sensor and fan](../../haftalar/hafta-08-sera-fani/gorseller/02-sera-duzenegi.png)

Start with the sensor at room temperature. Gently warm the thermometer area with a finger and release it to see the reading change. The reference and subsequent readings vary between setups. The example reference of 500 is for paper tests. +20 and +10 are raw units. For a reference of 350 the on threshold becomes 370 and the lower threshold 360. To test equality at either threshold, have one child read values and the other trace the command on the drawing. [Decision map](../../haftalar/hafta-08-sera-fani/gorseller/03-karar-haritasi.png)

## Read-aloud prompts, hints and checks

### 01 · Ticket number

**Ask** “The booth gives you the next ticket. When should 4 appear?”

**If stuck** Use one card for the stored number and another for the display. Which changes first?

**Check** Start by showing 3. On each tap of A, increase the number by one and display the new number. Two taps of A should show 4, then 5.

### 02 · Shift log

**Ask** “Two people visited in the last shift. What will the first report for the new shift say?”

**If stuck** Read the old shift at B. At what point can you clear the counter and still show the report?

**Check** Start by showing 0. A silently adds one visitor. B shows the total, then resets the counter for the next shift. Leave the report visible. Try A, A, B, B. The two reports should be 2 and 0.

### 03 · Star ticket

**Ask** “If a friend has the same ticket checked twice, can the second stamp change?”

**If stuck** Write 4 and 5 on two slips. Which stored number should B check after A draws a ticket?

**Check** Start at 0. A draws one number from 1–6, stores it on the ticket and shows it. B shows YES (✓) for a stored number of at least 5 or NO (×) otherwise. B must use the same ticket. Before the first A, B should show ×. Predict B on paper for 4 and 5. Check the same ticket twice.

### 04 · Closing drum

**Ask** “The first roll was 6 and the second was 2. Which closing signal does the drummer give?”

**If stuck** Use a die card for each round. When do you turn the next card? How many times should the closing signal appear?

**Check** Tap A once. In each of two rounds, roll a die, store and show its value, clear the display and wait 500 ms. After both rounds show one heart if the last value is 6, or a small diamond otherwise. For example, 6 then 2 ends with a small diamond; 2 then 6 ends with a heart. Repeated rolls are possible.

### 05 · Switch operator

**Ask** “Only a 6 sends the train to blue. Where does the pointer go for a 5?”

**If stuck** Place two colour cards on the table. One child calls 5 or 6 and the other touches the matching branch.

**Check** Start the positional servo on P0 at 90°. A stores and shows one draw from 1–6. Only 6 wins: point to blue (135°) for 6 and yellow (45°) otherwise. B returns to 90° without another roll. Try 5 and 6 with a paper pointer. Two taps of B should leave the pointer in the centre.

### 06 · Mail train

**Ask** “There are two letters and each gets its own ticket. Which ticket will you report at the end?”

**If stuck** Hand out 3 and 4 in turn. Trace centre, draw, stop and final centre by hand. How many random numbers does B need?

**Check** Start with the P0 pointer centred (90°) and ticket 0. A runs two rounds. In each, centre the pointer, wait 500 ms, then draw, store and show one ticket from 1–6. Use yellow (45°) for 1–3, blue (135°) for 4–6. Wait 500 ms there. After both rounds return to centre. B shows the last ticket number without drawing. B before A should show 0. Trace the two stops for the example 3, 4. After the run, B should show 4.

### 07 · Scout’s two notes

**Ask** “The scout saved the morning number in an envelope. What sign will the difference have if the new number is smaller?”

**If stuck** Use a fixed card for the reference and a replaceable one for the fresh reading. If you do the subtraction before the fresh card arrives, which value will you compare with the reference?

**Check** At startup store one raw reading from the external temperature sensor on P1 as the reference. B shows only that reference. A takes one fresh reading and shows its difference from the reference (fresh reading minus reference). With a paper reference of 500, expect 7 for 507 and −4 for 496. Does B still show 500?

### 08 · Count the warm readings

**Ask** “Which of the three readings earn a point? Does a reading right on the threshold count?”

**If stuck** Draw three spaces. Place one counter for each warm value. When should you clear them, at every reading or when a new A begins?

**Check** Store the external sensor’s P1 reading at startup as the reference. Each A starts a fresh count. Sample P1 once in each of three rounds. Count one for every reading at or above reference + 20. Wait 1000 ms each round. Show the count once after all three. With reference 500, 519, 520, 530 scores 2. On the next A, three readings of 519 score 0.

### 09 · Wind beats

**Ask** “The first round is cool, the next is warm and the last is cool. How many breezes do you feel?”

**If stuck** Use one face-down reading per round. If you turn only the first card, how can you learn about the second round’s change?

**Check** Start with the fan off. Store the first raw P1 reading as reference and latest reading. A runs three rounds. Sample once per round. At or above reference + 20, run the P0 fan for 600 ms and turn it off. At the end of each round wait 400 ms with the fan off. B shows the last reading. With reference 500, 519, 520, 519 should produce one breeze. B → 519. Is the fan off at the end?

### 10 · Greenhouse watch log

**Ask** “Can the same 515 leave the fan off in one round and on in another?”

**If stuck** Draw four columns with a reading, fan state and warm count in each. Does every round with the fan on increase the count?

**Check** Start with fan P0 off. Take one room reference from P1 and start the warm count at 0. A begins a fresh four-round count. Read P1 once per round. At or above reference + 20, turn on the fan and count one warm reading. At or below reference + 10, turn it off. In between, keep its previous state. Wait 1000 ms each round. At the end switch off and show the warm count. B shows that count again. With reference 500, trace 515, 520, 515, 510. Fan off/on/on/off; count 1. The next A starts its count from zero.

## Trace task 10 by hand

Use reference 500 and start with the fan off. Record the fan state during the 1000 ms wait in each of the four rounds.

| Reading | Fan | Warm count | Why? |
|---|---|---:|---|
| 515 | Off | 0 | Between the thresholds. Keep the initial state. |
| 520 | On | 1 | Exactly the upper threshold. Count this reading. |
| 515 | On | 1 | The same 515 now leaves the fan on. |
| 510 | Off | 1 | Exactly the lower threshold. |

After the fourth wait the fan switches off and the display shows 1. B shows 1 again. On the next A, four values between 511 and 519 keep the fan off and score 0. Also try 530 as the final reading. The fan should be on during the wait and off at the end. Finish when the child can explain both outcomes for 515 and why neither reading increments the count.

## Sources and verification

[5 · Memory](../../haftalar/hafta-05-robotun-hafizasi/INSTRUCTOR.md) · [6 · Randomness](../../haftalar/hafta-06-sans-makinesi/INSTRUCTOR.md) · [7 · Servo](../../haftalar/hafta-07-sans-tabelasi/INSTRUCTOR.md) · [8 · Greenhouse fan](../../haftalar/hafta-08-sera-fani/INSTRUCTOR.md)

From this directory, run `node verify_logic.cjs`. The [local check](verify_logic.cjs) exercises display, servo, fan, delay and sensor commands for the ten solutions using scripted inputs. Its 94 scenarios include all 36 ordered pairs for each two-roll task. Each of the nine guided starters retains its parts and fails at least one target. The tenth student source contains only the card. These results cover program commands. The MakeCode editor converted all 20 review sources to Blocks and displayed their task cards open. The physical setup still needs a bench test.
