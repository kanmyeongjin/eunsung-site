import type { Metadata } from 'next'
import AboutView from '@/views/AboutView'
import { CONTENT } from '@/content/site'

const t = CONTENT.ko.about

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: { languages: { ko: '/about/', en: '/en/about/' } },
}

export default function Page() {
  return <AboutView locale="ko" />
}
