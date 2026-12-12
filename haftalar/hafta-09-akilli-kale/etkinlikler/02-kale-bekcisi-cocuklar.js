/*
 * GÖREV 2 — KALE BEKÇİSİ
 * HİKÂYE: PİKO maçtan önce gölgeyi ve hakem düdüğünü ayrı ayrı deniyor.
 * HEDEF: Programı başlatırken ışık sensörünün önünü açık bırak. PİKO, P2’den aldığı ilk ışık
 * ölçümünü bos değişkenine kaydetsin.
 * A’ya bastığında PİKO ışığı yeniden ölçsün. Yeni değer ilk ölçümün yarısından küçükse
 * ekranda ✓, diğer durumlarda × görünsün.
 * B’ye bastığında P0’a bağlı hoparlörden tek bir bip sesi gelsin (440 Hz, 120 ms).
 * KURAL: V2’nin iç hoparlörünü kapatan ve P0’ı seçen bloklar sabit. Başlangıcı ve düğme
 * başlıklarını koru. Yalnız hazır blokları taşı. Blok ekleme, silme, kopyalama veya değer
 * değiştirme.
 * DENEME: İlk ölçüm 40 olsaydı 19 ve 20 için ne görürdün? Ses için hangi pinden sinyal
 * çıkıyor?
 *
 * TASK 2 — GOALKEEPER
 * STORY: PIKO tests the shadow and the referee’s whistle separately before the match.
 * GOAL: Start the program with the light sensor uncovered. PIKO should save the first
 * reading from P2 in the variable bos.
 * When you press A, PIKO should take a new reading. If it is less than half the first
 * reading, you should see ✓. Otherwise, you should see ×.
 * When you press B, the speaker connected to P0 should beep once (440 Hz, 120 ms).
 * RULE: Keep the blocks that mute the V2’s built-in speaker and select P0 in place. Keep
 * startup and the button events. Only move the supplied blocks. Do not add, remove or copy
 * blocks or change values.
 * TEST: With an initial reading of 40, what would you see at 19 and 20? Which pin sends the
 * sound signal?
 */

let bos = 0
let isik = 0
input.onButtonPressed(Button.A, function () {
    isik = pins.analogReadPin(AnalogPin.P2)
    if (isik < bos / 2) {
        basic.showIcon(IconNames.No)
    } else {
        basic.showIcon(IconNames.Yes)
    }
})
input.onButtonPressed(Button.B, function () {
    music.playTone(440, 120)
})
music.setBuiltInSpeakerEnabled(false)
pins.analogSetPitchPin(AnalogPin.P0)
bos = pins.analogReadPin(AnalogPin.P2)
