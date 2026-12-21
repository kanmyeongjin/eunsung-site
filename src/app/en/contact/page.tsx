import type { Metadata } from 'next'
import ContactView from '@/views/ContactView'
import { CONTENT } from '@/content/site'

const t = CONTENT.en.contact

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: { languages: { ko: '/contact/', en: '/en/contact/' } },
}

export default function Page() {
  return <ContactView locale="en" />
}
