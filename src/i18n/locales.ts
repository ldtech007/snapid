export type LocaleCode =
  | 'en'
  | 'ja'
  | 'ko'
  | 'es'
  | 'de'
  | 'fr'
  | 'pt-br'
  | 'zh-tw'
  | 'zh-cn';

export interface LocaleMeta {
  code: LocaleCode;
  hreflang: string;
  ogLocale: string;
  label: string;
  shortCode: string;
  prefix: string;
}

export const LOCALES: LocaleMeta[] = [
  { code: 'en', hreflang: 'en', ogLocale: 'en_US', label: 'English', shortCode: 'EN', prefix: '' },
  { code: 'ja', hreflang: 'ja', ogLocale: 'ja_JP', label: '日本語', shortCode: 'JA', prefix: '/ja' },
  { code: 'ko', hreflang: 'ko', ogLocale: 'ko_KR', label: '한국어', shortCode: 'KO', prefix: '/ko' },
  { code: 'es', hreflang: 'es', ogLocale: 'es_ES', label: 'Español', shortCode: 'ES', prefix: '/es' },
  { code: 'de', hreflang: 'de', ogLocale: 'de_DE', label: 'Deutsch', shortCode: 'DE', prefix: '/de' },
  { code: 'fr', hreflang: 'fr', ogLocale: 'fr_FR', label: 'Français', shortCode: 'FR', prefix: '/fr' },
  { code: 'pt-br', hreflang: 'pt-BR', ogLocale: 'pt_BR', label: 'Português', shortCode: 'PT', prefix: '/pt-br' },
  { code: 'zh-tw', hreflang: 'zh-TW', ogLocale: 'zh_TW', label: '繁體中文', shortCode: '繁', prefix: '/zh-tw' },
  { code: 'zh-cn', hreflang: 'zh-CN', ogLocale: 'zh_CN', label: '简体中文', shortCode: '简', prefix: '/zh-cn' },
];

export const SITE_URL = 'https://snapid.ldtiger.com';
export const APP_STORE_URL = 'https://apps.apple.com/us/app/snapid-passport-photo-id/id6838270628';
export const APP_STORE_CN_URL =
  'https://apps.apple.com/cn/app/%E9%9A%8F%E6%8B%8D%E8%AF%81%E4%BB%B6%E7%85%A7-%E4%B8%80%E5%AF%B8%E4%BA%8C%E5%AF%B8%E6%8A%A4%E7%85%A7%E7%AD%BE%E8%AF%81%E7%94%B5%E5%AD%90%E7%85%A7%E6%8D%A2%E5%BA%95%E8%89%B2%E5%88%B6%E4%BD%9C/id6838270628';
export const PRIVACY_URL = 'https://www.ldtiger.com/snapid_privacy-policy.html';
export const TERMS_URL = 'https://www.ldtiger.com/snapid_terms-of-service.html';

const APP_STORE_URLS: Record<LocaleCode, string> = {
  en: APP_STORE_URL,
  ja: 'https://apps.apple.com/jp/app/snapid-%E8%A8%BC%E6%98%8E%E5%86%99%E7%9C%9F-%E3%83%91%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%88%E5%86%99%E7%9C%9F%E4%BD%9C%E6%88%90/id6838270628',
  ko: 'https://apps.apple.com/kr/app/snapid-%EC%97%AC%EA%B6%8C%EC%82%AC%EC%A7%84-%EC%A6%9D%EB%AA%85%EC%82%AC%EC%A7%84-%EB%A7%8C%EB%93%A4%EA%B8%B0/id6838270628',
  es: 'https://apps.apple.com/es/app/snapid-foto-carnet-pasaporte/id6838270628',
  de: 'https://apps.apple.com/de/app/snapid-passfoto-ausweisfoto/id6838270628',
  fr: 'https://apps.apple.com/fr/app/snapid-photo-didentit%C3%A9-visa/id6838270628',
  'pt-br': 'https://apps.apple.com/br/app/snapid-foto-3x4-e-passaporte/id6838270628',
  'zh-tw':
    'https://apps.apple.com/tw/app/%E9%9A%A8%E6%8B%8D%E8%AD%89%E4%BB%B6%E7%85%A7-%E4%B8%80%E5%AF%B8%E4%BA%8C%E5%AF%B8%E8%AD%B7%E7%85%A7%E7%B0%BD%E8%AD%89%E5%A4%A7%E9%A0%AD%E7%85%A7%E5%8E%BB%E8%83%8C%E8%A3%BD%E4%BD%9C/id6838270628',
  'zh-cn': APP_STORE_CN_URL,
};

export function getAppStoreUrl(code: LocaleCode): string {
  return APP_STORE_URLS[code] ?? APP_STORE_URL;
}

export function getLocaleMeta(code: LocaleCode): LocaleMeta {
  return LOCALES.find((l) => l.code === code) ?? LOCALES[0];
}

export function localePath(code: LocaleCode, subPath = '/'): string {
  const meta = getLocaleMeta(code);
  const clean = subPath.startsWith('/') ? subPath : `/${subPath}`;
  if (clean === '/') {
    return meta.prefix ? `${meta.prefix}/` : '/';
  }
  const withTrailing = clean.endsWith('/') ? clean : `${clean}/`;
  return `${meta.prefix}${withTrailing}`;
}
