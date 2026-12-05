# 8. hafta · PİKO’nun Sera Fanı

[İngilizce sürüm](README.md) · [Eğitmen rehberi](INSTRUCTOR.tr.md) · [Görselli masa kartını aç](atolye.html)

PİKO’nun serasına bir fan kuruyoruz. Geçen haftaki servo verilen açıya gidiyordu. Bu hafta dışarıdaki sensör bir sayı verecek, çocuklar da bu sayıyla fanın ne zaman çalışacağına karar verecek. Dersin sonunda aynı ölçümün bazen çalışan, bazen duran bir fana denk gelebileceğini açıklayacaklar.

Sınıfta 8–12 yaş aralığındaki çocuklar için beş blok bulmacası var. 6. görev bağımsız ev ödevi. Eşlerden biri tahmin etsin, diğeri bağlantıyı veya blokları izlesin. Her görevden sonra rolleri değiştirin.

[Çocuk ZIP’i](paketler/hafta-08-cocuklar.zip) · [Çözüm ZIP’i](paketler/hafta-08-cozumler.zip) · [5–8. hafta için ayrı 10 görevli tekrar](../../odevler/hafta-05-08-10-seviye/README.tr.md)

## Masayı kurun

Masa başına bir micro:bit ve USB veri kablosu, kitin sensör kartı, röle kartı, krokodil kabloları, motor, pervane, tekli AA pil yuvası ve **bir adet 1,5 V AA pil** hazırlayın. AA pil kutudan çıkmıyor. İlk görev yalnızca motor ve röle kısmını kullanır. Üretici kit için yetişkin yardımıyla 10 yaştan itibaren kullanım belirtiyor. Daha küçük çocuklarla yetişkin fiziksel düzeneği kurup işletir, çocuklar kodu düzenler ve sonucu gözler. [SAMM](https://market.samm.com/micro-bit-elektronik-baslangic-kiti)

![Masa 1. USB ile beslenen micro:bit, röle ve ayrı AA pil devresindeki motor](gorseller/01-motor.png)

USB’yi çıkarın, AA pili yuvasından alın. Önceki servo takılıysa sökün. Karta yalnızca USB bağlıyken düzelttiğiniz 01’i yükleyin (ders öncesi masa kontrolünde eğitmen çözümünü kullanabilirsiniz). Sonra USB’yi çıkarın. Rölenin **IN** ucunu micro:bit **P0**’a, rölenin **GND** ucunu micro:bit **GND**’ye bağlayın. Çizimdeki üç kabloyu izleyerek motor için kapalı bir yol kurun. **AA artı → motor ②**, **motor ① → röle OUT+**, **röle OUT− → AA eksi**. Motoru sabitleyin. Pervanenin çevresini boş bırakın. Bağlantıları kontrol ettikten sonra USB ve pili takın.

![Masa 2. Sıcaklık sensörü P1’de, röle girişi P0’da ve motor kendi pil devresinde](gorseller/02-sera-duzenegi.png)

İkinci düzeneğe geçerken USB’yi ve pili yeniden çıkarın. micro:bit **3V → sensör 3V**, **GND → sensör GND**, **P1 → üst ortadaki termometre deliği**. Röle için **P0 → IN** devam eder. Röle GND’sini sensörün boş GND deliğine bağladığınızda iki kart ortak GND kullanır. Ayrı AA motor devresi aynı kalır.

## MakeCode’u açın

ZIP’i açın. Çocuğun görev numarasına ait `.js` dosyasının tamamını kopyalayın. MakeCode’da yeni proje açıp **JavaScript** görünümünün içeriğini değiştirin ve **Bloklar**’a geçin. Başta iki dilli görev baloncuğu bulunur. 01–05’te yalnızca ekrandaki blokları taşıyın. Değer değiştirmeyin, blok eklemeyin, silmeyin veya çoğaltmayın. 06’da yalnızca görev kartı gelir. Fiziksel denemede programı MakeCode’un **İndir** düğmesiyle karta yükleyin. [MakeCode](https://makecode.microbit.org/?lang=tr)

## Altı görev

| Görev | Çocuklara söyle | Dosyalar |
|---|---|---|
| 01 **Fan provası** | A’ya basınca fan hemen çalışsın, bir saniye sonra dursun. Beklemeyi nereye koyarsın? | [Çocuk](etkinlikler/01-fan-provasi-cocuklar.js) · [Çözüm](cozumler/01-fan-provasi-cozum.js) |
| 02 **Ölçümü hatırla** | A yeni bir ölçüm alıp göstersin. B defterdeki son sayıyı göstersin. Sensörü ısıtıp yalnız B’ye basarsan sayı değişir mi? | [Çocuk](etkinlikler/02-olcumu-hatirla-cocuklar.js) · [Çözüm](cozumler/02-olcumu-hatirla-cozum.js) |
| 03 **Sıcak mı?** | Açılışta odadan bir örnek al. A’ya basınca yeni sayıyı göster. Açılıştan en az 20 birim yüksekse ✓, aksi halde × göster. Fan kapalı kalsın. | [Çocuk](etkinlikler/03-sicak-mi-cocuklar.js) · [Çözüm](cozumler/03-sicak-mi-cozum.js) |
| 04 **Beş nöbet** | A ile beş turluk nöbet başlat. Her tur yeniden ölç. Üst sınıra ulaşınca fanı aç, altındaysa kapat. Her karardan sonra bir saniye bekle. Nöbet bitince fanı durdur. | [Çocuk](etkinlikler/04-bes-nobet-cocuklar.js) · [Çözüm](cozumler/04-bes-nobet-cozum.js) |
| 05 **Kararsız fan** | Yine beş tur nöbet tut. Bu kez iki sınır var. Üst sınıra ulaşınca aç, alt sınıra inince kapat, arada son durumu koru. Beşinci bekleme sonunda fanı durdur. | [Çocuk](etkinlikler/05-kararsiz-fan-cocuklar.js) · [Çözüm](cozumler/05-kararsiz-fan-cozum.js) |
| 06 **Sera bekçisi** · ödev | Serayı kendi başına yönet. İki sınırlı nöbet düğmeye basılmadan sürsün. A son ölçümü, B açılış ölçümünü göstersin. | [Çocuk](etkinlikler/06-sera-bekcisi-cocuklar.js) · [Çözüm](cozumler/06-sera-bekcisi-cozum.js) |

## Son iki görevin karar haritası

![Karar haritası. Üst ve alt sınır ile aynı ölçümde iki olası fan durumu](gorseller/03-karar-haritasi.png)

Örneğin açılış ölçümü 500 ise üst sınır 520, alt sınır 510 olur. 520’de açılır, 510’da kapanır. 511–519 arasında P0’a yeni komut gönderilmez. Hareketli fan döner, duran fan durur. Gerçek masadaki referans değişebilir. Bu sayılar sensörün ham birimleridir.

## Teknik kaynaklar

[Üreticinin kit ve yaş bilgisi](https://monkmakes.com/mb_kit) · [Kit içeriği](https://market.samm.com/micro-bit-elektronik-baslangic-kiti) · [Üreticinin fan bağlantısı, s. 24](https://monkmakes.com/downloads/mb_kit_instructions.pdf#page=24) · [Sensör kartı](https://monkmakes.com/downloads/instructions_mb_sensor.pdf) · [P1 analog okuma](https://makecode.microbit.org/reference/pins/analog-read-pin) · [P0 dijital çıkış](https://makecode.microbit.org/reference/pins/digital-write-pin)
