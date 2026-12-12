# Week 9 · Instructor guide to the smart goal

[Türkçe](INSTRUCTOR.tr.md) · [Tasks and wiring guide](README.md) · [Open the bench card](atolye.html#en) · [Next weeks](#next-weeks)

**Opening question** — “Yesterday PIKO was the referee. The ball stayed in the net. The crowd shouted one goal, but the scoreboard showed five. What went wrong with the wiring, the eye or the memory? How could you prove it?”

The programming focus for children aged 8–12 is **state management**. Last week the fan kept its previous command between two temperature boundaries. This time the program stores explicitly whether it has counted the same ball. We will reuse buttons, variables, loops, comparisons and the idea of keeping a previous state.

## A 70-minute session

| Minutes | Activity |
|---|---|
| 0–8 | Tell the story. One child acts as referee and the other as the ball. Call “look” five times. The ball stays put for three looks. Ask both children to count what they saw. |
| 8–20 | Trace three leads and try 01. Record actual readings with the goal clear and shaded. |
| 20–30 | Add the speaker and try 02. Test input and output independently. |
| 30–40 | In 03 count five samples on paper and on the bench. Compare the result to goals. |
| 40–55 | In 04 flip a “ready / counted” card. Have one child act as memory, then fix the program. |
| 55–65 | Run the three-goal match and fourth-entry test in 05. |
| 65–70 | Ask each child to draw a signal path. Assign 06 for homework. |

For each task ask for a prediction, rearrangement, test and explanation. One partner points along the leads and predicts the result while the other edits the blocks. Swap after every task. The first five tasks have all the pieces. The sixth file supplies only the task card.

## Before the lesson

For each team prepare a V2 board, USB data cable, MonkMakes Sensor Board, the kit’s powered speaker, six alligator leads, a piece of card to block light and a two-sided “ready / counted” card. Add a box, tape, a stationary torch and a small ball for the model. USB supplies the micro:bit. The sensor and speaker take power from the board’s 3V and GND connections. The torch uses its own battery. [Manufacturer’s example circuit, p. 26](https://monkmakes.com/downloads/mb_kit_instructions.pdf#page=26)

The manufacturer specifies ages 10 and up with adult assistance. An adult should handle assembly and cutting with younger children. Remove USB and the old motor cell. Disconnect the relay, motor and servo leads. Load corrected 01 over USB. Change clips only with power disconnected. Keep adjacent rings apart. A direct wire between 3V and GND creates a short circuit. In 02, load the program and disconnect USB before adding the speaker. Check the circuit before reconnecting power. [Kit age guidance](https://monkmakes.com/mb_kit) · [Board handling guide](https://microbit.org/get-started/user-guide/safety/)

### Trace the electrical paths with a finger

![The first three leads and the light sensor](gorseller/01-isik-sensoru.png)

“One of you start at 3V. The other one trace back from the sensor’s GND. Now, which lead tells us when the reading changes?” Let the children answer before naming the roles.

| Path | How to explain it | Check understanding |
|---|---|---|
| 3V → 3V on the boards | Supplies energy to the circuit. | “Where does the sensor get its power?” |
| GND terminals → micro:bit GND | The return path for current. It also gives the boards a common reference for measuring voltage. | “Which point do the boards agree to call zero?” |
| Sun output → P2 | The sensor’s output voltage changes with light. The micro:bit converts it to a number from 0 to 1023. | “Did P2 receive eight goals or a light reading?” |
| P0 → speaker IN | The program sends a rapidly varying electrical signal. The speaker turns it into sound. | “Which two leads power the speaker? Which one carries the sound pattern?” |

**Voltage** is an electrical difference between two points. **Current** is the flow of electric charge in a closed circuit. 3V and GND provide supply and common return. P2 measures voltage relative to GND. A higher raw reading means the sensor sees more light. The number is a raw count, with no units of lux or volts. 440 Hz describes the number of cycles per second and 120 ms the duration. The circuit and the program assign roles to P0 and P2. P1 stays free here. [Light sensor](https://monkmakes.com/downloads/instructions_mb_sensor.pdf#page=4) · [Analog reading](https://makecode.microbit.org/reference/pins/analog-read-pin) · [Tone duration and frequency](https://makecode.microbit.org/reference/music/play-tone)

![Speaker power and signal terminals](gorseller/02-hoparlor.png)

Both sensor board 3V terminals are connected together, as are both GND terminals. The speaker uses those shared power lines. Light information goes to P2, the code decides whether a goal occurred and the signal from P0 reaches speaker IN. **Testing A and B independently in 02** makes this distinction visible. The V2’s built-in speaker is muted and the external sound pin is set to P0. The sound tasks require V2. [Selecting P0](https://makecode.microbit.org/reference/pins/analog-set-pitch-pin) · [V2 speaker setting](https://makecode.microbit.org/reference/music/set-built-in-speaker-enabled)

**Wiring puzzle** — With 02 loaded, ask for predictions. An adult unplugs USB, removes just the P0 → IN lead, keeps its ends clear of other connections and powers up with the goal empty. The shadow check on A should still work. The expected beep on B should disappear. Unplug, restore the P0 lead and repeat. Do the second round on paper. “If we disconnect P2, will it definitely read 0?” An unconnected analog pin can give unpredictable readings. The shadow test needs a sound connection.

### Adjust the goal

![Placement of torch, ball and the sensor on the right](gorseller/03-karton-kale.png)

The model illustrates the side-to-side arrangement. Align the torch and the tiny light-sensitive part opposite each other at the height of the centre of the ball. Refer to the wiring diagrams for the clips. Fix the torch in place and reduce stray light with card. Roll the ball slowly and collect it without crossing the beam again. A single light path cannot distinguish directions. A hand can also trigger a goal.

In 01 measure each position three times. Record clear ___ / ___ / ___ and blocked ___ / ___ / ___. All blocked readings should be less than half the clear value. The cleared goal should recover to at least three quarters. If the clear reading is 0 or tiny, realign the torch. When the room lighting changes, clear the goal and restart the board. Tasks 02–06 capture the bench’s `bos` value once at startup. The number 40 is just an example.

## Hints and expected results for the six tasks

### 01 · Light detective

“Is B looking at a photo or taking a new reading?” First B shows 0. For example, save 40 with A. Block the light and press B. The display repeats 40. A fresh A reading might show 8. If the result lags behind, ask whether storage or display comes first.

### 02 · Goalkeeper

“Can A and B test two separate paths?” With a clear reading of 40, expect ✓ at 19 and × at exactly 20. B sends one 440 Hz beep for 120 ms. First hint, point to the two icon positions. If the speaker stays quiet, check P0 → IN and both power leads. A correct icon on A provides separate evidence that P2 works.

### 03 · The mixed-up referee

“Is every dark moment a new goal?” A resets the counter. Take a fresh sample in each of five rounds and wait 500 ms. The sequence 40, 8, 8, 40, 8 displays **3**. Start the board with a clear goal, then block the light before pressing A and hold it blocked through five rounds. **Five dark readings, one ball**. If they struggle to move the reading into the loop, ask which block could notice a change during the second round.

### 04 · Just one goal

“Which side of the card is showing when the second 8 arrives?” Tap A with the goal clear. Keep five rounds and the 500 ms wait. `topVar = 0` means ready for a new goal. `topVar = 1` means this shadow has already counted. The same readings now give **2** goals. Clearing the memory at the start of every round counts the same ball again.

| Clear reference 40 | Ready | This shadow already counted |
|---|---|---|
| 0–19 | Add a goal and mark it counted | Wait |
| 20–29 | Stay ready | Keep the counted state |
| 30 or above | Stay ready | Get ready again |

Divide a strip worth 40 into four equal parts. Two parts make 20 and three parts make 30. Start each experiment from scratch. **8 → 29 → 8** gives one goal, **8 → 30 → 8** gives two. A second threshold reduces repeated counts when the light flickers near the boundary. [Try the bench card](atolye.html#en)

### 05 · Cup match

“Should the whistle sound on every look or only for a new goal?” The match starts at 0. For each new entry, first increment the score, then display it and beep once. The cup stays on screen at three. A fourth entry leaves the score and sound unchanged. Restart the board with the goal clear for a new trial. The screen and tone can add time to the 50 ms wait at the end of each loop. Pass the ball slowly and let light recover between shots.

![How five P2 readings affect memory, score and sound](gorseller/04-sinyal-akisi.png)

### 06 · Match referee · Independent homework

“When the rematch starts, which two things need clearing and which should stay?” Children build 05 from scratch. With the goal clear, A resets score and ball memory and displays 0. Keep the startup reading. B shows the score. If the match has ended, the cup returns after 500 ms. Check the score with B and start a rematch with A. The first new shadow should count once.

## Next weeks

**From week 9 to week 10** — Ask each child to identify both power wires and both signal directions without the drawing. Have them predict which test will work when the P0 lead is missing and explain how two low readings can mean one goal. If needed, start the next session with 02 and the “ready / counted” card.

| Week | Plan and responsibility | Readiness check |
|---|---|---|
| 10 · Wireless stadium | Keep this circuit on the referee board. Supply a second micro:bit from its own USB. Put both in the same radio group. Children draw P2 → referee → radio → scoreboard. Send the total score at each goal. Use B to resend it and send 0 for a new match. Swap roles. | Switch on the scoreboard mid-match. Resend 2 with B. A repeated 2 should still display 2. Both children explain where energy comes from, which message is sent and where the P0 sound is generated. |
| 11 · Choose an idea | Each child brings a need and a sketch. Together choose a car park, greenhouse, game or their own idea. | Answer “Who will use it? What will it sense, remember and do? How will we test it?” Pick one function for the first version. |
| 12 · First prototype | Children divide up the work and make one input, one decision and one output work. Prepare a separate ten-task review for weeks 9–12 at this checkpoint. | Show one normal case and one boundary case without the adult correcting the code. |
| 13 · Test and improve | A partner tries an unexpected input. Record the prediction, observation and fix. | Reproduce the problem and repeat the same test after fixing it. |
| 14 · Presentation | The children take turns showing the product and explaining a decision. | Let someone else operate it. Children explain one limitation and a future improvement. |

Move to more open-ended challenges when the children can draw each board’s power and the information sent between them separately at the end of week 10. Later, when an operation appears in several places, use that code to introduce functions. [MakeCode radio group](https://makecode.microbit.org/reference/radio/set-group) · [Send a number](https://makecode.microbit.org/reference/radio/send-number) · [Receive a number](https://makecode.microbit.org/reference/radio/on-received-number)

## Validation

`node verify_logic.cjs` checks button events, thresholds, score, sound commands, the cup and rematch at three clear readings. All 12 sources converted to MakeCode Blocks with bilingual comments open. Block types and counts matched for the five guided pairs. In the 01 simulator, A showed the current P2 reading and B the stored value after the input changed. The physical light setup, board and external speaker have not been tested.
