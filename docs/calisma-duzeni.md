# Çalışma Düzeni — Once

## 1. Roller ve model atamaları

| Rol | Kim | Sorumluluk |
|---|---|---|
| **CEO / Orkestratör** | GLM 5.3 High (Sol) | Mimari karar, iş kırılımı, delegasyon, çakışma çözümü, kalite kabulü. **Kod yazmaz.** |
| **Kıdemli geliştirici** | MiMo V2.6 Pro (high) | Orta-yüksek karmaşıklıkta uygulama kodlaması, refactor, test |
| **Genel geliştirici / bug avcısı** | DeepSeek V4.1 Flash (high) | Genel kodlama, zor bug çözümü, çok dosyalı işler |
| **İkinci görüş / analiz** | zen-worker (ücretsiz) | Bağımsız analiz, ikinci implementasyon yolu, doküman |
| **Ucuz gözden geçirme** | cheap-reviewer | Salt-okunur kod incelemesi, hızlı kalite kontrolü |
| **Keşif** | explore agent | Kod tabanı aramaları, "bu nerede tanımlı" soruları |

> Kural: Worker'lar **tek seferde sınırlı, iyi tanımlı** iş alır. Kritik mimari ve paylaşılan dosyalar (navigasyon, tema, tip tanımları) değişecekse **önce CEO onayı** alınır.

## 2. Dal (branch) stratejisi
- `main` → her zaman çalışır ve test geçmiş durumda.
- İş dalları: `feat/<kısa-ad>`, `fix/<kısa-ad>`, `chore/<kısa-ad>`
- Bir iş bitince: kalite kapıları geçmeli → `main`'e birleştirilir (merge) → dal silinir.
- **Push zorunlu** (KD-007): her tutarlı, test geçmiş değişiklik uzak depoya (GitHub: MuhammedAkverdi/once_app) commit + push ile işlenir.

## 3. Tanımlı İş Bitti (Definition of Done)
Bir iş ancak şu şartlarla "bitti" sayılır:
1. `npx tsc --noEmit` temiz
2. Lint temiz (`npm run lint`)
3. İlgili testler yazıldı ve geçiyor (`npm test`)
4. Android'de çalıştığı kanıtlandı (en az: `npx expo export --platform android` başarılı, tercihen cihazda görsel doğrulama)
5. Değişiklik tek ve tutarlı bir commit olarak işlendi
6. Gerekiyorsa karar defterine işlendi

## 4. Kanıt kuralı
- **Test/terminal çıktısı olmadan "başarılı" raporlanamaz.**
- Doğrulanmayan bilgi **UNKNOWN** olarak işaretlenir; uydurulmaz.
- Agent raporları komut + çıktı özeti içermeli.

## 5. Sprint döngüsü
1. CEO iş kırılımını yazar (`docs/faz-1-is-kirilimi.md`)
2. Her iş için: hedef, kapsam, dosyalar, kabul kriteri, test
3. Worker'a delege → teslim → CEO kabulü (kalite kapıları)
4. Başarısızsa: hata kanıtıyla yeniden ver (maks 3 deneme) → olmazsa **BLOKE**
5. Bloke işe bağlı işler durur; bağımsız işler devam eder

## 6. İletişim dili
Kod, isimlendirme ve commit mesajları **İngilizce**; doküman ve raporlar **Türkçe**.

## 7. Orkestrasyon notları (compaction-dayanıklılık)
- `docs/orkestrasyon-notlari.md` dosyası lider tarafından **her geliştirme adımında** kısa notla güncellenir: yapılan iş, karar, sonraki adım.
- Compact (bağlam yenileme) atılmadan ÖNCE bu dosya güncellenir; compact sonrası ilk iş dosyayı okuyup durumun geri yüklenmesidir.
- Uzun süreli durumun asıl yedeği Git + GitHub'dır (KD-007); notlar oturum içi elle-çabuk özettir.
