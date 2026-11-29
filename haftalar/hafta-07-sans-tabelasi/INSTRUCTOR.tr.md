# 7. hafta eğitmen rehberi — Şans tabelasını kurun

[English](INSTRUCTOR.md) · [Ders özeti ve çocuk dosyaları](README.tr.md)

Bu atölyede **8–12 yaş aralığındaki çocuklar** bir konum servosuna hedef açı gönderir. Ölçmek istediğiniz şey, çocukların “PİKO şimdi hangi durağa gidecek, neden?” sorusunu hareket başlamadan cevaplayabilmesi. 6. hafta için hazırlanan zar ve hafıza görevlerinden yararlanacağız. Açılışta iki çocuğun da sınır değerini ve son sonucu hatırlamayı açıklayabildiğini kontrol edin.

## Dersten önce masayı hazırlayın

**Her kart için bir servo.** Bir micro:bit V2 ve veri aktarabilen USB kablosu, hedef açıya gidebilen üç kablolu bir konum servosu, servo kolu ve vidası, modele uygun ayrı düşük gerilimli DC besleme, uçlara uygun bağlantı kabloları, karton taban, hafif bir kâğıt ok ve bant hazırlayın. Kartın büyük halkalarına erişmek için timsah uçlu kablo veya kenar bağlantı adaptörü kullanabilirsiniz. Tek set varsa çocuklar aynı masada tahminci ve kurucu olarak çalışabilir.

### Görsel 1 · Güç kapalıyken kabloları bağlayın

![1. USB kartı besler. P0 sinyale, harici artı servo beslemesine gider. GND ortak noktası üç bileşeni birleştirir.](gorseller/01-baglanti.png)

**01b’deki parçaları tanıdıktan sonra kabloları Görsel 01’e göre bağlayın.** Aşağıdaki masa çiziminde turuncu P0 hattının ucuna yanlışlıkla fazladan bir `+` işareti konmuş. Turuncu hat servonun **S (sinyal)** ucuna gider. Kırmızı harici `+` yalnızca servo **V+** ucuna gider. micro:bit GND, servo GND ve kaynağın eksisi ortak noktada birleşir. [Çevrimdışı okuma notu](gorseller/01b-okuma-notu.txt)

![01b. Masada bilgisayar, USB kablosu, micro:bit, harici kaynak ve servo. Turuncu hattın hedefi S sinyal ucudur.](gorseller/01b-masa-gorunumu.png)

1. Motorun model koduyla üretici belgesini kontrol edin. Konum tipi olması, belirtilen besleme geriliminde çalışması ve 3 V seviyesindeki kontrol sinyalini algılaması gerekir. Kaynak motorun kalkış veya sıkışma anındaki akım ihtiyacını karşılayabilmeli. Bu değeri mevcut belgelerden kontrol edin, mili tutarak ölçmeye çalışmayın. Sürekli dönüş tipi bir servoda aynı komut hız ve yönü değiştirir. Tip, uçlar veya besleme belirsizse kâğıt seçeneğini kullanın. [Servo bağlantısı](https://support.microbit.org/support/solutions/articles/19000101864-using-a-servo-with-the-micro-bit) · [Servo komutunun iki motor tipindeki anlamı](https://makecode.microbit.org/reference/pins/servo-write-pin)
2. Hem kartın USB kablosunu hem servo beslemesini ayırın. Servo fişindeki uçları modele göre tanıyın. Çizim bağlantıların nereye gittiğini gösterir. Soketteki sıra veya kablo rengi modele göre değişebilir.
3. micro:bit **0 (P0)** halkasını servo **sinyal** ucuna bağlayın. Harici kaynağın **artısını yalnızca servo V+** ucuna bağlayın. Tek ortak noktada **kaynağın eksisi + servonun GND ucu + micro:bit GND halkası** birleşsin. Kartın **3V** halkası boş kalır. Bu üç telli bağlantıda röle gerekmez.
4. İki kişi uçları takip etsin. Biri kablonun nereden başladığını, diğeri nerede bittiğini söylesin. Harici artının karta gitmediğini ve bitişik halkaların birbirine değmediğini gözle kontrol edin. [Resmî bağlantı şeması](https://support.microbit.org/support/solutions/articles/19000101864-using-a-servo-with-the-micro-bit)

MakeCode simülatörünün otomatik kablo çiziminde servo gücü kartın 3V halkasından gelebilir. Fiziksel kurulumda yukarıdaki **Görsel 1’i** izleyin. Bizim düzeneğimizde motor harici kaynaktan beslenir ve 3V halkası boş kalır.

### Görsel 2 · Mil ortadayken oku takın

![2. Bir kart ve bir servo için masa ve kurulum çizimi.](gorseller/02-kurulum.png)

1. Servo gövdesini karton tabana sabitleyin. Güç kapalıyken servonun kendi hafif kolunu takın. Kolun önü açık olsun. Kâğıt oku şimdilik kenarda tutun. Yetişkin ayrı bir MakeCode projesinde [01 numaralı çözümü](cozumler/01-iki-durak-cozum.js) açsın. Kabloları kontrol ettikten sonra kartı bilgisayara bağlayıp bu programı yükleyin. Servo beslemesini açın ve kartı sıfırlayın. Program ilk olarak **90°** ister. Kol durunca gösterdiği noktayı işaretleyin.
2. Motor beslemesini ve USB’yi ayırın. Mili döndürmeden hafif kâğıt okun kısa ucunu servo koluna bantlayın. Kolu zorlayarak çevirmeyin. Karton, kablo veya parmaklar okun yoluna girmesin.
3. Tekrar çalıştırıp sıfırlayın. Önce orta konumu işaretleyin. Yetişkin çözümünde A ile 45° ve B ile 135° isteyin. **Sarı** ve **mavi** etiketleri okun ulaştığı yere yerleştirin. A ve B arasında birkaç defa geçiş yapıp merkeze dönmek için sıfırlayın. Yetişkin çözümünü ayrı tutun, ders için çocuk dosyasını açın.

### Görsel 3 · Masa tabelasını yerleştirin

![3. Kesilip kullanılabilen kâğıt ok ile sarı 45°, orta 90° ve mavi 135° durakları.](gorseller/03-duraklar.png)

Görseli yazdırın veya çocuklar aynı üç etiketi kâğıda çizsin. Motoru karşı yönde takılmış bir masada renkler aynadaki gibi yer değiştirebilir. Durakların yeri, kalibrasyonda gözlenen konumlardır. Her iki masada kural aynıdır. 45° sarı, 90° orta, 135° mavi.

**Bugün uygun motor veya güç kaynağı yoksa** aynı blokları simülatörde çalıştırın. Her çocuk bir tur boyunca bloklardaki P0 komutlarını takip ederek bağımsız bir kâğıt oku hareket ettirsin. Zar görevlerinde ekrandaki sayıyı sesli okuyup önce durağı tahmin etsin. Mekanik donanımı daha sonra aynı yazılıma ekleyebilirsiniz.

## MakeCode’dan karta geçiş

Çocuk ZIP’ini açın. Görevler `etkinlikler/` klasöründe. `gorseller/` klasöründe dört görsel (01, 01b, 02 ve 03) ile iki dilde bir okuma notu var. Her dosya için yeni bir [MakeCode projesi](https://makecode.microbit.org/) açın, `.js` dosyasının tamamını JavaScript sekmesine yapıştırın ve Bloklar’a geçin. Üstteki Türkçe/İngilizce yorum ile kod arasındaki boş satırı koruyun. Çocuklar görev kartındaki resim numarasını ZIP’teki dosyanın başında bulabilir.

Her düzenlemeden sonra önce simülatörü deneyin. Fiziksel deneme için micro:bit’i bir USB **veri** kablosuyla bilgisayara bağlayın ve **İndir**’i seçin. Tarayıcı kartla eşleşmişse program doğrudan aktarılabilir. Bilgisayara bir `.hex` dosyası inerse bu dosyayı **MICROBIT** sürücüsüne kopyalayın ve aktarımın tamamlanmasını bekleyin. Dersin `.js` dosyası düzenleyicide açılır. Simülatörde yaptığınız bir düzeltmeyi karta da yeniden yükleyin. [Resmî aktarım adımları](https://microbit.org/get-started/user-guide/transfer-code-to-the-microbit/)

## Sınıf akışı

Kurulumu önceden deneyin. Sınıfta açılışa 5 dakika, 01–03’e yaklaşık 25 dakika, kısa aradan sonra 04–05’e 25–30 dakika, kapanışa 5 dakika ayırabilirsiniz. 06 ayrı bir 15–20 dakikalık ev ödevidir. İlk üç görevi rahat açıklayabildiklerinde zarı ekleyin.

İki çocuk sırayla blokları taşısın ve kâğıt okla tahmin yapsın. Bir tur bitince roller değişsin. **01–05’te başlangıcı ve düğme başlıklarını koruyup diğer hazır blokları taşıyabilirler.** Eklemek, silmek, kopyalamak veya mevcut değerleri değiştirmek görevin dışında. **06’da yalnızca görev kartı verilir.** Araç kutusundan bildikleri blokları kendileri seçerler. Tüm denemelerde düğmeye kısa basıp bırakın, sonraki basış için gösterimin ve hareket sırasının bitmesini bekleyin.

Açılışta bir çocuğa üzerinde **4** yazan kartı verin. “PİKO bu sayıyı kutusuna koydu. Ekrana bakıp 4’ü söyledik. Kutuda hâlâ ne var?” Diğer çocuğa “3 sarıya gidiyorsa ‘4’ten küçük’ kuralında 4 nereye gider?” diye sorun. Gerekirse değişkeni bir kutu ve içindeki sayı kartıyla canlandırın.

| Görev | Çocuğa söyleyin | Takılırsa sorun | Birlikte kontrol edin |
|---|---|---|---|
| **01 · İki durak** | “Bir fuar ziyaretçisi A ile sarıya, B ile maviye gitmek istiyor.” | “A basılınca hangi hedef komutu çalışmalı?” | Sıfırlama → orta. A, A, B → sarı, sarı, mavi. İkinci A aynı hedefi istediğinden ok orada kalabilir. |
| **02 · Aceleci PİKO** | “PİKO sarıya uğrasın ve yarım saniye sonra maviye geçsin.” | “Yolcu sarıyı göremeden geçiyorsa bekleme nerede işe yarardı?” | Tek A → 45° → 500 ms bekleme → 135°. Mavide kalır. Bekleme iki hedef komutunun arasındadır. |
| **03 · Üç selam** | “İki durağa üç kez selam ver. Tüm selamlar bitince ortaya geç.” | “Her selamda tekrarlanan hareketler hangileri? Hangi hareket yalnızca bir kez?” | A ile (sarı, bekle, mavi, bekle) üç tur, sonra orta. Altı durak ziyareti ve en sonda bir orta komutu sayın. Her bekleme 500 ms. |
| **04 · Zar hangi durağı seçti?** | “Atılan sayıyı arkadaşın görsün ve oka bakmadan rengi söylesin.” | “Ekran ve durağı seçen koşul hangi saklanan sayıyı kullanıyor?” | A ile bir çekiliş. 1–3 sarı ve 4–6 mavi. Kâğıtta özellikle 3 ve 4’ü izleyin. Program her ikisinde de önce sayıyı gösterir. |
| **05 · Üç yolculuk** | “Bir A basışında üç yolcu gelsin. Her yolcu ortadan yolculuğuna başlasın.” | “Arka arkaya aynı sonuç gelirse iki yolculuğu nasıl ayırt ederiz?” | Her turda orta, 500 ms bekleme, bir çekiliş, sayıyı gösterme, uygun durağa gitme, 500 ms bekleme. Örneğin 3, 4, 4 gelirse üç hedef sarı, mavi, mavidir. Üçüncü turun sonunda ok mavide kalır. |
| **06 · Fuar tabelası — ödev** | “Üç yolcu gittikten sonra tabelayı ortaya al. B son yolcunun numarasını ve durağını hatırlatsın.” | “En son sayıyı korurken oku merkeze alabilir misin? Hiç yolcu gelmediyse B ne yapmalı?” | İlk A’dan önce B → 0 ve orta. A üç turu tamamlayınca ok ortaya döner. Örneğin son atış 4 ise B, B → iki kez 4 ve mavi. B yeni çekiliş yapmaz. |

Ödevde yetişkin en fazla boş üç tur kutusu ile ayrı bir “tur bitti” kutusu çizsin. Çocuk her turda ne olduğunu, üçüncü turdan sonra nelerin kaldığını ve B’nin nereden okuyacağını anlatsın. Kâğıt tabela evdeki donanımdan bağımsız bir deneme olanağı sağlar.

**Kapanış sorusu.** “Aynı 4’ü iki kez gördük. Bu, PİKO’nun tek zar attığını gösterir mi?” İki ayrı çekiliş aynı sonucu verebilir. Çocuktan rastgele seçim bloğunun bir A basışında kaç kez çalıştığını ve B’nin neden yeni sayı seçmediğini bloklardan göstermesini isteyin. 500 ms komutlar arasındaki beklemedir. Servo hızına ve yüke göre fiziksel hareket süresi değişir.

## Bir şey beklediğiniz gibi gitmezse

| Gözlem | Önce neyi kontrol etmeli? |
|---|---|
| Simülatör yeni kodu çalıştırıyor, kart eski hareketi yapıyor. | Son düzenlemeyi yeniden indirin. MICROBIT sürücüsü görünmüyorsa veri aktarabilen kablo kullanın. |
| Ekran çalışıyor, servo sessiz veya titriyor. | Güçleri ayırın. Servo beslemesi, P0 sinyali ve ortak eksi bağlantısını görsel 1’den tek tek izleyin. Kaynak değerlerini ve okun sıkışmadığını kontrol edin. |
| Ok hedefte kalmadan sürekli dönüyor. | Motorun modelini kontrol edin. Sürekli dönüş tipinde komut hızı ve yönü belirler. Bu dersin konum görevlerini kâğıt okla yürütün. |
| Sarı ve mavi yer değiştirmiş görünüyor. | Önce yetişkin çözümünde 45° ve 135° hedeflerini deneyin. Etiketleri monte edilmiş okun gerçek konumlarına yerleştirin. Sonra çocuk bloklarını bu referansa göre inceleyin. |

[Çocuk paketi](paketler/hafta-07-cocuklar.zip) · [Eğitmen çözüm paketi](paketler/hafta-07-cozumler.zip)

## Doğrulama

[Haftanın mantık kontrolü](verify_logic.cjs) altı çözümün komutlarını yerel olarak sınar. 05 ve 06 için üç zarın olası 216 sırası ayrı ayrı kontrol edildi. [Görev kartı kontrolü](../../verify_task_comments.cjs) depodaki 46 eş ve 92 kart için geçti. MakeCode’un Türkçe düzenleyicisinde (9.0.12) 12 kaynak Bloklar’a geçti ve her birinde bir açık görev kartı görüldü. İlk beş görevin hazır parçaları çözümlerdeki parçalarla eşleşti. Simülatörde 01 numaralı çözüm ortadan başladı, A ve B sanal kolu iki ayrı durağa götürdü. Fiziksel servo ve güç kaynağıyla deneme yapılmadı.
