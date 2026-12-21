import type { Locale } from '@/content/site'

export function localeFromPath(pathname: string): Locale {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'ko'
}

// 언어 공통 경로('/about/')를 해당 언어 주소로
export function localePath(locale: Locale, path: string): string {
  return locale === 'en' ? `/en${path}` : path
}

// 지금 보는 페이지의 다른 언어 주소
export function switchPath(pathname: string): string {
  const withSlash = pathname.endsWith('/') ? pathname : `${pathname}/`
  if (localeFromPath(pathname) === 'en') {
    const rest = withSlash.replace(/^\/en/, '')
    return rest === '' ? '/' : rest
  }
  return `/en${withSlash}`
}

// 언어 공통 경로 (활성 메뉴 판정용)
export function basePath(pathname: string): string {
  const withSlash = pathname.endsWith('/') ? pathname : `${pathname}/`
  return withSlash.replace(/^\/en(?=\/)/, '') || '/'
}
