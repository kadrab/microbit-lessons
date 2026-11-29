/*
 * GÖREV 2 — ACELECİ PİKO
 * HİKÂYE: PİKO, sarı duraktaki arkadaşına selam vermeden maviye gitmiş!
 * HEDEF: Ok ortada (90°) başlasın. A’ya bir kez bas. Ok önce sarıya (45°) gitsin, yarım
 * saniye (500 ms) beklesin, sonra maviye (135°) gidip orada kalsın.
 * KURAL: Başlangıcı ve düğme başlıklarını koru. Yalnızca hazır parçaları taşı. Blok
 * ekleme, silme, çoğaltma veya değer değiştirme. Her hareket dizisi bitince yeniden bas.
 * DENEME: Görsel 3’te iki durağı bul. A’ya basınca beklemeyi hangi durakta görüyorsun?
 * Yolculuk bitince tekrar dene.
 *
 * TASK 2 — PIKO IN A HURRY
 * STORY: PIKO rushed to the blue stop before waving to a friend at yellow!
 * GOAL: Start in the middle (90°). Tap A once. Visit yellow (45°), wait half a second (500
 * ms), then go to blue (135°) and stay there.
 * RULE: Keep the startup stack and button events. Only move supplied pieces. Do not add,
 * remove or copy blocks or change values. Wait for each movement sequence to finish before
 * pressing again.
 * TEST: Find both stops in Figure 3. When you tap A, at which stop can you see the wait?
 * Try again after the trip ends.
 */

input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 45)
    basic.pause(500)
    pins.servoWritePin(AnalogPin.P0, 135)
})
pins.servoWritePin(AnalogPin.P0, 90)
