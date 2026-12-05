/*
 * GÖREV 2 — VARDİYA DEFTERİ
 * HİKÂYE: Girişteki görevli sayımı sessiz tutuyor. Vardiya kapanınca toplamı
 * okuyor.
 * HEDEF: 0 göstererek başla. A her ziyaretçiyi sessizce bir artırır. B toplamı
 * göstersin, sonra yeni vardiya için sayacı sıfırlasın. Ekranda rapor kalsın.
 * KURAL: Başlangıç ve düğme başlıklarını yerinde tut. Hazır blokları yalnızca
 * taşı. Blok ekleme, silme, çoğaltma veya değer değiştirme. Yeni düğmeye basmadan
 * önce turun bitmesini bekle.
 * DENEME: A, A, B, B sırasını dene. İki rapor 2 ve 0 olmalı.
 *
 * TASK 2 — SHIFT LOG
 * STORY: At the gate the keeper counts silently and reports the total at the end
 * of each shift.
 * GOAL: Start by showing 0. A silently adds one visitor. B shows the total, then
 * resets the counter for the next shift. Leave the report visible.
 * RULE: Keep the startup and button headings in place. Only move the supplied
 * blocks. Do not add, delete, duplicate or change values. Wait for each run to
 * finish before pressing a button again.
 * TEST: Try A, A, B, B. The two reports should be 2 and 0.
 */

let sayac = 0

input.onButtonPressed(Button.A, function () {
    sayac += 1
})

input.onButtonPressed(Button.B, function () {
    sayac = 0
    basic.showNumber(sayac)
})

sayac = 0
basic.showNumber(sayac)
