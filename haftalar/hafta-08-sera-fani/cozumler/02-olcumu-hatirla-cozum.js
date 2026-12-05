/*
 * GÖREV 2 — ÖLÇÜMÜ HATIRLA
 * HİKÂYE: PİKO seranın ilk ölçümünü defterine yazıyor. Arkadaşı aynı sayıyı tekrar duymak
 * istiyor.
 * HEDEF: Fan kapalı kalsın. A’ya basınca P1’den yeni bir ham sayı oku, olcum içine kaydet ve
 * göster. B son kaydı göstersin. İlk A’dan önce B, 0 göstersin.
 * KURAL: Başlangıcı ve düğme başlıklarını koru. Yalnız hazır blokları taşı. Ekleme, silme,
 * kopyalama veya değer değiştirme.
 * DENEME: A’daki sayıyı not et. Sensörü hafifçe ısıt, sonra B’ye bas. B yine aynı sayıyı mı
 * gösterdi? Yeni ölçümü A ile al.
 *
 * TASK 2 — REMEMBER THE READING
 * STORY: PIKO records the first greenhouse reading. A friend wants to hear the same number
 * again.
 * GOAL: Keep the fan off. When A is pressed, take a fresh raw reading from P1, store it in olcum
 * and display it. B shows the stored number. Before the first A, B shows 0.
 * RULE: Keep startup and the button events. Only move the supplied blocks. Do not add, delete or
 * copy blocks or change values.
 * TEST: Write down the number from A. Gently warm the sensor, then press B. Does B still show
 * that number? Take a new reading with A.
 */

let olcum = 0
input.onButtonPressed(Button.A, function () {
    olcum = pins.analogReadPin(AnalogPin.P1)
    basic.showNumber(olcum)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(olcum)
})
pins.digitalWritePin(DigitalPin.P0, 0)
olcum = 0
