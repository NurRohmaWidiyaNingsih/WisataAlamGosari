import { Link } from 'react-router-dom'
import { 
  Camera, 
  Mountain, 
  TreePine, 
  Tent, 
  Utensils, 
  Flower2,
  ArrowRight,
  Sparkles,
  Heart,
  Users,
  Palette,
  Ticket
} from 'lucide-react'

// Activities Data
const activities = [
  {
    icon: Camera,
    title: 'Foto di Spot Instagramable',
    description: 'Berbagai spot foto aesthetic tersedia di sini. Dari jembatan merah bergaya Asia Timur, rumah-rumah Eropa warna-warni, hingga ayunan di atas kolam.',
    image: '/13.jpg'
  },
  {
    icon: Flower2,
    title: 'Eksplorasi Taman Cakradewi',
    description: 'Taman ini mempunyai bentuk melingkar jika dilihat dari atas, dengan aneka ragam jenis bunga yang menghiasi seluruh areanya.',
    image: '/14.jpg'
  },
  {
    icon: Mountain,
    title: 'Mendaki Bukit Kapur',
    description: 'Nikmati pemandangan bukit kapur yang menakjubkan dan temukan prasasti Gua Butulan di atas bukit.',
    image: '/15.jpg'
  },
  {
    icon: Tent,
    title: 'Camping & Outbound',
    description: 'Tersedia lahan untuk kegiatan camping dan outbound yang cocok untuk keluarga atau komunitas.',
    image: '/16.webp'
  },
  {
    icon: Utensils,
    title: 'Kuliner Khas Pantura',
    description: 'Cicipi bonggolan dan aneka kuliner khas Pantura yang lezat sambil menikmati pemandangan.',
    image: '/17.jpg'
  },
  {
    icon: TreePine,
    title: 'Menikmati Panorama Sawah',
    description: 'Disuguhi pemandangan hamparan sawah yang hijau dan subur dengan suasana pedesaan yang menenangkan.',
    image: '/19.jpg'
  }
]

// Photo Spots
const photoSpots = [
  {
    title: 'Foto Keluarga',
    description: 'Spot sempurna untuk mengabadikan momen kebersamaan keluarga',
    image: '/1.jpg',
    icon: Users
  },
  {
    title: 'Foto Pribadi',
    description: 'Cocok untuk feed Instagram yang aesthetic',
    image: '/2.jpg',
    icon: Sparkles
  },
  {
    title: 'Foto Romantis',
    description: 'Tempat syahdu untuk foto bersama pasangan',
    image: '/3.jpg',
    icon: Heart
  },
  {
    title: 'Foto Artistic',
    description: 'Background yang sempurna untuk foto konsep',
    image: '/4.jpg',
    icon: Palette
  }
]

export default function Event() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="/5.jpg"
            alt="Event WAGOS"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-3xl">
            <span className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4 mr-2" />
              Aktivitas & Event
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Bisa Ngapain Aja<br />
              <span className="text-gradient bg-gradient-to-r from-primary-300 to-accent-300 bg-clip-text text-transparent">
                di WAGOS?
              </span>
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Ngene lo Rekk! Berbagai aktivitas seru menanti kamu di Wisata Alam Gosari
            </p>
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6">
              <Tent className="w-4 h-4 mr-2" />
              Yang Bisa Kamu Lakukan
            </span>
            <h2 className="section-title mb-6">
              Aktivitas Seru<br />
              <span className="text-gradient">di WAGOS</span>
            </h2>
            <p className="section-subtitle mx-auto">
              Ketika berada di Wisata Alam Gosari, pengunjung dapat menikmati alam pedesaan yang 
              melekat di tempat wisata ini dengan berbagai aktivitas menarik.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activities.map((activity, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 card-hover"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={activity.image}
                    alt={activity.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
                    <activity.icon className="w-6 h-6 text-primary-600" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-display font-semibold text-xl text-secondary-800 mb-3">
                    {activity.title}
                  </h3>
                  <p className="text-secondary-500 leading-relaxed">
                    {activity.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Spots Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-secondary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center px-4 py-2 bg-accent-100 text-accent-700 rounded-full text-sm font-medium mb-6">
              <Camera className="w-4 h-4 mr-2" />
              Spot Foto
            </span>
            <h2 className="section-title mb-6">
              Foto Keren &<br />
              <span className="text-gradient">Estetik Banget</span>
            </h2>
            <p className="section-subtitle mx-auto">
              Ki tak tunjukno spot-spot foto yang bakalan bikin feed Instagram-mu makin kece!
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {photoSpots.map((spot, index) => (
              <div
                key={index}
                className="group relative rounded-2xl overflow-hidden h-80 cursor-pointer"
              >
                {/* Image */}
                <img
                  src={spot.image}
                  alt={spot.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent group-hover:from-primary-900/90 transition-all duration-500" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-500 transition-colors duration-300">
                    <spot.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-display font-semibold text-xl text-white mb-2">
                    {spot.title}
                  </h3>
                  <p className="text-white/80 text-sm">
                    {spot.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/6.jpg"
                  alt="WAGOS Experience"
                  className="w-full h-[500px] object-cover"
                />
              </div>
              
              {/* Video Embed Placeholder */}
              <div className="absolute -bottom-8 -right-8 bg-white rounded-2xl shadow-2xl overflow-hidden hidden lg:block">
                <div className="w-48 h-32 bg-secondary-100 flex items-center justify-center">
                  <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-primary-600 transition-colors">
                    <div className="w-0 h-0 border-t-6 border-t-transparent border-l-10 border-l-white border-b-6 border-b-transparent ml-1" />
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div>
              <span className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6">
                <Mountain className="w-4 h-4 mr-2" />
                Pengalaman Unik
              </span>

              <h2 className="section-title mb-6">
                Bukan Sekadar<br />
                <span className="text-gradient">Eksotik</span>
              </h2>

              <div className="space-y-4 text-secondary-600 leading-relaxed">
                <p>
                  Di WAGOS, ada dua objek bisa dinikmati. <strong className="text-secondary-800">Pertama</strong>, 
                  objek wisata buatan dengan panorama tanaman bunga merindang dan wahana ciptaan. 
                  <strong className="text-secondary-800"> Kedua</strong>, area perbukitan kapur. 
                  Dua-duanya memiliki keunggulan masing-masing.
                </p>

                <p>
                  Wisata alam ini memadukan konsep alam dengan miniatur-miniatur bangunan unik yang 
                  terbuat dari kayu bekas, cocok dikunjungi kaum milenial yang suka berfoto. 
                  Berbagai spot-spot foto yang Instagramable ada di sini, seperti sangkar burung, 
                  gardu pandang, rumah hobbit, dan berbagai konsep bangunan kreatif lainnya.
                </p>

                <p>
                  <em>"WAGOS ini bukan sekadar eksotik, tapi juga menawarkan nilai lain. Sejarah dan peradaban."</em>
                  <br />
                  <span className="text-sm text-secondary-500">— dr. Asluchul Alif, Dirut RS Fathma Medika Sembayat</span>
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/gallery" className="btn-primary">
                  Lihat Gallery
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link to="/contact" className="btn-secondary">
                  Hubungi Kami
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-accent-500 to-accent-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Yuk, Gasss ke WAGOS! 🎉
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Ajak keluarga, teman, atau pasanganmu untuk menikmati semua aktivitas seru di WAGOS!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/tickets"
              className="inline-flex items-center px-8 py-4 bg-white text-accent-700 font-semibold rounded-full hover:bg-accent-50 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <Ticket className="w-5 h-5 mr-2" />
              Beli Tiket Sekarang
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300"
            >
              Lihat Lokasi
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
