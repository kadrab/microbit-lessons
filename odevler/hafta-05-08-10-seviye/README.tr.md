# 5–8. haftaların tekrarı · Panayırdan seraya

[English](README.md) · [Eğitmen rehberi](INSTRUCTOR.tr.md)

PİKO sabah bilet gişesinde çalışıyor, öğleden sonra tren makasını değiştiriyor ve akşam seraya bakıyor. **8–12 yaş aralığındaki çocuklar** on bulmacada şu sorunun peşine düşüyor: “Hangi bilgi saklanmalı, hangisi yeniden alınmalı?” Son görevde çocuklar kendi sera programlarını kuruyor. Bu paket 8. haftanın altıncı görevi olan haftalık ev ödevine ek bir dört hafta tekrarıdır.

## Çalışmaya başlarken

1. [Çocuk ZIP’ini](paketler/hafta-05-08-cocuklar.zip) çıkarın. Her görev için ayrı bir [MakeCode projesi](https://makecode.microbit.org/?lang=tr) açın. JavaScript sekmesindeki kodun tümünü etkinlik dosyasının içeriğiyle değiştirin ve Bloklar’a geçin. Türkçe ve İngilizce görev kartını köşeye sürükleyerek çalışma alanını açabilirsiniz.
2. 01–09’da olay başlıklarını yerinde tutun. Yalnızca ekrandaki parçaları taşıyın. Blok eklemek, silmek, çoğaltmak veya sabitleri değiştirmek gerekmiyor. 10’da yalnızca görev kartı var. Bu kez araç kutusundan blokları çocuklar seçsin.
3. Her düğmeye bir kez kısa basıp bırakın. Devam eden gösteri veya sayım bitsin. İki çocuk sırayla “tahmin eden” ve “blokları taşıyan” olsun. Karar vermeden önce birinin tahminini diğeri kâğıtta test etsin.
4. Bir oturuşta yaklaşık 20–30 dakika ve 2–3 görev planlayın. Servo ve fanı ayrı oturumlarda kurabilirsiniz. [Çocuk kaynakları](etkinlikler/) ile [çözüm kaynakları](cozumler/) ayrı klasörlerdedir. [Çözümlerin ZIP’i](paketler/hafta-05-08-cozumler.zip) yetişkinde kalabilir. Her iki ZIP’in `gorseller/` klasöründe çevrimdışı açabileceğiniz beş çizim vardır.

## Görevler

| Görev | Çocuk ne yapacak? |
|---|---|
| [01 · Bilet numarası](etkinlikler/01-bilet-numarasi-cocuklar.js) | 3’ten başlayan bilet numarası A ile ilerler. |
| [02 · Vardiya defteri](etkinlikler/02-vardiya-defteri-cocuklar.js) | A, ziyaretçiyi sessizce sayar. B raporu gösterir ve yeni vardiyayı başlatır. |
| [03 · Yıldız bileti](etkinlikler/03-yildiz-bileti-cocuklar.js) | A bilet çeker. B, saklanan biletin yıldız kazanıp kazanmadığını söyler. |
| [04 · Kapanış davulu](etkinlikler/04-davulcu-cocuklar.js) | İki ayrı atış yap. Yalnız son atış kapanış işaretini belirlesin. |
| [05 · Makasçı](etkinlikler/05-makasci-cocuklar.js) | Tek bir zar sonucu makasın yönünü seçsin. B, oku ortaya getirsin. |
| [06 · Posta treni](etkinlikler/06-posta-treni-cocuklar.js) | İki biletle iki durak seç. Peronlar arasında ortaya dön. B, son bileti hatırlasın. |
| [07 · İzcinin iki notu](etkinlikler/07-izci-notu-cocuklar.js) | İlk ölçümü sakla. Sonraki ölçümün ondan ne kadar farklı olduğunu göster. |
| [08 · Sıcak ölçüm sayımı](etkinlikler/08-sicak-sayimi-cocuklar.js) | Üç ölçümden kaçının sıcaklık sınırına ulaştığını say. |
| [09 · Rüzgâr vuruşları](etkinlikler/09-ruzgar-vurusu-cocuklar.js) | Üç ölçüm al. Her sıcak ölçüm 600 ms’lik bir esinti başlatsın. |
| [10 · Seranın nöbet günlüğü](etkinlikler/10-sera-gunlugu-cocuklar.js) | Dört ölçüm ve iki eşikle fanı yönet. Kaç ölçümün sıcak sayıldığını raporla. |

## Hangi düzenek ne zaman kullanılır?

**01–04 · Ekran.** MakeCode simülatörü yeterli. Atılan zar bazen bir öncekiyle aynı sayıyı verir. İki ayrı atışı sınamak için kâğıtta sonuçları siz seçebilirsiniz.

**05–06 · Servo.** Bir micro:bit, USB veri kablosu, üç telli konum servosu, servoya uygun ayrı besleme ve hafif kâğıt ok kullanın. Bir yetişkin enerjiyi kesip P0’ı sinyale, harici artıyı servonun beslemesine, eksi ucu servo ve micro:bit ile ortak GND’ye bağlasın. Bu düzenekte micro:bit’in 3V halkası boş kalır. Etiketleri okun gerçekten ulaştığı 45°, 90° ve 135° konumlarına yerleştirin. Dilerseniz biri komutu okurken diğeri kâğıt oku elle oynatsın. [Servo bağlantısı](../../haftalar/hafta-07-sans-tabelasi/gorseller/01-baglanti.png) · [Duraklar](../../haftalar/hafta-07-sans-tabelasi/gorseller/03-duraklar.png)

**07–08 · Yalnız sensör.** USB’yi, servo beslemesini ve motor pilini ayırın. P0’daki servoyu sökün. Sensör kartının ortadaki termometre çıkışını P1’e, 3V ve GND’sini micro:bit üzerindeki aynı adlı uçlara bağlayın. Pervane ve röle bu iki görevde kullanılmaz. Kart oda sıcaklığındayken başlatın. Kod 0–1023 aralığındaki ham sayıyı okur. Sensörü parmakla hafifçe ısıtınca sayı yükselir. 10 ve 20 sayıları ham ölçüm farkıdır. [Sensör uçları](../../haftalar/hafta-08-sera-fani/gorseller/02-sera-duzenegi.png)

**09–10 · Sensör ve fan.** Bir yetişkin güç kesikken sensör bağlantısını koruyup P0’ı rölenin IN ucuna, röle GND’yi sensör kartının diğer GND ucuna bağlasın. Motor ayrı tek AA pil devresindedir. Pil yuvasının eksi ucu OUT−’ye, OUT+ motorun bir ucuna, diğer motor ucu pil yuvasının artısına gider. Motoru sabitleyin ve pervanenin etrafını açık bırakın. Düzelttiğiniz kodu önce karta yükleyin, gücü kesip bağlantıyı kontrol edin, sonra denemeye başlayın. Seranın fanı P0’ı kullanırken servo sökülmüş olmalı. [Motor devresi](../../haftalar/hafta-08-sera-fani/gorseller/01-motor.png) · [Tam düzenek](../../haftalar/hafta-08-sera-fani/gorseller/02-sera-duzenegi.png) · [Karar haritası](../../haftalar/hafta-08-sera-fani/gorseller/03-karar-haritasi.png) · [Üretici kılavuzu, proje 6](https://monkmakes.com/downloads/mb_kit_instructions.pdf)

Gerçek kart için MakeCode’da **İndir**’i seçin. Dosya inerse `.hex` dosyasını **MICROBIT** sürücüsüne kopyalayın. Kartı kullanmadan da ilerleyebilirsiniz. Bir çocuk rehberdeki sensör sayılarını sırayla okurken diğeri fan için “açık/kapalı” kartını çevirsin. [Karta aktarım](https://microbit.org/get-started/user-guide/transfer-code-to-the-microbit/)

## Tekrarlanan haftalar

[05 · Hafıza ve sayaç](../../haftalar/hafta-05-robotun-hafizasi/README.tr.md) · [06 · Rastgele sayılar](../../haftalar/hafta-06-sans-makinesi/README.tr.md) · [07 · Servo ve üç durak](../../haftalar/hafta-07-sans-tabelasi/README.tr.md) · [08 · Ham ölçüm ve fan](../../haftalar/hafta-08-sera-fani/README.tr.md)
