/*
 * GÖREV 3 — ÜÇ SELAM
 * HİKÂYE: İki durakta da PİKO’yu selamlamak için bekleyenler var.
 * HEDEF: Ok ortada (90°) başlasın. A’ya bir kez basınca üç kez selam versin. Her selamda
 * sarıya (45°), sonra maviye (135°) gitsin. İki durakta da 500 ms beklesin. Üç selam
 * bitince ortaya dönsün.
 * KURAL: Başlangıcı ve düğme başlıklarını koru. Yalnızca hazır parçaları taşı. Blok
 * ekleme, silme, çoğaltma veya değer değiştirme. Her hareket dizisi bitince yeniden bas.
 * DENEME: Görsel 3’te her durağa dokunarak ziyaretleri say. Üç sarı ve üç maviden sonra ok
 * ortada mı?
 *
 * TASK 3 — THREE GREETINGS
 * STORY: Friends are waiting at both stops for PIKO to wave.
 * GOAL: Start in the middle (90°). Tap A for three greetings. For each greeting visit
 * yellow (45°), then blue (135°). Wait 500 ms at each stop. Return to the middle after all
 * three greetings.
 * RULE: Keep the startup stack and button events. Only move supplied pieces. Do not add,
 * remove or copy blocks or change values. Wait for each movement sequence to finish before
 * pressing again.
 * TEST: Use the dial in Figure 3 to count visits to each stop. After three yellows and
 * three blues, is the pointer in the middle?
 */

input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 3; index++) {
        pins.servoWritePin(AnalogPin.P0, 45)
        pins.servoWritePin(AnalogPin.P0, 90)
        basic.pause(500)
        pins.servoWritePin(AnalogPin.P0, 135)
        basic.pause(500)
    }
})
pins.servoWritePin(AnalogPin.P0, 90)
