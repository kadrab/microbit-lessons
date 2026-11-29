/*
 * GÖREV 1 — İKİ DURAK
 * HİKÂYE: PİKO’nun tabelasında sarı ve mavi bir durak var.
 * HEDEF: Açılışta ok ortada (90°) dursun. A’ya kısa basınca sarıya (45°), B’ye kısa
 * basınca maviye (135°) gitsin ve orada kalsın.
 * KURAL: Başlangıcı ve düğme başlıklarını koru. Yalnızca hazır parçaları taşı. Blok
 * ekleme, silme, çoğaltma veya değer değiştirme. Her hareket dizisi bitince yeniden bas.
 * DENEME: Başlarken Görsel 1’de bağlantıyı, 2’de kurulumu, 3’te kadranı bul. Sırayla A, B,
 * B dene. Son B oku nereye gönderir?
 *
 * TASK 1 — TWO STOPS
 * STORY: PIKO’s sign points to a yellow stop or a blue stop.
 * GOAL: Start with the pointer in the middle (90°). Tap A to point to yellow (45°), or B
 * for blue (135°). Stay at the chosen stop.
 * RULE: Keep the startup stack and button events. Only move supplied pieces. Do not add,
 * remove or copy blocks or change values. Wait for each movement sequence to finish before
 * pressing again.
 * TEST: Find the wiring in Figure 1, the setup in Figure 2 and the dial in Figure 3. Try
 * A, B, B in order. Where does the last B send the pointer?
 */

input.onButtonPressed(Button.A, function () {
    pins.servoWritePin(AnalogPin.P0, 45)
})
input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(AnalogPin.P0, 135)
})
pins.servoWritePin(AnalogPin.P0, 90)
