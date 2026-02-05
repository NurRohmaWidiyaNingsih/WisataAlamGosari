import { useState } from 'react'
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Camera, 
  Play,
  Image as ImageIcon,
  Video,
  Maximize2
} from 'lucide-react'

// Gallery Images
const galleryImages = [
  {
    id: 1,
    src: '/9.jpeg',
    alt: 'Pemandangan WAGOS 1',
    category: 'landscape'
  },
  {
    id: 2,
    src: '/10.jpg',
    alt: 'Pemandangan WAGOS 2',
    category: 'taman'
  },
  {
    id: 3,
    src: '/11.webp',
    alt: 'Panorama Alam',
    category: 'landscape'
  },
  {
    id: 4,
    src: '/19.jpg',
    alt: 'Area Wisata',
    category: 'landscape'
  },
  {
    id: 5,
    src: '/13.jpg',
    alt: 'Spot Foto',
    category: 'spot'
  },
  {
    id: 6,
    src: '/14.jpg',
    alt: 'Taman Bunga',
    category: 'taman'
  },
  {
    id: 7,
    src: '/15.jpg',
    alt: 'Bukit Kapur',
    category: 'landscape'
  },
  {
    id: 8,
    src: '/16.webp',
    alt: 'Area Camping',
    category: 'aktivitas'
  },
  {
    id: 9,
    src: '/17.jpg',
    alt: 'Pemandangan Indah',
    category: 'landscape'
  },
  {
    id: 10,
    src: '/18.jpeg',
    alt: 'Spot Instagramable',
    category: 'spot'
  },
  {
    id: 11,
    src: '/1.jpg',
    alt: 'Wisata WAGOS',
    category: 'landscape'
  },
  {
    id: 12,
    src: '/2.jpg',
    alt: 'Jembatan Merah',
    category: 'spot'
  }
]

// Categories
const categories = [
  { id: 'all', name: 'Semua', icon: ImageIcon },
  { id: 'landscape', name: 'Landscape', icon: Camera },
  { id: 'taman', name: 'Taman', icon: Camera },
  { id: 'spot', name: 'Spot Foto', icon: Camera },
  { id: 'aktivitas', name: 'Aktivitas', icon: Camera }
]

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedImage, setSelectedImage] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const filteredImages = selectedCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory)

  const openLightbox = (image, index) => {
    setSelectedImage(image)
    setCurrentIndex(index)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  const goToPrevious = () => {
    const newIndex = currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1
    setCurrentIndex(newIndex)
    setSelectedImage(filteredImages[newIndex])
  }

  const goToNext = () => {
    const newIndex = currentIndex === filteredImages.length - 1 ? 0 : currentIndex + 1
    setCurrentIndex(newIndex)
    setSelectedImage(filteredImages[newIndex])
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="/5.jpg"
            alt="Gallery WAGOS"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-3xl text-center mx-auto">
            <span className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6">
              <Camera className="w-4 h-4 mr-2" />
              Galeri Foto
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Gallery Wisata<br />
              <span className="text-gradient bg-gradient-to-r from-primary-300 to-accent-300 bg-clip-text text-transparent">
                Gosari Gresik
              </span>
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Jelajahi keindahan WAGOS melalui koleksi foto dan video kami
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`inline-flex items-center px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                    : 'bg-secondary-100 text-secondary-600 hover:bg-secondary-200'
                }`}
              >
                <category.icon className="w-4 h-4 mr-2" />
                {category.name}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredImages.map((image, index) => (
              <div
                key={image.id}
                onClick={() => openLightbox(image, index)}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer ${
                  index % 5 === 0 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                    index % 5 === 0 ? 'h-64 md:h-full' : 'h-48 md:h-64'
                  }`}
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300">
                    <Maximize2 className="w-6 h-6 text-secondary-800" />
                  </div>
                </div>

                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white text-sm font-medium">{image.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-secondary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center px-4 py-2 bg-accent-100 text-accent-700 rounded-full text-sm font-medium mb-6">
              <Video className="w-4 h-4 mr-2" />
              Video Tour
            </span>
            <h2 className="section-title mb-6">
              Jelajahi WAGOS<br />
              <span className="text-gradient">Lewat Video</span>
            </h2>
            <p className="section-subtitle mx-auto">
              Tonton video tur virtual kami untuk merasakan keindahan WAGOS sebelum berkunjung
            </p>
          </div>

          {/* Video Embed */}
          <div className="max-w-4xl mx-auto">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-secondary-900 aspect-video">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/QIE0j8dra2I"
                title="WAGOS WISATA ALAM GOSARI GRESIK TERBARU 2022 | TAMAN BUNGA CAKRADEWI"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous Button */}
          <button
            onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
            className="absolute left-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            onClick={(e) => { e.stopPropagation(); goToNext(); }}
            className="absolute right-6 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Image */}
          <div 
            className="max-w-5xl max-h-[80vh] px-16"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
            <p className="text-white text-center mt-4 text-lg">{selectedImage.alt}</p>
            <p className="text-white/50 text-center text-sm mt-2">
              {currentIndex + 1} / {filteredImages.length}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
