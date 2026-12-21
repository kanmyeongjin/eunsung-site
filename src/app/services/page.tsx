import type { Metadata } from 'next'
import ServicesView from '@/views/ServicesView'
import { CONTENT } from '@/content/site'

const t = CONTENT.ko.servicesPage

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: { languages: { ko: '/services/', en: '/en/services/' } },
}

export default function Page() {
  return <ServicesView locale="ko" />
}
