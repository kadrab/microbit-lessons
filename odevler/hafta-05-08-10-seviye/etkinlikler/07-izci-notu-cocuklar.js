/*
 * GÖREV 7 — İZCİNİN İKİ NOTU
 * HİKÂYE: Bir izci serayı açarken bir ölçüm yazıyor. Biraz sonra aldığı ikinci
 * ölçümü onunla karşılaştırıyor.
 * HEDEF: Açılışta P1’deki dış sıcaklık sensöründen bir ham değeri referans olarak
 * sakla. B yalnız referansı göstersin. A bir kez daha ölçsün ve sonucun
 * referanstan farkını göstersin (son ölçüm eksi referans).
 * KURAL: Başlangıç ve düğme başlıklarını yerinde tut. Hazır blokları yalnızca
 * taşı. Blok ekleme, silme, çoğaltma veya değer değiştirme. Yeni düğmeye basmadan
 * önce turun bitmesini bekle.
 * DENEME: Kâğıtta başlangıç 500 iken 507 için 7, 496 için −4 bekle. B hâlâ 500
 * mü?
 *
 * TASK 7 — SCOUT’S TWO NOTES
 * STORY: A scout records a reading when the greenhouse opens and later compares a
 * fresh sample against it.
 * GOAL: At startup store one raw reading from the external temperature sensor on
 * P1 as the reference. B shows only that reference. A takes one fresh reading and
 * shows its difference from the reference (fresh reading minus reference).
 * RULE: Keep the startup and button headings in place. Only move the supplied
 * blocks. Do not add, delete, duplicate or change values. Wait for each run to
 * finish before pressing a button again.
 * TEST: With a paper reference of 500, expect 7 for 507 and −4 for 496. Does B
 * still show 500?
 */

let referans = 0
let olcum = 0

input.onButtonPressed(Button.A, function () {
    basic.showNumber(olcum - referans)
    olcum = pins.analogReadPin(AnalogPin.P1)
})

input.onButtonPressed(Button.B, function () {
    basic.showNumber(referans)
})

referans = pins.analogReadPin(AnalogPin.P1)
olcum = referans
