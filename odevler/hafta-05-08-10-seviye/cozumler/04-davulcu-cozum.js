/*
 * GÖREV 4 — KAPANIŞ DAVULU
 * HİKÂYE: Davulcu iki çekilişin ardından son sayıya göre bir işaret verir.
 * HEDEF: A’ya bir kez bas. İki turda birer zar at, çıkan sayıyı sakla, göster,
 * ekranı sil ve 500 ms bekle. İki tur bittikten sonra yalnız son sayı 6 ise kalp,
 * değilse küçük elmas göster.
 * KURAL: Başlangıç ve düğme başlıklarını yerinde tut. Hazır blokları yalnızca
 * taşı. Blok ekleme, silme, çoğaltma veya değer değiştirme. Yeni düğmeye basmadan
 * önce turun bitmesini bekle.
 * DENEME: Örneğin 6, 2 gelse küçük elmas; 2, 6 gelse kalp görürsün. Tekrarlanan
 * atışlar da geçerli.
 *
 * TASK 4 — CLOSING DRUM
 * STORY: The drummer gives a signal based on the last of two draws.
 * GOAL: Tap A once. In each of two rounds, roll a die, store and show its value,
 * clear the display and wait 500 ms. After both rounds show one heart if the last
 * value is 6, or a small diamond otherwise.
 * RULE: Keep the startup and button headings in place. Only move the supplied
 * blocks. Do not add, delete, duplicate or change values. Wait for each run to
 * finish before pressing a button again.
 * TEST: For example, 6 then 2 ends with a small diamond; 2 then 6 ends with a
 * heart. Repeated rolls are possible.
 */

let bilet = 0

input.onButtonPressed(Button.A, function () {
    for (let index = 0; index < 2; index++) {
        bilet = randint(1, 6)
        basic.showNumber(bilet)
        basic.clearScreen()
        basic.pause(500)
    }
    if (bilet == 6) {
        basic.showIcon(IconNames.Heart)
    } else {
        basic.showIcon(IconNames.SmallDiamond)
    }
})

bilet = 0
