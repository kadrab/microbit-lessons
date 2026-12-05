/*
 * GÖREV 3 — YILDIZ BİLETİ
 * HİKÂYE: Biletinde 5 veya 6 yazan ziyaretçi bir yıldız kazanır.
 * HEDEF: 0 ile başla. A, 1–6 arasında bir sayı seçip bilete yazar ve gösterir. B,
 * aynı sayı en az 5 ise EVET (✓), diğer durumda HAYIR (×) göstersin. B’de yeniden
 * çekiliş yapma.
 * KURAL: Başlangıç ve düğme başlıklarını yerinde tut. Hazır blokları yalnızca
 * taşı. Blok ekleme, silme, çoğaltma veya değer değiştirme. Yeni düğmeye basmadan
 * önce turun bitmesini bekle.
 * DENEME: İlk A’dan önce B ile × gör. Kâğıtta 4 ve 5 için B’yi tahmin et. Aynı
 * bilete iki kez bak.
 *
 * TASK 3 — STAR TICKET
 * STORY: A visitor with 5 or 6 on the ticket earns a star.
 * GOAL: Start at 0. A draws one number from 1–6, stores it on the ticket and
 * shows it. B shows YES (✓) for a stored number of at least 5 or NO (×)
 * otherwise. B must use the same ticket.
 * RULE: Keep the startup and button headings in place. Only move the supplied
 * blocks. Do not add, delete, duplicate or change values. Wait for each run to
 * finish before pressing a button again.
 * TEST: Before the first A, B should show ×. Predict B on paper for 4 and 5.
 * Check the same ticket twice.
 */

let bilet = 0

input.onButtonPressed(Button.A, function () {
    bilet = randint(1, 6)
    basic.showNumber(bilet)
})

input.onButtonPressed(Button.B, function () {
    if (bilet >= 5) {
        basic.showIcon(IconNames.Yes)
    } else {
        basic.showIcon(IconNames.No)
    }
})

bilet = 0
