import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'HOME', path: '/' },
  { label: 'ABOUT', path: '/about' },
  { label: 'STORIES', path: '/portfolio' },
  { label: 'CONTACT', path: '/contact' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 h-20 flex items-center transition-all duration-500',
        isScrolled
          ? 'bg-artive-darker/95 backdrop-blur-md shadow-lg shadow-black/10'
          : 'bg-artive-darker'
      )}
    >
      <div className="w-full flex items-center justify-between section-padding">
        {/* Logo */}
        <Link
          to="/"
          className="font-montserrat text-2xl font-extrabold tracking-wider text-white transition-colors duration-300 hover:text-artive-green"
        >
          DREAMHI
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'font-montserrat text-sm font-medium tracking-widest transition-colors duration-300 relative py-1',
                location.pathname === item.path
                  ? 'text-artive-green'
                  : 'text-white/80 hover:text-white'
              )}
            >
              {item.label}
              {location.pathname === item.path && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-artive-green" />
              )}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-white p-2 transition-colors duration-300 hover:text-artive-green"
          aria-label={isMobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          'fixed inset-0 top-20 bg-artive-darker/98 backdrop-blur-md md:hidden transition-all duration-400',
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        )}
      >
        <nav className="flex flex-col items-center justify-center h-full gap-10 -mt-20">
          {navItems.map((item, index) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'font-montserrat text-2xl font-semibold tracking-widest transition-all duration-300',
                isMobileMenuOpen ? 'animate-fade-in-up' : '',
                location.pathname === item.path
                  ? 'text-artive-green'
                  : 'text-white/80 hover:text-white'
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
