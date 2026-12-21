import type { NavItem, ServiceDetail, OverviewItem } from '@/types'

// 출처: 사업자등록증명(동작세무서, 2026-09-28 발급)
export const COMPANY = {
  name: '은성이앤지',
  legalName: '주식회사 은성이앤지',
  englishName: 'eunsung&G Co.Ltd',
  ceo: '간영석',
  foundedDate: '2012년 8월',
  businessNumber: '108-86-02738',
  businessType: '건설업 (전문소방시설공사업, 기계설비공사업)',
  address: '서울특별시 동작구 상도로 129 (상도동, 남광빌딩 401호)',
  addressEn: 'Rm 401, 129 Sangdo-ro, Dongjak-gu, Seoul 06950, Republic of Korea',
  phone: '02-812-6988',
  fax: '02-813-5481',
  email: 'admin@eunsungeng.co.kr',
  copyright: `© ${new Date().getFullYear()} eunsung&G Co.Ltd. All rights reserved.`,
} as const

export const NAV_ITEMS: NavItem[] = [
  { label: '홈', href: '/' },
  { label: '회사소개', href: '/about/' },
  { label: '사업분야', href: '/services/' },
]

export const CEO_GREETING = `안녕하십니까. 주식회사 은성이앤지 대표 간영석입니다.

저희 은성이앤지는 소방시설과 기계설비 공사를 중심으로 건축물의 보이지 않는 곳에서 사람의 안전과 쾌적한 환경을 지키는 일을 하고 있습니다.

정직한 시공과 철저한 품질 관리로 고객 여러분께 신뢰를 드리겠습니다.

앞으로도 변함없는 관심과 성원을 부탁드립니다.`

export const COMPANY_OVERVIEW: OverviewItem[] = [
  { label: '상호', value: `${COMPANY.legalName} (${COMPANY.englishName})` },
  { label: '대표이사', value: COMPANY.ceo },
  { label: '설립', value: COMPANY.foundedDate },
  { label: '사업자등록번호', value: COMPANY.businessNumber },
  { label: '업종', value: COMPANY.businessType },
  { label: '주소', value: COMPANY.address },
]

export const SERVICE_DETAILS: ServiceDetail[] = [
  {
    id: 'fire',
    title: '소방설비',
    subtitle: '스프링클러·소화설비',
    description:
      '건축물의 화재 안전을 위한 소방설비를 전문으로 시공합니다. 관련 법령과 화재안전기준에 맞춰 시공합니다.',
    scope: [
      '스프링클러 배관 및 헤드 설치',
      '옥내·옥외 소화전 설치',
      '자동화재탐지설비 (감지기·수신기)',
      '비상방송 및 유도등 설치',
      '가스계 소화설비 시공',
      '소화펌프실 배관 시공',
    ],
  },
  {
    id: 'mechanical',
    title: '기계설비',
    subtitle: '공조·냉난방·환기 시스템',
    description:
      '건축물의 쾌적한 실내 환경을 위한 공조, 냉난방, 환기 시스템을 전문으로 시공합니다. 현장 조건에 맞춰 배관과 장비를 시공합니다.',
    scope: [
      '냉온수 배관 설치 및 시공',
      '덕트 제작 및 설치',
      '공조기(AHU) 설치',
      '냉난방기 배관 시공',
      '환기팬 및 환기 시스템 설치',
      '보일러·냉동기 설치',
    ],
  },
  {
    id: 'sanitary',
    title: '위생설비',
    subtitle: '급배수·위생기구 설치',
    description:
      '건축물의 급수·배수·위생기구 설치를 전문으로 시공합니다. 누수와 역류가 없도록 배관을 시공합니다.',
    scope: [
      '급수·급탕 배관 시공',
      '배수·오수 배관 시공',
      '위생기구 (세면기·변기·욕조 등) 설치',
      '정화조 및 오수처리 시설',
      '우수·잡배수 배관 시공',
      '수도계량기 및 밸브류 설치',
    ],
  },
]
