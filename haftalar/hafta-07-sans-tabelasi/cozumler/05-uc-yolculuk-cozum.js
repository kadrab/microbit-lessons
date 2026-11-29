/*
 * GÖREV 5 — ÜÇ YOLCULUK
 * HİKÂYE: PİKO tek biletle üç yolculuk sunuyor. Her yolculuk ortadaki istasyondan
 * kalkıyor.
 * HEDEF: Ok ortada (90°), sayi sıfırda başlasın. A’ya bir kez basınca üç tur yap. Her
 * turda ortada 500 ms bekle. 1–6 arasında yeni bir zar sonucu saklayıp göster. 1–3 için
 * sarı (45°), 4–6 için mavi (135°) durağa git ve 500 ms bekle. Son turdan sonra o durakta
 * kal.
 * KURAL: Başlangıcı ve düğme başlıklarını koru. Yalnızca hazır parçaları taşı. Blok
 * ekleme, silme, çoğaltma veya değer değiştirme. Her hareket dizisi bitince yeniden bas.
 * DENEME: Görsel 3’te örnek bir seferi izle. 4, 4, 2 gelirse merkezden sırasıyla maviye,
 * maviye, sarıya gitmelisin. Kendi denemende farklı sayılar çıkabilir.
 *
 * TASK 5 — THREE TRIPS
 * STORY: One ticket buys three trips with PIKO. Every trip leaves from the middle station.
 * GOAL: Start in the middle (90°) with sayi at zero. Tap A for three trips. For each trip
 * wait 500 ms at the middle, then store and show a new die result from 1 to 6. Visit
 * yellow (45°) for 1–3 or blue (135°) for 4–6 and wait 500 ms there. Stay at the last
 * stop.
 * RULE: Keep the startup stack and button events. Only move supplied pieces. Do not add,
 * remove or copy blocks or change values. Wait for each movement sequence to finish before
 * pressing again.
 * TEST: Trace an example on the dial in Figure 3. For rolls of 4, 4, 2 you should leave
 * the middle for blue, blue, then yellow. Your own rolls may differ.
 */

let sayi = 0
input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 3; index++) {
        pins.servoWritePin(AnalogPin.P0, 90)
        basic.pause(500)
        sayi = randint(1, 6)
        basic.showNumber(sayi)
        if (sayi < 4) {
            pins.servoWritePin(AnalogPin.P0, 45)
        } else {
            pins.servoWritePin(AnalogPin.P0, 135)
        }
        basic.pause(500)
    }
})
sayi = 0
pins.servoWritePin(AnalogPin.P0, 90)
