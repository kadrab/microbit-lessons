/*
 * GÖREV 5 — MAKASÇI
 * HİKÂYE: Oyuncak trenin hangi yoldan gideceğini tek bir zar belirliyor.
 * HEDEF: P0’daki konum servosu 90°’de başlasın. A, 1–6 arasında bir sayı saklayıp
 * göstersin. Tek kazanan sayı 6’dır: 6 gelirse maviye (135°), diğer sonuçlarda
 * sarıya (45°) git. B yeniden zar atmadan 90°’ye dönsün.
 * KURAL: Başlangıç ve düğme başlıklarını yerinde tut. Hazır blokları yalnızca
 * taşı. Blok ekleme, silme, çoğaltma veya değer değiştirme. Yeni düğmeye basmadan
 * önce turun bitmesini bekle.
 * DENEME: Kâğıt okla 5 ve 6’yı dene. B’ye iki kez basınca ok merkezde kalmalı.
 *
 * TASK 5 — SWITCH OPERATOR
 * STORY: One die chooses which track the toy train will take.
 * GOAL: Start the positional servo on P0 at 90°. A stores and shows one draw from
 * 1–6. Only 6 wins: point to blue (135°) for 6 and yellow (45°) otherwise. B
 * returns to 90° without another roll.
 * RULE: Keep the startup and button headings in place. Only move the supplied
 * blocks. Do not add, delete, duplicate or change values. Wait for each run to
 * finish before pressing a button again.
 * TEST: Try 5 and 6 with a paper pointer. Two taps of B should leave the pointer
 * in the centre.
 */

let bilet = 0

input.onButtonPressed(Button.A, function () {
    bilet = randint(1, 6)
    basic.showNumber(bilet)
    if (bilet == 6) {
        pins.servoWritePin(AnalogPin.P0, 135)
    } else {
        pins.servoWritePin(AnalogPin.P0, 45)
    }
})

input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(AnalogPin.P0, 90)
})

bilet = 0
pins.servoWritePin(AnalogPin.P0, 90)
