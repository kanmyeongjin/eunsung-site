import type { Metadata } from 'next'
import HomeView from '@/views/HomeView'
import { CONTENT } from '@/content/site'

const t = CONTENT.en.home

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: { languages: { ko: '/', en: '/en/' } },
}

export default function Page() {
  return <HomeView locale="en" />
}
