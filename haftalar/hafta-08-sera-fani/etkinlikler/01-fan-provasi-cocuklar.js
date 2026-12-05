/*
 * GÖREV 1 — FAN PROVASI
 * HİKÂYE: Sera açılmadan önce PİKO kısa bir rüzgâr provası yapıyor.
 * HEDEF: Fan kapalı başlasın. A’ya bir kez bas. Fan hemen çalışsın, 1 saniye sonra dursun.
 * KURAL: Başlangıcı ve düğme başlıklarını koru. Yalnız hazır blokları taşı. Ekleme, silme,
 * kopyalama veya değer değiştirme. A’nın sonundaki kapatma bloğu yerinde kalsın.
 * DENEME: P0’da 1 çalıştırır, 0 kapatır. Beklerken fan hangi komutu hatırlamalı? Durunca A ile
 * yeniden dene.
 *
 * TASK 1 — FAN REHEARSAL
 * STORY: Before the greenhouse opens, PIKO rehearses a short gust of wind.
 * GOAL: Start with the fan off. Tap A once. The fan should start immediately and switch off
 * after 1 second.
 * RULE: Keep startup and the button events. Only move the supplied blocks. Do not add, delete or
 * copy blocks or change values. Keep the OFF block at the end of A.
 * TEST: On P0, 1 turns the fan on and 0 turns it off. Which command should the fan remember
 * during the wait? When it stops, try A again.
 */

input.onButtonPressed(Button.A, function () {
    basic.pause(1000)
    pins.digitalWritePin(DigitalPin.P0, 1)
    pins.digitalWritePin(DigitalPin.P0, 0)
})
pins.digitalWritePin(DigitalPin.P0, 0)
