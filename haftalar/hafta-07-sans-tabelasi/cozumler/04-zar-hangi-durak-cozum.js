/*
 * GÖREV 4 — ZAR HANGİ DURAĞI SEÇTİ?
 * HİKÂYE: PİKO’nun yolcuları bu kez durağı zarla seçiyor.
 * HEDEF: Ok ortada (90°), sayi sıfırda başlasın. A’ya bir kez bas. 1–6 arasında bir zar
 * sonucu saklayıp göster. Aynı sonuç 1–3 ise sarıya (45°), 4–6 ise maviye (135°) git ve
 * orada kal.
 * KURAL: Başlangıcı ve düğme başlıklarını koru. Yalnızca hazır parçaları taşı. Blok
 * ekleme, silme, çoğaltma veya değer değiştirme. Her hareket dizisi bitince yeniden bas.
 * DENEME: Görsel 3’te göster. Zar 3 gelirse hangi durak? Peki 4 gelirse? Sonra A’ya bas ve
 * okla ekrandaki sayıyı karşılaştır.
 *
 * TASK 4 — WHICH STOP DID THE DIE CHOOSE?
 * STORY: This time PIKO’s passengers roll a die to choose their stop.
 * GOAL: Start at the middle (90°) with sayi at zero. Tap A. Store and show one die result
 * from 1 to 6. Use that same result to go to yellow (45°) for 1–3 or blue (135°) for 4–6.
 * Stay there.
 * RULE: Keep the startup stack and button events. Only move supplied pieces. Do not add,
 * remove or copy blocks or change values. Wait for each movement sequence to finish before
 * pressing again.
 * TEST: Point on the dial in Figure 3. Where would a 3 take you? What about a 4? Then tap
 * A and compare the pointer with the number on the screen.
 */

let sayi = 0
input.onButtonPressed(Button.A, function () {
    sayi = randint(1, 6)
    basic.showNumber(sayi)
    if (sayi < 4) {
        pins.servoWritePin(AnalogPin.P0, 45)
    } else {
        pins.servoWritePin(AnalogPin.P0, 135)
    }
})
sayi = 0
pins.servoWritePin(AnalogPin.P0, 90)
