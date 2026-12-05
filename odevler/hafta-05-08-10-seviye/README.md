# Weeks 5–8 review · From the fair to the greenhouse

[Türkçe](README.tr.md) · [Instructor guide](INSTRUCTOR.md)

PIKO runs the ticket booth in the morning, operates a railway switch in the afternoon and looks after the greenhouse in the evening. **Children aged 8–12** investigate one question across ten puzzles. “Which piece of information should we keep, and which should we collect again?” In the final challenge they build their own greenhouse program. This four-week review is additional to week 8’s regular task 06 homework.

## Getting started

1. Extract the [student ZIP](paketler/hafta-05-08-cocuklar.zip). Open a separate [MakeCode project](https://makecode.microbit.org/) for each task. Replace everything in the JavaScript tab with the entire activity file, then switch to Blocks. Move the Turkish and English task card to a corner to make room.
2. In tasks 01–09, keep the event headings and only move the pieces on screen. Work with their existing values and quantities. Task 10 opens with just the card. The children choose the blocks from the toolbox themselves.
3. Briefly press and release one button and let the display or sampling run finish before pressing another. Give one child the prediction and the other the blocks. Ask the second child to test the first child’s prediction on paper, then switch roles.
4. Allow about 20–30 minutes for two or three tasks per sitting. The servo and the fan can go in separate sessions. The [student sources](etkinlikler/) and [solution sources](cozumler/) are in separate folders. Keep the [solution ZIP](paketler/hafta-05-08-cozumler.zip) with the adult. Both ZIPs have five offline drawings under `gorseller/`.

## Tasks

| Task | What will the children make? |
|---|---|
| [01 · Ticket number](etkinlikler/01-bilet-numarasi-cocuklar.js) | A advances a ticket number that starts at 3. |
| [02 · Shift log](etkinlikler/02-vardiya-defteri-cocuklar.js) | A silently counts visitors. B shows the report and starts a new shift. |
| [03 · Star ticket](etkinlikler/03-yildiz-bileti-cocuklar.js) | A draws a ticket. B checks whether the saved ticket earns a star. |
| [04 · Closing drum](etkinlikler/04-davulcu-cocuklar.js) | Make two draws. Only the last draw chooses the closing signal. |
| [05 · Switch operator](etkinlikler/05-makasci-cocuklar.js) | One roll chooses the position of the switch. B centres the pointer. |
| [06 · Mail train](etkinlikler/06-posta-treni-cocuklar.js) | Draw two tickets for two stops. Pass through the centre between stops. B recalls the last ticket. |
| [07 · Scout’s two notes](etkinlikler/07-izci-notu-cocuklar.js) | Keep the first reading. Show how far each fresh reading is from it. |
| [08 · Count the warm readings](etkinlikler/08-sicak-sayimi-cocuklar.js) | Count how many of three readings reach the warm threshold. |
| [09 · Wind beats](etkinlikler/09-ruzgar-vurusu-cocuklar.js) | Take three readings. Each warm reading triggers a 600 ms breeze. |
| [10 · Greenhouse watch log](etkinlikler/10-sera-gunlugu-cocuklar.js) | Control the fan with four readings and two thresholds. Report the number of warm readings. |

## Which setup goes with each task?

**01–04 · Display.** The MakeCode simulator is enough. Consecutive die rolls can match. Choose example draws on paper when you want to trace a particular pair.

**05–06 · Servo.** Use one micro:bit, a USB data cable, a three-wire positional servo, a suitable separate servo supply and a light paper pointer. With power disconnected, an adult connects P0 to signal, external positive to servo power, and supply negative to the ground shared by the board and servo. Leave the board’s 3V ring unused in this setup. Place the labels where the pointer actually lands at 45°, 90° and 135°. Alternatively, one child reads the command and the other moves a paper pointer. [Servo wiring](../../haftalar/hafta-07-sans-tabelasi/gorseller/01-baglanti.png) · [Pointer stops](../../haftalar/hafta-07-sans-tabelasi/gorseller/03-duraklar.png)

**07–08 · Sensor only.** Disconnect USB, servo power and the motor cell. Remove the servo from P0. Connect the sensor board’s middle thermometer output to P1, and its 3V and GND pads to the board’s matching rings. Leave the fan and relay disconnected for these two tasks. Start with the sensor at room temperature. The code reads a raw number from 0–1023. Gentle warmth from a finger makes the reading increase. The offsets 10 and 20 are raw units. [Sensor terminals](../../haftalar/hafta-08-sera-fani/gorseller/02-sera-duzenegi.png)

**09–10 · Sensor and fan.** With power off, an adult keeps the sensor connections, adds P0 to relay IN, and connects relay GND to the other GND pad on the sensor board. The motor has its own single-AA loop. Holder negative goes to OUT−, OUT+ to one motor terminal, and the other motor terminal to holder positive. Secure the motor and keep the fan blades clear. Transfer the corrected program first, then disconnect power and check the wiring before trying it. Keep the servo disconnected while the greenhouse fan uses P0. [Motor circuit](../../haftalar/hafta-08-sera-fani/gorseller/01-motor.png) · [Complete setup](../../haftalar/hafta-08-sera-fani/gorseller/02-sera-duzenegi.png) · [Decision map](../../haftalar/hafta-08-sera-fani/gorseller/03-karar-haritasi.png) · [Manufacturer booklet, project 6](https://monkmakes.com/downloads/mb_kit_instructions.pdf)

For a physical board, select **Download** in MakeCode. If a file downloads, copy the `.hex` file to the **MICROBIT** drive. For a paper run, one child reads the sensor examples from the guide and the other turns a card marked “on/off” to show the fan state. [Program transfer](https://microbit.org/get-started/user-guide/transfer-code-to-the-microbit/)

## Weeks covered

[05 · Memory and counters](../../haftalar/hafta-05-robotun-hafizasi/README.md) · [06 · Random numbers](../../haftalar/hafta-06-sans-makinesi/README.md) · [07 · Servo and three stops](../../haftalar/hafta-07-sans-tabelasi/README.md) · [08 · Raw readings and fan](../../haftalar/hafta-08-sera-fani/README.md)
