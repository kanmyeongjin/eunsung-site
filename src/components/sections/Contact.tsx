import { COMPANY } from '@/constants/site'

const MAP_URL =
  'https://map.naver.com/p/search/%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C%20%EB%8F%99%EC%9E%91%EA%B5%AC%20%EC%83%81%EB%8F%84%EB%A1%9C%20129'

export default function Contact() {
  return (
    <div>
      <p className="text-sm text-steel">대표전화</p>
      <a
        href={`tel:${COMPANY.phone}`}
        className="mt-1 block text-3xl font-bold tracking-tight hover:text-fire md:text-4xl"
      >
        {COMPANY.phone}
      </a>
      <dl className="mt-8 space-y-3 text-[15px]">
        <div className="flex gap-4">
          <dt className="w-14 flex-shrink-0 text-steel">팩스</dt>
          <dd>{COMPANY.fax}</dd>
        </div>
        <div className="flex gap-4">
          <dt className="w-14 flex-shrink-0 text-steel">이메일</dt>
          <dd>
            <a href={`mailto:${COMPANY.email}`} className="underline decoration-rule underline-offset-4 hover:decoration-fire">
              {COMPANY.email}
            </a>
          </dd>
        </div>
        <div className="flex gap-4">
          <dt className="w-14 flex-shrink-0 text-steel">주소</dt>
          <dd>
            {COMPANY.address}
            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block text-sm text-steel underline decoration-rule underline-offset-4 hover:text-ink hover:decoration-fire"
            >
              네이버 지도에서 위치 보기
            </a>
          </dd>
        </div>
      </dl>
    </div>
  )
}
