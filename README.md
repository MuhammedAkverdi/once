# Once

Once, kendi yaşamındaki hiç fotoğraflanmamış anları görmek isteyenler için tasarlanan bir mobil uygulama projesidir. Şu an yalnızca uygulama iskeleti var; aşağıdaki fikir henüz çalışmıyor, fotoğraf üretimi yok.

> **Hayatının hiç çekilmemiş fotoğrafları.**
> Hedef: İsteyen herkes kendi fotoğraflarıyla yaş yaş bir arşiv kurar; uygulama bu arşivle hiç çekilmemiş anıları, dönemine uygun ve gerçekçi fotoğraflar olarak üretir. İster tek başına, ister ailesiyle ya da arkadaşlarıyla.

- **Durum:** Erken aşama · Sprint 0 (tamamlanmadı) · herkese açık inceleme kopyası
- **İlk hedef platform:** Android (iOS sonrası)

## Şu an ne var

- Expo Router ile iki sekme: **Anım** ve **Stüdyo**. İkisi de "Yer tutucu" etiketli açıklama ekranı.
- Karanlık tema için renk, boşluk ve köşe yarıçapı sabitleri (`mobile/src/constants/theme.ts`).
- Ürün tüzüğü, karar defteri, çalışma düzeni ve sprint planı (`docs/`).

Sprint 0 planındaki çoklu dil (EN/TR) altyapısı, testler, açık tema ve üstteki profil/kredi/ayarlar girişi henüz yok. Sekme ikonları Expo şablonunun yer tutucu görselleri.

## Planlanan (henüz kodu yok)

- Kişi ekleme, fotoğrafları yaşa göre etiketleme ve yaşam çizelgesi
- Şablon galerisi ve üretim akışı (önce sahte/mock hat, gerçek AI sağlayıcısı sonra)
- İsteğe bağlı aile/arkadaş arşivi (**Ortak Kasa**), rıza ve veri silme ekranları, "AI ile üretildi" etiketi
- Backend olarak Supabase, ilerleyen sprintlerde ödeme

## Teknolojiler

Expo SDK 58, React Native, TypeScript, Expo Router.

## Depo düzeni

```
docs/           → tüzük, karar defteri, çalışma düzeni, sprint planı
mobile/         → Expo (React Native) uygulaması
```

Planda ayrıca `server` (backend) ve `tools` (üretim denemeleri) klasörleri var; henüz açılmadı.

## Hızlı başlangıç

```bash
cd mobile
npm install
npx expo start          # Metro bundler; Android cihaz/emülatör ile aç
```

Şu anki kod ortam değişkeni ya da API anahtarı istemiyor.

## Kalite kapıları

- `mobile` içinde TypeScript strict; `npx tsc --noEmit` temiz olmalı
- Lint temiz olmalı (`npm run lint`)
- Ana akışlar için test yazılmalı; henüz test ya da `npm test` betiği yok (detay: [docs/calisma-duzeni.md](docs/calisma-duzeni.md))
- Her iş bir dal (branch) üzerinde yapılır, karar defterine işlenir

## GitHub

- **Kural (KD-007):** her tutarlı, test geçmiş değişiklik tek commit + push ile uzak depoya işlenir; oturum kapanıp açıldığında çalışma GitHub'dan devam eder.

## Dokümanlar

- [docs/00-tuzuk.md](docs/00-tuzuk.md) — proje tüzüğü ve kapsam
- [docs/karar-defteri.md](docs/karar-defteri.md) — mimari/ürün kararları (ADR)
- [docs/calisma-duzeni.md](docs/calisma-duzeni.md) — ekip çalışma kuralları, rol dağılımı
- [docs/faz-1-is-kirilimi.md](docs/faz-1-is-kirilimi.md) — MVP iş kırılımı ve sprintler

## Yol haritası (özet)

Ayrıntı ve güncel sprint sırası: [docs/faz-1-is-kirilimi.md](docs/faz-1-is-kirilimi.md).

1. **Sprint 0** — repo, iskelet, navigasyon, tema, kalite kapıları (şu an)
2. **Sprint 1** — Anım sekmesi: kişi ekleme, yaşam çizelgesi, fotoğraf + yaş etiketleme
3. **Sprint 2-3** — Stüdyo: şablon galerisi, mock üretim; Anı Anlat ve Kime Benziyorsun
4. **Sprint 4-5** — Ortak Kasa, ödeme, lansman hazırlığı
