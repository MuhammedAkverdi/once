# Faz 1 — İş Kırılımı (Sprint Planı)

> Once · MVP iş kırılımı · Kaynaklar (birincil kaynak): `fikirdeposu/once/{mvp-plani,sablonlar,ekran-akislari,gelir-modeli}.md`
> Bu belge MVP'yi (Faz 1) sprintlere böler. Süre yerine **S/M/L** iş büyüklüğü kullanılır.
> İlgili kararlar: `docs/karar-defteri.md` (özellikle **KD-004** — Faz 0 paralel, MVP'yi bloklamaz) ve `docs/00-tuzuk.md`.
> Kalite kapıları ve "İş Bitti" tanımı: `docs/calisma-duzeni.md`.
> Güncelleme (2026-10-17): Konumlandırma birey-öncelikli (KD-006) — "Aile Kasası" → "Ortak Kasa" (aile ya da arkadaş, opsiyonel katman), "Once Family" → "Once Together".

## 0. Giriş — MVP hedefi

- **Tek cümle:** Hayatının hiç çekilmemiş fotoğraflarını getiren bir **kişisel hafıza** uygulaması; aile ve arkadaş katılımı opsiyoneldir.
- **MVP tanımı:** Kullanıcı arşivini kurar (Yaşam Çizelgesi), hazır şablonlarla ilk sihrini görür (Stüdyo), anıları anlatır ve istersen aile/arkadaş ortak kasasında birleştirir; ödeme/kredi ve lansman hazırlığıyla kapanır.
- **İlk platform:** **Android öncelikli** (KD-001). Kod çapraz platform yazılır ama test/derleme Android üzerinden yürür.
- **Teknoloji:** React Native + Expo (TypeScript) (KD-002); backend Supabase (KD-003). Bu kırılımda Sprint 1 **yerel depolama** ile ilerler; Supabase ilk kez backend'in zorunlu olduğu **Sprint 4**'te devreye alınır (KD-003'ün zamanlamasını bu plana göre daraltır).
- **Kuzey yıldızı:** Onboarding'den itibaren **5 dakikada ilk "vay be" anı**; **ödeme duvarı ilk sihirden sonra** (KD ve tüzük ilkeleri).
- **Kritik kısıt (KD-004):** Gerçek AI üretimi **Faz 0**'a bağlıdır. MVP **mock üretim hattı** ile ilerler; gerçek sağlayıcı Faz 0 sonucu gelince bağlanır. Bu, lansman öncesi kapatılması gereken bilinçli bir boşluktur.

### Büyüklük ölçeği
| Etiket | Anlam |
|---|---|
| **S** | Tek oturumda bitecek, tek/az dosya, az bağımlılık |
| **M** | Birkaç gün, birden çok modül, net ama orta karmaşıklık |
| **L** | Bir hafta veya daha fazla, çapraz katman (UI + veri + servis), yüksek karmaşıklık |

### Sprint haritası (özet)
| Sprint | Başlık | Büyüklük |
|---|---|---|
| **0** | Repo iskeleti, Expo, navigasyon, tema, kalite kapıları *(şu an yapılıyor)* | M |
| **1** | Yerel veri modeli + Anım sekmesi | L |
| **2** | Stüdyo — şablon galerisi + mock üretim hattı | L |
| **3** | Anı Anlat + Kime Benziyorsun + çizelgeye yerleştirme | M |
| **4** | Ortak Kasa + rıza/gizlilik + ayarlar | L |
| **5** | Ödeme (RevenueCat) + kredi + bildirimler + lansman | L |

---

## Sprint 0 — Repo iskeleti ve kalite kapıları *(ŞU AN)*

**Hedef:** Uygulamanın gövdesini ve kalite altyapısını kurmak; sonraki sprintlerin üzerine yazacağı çalışan iskeleti hazırlamak.

**Kapsam**
- Depo yapısı: `mobile/`, `server/`, `tools/`, `docs/` (KD-005).
- Expo + TypeScript (strict) uygulaması `mobile/` altında.
- Navigasyon iskeleti: **iki sekme — Anım 📖 / Stüdyo ✨** (boş ekranlar), üstte profil/kredi/ayarlar girişi.
- Tema: renk/tipografi/boşluk token'ları; koyu-açık temel.
- i18n iskeleti (Global EN + Türkçe; baştan çok dilli).
- Kalite kapıları çalışır: `npx tsc --noEmit`, lint, test koşucusu, `npx expo export --platform android`.
- Git/branch düzeni ve "İş Bitti" tanımı (`docs/calisma-duzeni.md`) yürürlükte.

**Bağımlılıklar:** Yok (başlangıç sprinti).

**Çıktı / Kabul kriteri**
- Android'de uygulama açılıyor; iki sekme arasında geçiş yapılabiliyor.
- `tsc --noEmit`, lint ve testler temiz; `expo export --platform android` başarılı.
- Tema token'ları ve i18n iskeleti bir örnek ekranda kanıtlanmış.

**Büyüklük:** M

**Demo senaryosu (elle test)**
1. `mobile/` içinde bağımlılıkları kur, `npx expo start` çalıştır.
2. Android cihaz/emülatörde aç: uygulama hatasız başlıyor.
3. **Anım** ve **Stüdyo** sekmeleri arasında geçiş yap; her sekme "yakında" yer tutucu gösteriyor.
4. Dil değiştirme arayüzüne gir, EN↔TR geçişinde örnek metin çevrilir.
5. Kalite kapılarını çalıştır (`tsc`, lint, test, export) — hepsi geçer.

---

## Sprint 1 — Yerel veri modeli + Anım sekmesi

**Hedef:** Kullanıcının kendi arşivini (istersen aile ya da arkadaşla ortak) kurabildiği çekirdek deneyimi, **yerel depolama** ile çalıştırmak (backend'a bağımlı olmadan).

**Kapsam**
- Yerel veri modeli (SQLite veya AsyncStorage): `person`, `photo`, `age_bucket` karşılıkları; doğum yılı, ilişki.
- **Kişi ekle:** ad, ilişki (ben/anne/baba/dede…), doğum yılı, (isteğe bağlı vefat yılı).
- **Kişiler listesi:** kart kart kişiler, doluluk çubuğu ("12/34 yaş dolu").
- **Yaşam Çizelgesi:** 0'dan bugüne yaş kartları; dolu kartta fotoğraf, boşta **[Doldur]**.
- **Fotoğraf yükleme + yaş etiketleme:** galeriden (çoklu) seçim, her fotoğrafa **yaş çarkıyla elle yaş atama** (otomatik yaş tahmini **yok**), aynı yaşa toplu atama.
- **Grup fotoğrafı:** "Hangisi Ali?" yüz seçimi.
- **Kalite uyarısı:** bulanık/karanlık/yüzü kapalı fotoğraf işaretlenir (kullanıcı yine de ekleyebilir).
- **Kimlik gücü göstergesi:** 🔴 1-2 · 🟡 3-5 · 🟢 6+.
- Saklama katmanı arayüz arkasında soyutlanır (Sprint 4/5'te Supabase'e taşınabilir).

**Bağımlılıklar:** Sprint 0 (navigasyon, tema, kalite kapıları).

**Çıktı / Kabul kriteri**
- Kullanıcı en az 1 kişi ekleyip fotoğraf yükleyip yaş atayabiliyor; veri uygulama yeniden açılınca korunuyor.
- Çizelge dolu/boş kartları doğru gösteriyor; kimlik gücü rozetleri doğru hesaplanıyor.
- Grup fotoğrafında yüz seçimi ve kalite uyarısı çalışıyor.
- Kalite kapıları temiz; yerel veri modeline birim testleri var.

**Büyüklük:** L

**Demo senaryosu (elle test)**
1. "Kişi ekle" → "Ali", ilişki "Ben", doğum yılı 1990.
2. Çizelgede yaş kartları oluşuyor (0…bugün); boş kartlarda **Doldur** görünüyor.
3. 10 yaşına galeriden 6 fotoğraf yükle ve hepsini **10 yaş** olarak ata → kart 🟢 oluyor.
4. 7 yaşa 1 fotoğraf ata → 🔴 uyarısı.
5. Bir grup fotoğrafı yükle → "Hangisi Ali?" → yüze dokunarak seç.
6. Bulanık bir fotoğraf yükle → kalite uyarısı çıkar, yine de eklenir.
7. Uygulamayı kapat/aç → arşiv aynen duruyor.

---

## Sprint 2 — Stüdyo: şablon galerisi + mock üretim hattı

**Hedef:** Ürünün kalbi olan Stüdyo'yu kurmak ve **mock üretim hattı** ile uçtan uca üretim deneyimini (bekleme + kalite kapısı) göstermek.

**Kapsam**
- **Şablon verisi:** 20 şablonun veri katmanı (`sablonlar.md` alanları: ad, sahne, kişiler, mod, dönem, seçenekler, katman, hassas). Kategoriler: Kendinle · Aile · Çiftler · Dönüm Noktaları · Fotoğrafa Ekle · Kutlamalar · Nostalji.
- **Şablon galerisi (ana ekran):** öne çıkanlar ⭐ (1, 4, 5, 8, 13), kategori sekmeleri, sezon bandı, kendi sahneni yaz / bir anını anlat girişleri.
- **Şablon detayı:** önizleme + açıklama, **kişi/yaş seçici** (her yuva için kişi + yaş çarkı, zayıf arşivde 🔴 uyarısı), dokunmalı seçenekler, **Dönem** (otomatik hesaplanan yıl; Sprint'ta gösterilir), **kredi maliyeti** + **[Oluştur]**.
- **Mock üretim hattı:** sahte gecikmeli, ilerlemeli üretim; 7 adımlı gerçek hattı taklit eden servis arayüzü (referans seçici → sahne planı → üretim → yüz düzeltme → dönem motoru → kalite kapısı → meta).
- **Beklenen kalite kapısı akışı (mock):** eşik altı varyasyonlar **hiç gösterilmez**; 4'ün altında kalırsa kredi kısmen iade edilir (mesaj).
- **Bekleme ve sonuç ekranı:** 4 varyasyon kaydırmalı, **Kaydet / Paylaş (filigranlı kart) / Çizelgeye yerleştir** (yerleştirme tam işlevi Sprint 3'te).
- **Dönem Motoru (mock):** doğum yılı + yaş → yıl → stil etiketi ("1997 · film fotoğrafı").
- **Fotoğrafa Ekle** akışı: foto yükle/tara, kişi+yaş seç (foto yılı varsa yaş otomatik hesaplanır, değiştirilebilir), parmakla yer işaretle.

**Bağımlılıklar:** Sprint 0 (tema/navigasyon), Sprint 1 (kişi + foto arşivi). Sprint 2, gerçek AI'a **bağlı değildir** (KD-004).

**Çıktı / Kabul kriteri**
- 20 şablon galeride listelenir; kategori ve katman (ücretsiz/premium 🔒) doğru görünür.
- Şablondan kişi/yaş seçilip mock üretim tetiklenebiliyor; bekleme → 4 varyasyon sonuç akışı uçtan uca çalışıyor.
- Kalite kapısı mock'ta eşik altı varyasyonları gizliyor ve kısmi iade mesajını gösteriyor.
- Kalite kapıları temiz; şablon verisi ve dönem motoru için testler var.

**Büyüklük:** L

**Demo senaryosu (elle test)**
1. Stüdyo sekmesine gir → 20 şablon, öne çıkanlar ve kategoriler görünüyor.
2. **Hug Your Younger Self** şablonunu aç → kişi "Ali"yi seç, yaş çarkıyla 5 yaşı seç.
3. Zayıf arşivli bir yaş seç → 🔴 "az fotoğraf var" uyarısı çıkıyor.
4. Seçenek (sarılma) ve dönem yılını kontrol et → **[Oluştur]**.
5. Bekleme ekranı ilerliyor → sonuçta 4 varyasyon geliyor.
6. Kalite kapısı senaryosunda varyasyon sayısı 4'ün altına düşürülünce kısmi iade mesajı görünüyor.
7. **Fotoğrafa Ekle** → eski bir aile fotoğrafı yükle, kişi+yaş seç, yeri işaretle, üret.

---

## Sprint 3 — Anı Anlat + Kime Benziyorsun + çizelgeye yerleştirme

**Hedef:** Fotoğrafı olmayan anıları ve viral/yüz-analizi özelliğini eklemek; üretilenleri çizelgeye bağlamak.

**Kapsam**
- **Anı Anlat akışı:** sohbet ekranı ("Hangi yıl? → Kimler? → Nerede? → Ne oluyordu? → Hava/kıyafet?") → **sahne özeti kartı** ("1998 yazı · köy · dedenle traktörün üstünde") → [Düzenle] [Oluştur].
- Anı metni + (varsa) fotoğraf çizelgeye kaydedilir (`memory` karşılığı).
- **Kime Benziyorsun? (mock skor):** "10 yaşında: Babana %87 · Annene %62" + yan yana portreler; tek dokunuşla paylaşım kartı. Ücretsiz ve sınırsız.
- Aynı Yaş sonucundan da açılabilir; mock skor üretim hattı mock'una bağlanır.
- **Çizelgeye yerleştirme (tam):** üretilen/gerçek fotoğrafı doğru yaş kartına koyma; üretilenlerde **zorunlu Once rozeti** (gerçekle karışmaz).
- **[Doldur] önerisi:** o yaş için uygun şablonları önerme (ör. 6 yaş → Okulun İlk Günü, İlk Bisiklet).

**Bağımlılıklar:** Sprint 2 (mock üretim + sonuç ekranı), Sprint 1 (çizelge ve kişi verisi).

**Çıktı / Kabul kriteri**
- Anı Anlat sohbeti özet kartına ulaşıp mock üretimle sahneye çevriliyor; anı çizelgeye kaydediliyor.
- Kime Benziyorsun mock skoru (yaş bazlı, kişi başı yüzde) gösteriliyor; paylaşım kartı oluşuyor.
- Üretilen her fotoğraf çizelgede doğru yaşa yerleşiyor ve **Once rozeti** taşıyor.
- Kalite kapıları temiz; akış ve rozet ayrımı için testler var.

**Büyüklük:** M

**Demo senaryosu (elle test)**
1. Stüdyo → **Bir anını anlat** → soruları yanıtla ("1998" / "dedem" / "köy" / "traktör" / "yaz, gündelik").
2. Özet kartını **Düzenle** ile değiştir, sonra **Oluştur** → sonuç gelir.
3. Sonuç ekranından **Çizelgeye yerleştir** → doğru yaş kartında Once rozetli olarak görünür.
4. Kişi detayında **Kime benziyorsun?** → "10 yaşında: Babana %87 · Annene %62" ve portreler.
5. Paylaş'a bas → Once filigranlı paylaşım kartı oluşuyor.
6. Boş bir yaşa **Doldur** → o yaşa uygun şablon önerileri listeleniyor.

---

## Sprint 4 — Ortak Kasa + rıza/gizlilik + ayarlar

**Hedef:** Aile ve arkadaşları ürüne bağlamak (viral + elde tutma) ve gizlilik/silme yükümlülüklerini yerine getirmek. Bu sprint Supabase backend'ini devreye alır (KD-003).

**Kapsam**
- **Supabase kurulumu:** auth (Apple/Google ile tek dokunuş), Postgres, storage; RLS ile **kasa/kişi bazlı izolasyon**.
- **Ortak Kasa (davet + ortak arşiv, aile ya da arkadaş):** kasa oluştur (ör. "Demir Ailesi") → **davet linki** (WhatsApp/iMessage/kopyala) → katılan üye aynı kişilere fotoğraf ekleyebilir.
- Faz 1'de **tek rol**: herkes katkıda bulunabilir; silme yalnız fotoğrafı ekleyen ve kasa sahibi.
- Anım sekmesinde kasa etkinliği şeridi ("Annen kasaya 8 fotoğraf ekledi").
- **Rıza ve gizlilik ekranları:** yüz verisinin model eğitiminde **kullanılmadığı**, istendiğinde silinebileceği; bölgeye göre KVKK/GDPR/BIPA metni; kabul akışı.
- **Ayarlar ve güven:** verimi indir · kişiyi sil · **tüm verimi sil** (geri alınamaz, onaylı) · vefat etmiş kişiler için bildirim kapatma · **"AI ile üretildi" etiketi her paylaşımda sabit ve kapatılamaz**.
- Yerel verinin hesaba/Supabase'e taşınması (Sprint 1 veri modeliyle uyumlu migrasyon).

**Bağımlılıklar:** Sprint 1 (veri modeli), Sprint 2/3 (üretim ve çizelge). Backend ilk kez burada zorunlu.

**Çıktı / Kabul kriteri**
- İki cihaz/hesap tek kasaya davetle katılıp ortak kişilere fotoğraf ekleyebiliyor; RLS izolasyonu kanıtlı (başka kasa verisine erişilemiyor).
- Rıza ekranı kabul edilmeden yüz/fotoğraf akışı ilerlemiyor; silme işlemleri gerçekten siliyor.
- Paylaşımlarda "AI ile üretildi" etiketi sabit görünüyor ve kapatılamıyor.
- Kalite kapıları temiz; RLS ve silme akışları için testler var.

**Büyüklük:** L

**Demo senaryosu (elle test)**
1. Kasa oluştur ("Demir Ailesi") → davet linki üret → ikinci hesaba gönder.
2. İkinci hesapla linkten gir → kasa görünüyor, var olan kişiye fotoğraf ekle.
3. Birinci hesapta Anım sekmesinde "Annen kasaya 8 fotoğraf ekledi" şeridi görünüyor.
4. Rıza ekranını reddet → fotoğraf yükleme/üretim ilerlemiyor; kabul edince ilerliyor.
5. Bir fotoğrafı sil → ilgili kayıtlar kalkıyor; **tüm verimi sil** → onay sonrası arşiv boşalıyor.
6. Bir paylaşım kartının "AI ile üretildi" etiketini kapatmayı dene → kapatılamıyor.

---

## Sprint 5 — Ödeme + kredi + bildirimler + lansman

**Hedef:** Gelir modelini ve son kullanıcı bildirimlerini devreye alıp MVP'yi lansmana hazır hale getirmek.

**Kapsam**
- **Ödeme (RevenueCat):** App/Play abonelik yönetimi; **Once Plus** ($7.99/ay · 15 kredi) ve **Once Together** ($14.99/ay · 40 ortak kredi, 6 üye); yıllık planlar.
- **Kredi paketleri:** 10 kredi $9.99 · 25 kredi $19.99 (60'lık paket lansmanda sunulmaz).
- **Kredi sistemi:** üretim = 1 kredi mantığı; kredi havuzu (Family ortak); rötuş (üretim başına 2 ücretsiz, sonrası 1 kredi = 3 rötuş).
- **Ücretsiz katman:** 1 kişi + 1 üretim + **davet ödülü** (+1/üye, en fazla 3); düşük çözünürlük; filigranlı paylaşım; premium şablon kilitleri.
- **Ödeme duvarı kuralları:** ücretsiz hak bitince, premium şablon, yüksek çözünürlük indirme, 2. kişi ekleme. **İlk sihirden önce asla tetiklenmez.**
- **Bildirimler:** "Fotoğrafın hazır" · "Annen kasaya 8 yeni fotoğraf ekledi" · "7-9 yaş arası hâlâ boş…" (haftada en fazla 1) · sezonluk ("Bayram Sabahı şablonu geldi").
- **Lansman hazırlığı:** mağaza görselleri (kahraman şablonlar 1/4/5/8/13), ilk açılış ekranı, sürüm/versiyonlama, `expo export --platform android` üretim derlemesi, son uçtan uca duman testi.

**Bağımlılıklar:** Sprint 2 (üretim/kredi tüketimi), Sprint 4 (hesap + kasa + rıza). Bildirimler auth'a, kredi ise üretim hattına bağlı.

**Çıktı / Kabul kriteri**
- Satın alma akışı test/gizli modda çalışıyor; kredi bakiyesi satın alma ve üretimle doğru güncelleniyor.
- Ücretsiz limit, davet ödülü ve ödeme duvarı tetikleyicileri kurallara uygun çalışıyor; duvar ilk sihirden önce çıkmıyor.
- Üç bildirim türü doğru olayda gönderiliyor (izin akışı onboarding bekleme ekranında isteniyor).
- Üretim Android derlemesi başarılı; duman testi uçtan uca geçiyor.
- Kalite kapıları temiz; kredi/limit mantığı için testler var.

**Büyüklük:** L

**Demo senaryosu (elle test)**
1. Yeni hesap: onboarding → 1 ücretsiz üretim tüket → ücretsiz hak bitiyor.
2. İkinci üretim dene → ödeme duvarı çıkıyor (ilk sihirden sonra).
3. Plus abone ol (test modu) → 15 kredi yükleniyor; premium şablon açılıyor; yüksek çözünürlük/filigransız indirme çalışıyor.
4. Together'a geç → 40 ortak kredi; kasaya üye davet edilince +1 ödül (en fazla 3) veriliyor.
5. Bir üretim yap → kredi 1 azalıyor; 10/25 kredi paketi satın al → bakiye artıyor.
6. Üretim sonrası "Fotoğrafın hazır" bildirimi; kasa üyesi fotoğraf ekleyince "Annen kasaya… " bildirimi geliyor.
7. Üretim Android derlemesini kur ve baştan sona akışı oynat (duman testi).

---

## Bağımlılık grafiği

```
Sprint 0 (iskelet, tema, navigasyon, kalite kapıları)   [ŞU AN]
   │
   v
Sprint 1 (yerel veri modeli + Anım sekmesi)
   │
   ├──────────────┐
   v              v
Sprint 2       (Sprint 1 verisi olmadan Stüdyo kişi/yaş seçemez)
(şablon galerisi + mock üretim)
   │
   v
Sprint 3 (Anı Anlat + Kime Benziyorsun + çizelgeye yerleştirme)
   │
   v
Sprint 4 (Ortak Kasa + Supabase + rıza/gizlilik + ayarlar)
   │
   v
Sprint 5 (ödeme/kredi + bildirimler + lansman)
```

Özet zincir: **0 → 1 → 2 → 3 → 4 → 5**.
- Sprint 2, 1'e; Sprint 3, 2'ye (ve dolaylı 1'e); Sprint 4, 1 ve 2/3'e (backend ilk kez burada); Sprint 5, 2 (üretim/kredi) ve 4'e (hesap/kasa/rıza) bağlıdır.
- İstisna — kod bağımsızlığı: **Sprint 2'nin mock üretim hattı gerçek AI'a bağlı değildir** (KD-004). Bu yüzden Faz 0 gecikse bile 0→4 zinciri akmaya devam eder; yalnızca "gerçek sağlayıcı bağlama" işi Faz 0 çıktısına bağlıdır.

---

## Riskler ve notlar

1. **Gerçek AI üretimi Faz 0'a bağlı (KD-004).** MVP **mock üretim hattı** ile gider. Arayüz, kalite kapısı ve dönem motoru mekanizmaları baştan bu felsefeye göre kurulur. **Lansman öncesi kapatılması gereken boşluk:** gerçek sağlayıcının bağlanması ve kalite eşiğinin gerçek skorlarla kanıtlanması.
2. **Kalite tezi doğrulanmadı.** "Bu benim/o" oranı hedefi > %80 (Faz 0 geçme şartı). Faz 0 başarısız olursa ürün tezi yeniden değerlendirilir; bu, mock ile kurulan arayüzü geçersiz kılmaz ama üretim katmanını etkiler.
3. **Maliyet varsayımları doğrulanmadı.** Gelir modelindeki API fiyatları tahminidir; Faz 0'da gerçek fatura ile ölçülmeli. Üretim başı maliyet $0.50 → $0.20 hedefi başa baş noktasını ~4 kat düşürür. Bu doğrulanmadan fiyat/kredi kesinleşmez.
4. **Backend girişi Sprint 4'te ve L büyüklükte.** RLS izolasyonu ve veri migrasyonu (yerel → Supabase) en riskli teknik parçadır; erken test edilmeli.
5. **Hassas içerik.** Vefat etmiş kişilerle üretim (bayram, mezuniyet, "bugün baban 60 olacaktı") için yumuşak dil, ek onay ve bildirim kapatma; Kâbe şablonunda saygı filtresi ve serbest metin yok.
6. **Gizlilik zorunlu, sonraya bırakılamaz.** Rıza ekranı, silme hakkı ve "AI ile üretildi" etiketi MVP kapsamındadır; bunlar ticari lansmanın önkoşulu.
7. **Ödeme duvarı konumu.** İlk sihirden önce **asla** tetiklenmemeli; bu, dönüşüm kadar ürün tezi için de kritik.
8. **Sezonluk takvim.** Bayram (15), Noel (16), Diwali (18), Sevgililer Günü (8), mezuniyet (11) için zamanlı içerik; lansman takvimi şablona göre planlanır.

### Faz 0 ile MVP ilişkisi (paralel hat)
| Hat | Yürütücü | Bağımlılık |
|---|---|---|
| Faz 0 — kalite/maliyet testi (Nano Banana Pro kıyası, 10 kişi "bu ben miyim?" testi) | `tools/` altında ayrı | Bağımsız; MVP'yi bloklamaz |
| Faz 1 — MVP (bu belge, Sprint 0-5) | `mobile/` + `server/` | Mock üretim ile ilerler; gerçek sağlayıcı Faz 0 sonucuna bağlı |

> Karar referansı: **KD-004** (`docs/karar-defteri.md`) — Faz 0 paralel yürütülür, MVP mock üretim hattı ile ilerler; gerçek sağlayıcı Faz 0 sonucuna göre bağlanır.
