/*
 * GÖREV 1 — BİLET NUMARASI
 * HİKÂYE: Bilet gişesinde ekranda 3 yazıyor. Sıradaki kişi bir sonraki numarayı
 * alacak.
 * HEDEF: Başlangıçta 3 göster. A’ya her kısa basışta numarayı bir artır ve yeni
 * numarayı göster.
 * KURAL: Başlangıç ve düğme başlıklarını yerinde tut. Hazır blokları yalnızca
 * taşı. Blok ekleme, silme, çoğaltma veya değer değiştirme. Yeni düğmeye basmadan
 * önce turun bitmesini bekle.
 * DENEME: İki A basışıyla ekranda önce 4, sonra 5 görmelisin.
 *
 * TASK 1 — TICKET NUMBER
 * STORY: The ticket desk shows 3. The next visitor gets the next number.
 * GOAL: Start by showing 3. On each tap of A, increase the number by one and
 * display the new number.
 * RULE: Keep the startup and button headings in place. Only move the supplied
 * blocks. Do not add, delete, duplicate or change values. Wait for each run to
 * finish before pressing a button again.
 * TEST: Two taps of A should show 4, then 5.
 */

let sayac = 0

input.onButtonPressed(Button.A, function () {
    sayac += 1
    basic.showNumber(sayac)
})

sayac = 3
basic.showNumber(sayac)
