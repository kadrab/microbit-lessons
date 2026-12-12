# 9. hafta · Akıllı kalenin eğitmen rehberi

[English](INSTRUCTOR.md) · [Görevler ve bağlantı kılavuzu](README.tr.md) · [Masa kartını aç](atolye.html) · [Sonraki haftalar](#sonraki-haftalar)

**Açılış sorusu** — “Dün PİKO hakemlik yaptı. Top ağda kaldı. Tribün bir gol diye bağırdı, tabelada beş yazdı. Sizce kablo mu, göz mü, hafıza mı yanlış çalıştı? Bunu nasıl kanıtlarsınız?”

8–12 yaş aralığındaki çocuklar için bu haftanın programlama konusu **durum yönetimi**. Geçen hafta iki sıcaklık sınırı arasındayken fan son komutunu koruyordu. Bu kez program aynı topu daha önce sayıp saymadığını bir değişkende açıkça tutacak. Düğme, değişken, döngü, karşılaştırma ve son durumu koruma fikrini kullanacağız.

## 70 dakikalık akış

| Dakika | Uygulama |
|---|---|
| 0–8 | Hikâyeyi anlatın. Bir çocuk hakem, diğeri top olsun. Beş kez “bak” deyin. Top üç bakış boyunca aynı yerde dursun. İkisi gördüklerini ayrı ayrı saysın. |
| 8–20 | Üç kabloyu izleyip 01’i deneyin. Gerçek boş ve gölgeli ölçümleri yazın. |
| 20–30 | Hoparlörü ekleyip 02’yi deneyin. Giriş ile çıkışı ayrı ayrı sınayın. |
| 30–40 | 03’te beş ölçümü kâğıt üzerinde ve masada sayın. Sonucu gollerle karşılaştırın. |
| 40–55 | 04’te “hazır / sayıldı” kartını çevirin. Önce bir çocuk belleği oynasın, sonra kodu düzeltin. |
| 55–65 | 05’te üç gollük maç ve dördüncü giriş deneyini yapın. |
| 65–70 | Her çocuk bir sinyal yolunu çizsin. 06’yı ev ödevi olarak verin. |

Her görevde önce tahmin, sonra blokları taşıma, deneme ve açıklama isteyin. Biri klips yolunu işaret edip sonucu söylerken diğeri kodu düzenlesin. Her görevde yer değiştirin. İlk beş görevde araç kutusuna ihtiyaç yok. Altıncı dosyada yalnızca görev kartı bulunur.

## Ders öncesi hazırlık

Takım başına V2 kartı, USB veri kablosu, MonkMakes sensör kartı, kitin aktif hoparlörü, altı krokodil kablosu, ışığı kesmek için karton ve iki yüzlü bir “hazır / sayıldı” kartı kullanın. Maket için kutu, bant, sabit bir el feneri ve küçük bir top ekleyin. USB, micro:bit’i besler. Bu kurulumda sensör ve hoparlör enerjilerini kartın 3V ve GND bağlantılarından alır. Fener kendi piliyle çalışır. [Üreticinin örnek devresi, s. 26](https://monkmakes.com/downloads/mb_kit_instructions.pdf#page=26)

Üretici yetişkin yardımıyla 10 yaş ve üzerini belirtiyor. Küçük çocuklarla fiziksel kurulumu ve kesimi yetişkin yapsın. USB ve eski motor pilini ayırın. Röle, motor ve servo kablolarını kaldırın. 01’in düzeltilmiş halini USB ile yükleyin. Klipsleri yalnızca güç kesikken takıp çıkarın. Komşu halkalar birbirine değmesin. 3V ve GND arasında doğrudan kablo kısa devre yapar. 02’de de programı yükledikten sonra USB’yi ayırın, hoparlörü ekleyip kontrol edin, sonra güç verin. [Kitin yaş bilgisi](https://monkmakes.com/mb_kit) · [Kartın kullanım kılavuzu](https://microbit.org/get-started/user-guide/safety/)

### Elektriği parmağınızla izleyin

![İlk üç kablo ve ışık algılayıcısı](gorseller/01-isik-sensoru.png)

“Biri 3V’tan başlasın. Diğeri sensörün GND ucundan geri gelsin. Şimdi sayı değiştiğinde bunu hangi telden öğreniyoruz?” Çocuklar yanıt verdikten sonra terimleri yerleştirin.

| Yol | Çocuklara anlatım | Kontrol sorusu |
|---|---|---|
| 3V → kartların 3V uçları | Devreye enerji sağlar. | “Sensörün gücü nereden geliyor?” |
| GND uçları → micro:bit GND | Akımın dönüş yoludur. İki kartın gerilimi aynı noktaya göre ölçmesini sağlar. | “İki kart hangi noktayı ortak sıfır kabul ediyor?” |
| Güneş çıkışı → P2 | Işık değişince sensörün çıkış gerilimi değişir. micro:bit bunu 0–1023 aralığında bir sayıya çevirir. | “P2’ye 8 gol mü geldi, ışık ölçümü mü?” |
| P0 → hoparlör IN | Program, hoparlöre hızlı değişen bir elektrik sinyali yollar. Hoparlör bunu sese çevirir. | “Hoparlörün enerjisi hangi iki kablodan, sesin biçimi hangi kablodan geliyor?” |

**Gerilim**, iki nokta arasındaki elektriksel farktır. **Akım**, devre kapalıyken hareket eden elektrik yüküdür. 3V ile GND besleme ve ortak dönüşü sağlar. P2’de ölçtüğümüz gerilim GND’ye göredir. P2’nin ham değeri arttıkça algılayıcı daha çok ışık görüyor. Sayı lux veya volt cinsinden değildir. 440 Hz sesin saniyedeki titreşim sayısını, 120 ms ne kadar sürdüğünü anlatır. P0 ve P2’nin rolünü devre ve program belirler. P1 burada boş. [Işık algılayıcısı](https://monkmakes.com/downloads/instructions_mb_sensor.pdf#page=4) · [Analog okuma](https://makecode.microbit.org/reference/pins/analog-read-pin) · [Ses süresi ve frekansı](https://makecode.microbit.org/reference/music/play-tone)

![Hoparlörün güç ve sinyal uçları](gorseller/02-hoparlor.png)

Sensör kartının iki 3V ucu birbirine, iki GND ucu birbirine bağlıdır. Hoparlör bu ortak hatlardan güç alır. Işık bilgisi P2’ye gider, gol kararını kod verir ve P0’daki ses sinyali hoparlörün IN ucuna ulaşır. **02’de A ve B’nin bağımsız çalışması** bu ayrımı göstermek içindir. V2’nin iç hoparlörü kapalıdır, dış ses çıkışı P0’a atanır. Sesli dosyalar V2 gerektirir. [P0 seçimi](https://makecode.microbit.org/reference/pins/analog-set-pitch-pin) · [V2 ses ayarı](https://makecode.microbit.org/reference/music/set-built-in-speaker-enabled)

**Kablo bulmacası** — 02 çalışırken önce tahmin alın. Yetişkin USB’yi ayırıp yalnızca P0 → IN klipsini çıkarsın, ucu diğerlerinden uzak tutsun ve boş kaleyle yeniden başlatsın. A ile gölge deneyi çalışmalı. B’nin amaçlanan bip sesi kaybolmalı. Gücü ayırıp P0’ı geri takın ve tekrar deneyin. İkinci turu kâğıtta yapın. “P2’yi çıkarınca kesin 0 mı okuruz?” Boşta bir analog pinin değeri belirsiz olabilir. Gölge testi için sağlam bağlantı gerekir.

### Kaleyi ayarlayın

![Fener, top ve sağdaki algılayıcının yerleşimi](gorseller/03-karton-kale.png)

Maket resmi yan yerleşimi gösterir. Fener ve ışığı alan küçük parça tam karşılıklı ve top merkezinin yüksekliğinde olmalı. Klipsler için bağlantı çizimlerini kullanın. Feneri sabitleyin, dış ışığı kartonla azaltın. Topu yavaş geçirin ve geriye doğru tekrar çizgiden geçirmeden alın. Tek ışık yolu yönü ayırt edemez. Bir el de gol saydırabilir.

01’de her konumu üçer kez ölçün. Boş ölçüm için ___ / ___ / ___, gölge için ___ / ___ / ___ yazın. Bütün gölge değerleri boş değerin yarısından küçük, tekrar boşaltılan kalenin değeri en az dörtte üçü olmalı. Boşken 0 veya çok küçük bir değer okuyorsanız feneri hizalayın. Masada ışık değişirse kaleyi boşaltıp kartı yeniden başlatın. 02–06 açılışta o masanın `bos` değerini bir kez alır. 40 yalnızca alıştırmadaki örnektir.

## Altı görev için ipuçları ve beklenenler

### 01 · Işık dedektifi

“B bir fotoğrafa mı bakıyor, yoksa yeniden mi ölçüyor?” İlk B, 0 gösterir. Örnek olarak A ile 40 kaydedin. Işığı kesip B’ye basın. 40 tekrar görünür. Yeni A örneğin 8 gösterebilir. Geriye doğru giden çocuklara önce kaydetme ve gösterme bloklarının sırasını sorun.

### 02 · Kale bekçisi

“A ve B iki ayrı hattı sınayabilir mi?” Boş ölçüm 40 ise 19 için ✓, tam 20 için × bekleyin. B, 440 Hz’lik tek bir 120 ms bip gönderir. İlk ipucu olarak iki simgenin yuvalarını gösterin. Hoparlör sessizse P0 → IN ile iki besleme ucunu kontrol edin. A’daki doğru simge P2’nin çalıştığına dair ayrı kanıttır.

### 03 · Bozuk hakem

“Karanlık gördüğümüz her an yeni bir gol müdür?” A sayacı sıfırlar. Beş turun her birinde yeniden ölçülür ve 500 ms beklenir. Örnekte 40, 8, 8, 40, 8 için **3** görünür. Açılışta kaleyi boş bırakın, sonra A’dan önce ışığı kesip beş tur kapalı tutun. **5 karanlık ölçüm, bir top**. Tek okumayı döngüye taşımayı bulamazlarsa ikinci turda ışık değiştiğinde hangi bloğun bunu görebildiğini sorun.

### 04 · Tek gol

“İkinci 8 geldiğinde elindeki kart hangi yüzü gösteriyor?” A’ya kale boşken basın. Beş tur ve 500 ms bekleme sürer. `topVar = 0` yeni gole hazır, `topVar = 1` bu gölge sayıldı demektir. Aynı ölçümler bu kez **2** gol verir. Her tur başında hafızayı sıfırlamak aynı topu tekrar saydırır.

| Boş değer 40 iken | Hazırsa | Bu gölge sayılmışsa |
|---|---|---|
| 0–19 | Gol ekle ve sayıldıya geç | Bekle |
| 20–29 | Hazır kal | Sayıldı durumunda kal |
| 30 ve üzeri | Hazır kal | Yeniden hazır ol |

Dört eşit parçaya böldüğünüz 40’lık bir şeritte iki parça 20, üç parça 30 eder. Örneği iki kez sıfırdan çalıştırın. **8 → 29 → 8** tek gol, **8 → 30 → 8** iki gol verir. İkinci eşik, ışık sınırda titreşirken tekrar saymayı azaltır. [Masa kartında deneyin](atolye.html#lab)

### 05 · Kupa maçı

“Düdük her bakışta mı çalsın, sadece yeni golde mi?” Maç 0’dan başlar. Her yeni girişte önce skor artar, sonra gösterilir ve tek bip çalar. Üçüncü golde kupa kalır. Dördüncü girişte skor ve ses değişmez. Yeni deneme için kale boşken kartı yeniden başlatın. Döngünün sonundaki 50 ms beklemeye ekran ve ses süresi eklenebilir. Topu yavaşça geçirip bir sonraki atıştan önce ışığın geri dönmesine zaman verin.

![P2’den alınan beş ölçümün hafızaya, skora ve sese etkisi](gorseller/04-sinyal-akisi.png)

### 06 · Maçın hakemi · Bağımsız ödev

“Rövanş başlayınca hangi iki bilgi sıfırlanmalı, hangisi kalmalı?” 05’i sıfırdan kurarlar. Kale boşken A skoru ve top hafızasını sıfırlar, 0 gösterir. Açılış ölçümü korunur. B skoru gösterir. Maç bittiyse 500 ms sonra kupa geri gelir. B ile skora bakıp A ile rövanş başlatın. Yeni maçta ilk gölge bir gol getirmeli.

## Sonraki haftalar

**9’dan 10’a geçiş** — Her çocuk çizime bakmadan iki besleme telini ve iki sinyal yönünü göstersin. P0 kablosu eksikken hangi deneyin çalışacağını tahmin etsin. Aynı iki düşük ölçümün neden tek gol sayılabileceğini anlatsın. Zorlanırsa bir sonraki derse 02 ve “hazır / sayıldı” kartıyla başlayın.

| Hafta | Plan ve sorumluluk | Geçiş ölçütü |
|---|---|---|
| 10 · Kablosuz stadyum | Aynı düzenek hakem kartında kalsın. İkinci micro:bit kendi USB’sinden güç alsın. İki kart aynı radyo grubunda olsun. Çocuklar P2 → hakem → radyo → tabela yolunu çizsin. Her golde toplam skoru gönderin. B ile aynı skoru tekrar gönderin, yeni maçta 0 yollayın. Rolleri değiştirin. | Tabelayı maç ortasında açın. B ile 2 gelsin. Tekrar 2 gelince hâlâ 2 görünmeli. Her çocuk enerjinin nereden geldiğini, hangi mesajın taşındığını ve P0’daki sesin nerede üretildiğini anlatabilsin. |
| 11 · Fikir seçimi | Her çocuk bir ihtiyaç ve bir çizim getirsin. Otopark, sera, oyun veya kendi fikirlerinden birini birlikte seçsinler. | “Kim kullanacak, neyi ölçecek, neyi hatırlayacak, nasıl tepki verecek, nasıl sınayacağız?” sorularını yanıtlayıp ilk sürüm için tek işlev seçsinler. |
| 12 · İlk prototip | Çocuklar işi bölüp bir giriş, bir karar ve bir çıkışı çalıştırsın. 9–12. haftalar için ayrı 10 görevlik tekrar paketi bu hafta hazırlanır. | Bir normal durumu ve bir sınır durumunu yetişkin kodu düzeltmeden göstersinler. |
| 13 · Test ve iyileştirme | Takım arkadaşı beklenmeyen bir giriş denesin. Tahmin, gözlem ve düzeltmeyi yazsınlar. | Hatayı yeniden oluştursunlar. Düzelttikten sonra aynı deneyi tekrarlasınlar. |
| 14 · Sunum | İki çocuk sırayla ürünü ve bir kararın nedenini anlatsın. | Başka biri sistemi çalıştırsın. Çocuklar bir sınırı ve bir sonraki geliştirme fikrini açıklasın. |

10. haftanın sonunda çocuklar iki kartın beslemesini ve iletilen bilgiyi ayrı çizebildiğinde daha açık uçlu görevlere geçin. İleride aynı işlem birkaç yerde tekrarlanırsa fonksiyonlara geçmek için o kodu kullanın. [MakeCode radyo grubu](https://makecode.microbit.org/reference/radio/set-group) · [Sayı gönderme](https://makecode.microbit.org/reference/radio/send-number) · [Sayı alma](https://makecode.microbit.org/reference/radio/on-received-number)

## Doğrulama

`node verify_logic.cjs` üç farklı boş kale ölçümüyle düğmeleri, eşikleri, skoru, ses komutlarını, kupa ve rövanşı sınar. 12 kaynak MakeCode’da Bloklar’a dönüştü, iki dilli yorumlar açık göründü. İlk beş çiftte blok tür ve sayıları eşleşti. Simülatörde 01’de P2 değişince A güncel, B saklanan sayıyı gösterdi. Fiziksel ışık düzeneği, kart ve dış hoparlör üzerinde deneme yapılmadı.
