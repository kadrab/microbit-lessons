# Week 9 · PIKO’s Smart Goal Counter

[Türkçe](README.tr.md) · [Instructor guide and future plan](INSTRUCTOR.md) · [Interactive bench card](atolye.html#en)

PIKO looked at the goal five times and awarded five goals. The children in the stands are sure they saw just one ball. The two referees will investigate both the wiring and PIKO’s memory.

Five classroom puzzles and one independent homework task for **children aged 8–12**. Children will reuse button events, variables, conditions, loops and last week’s two thresholds. The new idea is **state**. The program uses `topVar` to remember whether the current shadow has already counted.

[Student ZIP](paketler/hafta-09-cocuklar.zip) · [Solution ZIP](paketler/hafta-09-cozumler.zip) · [Student sources](etkinlikler/) · [Solution sources](cozumler/)

## Prepare the bench

Each team needs one micro:bit V2, a USB data cable, the MonkMakes Sensor Board, the kit speaker and six alligator leads. Use a piece of card for the first shadow test. Add a box, tape, a small ball and a fixed torch for the model. The manufacturer describes the kit for ages 10 and up with adult help. With younger children have an adult cut the cardboard, wire the circuit and connect power. [Kit instructions, pp. 4 and 26](https://monkmakes.com/downloads/mb_kit_instructions.pdf#page=26) · [Manufacturer’s age guidance](https://monkmakes.com/mb_kit)

Extract the ZIP. Keep `atolye.html` beside `gorseller/`. Open the numbered student file in a text editor. Paste all of it, including the comment, into the JavaScript view of a new [MakeCode project](https://makecode.microbit.org/?lang=en). Switch to **Blocks**. You can move the bilingual task card aside. Use **Download** to transfer the program to the board.

**Switch off power before changing leads.** Remove last week’s battery and USB connection before disconnecting the old circuit. Load your corrected 01 with only USB attached. Unplug USB, fit the first three leads and reconnect after an adult checks the terminals. Keep 3V and GND apart. When moving to 02, load the program and unplug USB before adding the speaker. Leave the goal clear at every startup. [micro:bit handling guidance](https://microbit.org/get-started/user-guide/safety/)

### First three leads · Light input

![The micro:bit supplies 3V and GND to the sensor. The sun output goes to P2.](gorseller/01-isik-sensoru.png)

**3V** supplies the sensor board. **GND** is the shared return path and the reference used to measure voltage. Connect **P2** to the top right hole above the sun. Cover the small sensing component below the symbol to make a shadow. As light falls, the voltage and the number read on P2 fall too. Leave P0 and P1 free for 01. [Sensor board, p. 4](https://monkmakes.com/downloads/instructions_mb_sensor.pdf#page=4)

### Six leads · Audio output

![The second sensor 3V and GND pair powers the speaker. P0 goes to speaker IN.](gorseller/02-hoparlor.png)

Connect the remaining sensor **3V** to speaker **3V**, and the other **GND** to speaker **GND**. **P0 → IN** carries the sound signal. P1 stays free. The V2’s built-in speaker is muted in the sound tasks so that children can test the external speaker by pressing B in 02. [MakeCode audio output](https://makecode.microbit.org/reference/music/set-built-in-speaker-enabled)

### Cardboard goal · Catch a shadow

![Torch and sensing element face each other across the cardboard goal. The ball crosses the light.](gorseller/03-karton-kale.png)

The model picture shows the path of light. Follow the two diagrams above for clip placement. Mount the torch and the sensing element below the sun on opposite sides at the height of the ball’s centre. In 01 measure with the goal clear and again with the ball blocking the light. The shadow reading should be below half the clear reading. When the ball leaves, the number should recover to at least three quarters of the original value. Try a slow piece of cardboard first. Pass the ball in one direction each time and retrieve it from the side.

## Tasks

In 01–05 move only the available pieces. Keep the event headers, fixed audio settings, block counts and values. In 06 only the task card is supplied. One partner predicts while the other traces the blocks and leads. Swap roles after each task.

| Task | Tell the children | Files |
|---|---|---|
| 01 · Light detective | A stores and shows a fresh measurement. B shows the last one. If you block the light in between, which button will notice? | [Student](etkinlikler/01-isik-dedektifi-cocuklar.js) · [Solution](cozumler/01-isik-dedektifi-cozum.js) |
| 02 · Goalkeeper | Use A for the shadow and B for the whistle. Show ✓ below half the clear reading and × otherwise. | [Student](etkinlikler/02-kale-bekcisi-cocuklar.js) · [Solution](cozumler/02-kale-bekcisi-cozum.js) |
| 03 · The mixed-up referee | Tap A for five fresh readings. Wait half a second after each. How many were dark? Can one ball appear five times? | [Student](etkinlikler/03-bozuk-hakem-cocuklar.js) · [Solution](cozumler/03-bozuk-hakem-cozum.js) |
| 04 · Just one goal | Count only new entries over the same five rounds. Get ready for the next goal once enough light returns. | [Student](etkinlikler/04-tek-gol-cocuklar.js) · [Solution](cozumler/04-tek-gol-cozum.js) |
| 05 · Cup match | Let PIKO keep watch automatically. Show the score and beep once per goal. Leave the cup on the screen at goal three. | [Student](etkinlikler/05-kupa-maci-cocuklar.js) · [Solution](cozumler/05-kupa-maci-cozum.js) |
| 06 · Match referee · Homework | Build 05 independently. A starts a new match with the goal clear. B shows the score and restores the cup in a finished match. | [Student](etkinlikler/06-macin-hakemi-cocuklar.js) · [Solution](cozumler/06-macin-hakemi-cozum.js) |

## Predict first

Suppose the clear reading was 40. For **40 → 8 → 8 → 40 → 8**, first count dark samples and then goals. How often will the whistle sound in 05? [Try the bench card](atolye.html#en) and open the diagram after predicting.

<details>
<summary>Follow the path from each sample to the whistle</summary>

![P2 readings, topVar, total goals and the P0 audio command](gorseller/04-sinyal-akisi.png)

</details>

Next match, a second micro:bit will operate the remote scoreboard. Ask the children to draw what information travels by radio and where each board gets its energy. [Plan for weeks 10–14](INSTRUCTOR.md#next-weeks)
