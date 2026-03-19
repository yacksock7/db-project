import { useState, useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

const categories = ['전체', '배우', '모델', '키즈', '시니어', '크리에이터', '보컬/댄서']

const portfolioColors = [
  'from-artive-green/80 to-artive-dark/90',
  'from-artive-blue/80 to-artive-darker/90',
  'from-purple-600/80 to-artive-dark/90',
  'from-orange-500/80 to-artive-darker/90',
  'from-rose-500/80 to-artive-dark/90',
  'from-cyan-500/80 to-artive-darker/90',
  'from-amber-500/80 to-artive-dark/90',
  'from-indigo-500/80 to-artive-darker/90',
]

const allStories = [
  { category: '배우', title: '김OO, 드라마 캐스팅 성공', description: '연기 경험 없이 시작해 6개월 만에 OTT 드라마 단역 캐스팅에 성공했습니다.' },
  { category: '배우', title: '박OO, 독립영화 주연 발탁', description: '드림하이 상담 후 연기학원과 연결되어 독립영화 주연으로 데뷔했습니다.' },
  { category: '모델', title: '이OO, 패션위크 무대 데뷔', description: '드림하이를 통해 에이전시와 연결되어 서울패션위크 런웨이에 섰습니다.' },
  { category: '모델', title: '장OO, 화보 모델 계약', description: '포트폴리오 구성 후 뷰티 브랜드 화보 모델로 계약을 맺었습니다.' },
  { category: '키즈', title: '박OO, 광고 모델 발탁', description: '키즈 부문 상담 후 유아동 브랜드 광고 모델로 발탁되었습니다.' },
  { category: '키즈', title: '윤OO, 아역 배우 오디션 합격', description: '드림하이 매칭을 통해 아역 전문 에이전시와 연결, 드라마 오디션에 합격했습니다.' },
  { category: '시니어', title: '한OO, CF 출연 성사', description: '시니어 모델로 등록 후 건강식품 브랜드 CF 출연 기회를 얻었습니다.' },
  { category: '시니어', title: '송OO, 시니어 패션쇼 참가', description: '60대에 처음 도전한 모델 활동으로 시니어 패션쇼 무대에 올랐습니다.' },
  { category: '크리에이터', title: '최OO, MCN 소속 계약', description: '1인 미디어 크리에이터로 MCN 매니지먼트 소속 계약을 체결했습니다.' },
  { category: '크리에이터', title: '강OO, 브랜드 협업 성사', description: '구독자 5천 명 단계에서 뷰티 브랜드 협업 광고를 성사시켰습니다.' },
  { category: '보컬/댄서', title: '정OO, 음악 레이블 오디션 합격', description: '보컬 트레이닝과 매니지먼트 연결을 통해 인디 레이블 오디션에 합격했습니다.' },
  { category: '보컬/댄서', title: '임OO, 댄스팀 합류', description: '드림하이를 통해 프로 댄스팀과 연결되어 공연 활동을 시작했습니다.' },
]

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.unobserve(el)
        }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, inView }
}

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('전체')
  const gridSection = useInView()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const filtered = activeCategory === '전체'
    ? allStories
    : allStories.filter((s) => s.category === activeCategory)

  return (
    <>
      {/* Hero Banner */}
      <section className="relative h-[50vh] sm:h-[60vh] min-h-[320px] sm:min-h-[400px] flex items-center justify-center bg-artive-darker overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/3 w-72 h-72 bg-artive-blue/40 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-60 h-60 bg-artive-green/30 rounded-full blur-[100px]" />
        </div>
        <div className="relative z-10 text-center section-padding">
          <div className="green-accent-line mx-auto mb-6" />
          <h1 className="font-montserrat text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter">
            SUCCESS STORIES
          </h1>
          <p className="mt-3 sm:mt-4 text-white/50 text-sm sm:text-lg">드림하이와 함께 꿈을 이룬 사람들</p>
        </div>
      </section>

      {/* Filter + Grid */}
      <section ref={gridSection.ref} className="py-12 sm:py-20 lg:py-28 bg-white section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Category Filter */}
          <div
            className={cn(
              'flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 sm:mb-16 transition-all duration-700',
              gridSection.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  'px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-medium tracking-wider transition-all duration-300',
                  activeCategory === cat
                    ? 'bg-artive-green text-white'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-artive-dark'
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filtered.map((story, index) => (
              <div
                key={story.title}
                className={cn(
                  'group relative aspect-[4/3] overflow-hidden cursor-pointer transition-all duration-700',
                  gridSection.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                )}
                style={{ transitionDelay: gridSection.inView ? `${index * 80}ms` : '0ms' }}
              >
                <div
                  className={cn(
                    'absolute inset-0 bg-gradient-to-br transition-transform duration-700 group-hover:scale-110',
                    portfolioColors[index % portfolioColors.length]
                  )}
                />
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `radial-gradient(circle at 30% 40%, rgba(255,255,255,0.3) 0%, transparent 50%)`,
                  }}
                />

                {/* Default */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <span className="text-white/80 text-xs font-montserrat font-semibold tracking-widest uppercase">
                    {story.category}
                  </span>
                  <h3 className="mt-2 text-white text-xl font-bold">{story.title}</h3>
                </div>

                {/* Hover */}
                <div className="absolute inset-0 bg-artive-dark/0 group-hover:bg-artive-dark/85 transition-all duration-500 flex flex-col items-center justify-center p-6">
                  <div className="text-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <span className="text-artive-green text-xs font-montserrat font-semibold tracking-widest uppercase">
                      {story.category}
                    </span>
                    <h3 className="mt-3 text-white text-xl font-bold">{story.title}</h3>
                    <p className="mt-2 text-white/60 text-sm">{story.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">해당 분야의 성공 사례가 없습니다.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
