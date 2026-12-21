import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

const BASE = 'https://www.eunsungeng.co.kr'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/about/', '/services/', '/contact/', '/privacy/'].flatMap((p) => [p, `/en${p}`]).map((path) => ({
    url: `${BASE}${path}`,
  }))
}
