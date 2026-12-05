/*
 * GÖREV 4 — BEŞ NÖBET
 * HİKÂYE: PİKO’nun nöbeti beş tur sürüyor. Oda bu sırada ısınabilir veya serinleyebilir.
 * HEDEF: Fan kapalı başlasın. Dokunulmamış sensörden açılışta referans al. A ile beş tur başlat.
 * Her tur P1’i yeniden oku. Ölçüm referans + 20 veya üstündeyse P0 ile fanı aç, altındaysa
 * kapat. Her karardan sonra 1 saniye bekle. Beşinci beklemeden sonra fanı kapat.
 * KURAL: Başlangıcı ve düğme başlıklarını koru. Yalnız hazır blokları taşı. Ekleme, silme,
 * kopyalama veya değer değiştirme. A’nın sonundaki kapatma bloğunu koru. Yeni nöbeti önceki
 * bitince başlat.
 * DENEME: Referans 500 iken 519, 520, 519, 520, 520 gelse her tur fan ne yapar? Son beklemeden
 * sonra ne olur?
 *
 * TASK 4 — FIVE WATCHES
 * STORY: PIKO is on watch for five rounds. The room could warm up or cool down during the watch.
 * GOAL: Start with the fan off. Take a reference from the untouched sensor at startup. Tap A for
 * five rounds. Read P1 afresh each round. Turn the fan on using P0 at or above reference + 20,
 * or off below it. Wait 1 second after each decision. Switch the fan off after the fifth wait.
 * RULE: Keep startup and the button events. Only move the supplied blocks. Do not add, delete or
 * copy blocks or change values. Keep the OFF block at the end of A. Finish one watch before
 * starting another.
 * TEST: With a reference of 500 and readings of 519, 520, 519, 520, 520, what happens each
 * round? What happens after the final wait?
 */

let referans = 0
let olcum = 0
input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 5; index++) {
        olcum = pins.analogReadPin(AnalogPin.P1)
        if (olcum >= referans + 20) {
            pins.digitalWritePin(DigitalPin.P0, 1)
        } else {
            pins.digitalWritePin(DigitalPin.P0, 0)
        }
        basic.pause(1000)
    }
    pins.digitalWritePin(DigitalPin.P0, 0)
})
pins.digitalWritePin(DigitalPin.P0, 0)
referans = pins.analogReadPin(AnalogPin.P1)
