/*
 * GÖREV 9 — RÜZGÂR VURUŞLARI
 * HİKÂYE: PİKO üç tur boyunca yalnızca sıcak ölçüm alan yolcuya kısa bir esinti
 * verir.
 * HEDEF: Başlangıçta fan kapalı olsun. P1’deki ilk ham ölçümü referans ve son
 * ölçüm olarak sakla. A üç tur yapsın. Her turda bir kez ölç. Değer referans + 20
 * veya üstüyse P0 fanı 600 ms çalıştırıp kapat. Her tur sonunda fan kapalıyken
 * 400 ms bekle. B son ölçümü göstersin.
 * KURAL: Başlangıç ve düğme başlıklarını yerinde tut. Hazır blokları yalnızca
 * taşı. Blok ekleme, silme, çoğaltma veya değer değiştirme. Yeni düğmeye basmadan
 * önce turun bitmesini bekle.
 * DENEME: Referans 500 iken 519, 520, 519 için bir esinti bekle. B → 519.
 * Bittiğinde fan kapalı mı?
 *
 * TASK 9 — WIND BEATS
 * STORY: For three rounds, PIKO gives a short breeze only when the reading is
 * warm.
 * GOAL: Start with the fan off. Store the first raw P1 reading as reference and
 * latest reading. A runs three rounds. Sample once per round. At or above
 * reference + 20, run the P0 fan for 600 ms and turn it off. At the end of each
 * round wait 400 ms with the fan off. B shows the last reading.
 * RULE: Keep the startup and button headings in place. Only move the supplied
 * blocks. Do not add, delete, duplicate or change values. Wait for each run to
 * finish before pressing a button again.
 * TEST: With reference 500, 519, 520, 519 should produce one breeze. B → 519. Is
 * the fan off at the end?
 */

let referans = 0
let olcum = 0

input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 3; index++) {
        olcum = pins.analogReadPin(AnalogPin.P1)
        if (olcum >= referans + 20) {
            pins.digitalWritePin(DigitalPin.P0, 1)
            basic.pause(600)
            pins.digitalWritePin(DigitalPin.P0, 0)
        }
        basic.pause(400)
    }
})

input.onButtonPressed(Button.B, function () {
    basic.showNumber(olcum)
})

pins.digitalWritePin(DigitalPin.P0, 0)
referans = pins.analogReadPin(AnalogPin.P1)
olcum = referans
