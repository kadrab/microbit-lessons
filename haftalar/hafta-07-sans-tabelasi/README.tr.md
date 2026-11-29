# 7. hafta — PİKO’nun Şans Tabelası

[English](README.md) · [Türkçe eğitmen rehberi](INSTRUCTOR.tr.md)

PİKO, fuarda yol gösteren bir ok yapıyor. Kimi zaman bir düğme, kimi zaman zarın sonucu okun duracağı yeri belirliyor. **8–12 yaş aralığındaki çocuklar** bu hafta ilk kez bir sayıyı fiziksel harekete dönüştürüyor. Örneğin P0’a 45° komutunu gönderdiklerinde okun ucu sarı durağa yöneliyor. Her çocuk aynı projeyi kendi kartında **bir konum servosuyla** yapabilir.

## Atölyeyi aç

1. [Çocuk paketini](paketler/hafta-07-cocuklar.zip) aç. İçindeki `etkinlikler/` klasöründe altı görev, `gorseller/` klasöründe dört görsel (01, 01b, 02 ve 03) ile iki dilde bir okuma notu var. Bir yetişkin [çözüm paketini](paketler/hafta-07-cozumler.zip) ayrı tutabilir. Dosyalar [görevler](etkinlikler/) ve [çözümler](cozumler/) klasörlerinde de bulunur.
2. Her görev için [MakeCode](https://makecode.microbit.org/) içinde yeni bir proje aç. Görevin `.js` dosyasındaki metnin **tamamını** JavaScript sekmesindeki mevcut kodun yerine yapıştır. **Bloklar**’a geç. Açık görev kartının başında Türkçe, altında İngilizce açıklama bulunur. Kart blokların üzerindeyse kenara sürükle.
3. İlk beş görevde gereken bütün parçalar ekrandadır. Başlangıcı ve düğme başlıklarını koru. Diğer hazır blokları yalnızca taşı. Blok ekleme, silme, çoğaltma veya hazır değerleri değiştirme. Altıncı görev bağımsız ödevdir. Görev kartını okuyup parçaları araç kutusundan kendin seç.
4. Hazırladığın programı önce simülatörde izle. Kartta denemek için bir yetişkinle aşağıdaki kurulumu yap. USB veri kablosuyla bağlı kart için **İndir**’i seç. Doğrudan aktarım yerine bir `.hex` dosyası inerse onu **MICROBIT** sürücüsüne kopyala. Yeni bir düzeltme yaptığında güncel programı tekrar aktar. [Resmî aktarım rehberi](https://microbit.org/get-started/user-guide/transfer-code-to-the-microbit/)

## 1 · Kabloları bir yetişkinle izleyin

![1. Bilgisayar USB’den kartı besler. P0 servo sinyaline, harici artı yalnızca servo beslemesine gider. Kart GND, servo GND ve kaynak eksi ortaktır.](gorseller/01-baglanti.png)

**01b’deki parçaları tanıdıktan sonra kabloları Görsel 01’e göre bağlayın.** Aşağıdaki masa çiziminde turuncu P0 hattının ucuna yanlışlıkla fazladan bir `+` işareti konmuş. Turuncu hat servonun **S (sinyal)** ucuna gider. Kırmızı harici `+` yalnızca servo **V+** ucuna gider. micro:bit GND, servo GND ve kaynağın eksisi ortak noktada birleşir. [Çevrimdışı okuma notu](gorseller/01b-okuma-notu.txt)

![01b. Masada bilgisayar, USB kablosu, micro:bit, harici kaynak ve servo. Turuncu hattın hedefi S sinyal ucudur.](gorseller/01b-masa-gorunumu.png)

**Her istasyon için** bir micro:bit V2, USB veri kablosu, üç telli bir konum servosu, ona uygun ayrı güç kaynağı, bağlantı kabloları ve hafif bir kâğıt ok kullanın. Röle gerekmez. Yetişkin, motorun etiketinden ve teknik belgesinden kablo uçlarını, besleme gerilimini, tepe akımını ve 3 V kontrol sinyaline uyumunu kontrol etsin. Harici kaynağın artısı **yalnızca servoya** gider. micro:bit’in 3V halkası boş kalır. Bağlantıları iki güç kaynağı da kapalıyken yapın. [Resmî servo bağlantı rehberi](https://support.microbit.org/support/solutions/articles/19000101864-using-a-servo-with-the-micro-bit)

MakeCode simülatörünün otomatik kablo çiziminde servo gücü kartın 3V halkasından gelebilir. Fiziksel kurulumda yukarıdaki **Görsel 1’i** izleyin. Bizim düzeneğimizde motor harici kaynaktan beslenir ve 3V halkası boş kalır.

## 2 · Oku yerleştirin

![2. Servo ve micro:bit’i masaya yerleştirmek için kurulum görseli.](gorseller/02-kurulum.png)

Eğitmen, güç kapalıyken servonun kendi hafif kolunu takar ve kolun yolunu açar. İlk görevin yetişkin çözümüyle, henüz kâğıt ok takılmadan kolu 90° konumuna getirir. Güçleri kapatır, mili çevirmeden hafif kâğıt oku kola sabitler ve okun hiçbir yere takılmadığını kontrol eder. Sonra güçleri açıp sıfırlar. A’ya ve B’ye ayrı ayrı basarak okun **gerçekte** gösterdiği noktalara sarı ve mavi etiketleri yerleştirin. Ayrıntılı adımlar ve ilk denetim [eğitmen rehberinde](INSTRUCTOR.tr.md).

## 3 · Durakları işaretleyin

![3. Tabela için sarı 45°, orta 90° ve mavi 135° durakları ile kâğıt ok.](gorseller/03-duraklar.png)

Her görevde ok başlangıçta **ortayı (90°)** hedefler. Sarı **45°**, mavi **135°** demektir. İki karttaki motorlar farklı yönde monte edilmiş olabilir. Rengi okun gerçekten vardığı yere koyun. Uygun motor veya harici besleme henüz yoksa bu görseli yazdırın ya da durakları kâğıda çizin. Bir çocuk simülatör ve bloklardan komutu okurken diğeri kâğıt oku elle hareket ettirsin. Aynı yöntem, elinizdeki motor sürekli dönüş tipiyse de kullanılabilir. [MakeCode servo komutu](https://makecode.microbit.org/reference/pins/servo-write-pin)

## Görevler

| Görev | PİKO ne yapacak? |
|---|---|
| [01 · İki durak](etkinlikler/01-iki-durak-cocuklar.js) | A ile sarıya, B ile maviye gider. |
| [02 · Aceleci PİKO](etkinlikler/02-aceleci-piko-cocuklar.js) | Bir A basışında sarıya gider, 500 ms bekler ve mavide kalır. |
| [03 · Üç selam](etkinlikler/03-uc-selam-cocuklar.js) | A ile sarı ve maviyi üç tur ziyaret eder. Her durakta 500 ms bekler ve en sonda ortaya döner. |
| [04 · Zar hangi durağı seçti?](etkinlikler/04-zar-hangi-durak-cocuklar.js) | A ile bir zar atar ve sakladığı sayıyı gösterir. 1–3 gelirse sarıya, 4–6 gelirse maviye gider. |
| [05 · Üç yolculuk](etkinlikler/05-uc-yolculuk-cocuklar.js) | A ile üç tur oynar. Her tur ortada 500 ms bekler, yeni zarın sonucunu saklayıp gösterir ve seçilen durakta 500 ms bekler. Son durakta kalır. |
| [06 · Fuar tabelası — ödev](etkinlikler/06-fuar-tabelasi-cocuklar.js) | A ile aynı üç yolculuğu yapar, en son ortaya döner. B son sayıyı gösterip o durağa gider. İlk zardan önce B, 0 gösterir ve ok ortada kalır. |

04–06 numaralı görevlerde `sayi` başlangıçta 0’dır. Her çekiliş 1–6 arasında olabilir. Aynı sayı art arda gelebilir. Bir düğmeye kısa basıp bırakın, sonraki basıştan önce gösteri tamamlansın. Görevleri sırayla denerken tahmin eden ve blokları taşıyan çocuk rol değiştirsin.

## Doğrulama

[Haftanın mantık kontrolü](verify_logic.cjs) altı çözümün komutlarını yerel olarak sınar. 05 ve 06 için üç zarın olası 216 sırası ayrı ayrı kontrol edildi. [Görev kartı kontrolü](../../verify_task_comments.cjs) depodaki 46 eş ve 92 kart için geçti. MakeCode’un Türkçe düzenleyicisinde (9.0.12) 12 kaynak Bloklar’a geçti ve her birinde bir açık görev kartı görüldü. İlk beş görevin hazır parçaları çözümlerdeki parçalarla eşleşti. Simülatörde 01 numaralı çözüm ortadan başladı, A ve B sanal kolu iki ayrı durağa götürdü. Fiziksel servo ve güç kaynağıyla deneme yapılmadı.
