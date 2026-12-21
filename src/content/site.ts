// 사실 정보 출처: 사업자등록증명(동작세무서, 2026-09-28 발급). 근거 없는 실적·수치는 넣지 않는다.
export type Locale = 'ko' | 'en'

export const COMPANY = {
  englishName: 'eunsung&G Co.Ltd',
  businessNumber: '108-86-02738',
  email: 'admin@eunsungeng.co.kr',
  phone: '02-812-6988',
  fax: '02-813-5481',
  phoneIntl: '+82-2-812-6988',
  faxIntl: '+82-2-813-5481',
  mapUrl:
    'https://map.naver.com/p/search/%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C%20%EB%8F%99%EC%9E%91%EA%B5%AC%20%EC%83%81%EB%8F%84%EB%A1%9C%20129',
  copyright: `© ${new Date().getFullYear()} eunsung&G Co.Ltd. All rights reserved.`,
} as const

export type Service = {
  id: 'fire' | 'mechanical' | 'sanitary'
  title: string
  subtitle: string
  paragraphs: string[]
  scope: string[]
}

type Pair = { label: string; value: string }

export type Content = {
  legalName: string
  ceo: string
  address: string
  hours: string
  phone: string
  fax: string
  nav: { label: string; path: string }[]
  langSwitchLabel: string
  footer: { ceo: string; businessNumber: string; address: string; phoneFax: string; hours: string; email: string; privacy: string }
  home: {
    metaTitle: string
    metaDescription: string
    headline: string[]
    lead: string
    primaryCta: string
    secondaryCta: string
    servicesHeading: string
    servicesMore: string
    scopeSuffix: string
    infoHeading: string
    contactHeading: string
    diagramCaption: string
    diagram: { crossMain: string; alarmValve: string; head: string; pumpRoom: string }
  }
  overview: Pair[]
  services: Service[]
  servicesPage: { metaTitle: string; metaDescription: string; title: string; description: string; scopeHeading: string; jumpLabel: string }
  about: {
    metaTitle: string
    metaDescription: string
    title: string
    description: string
    greetingHeading: string
    greeting: string
    signature: string
    photoAlt: string
    photoCaption: string
    overviewHeading: string
    locationHeading: string
  }
  contact: {
    labels: { main: string; fax: string; email: string; address: string; map: string }
    metaTitle: string
    metaDescription: string
    title: string
    description: string
    tipsHeading: string
    tips: string[]
    emailNote: string
  }
  privacy: {
    metaTitle: string
    title: string
    description: string
    sections: { title: string; body: string }[]
    officerHeading: string
    officer: Pair[]
    effective: string
  }
}

const SERVICES_KO: Service[] = [
  {
    id: 'fire',
    title: '소방설비',
    subtitle: '스프링클러·소화설비',
    paragraphs: [
      '건축물의 화재 안전을 위한 소방설비를 시공합니다. 관련 법령과 화재안전기준에 맞춰 시공합니다.',
      '스프링클러와 소화전 같은 수계 소화설비부터 자동화재탐지설비, 비상방송·유도등, 가스계 소화설비까지 건물 용도와 규모에 맞는 설비를 설치합니다. 시공 후에는 작동 시험으로 설비가 제대로 동작하는지 확인합니다.',
    ],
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
    paragraphs: [
      '건축물의 쾌적한 실내 환경을 위한 공조, 냉난방, 환기 시스템을 시공합니다. 현장 조건에 맞춰 배관과 장비를 시공합니다.',
      '냉온수 배관과 덕트, 공조기와 환기 설비, 보일러·냉동기 같은 열원 장비의 설치와 배관 연결을 맡습니다. 기존 건물의 노후 설비 교체와 개보수 공사도 합니다.',
    ],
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
    paragraphs: [
      '건축물의 급수·배수·위생기구 설치를 시공합니다. 누수와 역류가 없도록 배관을 시공합니다.',
      '급수·급탕 배관과 배수·오수 배관, 세면기·변기 같은 위생기구 설치를 함께 진행합니다. 시공 후 수압 시험과 통수 시험으로 누수를 점검합니다.',
    ],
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

const SERVICES_EN: Service[] = [
  {
    id: 'fire',
    title: 'Fire protection',
    subtitle: 'Sprinkler and fire suppression systems',
    paragraphs: [
      'We install fire protection systems that keep buildings and the people in them safe, in line with Korean fire safety laws and standards.',
      'Our work covers water-based systems such as sprinklers and hydrants, automatic fire detection, emergency broadcasting and exit lighting, and gaseous fire suppression, sized to each building’s use and scale. Every system is function-tested after installation.',
    ],
    scope: [
      'Sprinkler piping and heads',
      'Indoor and outdoor fire hydrants',
      'Automatic fire detection (detectors and control panels)',
      'Emergency broadcasting and exit lighting',
      'Gaseous fire suppression systems',
      'Fire pump room piping',
    ],
  },
  {
    id: 'mechanical',
    title: 'Mechanical',
    subtitle: 'HVAC and ventilation systems',
    paragraphs: [
      'We install HVAC and ventilation systems for comfortable indoor environments, fitting piping and equipment to the conditions of each site.',
      'This includes chilled and hot water piping, ductwork, air handling units, ventilation, and heat source equipment such as boilers and chillers. We also replace and refurbish ageing systems in existing buildings.',
    ],
    scope: [
      'Chilled and hot water piping',
      'Duct fabrication and installation',
      'Air handling units (AHU)',
      'Heating and cooling unit piping',
      'Ventilation fans and systems',
      'Boilers and chillers',
    ],
  },
  {
    id: 'sanitary',
    title: 'Plumbing',
    subtitle: 'Water supply, drainage and fixtures',
    paragraphs: [
      'We install water supply, drainage and sanitary fixtures, with piping laid to prevent leaks and backflow.',
      'Water and hot water supply piping, drainage and sewage piping, and fixtures such as washbasins and toilets are installed together. Pressure and flow tests check for leaks once installation is complete.',
    ],
    scope: [
      'Water and hot water supply piping',
      'Drainage and sewage piping',
      'Sanitary fixtures (washbasins, toilets, baths)',
      'Septic and sewage treatment facilities',
      'Rainwater and grey water piping',
      'Water meters and valves',
    ],
  },
]

const KO: Content = {
  legalName: '주식회사 은성이앤지',
  ceo: '간영석',
  address: '서울특별시 동작구 상도로 129 (상도동, 남광빌딩 401호)',
  hours: '평일 09:00~18:00 (주말·공휴일 휴무)',
  phone: COMPANY.phone,
  fax: COMPANY.fax,
  nav: [
    { label: '홈', path: '/' },
    { label: '회사소개', path: '/about/' },
    { label: '사업분야', path: '/services/' },
    { label: '문의', path: '/contact/' },
  ],
  langSwitchLabel: 'English로 보기',
  footer: {
    ceo: '대표이사',
    businessNumber: '사업자등록번호',
    address: '주소',
    phoneFax: '전화 · 팩스',
    hours: '업무시간',
    email: '이메일',
    privacy: '개인정보처리방침',
  },
  home: {
    metaTitle: '주식회사 은성이앤지 (eunsung&G Co.Ltd)',
    metaDescription: '소방시설·기계설비 공사 전문 기업 주식회사 은성이앤지입니다.',
    headline: ['건물 안의 소방과 설비,', '시공으로 책임집니다'],
    lead: '주식회사 은성이앤지는 2012년부터 소방시설과 기계설비 공사를 해 온 설비 시공 회사입니다.',
    primaryCta: '사업분야 보기',
    secondaryCta: '문의하기',
    servicesHeading: '사업분야',
    servicesMore: '시공 범위 자세히 보기',
    scopeSuffix: ' 등',
    infoHeading: '회사 정보',
    contactHeading: '연락처',
    diagramCaption: '스프링클러 배관 계통 개념도',
    diagram: { crossMain: '교차배관', alarmValve: '알람밸브', head: '헤드', pumpRoom: '펌프실' },
  },
  overview: [
    { label: '상호', value: '주식회사 은성이앤지 (eunsung&G Co.Ltd)' },
    { label: '대표이사', value: '간영석' },
    { label: '설립', value: '2012년 8월' },
    { label: '사업자등록번호', value: COMPANY.businessNumber },
    { label: '업종', value: '건설업 (전문소방시설공사업, 기계설비공사업)' },
    { label: '주소', value: '서울특별시 동작구 상도로 129 (상도동, 남광빌딩 401호)' },
  ],
  services: SERVICES_KO,
  servicesPage: {
    metaTitle: '사업분야 | 주식회사 은성이앤지',
    metaDescription: '소방설비, 기계설비, 위생설비 시공 범위를 소개합니다.',
    title: '사업분야',
    description: '소방설비, 기계설비, 위생설비 공사를 시공합니다. 등록 업종은 전문소방시설공사업과 기계설비공사업입니다.',
    scopeHeading: '시공 범위',
    jumpLabel: '사업분야 바로가기',
  },
  about: {
    metaTitle: '회사소개 | 주식회사 은성이앤지',
    metaDescription: '주식회사 은성이앤지의 대표 인사말, 회사 개요, 오시는 길입니다.',
    title: '회사소개',
    description: '주식회사 은성이앤지의 인사말과 회사 정보입니다.',
    greetingHeading: '대표 인사말',
    greeting: `안녕하십니까. 주식회사 은성이앤지 대표 간영석입니다.

저희 은성이앤지는 소방시설과 기계설비 공사를 중심으로 건축물의 보이지 않는 곳에서 사람의 안전과 쾌적한 환경을 지키는 일을 하고 있습니다.

정직한 시공과 철저한 품질 관리로 고객 여러분께 신뢰를 드리겠습니다.

앞으로도 변함없는 관심과 성원을 부탁드립니다.`,
    signature: '주식회사 은성이앤지 대표이사 간영석',
    photoAlt: '주식회사 은성이앤지 대표이사 간영석',
    photoCaption: '대표이사 간영석',
    overviewHeading: '회사 개요',
    locationHeading: '오시는 길',
  },
  contact: {
    labels: { main: '대표전화', fax: '팩스', email: '이메일', address: '주소', map: '네이버 지도에서 위치 보기' },
    metaTitle: '문의 | 주식회사 은성이앤지',
    metaDescription: '소방·기계·위생 설비 공사 견적과 시공 문의는 전화나 이메일로 받습니다.',
    title: '문의',
    description: '견적과 시공 문의는 전화나 이메일로 받습니다.',
    tipsHeading: '문의하실 때 알려 주세요',
    tips: [
      '공사 현장 주소와 건물 용도 (사무실, 상가, 주택, 공장 등)',
      '필요한 공사 분야 (소방설비, 기계설비, 위생설비)',
      '신축·증축·개보수 여부와 대략적인 규모',
      '희망 공사 시기와 연락받으실 전화번호',
    ],
    emailNote: `이메일 문의는 ${COMPANY.email}로 보내 주세요. 영업일 기준으로 차례대로 답변드립니다.`,
  },
  privacy: {
    metaTitle: '개인정보처리방침 | 주식회사 은성이앤지',
    title: '개인정보처리방침',
    description: '주식회사 은성이앤지는 개인정보 보호법에 따라 이용자의 개인정보를 보호합니다.',
    sections: [
      { title: '1. 웹사이트에서 수집하는 개인정보', body: '이 웹사이트는 회원가입, 문의 양식, 쿠키를 이용한 방문 추적 기능이 없으며, 방문자의 개인정보를 수집하지 않습니다.' },
      { title: '2. 전화·이메일 문의로 받는 정보', body: '전화나 이메일로 문의하실 때 알려 주시는 이름, 연락처, 이메일 주소, 공사 현장 정보는 문의 답변과 견적·시공 상담에만 이용합니다.' },
      { title: '3. 보유 및 이용 기간', body: '문의 정보는 상담이 끝나면 지체 없이 파기합니다. 다만 계약이 체결된 경우에는 관련 법령(전자상거래 등에서의 소비자보호에 관한 법률, 국세기본법 등)에서 정한 기간 동안 보관합니다.' },
      { title: '4. 제3자 제공', body: '법령에 따른 요청이 있는 경우를 제외하고 개인정보를 제3자에게 제공하지 않습니다.' },
      { title: '5. 정보주체의 권리', body: '문의하신 분은 언제든지 본인 정보의 열람, 정정, 삭제를 요청하실 수 있습니다. 아래 연락처로 요청해 주시면 지체 없이 처리합니다.' },
    ],
    officerHeading: '6. 개인정보 보호책임자',
    officer: [
      { label: '책임자', value: '대표이사 간영석' },
      { label: '전화', value: COMPANY.phone },
      { label: '이메일', value: COMPANY.email },
    ],
    effective: '시행일: 2026년 12월 21일',
  },
}

const EN: Content = {
  legalName: 'eunsung&G Co.Ltd',
  ceo: 'Kan Youngseok',
  address: 'Rm 401, 129 Sangdo-ro, Dongjak-gu, Seoul 06950, Republic of Korea',
  hours: 'Weekdays 09:00–18:00 KST (closed on weekends and public holidays)',
  phone: COMPANY.phoneIntl,
  fax: COMPANY.faxIntl,
  nav: [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about/' },
    { label: 'Services', path: '/services/' },
    { label: 'Contact', path: '/contact/' },
  ],
  langSwitchLabel: '한국어로 보기',
  footer: {
    ceo: 'CEO',
    businessNumber: 'Business registration no.',
    address: 'Address',
    phoneFax: 'Phone · Fax',
    hours: 'Business hours',
    email: 'Email',
    privacy: 'Privacy policy',
  },
  home: {
    metaTitle: 'eunsung&G Co.Ltd | Fire protection and mechanical contractor, Seoul',
    metaDescription: 'eunsung&G Co.Ltd is a fire protection and mechanical systems contractor based in Seoul, Republic of Korea.',
    headline: ['Fire protection and building systems,', 'installed with care'],
    lead: 'eunsung&G Co.Ltd is a building systems contractor in Seoul, installing fire protection and mechanical systems since 2012.',
    primaryCta: 'Our services',
    secondaryCta: 'Contact us',
    servicesHeading: 'Services',
    servicesMore: 'See full scope of work',
    scopeSuffix: ', and more',
    infoHeading: 'Company information',
    contactHeading: 'Contact',
    diagramCaption: 'Schematic of a sprinkler piping system',
    diagram: { crossMain: 'Cross main', alarmValve: 'Alarm valve', head: 'Head', pumpRoom: 'Pump room' },
  },
  overview: [
    { label: 'Company name', value: 'eunsung&G Co.Ltd (주식회사 은성이앤지)' },
    { label: 'CEO', value: 'Kan Youngseok' },
    { label: 'Established', value: 'August 2012' },
    { label: 'Business registration no.', value: COMPANY.businessNumber },
    { label: 'Business type', value: 'Construction: specialized fire protection installation, mechanical installation' },
    { label: 'Address', value: 'Rm 401, 129 Sangdo-ro, Dongjak-gu, Seoul 06950, Republic of Korea' },
  ],
  services: SERVICES_EN,
  servicesPage: {
    metaTitle: 'Services | eunsung&G Co.Ltd',
    metaDescription: 'Scope of our fire protection, mechanical and plumbing installation work.',
    title: 'Services',
    description: 'We install fire protection, mechanical and plumbing systems. Our registered business lines are specialized fire protection installation and mechanical installation.',
    scopeHeading: 'Scope of work',
    jumpLabel: 'Jump to a service',
  },
  about: {
    metaTitle: 'About | eunsung&G Co.Ltd',
    metaDescription: 'A message from our CEO, company overview and location of eunsung&G Co.Ltd.',
    title: 'About us',
    description: 'A message from our CEO and information about the company.',
    greetingHeading: 'Message from the CEO',
    greeting: `Thank you for visiting. I am Kan Youngseok, CEO of eunsung&G Co.Ltd.

We install fire protection and mechanical systems, working in the parts of a building people rarely see to keep them safe and comfortable.

We will earn your trust through honest workmanship and careful quality control.

Thank you for your continued interest and support.`,
    signature: 'Kan Youngseok, CEO, eunsung&G Co.Ltd',
    photoAlt: 'Kan Youngseok, CEO of eunsung&G Co.Ltd',
    photoCaption: 'Kan Youngseok, CEO',
    overviewHeading: 'Company overview',
    locationHeading: 'Location',
  },
  contact: {
    labels: { main: 'Main phone', fax: 'Fax', email: 'Email', address: 'Address', map: 'View on Naver Map' },
    metaTitle: 'Contact | eunsung&G Co.Ltd',
    metaDescription: 'Contact eunsung&G Co.Ltd by phone or email for quotes and installation enquiries.',
    title: 'Contact',
    description: 'We take quote and installation enquiries by phone or email.',
    tipsHeading: 'Please include in your enquiry',
    tips: [
      'Site address and building use (office, retail, residential, factory, etc.)',
      'The work you need (fire protection, mechanical, plumbing)',
      'New build, extension or refurbishment, and approximate size',
      'Preferred schedule and a phone number to reach you',
    ],
    emailNote: `Send email enquiries to ${COMPANY.email}. We reply in order on business days.`,
  },
  privacy: {
    metaTitle: 'Privacy policy | eunsung&G Co.Ltd',
    title: 'Privacy policy',
    description: 'eunsung&G Co.Ltd protects personal information in accordance with the Personal Information Protection Act of Korea.',
    sections: [
      { title: '1. Information collected by this website', body: 'This website has no sign-up, enquiry form or cookie-based visitor tracking, and does not collect personal information from visitors.' },
      { title: '2. Information received by phone or email', body: 'Names, contact details, email addresses and site information you give us when contacting us by phone or email are used only to answer your enquiry and to provide quotes and installation consultations.' },
      { title: '3. Retention', body: 'Enquiry information is deleted without delay once the consultation ends. If a contract is signed, it is kept for the periods required by Korean law, such as the Act on Consumer Protection in Electronic Commerce and the Framework Act on National Taxes.' },
      { title: '4. Disclosure to third parties', body: 'We do not provide personal information to third parties except when required by law.' },
      { title: '5. Your rights', body: 'You may ask to view, correct or delete your information at any time. Contact us at the details below and we will act on your request without delay.' },
    ],
    officerHeading: '6. Privacy officer',
    officer: [
      { label: 'Officer', value: 'Kan Youngseok, CEO' },
      { label: 'Phone', value: COMPANY.phoneIntl },
      { label: 'Email', value: COMPANY.email },
    ],
    effective: 'Effective date: 21 December 2026',
  },
}

export const CONTENT: Record<Locale, Content> = { ko: KO, en: EN }
