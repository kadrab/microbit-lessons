# Week 7 — PIKO’s chance sign

[Türkçe](README.tr.md) · [English instructor guide](INSTRUCTOR.md)

PIKO is making a pointer for the fair. Sometimes a button chooses its destination and sometimes a die roll does. This week **children aged 8–12** turn a number into physical movement for the first time. For example, sending a 45° command on P0 moves the pointer towards the yellow stop. Each child can build the same project with **one positional servo per board**.

## Open the workshop

1. Unpack the [child bundle](paketler/hafta-07-cocuklar.zip). Its `etkinlikler/` folder holds six tasks and `gorseller/` holds four pictures (01, 01b, 02 and 03) and a bilingual reading note. An adult can keep the [solution bundle](paketler/hafta-07-cozumler.zip) separately. The files are also available in the [task](etkinlikler/) and [solution](cozumler/) folders.
2. Open a new [MakeCode](https://makecode.microbit.org/) project for each task. Replace the existing code in the JavaScript tab with the **entire** contents of the task’s `.js` file. Switch to **Blocks**. The open task card has Turkish instructions followed by English. Drag it aside if it covers the blocks.
3. All the pieces for the first five tasks are on screen. Keep the startup stack and button events. Only move the other supplied blocks. Do not add, remove or duplicate blocks or change the supplied values. Task 06 is independent homework. Read its card and choose the pieces from the toolbox yourself.
4. Watch your program in the simulator first. To try it on the board, build the setup below with an adult. Connect the board with a USB data cable and select **Download**. If the editor saves a `.hex` file instead of transferring directly, copy that file to the **MICROBIT** drive. Transfer the updated program again after a fix. [Official transfer guide](https://microbit.org/get-started/user-guide/transfer-code-to-the-microbit/)

## 1 · Trace the wires with an adult

![1. USB powers the board. P0 goes to the servo signal, external positive only to servo power. Board GND, servo GND and supply negative share a connection.](gorseller/01-baglanti.png)

**Use Figure 01b to identify the parts, then follow Figure 01 to wire them.** The workbench picture below has an extra `+` printed at the end of the orange P0 line. The orange line goes to the servo’s **S (signal)** terminal. The red external `+` connects only to servo **V+**. Board GND, servo GND and supply negative share a common connection. [Offline reading note](gorseller/01b-okuma-notu.txt)

![01b. Computer, USB cable, micro:bit, external supply and servo on the workbench. The orange line goes to S for signal.](gorseller/01b-masa-gorunumu.png)

**For each station**, use a micro:bit V2, USB data cable, three-wire positional servo, suitable separate motor supply, leads and a light paper pointer. No relay is needed. An adult should check the servo’s label and specifications for its pinout, supply voltage, peak current and compatibility with a 3 V control signal. External positive goes **only to the servo**. Leave the board’s 3V ring unused. Wire the circuit with both supplies disconnected. [Official servo wiring guide](https://support.microbit.org/support/solutions/articles/19000101864-using-a-servo-with-the-micro-bit)

The automatic wiring picture in the MakeCode simulator may show servo power coming from the board’s 3V ring. For the physical build follow **Figure 1** above. This setup powers the motor from its own supply and leaves the 3V ring unused.

## 2 · Fit the pointer

![2. Bench setup for positioning the servo and micro:bit.](gorseller/02-kurulum.png)

With power disconnected, the instructor fits the servo’s own lightweight horn and clears its path. Use the adult solution for task 01 to move the horn to 90° before attaching the paper pointer. Disconnect both supplies, attach the light paper pointer to the horn without turning the shaft and check its path for obstructions. Power up and reset. Press A and B separately and place the yellow and blue labels where the pointer **actually** lands. The [instructor guide](INSTRUCTOR.md) explains assembly and the first test.

## 3 · Mark the stops

![3. Paper pointer and the yellow 45°, centre 90° and blue 135° stops for the sign.](gorseller/03-duraklar.png)

Every task starts by targeting the **centre (90°)**. Yellow means **45°** and blue means **135°**. Two boards may have servos mounted in different orientations. Place the colours where the pointer actually lands. If a suitable motor or external supply is missing, print this picture or draw the stops on paper. One child reads the command from the simulator and blocks while the other moves a paper pointer by hand. This also works if the available motor is a continuous-rotation servo. [MakeCode servo command](https://makecode.microbit.org/reference/pins/servo-write-pin)

## Tasks

| Task | What will PIKO do? |
|---|---|
| [01 · Two stops](etkinlikler/01-iki-durak-cocuklar.js) | A sends the pointer to yellow. B sends it to blue. |
| [02 · PIKO in a hurry](etkinlikler/02-aceleci-piko-cocuklar.js) | One press of A takes it to yellow, waits 500 ms and leaves it at blue. |
| [03 · Three greetings](etkinlikler/03-uc-selam-cocuklar.js) | A visits yellow and blue for three rounds, waits 500 ms at each stop and returns to centre once at the end. |
| [04 · Which stop did the die choose?](etkinlikler/04-zar-hangi-durak-cocuklar.js) | A rolls once and displays the stored number. Results 1–3 go to yellow and 4–6 go to blue. |
| [05 · Three journeys](etkinlikler/05-uc-yolculuk-cocuklar.js) | A runs three rounds. Each round pauses at centre for 500 ms, stores and shows a fresh roll, then pauses 500 ms at its chosen stop. The pointer stays at the last stop. |
| [06 · Fairground sign — homework](etkinlikler/06-fuar-tabelasi-cocuklar.js) | A runs the same three journeys and finally returns to centre. B displays the last number and visits its stop. Before the first roll, B shows 0 and the pointer stays at centre. |

In tasks 04–06, `sayi` starts at 0. Each roll can be any number from 1 through 6, including the previous result. Press and release one button briefly and allow the entire routine to finish before pressing again. Take turns predicting the next action and moving the blocks.

## Verification

The [week’s logic check](verify_logic.cjs) exercises the commands of all six solutions locally. All 216 possible three-roll sequences were checked for each of tasks 05 and 06. The [task-card checker](../../verify_task_comments.cjs) passed for 46 pairs and 92 cards across the repository. In the Turkish MakeCode editor (9.0.12), all 12 sources opened in Blocks with one open task card each. The first five starters had the same set of blocks as their solutions. In the simulator, solution 01 started at centre and A and B moved the virtual horn to opposite stops. A physical servo and supply have yet to be tested.
