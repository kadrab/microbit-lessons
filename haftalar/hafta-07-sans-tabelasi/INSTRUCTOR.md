# Week 7 instructor guide — Build the chance sign

[Türkçe](INSTRUCTOR.tr.md) · [Lesson overview and child files](README.md)

In this workshop **children aged 8–12** send a target angle to a positional servo. Listen for an answer to “Where will PIKO go now, and why?” before the pointer starts moving. The lesson builds on the die and memory tasks prepared for week 6. At the start, check whether each child can explain the boundary value and how to recall the last result.

## Set up the bench before class

**One servo per board.** Prepare a micro:bit V2 and USB data cable, a three-wire positional servo, its horn and fixing screw, a separate low-voltage DC supply that meets the servo’s specifications, suitable leads, a cardboard base, a light paper pointer and tape. Crocodile-clip leads or an edge connector adapter provide access to the board’s large rings. If there is one set, children can share a bench and swap predictor and builder roles.

### Figure 1 · Connect the wires with power disconnected

![1. USB powers the board. P0 carries the signal. External positive goes to servo power. The three components share a ground.](gorseller/01-baglanti.png)

**Use Figure 01b to identify the parts, then follow Figure 01 to wire them.** The workbench picture below has an extra `+` printed at the end of the orange P0 line. The orange line goes to the servo’s **S (signal)** terminal. The red external `+` connects only to servo **V+**. Board GND, servo GND and supply negative share a common connection. [Offline reading note](gorseller/01b-okuma-notu.txt)

![01b. Computer, USB cable, micro:bit, external supply and servo on the workbench. The orange line goes to S for signal.](gorseller/01b-masa-gorunumu.png)

1. Look up the motor’s model in its manufacturer’s documentation. Check that it is a positional servo, operates at the selected supply voltage and accepts a 3 V control signal. The supply must support the current the servo may draw at startup or stall. Check the ratings without holding the shaft to measure stall current. With a continuous-rotation servo the same command changes speed and direction. Use the paper activity if the type, pinout or power requirements are unclear. [Servo wiring](https://support.microbit.org/support/solutions/articles/19000101864-using-a-servo-with-the-micro-bit) · [Meaning of a servo command for both types](https://makecode.microbit.org/reference/pins/servo-write-pin)
2. Disconnect both the board’s USB cable and the servo supply. Identify the leads using this model’s pinout. The diagram shows the electrical connections. Connector order and wire colours may vary by model.
3. Connect the board’s **0 (P0)** ring to the servo’s **signal** lead. Connect the external supply **positive only to servo V+**. Join **supply negative + servo GND + the board’s GND ring** at a common point. The board’s **3V** ring stays unused. This three-wire setup needs no relay.
4. Ask two people to trace each wire. One names its starting point and the other names its destination. Visually confirm that external positive does not reach the board and that adjacent rings are not bridged. [Official wiring diagram](https://support.microbit.org/support/solutions/articles/19000101864-using-a-servo-with-the-micro-bit)

The automatic wiring picture in the MakeCode simulator may show servo power coming from the board’s 3V ring. For the physical build follow **Figure 1** above. This setup powers the motor from its own supply and leaves the 3V ring unused.

### Figure 2 · Fit the pointer with the shaft centred

![2. Bench setup drawing for one board and one servo.](gorseller/02-kurulum.png)

1. Secure the servo body to the cardboard base. With power disconnected, fit the servo’s own lightweight horn and leave its path clear. Set the paper pointer aside for now. In a separate MakeCode project, open the [adult solution for task 01](cozumler/01-iki-durak-cozum.js). After checking the wiring, connect the board to the computer and transfer that program. Switch on the servo supply and reset the board. Its first command targets **90°**. Mark the position where the horn comes to rest.
2. Disconnect the motor supply and USB. Tape the short end of the light paper pointer to the horn, keeping the centred shaft in position. Do not force the shaft around. Keep the path of the pointer clear of cardboard, wires and fingers.
3. Power up again and reset. Mark the centre position first. In the adult solution use A for 45° and B for 135°. Place the **yellow** and **blue** labels where the pointer lands. Alternate A and B a few times, then reset to return to centre. Keep the adult solution separate and open the child’s file for class.

### Figure 3 · Place the stops on the bench

![3. Cut-out paper pointer and the yellow 45°, centre 90° and blue 135° stops.](gorseller/03-duraklar.png)

Print the picture or let the children draw the three labels on paper. On a bench with the motor facing the opposite way, the positions of the colours may be mirrored. Place the stops at the positions observed during setup. Both benches use the same rule. Yellow is 45°, centre is 90° and blue is 135°.

**If a compatible motor or power supply is missing today**, run the same blocks in the simulator. Each child can act as the servo for one round, moving a separate paper pointer by following the P0 commands in the blocks. In the die tasks, have the child read the displayed number aloud and predict the stop. Physical hardware can be added to the same program later.

## Transfer a MakeCode project to the board

Extract the child ZIP. The six tasks are in `etkinlikler/` and the four pictures (01, 01b, 02 and 03) and bilingual reading note are in `gorseller/`. Open a new [MakeCode project](https://makecode.microbit.org/) for each file, paste the entire `.js` source into the JavaScript tab and switch to Blocks. Preserve the blank line between the Turkish/English task comment and the code. The figure number on a task card matches the beginning of the picture’s filename in the ZIP.

Try each edit in the simulator first. For a physical test, connect the micro:bit to the computer with a USB **data** cable and click **Download**. The editor can transfer the program directly to a paired board. If your browser saves a `.hex` file, copy that file onto the **MICROBIT** drive and let the transfer finish. The lesson’s `.js` belongs in the editor. Transfer the latest build to the board whenever a simulator fix is ready. [Official transfer steps](https://microbit.org/get-started/user-guide/transfer-code-to-the-microbit/)

## Run the workshop

Try the setup in advance. In class, allow 5 minutes for the opening, about 25 minutes for tasks 01–03, a short break, 25–30 minutes for tasks 04–05 and 5 minutes to close. Task 06 is a separate 15–20 minute homework activity. Introduce the die when children can explain the first three tasks comfortably.

Have one child move blocks while the other predicts with a paper pointer. Swap roles after a round. **In 01–05 children keep the startup stack and button events and only move other supplied blocks.** Adding, deleting, duplicating or changing supplied values is outside the task rules. **Task 06 supplies only the task card.** Children choose familiar blocks from the toolbox. In every test, briefly press and release one button and let the full display and movement sequence finish before the next press.

For the opening, hand one child a card marked **4**. “PIKO puts it in the memory box. We look at the display and say four. What is still in the box?” Ask the other child, “Three goes to yellow. Under the ‘less than four’ rule, where does four go?” If needed, use a box and a number card to act out the variable.

| Task | Say to the children | If they get stuck, ask | Check together |
|---|---|---|---|
| **01 · Two stops** | “A fairground visitor wants A to take them to yellow and B to take them to blue.” | “Which target command should run when you press A?” | Reset → centre. A, A, B → yellow, yellow, blue. The second A requests the same target, so the pointer may stay still. |
| **02 · PIKO in a hurry** | “PIKO should visit yellow and move on to blue half a second later.” | “If a passenger whizzes past yellow, where would a pause help?” | One A → 45° → 500 ms pause → 135°. The pointer stays at blue. The pause falls between the two target commands. |
| **03 · Three greetings** | “Greet both stops three times. Return to the middle when all the greetings are over.” | “Which actions belong to every greeting? Which happens just once?” | A produces (yellow, pause, blue, pause) for three rounds, then centre. Count six stop visits and one centre command at the end. Every pause is 500 ms. |
| **04 · Which stop did the die choose?** | “Let your partner see the roll and name its colour before looking at the pointer.” | “Which stored number do the display and decision use?” | One draw per A. Results 1–3 go to yellow and 4–6 to blue. Trace 3 and 4 on paper. In both cases the program displays the number first. |
| **05 · Three journeys** | “One press of A brings three passengers. Each journey begins in the middle.” | “If two equal results follow one another, how can we tell the journeys apart?” | Each round targets centre, waits 500 ms, draws once, shows the number, visits its stop and waits 500 ms. For example, rolls 3, 4, 4 visit yellow, blue, blue. The pointer stays at blue after the third round. |
| **06 · Fairground sign — homework** | “Return the sign to the middle when all three passengers have gone. Let B recall the last passenger’s number and stop.” | “How can the pointer go to the middle while the last number stays in memory? What should B do before the first passenger arrives?” | Before the first A, B → 0 and centre. A returns to centre when its three rounds finish. For example, if the last roll was 4, B, B → 4 and blue both times. B makes no new draw. |

For homework, an adult can draw three empty round boxes and a separate “rounds finished” box. Ask the child to describe what happens each round, what remains after the third round and where B reads its answer. Children can test with the paper sign irrespective of equipment at home.

**Closing question.** “We saw the same four twice. Does that tell us PIKO only rolled once?” Two draws can produce the same value. Ask children to point out how many times the random block runs per A and why B does not draw again. The 500 ms value is the wait between commands. Physical travel time varies with servo speed and load.

## If something behaves differently

| Observation | Check first |
|---|---|
| The simulator runs the edit but the board still shows the old movement. | Download the edited program again. If the MICROBIT drive is missing, try a USB cable that carries data. |
| The display works but the servo is quiet or jittering. | Disconnect the supplies. Trace servo power, signal on P0 and common ground against Figure 1. Check supply ratings and look for an obstructed pointer. |
| The pointer keeps spinning rather than settling at a target. | Check the model. The command controls speed and direction on a continuous-rotation servo. Use the paper pointer for the position activities. |
| Yellow and blue look reversed. | Try the 45° and 135° targets in the adult solution first. Place the labels at the mounted pointer’s actual positions, then check the child’s blocks against this reference. |

[Child bundle](paketler/hafta-07-cocuklar.zip) · [Adult solution bundle](paketler/hafta-07-cozumler.zip)

## Verification

The [week’s logic check](verify_logic.cjs) exercises the commands of all six solutions locally. All 216 possible three-roll sequences were checked for each of tasks 05 and 06. The [task-card checker](../../verify_task_comments.cjs) passed for 46 pairs and 92 cards across the repository. In the Turkish MakeCode editor (9.0.12), all 12 sources opened in Blocks with one open task card each. The first five starters had the same set of blocks as their solutions. In the simulator, solution 01 started at centre and A and B moved the virtual horn to opposite stops. A physical servo and supply have yet to be tested.
