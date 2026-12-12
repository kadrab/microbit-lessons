/*
 * GÖREV 1 — IŞIK DEDEKTİFİ
 * HİKÂYE: PİKO, kale çizgisinde topun gölgesini arıyor.
 * HEDEF: A’ya bastığında PİKO, P2’ye bağlı sensörle ışığı ölçsün. Ölçtüğü sayıyı isik
 * değişkenine kaydetsin ve ekranda göstersin.
 * B’ye bastığında PİKO son kaydettiği sayıyı göstersin. Henüz A’ya basmadıysan ekranda 0
 * görünsün.
 * KURAL: Başlangıcı ve düğme başlıklarını koru. Yalnız hazır blokları taşı. Blok ekleme,
 * silme, kopyalama veya değer değiştirme.
 * DENEME: Kale boşken A’ya bas. Sayı geçince sensörü ört ve B’ye bas. Sonra A’yı dene. Hangi
 * düğme gölgeyi fark etti?
 *
 * TASK 1 — LIGHT DETECTIVE
 * STORY: PIKO is looking for the ball’s shadow on the goal line.
 * GOAL: When you press A, PIKO should measure the light using the sensor connected to P2.
 * PIKO should save the reading in the variable isik and show it on the screen.
 * Press B to see the last saved reading. If you haven’t pressed A yet, you should see 0.
 * RULE: Keep startup and the button events. Only move the supplied blocks. Do not add, remove
 * or copy blocks or change values.
 * TEST: Tap A with an empty goal. When the number finishes scrolling, cover the sensor and
 * tap B. Then try A. Which button noticed the shadow?
 */

let isik = 0
input.onButtonPressed(Button.A, function () {
    basic.showNumber(isik)
    isik = pins.analogReadPin(AnalogPin.P2)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(isik)
})
isik = 0
