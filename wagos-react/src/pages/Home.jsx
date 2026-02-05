import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  ChevronRight, 
  MapPin, 
  Clock, 
  Ticket, 
  Mountain, 
  Camera, 
  Tent, 
  Utensils,
  ArrowRight,
  Play,
  Star,
  Users,
  TreePine
} from 'lucide-react'

// Hero Slider Images
const heroImages = [
  {
    url: '/1.jpg',
    alt: 'Pemandangan WAGOS 1'
  },
  {
    url: '/2.jpg',
    alt: 'Pemandangan WAGOS 2'
  },
  {
    url: '/12.jpg',
    alt: 'Pemandangan WAGOS 3'
  },
  {
    url: '/4.jpg',
    alt: 'Pemandangan WAGOS 4'
  }
]

// Features Data
const features = [
  {
    icon: Mountain,
    title: 'Panorama Bukit Kapur',
    description: 'Nikmati keindahan bukit kapur yang memukau dengan spot foto instagramable'
  },
  {
    icon: Camera,
    title: 'Spot Foto Aesthetic',
    description: 'Berbagai spot foto menarik seperti jembatan merah dan rumah Eropa warna-warni'
  },
  {
    icon: Tent,
    title: 'Camping & Outbound',
    description: 'Area camping yang nyaman dan fasilitas outbound untuk keluarga'
  },
  {
    icon: Utensils,
    title: 'Kuliner Khas Pantura',
    description: 'Cicipi bonggolan dan aneka kuliner khas Gresik yang lezat'
  }
]

// Stats Data
const stats = [
  { value: '40+', label: 'Spot Foto', icon: Camera },
  { value: '10K+', label: 'Pengunjung/Bulan', icon: Users },
  { value: '4.8', label: 'Rating', icon: Star },
  { value: '5K', label: 'Harga Tiket', icon: Ticket }
]

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {/* Background Images */}
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={image.url}
              alt={image.alt}
              className="w-full h-full object-cover"
            />
          </div>
        ))}

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />

        {/* Content */}
        <div className="relative h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-3xl">
              <span 
                className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6"
                style={{ animation: 'fadeInUp 0.6s ease-out' }}
              >
                <MapPin className="w-4 h-4 mr-2" />
                Gresik, Jawa Timur
              </span>

              <h1 
                className="font-display text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight"
                style={{ animation: 'fadeInUp 0.6s ease-out 0.1s both' }}
              >
                Hallo Rekk! 👋<br />
                <span className="text-gradient bg-gradient-to-r from-primary-300 to-accent-300 bg-clip-text text-transparent">
                  Selamat Datang
                </span><br />
                di WAGOS
              </h1>

              <p 
                className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed max-w-xl"
                style={{ animation: 'fadeInUp 0.6s ease-out 0.2s both' }}
              >
                Wisata Alam Gosari - Destinasi wisata alam yang memukau dengan panorama perbukitan kapur, 
                taman bunga indah, dan spot foto instagramable!
              </p>

              <div 
                className="flex flex-wrap gap-4"
                style={{ animation: 'fadeInUp 0.6s ease-out 0.3s both' }}
              >
                <Link to="/about" className="btn-primary">
                  Jelajahi Sekarang
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Link>
                <Link 
                  to="/gallery" 
                  className="inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-full hover:bg-white/30 transition-all duration-300"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Lihat Gallery
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'w-8 bg-white' 
                  : 'w-2 bg-white/50 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 right-8 hidden lg:block">
          <div className="flex flex-col items-center text-white/70 text-sm">
            <span className="mb-2 transform -rotate-90 origin-center">Scroll</span>
            <div className="w-0.5 h-16 bg-gradient-to-b from-white/70 to-transparent rounded-full" />
          </div>
        </div>
      </section>

      {/* Quick Info Bar */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 py-6 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-white">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-white/80 text-xs">Jam Buka</p>
                <p className="font-semibold">07:00 - 17:00</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Ticket className="w-6 h-6" />
              </div>
              <div>
                <p className="text-white/80 text-xs">Tiket Masuk</p>
                <p className="font-semibold">Rp 5.000</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-white/80 text-xs">Lokasi</p>
                <p className="font-semibold">Ujungpangkah</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <TreePine className="w-6 h-6" />
              </div>
              <div>
                <p className="text-white/80 text-xs">Jarak dari Kota</p>
                <p className="font-semibold">40 KM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-pattern opacity-50" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image Grid */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                    <img
                      src="/9.jpeg"
                      alt="Taman Bunga"
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                    <img
                      src="/10.jpg"
                      alt="Pemandangan"
                      className="w-full h-64 object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                    <img
                      src="/11.webp"
                      alt="Hutan"
                      className="w-full h-64 object-cover"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                    <img
                      src="/13.jpg"
                      alt="Sunset"
                      className="w-full h-48 object-cover"
                    />
                  </div>
                </div>
              </div>
              
              {/* Floating Card */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-2xl p-6 max-w-xs hidden lg:block">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl flex items-center justify-center">
                    <Star className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-secondary-800">4.8</p>
                    <p className="text-secondary-500 text-sm">Rating Pengunjung</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div>
              <span className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6">
                <Mountain className="w-4 h-4 mr-2" />
                Tentang WAGOS
              </span>

              <h2 className="section-title mb-6">
                Wisata Alam yang<br />
                <span className="text-gradient">Memukau</span> di Gresik
              </h2>

              <p className="text-secondary-600 text-lg leading-relaxed mb-6">
                Wisata Alam Gosari adalah destinasi wisata alam yang memadukan keindahan perbukitan kapur 
                dengan nuansa pedesaan yang menenangkan. Pengunjung akan disuguhi panorama alam berupa 
                persawahan hijau dan bukit kapur yang menakjubkan.
              </p>

              <p className="text-secondary-600 leading-relaxed mb-8">
                Dilengkapi dengan berbagai spot foto instagramable seperti jembatan merah bergaya Asia Timur, 
                rumah-rumah Eropa warna-warni, ayunan di atas kolam, dan Taman Cakradewi yang cantik dengan 
                aneka ragam bunga.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/about" className="btn-primary">
                  Selengkapnya
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link to="/event" className="btn-secondary">
                  Lihat Aktivitas
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-secondary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center px-4 py-2 bg-accent-100 text-accent-700 rounded-full text-sm font-medium mb-6">
              <Tent className="w-4 h-4 mr-2" />
              Bisa Ngapain Aja?
            </span>
            <h2 className="section-title mb-6">
              Keseruan yang Menanti<br />
              <span className="text-gradient">di WAGOS</span>
            </h2>
            <p className="section-subtitle mx-auto">
              Berbagai aktivitas menarik yang bisa kamu nikmati bersama keluarga, teman, atau pasangan
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 group card-hover"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center mb-6 group-hover:from-primary-500 group-hover:to-primary-600 transition-all duration-300">
                  <feature.icon className="w-7 h-7 text-primary-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-display font-semibold text-xl text-secondary-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-secondary-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-primary-600 via-primary-700 to-primary-600 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/2 translate-y-1/2" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center text-white">
                <div className="w-16 h-16 mx-auto bg-white/20 rounded-2xl flex items-center justify-center mb-4">
                  <stat.icon className="w-8 h-8" />
                </div>
                <p className="text-4xl lg:text-5xl font-display font-bold mb-2">{stat.value}</p>
                <p className="text-white/80 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 rounded-3xl overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 opacity-20">
              <img
                src="/5.jpg"
                alt="Background"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="relative px-8 py-16 lg:px-16 lg:py-20 text-center">
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                Ndang Rekk, Gasss Mrene! 🚀
              </h2>
              <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10">
                Ajak keluarga, teman, atau pasanganmu untuk menikmati keindahan alam WAGOS. 
                Tempat yang syahdu untuk quality time bersama orang tersayang!
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/tickets" className="btn-primary !bg-white !text-primary-700 hover:!bg-primary-50">
                  <Ticket className="w-5 h-5 mr-2" />
                  Beli Tiket
                </Link>
                <Link to="/contact" className="btn-secondary !border-white !text-white hover:!bg-white/10">
                  Hubungi Kami
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
