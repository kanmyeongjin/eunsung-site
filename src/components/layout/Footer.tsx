import { COMPANY } from '@/constants/site'

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
        <p className="text-base font-semibold text-white">
          {COMPANY.legalName}
          <span className="ml-2 font-normal text-white/60">{COMPANY.englishName}</span>
        </p>
        <dl className="mt-6 grid gap-x-10 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
          <dt className="text-white/45">대표이사</dt>
          <dd>{COMPANY.ceo}</dd>
          <dt className="text-white/45">사업자등록번호</dt>
          <dd>{COMPANY.businessNumber}</dd>
          <dt className="text-white/45">주소</dt>
          <dd>
            {COMPANY.address}
            <span className="block text-xs text-white/45">{COMPANY.addressEn}</span>
          </dd>
          <dt className="text-white/45">전화 · 팩스</dt>
          <dd>
            {COMPANY.phone} · {COMPANY.fax}
          </dd>
          <dt className="text-white/45">이메일</dt>
          <dd>
            <a href={`mailto:${COMPANY.email}`} className="hover:text-white hover:underline">
              {COMPANY.email}
            </a>
          </dd>
        </dl>
        <p className="mt-10 border-t border-white/15 pt-6 text-xs text-white/45">
          {COMPANY.copyright}
        </p>
      </div>
    </footer>
  )
}
