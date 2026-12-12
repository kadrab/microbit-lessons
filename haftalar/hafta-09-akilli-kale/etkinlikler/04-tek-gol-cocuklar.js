/*
 * GÖREV 4 — TEK GOL
 * HİKÂYE: Top çizginin üstünde kaldı. PİKO aynı topu hatırlayabilecek mi?
 * HEDEF: Sensörün önü açıkken programı başlat. PİKO, P2’den aldığı ilk ışık ölçümünü bos
 * değişkenine kaydetsin.
 * Sensörü örtmeden A’ya bas. PİKO her denemede skoru sıfırlayıp ışığı beş kez ölçsün. Her
 * ölçümden sonra 500 ms beklesin.
 * Işık ilk ölçümün yarısının altına düşünce PİKO bir gol saysın. Aynı gölgeyi tekrar
 * saymamak için ışığın ilk değerin en az dörtte üçüne dönmesini beklesin. Beşinci turun
 * sonunda skoru göstersin.
 * KURAL: topVar için 0 hazır, 1 bu top sayıldı demek. Başlangıcı ve düğme başlıklarını koru.
 * Yalnız hazır blokları taşı. Blok ekleme, silme, kopyalama veya değer değiştirme. Yeni
 * deneme için beş turun bitmesini bekle.
 * DENEME: İlk ölçüm 40 ise 40, 8, 8, 40, 8 dizisini izle. İkinci 8 ile son 8 arasında ne
 * değişti?
 *
 * TASK 4 — JUST ONE GOAL
 * STORY: The ball is stuck on the line. Can PIKO remember this ball?
 * GOAL: Start the program with the sensor uncovered. PIKO should save the first light
 * reading from P2 in the variable bos.
 * Press A while the sensor is still uncovered. For each trial, PIKO should reset the score,
 * take five light readings and wait 500 ms after each one.
 * When the reading drops below half the first reading, PIKO should count one goal. To avoid
 * counting the same shadow twice, PIKO should wait until the light returns to at least three
 * quarters of the first reading before allowing another goal. Show the score after the fifth
 * round.
 * RULE: For topVar, 0 means ready and 1 means this ball was counted. Keep startup and the
 * button events. Only move the supplied blocks. Do not add, remove or copy blocks or change
 * values. Wait for all five rounds before starting again.
 * TEST: With an initial reading of 40, trace 40, 8, 8, 40, 8. What changed between the second
 * 8 and the final 8?
 */

let bos = 0
let isik = 0
let topVar = 0
let skor = 0
input.onButtonPressed(Button.A, function () {
    skor = 0
    for (let index = 0; index < 5; index++) {
        isik = pins.analogReadPin(AnalogPin.P2)
        topVar = 0
        if (isik < bos / 2) {
            if (topVar == 0) {
                topVar = 1
                skor += 1
            }
        } else if (isik >= bos * 3 / 4) {
            topVar = 0
        }
        basic.pause(500)
    }
    basic.showNumber(skor)
})
bos = pins.analogReadPin(AnalogPin.P2)
