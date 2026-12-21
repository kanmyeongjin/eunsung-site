import type { Metadata } from 'next'
import PrivacyView from '@/views/PrivacyView'
import { CONTENT } from '@/content/site'

const t = CONTENT.ko.privacy

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.description,
  alternates: { languages: { ko: '/privacy/', en: '/en/privacy/' } },
}

export default function Page() {
  return <PrivacyView locale="ko" />
}
