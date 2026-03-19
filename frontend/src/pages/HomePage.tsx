import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Users, Search, Shield, Star, ArrowRight, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const services = [
  {
    icon: Users,
    title: '다양한 분야 지원',
    description: '배우, 모델, 키즈, 시니어, 크리에이터, 보컬/댄서 등 다양한 엔터테인먼트 분야의 지망생을 위한 맞춤 상담을 제공합니다.',
  },
  {
    icon: Search,
    title: '매니지먼트 매칭',
    description: '검증된 매니지먼트사, 모델 에이전시, 캐스팅 업체와 연결하여 지망생에게 최적의 기회를 제공합니다.',
  },
  {
    icon: Shield,
    title: '안전한 개인정보 관리',
    description: '개인정보보호법을 준수하며, 동의 기반으로 데이터를 안전하게 관리하고 투명하게 운영합니다.',
  },
  {
    icon: Star,
    title: '전문 커리어 상담',
    description: '분야별 전문가가 지망생의 경력, 포트폴리오, 방향성을 분석하여 성장 로드맵을 함께 설계합니다.',
  },
]

function useInView(threshold = 0.15) {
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

/* ─── Hero Section ─── */
function HeroSection() {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-artive-darker via-artive-dark to-black" />
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-artive-green/30 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-artive-blue/20 rounded-full blur-[128px]" />
      </div>
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 text-center section-padding">
        <h1 className="font-montserrat text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-white leading-[0.95] tracking-tighter">
          <span className="block animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            YOUR DREAM
          </span>
          <span
            className="block mt-2 bg-gradient-to-r from-artive-green via-artive-green to-artive-blue bg-clip-text text-transparent animate-fade-in-up"
            style={{ animationDelay: '500ms' }}
          >
            STARTS
          </span>
          <span className="block mt-2 animate-fade-in-up" style={{ animationDelay: '800ms' }}>
            HERE
          </span>
        </h1>

        <p
          className="mt-6 sm:mt-8 text-white/60 text-sm sm:text-base md:text-lg lg:text-xl max-w-xl mx-auto px-4 animate-fade-in-up"
          style={{ animationDelay: '1100ms' }}
        >
          드림하이는 당신의 꿈을 현실로 연결합니다
        </p>

        <div className="mt-8 sm:mt-10 animate-fade-in-up" style={{ animationDelay: '1400ms' }}>
          <Link to="/contact" className="btn-primary text-sm sm:text-base">
            무료 상담 신청
            <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce-slow">
        <ChevronDown size={28} className="text-white/40" />
      </div>
    </section>
  )
}

/* ─── About Preview Section ─── */
function AboutPreviewSection() {
  const { ref, inView } = useInView()

  return (
    <section ref={ref} className="py-16 sm:py-20 lg:py-32 bg-white section-padding">
      <div className="max-w-4xl mx-auto text-center">
        <div
          className={cn(
            'transition-all duration-700',
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          <div className="green-accent-line mx-auto mb-6" />
          <h2 className="section-title text-artive-dark">ABOUT US</h2>
        </div>

        <p
          className={cn(
            'mt-6 sm:mt-8 text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed transition-all duration-700 delay-200 px-2',
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          드림하이는 배우, 모델, 크리에이터를 꿈꾸는 지망생들과
          전문 매니지먼트 회사를 연결하는 플랫폼입니다.
        </p>

        <div
          className={cn(
            'mt-10 transition-all duration-700 delay-400',
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-artive-green font-semibold text-sm tracking-wider uppercase transition-all duration-300 hover:gap-3"
          >
            자세히 보기
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ─── Services Section ─── */
function ServicesSection() {
  const { ref, inView } = useInView()

  return (
    <section ref={ref} className="py-16 sm:py-20 lg:py-32 bg-[#f8f8f8] section-padding">
      <div className="max-w-7xl mx-auto">
        <div
          className={cn(
            'text-center transition-all duration-700',
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          <div className="green-accent-line mx-auto mb-6" />
          <h2 className="section-title text-artive-dark">SERVICES</h2>
          <p className="mt-3 sm:mt-4 text-gray-500 text-sm sm:text-lg">드림하이가 제공하는 서비스</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mt-10 sm:mt-16">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={cn(
                'group bg-white p-6 sm:p-8 lg:p-10 border-b-4 border-transparent transition-all duration-500 hover:border-artive-green hover:shadow-xl hover:shadow-black/5 hover:-translate-y-2',
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              )}
              style={{
                transitionDelay: inView ? `${300 + index * 150}ms` : '0ms',
              }}
            >
              <div className="w-14 h-14 rounded-xl bg-artive-green/10 flex items-center justify-center mb-6 transition-all duration-300 group-hover:bg-artive-green group-hover:scale-110">
                <service.icon
                  size={28}
                  className="text-artive-green transition-colors duration-300 group-hover:text-white"
                />
              </div>
              <h3 className="font-montserrat text-lg font-bold text-artive-dark mb-3">
                {service.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Profile Card Marquee Section ─── */
const profilesRow1 = [
  { name: '김OO', age: 24, category: '배우', region: '서울', detail: '연기 경력 2년', result: '드라마 캐스팅 성공', emoji: '🎬' },
  { name: '이OO', age: 21, category: '모델', region: '부산', detail: '키 178cm', result: '패션위크 데뷔', emoji: '👗' },
  { name: '박OO', age: 8, category: '키즈', region: '인천', detail: '광고 출연 3회', result: '브랜드 모델 발탁', emoji: '⭐' },
  { name: '최OO', age: 27, category: '크리에이터', region: '서울', detail: '구독자 1.2만', result: 'MCN 소속 계약', emoji: '📱' },
  { name: '정OO', age: 22, category: '보컬', region: '대전', detail: '보컬 경력 5년', result: '레이블 오디션 합격', emoji: '🎤' },
  { name: '한OO', age: 58, category: '시니어', region: '경기', detail: '첫 도전', result: 'CF 출연 성사', emoji: '🌟' },
]

const profilesRow2 = [
  { name: '장OO', age: 19, category: '모델', region: '서울', detail: '키 182cm', result: '화보 모델 계약', emoji: '📸' },
  { name: '윤OO', age: 10, category: '키즈', region: '서울', detail: '연기 수업 1년', result: '아역 오디션 합격', emoji: '🌈' },
  { name: '송OO', age: 62, category: '시니어', region: '서울', detail: '패션 관심', result: '시니어 패션쇼 참가', emoji: '✨' },
  { name: '강OO', age: 25, category: '크리에이터', region: '광주', detail: '뷰티 채널 운영', result: '브랜드 협업 성사', emoji: '💄' },
  { name: '임OO', age: 20, category: '댄서', region: '서울', detail: '댄스 경력 3년', result: '프로 댄스팀 합류', emoji: '💃' },
  { name: '서OO', age: 23, category: '배우', region: '대구', detail: '뮤지컬 전공', result: '독립영화 주연', emoji: '🎭' },
]

function ProfileCard({ profile }: { profile: typeof profilesRow1[number] }) {
  return (
    <div className="flex-shrink-0 w-[240px] sm:w-[280px] mx-2 sm:mx-2.5 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
      {/* Top accent */}
      <div className="h-1.5 bg-gradient-to-r from-artive-green to-artive-blue" />
      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-3 sm:gap-4">
          {/* Avatar */}
          <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-artive-green/20 to-artive-blue/20 flex items-center justify-center text-xl sm:text-2xl flex-shrink-0">
            {profile.emoji}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-gray-900 text-xs sm:text-sm">{profile.name}</h4>
              <span className="text-[10px] sm:text-xs text-gray-400">{profile.age}세</span>
            </div>
            <span className="inline-block mt-1 px-2 sm:px-2.5 py-0.5 rounded-full bg-artive-green/10 text-artive-green text-[10px] sm:text-xs font-semibold">
              {profile.category}
            </span>
          </div>
        </div>
        <div className="mt-2 sm:mt-3 flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-gray-400">
          <span>{profile.region}</span>
          <span className="w-1 h-1 rounded-full bg-gray-300" />
          <span>{profile.detail}</span>
        </div>
        {/* Result badge */}
        <div className="mt-2 sm:mt-3 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg bg-gray-50 border border-gray-100">
          <p className="text-[10px] sm:text-xs text-gray-500">
            <span className="text-artive-green font-semibold">성과</span> {profile.result}
          </p>
        </div>
      </div>
    </div>
  )
}

function ProfileMarqueeSection() {
  const { ref, inView } = useInView()
  // 3벌 복제 → translateX(-33.333%) 로 끊김 없는 무한 루프
  const tripled1 = [...profilesRow1, ...profilesRow1, ...profilesRow1]
  const tripled2 = [...profilesRow2, ...profilesRow2, ...profilesRow2]

  return (
    <section ref={ref} className="py-16 sm:py-20 lg:py-32 bg-[#f8f8f8] overflow-hidden">
      <div className="section-padding">
        <div
          className={cn(
            'text-center transition-all duration-700 mb-10 sm:mb-16',
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          <div className="green-accent-line mx-auto mb-6" />
          <h2 className="section-title text-artive-dark">SUCCESS STORIES</h2>
          <p className="mt-4 text-gray-500 text-lg">드림하이와 함께 꿈을 이룬 사람들</p>
        </div>
      </div>

      {/* Row 1 - left to right */}
      <div
        className={cn(
          'transition-all duration-700 delay-300',
          inView ? 'opacity-100' : 'opacity-0'
        )}
      >
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {tripled1.map((p, i) => (
            <ProfileCard key={`r1-${i}`} profile={p} />
          ))}
        </div>
      </div>

      {/* Row 2 - right to left */}
      <div
        className={cn(
          'mt-5 transition-all duration-700 delay-500',
          inView ? 'opacity-100' : 'opacity-0'
        )}
      >
        <div className="flex w-max animate-marquee-reverse hover:[animation-play-state:paused]">
          {tripled2.map((p, i) => (
            <ProfileCard key={`r2-${i}`} profile={p} />
          ))}
        </div>
      </div>

      <div
        className={cn(
          'text-center mt-14 transition-all duration-700 delay-700',
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        )}
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 text-artive-green font-semibold text-sm tracking-wider uppercase transition-all duration-300 hover:gap-3"
        >
          나도 도전하기
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  )
}

/* ─── Contact CTA Section ─── */
function ContactCTASection() {
  const { ref, inView } = useInView()

  const categories = [
    '배우 지망생', '모델 지망생', '키즈 모델', '시니어 모델',
    '크리에이터', '보컬/댄서', '뮤지컬 배우',
  ]

  return (
    <section ref={ref} className="py-16 sm:py-20 lg:py-32 bg-artive-dark section-padding">
      <div className="max-w-4xl mx-auto text-center">
        <h2
          className={cn(
            'text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight transition-all duration-700',
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          당신의 꿈,
          <br />
          여기서 시작하세요
        </h2>
        <p
          className={cn(
            'mt-4 sm:mt-6 text-white/50 text-sm sm:text-lg transition-all duration-700 delay-200 px-2',
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          배우, 모델, 크리에이터 등 다양한 분야의 전문 매니지먼트와 연결해드립니다
        </p>

        {/* Category tags */}
        <div
          className={cn(
            'mt-8 flex flex-wrap justify-center gap-2 transition-all duration-700 delay-300',
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          {categories.map((cat) => (
            <span
              key={cat}
              className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full border border-white/20 text-white/60 text-xs sm:text-sm"
            >
              {cat}
            </span>
          ))}
        </div>

        <div
          className={cn(
            'mt-10 transition-all duration-700 delay-400',
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          )}
        >
          <Link to="/contact" className="btn-primary text-base">
            무료 상담 신청하기
            <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ─── HomePage ─── */
export default function HomePage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <HeroSection />
      <AboutPreviewSection />
      <ServicesSection />
      <ProfileMarqueeSection />
      <ContactCTASection />
    </>
  )
}
