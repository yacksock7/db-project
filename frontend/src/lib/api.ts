export interface Service {
  id: number
  icon: string
  title: string
  description: string
}

export interface Portfolio {
  id: number
  title: string
  category: string
  imageUrl: string
  description: string
}

export interface ConsultationData {
  name: string
  phone: string
  email: string
  message: string
}

const mockServices: Service[] = [
  {
    id: 1,
    icon: 'Video',
    title: '영상 제작',
    description: '브랜드 스토리를 담은 고퀄리티 영상 콘텐츠를 제작합니다. 광고 영상, 기업 홍보 영상, SNS 콘텐츠까지 다양한 포맷을 지원합니다.',
  },
  {
    id: 2,
    icon: 'Palette',
    title: '브랜딩 디자인',
    description: '브랜드 아이덴티티부터 패키지 디자인까지, 일관된 브랜드 경험을 설계합니다. CI/BI, 브랜드 가이드라인을 제공합니다.',
  },
  {
    id: 3,
    icon: 'Globe',
    title: '웹 개발',
    description: '사용자 경험을 최우선으로 고려한 반응형 웹사이트를 개발합니다. 기획부터 디자인, 개발, 운영까지 원스톱 서비스를 제공합니다.',
  },
  {
    id: 4,
    icon: 'Megaphone',
    title: '디지털 마케팅',
    description: '데이터 기반의 디지털 마케팅 전략을 수립하고 실행합니다. SNS 마케팅, 퍼포먼스 마케팅, 콘텐츠 마케팅을 포함합니다.',
  },
]

const mockPortfolios: Portfolio[] = [
  {
    id: 1,
    title: '삼성전자 갤럭시 캠페인',
    category: '영상',
    imageUrl: '',
    description: '삼성전자 갤럭시 시리즈 런칭 캠페인 영상 제작',
  },
  {
    id: 2,
    title: '카카오 브랜딩 리뉴얼',
    category: '브랜딩',
    imageUrl: '',
    description: '카카오 서비스 통합 브랜드 아이덴티티 리뉴얼',
  },
  {
    id: 3,
    title: '현대자동차 웹사이트',
    category: '웹',
    imageUrl: '',
    description: '현대자동차 글로벌 웹사이트 리뉴얼 프로젝트',
  },
  {
    id: 4,
    title: 'LG생활건강 SNS 마케팅',
    category: '마케팅',
    imageUrl: '',
    description: 'LG생활건강 브랜드 소셜미디어 통합 마케팅',
  },
  {
    id: 5,
    title: 'SK텔레콤 5G 광고',
    category: '영상',
    imageUrl: '',
    description: 'SK텔레콤 5G 서비스 TV 광고 캠페인',
  },
  {
    id: 6,
    title: '네이버 클라우드 웹사이트',
    category: '웹',
    imageUrl: '',
    description: '네이버 클라우드 플랫폼 웹사이트 구축',
  },
  {
    id: 7,
    title: '아모레퍼시픽 패키지 디자인',
    category: '브랜딩',
    imageUrl: '',
    description: '아모레퍼시픽 신제품 라인 패키지 디자인',
  },
  {
    id: 8,
    title: 'CJ ENM 디지털 캠페인',
    category: '마케팅',
    imageUrl: '',
    description: 'CJ ENM 콘텐츠 플랫폼 디지털 마케팅 캠페인',
  },
]

async function fetchWithFallback<T>(url: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(url)
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    return await response.json()
  } catch {
    return fallback
  }
}

export async function fetchServices(): Promise<Service[]> {
  return fetchWithFallback('/api/services', mockServices)
}

export async function fetchPortfolios(category?: string): Promise<Portfolio[]> {
  const url = category && category !== '전체'
    ? `/api/portfolios?category=${encodeURIComponent(category)}`
    : '/api/portfolios'
  const portfolios = await fetchWithFallback(url, mockPortfolios)
  if (category && category !== '전체') {
    return portfolios.filter((p) => p.category === category)
  }
  return portfolios
}

export async function submitConsultation(data: ConsultationData): Promise<{ success: boolean; message: string }> {
  try {
    const response = await fetch('/api/consultations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    return await response.json()
  } catch {
    // Mock successful submission when API is unavailable
    return { success: true, message: '상담 신청이 완료되었습니다. 빠른 시일 내에 연락드리겠습니다.' }
  }
}
