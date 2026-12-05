# 8. hafta · PİKO’nun Sera Fanı · Eğitmen rehberi

[İngilizce sürüm](INSTRUCTOR.md) · [Haftaya dön](README.tr.md) · [Görselli masa kartını aç](atolye.html)

PİKO’nun serasına bir fan kuruyoruz. Geçen haftaki servo verilen açıya gidiyordu. Bu hafta dışarıdaki sensör bir sayı verecek, çocuklar da bu sayıyla fanın ne zaman çalışacağına karar verecek. Dersin sonunda aynı ölçümün bazen çalışan, bazen duran bir fana denk gelebileceğini açıklayacaklar.

Sınıfta 8–12 yaş aralığındaki çocuklar için beş blok bulmacası var. 6. görev bağımsız ev ödevi. Eşlerden biri tahmin etsin, diğeri bağlantıyı veya blokları izlesin. Her görevden sonra rolleri değiştirin.

Yaklaşık 65 dakika ayırın. İlk 10 dakikada iki güç yolunu masada izleyin. 01–02 için 15, 03–04 için 20, 05 için 15 ve son tahmin için 5 dakika ayırın. 06 ev ödevidir. Süre kısalırsa 05’i diğer oturuma bırakın. Çözümü açmadan önce her çocuk bir sonraki fan durumunu söylesin.

## Ders öncesi masa kontrolü

Masa başına bir micro:bit ve USB veri kablosu, kitin sensör kartı, röle kartı, krokodil kabloları, motor, pervane, tekli AA pil yuvası ve **bir adet 1,5 V AA pil** hazırlayın. AA pil kutudan çıkmıyor. İlk görev yalnızca motor ve röle kısmını kullanır. Üretici kit için yetişkin yardımıyla 10 yaştan itibaren kullanım belirtiyor. Daha küçük çocuklarla yetişkin fiziksel düzeneği kurup işletir, çocuklar kodu düzenler ve sonucu gözler.

![Masa 1. USB ile beslenen micro:bit, röle ve ayrı AA pil devresindeki motor](gorseller/01-motor.png)

USB’yi çıkarın, AA pili yuvasından alın. Önceki servo takılıysa sökün. Karta yalnızca USB bağlıyken düzelttiğiniz 01’i yükleyin (ders öncesi masa kontrolünde eğitmen çözümünü kullanabilirsiniz). Sonra USB’yi çıkarın. Rölenin **IN** ucunu micro:bit **P0**’a, rölenin **GND** ucunu micro:bit **GND**’ye bağlayın. Çizimdeki üç kabloyu izleyerek motor için kapalı bir yol kurun. **AA artı → motor ②**, **motor ① → röle OUT+**, **röle OUT− → AA eksi**. Motoru sabitleyin. Pervanenin çevresini boş bırakın. Bağlantıları kontrol ettikten sonra USB ve pili takın.

![Masa 2. Sıcaklık sensörü P1’de, röle girişi P0’da ve motor kendi pil devresinde](gorseller/02-sera-duzenegi.png)

İkinci düzeneğe geçerken USB’yi ve pili yeniden çıkarın. micro:bit **3V → sensör 3V**, **GND → sensör GND**, **P1 → üst ortadaki termometre deliği**. Röle için **P0 → IN** devam eder. Röle GND’sini sensörün boş GND deliğine bağladığınızda iki kart ortak GND kullanır. Ayrı AA motor devresi aynı kalır.

P1 dış karttaki termistörün gerilimini 0–1023 aralığında bir ham sayıya çevirir. Bu kartta değer ısındıkça yükselir. micro:bit’in kendi sıcaklık bloğu farklı bir ölçüm verir. P0 yalnızca röleye 0 veya 1 komutu verir. Motorun enerjisi AA pilden gelir. Kitteki katı hâl rölesini gözlemek için karttaki göstergeyi kullanabilirsiniz.

03–06’yı yüklerken sensörün oda koşullarına dönmesini bekleyin. Güç verilirken sensöre dokunmayın. Pervaneden uzaktaki sıcaklık algılayıcısını parmağınızla kısa süre ısıtıp bırakın. İlk denemede 02 ile oda ve ılık değerleri yazın. Motoru bağlamadan önce pili çıkararak röle göstergesiyle de prova yapabilirsiniz.

## İlk ve son ölçümü canlandırın

İki kâğıda “ilk ölçüm” ve “son ölçüm” yazın. Açılışta termistör oda sıcaklığındayken ilk sayıyı yazın. Biri sensör, diğeri PİKO olsun. Sensör yeni sayı söylediğinde yalnızca son ölçüm kâğıdı değişsin. “İlk sayıyı her tur yenileseydik neyden 20 yukarı çıktığımızı nasıl bilirdik?” diye sorun.

## Görevi nasıl anlatmalı?

### 01 · Fan provası

“Fan bir saniye dönsün. Bir saniyeyi beklerken en son hangi komutu duymuş olmalı?”

Başlangıç kapalı. A’da aç, 1000 ms bekle, kapat. İlk taslakta bekleme başta olduğundan fanın komut ışığı çok kısa yanabilir. Durunca bir kez daha deneyin.

### 02 · Ölçümü hatırla

“Ölçen kim, defterden okuyan kim?” B’ye ilk basış için tahmin isteyin.

İlk B, 0 gösterir. A gösterdiği sayıyı kaydeder. Sensörü kısa süre ısıtıp yalnızca B’ye basınca ekranda aynı sayı görünür. A yeniden ölçer. İlk ve ikinci gerçek ölçüm aynı çıkabilir.

### 03 · Sıcak mı?

“Referans 500 olsaydı 519 ve tam 520 için hangi resmi seçerdin?”

Dokunulmamış karttan açılışta bir kez referans alınır. A her basışta bir ölçüm alır, sayıyı gösterir. 519 için ×, 520 için ✓. Fan iki durumda da kapalıdır. İkonlar tersse koşulun iki yuvasını gösterin.

### 04 · Beş nöbet

“Oda ikinci turda ısınırsa robot bunu hangi blokla fark eder?”

519, 520, 519, 520, 520 için beş tur kapalı, açık, kapalı, açık, açık. Beşinci beklemeden sonra kapalı. Bir kez okunan sayının beş kez karşılaştırılmasıyla beş ayrı ölçümü ayırın.

### 05 · Kararsız fan

“Fan kapalıyken 515 geldi. Sonra 520, sonra yine 515. Üçüncü turda ne duyarsın?”

515, 520, 515, 510, 515 için kapalı, açık, açık, kapalı, kapalı. Referans 500. İlk ve üçüncü 515’i parmağınızla gösterin. Her turun sonunda 1000 ms beklenir. Son kapatma döngünün dışındadır.

### 06 · Sera bekçisi

“Nöbet düğmeye basmadan sürsün. İki düğmeyi ölçümlere bakan bir pencere gibi kullanabilir misin?”

Başlangıç kapalı. Referansı bir kez al, ilk ölçümü ona eşitle. Sürekli döngüde bir ölçüm ve bir karar ver, 1000 ms bekle. 520, 515, 510, 515 dizisi açık, açık, kapalı, kapalı verir. A son kaydı, B sabit referansı gösterir. Düğmeler yeni ölçüm yapmaz.

## Aynı sayı, iki sonuç

![Karar haritası. Üst ve alt sınır ile aynı ölçümde iki olası fan durumu](gorseller/03-karar-haritasi.png)

Örneğin açılış ölçümü 500 ise üst sınır 520, alt sınır 510 olur. 520’de açılır, 510’da kapanır. 511–519 arasında P0’a yeni komut gönderilmez. Hareketli fan döner, duran fan durur. Gerçek masadaki referans değişebilir. Bu sayılar sensörün ham birimleridir.

Kapanışta iki çocuk da 515 için iki olası sonucu kendi örneğiyle anlatsın. “Arada komut vermiyoruz” yanıtını şu soruyla açın. “Peki P0 en son 0 aldıysa ne olur? 1 aldıysa?” İki farklı açma ve kapama eşiğiyle çalışan bu yöntemin teknik adı **histerezis**. Tek eşik çevresinde küçük oynamalar fanı sık açıp kapatabilir. İki eşik arası, son komutun korunacağı bölgedir.

## Masada sonucu göremezseniz

Ölçüm sabitse termometre deliği, 3V ve GND klipslerini kontrol edin. Isınınca sayı değişiyor ama üst sınıra ulaşmıyorsa soğumasını bekleyip dokunmadan yeniden başlatın. Gerekirse o masanın değerlerini kaydedip görevdeki örnekleri masa kartında deneyin. Gerçek ölçümlere uygun iki sınırı daha sonra ayrı bir proje kopyasında seçebilirsiniz. Röle göstergesi yanıyor ama pervane dönmüyorsa gücü kesip pil, motor, OUT kutupları ve klips temasını kontrol edin.

## Dosyalar ve kaynaklar

ZIP’i açın. Çocuğun görev numarasına ait `.js` dosyasının tamamını kopyalayın. MakeCode’da yeni proje açıp **JavaScript** görünümünün içeriğini değiştirin ve **Bloklar**’a geçin. Başta iki dilli görev baloncuğu bulunur. 01–05’te yalnızca ekrandaki blokları taşıyın. Değer değiştirmeyin, blok eklemeyin, silmeyin veya çoğaltmayın. 06’da yalnızca görev kartı gelir. Fiziksel denemede programı MakeCode’un **İndir** düğmesiyle karta yükleyin.

[Çocuk ZIP’i](paketler/hafta-08-cocuklar.zip) · [Çözüm ZIP’i](paketler/hafta-08-cozumler.zip) · [5–8. hafta için ayrı 10 görevli tekrar](../../odevler/hafta-05-08-10-seviye/README.tr.md)

[Üreticinin kit ve yaş bilgisi](https://monkmakes.com/mb_kit) · [Kit içeriği](https://market.samm.com/micro-bit-elektronik-baslangic-kiti) · [Üreticinin fan bağlantısı, s. 24](https://monkmakes.com/downloads/mb_kit_instructions.pdf#page=24) · [Sensör kartı](https://monkmakes.com/downloads/instructions_mb_sensor.pdf) · [P1 analog okuma](https://makecode.microbit.org/reference/pins/analog-read-pin) · [P0 dijital çıkış](https://makecode.microbit.org/reference/pins/digital-write-pin) · [Üreticinin ölçüm örneği](https://monkmakes.com/mb_2a) · [Röle göstergesi](https://monkmakes.com/mb_relay)

## Doğrulama

Haftanın 12 kaynağı MakeCode’un Türkçe editöründe Bloklar’a çevrildi. Görev yorumları açık göründü ve gri JavaScript bloğu oluşmadı. Yerel testler örnek ölçümlerde kararları ve süre komutlarını kontrol eder. 01 çözümünde simülatörde A basışında P0 değeri 0’dan 1’e, beklemeden sonra 0’a döndü. Fiziksel kart, röle ve motor üzerinde deneme yapılmadı.
