# Week 8 · PIKO’s Greenhouse Fan

[Türkçe sürüm](README.tr.md) · [Instructor guide](INSTRUCTOR.md) · [Open the illustrated bench card](atolye.html#en)

PIKO’s greenhouse needs a fan. Last week’s servo moved to an angle. This week an external sensor supplies a number and the children decide when that number should make the fan run. By the end they can explain how the same reading can accompany a running or a stopped fan.

Five classroom block puzzles for children aged 8–12 lead to an independent sixth task for homework. One partner predicts and the other traces the wires or blocks. Swap roles after each task.

[Student ZIP](paketler/hafta-08-cocuklar.zip) · [Solution ZIP](paketler/hafta-08-cozumler.zip) · [Separate ten-task review for weeks 5–8](../../odevler/hafta-05-08-10-seviye/README.md)

## Set up the bench

For each bench, prepare one micro:bit and USB data cable, the kit’s sensor board, relay board, clip leads, motor, propeller, single-AA holder and **one 1.5 V AA cell**. The AA cell is not included. Task 1 uses only the motor and relay section. The manufacturer specifies ages 10 and up with adult help. With younger children, the adult sets up and operates the hardware while the children program and observe. [SAMM](https://market.samm.com/micro-bit-elektronik-baslangic-kiti)

![Bench 1. USB-powered micro:bit, relay and motor in its own AA circuit](gorseller/01-motor.png)

Unplug USB and remove the AA cell. Disconnect last week’s servo if attached. With only USB attached, load the corrected task 01 (for a pre-class wiring check an adult can use the solution), then unplug USB. Clip relay **IN** to micro:bit **P0**, and relay **GND** to micro:bit **GND**. Make a closed path for the motor. Trace the three leads in the diagram. **AA positive → motor ②**, **motor ① → relay OUT+**, **relay OUT− → AA negative**. Secure the motor and clear the propeller area. After an adult checks the connections, connect USB and the cell.

![Bench 2. Temperature sensor on P1, relay input on P0 and motor in its own battery circuit](gorseller/02-sera-duzenegi.png)

Before adding the sensor, unplug USB and remove the cell again. Connect micro:bit **3V → sensor 3V**, **GND → sensor GND**, **P1 → the top centre thermometer hole**. Keep **P0 → relay IN**. Clip relay GND to the other GND hole on the sensor board for a shared ground. Keep the separate AA motor circuit.

## Open MakeCode

Extract the ZIP and copy the entire numbered child `.js` file. In a new MakeCode project replace the contents of the **JavaScript** view, then switch to **Blocks**. A bilingual task comment accompanies each source. In 01–05 move only the supplied blocks, keeping all values and quantities. Task 06 opens with only the task card. For bench tests use **Download** in MakeCode to transfer the program to the board. [MakeCode](https://makecode.microbit.org/?lang=en)

## Six tasks

| Task | Tell the children | Files |
|---|---|---|
| 01 **Fan rehearsal** | Make A start the fan immediately and stop it one second later. Where does the pause belong? | [Student](etkinlikler/01-fan-provasi-cocuklar.js) · [Solution](cozumler/01-fan-provasi-cozum.js) |
| 02 **Remember the reading** | A takes and shows a fresh reading. B shows the last number in the notebook. If you warm the sensor and press only B, will the number change? | [Student](etkinlikler/02-olcumu-hatirla-cocuklar.js) · [Solution](cozumler/02-olcumu-hatirla-cozum.js) |
| 03 **Is it warm?** | Take a room sample at startup. On A, show a fresh value. Show ✓ when it is at least 20 units above startup, or × otherwise. Keep the fan off. | [Student](etkinlikler/03-sicak-mi-cocuklar.js) · [Solution](cozumler/03-sicak-mi-cozum.js) |
| 04 **Five watches** | Tap A for five rounds. Read afresh each round. Turn on at or above the upper boundary, off below it. Wait one second after each decision. Stop the fan when the watch ends. | [Student](etkinlikler/04-bes-nobet-cocuklar.js) · [Solution](cozumler/04-bes-nobet-cozum.js) |
| 05 **The indecisive fan** | Keep watch for five rounds again. Now use two boundaries. Turn on at the upper one, off at the lower one and keep the previous state in between. Stop the fan after the fifth wait. | [Student](etkinlikler/05-kararsiz-fan-cocuklar.js) · [Solution](cozumler/05-kararsiz-fan-cozum.js) |
| 06 **Greenhouse keeper** · homework | Run the greenhouse on your own. The two-boundary watch continues without a button press. A shows the last reading and B the startup reading. | [Student](etkinlikler/06-sera-bekcisi-cocuklar.js) · [Solution](cozumler/06-sera-bekcisi-cozum.js) |

## Decision map for the last two tasks

![Decision map. Upper and lower boundaries and two possible fan states at the same reading](gorseller/03-karar-haritasi.png)

For example, a startup reading of 500 gives an upper boundary of 520 and a lower boundary of 510. At 520 the fan turns on. At 510 it turns off. From 511 to 519 the program sends no new command to P0. A running fan keeps running and a stopped one stays stopped. Your room reference may differ. These numbers are raw sensor units.

## Technical references

[Manufacturer’s kit and age guidance](https://monkmakes.com/mb_kit) · [Kit contents](https://market.samm.com/micro-bit-elektronik-baslangic-kiti) · [Manufacturer’s fan wiring, p. 24](https://monkmakes.com/downloads/mb_kit_instructions.pdf#page=24) · [Sensor board](https://monkmakes.com/downloads/instructions_mb_sensor.pdf) · [P1 analog input](https://makecode.microbit.org/reference/pins/analog-read-pin) · [P0 digital output](https://makecode.microbit.org/reference/pins/digital-write-pin)
