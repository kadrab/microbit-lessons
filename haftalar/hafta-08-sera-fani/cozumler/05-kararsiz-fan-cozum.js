/*
 * GÖREV 5 — KARARSIZ FAN
 * HİKÂYE: Biraz önce fan eşikte sık sık açılıp kapanıyordu. PİKO şimdi iki sınır kullanıyor.
 * HEDEF: Fan kapalı başlasın. Açılışta oda ölçümünü referans al. A ile beş tur yap. Her turda
 * P1’i yeniden oku. Referans + 20 ve üstünde fanı aç. Referans + 10 ve altında kapat. İkisinin
 * arasında yeni komut verme. Tur sonunda 1 saniye bekle. Beşinci beklemeden sonra kapat.
 * KURAL: Başlangıcı ve düğme başlıklarını koru. Yalnız hazır blokları taşı. Ekleme, silme,
 * kopyalama veya değer değiştirme. A’nın sonundaki kapatma bloğu sabit. Yeni deneme için nöbetin
 * bitmesini bekle.
 * DENEME: Referans 500 ise 515, 520, 515, 510, 515 sırasını izle. Üç kez aynı 515 geldi. Üçünde
 * de fan aynı durumda mı?
 *
 * TASK 5 — THE INDECISIVE FAN
 * STORY: The fan used to switch back and forth near its threshold. PIKO now uses two boundaries.
 * GOAL: Start with the fan off. Store the room reading as the reference at startup. Tap A for
 * five rounds. Read P1 afresh each round. At or above reference + 20 turn on. At or below
 * reference + 10 turn off. Between them send no new command. Wait 1 second at the end of each
 * round. Switch off after the fifth wait.
 * RULE: Keep startup and the button events. Only move the supplied blocks. Do not add, delete or
 * copy blocks or change values. Keep the OFF block at the end of A. Wait for the watch to finish
 * before the next test.
 * TEST: For a reference of 500, trace 515, 520, 515, 510, 515. The same 515 occurs three times.
 * Is the fan in the same state each time?
 */

let referans = 0
let olcum = 0
input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 5; index++) {
        olcum = pins.analogReadPin(AnalogPin.P1)
        if (olcum >= referans + 20) {
            pins.digitalWritePin(DigitalPin.P0, 1)
        } else if (olcum <= referans + 10) {
            pins.digitalWritePin(DigitalPin.P0, 0)
        }
        basic.pause(1000)
    }
    pins.digitalWritePin(DigitalPin.P0, 0)
})
pins.digitalWritePin(DigitalPin.P0, 0)
referans = pins.analogReadPin(AnalogPin.P1)
