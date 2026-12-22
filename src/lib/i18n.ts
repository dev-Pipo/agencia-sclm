import pt from '../i18n/pt.json';
import es from '../i18n/es.json';
import en from '../i18n/en.json';
import { withBase } from './url';

export type SupportedLang = 'pt' | 'es' | 'en';
export type I18nDict = typeof pt;

export const SUPPORTED_LANGS: SupportedLang[] = ['pt', 'es', 'en'];

const dicts: Record<SupportedLang, I18nDict> = {
  pt,
  es,
  en,
};

export function getDict(lang: SupportedLang = 'pt'): I18nDict {
  return dicts[lang] ?? pt;
}

export function localizePath(path: string, lang: SupportedLang = 'pt'): string {
  if (
    !path ||
    path.startsWith('#') ||
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('tel:')
  ) {
    return path;
  }

  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'pt') {
    return withBase(normalized);
  }
  return withBase(`/${lang}${normalized}`);
}

export function stripLangPrefix(pathname: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  let clean = pathname || '/';

  if (base && base !== '/' && clean.startsWith(base)) {
    clean = clean.slice(base.length) || '/';
  }

  if (clean === '/es' || clean === '/en') {
    return '/';
  }
  if (clean.startsWith('/es/')) {
    return clean.slice(3) || '/';
  }
  if (clean.startsWith('/en/')) {
    return clean.slice(3) || '/';
  }
  return clean.startsWith('/') ? clean : `/${clean}`;
}

export function switchLangPath(currentPathname: string, targetLang: SupportedLang): string {
  const stripped = stripLangPrefix(currentPathname);
  return localizePath(stripped, targetLang);
}
