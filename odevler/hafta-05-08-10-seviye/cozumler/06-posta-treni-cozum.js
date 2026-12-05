/*
 * GÖREV 6 — POSTA TRENİ
 * HİKÂYE: İki vagon sırayla perona geliyor. Görevli, son vagonun peronunu
 * hatırlıyor.
 * HEDEF: Başta ok (P0) ortada (90°), bilet 0 olsun. A’da iki tur yap. Her turda
 * ortaya git, 500 ms bekle, 1–6 arasında bir bilet seçip sakla ve göster. 1–3
 * sarı (45°), 4–6 mavi (135°). Peronda 500 ms bekle. İki tur bitince ortaya dön.
 * B yeni bilet seçmeden son bilet numarasını gösterir.
 * KURAL: Başlangıç ve düğme başlıklarını yerinde tut. Hazır blokları yalnızca
 * taşı. Blok ekleme, silme, çoğaltma veya değer değiştirme. Yeni düğmeye basmadan
 * önce turun bitmesini bekle.
 * DENEME: B ilk A’dan önce 0 göstermeli. Örnek 3, 4 için iki durağı izle; tur
 * sonunda B ile 4 oku.
 *
 * TASK 6 — MAIL TRAIN
 * STORY: Two wagons arrive in turn. The station keeper remembers the last
 * platform.
 * GOAL: Start with the P0 pointer centred (90°) and ticket 0. A runs two rounds.
 * In each, centre the pointer, wait 500 ms, then draw, store and show one ticket
 * from 1–6. Use yellow (45°) for 1–3, blue (135°) for 4–6. Wait 500 ms there.
 * After both rounds return to centre. B shows the last ticket number without
 * drawing.
 * RULE: Keep the startup and button headings in place. Only move the supplied
 * blocks. Do not add, delete, duplicate or change values. Wait for each run to
 * finish before pressing a button again.
 * TEST: B before A should show 0. Trace the two stops for the example 3, 4. After
 * the run, B should show 4.
 */

let bilet = 0

input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 2; index++) {
        pins.servoWritePin(AnalogPin.P0, 90)
        basic.pause(500)
        bilet = randint(1, 6)
        basic.showNumber(bilet)
        if (bilet < 4) {
            pins.servoWritePin(AnalogPin.P0, 45)
        } else {
            pins.servoWritePin(AnalogPin.P0, 135)
        }
        basic.pause(500)
    }
    pins.servoWritePin(AnalogPin.P0, 90)
})

input.onButtonPressed(Button.B, function () {
    basic.showNumber(bilet)
})

bilet = 0
pins.servoWritePin(AnalogPin.P0, 90)
