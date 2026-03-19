import { Link } from 'react-router-dom'
import { Instagram, Youtube, Facebook, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-artive-darker text-white/70">
      {/* Green accent divider */}
      <div className="h-1 bg-artive-green" />

      <div className="section-padding py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link
              to="/"
              className="font-montserrat text-2xl font-extrabold tracking-wider text-white hover:text-artive-green transition-colors duration-300"
            >
              DREAMHI
            </Link>
            <p className="mt-4 text-sm leading-relaxed max-w-md">
              드림하이는 꿈을 향해 도전하는 지망생들과 전문 매니지먼트를 연결하는 플랫폼입니다.
              영상 제작, 브랜딩, 웹 개발, 디지털 마케팅을 통해 브랜드의 성장을 지원합니다.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center transition-all duration-300 hover:border-artive-green hover:text-artive-green hover:bg-artive-green/10"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center transition-all duration-300 hover:border-artive-green hover:text-artive-green hover:bg-artive-green/10"
                aria-label="YouTube"
              >
                <Youtube size={18} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center transition-all duration-300 hover:border-artive-green hover:text-artive-green hover:bg-artive-green/10"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="mailto:contact@dreamhi.co.kr"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center transition-all duration-300 hover:border-artive-green hover:text-artive-green hover:bg-artive-green/10"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-montserrat text-sm font-semibold tracking-widest text-white mb-6">
              NAVIGATION
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'HOME', path: '/' },
                { label: 'ABOUT', path: '/about' },
                { label: 'STORIES', path: '/portfolio' },
                { label: 'CONTACT', path: '/contact' },
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm transition-colors duration-300 hover:text-artive-green"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-montserrat text-sm font-semibold tracking-widest text-white mb-6">
              CONTACT
            </h4>
            <ul className="space-y-3 text-sm">
              <li>서울특별시 강남구 테헤란로 123</li>
              <li>드림하이 빌딩 8층</li>
              <li className="pt-2">
                <span className="text-white/50">TEL</span>{' '}
                <a href="tel:02-1234-5678" className="hover:text-artive-green transition-colors duration-300">
                  02-1234-5678
                </a>
              </li>
              <li>
                <span className="text-white/50">EMAIL</span>{' '}
                <a href="mailto:contact@dreamhi.co.kr" className="hover:text-artive-green transition-colors duration-300">
                  contact@dreamhi.co.kr
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; 2026 DREAMHI. All rights reserved.
          </p>
          <p className="text-xs text-white/40">
            사업자등록번호: 123-45-67890 | 대표: 홍길동
          </p>
        </div>
      </div>
    </footer>
  )
}
