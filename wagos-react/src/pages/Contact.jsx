import { useState, useEffect } from 'react'
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  Cloud, 
  Wind, 
  Thermometer,
  CheckCircle,
  User,
  MessageSquare,
  Loader2
} from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    komentar: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [weather, setWeather] = useState(null)

  // Fetch weather data
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await fetch(
          'https://api.openweathermap.org/data/2.5/weather?lat=-6.93561574012836&lon=112.50716300877902&appid=0a109a004e1be771a1c46a699eff03be'
        )
        const data = await res.json()
        setWeather({
          description: data.weather[0].description,
          windSpeed: data.wind.speed,
          temperature: Math.round(data.main.temp - 273.15),
          icon: data.weather[0].icon
        })
      } catch (error) {
        console.error('Error fetching weather:', error)
      }
    }
    fetchWeather()
  }, [])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormData({ nama: '', email: '', komentar: '' })
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="/5.jpg"
            alt="Contact WAGOS"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-3xl text-center mx-auto">
            <span className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6">
              <MapPin className="w-4 h-4 mr-2" />
              Hubungi Kami
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Kontak &<br />
              <span className="text-gradient bg-gradient-to-r from-primary-300 to-accent-300 bg-clip-text text-transparent">
                Lokasi WAGOS
              </span>
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Hubungi kami atau kunjungi langsung lokasi wisata
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info & Map Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-6">
              {/* Location Card */}
              <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-6 text-white">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">Lokasi</h3>
                <p className="text-white/90 leading-relaxed">
                  Gosari, Ujungpangkah,<br />
                  Gresik, Jawa Timur 61154
                </p>
              </div>

              {/* Phone Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-secondary-100">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                  <Phone className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-display font-semibold text-lg text-secondary-800 mb-2">Telepon</h3>
                <a 
                  href="tel:082228621591" 
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  0822-2862-1591
                </a>
              </div>

              {/* Hours Card */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-secondary-100">
                <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-accent-600" />
                </div>
                <h3 className="font-display font-semibold text-lg text-secondary-800 mb-2">Jam Operasional</h3>
                <p className="text-secondary-600">
                  Setiap hari<br />
                  <span className="font-medium text-secondary-800">07:00 - 17:00 WIB</span>
                </p>
              </div>

              {/* Weather Card */}
              {weather && (
                <div className="bg-gradient-to-br from-secondary-800 to-secondary-900 rounded-2xl p-6 text-white">
                  <h3 className="font-display font-semibold text-lg mb-4 flex items-center">
                    <Cloud className="w-5 h-5 mr-2" />
                    Cuaca Saat Ini
                  </h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <img 
                        src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
                        alt={weather.description}
                        className="w-16 h-16"
                      />
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold">{weather.temperature}°C</p>
                      <p className="text-white/80 capitalize text-sm">{weather.description}</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/10 flex justify-between text-sm">
                    <div className="flex items-center">
                      <Wind className="w-4 h-4 mr-2 text-white/60" />
                      <span>{weather.windSpeed} km/h</span>
                    </div>
                    <div className="flex items-center">
                      <Thermometer className="w-4 h-4 mr-2 text-white/60" />
                      <span>{weather.temperature}°C</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Map */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden h-full min-h-[400px]">
                <iframe
                  className="w-full h-full min-h-[500px]"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1980.3177266130413!2d112.50437625803345!3d-6.934100298747519!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e77e6c768199d6b%3A0xd9b61dc81c51dca1!2sWagos%20Wisata%20Alam%20Gosari!5e0!3m2!1sid!2sid!4v1679238910581!5m2!1sid!2sid"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lokasi WAGOS"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-secondary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6">
                <MessageSquare className="w-4 h-4 mr-2" />
                Kirim Pesan
              </span>
              <h2 className="section-title mb-4">
                Silahkan Berikan<br />
                <span className="text-gradient">Komentar Anda</span>
              </h2>
              <p className="section-subtitle mx-auto">
                Kami senang mendengar pendapat dan saran dari Anda
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl p-8 md:p-10">
              {isSubmitted && (
                <div className="mb-6 p-4 bg-primary-50 border border-primary-200 rounded-xl flex items-center text-primary-700">
                  <CheckCircle className="w-5 h-5 mr-3" />
                  <span>Terima kasih! Pesan Anda telah terkirim.</span>
                </div>
              )}

              <div className="space-y-6">
                {/* Name Field */}
                <div>
                  <label 
                    htmlFor="nama" 
                    className="block text-sm font-medium text-secondary-700 mb-2"
                  >
                    Nama
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User className="w-5 h-5 text-secondary-400" />
                    </div>
                    <input
                      type="text"
                      id="nama"
                      name="nama"
                      value={formData.nama}
                      onChange={handleChange}
                      required
                      className="w-full pl-12 pr-4 py-3 bg-secondary-50 border border-secondary-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      placeholder="Masukkan nama Anda"
                    />
                  </div>
                </div>

                {/* Email Field */}
                <div>
                  <label 
                    htmlFor="email" 
                    className="block text-sm font-medium text-secondary-700 mb-2"
                  >
                    Email
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className="w-5 h-5 text-secondary-400" />
                    </div>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full pl-12 pr-4 py-3 bg-secondary-50 border border-secondary-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      placeholder="Masukkan email Anda"
                    />
                  </div>
                </div>

                {/* Message Field */}
                <div>
                  <label 
                    htmlFor="komentar" 
                    className="block text-sm font-medium text-secondary-700 mb-2"
                  >
                    Komentar
                  </label>
                  <div className="relative">
                    <div className="absolute top-3 left-4 pointer-events-none">
                      <MessageSquare className="w-5 h-5 text-secondary-400" />
                    </div>
                    <textarea
                      id="komentar"
                      name="komentar"
                      value={formData.komentar}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full pl-12 pr-4 py-3 bg-secondary-50 border border-secondary-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-none"
                      placeholder="Tulis komentar atau saran Anda..."
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Kirim Pesan
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">
                Siap untuk Berkunjung?
              </h2>
              <p className="text-white/80">
                Kami tunggu kedatangan Anda di WAGOS!
              </p>
            </div>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=-6.934100298747519,112.50437625803345"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-white text-primary-700 font-semibold rounded-full hover:bg-primary-50 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <MapPin className="w-5 h-5 mr-2" />
              Petunjuk Arah
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
