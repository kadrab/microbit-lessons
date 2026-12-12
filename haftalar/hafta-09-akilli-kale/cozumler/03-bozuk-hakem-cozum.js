/*
 * GÖREV 3 — BOZUK HAKEM
 * HİKÂYE: Tribünler şaşkın. PİKO bir topa birkaç gol yazmış olabilir!
 * HEDEF: Sensörün önü açıkken programı başlat. PİKO, P2’den aldığı ilk ışık ölçümünü bos
 * değişkenine kaydetsin.
 * A’ya bastığında sayaç sıfırdan başlasın. PİKO ışığı beş kez ölçsün ve her ölçümden sonra
 * 500 ms beklesin.
 * Sonunda ekranda, bu beş ölçümden kaçının ilk değerin yarısından küçük olduğunu görmelisin.
 * KURAL: Başlangıcı ve düğme başlıklarını koru. Yalnız hazır blokları taşı. Blok ekleme,
 * silme, kopyalama veya değer değiştirme. Yeniden A’ya basmadan önce beş turun bitmesini
 * bekle.
 * DENEME: İlk ölçüm 40 olsun. 40, 8, 8, 40, 8 kaç karanlık ölçüm eder? Tek top beş tur
 * yerinde kalırsa kaç ölçüm, kaç gol vardır?
 *
 * TASK 3 — THE MIXED-UP REFEREE
 * STORY: The crowd is puzzled. Did PIKO award several goals for one ball?
 * GOAL: Start the program with the sensor uncovered. PIKO should save the first light
 * reading from P2 in the variable bos.
 * When you press A, the counter should start at zero. PIKO should take five light readings
 * and wait 500 ms after each one.
 * At the end, the screen should show how many of those five readings were less than half the
 * first reading.
 * RULE: Keep startup and the button events. Only move the supplied blocks. Do not add, remove
 * or copy blocks or change values. Wait for all five rounds to finish before tapping A again.
 * TEST: Start at 40. How many dark readings are in 40, 8, 8, 40, 8? If one ball stays put for
 * five rounds, how many dark readings and how many goals are there?
 */

let bos = 0
let isik = 0
let sayac = 0
input.onButtonPressed(Button.A, function () {
    sayac = 0
    for (let index = 0; index < 5; index++) {
        isik = pins.analogReadPin(AnalogPin.P2)
        if (isik < bos / 2) {
            sayac += 1
        }
        basic.pause(500)
    }
    basic.showNumber(sayac)
})
bos = pins.analogReadPin(AnalogPin.P2)
