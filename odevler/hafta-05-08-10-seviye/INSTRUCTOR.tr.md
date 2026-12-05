# Eğitmen rehberi · 5–8. haftaların tekrarı

[English](INSTRUCTOR.md) · [Türkçe görev listesi ve görseller](README.tr.md)

Bu tekrar 8–12 yaş aralığındaki çocuklara uygundur. Başlamadan önce çocuktan A’nın sakladığı bir sayıyı B’nin nasıl okuyacağını kendi sözleriyle anlatmasını isteyin. Bir sayaç artırabiliyor, zar sonucunu saklayabiliyor, servo durağını seçebiliyor ve serada ilk ölçümü referans olarak kullanabiliyorsa görevleri sırayla verin. Bir adım takılırsa rehberin sonundaki ilgili haftaya dönüp iki örneği elle canlandırın.

## Oturum akışı

- Yaklaşık 20–30 dakikada iki veya üç bulmaca deneyin. Son görev tek başına bir oturum alabilir. Bu paketi haftanın beş sınıf görevi ve altıncı ev ödevinden sonra açın.
- Her bulmacanın başında kartı yüksek sesle okuyun. Bir çocuk A veya B’den sonra ne olacağını söylesin ve kâğıtla göstersin. Diğeri programı çalıştırsın, bir grup bloğu taşısın ve aynı örnekle tekrar denesin. Sonra roller değişsin.
- İpucunu vermeden önce “Hangi değer değişti? Bunu hangi blok yaptı?” diye sorun. İki doğru örnekten biri tam sınırdaki sayıyı veya art arda aynı girdiyi içersin. Düğmeye kısa basıp bırakın ve her çalışmanın bitmesini bekleyin.
- Görev 01–09 yalnızca hazır blokların yerini değiştirme bulmacasıdır. Başlangıç ve düğme başlıkları sabit kalsın. Değerleri değiştirmeyin veya blok eklemeyin, silmeyin, çoğaltmayın. Yalnız 10’da parçaları çocuklar seçer.

## Masayı hazırlayın

**01–04.** Ekran ve iki kâğıt bilet yeterlidir. Gerçek zar gibi programdaki zar da aynı sayıyı arka arkaya verebilir. Örnek çiftleri kâğıtla deneyin, simülatörde tam o sırayı beklemeyin.

**05–06.** Bir konum servosu, micro:bit, USB veri kablosu, uygun ayrı servo beslemesi ve kâğıt ok hazırlayın. İki beslemeyi ayırıp P0 → sinyal, harici artı → servo besleme ve ortak GND bağlantılarını kontrol edin. Servo kullanırken kartın 3V halkası boş olsun. Okun gerçek duraklarını işaretleyin. Gerekirse ok hareketlerini kâğıtta yaptırın. [Servo bağlantısı](../../haftalar/hafta-07-sans-tabelasi/gorseller/01-baglanti.png) · [Duraklar](../../haftalar/hafta-07-sans-tabelasi/gorseller/03-duraklar.png)

**07–10.** USB’yi çekin, beslemeleri ve motorun AA pilini ayırın, servoyu sökün. 07–08 için dış sensör kartının 3V ve GND uçlarını micro:bit’in 3V ve GND’sine, ortadaki termometre çıkışını P1’e bağlayın. 09–10 için P0’ı rölenin IN girişine, röle GND’yi sensörün ikinci GND’sine ekleyin. Pilin eksisi OUT−’ye, OUT+ motorun bir ucuna, motorun diğer ucu pilin artısına gider. Yetişkin motoru sabitlesin ve pervane alanını açık bıraksın. Önce programı karta aktarın. Enerjiyi ayırıp bağlantıları kontrol ettikten sonra denemeye başlayın. [Motor](../../haftalar/hafta-08-sera-fani/gorseller/01-motor.png) · [Sensör ve fan](../../haftalar/hafta-08-sera-fani/gorseller/02-sera-duzenegi.png)

İlk açılışta sensör oda sıcaklığında dursun. Ölçüm değişimini görmek için termometre bölgesini parmakla hafifçe ısıtıp serbest bırakın. Referansın ve sonraki değerlerin masaya göre değişmesi beklenir. Örneklerdeki 500 yalnızca kâğıt sayısıdır. +20 ve +10 ham birimlerdir. Örneğin başlangıç 350 ise açma sınırı 370, alt sınır 360 olur. İki çocuğa eşik eşitliğini denetletmek için biri sayıları okusun, diğeri çizimdeki komutu izlesin. [Karar haritası](../../haftalar/hafta-08-sera-fani/gorseller/03-karar-haritasi.png)

## Çocuklara söylenecekler, ipuçları ve kontroller

### 01 · Bilet numarası

**Çocuğa sor** “Giše sana bir sonraki numarayı veriyor. Ekranda hangi anda 4 görünmeli?”

**Takılırlarsa** Sayıyı yazdığın kâğıt ile çocuğa gösterdiğin ekranı ayrı düşün. Önce hangisi değişiyor?

**Kontrol** Başlangıçta 3 göster. A’ya her kısa basışta numarayı bir artır ve yeni numarayı göster. İki A basışıyla ekranda önce 4, sonra 5 görmelisin.

### 02 · Vardiya defteri

**Çocuğa sor** “Son vardiyada iki kişi geldi. Yeni vardiyanın ilk raporu ne olur?”

**Takılırlarsa** B’ye basarken önce eski vardiyayı oku. Sayacı ne zaman temizlersen rapor korunur?

**Kontrol** 0 göstererek başla. A her ziyaretçiyi sessizce bir artırır. B toplamı göstersin, sonra yeni vardiya için sayacı sıfırlasın. Ekranda rapor kalsın. A, A, B, B sırasını dene. İki rapor 2 ve 0 olmalı.

### 03 · Yıldız bileti

**Çocuğa sor** “Arkadaşın biletini iki kez kontrol ettirirse ikinci mühür değişebilir mi?”

**Takılırlarsa** İki küçük kâğıda 4 ve 5 yaz. A’nın çektiğini B’nin kontrol etmesi için hangisine bakmalı?

**Kontrol** 0 ile başla. A, 1–6 arasında bir sayı seçip bilete yazar ve gösterir. B, aynı sayı en az 5 ise EVET (✓), diğer durumda HAYIR (×) göstersin. B’de yeniden çekiliş yapma. İlk A’dan önce B ile × gör. Kâğıtta 4 ve 5 için B’yi tahmin et. Aynı bilete iki kez bak.

### 04 · Kapanış davulu

**Çocuğa sor** “İlk zar 6, ikinci 2 geldi. Davulcu kapanışta hangi işareti verir?”

**Takılırlarsa** İki tur için iki zar kartı kullan. Her turda yeni kartı ne zaman açıyorsun? Final işareti kaç kez çıkmalı?

**Kontrol** A’ya bir kez bas. İki turda birer zar at, çıkan sayıyı sakla, göster, ekranı sil ve 500 ms bekle. İki tur bittikten sonra yalnız son sayı 6 ise kalp, değilse küçük elmas göster. Örneğin 6, 2 gelse küçük elmas; 2, 6 gelse kalp görürsün. Tekrarlanan atışlar da geçerli.

### 05 · Makasçı

**Çocuğa sor** “Yalnız 6 gelirse tren mavi yola sapıyor. 5 gelirse ok nereye gider?”

**Takılırlarsa** İki renkli kâğıdı masaya koy. Çocuğun biri 5 veya 6 desin, diğeri doğru dala parmak bassın.

**Kontrol** P0’daki konum servosu 90°’de başlasın. A, 1–6 arasında bir sayı saklayıp göstersin. Tek kazanan sayı 6’dır: 6 gelirse maviye (135°), diğer sonuçlarda sarıya (45°) git. B yeniden zar atmadan 90°’ye dönsün. Kâğıt okla 5 ve 6’yı dene. B’ye iki kez basınca ok merkezde kalmalı.

### 06 · Posta treni

**Çocuğa sor** “İki mektup var. İkisinin ayrı bileti olacak. Sonunda hangi bileti gişeye geri bildireceksin?”

**Takılırlarsa** 3 ve 4 kartlarını sırayla ver. Merkez, çekiliş, durak, son merkez sırasını elle izle. B’nin kaç rastgele sayıya ihtiyacı var?

**Kontrol** Başta ok (P0) ortada (90°), bilet 0 olsun. A’da iki tur yap. Her turda ortaya git, 500 ms bekle, 1–6 arasında bir bilet seçip sakla ve göster. 1–3 sarı (45°), 4–6 mavi (135°). Peronda 500 ms bekle. İki tur bitince ortaya dön. B yeni bilet seçmeden son bilet numarasını gösterir. B ilk A’dan önce 0 göstermeli. Örnek 3, 4 için iki durağı izle; tur sonunda B ile 4 oku.

### 07 · İzcinin iki notu

**Çocuğa sor** “İzci sabahki sayıyı zarfına koydu. Şimdiki sayı biraz daha küçükse işaret ne olur?”

**Takılırlarsa** Referans için sabit bir kart, yeni ölçüm için değiştirilebilir bir kart kullan. Yeni kart gelmeden çıkarma yaparsan hangi sayıyı kullanırsın?

**Kontrol** Açılışta P1’deki dış sıcaklık sensöründen bir ham değeri referans olarak sakla. B yalnız referansı göstersin. A bir kez daha ölçsün ve sonucun referanstan farkını göstersin (son ölçüm eksi referans). Kâğıtta başlangıç 500 iken 507 için 7, 496 için −4 bekle. B hâlâ 500 mü?

### 08 · Sıcak ölçüm sayımı

**Çocuğa sor** “Üç ölçümden hangileri puan alır? Sınırın tam üstündeki sayı da sayıma girer mi?”

**Takılırlarsa** Masaya üç boş yer çiz. Her sıcak değere bir taş bırak. Taşları her ölçümde mi, yeni bir A başladığında mı toplarsın?

**Kontrol** Başlarken dış sensörün P1 değerini referans olarak sakla. Her A yeni bir sayım başlatsın. Üç turda P1’i birer kez oku. Değer referans + 20 veya üstüyse sayacı bir artır. Her tur 1000 ms bekle; tur dizisinin sonunda sayacı bir kez göster. Referans 500 iken 519, 520, 530 için 2; sonraki A’da üç kez 519 için 0 bekle.

### 09 · Rüzgâr vuruşları

**Çocuğa sor** “Birinci tur serin, ikinci sıcak, üçüncü yine serin. Kaç kez esinti hissedersin?”

**Takılırlarsa** Her tur için kapalı bir ölçüm kartı kullan. Yalnız ilkini açarsan ikinci turdaki değişikliği nasıl öğrenirsin?

**Kontrol** Başlangıçta fan kapalı olsun. P1’deki ilk ham ölçümü referans ve son ölçüm olarak sakla. A üç tur yapsın. Her turda bir kez ölç. Değer referans + 20 veya üstüyse P0 fanı 600 ms çalıştırıp kapat. Her tur sonunda fan kapalıyken 400 ms bekle. B son ölçümü göstersin. Referans 500 iken 519, 520, 519 için bir esinti bekle. B → 519. Bittiğinde fan kapalı mı?

### 10 · Seranın nöbet günlüğü

**Çocuğa sor** “Aynı 515 bir turda fanı kapalı, başka bir turda açık bırakabilir mi?”

**Takılırlarsa** Dört sütun çiz. Her sütunda ölçüm, fan ve sıcak ölçüm sayısı olsun. Açık kalınan bir tur her zaman sayaca eklenir mi?

**Kontrol** Başta fanı (P0) kapat. P1’den oda referansını bir kez al; sıcak ölçüm sayısı 0 olsun. A ile dört turluk yeni bir sayım başlat. Her turda P1’i bir kez oku. Referans + 20 veya üstünde fanı aç ve sıcak ölçüm sayısını bir artır. Referans + 10 veya altında kapat. Arada fan önceki durumunu korusun. Her tur 1000 ms bekle. Sonda fanı kapat ve sıcak ölçüm sayısını göster. B son sayımı yeniden gösterir. Referans 500 için 515, 520, 515, 510’u izle. Fan kapalı/açık/açık/kapalı; sayım 1. Bir sonraki A sayımı sıfırdan başlatır.

## 10. görevin elle yürütülmesi

Referans 500 ve başlangıçta fan kapalı olsun. Dört turda da fanın durumunu 1000 ms’lik bekleme sırasında kaydedin.

| Ölçüm | Fan | Sıcak ölçüm sayısı | Neden? |
|---|---|---:|---|
| 515 | Kapalı | 0 | İki sınır arasında. Başlangıç durumu korunur. |
| 520 | Açık | 1 | Üst sınıra eşit. Bu ölçüm sayılır. |
| 515 | Açık | 1 | Aynı 515 şimdi fanı açık bırakır. |
| 510 | Kapalı | 1 | Alt sınıra eşit. |

Dördüncü turun beklemesinden sonra fan kapanır ve 1 görünür. B yine 1 gösterir. İkinci A’da bütün değerler 511–519 aralığında kalırsa fan kapalı kalır ve sayım 0 olur. Son turda 530 seçerek deneyin. Bekleme sırasında fan açık, bitişte kapalı olmalı. Öğrenci hem 515’in iki farklı sonucunu hem de bunların neden sayacı artırmadığını anlatabildiğinde görevi tamamlayın.

## Kaynak ve doğrulama

[5 · Hafıza](../../haftalar/hafta-05-robotun-hafizasi/INSTRUCTOR.tr.md) · [6 · Rastgelelik](../../haftalar/hafta-06-sans-makinesi/INSTRUCTOR.tr.md) · [7 · Servo](../../haftalar/hafta-07-sans-tabelasi/INSTRUCTOR.tr.md) · [8 · Sera fanı](../../haftalar/hafta-08-sera-fani/INSTRUCTOR.tr.md)

Bu klasörde `node verify_logic.cjs` ile çalıştırılan [yerel kontrol](verify_logic.cjs), kayıtlı örnek girdilerle on çözümdeki ekran, servo, fan, süre ve ölçüm komutlarını sınar. 94 senaryoda, iki zar kullanılan görevlerin her birinde olası 36 sıralı çiftin hepsi denenmiştir. Dokuz başlangıç kaynağında hazır parçalar korunur ama en az bir hedef bozulur. Onuncu çocuk kaynağı yalnızca kart içerir. Bu sonuçlar program komutları içindir. MakeCode editörü 20 tekrar kaynağının tümünü Bloklar’a dönüştürdü ve görev kartlarını açık gösterdi. Fiziksel düzenek atölye masasında denenmelidir.
