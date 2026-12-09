export const site = {
  name: 'DaGaLi',
  appName: 'DaGaLi Client',
  abbreviation: 'DGL',
  expansion: 'dDal gGak Life',
  origin: 'https://ddal.ggak.life',
  repository: 'https://github.com/jujinkim/dgl-client',
  packageId: 'kim.jujin.dglc',
  contentReviewed: '2026-12-09',
} as const;

export type Language = 'en' | 'ko';
export const localePath = (language: Language) =>
  language === 'ko' ? '/ko/' : '/';

type Download = {
  id: 'apple' | 'google' | 'desktop';
  label: Record<Language, string>;
  available: boolean;
  destination: string | null;
};

// Release requires explicit configuration, copy review and corresponding test updates.
// No numeric Apple App Store ID has been assigned; never synthesize one.
export const downloads: readonly Download[] = [
  {
    id: 'apple',
    label: { en: 'Apple App Store', ko: 'Apple App Store' },
    available: false,
    destination: null,
  },
  {
    id: 'google',
    label: { en: 'Google Play', ko: 'Google Play' },
    available: true,
    destination: `https://play.google.com/store/apps/details?id=${site.packageId}`,
  },
  {
    id: 'desktop',
    label: { en: 'Desktop download', ko: '데스크톱 다운로드' },
    available: true,
    destination: `${site.repository}/releases/latest`,
  },
];
