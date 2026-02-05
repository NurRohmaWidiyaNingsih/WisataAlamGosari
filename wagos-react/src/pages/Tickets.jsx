import { useState } from 'react'
import { 
  Ticket, 
  Users, 
  Crown, 
  Calendar,
  Clock,
  MapPin,
  CreditCard,
  Wallet,
  Building2,
  CheckCircle2,
  Minus,
  Plus,
  X,
  ArrowRight,
  Sparkles,
  Shield,
  Gift,
  Star,
  Info,
  ChevronDown,
  Phone,
  Mail,
  User
} from 'lucide-react'

// Ticket Types Data
const ticketTypes = [
  {
    id: 'regular',
    name: 'Tiket Reguler',
    subtitle: 'Weekday (Senin - Jumat)',
    price: 5000,
    originalPrice: null,
    description: 'Akses ke seluruh area wisata pada hari kerja',
    icon: Ticket,
    color: 'primary',
    features: [
      'Akses semua spot foto',
      'Area Taman Cakradewi',
      'Bukit Kapur',
      'Parkir gratis',
    ],
    popular: false,
  },
  {
    id: 'weekend',
    name: 'Tiket Weekend',
    subtitle: 'Sabtu - Minggu & Libur',
    price: 10000,
    originalPrice: null,
    description: 'Akses lengkap di hari weekend dan libur nasional',
    icon: Calendar,
    color: 'accent',
    features: [
      'Semua fasilitas tiket reguler',
      'Live music (jadwal tertentu)',
      'Food court area',
      'Spot foto eksklusif weekend',
    ],
    popular: true,
  },
  {
    id: 'family',
    name: 'Paket Keluarga',
    subtitle: '4 Orang (Hemat 20%)',
    price: 35000,
    originalPrice: 40000,
    description: 'Paket hemat untuk keluarga dengan 4 tiket',
    icon: Users,
    color: 'primary',
    features: [
      '4 tiket weekend',
      'Bonus foto cetak 1 lembar',
      'Diskon 10% di food court',
      'Priority parking',
    ],
    popular: false,
  },
  {
    id: 'vip',
    name: 'VIP Experience',
    subtitle: 'Premium Access',
    price: 50000,
    originalPrice: null,
    description: 'Pengalaman eksklusif dengan layanan premium',
    icon: Crown,
    color: 'accent',
    features: [
      'Akses semua area VIP',
      'Guide pribadi 2 jam',
      'Welcome drink & snack',
      'Foto profesional (5 lembar)',
      'Exclusive merchandise',
    ],
    popular: false,
  },
]

// Payment Methods
const paymentMethods = [
  { id: 'gopay', name: 'GoPay', icon: '/payment/gopay.png', type: 'ewallet' },
  { id: 'ovo', name: 'OVO', icon: '/payment/ovo.png', type: 'ewallet' },
  { id: 'dana', name: 'DANA', icon: '/payment/dana.png', type: 'ewallet' },
  { id: 'shopeepay', name: 'ShopeePay', icon: '/payment/shopeepay.png', type: 'ewallet' },
  { id: 'bca', name: 'BCA Virtual Account', icon: '/payment/bca.png', type: 'bank' },
  { id: 'bni', name: 'BNI Virtual Account', icon: '/payment/bni.png', type: 'bank' },
  { id: 'mandiri', name: 'Mandiri Virtual Account', icon: '/payment/mandiri.png', type: 'bank' },
  { id: 'bri', name: 'BRI Virtual Account', icon: '/payment/bri.png', type: 'bank' },
]

// Format Currency
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function Tickets() {
  const [cart, setCart] = useState({})
  const [showCheckout, setShowCheckout] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [selectedPayment, setSelectedPayment] = useState('')
  const [visitDate, setVisitDate] = useState('')
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
  })
  const [expandedFaq, setExpandedFaq] = useState(null)

  // Cart Functions
  const addToCart = (ticketId) => {
    setCart(prev => ({
      ...prev,
      [ticketId]: (prev[ticketId] || 0) + 1
    }))
  }

  const removeFromCart = (ticketId) => {
    setCart(prev => {
      const newCart = { ...prev }
      if (newCart[ticketId] > 1) {
        newCart[ticketId]--
      } else {
        delete newCart[ticketId]
      }
      return newCart
    })
  }

  const getCartTotal = () => {
    return Object.entries(cart).reduce((total, [ticketId, quantity]) => {
      const ticket = ticketTypes.find(t => t.id === ticketId)
      return total + (ticket?.price || 0) * quantity
    }, 0)
  }

  const getCartCount = () => {
    return Object.values(cart).reduce((sum, qty) => sum + qty, 0)
  }

  const handleCheckout = (e) => {
    e.preventDefault()
    if (!selectedPayment || !visitDate || !customerInfo.name || !customerInfo.email || !customerInfo.phone) {
      alert('Mohon lengkapi semua data!')
      return
    }
    setShowCheckout(false)
    setShowSuccess(true)
    // Reset form
    setTimeout(() => {
      setCart({})
      setSelectedPayment('')
      setVisitDate('')
      setCustomerInfo({ name: '', email: '', phone: '' })
    }, 500)
  }

  // FAQ Data
  const faqs = [
    {
      question: 'Bagaimana cara menggunakan tiket online?',
      answer: 'Setelah pembayaran berhasil, Anda akan menerima e-ticket melalui email. Tunjukkan QR code pada e-ticket kepada petugas di pintu masuk untuk verifikasi.'
    },
    {
      question: 'Apakah tiket bisa di-refund?',
      answer: 'Tiket dapat di-refund maksimal 3 hari sebelum tanggal kunjungan dengan potongan biaya administrasi 10%. Hubungi customer service untuk proses refund.'
    },
    {
      question: 'Berapa lama masa berlaku tiket?',
      answer: 'Tiket berlaku sesuai tanggal kunjungan yang dipilih. Tiket hanya dapat digunakan pada tanggal tersebut dan tidak dapat dipindahkan ke tanggal lain.'
    },
    {
      question: 'Apakah anak-anak perlu membeli tiket?',
      answer: 'Anak-anak di bawah usia 3 tahun gratis. Usia 3-10 tahun mendapat diskon 50% dari harga tiket reguler.'
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/6.jpg"
            alt="WAGOS Tickets"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-3xl">
            <span className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6">
              <Ticket className="w-4 h-4 mr-2" />
              Beli Tiket Online
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Pesan Tiket<br />
              <span className="text-gradient bg-gradient-to-r from-primary-300 to-accent-300 bg-clip-text text-transparent">
                Lebih Mudah
              </span>
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Beli tiket secara online, skip antrian, dan nikmati liburanmu tanpa ribet!
            </p>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6 mt-8">
              <div className="flex items-center text-white/80">
                <Clock className="w-5 h-5 mr-2" />
                <span>Buka 07:00 - 17:00</span>
              </div>
              <div className="flex items-center text-white/80">
                <MapPin className="w-5 h-5 mr-2" />
                <span>Gosari, Gresik</span>
              </div>
              <div className="flex items-center text-white/80">
                <Shield className="w-5 h-5 mr-2" />
                <span>Pembayaran Aman</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Bar */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-white text-center">
            <div className="flex items-center justify-center space-x-2">
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-sm font-medium">Konfirmasi Instan</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Shield className="w-5 h-5" />
              <span className="text-sm font-medium">Pembayaran Aman</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Gift className="w-5 h-5" />
              <span className="text-sm font-medium">Promo Menarik</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Star className="w-5 h-5" />
              <span className="text-sm font-medium">Best Price</span>
            </div>
          </div>
        </div>
      </section>

      {/* Ticket Selection */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-white to-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4 mr-2" />
              Pilih Tiket
            </span>
            <h2 className="section-title mb-6">
              Pilih Tiket<br />
              <span className="text-gradient">Sesuai Kebutuhanmu</span>
            </h2>
            <p className="section-subtitle mx-auto">
              Berbagai pilihan tiket tersedia untuk memberikan pengalaman terbaik di WAGOS
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ticketTypes.map((ticket) => {
              const IconComponent = ticket.icon
              const isPopular = ticket.popular
              const quantity = cart[ticket.id] || 0
              
              return (
                <div
                  key={ticket.id}
                  className={`relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                    isPopular ? 'ring-2 ring-accent-500' : ''
                  }`}
                >
                  {/* Popular Badge */}
                  {isPopular && (
                    <div className="absolute top-4 right-4 z-10">
                      <span className="inline-flex items-center px-3 py-1 bg-accent-500 text-white text-xs font-bold rounded-full">
                        <Star className="w-3 h-3 mr-1" />
                        POPULER
                      </span>
                    </div>
                  )}

                  {/* Header */}
                  <div className={`p-6 ${
                    ticket.color === 'accent' 
                      ? 'bg-gradient-to-br from-accent-500 to-accent-600' 
                      : 'bg-gradient-to-br from-primary-500 to-primary-600'
                  }`}>
                    <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4">
                      <IconComponent className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-white mb-1">
                      {ticket.name}
                    </h3>
                    <p className="text-white/80 text-sm">
                      {ticket.subtitle}
                    </p>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    {/* Price */}
                    <div className="mb-4">
                      <div className="flex items-baseline gap-2">
                        <span className="font-display font-bold text-3xl text-secondary-800">
                          {formatCurrency(ticket.price)}
                        </span>
                        {ticket.originalPrice && (
                          <span className="text-secondary-400 line-through text-sm">
                            {formatCurrency(ticket.originalPrice)}
                          </span>
                        )}
                      </div>
                      <p className="text-secondary-500 text-sm mt-1">
                        {ticket.description}
                      </p>
                    </div>

                    {/* Features */}
                    <ul className="space-y-3 mb-6">
                      {ticket.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start text-sm text-secondary-600">
                          <CheckCircle2 className={`w-5 h-5 mr-2 flex-shrink-0 ${
                            ticket.color === 'accent' ? 'text-accent-500' : 'text-primary-500'
                          }`} />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* Quantity Controls */}
                    {quantity > 0 ? (
                      <div className="flex items-center justify-between bg-secondary-100 rounded-full p-2">
                        <button
                          onClick={() => removeFromCart(ticket.id)}
                          className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-secondary-700 hover:bg-secondary-50 transition-colors"
                        >
                          <Minus className="w-5 h-5" />
                        </button>
                        <span className="font-semibold text-lg text-secondary-800">
                          {quantity}
                        </span>
                        <button
                          onClick={() => addToCart(ticket.id)}
                          className={`w-10 h-10 rounded-full shadow-md flex items-center justify-center text-white transition-colors ${
                            ticket.color === 'accent'
                              ? 'bg-accent-500 hover:bg-accent-600'
                              : 'bg-primary-500 hover:bg-primary-600'
                          }`}
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => addToCart(ticket.id)}
                        className={`w-full py-3 rounded-full font-semibold transition-all duration-300 ${
                          ticket.color === 'accent'
                            ? 'bg-accent-500 text-white hover:bg-accent-600 shadow-lg hover:shadow-xl'
                            : 'bg-primary-500 text-white hover:bg-primary-600 shadow-lg hover:shadow-xl'
                        }`}
                      >
                        Pilih Tiket
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-flex items-center px-4 py-2 bg-accent-100 text-accent-700 rounded-full text-sm font-medium mb-6">
              <Info className="w-4 h-4 mr-2" />
              FAQ
            </span>
            <h2 className="section-title mb-6">
              Pertanyaan<br />
              <span className="text-gradient">Yang Sering Ditanyakan</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-secondary-50 rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left"
                >
                  <span className="font-semibold text-secondary-800 pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-secondary-500 transition-transform duration-300 flex-shrink-0 ${
                      expandedFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    expandedFaq === index ? 'max-h-48' : 'max-h-0'
                  }`}
                >
                  <p className="px-6 pb-5 text-secondary-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Floating Cart */}
      {getCartCount() > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-secondary-200 shadow-2xl transform transition-transform duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 text-sm text-secondary-500 mb-1">
                  <Ticket className="w-4 h-4" />
                  <span>{getCartCount()} tiket dipilih</span>
                </div>
                <div className="font-display font-bold text-2xl text-secondary-800">
                  {formatCurrency(getCartTotal())}
                </div>
              </div>
              <button
                onClick={() => setShowCheckout(true)}
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-300"
              >
                Checkout
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
              onClick={() => setShowCheckout(false)}
            />
            
            {/* Modal */}
            <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="sticky top-0 bg-white border-b border-secondary-100 px-6 py-4 flex items-center justify-between rounded-t-3xl z-10">
                <h3 className="font-display font-bold text-xl text-secondary-800">
                  Checkout
                </h3>
                <button
                  onClick={() => setShowCheckout(false)}
                  className="w-10 h-10 rounded-full bg-secondary-100 flex items-center justify-center text-secondary-500 hover:bg-secondary-200 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCheckout} className="p-6 space-y-6">
                {/* Order Summary */}
                <div className="bg-secondary-50 rounded-2xl p-5">
                  <h4 className="font-semibold text-secondary-800 mb-4 flex items-center">
                    <Ticket className="w-5 h-5 mr-2 text-primary-500" />
                    Ringkasan Pesanan
                  </h4>
                  <div className="space-y-3">
                    {Object.entries(cart).map(([ticketId, quantity]) => {
                      const ticket = ticketTypes.find(t => t.id === ticketId)
                      if (!ticket) return null
                      return (
                        <div key={ticketId} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                              ticket.color === 'accent' 
                                ? 'bg-accent-100 text-accent-600' 
                                : 'bg-primary-100 text-primary-600'
                            }`}>
                              <ticket.icon className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="font-medium text-secondary-800">{ticket.name}</p>
                              <p className="text-sm text-secondary-500">x{quantity}</p>
                            </div>
                          </div>
                          <p className="font-semibold text-secondary-800">
                            {formatCurrency(ticket.price * quantity)}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                  <div className="border-t border-secondary-200 mt-4 pt-4 flex items-center justify-between">
                    <span className="font-semibold text-secondary-800">Total</span>
                    <span className="font-display font-bold text-xl text-primary-600">
                      {formatCurrency(getCartTotal())}
                    </span>
                  </div>
                </div>

                {/* Visit Date */}
                <div>
                  <label className="block font-medium text-secondary-800 mb-2">
                    <Calendar className="w-5 h-5 inline mr-2 text-primary-500" />
                    Tanggal Kunjungan
                  </label>
                  <input
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 border border-secondary-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    required
                  />
                </div>

                {/* Customer Info */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-secondary-800 flex items-center">
                    <User className="w-5 h-5 mr-2 text-primary-500" />
                    Data Pemesan
                  </h4>
                  <div>
                    <label className="block text-sm text-secondary-600 mb-1">Nama Lengkap</label>
                    <input
                      type="text"
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                      placeholder="Masukkan nama lengkap"
                      className="w-full px-4 py-3 border border-secondary-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-secondary-600 mb-1">Email</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                        <input
                          type="email"
                          value={customerInfo.email}
                          onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                          placeholder="email@example.com"
                          className="w-full pl-12 pr-4 py-3 border border-secondary-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm text-secondary-600 mb-1">No. Telepon</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                        <input
                          type="tel"
                          value={customerInfo.phone}
                          onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                          placeholder="08xxxxxxxxxx"
                          className="w-full pl-12 pr-4 py-3 border border-secondary-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment Methods */}
                <div>
                  <h4 className="font-semibold text-secondary-800 mb-4 flex items-center">
                    <CreditCard className="w-5 h-5 mr-2 text-primary-500" />
                    Metode Pembayaran
                  </h4>
                  
                  {/* E-Wallet */}
                  <div className="mb-4">
                    <p className="text-sm text-secondary-500 mb-3 flex items-center">
                      <Wallet className="w-4 h-4 mr-2" />
                      E-Wallet
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {paymentMethods.filter(p => p.type === 'ewallet').map((method) => (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setSelectedPayment(method.id)}
                          className={`p-4 border-2 rounded-xl flex flex-col items-center justify-center transition-all ${
                            selectedPayment === method.id
                              ? 'border-primary-500 bg-primary-50'
                              : 'border-secondary-200 hover:border-secondary-300'
                          }`}
                        >
                          <div className="w-10 h-10 bg-secondary-100 rounded-lg flex items-center justify-center mb-2">
                            <Wallet className="w-5 h-5 text-secondary-600" />
                          </div>
                          <span className="text-xs font-medium text-secondary-700">{method.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Bank Transfer */}
                  <div>
                    <p className="text-sm text-secondary-500 mb-3 flex items-center">
                      <Building2 className="w-4 h-4 mr-2" />
                      Transfer Bank
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {paymentMethods.filter(p => p.type === 'bank').map((method) => (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setSelectedPayment(method.id)}
                          className={`p-4 border-2 rounded-xl flex flex-col items-center justify-center transition-all ${
                            selectedPayment === method.id
                              ? 'border-primary-500 bg-primary-50'
                              : 'border-secondary-200 hover:border-secondary-300'
                          }`}
                        >
                          <div className="w-10 h-10 bg-secondary-100 rounded-lg flex items-center justify-center mb-2">
                            <Building2 className="w-5 h-5 text-secondary-600" />
                          </div>
                          <span className="text-xs font-medium text-secondary-700 text-center">{method.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={!selectedPayment}
                  className={`w-full py-4 rounded-full font-semibold text-lg transition-all duration-300 flex items-center justify-center ${
                    selectedPayment
                      ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg hover:shadow-xl hover:from-primary-600 hover:to-primary-700'
                      : 'bg-secondary-200 text-secondary-400 cursor-not-allowed'
                  }`}
                >
                  Bayar Sekarang
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>

                {/* Security Note */}
                <p className="text-center text-sm text-secondary-500 flex items-center justify-center">
                  <Shield className="w-4 h-4 mr-2" />
                  Pembayaran dijamin aman & terenkripsi
                </p>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            <div 
              className="fixed inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setShowSuccess(false)}
            />
            
            <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 text-center">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-primary-500" />
              </div>
              
              <h3 className="font-display font-bold text-2xl text-secondary-800 mb-3">
                Pembayaran Berhasil! 🎉
              </h3>
              
              <p className="text-secondary-600 mb-6">
                E-Ticket telah dikirim ke email Anda. Jangan lupa untuk menunjukkan QR code saat masuk ya!
              </p>

              <div className="bg-secondary-50 rounded-2xl p-4 mb-6">
                <p className="text-sm text-secondary-500 mb-1">Nomor Transaksi</p>
                <p className="font-mono font-bold text-lg text-secondary-800">
                  WAGOS-{Date.now().toString().slice(-8)}
                </p>
              </div>

              <button
                onClick={() => setShowSuccess(false)}
                className="w-full py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
