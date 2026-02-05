import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, MapPin, Phone, Mail, Facebook, Instagram, Youtube, ChevronUp } from 'lucide-react'

// Navbar Component
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Event', path: '/event' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Tiket', path: '/tickets' },
    { name: 'Contact', path: '/contact' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-2 group"
          >
            <div 
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                isScrolled 
                  ? 'bg-gradient-to-br from-primary-500 to-primary-700' 
                  : 'bg-white/20 backdrop-blur-sm'
              }`}
            >
              <MapPin className={`w-6 h-6 ${isScrolled ? 'text-white' : 'text-white'}`} />
            </div>
            <div>
              <span 
                className={`font-display font-bold text-xl tracking-tight transition-colors duration-300 ${
                  isScrolled ? 'text-secondary-800' : 'text-white'
                }`}
              >
                WAGOS
              </span>
              <p 
                className={`text-xs font-medium -mt-1 transition-colors duration-300 ${
                  isScrolled ? 'text-secondary-500' : 'text-white/80'
                }`}
              >
                Wisata Alam Gosari
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive(link.path)
                    ? isScrolled 
                      ? 'bg-primary-500 text-white shadow-md' 
                      : 'bg-white text-primary-700'
                    : isScrolled
                      ? 'text-secondary-600 hover:text-primary-600 hover:bg-primary-50'
                      : 'text-white/90 hover:text-white hover:bg-white/20'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors duration-300 ${
              isScrolled 
                ? 'text-secondary-700 hover:bg-secondary-100' 
                : 'text-white hover:bg-white/20'
            }`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div 
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? 'max-h-80 opacity-100 mt-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-white rounded-2xl shadow-xl p-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isActive(link.path)
                    ? 'bg-primary-500 text-white'
                    : 'text-secondary-600 hover:bg-primary-50 hover:text-primary-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}

// Footer Component
export function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <footer className="bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-pattern" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link to="/" className="flex items-center space-x-2 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center">
                  <MapPin className="w-7 h-7 text-white" />
                </div>
                <div>
                  <span className="font-display font-bold text-2xl text-white">WAGOS</span>
                  <p className="text-sm text-secondary-400 -mt-1">Wisata Alam Gosari</p>
                </div>
              </Link>
              <p className="text-secondary-300 text-sm leading-relaxed mb-6">
                Destinasi wisata alam yang memukau di Gresik, Jawa Timur dengan panorama perbukitan kapur dan taman bunga yang indah.
              </p>
              <div className="flex space-x-3">
                <a 
                  href="https://www.instagram.com/wdyaaa.a_" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-secondary-700 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.youtube.com/@nurrohmawidiyaningsih7683" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-secondary-700 hover:bg-red-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.facebook.com/profile.php?id=100018314524139" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-secondary-700 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-display font-semibold text-lg mb-6 text-white">Menu Utama</h4>
              <ul className="space-y-3">
                {['Home', 'Event', 'About', 'Gallery', 'Contact'].map((item) => (
                  <li key={item}>
                    <Link 
                      to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                      className="text-secondary-300 hover:text-primary-400 transition-colors duration-300 text-sm flex items-center group"
                    >
                      <span className="w-0 group-hover:w-2 h-0.5 bg-primary-400 mr-0 group-hover:mr-2 transition-all duration-300" />
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Informasi */}
            <div>
              <h4 className="font-display font-semibold text-lg mb-6 text-white">Informasi</h4>
              <ul className="space-y-3 text-sm text-secondary-300">
                <li>
                  <span className="font-medium text-white">Jam Operasional:</span><br />
                  Setiap hari, 07:00 - 17:00 WIB
                </li>
                <li>
                  <span className="font-medium text-white">Harga Tiket:</span><br />
                  Rp 5.000 / orang
                </li>
                <li>
                  <span className="font-medium text-white">Pengelola:</span><br />
                  Bapak Mishahud Dawam
                </li>
              </ul>
            </div>

            {/* Kontak */}
            <div>
              <h4 className="font-display font-semibold text-lg mb-6 text-white">Hubungi Kami</h4>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
                  <span className="text-secondary-300 text-sm">
                    Gosari, Ujungpangkah, Gresik,<br />Jawa Timur 61154
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-primary-400 flex-shrink-0" />
                  <a href="tel:082228621591" className="text-secondary-300 text-sm hover:text-primary-400 transition-colors">
                    0822-2862-1591
                  </a>
                </li>
                <li className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-primary-400 flex-shrink-0" />
                  <a href="mailto:info@wagos.id" className="text-secondary-300 text-sm hover:text-primary-400 transition-colors">
                    info@wagos.id
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="mt-12 pt-8 border-t border-secondary-700">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-secondary-400 text-sm text-center md:text-left">
                © 2023 - {new Date().getFullYear()} WAGOS. Created by Nur Rohma Widiya Ningsih
              </p>
              <p className="text-secondary-500 text-xs">
                Made with ❤️ in Gresik, Jawa Timur
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-300 z-50 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        <ChevronUp className="w-6 h-6" />
      </button>
    </>
  )
}

// Layout Component
export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  )
}
