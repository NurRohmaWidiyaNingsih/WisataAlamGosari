import { 
  MapPin, 
  Clock, 
  Ticket, 
  User, 
  CheckCircle, 
  Info, 
  Camera, 
  Sun, 
  Footprints, 
  Users,
  Mountain,
  Flower2,
  History,
  Lightbulb
} from 'lucide-react'

// Tips Data
const tips = [
  { icon: Sun, text: 'Datanglah pada saat cuaca cerah' },
  { icon: Clock, text: 'Sebaiknya datang pada pagi hari agar lebih leluasa menjelajahi lokasi' },
  { icon: Footprints, text: 'Gunakan alas kaki yang nyaman untuk menelusuri spot-spot menarik' },
  { icon: Users, text: 'Datang bersama teman atau keluarga untuk menambah keseruan' },
  { icon: Camera, text: 'Jangan lupa membawa kamera untuk mengabadikan momen' },
  { icon: Ticket, text: 'Harga tiket sangat ramah di kantong, cocok untuk wisata budget-friendly' }
]

// Features
const features = [
  {
    icon: Mountain,
    title: 'Panorama Perbukitan Kapur',
    description: 'Pemandangan bukit kapur yang menakjubkan membentang di sekitar area wisata'
  },
  {
    icon: Flower2,
    title: 'Taman Cakradewi',
    description: 'Taman bunga berbentuk melingkar dengan aneka ragam jenis bunga yang cantik'
  },
  {
    icon: Camera,
    title: 'Spot Foto Instagramable',
    description: 'Jembatan merah Asia Timur, rumah Eropa warna-warni, ayunan di atas kolam'
  },
  {
    icon: History,
    title: 'Situs Bersejarah',
    description: 'Prasasti Gua Butulan, kubur kuno Tugaran, dan situs pengolahan gerabah'
  }
]

export default function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="/5.jpg"
            alt="About WAGOS"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-3xl">
            <span className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6">
              <Info className="w-4 h-4 mr-2" />
              Tentang Kami
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Pengelola &<br />
              <span className="text-gradient bg-gradient-to-r from-primary-300 to-accent-300 bg-clip-text text-transparent">
                Sejarah WAGOS
              </span>
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Mengenal lebih dekat Wisata Alam Gosari yang memukau di Gresik, Jawa Timur
            </p>
          </div>
        </div>
      </section>

      {/* Info Cards */}
      <section className="relative z-10 -mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { icon: User, label: 'Pengelola', value: 'Bp. Mishahud Dawam' },
              { icon: MapPin, label: 'Lokasi', value: 'Gosari, Ujungpangkah' },
              { icon: Clock, label: 'Jam Operasional', value: '07:00 - 17:00 WIB' },
              { icon: Ticket, label: 'Harga Tiket', value: 'Rp 5.000' }
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary-600" />
                </div>
                <p className="text-secondary-500 text-sm mb-1">{item.label}</p>
                <p className="font-semibold text-secondary-800">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/14.jpg"
                  alt="WAGOS"
                  className="w-full h-[500px] object-cover"
                />
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-8 -right-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-6 text-white shadow-2xl hidden lg:block">
                <p className="text-4xl font-bold">40 KM</p>
                <p className="text-white/80 text-sm">dari Kota Gresik</p>
              </div>
            </div>

            {/* Content */}
            <div>
              <span className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6">
                <History className="w-4 h-4 mr-2" />
                Sejarah & Deskripsi
              </span>

              <h2 className="section-title mb-6">
                Wisata Alam yang<br />
                <span className="text-gradient">Memesona</span>
              </h2>

              <div className="space-y-4 text-secondary-600 leading-relaxed">
                <p>
                  <strong className="text-secondary-800">Wisata Alam Gosari</strong> adalah destinasi wisata alam memesona 
                  yang berbalut nuansa kekinian sehingga cocok untuk semua kalangan usia. Pengunjung akan merasakan 
                  udaranya yang sejuk dan ditambah dengan suasana pedesaan yang menenangkan.
                </p>

                <p>
                  Mereka akan disuguhi panorama alam berupa persawahan dan bukit kapur yang menakjubkan. 
                  Selain itu untuk melengkapi keindahannya, tempat wisata ini mempunyai taman-taman bunga 
                  yang memanjakan mata.
                </p>

                <p>
                  Pengunjung dapat berfoto di banyak spot instagramable yang tersedia, seperti jembatan merah 
                  bergaya Asia Timur, rumah-rumah Eropa dengan cat warna-warni, ayunan di atas kolam, dan 
                  Taman Cakradewi yang cantik dengan aneka ragam bunga.
                </p>

                <p>
                  Di antara peninggalan bersejarah tersebut, terdapat situs pengolahan gerabah, kubur kuno Tugaran, 
                  dan prasasti Gua Butulan yang terletak di atas bukit kapur Gosari. Selain itu, terdapat juga 
                  lahan untuk kegiatan camping dan outbound, serta kuliner khas Pantura yaitu bonggolan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-secondary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center px-4 py-2 bg-accent-100 text-accent-700 rounded-full text-sm font-medium mb-6">
              <Camera className="w-4 h-4 mr-2" />
              Daya Tarik
            </span>
            <h2 className="section-title mb-6">
              Yang Bisa Kamu Temukan<br />
              <span className="text-gradient">di WAGOS</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 flex items-start space-x-6 group card-hover"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:from-primary-500 group-hover:to-primary-600 transition-all duration-300">
                  <feature.icon className="w-8 h-8 text-primary-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-xl text-secondary-800 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-secondary-500 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <div>
              <span className="inline-flex items-center px-4 py-2 bg-accent-100 text-accent-700 rounded-full text-sm font-medium mb-6">
                <Lightbulb className="w-4 h-4 mr-2" />
                Tips Berkunjung
              </span>

              <h2 className="section-title mb-6">
                Tips Berkunjung<br />
                <span className="text-gradient">ke WAGOS</span>
              </h2>

              <p className="text-secondary-600 leading-relaxed mb-8">
                Agar liburanmu makin seru dan nyaman, berikut tips-tips yang perlu kamu perhatikan 
                saat berkunjung ke Wisata Alam Gosari:
              </p>

              <div className="space-y-4">
                {tips.map((tip, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-4 p-4 bg-secondary-50 rounded-xl hover:bg-primary-50 transition-colors duration-300 group"
                  >
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm group-hover:shadow-md transition-shadow">
                      <tip.icon className="w-5 h-5 text-primary-600" />
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-primary-500 mr-3 flex-shrink-0" />
                      <p className="text-secondary-700">{tip.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/15.jpg"
                  alt="Tips Berkunjung"
                  className="w-full h-[600px] object-cover"
                />
              </div>

              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-2xl p-6 max-w-xs hidden lg:block">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-accent-400 to-accent-600 rounded-2xl flex items-center justify-center">
                    <Ticket className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-secondary-800">Rp 5.000</p>
                    <p className="text-secondary-500 text-sm">Tiket Masuk</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Siap untuk Berkunjung?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Lokasi kami sangat mudah dijangkau, hanya 40 km dari pusat Kota Gresik. 
            Datang dan rasakan keindahannya langsung!
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-white text-primary-700 font-semibold rounded-full hover:bg-primary-50 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Lihat Lokasi
            <MapPin className="w-5 h-5 ml-2" />
          </a>
        </div>
      </section>
    </div>
  )
}
