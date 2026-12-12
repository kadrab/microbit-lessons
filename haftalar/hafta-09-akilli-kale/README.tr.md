# 9. hafta · PİKO’nun Akıllı Gol Makinesi

[English](README.md) · [Eğitmen rehberi ve sonraki haftaların planı](INSTRUCTOR.tr.md) · [Etkileşimli masa kartı](atolye.html)

PİKO kaleye beş kez bakıp beş gol yazmış. Tribündeki çocuklar tek bir top gördüklerine emin. Bu maçta iki kişilik hakem ekibi hem kabloları hem de PİKO’nun hafızasını kontrol edecek.

**8–12 yaş aralığındaki çocuklar** için beş sınıf bulmacası ve bir bağımsız ödev. Çocuklar düğmeleri, değişkenleri, koşulları, döngüleri ve önceki haftanın iki eşiğini kullanır. Bu haftanın yeni fikri **durum**. `topVar` ile program, gördüğü gölgeyi daha önce sayıp saymadığını hatırlar.

[Çocuk ZIP’i](paketler/hafta-09-cocuklar.zip) · [Çözüm ZIP’i](paketler/hafta-09-cozumler.zip) · [Görev klasörü](etkinlikler/) · [Çözüm klasörü](cozumler/)

## Masayı kurun

Her takım için bir micro:bit V2, USB veri kablosu, MonkMakes sensör kartı, kitin hoparlörü ve altı krokodil kablosu hazırlayın. İlk denemede gölge yapmak için bir parça karton yeter. Maket için ayrıca bir kutu, bant, küçük bir top ve sabit bir el feneri kullanın. Üretici kiti yetişkin yardımıyla 10 yaş ve üzeri için tanımlıyor. Daha küçük çocuklarla kesimi, kablolamayı ve güç bağlantısını yetişkin üstlensin. [Kit kılavuzu, s. 4 ve 26](https://monkmakes.com/downloads/mb_kit_instructions.pdf#page=26) · [Üreticinin yaş bilgisi](https://monkmakes.com/mb_kit)

ZIP’i klasöre çıkarın. `atolye.html` ve `gorseller/` yan yana kalsın. Her görev için numaralı çocuk dosyasını bir metin düzenleyicide açın. Yorum dahil tamamını yeni bir [MakeCode projesinin](https://makecode.microbit.org/?lang=tr) JavaScript alanına yapıştırıp **Bloklar**’a geçin. İki dilli görev kartını kenara taşıyabilirsiniz. Programı karta aktarmak için **İndir**’i kullanın.

**Kablo değiştirirken güç kapalı olsun.** Önce önceki haftanın pilini ve USB’yi ayırıp eski devreyi sökün. Düzeltilmiş 01’i yalnızca USB bağlıyken yükleyin. USB’yi çıkarın, üç klipsi bağlayın, bir yetişkin uçları kontrol ettikten sonra yeniden takın. 3V ile GND’yi ayrı tutun. 02’ye geçerken programı yükleyip USB’yi çıkarın, hoparlörü ekleyin. Her açılışta kaleyi boş bırakın. [micro:bit kullanım bilgisi](https://microbit.org/get-started/user-guide/safety/)

### İlk üç kablo · Işığın girişi

![micro:bit 3V ve GND ile sensörü besliyor. Güneş simgesindeki çıkış P2’ye gidiyor.](gorseller/01-isik-sensoru.png)

**3V** sensör kartını besler. **GND** ortak dönüş yolu ve gerilimi ölçtüğümüz referanstır. **P2**, güneş işaretinin üstündeki sağ deliğe bağlanır. Gölge yapmak için işaretin altındaki küçük algılayıcıyı örtün. Işık azalınca gerilim ve P2’nin okuduğu sayı düşer. 01’de P0 ve P1 boş kalır. [Sensör kartı, s. 4](https://monkmakes.com/downloads/instructions_mb_sensor.pdf#page=4)

### Altı kablo · Sesin çıkışı

![Sensörün diğer 3V ve GND çifti hoparlörü besliyor. P0 hoparlörün IN ucuna gidiyor.](gorseller/02-hoparlor.png)

Sensörün diğer **3V** ucunu hoparlör **3V**’una, diğer **GND** ucunu hoparlör **GND**’sine bağlayın. **P0 → IN** ses sinyalini taşır. P1 boş kalır. Sesli görevlerde V2’nin iç hoparlörü kapalıdır. Böylece çocuklar 02’de B’ye bastıklarında harici hoparlörün çalışmasını sınar. [MakeCode ses çıkışı](https://makecode.microbit.org/reference/music/set-built-in-speaker-enabled)

### Karton kale · Gölgeyi yakalayın

![Karton kalede fener ve algılayıcı karşılıklı duruyor. Top ışığın önünden geçiyor.](gorseller/03-karton-kale.png)

Maket resmi ışığın yolunu gösterir. Klipsler için üstteki iki çizimi izleyin. Feneri ve güneş simgesinin altındaki algılayıcıyı iki yanda, topun merkezinin yüksekliğinde karşılıklı sabitleyin. 01’de kaleyi boşken ve top ışığı kapatırken ölçün. Gölgedeki sayı, boş değerin yarısından küçük olmalı. Top çekildiğinde sayı ilk değerin en az dörtte üçüne dönmeli. Önce kartonla yavaşça deneyin. Topu her seferinde tek yönde geçirip yandan alın.

## Görevler

01–05’te yalnızca hazır parçaları taşıyın. Olay başlıkları, sabit ses ayarları, blok sayıları ve değerler korunsun. 06’da yalnızca görev kartı var. Her görevde biri davranışı tahmin etsin, diğeri kodu ve kabloyu izlesin. Sonra rol değiştirin.

| Görev | Çocuklara söyleyin | Dosyalar |
|---|---|---|
| 01 · Işık dedektifi | A yeni ölçümü kaydetsin ve göstersin. B son kaydı göstersin. Arada ışığı kesince hangi düğme değişikliği fark eder? | [Çocuk](etkinlikler/01-isik-dedektifi-cocuklar.js) · [Çözüm](cozumler/01-isik-dedektifi-cozum.js) |
| 02 · Kale bekçisi | A ile gölgeyi, B ile düdüğü sınayın. Işık boş değerin yarısından azsa ✓, diğer durumlarda × görünsün. | [Çocuk](etkinlikler/02-kale-bekcisi-cocuklar.js) · [Çözüm](cozumler/02-kale-bekcisi-cozum.js) |
| 03 · Bozuk hakem | A ile beş yeni ölçüm alın. Her ölçümden sonra yarım saniye bekleyin. Kaçı karanlıktı? Tek top beş kez görülebilir mi? | [Çocuk](etkinlikler/03-bozuk-hakem-cocuklar.js) · [Çözüm](cozumler/03-bozuk-hakem-cozum.js) |
| 04 · Tek gol | Aynı beş turda yalnızca yeni girişleri sayın. Işık yeterince geri gelince sıradaki gole hazır olun. | [Çocuk](etkinlikler/04-tek-gol-cocuklar.js) · [Çözüm](cozumler/04-tek-gol-cozum.js) |
| 05 · Kupa maçı | PİKO kendiliğinden nöbete başlasın. Her golde skoru göstersin ve bir bip çalsın. Üçüncü golde kupa kalsın. | [Çocuk](etkinlikler/05-kupa-maci-cocuklar.js) · [Çözüm](cozumler/05-kupa-maci-cozum.js) |
| 06 · Maçın hakemi · Ödev | 05’i kendiniz kurun. Kale boşken A yeni maç başlatsın. B skoru göstersin ve bitmiş maçta kupayı geri getirsin. | [Çocuk](etkinlikler/06-macin-hakemi-cocuklar.js) · [Çözüm](cozumler/06-macin-hakemi-cozum.js) |

## Önce tahmin edin

Boş ölçüm 40 ise **40 → 8 → 8 → 40 → 8** için önce karanlık ölçümleri, sonra golleri sayın. 05’in düdüğü kaç kez çalacak? [Masa kartında deneyin](atolye.html#lab). Çizimi tahminden sonra açın.

<details>
<summary>Ölçümden düdüğe kadar adım adım izle</summary>

![P2 ölçümleri, topVar, toplam gol ve P0 ses komutu](gorseller/04-sinyal-akisi.png)

</details>

Bir sonraki maçta ikinci micro:bit uzaktaki tabelayı yönetecek. Çocuklar hangi bilginin radyo ile gideceğini ve her kartın enerjiyi nereden alacağını ayrı ayrı çizsin. [10–14. haftaların planı](INSTRUCTOR.tr.md#sonraki-haftalar)
