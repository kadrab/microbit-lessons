/*
 * GÖREV 3 — SICAK MI?
 * HİKÂYE: PİKO, seranın açılış ölçümüne göre bir sıcaklık işareti hazırlıyor.
 * HEDEF: Açılışta sensöre dokunma. P1’den odayı bir kez ölç ve referans olarak sakla. A bir yeni
 * ham ölçüm alıp sayısını göstersin. Ölçüm referanstan en az 20 birim yüksekse ✓, diğer durumda
 * × göster. Fan kapalı kalsın.
 * KURAL: Başlangıcı ve düğme başlıklarını koru. Yalnız hazır blokları taşı. Ekleme, silme,
 * kopyalama veya değer değiştirme.
 * DENEME: Referans 500 olsaydı 519 ve 520 için hangi işaretler görünürdü? Kendi referansın
 * farklı olabilir.
 *
 * TASK 3 — IS IT WARM?
 * STORY: PIKO makes a warmth indicator using the greenhouse reading at startup.
 * GOAL: Leave the sensor untouched at startup. Read the room once on P1 and store it as
 * referans. A takes one new raw reading and displays the number. Show ✓ if the reading is at
 * least 20 units above the reference, or × otherwise. Keep the fan off.
 * RULE: Keep startup and the button events. Only move the supplied blocks. Do not add, delete or
 * copy blocks or change values.
 * TEST: If the reference were 500, which symbols would 519 and 520 produce? Your own reference
 * may differ.
 */

let referans = 0
let olcum = 0
input.onButtonPressed(Button.A, function () {
    olcum = pins.analogReadPin(AnalogPin.P1)
    basic.showNumber(olcum)
    if (olcum >= referans + 20) {
        basic.showIcon(IconNames.Yes)
    } else {
        basic.showIcon(IconNames.No)
    }
})
pins.digitalWritePin(DigitalPin.P0, 0)
referans = pins.analogReadPin(AnalogPin.P1)
