/*
 * GÖREV 6 — MAÇIN HAKEMİ — ÖDEV
 * HİKÂYE: PİKO rövanşı yönetiyor. Tribün yeni maç ve skor düğmeleri istiyor.
 * HEDEF: Sensörün önü açıkken maçı başlat. PİKO, P2’den aldığı ilk ışık ölçümünü bos
 * değişkenine kaydetsin ve ekranda 0 göstersin.
 * PİKO maç boyunca ışığı ölçsün. Işık ilk ölçümün yarısının altına düşünce bir gol saysın.
 * Aynı gölgeyi tekrar saymasın. Işık ilk değerin en az dörtte üçüne dönünce yeni bir gole
 * hazır olsun.
 * Her golde yeni skor görünsün ve hoparlörden bir bip sesi gelsin (440 Hz, 120 ms). PİKO her
 * turun sonunda 50 ms beklesin. Üçüncü golde maç bitsin ve kupa ekranda kalsın.
 * KURAL: Programı kendin kur. V2’nin iç hoparlörünü kapat ve sesi P0’a bağlı hoparlöre
 * gönder. Sensörün önü açıkken A’ya basınca skor ve top hafızası sıfırlansın. Ekranda 0
 * görünsün, ilk ışık ölçümü korunsun. B’ye basınca skoru göster. Maç bittiyse 500 ms sonra
 * kupayı yeniden göster.
 * DENEME: Topu bir süre tut. Tek gol mü? Üç gol sonrası B’ye bas. Kupa geri geldi mi? Kaleyi
 * boşalt ve A ile rövanşa başla. İlk golü yeniden sayabiliyor musun?
 *
 * TASK 6 — MATCH REFEREE — HOMEWORK
 * STORY: PIKO is in charge of the rematch. The crowd wants new-match and score buttons.
 * GOAL: Start the match with the sensor uncovered. PIKO should save the first light reading
 * from P2 in the variable bos and display 0.
 * PIKO should keep checking the light. When the reading drops below half the first reading,
 * PIKO should count one goal. The same shadow should count only once. PIKO is ready again
 * when the light returns to at least three quarters of the first reading.
 * After each goal, the screen should show the new score and the speaker should beep once
 * (440 Hz, 120 ms). PIKO should wait 50 ms at the end of each round. The third goal ends the
 * match and the trophy stays on the screen.
 * RULE: Build the program yourself. Mute the V2’s built-in speaker and send sound to the
 * speaker on P0. Pressing A with the sensor uncovered should reset the score and the ball
 * memory. Show 0 and keep the first light reading. Press B to see the score. If the match is
 * over, show the trophy again after 500 ms.
 * TEST: Hold a ball in place. Just one goal? Press B after three goals. Does the cup come
 * back? Clear the goal and tap A for the rematch. Can you count the first goal again?
 */

let bos = 0
let isik = 0
let topVar = 0
let skor = 0
input.onButtonPressed(Button.A, function () {
    skor = 0
    topVar = 0
    basic.showNumber(skor)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(skor)
    if (skor == 3) {
        basic.pause(500)
        if (skor == 3) {
            basic.showLeds(`
                # # # # #
                # . # . #
                . # # # .
                . . # . .
                . # # # .
                `)
        }
    }
})
music.setBuiltInSpeakerEnabled(false)
pins.analogSetPitchPin(AnalogPin.P0)
bos = pins.analogReadPin(AnalogPin.P2)
skor = 0
topVar = 0
basic.showNumber(skor)
basic.forever(function () {
    if (skor < 3) {
        isik = pins.analogReadPin(AnalogPin.P2)
        if (isik < bos / 2) {
            if (topVar == 0) {
                topVar = 1
                skor += 1
                basic.showNumber(skor)
                music.playTone(440, 120)
                if (skor == 3) {
                    basic.showLeds(`
                        # # # # #
                        # . # . #
                        . # # # .
                        . . # . .
                        . # # # .
                        `)
                }
            }
        } else if (isik >= bos * 3 / 4) {
            topVar = 0
        }
    }
    basic.pause(50)
})
