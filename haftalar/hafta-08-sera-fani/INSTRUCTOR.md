# Week 8 · PIKO’s Greenhouse Fan · Instructor guide

[Türkçe sürüm](INSTRUCTOR.tr.md) · [Week overview](README.md) · [Open the illustrated bench card](atolye.html#en)

PIKO’s greenhouse needs a fan. Last week’s servo moved to an angle. This week an external sensor supplies a number and the children decide when that number should make the fan run. By the end they can explain how the same reading can accompany a running or a stopped fan.

Five classroom block puzzles for children aged 8–12 lead to an independent sixth task for homework. One partner predicts and the other traces the wires or blocks. Swap roles after each task.

Allow about 65 minutes. Spend 10 tracing the two power paths, 15 on 01–02, 20 on 03–04, 15 on 05 and 5 on the closing prediction. Task 06 is homework. If time is short, carry 05 into another session. Before opening a solution, ask each child to predict the next fan state.

## Before the lesson

For each bench, prepare one micro:bit and USB data cable, the kit’s sensor board, relay board, clip leads, motor, propeller, single-AA holder and **one 1.5 V AA cell**. The AA cell is not included. Task 1 uses only the motor and relay section. The manufacturer specifies ages 10 and up with adult help. With younger children, the adult sets up and operates the hardware while the children program and observe.

![Bench 1. USB-powered micro:bit, relay and motor in its own AA circuit](gorseller/01-motor.png)

Unplug USB and remove the AA cell. Disconnect last week’s servo if attached. With only USB attached, load the corrected task 01 (for a pre-class wiring check an adult can use the solution), then unplug USB. Clip relay **IN** to micro:bit **P0**, and relay **GND** to micro:bit **GND**. Make a closed path for the motor. Trace the three leads in the diagram. **AA positive → motor ②**, **motor ① → relay OUT+**, **relay OUT− → AA negative**. Secure the motor and clear the propeller area. After an adult checks the connections, connect USB and the cell.

![Bench 2. Temperature sensor on P1, relay input on P0 and motor in its own battery circuit](gorseller/02-sera-duzenegi.png)

Before adding the sensor, unplug USB and remove the cell again. Connect micro:bit **3V → sensor 3V**, **GND → sensor GND**, **P1 → the top centre thermometer hole**. Keep **P0 → relay IN**. Clip relay GND to the other GND hole on the sensor board for a shared ground. Keep the separate AA motor circuit.

P1 converts the external thermistor board’s voltage to a raw count from 0 to 1023. On this board the count rises as it warms. The micro:bit’s built-in temperature block measures something different. P0 sends a 0 or 1 command to the relay. The AA supplies motor power. You can watch the indicator on the kit’s solid-state relay.

Let the sensor return to room conditions before starting 03–06. Leave it untouched at power-up. Keep hands clear of the propeller and briefly warm the sensing element with a finger, then release. Use 02 to record room and warm counts before the first experiment. You can rehearse with the relay indicator by removing the motor cell first.

## Act out the first and latest readings

Label two slips “first reading” and “latest reading”. Write down a first number for a room-temperature thermistor. One child is the sensor, the other is PIKO. As the sensor calls out a new number, only the latest-reading slip changes. Ask “If we replaced the first number every round, how would we know what we had risen 20 above?”

## How to introduce each task

### 01 · Fan rehearsal

“Make the fan spin for a second. Which command should it have heard while it waits?”

Startup is off. A turns on, waits 1000 ms, turns off. In the starter, the pause comes first so the command light may flash too briefly to see. Try again after it stops.

### 02 · Remember the reading

“Who takes a reading and who reads the notebook?” Ask them to predict the first B press.

First B shows 0. A saves the number it shows. Warm the sensor briefly and press only B. The number stays the same. A takes a new reading. Two real readings can happen to match.

### 03 · Is it warm?

“If the reference were 500, which picture would you pick at 519? At exactly 520?”

The untouched board supplies one reference at startup. Each A takes one sample and shows its number. At 519 show ×, at 520 show ✓. The fan stays off in both cases. Point to the two branches if the icons are reversed.

### 04 · Five watches

“If the room warms up in round two, which block lets the robot notice?”

For 519, 520, 519, 520, 520 the five rounds are off, on, off, on, on. The fan is off after the fifth wait. Trace how comparing one sample five times differs from taking five samples.

### 05 · The indecisive fan

“The fan is off at 515. Then comes 520, then 515 again. What will you hear on the third round?”

For 515, 520, 515, 510, 515 the fan is off, on, on, off, off, given reference 500. Point to the first and third samples. Each round ends with a 1000 ms wait. The final switch-off sits outside the loop.

### 06 · Greenhouse keeper

“Keep watch without pressing a button. Can you use the two buttons as windows into the readings?”

Start off. Read the reference once and initialise the first sample to it. Each forever iteration takes one reading, makes one decision and waits 1000 ms. For 520, 515, 510, 515 expect on, on, off, off. A shows the last sample, B the fixed reference. The buttons take no readings.

## One number, two outcomes

![Decision map. Upper and lower boundaries and two possible fan states at the same reading](gorseller/03-karar-haritasi.png)

For example, a startup reading of 500 gives an upper boundary of 520 and a lower boundary of 510. At 520 the fan turns on. At 510 it turns off. From 511 to 519 the program sends no new command to P0. A running fan keeps running and a stopped one stays stopped. Your room reference may differ. These numbers are raw sensor units.

Ask both children to give their own two histories that end at 515. Follow “we send no command in the middle” with “What if P0 last received 0? What if it last received 1?” The technical name for different switch-on and switch-off boundaries is **hysteresis**. Small fluctuations around a single threshold can switch a fan repeatedly. The interval between two thresholds lets the last command stand.

## If the bench result is unclear

If readings are fixed, check the thermometer hole and the 3V and GND clips. If the reading rises without reaching the upper boundary, let the sensor cool and restart untouched. If needed, record that bench’s range and try the task’s sample numbers on the bench card. You can choose thresholds for that range later in a separate project copy. If the relay indicator lights but the fan stays still, disconnect power and inspect the cell, motor, OUT polarity and clip contacts.

## Files and references

Extract the ZIP and copy the entire numbered child `.js` file. In a new MakeCode project replace the contents of the **JavaScript** view, then switch to **Blocks**. A bilingual task comment accompanies each source. In 01–05 move only the supplied blocks, keeping all values and quantities. Task 06 opens with only the task card. For bench tests use **Download** in MakeCode to transfer the program to the board.

[Student ZIP](paketler/hafta-08-cocuklar.zip) · [Solution ZIP](paketler/hafta-08-cozumler.zip) · [Separate ten-task review for weeks 5–8](../../odevler/hafta-05-08-10-seviye/README.md)

[Manufacturer’s kit and age guidance](https://monkmakes.com/mb_kit) · [Kit contents](https://market.samm.com/micro-bit-elektronik-baslangic-kiti) · [Manufacturer’s fan wiring, p. 24](https://monkmakes.com/downloads/mb_kit_instructions.pdf#page=24) · [Sensor board](https://monkmakes.com/downloads/instructions_mb_sensor.pdf) · [P1 analog input](https://makecode.microbit.org/reference/pins/analog-read-pin) · [P0 digital output](https://makecode.microbit.org/reference/pins/digital-write-pin) · [Manufacturer’s sample readings](https://monkmakes.com/mb_2a) · [Relay indicator](https://monkmakes.com/mb_relay)

## Validation

All 12 weekly sources converted to Blocks in the Turkish MakeCode editor. Task comments appeared open and no grey JavaScript blocks were produced. Local tests check decisions for sample readings and the timing commands. For the task 01 solution, pressing A in the simulator changed P0 from 0 to 1, then back to 0 after the wait. The physical board, relay and motor have not been tested.
