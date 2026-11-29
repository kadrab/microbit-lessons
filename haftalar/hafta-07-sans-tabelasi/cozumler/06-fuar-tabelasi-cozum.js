/*
 * GÖREV 6 — FUAR TABELASI — ÖDEV
 * HİKÂYE: Fuar kapandı. PİKO son yolcusuna hangi durağa gittiğini hatırlatmak istiyor.
 * HEDEF: Başlarken sayi sıfır, ok ortada (90°) olsun. A’ya basınca üç yolculuk yap. Her
 * turda ortada 500 ms bekle, 1–6 arasında bir zar sonucu saklayıp göster. O sonuç 1–3 ise
 * sarıya (45°), 4–6 ise maviye (135°) git. Durakta 500 ms bekle. Üç tur bitince ortaya
 * dön. B’ye basınca son sayıyı tekrar göster ve onun durağına git. İlk A’dan önce B, 0
 * gösterip ortada kalsın.
 * KURAL: Kendin kur. P0’daki tek konum servosunu ve sayi adında tek değişkeni kullan. B
 * yeniden zar atmasın. Her gösteri bitince sonraki düğmeye bas.
 * DENEME: İlk A’dan önce B’yi dene. Örnek olarak 2, 5, 3 gelseydi A sonunda ok ortada
 * olurdu. Ardından B, B ile her defasında 3 ve sarı beklenir. Görsel 3’te izle.
 *
 * TASK 6 — THE FAIRGROUND SIGN — HOMEWORK
 * STORY: The fair has closed. PIKO wants to remind the last passenger which stop they
 * visited.
 * GOAL: Start with sayi at zero and the pointer in the middle (90°). Tap A for three
 * trips. Each time, wait 500 ms at the middle, then store and show one die result from 1
 * to 6. For 1–3 visit yellow (45°), for 4–6 blue (135°). Wait 500 ms at the stop. Return
 * to the middle after all three trips. Tap B to show the last number again and go to its
 * stop. Before the first A, B shows 0 and stays in the middle.
 * RULE: Build it yourself. Use one positional servo on P0 and one variable named sayi. B
 * recalls without rolling again. Wait for each sequence to finish before pressing another
 * button.
 * TEST: Try B before the first A. If the rolls were 2, 5, 3, A would finish in the middle.
 * Then B, B should show 3 and point to yellow each time. Trace it on the dial in Figure 3.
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
    pins.servoWritePin(AnalogPin.P0, 90)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(sayi)
    if (sayi == 0) {
        pins.servoWritePin(AnalogPin.P0, 90)
    } else if (sayi < 4) {
        pins.servoWritePin(AnalogPin.P0, 45)
    } else {
        pins.servoWritePin(AnalogPin.P0, 135)
    }
})
sayi = 0
pins.servoWritePin(AnalogPin.P0, 90)
