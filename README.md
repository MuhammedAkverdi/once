# Once

> **Hayatının hiç çekilmemiş fotoğrafları.**
> İsteyen herkes kendi fotoğraflarıyla yaş yaş bir arşiv kurar; uygulama bu arşivle hiç çekilmemiş anıları, dönemine uygun ve gerçekçi fotoğraflar olarak üretir. İster tek başına, ister ailesiyle ya da arkadaşlarıyla.

- **Durum:** Aktif geliştirme · Sprint 0
- **İlk hedef platform:** Android (iOS sonrası)

## Depo düzeni

```
once_app/
  docs/           → tüzük, karar defteri, planlar, mimari
  mobile/         → Expo (React Native) uygulaması — Once mobile client
  server/         → backend (sonradan açılacak)
  tools/          → scriptler, pipeline denemeleri (sonradan açılacak)
```

## Hızlı başlangıç

```bash
cd mobile
npm install
npx expo start          # Metro bundler; Android cihaz/emülatör ile aç
```

## Kalite kapıları

- `mobile` içinde TypeScript strict; `tsc --noEmit` temiz olmalı
- Lint temiz olmalı
- Ana akışlar için test yazılmalı (detay: [docs/calisma-duzeni.md](docs/calisma-duzeni.md))
- Her iş bir dal (branch) üzerinde yapılır, karar defterine işlenir

## GitHub

- **Kural (KD-007):** her tutarlı, test geçmiş değişiklik tek commit + push ile uzak depoya işlenir; oturum kapanıp açıldığında çalışma GitHub'dan devam eder.

## Dokümanlar

- [docs/00-tuzuk.md](docs/00-tuzuk.md) — proje tüzüğü ve kapsam
- [docs/karar-defteri.md](docs/karar-defteri.md) — mimari/ürün kararları (ADR)
- [docs/calisma-duzeni.md](docs/calisma-duzeni.md) — ekip çalışma kuralları, rol dağılımı
- [docs/faz-1-is-kirilimi.md](docs/faz-1-is-kirilimi.md) — MVP iş kırılımı ve sprintler

## Yol haritası (özet)

1. **Sprint 0** — repo, iskelet, navigasyon, tema, kalite kapıları (şu an)
2. **Sprint 1+** — Anım sekmesi: kişi ekleme, yaşam çizelgesi, fotoğraf + yaş etiketleme
3. **Stüdyo** — şablon galerisi, üretim akışı (önce mock, sonra gerçek AI)
4. **Ortak Kasa, ödeme, lansman hazırlığı**
