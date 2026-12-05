/*
 * GÖREV 10 — SERANIN NÖBET GÜNLÜĞÜ
 * HİKÂYE: Gece nöbetçisi hem fanı yönetiyor hem de kaç ölçümün üst sınıra
 * ulaştığını not ediyor.
 * HEDEF: Başta fanı (P0) kapat. P1’den oda referansını bir kez al; sıcak ölçüm
 * sayısı 0 olsun. A ile dört turluk yeni bir sayım başlat. Her turda P1’i bir kez
 * oku. Referans + 20 veya üstünde fanı aç ve sıcak ölçüm sayısını bir artır.
 * Referans + 10 veya altında kapat. Arada fan önceki durumunu korusun. Her tur
 * 1000 ms bekle. Sonda fanı kapat ve sıcak ölçüm sayısını göster. B son sayımı
 * yeniden gösterir.
 * KURAL: Blokları kendin seç. P0’da röle, P1’de dış sensör olsun. B’de ölçüm
 * yapma. Yeni düğmeye basmadan önce turun bitmesini bekle.
 * DENEME: Referans 500 için 515, 520, 515, 510’u izle. Fan
 * kapalı/açık/açık/kapalı; sayım 1. Bir sonraki A sayımı sıfırdan başlatır.
 *
 * TASK 10 — GREENHOUSE WATCH LOG
 * STORY: The night keeper controls the fan and records how many readings reached
 * the upper threshold.
 * GOAL: Start with fan P0 off. Take one room reference from P1 and start the warm
 * count at 0. A begins a fresh four-round count. Read P1 once per round. At or
 * above reference + 20, turn on the fan and count one warm reading. At or below
 * reference + 10, turn it off. In between, keep its previous state. Wait 1000 ms
 * each round. At the end switch off and show the warm count. B shows that count
 * again.
 * RULE: Choose your own blocks. Connect the relay to P0 and the external sensor
 * to P1. B takes no reading. Wait for each run to finish before pressing a button
 * again.
 * TEST: With reference 500, trace 515, 520, 515, 510. Fan off/on/on/off; count 1.
 * The next A starts its count from zero.
 */

let referans = 0
let olcum = 0
let sayac = 0

input.onButtonPressed(Button.A, function () {
    sayac = 0
    for (let index = 0; index < 4; index++) {
        olcum = pins.analogReadPin(AnalogPin.P1)
        if (olcum >= referans + 20) {
            pins.digitalWritePin(DigitalPin.P0, 1)
            sayac += 1
        } else if (olcum <= referans + 10) {
            pins.digitalWritePin(DigitalPin.P0, 0)
        }
        basic.pause(1000)
    }
    pins.digitalWritePin(DigitalPin.P0, 0)
    basic.showNumber(sayac)
})

input.onButtonPressed(Button.B, function () {
    basic.showNumber(sayac)
})

pins.digitalWritePin(DigitalPin.P0, 0)
referans = pins.analogReadPin(AnalogPin.P1)
sayac = 0
