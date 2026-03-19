import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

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

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 2000
          const startTime = performance.now()
          const step = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.floor(eased * target))
            if (progress < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
          observer.unobserve(el)
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

const stats = [
  { number: 150, suffix: '+', label: '프로젝트' },
  { number: 50, suffix: '+', label: '클라이언트' },
  { number: 8, suffix: '년', label: '경력' },
  { number: 15, suffix: '명', label: '전문가' },
]

export default function AboutPage() {
  const visionSection = useInView()
  const statsSection = useInView()
  const philosophySection = useInView()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      {/* Hero Banner */}
      <section className="relative h-[50vh] sm:h-[60vh] min-h-[320px] sm:min-h-[400px] flex items-center justify-center bg-artive-darker overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-artive-green/40 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/3 left-1/3 w-60 h-60 bg-artive-blue/30 rounded-full blur-[100px]" />
        </div>
        <div className="relative z-10 text-center section-padding">
          <div className="green-accent-line mx-auto mb-6" />
          <h1 className="font-montserrat text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter">
            ABOUT DREAMHI
          </h1>
          <p className="mt-3 sm:mt-4 text-white/50 text-sm sm:text-lg">드림하이를 소개합니다</p>
        </div>
      </section>

      {/* Vision Section */}
      <section ref={visionSection.ref} className="py-16 sm:py-24 lg:py-32 bg-white section-padding">
        <div className="max-w-4xl mx-auto">
          <div
            className={cn(
              'transition-all duration-700',
              visionSection.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-artive-dark leading-tight">
              우리는
              <br />
              <span className="text-artive-green">크리에이티브의 힘</span>을<br />
              믿습니다
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 mt-10 sm:mt-16">
            <div
              className={cn(
                'transition-all duration-700 delay-200',
                visionSection.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              )}
            >
              <p className="text-gray-600 leading-relaxed text-lg">
                드림하이는 꿈을 향해 도전하는 지망생들과 전문 매니지먼트를 연결하는
                플랫폼입니다. 배우, 모델, 크리에이터 등 다양한 분야에서 당신의
                가능성을 발견하고 성장할 수 있도록 지원합니다.
              </p>
            </div>
            <div
              className={cn(
                'transition-all duration-700 delay-400',
                visionSection.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              )}
            >
              <p className="text-gray-600 leading-relaxed text-lg">
                영상 제작, 브랜딩 디자인, 웹 개발, 디지털 마케팅까지
                통합 크리에이티브 서비스를 제공하며, 각 분야의 전문가들이
                유기적으로 협업하여 최상의 결과물을 만들어냅니다.
                데이터와 감성의 균형을 통해 진정성 있는 브랜드 경험을 설계합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsSection.ref} className="py-20 bg-artive-dark section-padding">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={cn(
                  'text-center transition-all duration-700',
                  statsSection.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                )}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="font-montserrat text-4xl sm:text-5xl md:text-6xl font-black text-artive-green">
                  <AnimatedCounter target={stat.number} suffix={stat.suffix} />
                </div>
                <p className="mt-3 text-white/60 text-sm tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Philosophy Section */}
      <section ref={philosophySection.ref} className="py-16 sm:py-24 lg:py-32 bg-[#f8f8f8] section-padding">
        <div className="max-w-4xl mx-auto">
          <div
            className={cn(
              'text-center transition-all duration-700',
              philosophySection.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            <div className="green-accent-line mx-auto mb-6" />
            <h2 className="section-title text-artive-dark">OUR PHILOSOPHY</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 mt-10 sm:mt-16">
            {[
              {
                number: '01',
                title: '본질에 집중',
                description:
                  '트렌드를 쫓기보다 브랜드의 본질적인 가치를 파악하고, 그것을 가장 효과적으로 전달하는 방법을 고민합니다.',
              },
              {
                number: '02',
                title: '협업의 시너지',
                description:
                  '영상, 디자인, 개발, 마케팅 전문가들이 프로젝트 초기부터 함께 참여하여 통합적인 관점에서 최적의 솔루션을 제시합니다.',
              },
              {
                number: '03',
                title: '결과로 증명',
                description:
                  '아름다운 결과물은 기본이고, 클라이언트의 비즈니스 목표 달성에 실질적으로 기여하는 크리에이티브를 추구합니다.',
              },
            ].map((item, index) => (
              <div
                key={item.number}
                className={cn(
                  'transition-all duration-700',
                  philosophySection.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                )}
                style={{ transitionDelay: `${300 + index * 200}ms` }}
              >
                <span className="font-montserrat text-6xl font-black text-artive-green/15">
                  {item.number}
                </span>
                <h3 className="mt-2 text-xl font-bold text-artive-dark">{item.title}</h3>
                <p className="mt-4 text-gray-500 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
