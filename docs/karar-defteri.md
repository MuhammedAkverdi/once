# Karar Defteri (ADR) — Once

Bu dosya mimari ve ürün kararlarının kaydıdır. Her karar: tarih, karar, gerekçe, alternatifler.
Durumlar: `Kabul` · `Geçersiz` · `Yerine geçildi`

---

## KD-001 — Android öncelikli geliştirme
- **Tarih:** 2026-10-17
- **Karar:** İlk hedef platform Android. iOS derlemesi ve App Store hazırlığı sonraki aşama.
- **Gerekçe:** Product owner'ın cihazı Android; test döngüsü fiziksel cihazda hızlı olacak.
- **Sonuç:** Kod tabanı baştan çapraz platform (iOS'u bozmayacak şekilde) yazılır ama test/derleme Android üzerinden yürür.
- **Durum:** Kabul

## KD-002 — React Native + Expo
- **Tarih:** 2026-10-17
- **Karar:** Mobil istemci React Native + Expo (TypeScript).
- **Gerekçe:** Fikir deposundaki teknik mimari önerisi; iOS+Android tek kod; Expo ile Android cihaza hızlı dağıtım (Expo Go / EAS).
- **Alternatifler:** Flutter (reddedildi: ekipte JS/TS hakimiyeti ve dokümanlarla uyum), native (reddedildi: tek kod tabanı avantajı kaybolur).
- **Durum:** Kabul

## KD-003 — Backend: Supabase
- **Tarih:** 2026-10-17
- **Karar:** Backend olarak Supabase (auth, Postgres, storage, RLS) hedeflenir. Sprint 0'da gerekmez; Sprint 1'de kurulur.
- **Gerekçe:** Fikir deposundaki mimari; RLS ile aile/kasa bazlı izolasyon doğal karşılıyor.
- **Durum:** Kabul (Sprint 1'de uygulanacak)

## KD-004 — Faz 0 paralel, MVP'yi bloklamaz
- **Tarih:** 2026-10-17
- **Karar:** AI üretim kalitesi testi (Faz 0) ayrı bir hat olarak `tools/` altında yürütülür. MVP arayüzü **mock üretim hattı** ile ilerler; gerçek sağlayıcı Faz 0 sonucuna göre bağlanır.
- **Gerekçe:** Product owner MVP çıkarılmasını istedi. Mock ile arayüz/akış doğrulanırken kalite tezi paralel kanıtlanır.
- **Risk:** Gerçek üretim ilk günden olmayacak; bu, demo/lansman öncesi kapatılması gereken bir boşluktur.
- **Durum:** Kabul

## KD-005 — Depo yapısı ve roller
- **Tarih:** 2026-10-17
- **Karar:** `mobile/`, `server/`, `tools/`, `docs/`. Yönetici (CEO) kod yazmaz; kod işleri worker agentlara delege edilir.
- **Durum:** Kabul

## KD-006 — Birey-öncelikli konumlandırma
- **Tarih:** 2026-10-17
- **Karar:** Once bir "aile uygulaması" değildir. Birey-öncelikli: isteyen herkes kendi fotoğraflarıyla yaş yaş arşiv kurar ve istediği yaştaki halini istediği yerde/mekânda üretir. Aile VE arkadaş katılımı opsiyonel **Ortak Kasa** katmanıdır (davetle katkı). Terminoloji: "Aile Kasası" → "Ortak Kasa"; "Once Family" → "Once Together".
- **Gerekçe:** Ürün sahibinin kararı — uygulama tek başına tam değer vermelidir; aile/arkadaş ortak arşivi büyüme kanalıdır, zorunluluk değil.
- **Sonuç:** `fikirdeposu/once` dokümanları ve bu deponun dokümanları yeni konumlandırmaya göre güncellendi.
- **Durum:** Kabul

## KD-007 — GitHub üzerinde geliştirme
- **Tarih:** 2026-10-17
- **Karar:** Tüm geliştirme GitHub üzerinden yürütülür: her tutarlı ve test geçmiş değişiklik tek commit + push ile uzak depoya işlenir. Depo: https://github.com/MuhammedAkverdi/once_app (private). Yerel-only çalışma yoktur.
- **Gerekçe:** Sistem/oturum kapanıp açıldığında çalışma durumunun kaybolmaması; kaldığı yerden devam.
- **Sonuç:** docs/calisma-duzeni.md §2 güncellendi; orkestrasyon notları `docs/orkestrasyon-notlari.md` dosyasında tutulur ve her adımda güncellenir.
- **Durum:** Kabul
