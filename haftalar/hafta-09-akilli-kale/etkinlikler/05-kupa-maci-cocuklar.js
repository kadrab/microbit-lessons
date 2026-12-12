/*
 * GÖREV 5 — KUPA MAÇI
 * HİKÂYE: Kupa hazır. Tribünler her yeni golde tek bir düdük bekliyor.
 * HEDEF: Sensörün önü açıkken maçı başlat. PİKO, P2’den aldığı ilk ışık ölçümünü bos
 * değişkenine kaydetsin ve ekranda 0 göstersin.
 * PİKO maç boyunca ışığı ölçsün. Ölçüm ilk değerin yarısının altına düştüğünde bir gol
 * saysın. Elini sensörün üzerinde tuttuğun sürece skor değişmesin.
 * Işık seviyesi ilk değerin en az dörtte üçüne ulaştığında PİKO yeni bir gole hazır olsun.
 * Her golde yeni skor ekranda görünsün ve P0’a bağlı hoparlörden tek bir bip sesi gelsin.
 * Üçüncü golde maç bitsin ve kupa ekranda kalsın.
 * KURAL: Bip sesi 440 Hz olsun ve 120 ms sürsün. Her turun sonunda 50 ms bekle.
 * V2’nin iç hoparlörünü kapatan ve P0’ı seçen blokları yerinde bırak. Başlangıç ve sürekli
 * döngü başlıklarını koru. Yalnızca hazır blokları taşı. Blok ekleme, silme veya kopyalama.
 * Değerleri değiştirme.
 * DENEME: İlk ölçüm 40 ise 20’nin altında gol sayılır. Işık 30’a ulaşınca PİKO yeniden hazır
 * olur. Ölçümler 19, 19, 30, 19 olursa kaç bip duyarsın? Üç golden sonra sensörü tekrar ört.
 * Kupa hâlâ ekranda mı? Yeni maç için sensörün önünü açıp kartı sıfırla.
 *
 * TASK 5 — CUP MATCH
 * STORY: The cup is ready. The crowd expects one whistle for each new goal.
 * GOAL: Start the match with the sensor uncovered. PIKO should save the first light reading
 * from P2 in the variable bos. The scoreboard should start at 0.
 * PIKO keeps checking the light throughout the match. When the reading drops below half the
 * starting value, PIKO counts one goal. Keeping your hand over the sensor should not add
 * another goal.
 * Once the light returns to at least three quarters of the starting value, PIKO is ready for
 * the next goal.
 * Each goal updates the score on the screen and makes the speaker on P0 beep once. The third
 * goal ends the match and the trophy stays on the screen.
 * RULE: Use a 440 Hz beep lasting 120 ms. Wait 50 ms at the end of each round.
 * Leave the blocks that mute the V2’s built-in speaker and select P0 in place. Keep the
 * startup and forever headers. Only move the supplied blocks. Do not add, remove or copy
 * blocks or change their values.
 * TEST: If the first reading is 40, a reading below 20 counts as a goal and PIKO is ready
 * again at 30. How many beeps will you hear for 19, 19, 30, 19? Cover the sensor again after
 * three goals. Is the trophy still there? Uncover the sensor and reset the board for a new
 * match.
 */

let bos = 0
let isik = 0
let topVar = 0
let skor = 0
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
                basic.showNumber(skor)
                if (skor == 3) {
                    music.playTone(440, 120)
                    basic.showLeds(`
                        # # # # #
                        # . # . #
                        . # # # .
                        . . # . .
                        . # # # .
                        `)
                }
                skor += 1
            }
        } else if (isik >= bos * 3 / 4) {
            topVar = 0
        }
    }
    basic.pause(50)
})
