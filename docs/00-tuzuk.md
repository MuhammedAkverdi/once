# Once — Proje Tüzüğü

> Bu belge projenin amacını, kapsamını ve sınırlarını tanımlar. Ürünün belirleyici kaynağı: `fikirdeposu/once` içindeki dosyalar. Bu depo, o fikirlerin **uygulama** evidir.

## 1. Ürün kimliği
- **Tek cümle:** Hayatının hiç çekilmemiş fotoğraflarını getirir.
- **Kategori:** AI fotoğraf uygulaması değil → **kişisel hafıza ve yaşam çizelgesi uygulaması**; ortak arşiv (aile ya da arkadaş) opsiyonel katman.
- **Marka çalışma adı:** Once. Slogan taslağı: *"Once — the photos that never were."*
- **İlk platform:** Android. iOS ikinci aşama (kod tabanı baştan çapraz platform).

## 2. Fazlar (fikir deposundaki plana bağlı)
| Faz | İçerik | Bu depodaki karşılığı |
|---|---|---|
| 0 | Kalite/maliyet testi (Vertex AI + Nano Banana Pro) | `tools/` altında ayrı koşacak; MVP'yi bloklamaz, paralel izlenir |
| 1 | **MVP:** Yaşam Çizelgesi, Ortak Kasa (basit — aile veya arkadaş), Şablon Galerisi, kişiler arası sahneler, Dönem Motoru, Anı Anlat, Kime Benziyorsun | `mobile/` + `server/` |
| 2 | Büyüme: Hayat Filmi, Bugün O Gün, Sürpriz Albüm, hediye, evcil hayvan, restorasyon | sonrası |
| 3 | Ekosistem: mekânlar, zaman kapsülü, basılı albüm, soy ağacı | sonrası |

## 3. İlkeler
1. **Kalite kapısı olmadan çıktı gösterilmez** — benzemeyen sonuç ürün olarak sunulmaz (MVP'de mekanizma mock olsa bile arayüz bu felsefeye göre kurulur).
2. **Gizlilik baştan tasarlanır** — yüz verisi model eğitiminde kullanılmaz; rıza ekranı, silme hakkı, "AI ile üretildi" etiketi MVP kapsamındadır.
3. **Üretilen fotoğraf gerçekten ayrıştırılır** — çizelgede Once rozeti zorunlu.
4. **5 dakikada ilk "vay be" anı** — onboarding tam arşiv istemez.
5. **Ödeme duvarı ilk sihirden sonra** — asla önce değil.
6. **Birey-öncelikli** — uygulama tek kişilik arşivle tam değer verir; Ortak Kasa (aile ya da arkadaş) opsiyonel büyüme katmanıdır (KD-006).

## 4. Kapsam dışı (Sprint 0-1)
- Gerçek AI üretim entegrasyonu (önce arayüz + mock üretim hattı; Faz 0 sonuçları gelince gerçek sağlayıcı bağlanır)
- iOS derlemesi (kod iOS uyumlu yazılır ama Android önceliklidir)
- Sesli anı, Hayat Filmi, restorasyon (Faz 2+)

## 5. Kaynak referanslar (birincil kaynak)

> Fikir deposu kararları bu depoya Kıdemli/CEO tarafından işlenir; konumlandırma güncellemeleri orada yürütülür (KD-006).
- Fikir: `fikirdeposu/once/beyin-firtinasi.md`
- MVP kapsamı: `fikirdeposu/once/mvp-plani.md`
- Şablonlar: `fikirdeposu/once/sablonlar.md`
- Ekran akışları: `fikirdeposu/once/ekran-akislari.md`
- Gelir modeli: `fikirdeposu/once/gelir-modeli.md`
