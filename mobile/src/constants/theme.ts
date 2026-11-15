/**
 * Once — arayüz paleti ve temel ölçekler.
 * Karanlık tema, amber vurgu. Ekranlar renkleri buradan alır; doğrudan renk yazmaz.
 */
export const theme = {
  /** Uygulama arka planı */
  bg: '#0D0C0B',
  /** Kart / birincil yüzey */
  surface: '#171614',
  /** İkincil yüzey */
  surface2: '#22201D',
  /** Ayırıcı çizgi */
  line: 'rgba(255,255,255,0.08)',
  /** Birincil metin */
  text: '#F4F1EC',
  /** İkincil metin */
  text2: '#A9A39B',
  /** Sessiz metin */
  text3: '#6F6A63',
  /** Amber vurgu */
  accent: '#E9A25F',
  /** Vurgu üzerindeki mürekkep */
  accentInk: '#1A1208',
  /** Olumlu / tamam */
  ok: '#7FB77E',
  /** Orta / uyarı */
  mid: '#E2B451',
  /** Düşük / hata */
  low: '#D9705F',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 20,
} as const;

export type ThemeColor = keyof typeof theme;