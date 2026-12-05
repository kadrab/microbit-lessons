/*
 * GÖREV 8 — SICAK ÖLÇÜM SAYIMI
 * HİKÂYE: İzci üç ölçümden kaçının sıcak olduğunu raporlayacak.
 * HEDEF: Başlarken dış sensörün P1 değerini referans olarak sakla. Her A yeni bir
 * sayım başlatsın. Üç turda P1’i birer kez oku. Değer referans + 20 veya üstüyse
 * sayacı bir artır. Her tur 1000 ms bekle; tur dizisinin sonunda sayacı bir kez
 * göster.
 * KURAL: Başlangıç ve düğme başlıklarını yerinde tut. Hazır blokları yalnızca
 * taşı. Blok ekleme, silme, çoğaltma veya değer değiştirme. Yeni düğmeye basmadan
 * önce turun bitmesini bekle.
 * DENEME: Referans 500 iken 519, 520, 530 için 2; sonraki A’da üç kez 519 için 0
 * bekle.
 *
 * TASK 8 — COUNT THE WARM READINGS
 * STORY: The scout will report how many of three readings were warm.
 * GOAL: Store the external sensor’s P1 reading at startup as the reference. Each
 * A starts a fresh count. Sample P1 once in each of three rounds. Count one for
 * every reading at or above reference + 20. Wait 1000 ms each round. Show the
 * count once after all three.
 * RULE: Keep the startup and button headings in place. Only move the supplied
 * blocks. Do not add, delete, duplicate or change values. Wait for each run to
 * finish before pressing a button again.
 * TEST: With reference 500, 519, 520, 530 scores 2. On the next A, three readings
 * of 519 score 0.
 */

let referans = 0
let olcum = 0
let sayac = 0

input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 3; index++) {
        sayac = 0
        olcum = pins.analogReadPin(AnalogPin.P1)
        if (olcum >= referans + 20) {
            sayac += 1
        }
        basic.pause(1000)
    }
    basic.showNumber(sayac)
})

referans = pins.analogReadPin(AnalogPin.P1)
