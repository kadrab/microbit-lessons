/*
 * GÖREV 6 — SERA BEKÇİSİ — ÖDEV
 * HİKÂYE: Çocuklar seradan ayrılırken PİKO nöbeti devralıyor. Bu kez çalışmak için bir düğme
 * beklemiyor.
 * HEDEF: Başlarken fanı kapat, P1’den oda referansını bir kez al. İlk olcum bu referans olsun.
 * Sürekli tekrarla: P1’den yeni bir olcum sakla. Referans + 20 ve üstünde aç, referans + 10 ve
 * altında kapat. Arada önceki fan durumunu koru. Her karardan sonra 1 saniye bekle.
 * KURAL: Kendin kur. A en son saklanan olcum sayısını, B açılış referansını göstersin. Düğmeler
 * yeni ölçüm almasın. Fan nöbeti sürsün.
 * DENEME: Referans 500 ise 520, 515, 510, 515 sırasını izle. İki 515 neden farklı davranıyor?
 * Düğmelere basmadan nöbet sürüyor mu?
 *
 * TASK 6 — GREENHOUSE KEEPER — HOMEWORK
 * STORY: When the children leave the greenhouse, PIKO takes over the watch. This time it starts
 * without a button press.
 * GOAL: At startup turn the fan off and read the room reference from P1 once. Set the first
 * olcum to this reference. Repeat forever: read and store a new olcum from P1. At or above
 * reference + 20 turn on, at or below reference + 10 turn off. In between, keep the previous fan
 * state. Wait 1 second after each decision.
 * RULE: Build it yourself. A shows the latest stored olcum number and B the startup reference.
 * The buttons take no new readings. Keep the fan watch running.
 * TEST: For a reference of 500, trace 520, 515, 510, 515. Why do the two 515s act differently?
 * Does the watch work without pressing the buttons?
 */

let referans = 0
let olcum = 0
input.onButtonPressed(Button.A, function () {
    basic.showNumber(olcum)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(referans)
})
pins.digitalWritePin(DigitalPin.P0, 0)
referans = pins.analogReadPin(AnalogPin.P1)
olcum = referans
basic.forever(function () {
    olcum = pins.analogReadPin(AnalogPin.P1)
    if (olcum >= referans + 20) {
        pins.digitalWritePin(DigitalPin.P0, 1)
    } else if (olcum <= referans + 10) {
        pins.digitalWritePin(DigitalPin.P0, 0)
    }
    basic.pause(1000)
})
