import Link from 'next/link'
import { Check, X, HelpCircle } from 'lucide-react'

export default function PricingPage() {
  const plans = [
    {
      name: 'Starter',
      price: 'Rp 299.000',
      priceNum: 299000,
      period: 'per bulan',
      yearlyPrice: 'Rp 3.050.100',
      yearlyPriceNum: 3050100,
      description: 'Untuk freelancer dan bisnis kecil yang baru memulai',
      features: [
        '5 proyek aktif',
        '10.000 API requests/bulan',
        '5 GB penyimpanan data',
        'Dashboard analytics basic',
        'Laporan bulanan otomatis',
        'Email support (48 jam)',
        'Export data CSV',
        'Single user',
      ],
      notIncluded: [
        'AI-powered insights',
        'Custom reports',
        'Priority support',
        'API access',
      ],
      cta: 'Coba Gratis 14 Hari',
      popular: false,
    },
    {
      name: 'Professional',
      price: 'Rp 999.000',
      priceNum: 999000,
      period: 'per bulan',
      yearlyPrice: 'Rp 10.189.800',
      yearlyPriceNum: 10189800,
      description: 'Untuk bisnis yang sedang berkembang dan butuh fitur lengkap',
      features: [
        '50 proyek aktif',
        '100.000 API requests/bulan',
        '50 GB penyimpanan data',
        'Dashboard analytics advanced',
        'AI-powered insights & recommendations',
        'Laporan custom real-time',
        'Email + Chat support (24 jam)',
        'Export data CSV, Excel, PDF',
        'Tim hingga 5 users',
        'Integration dengan tools populer',
        'White-label reporting',
      ],
      notIncluded: [
        'Dedicated account manager',
        'Custom integrations',
        'SLA 99.9%',
      ],
      cta: 'Mulai Sekarang',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Rp 2.999.000',
      priceNum: 2999000,
      period: 'per bulan',
      yearlyPrice: 'Rp 30.589.800',
      yearlyPriceNum: 30589800,
      description: 'Untuk enterprise yang butuh solusi dan dukungan penuh',
      features: [
        'Unlimited proyek',
        'Unlimited API requests',
        'Unlimited penyimpanan',
        'Dashboard full-customizable',
        'Advanced AI models custom-trained',
        'Laporan custom real-time unlimited',
        'Priority support 24/7 + Phone',
        'Export semua format',
        'Unlimited users',
        'All integrations included',
        'White-label platform',
        'Dedicated account manager',
        'Custom SLA agreement',
        'On-premise deployment option',
      ],
      notIncluded: [],
      cta: 'Hubungi Sales',
      popular: false,
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      {/* Header */}
      <div className="section-container text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Paket Harga yang Transparan
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Pilih paket yang sesuai dengan kebutuhan bisnis Anda. 
          Semua paket sudah termasuk akses ke fitur analytics dasar dan payment gateway Midtrans.
        </p>
        <div className="inline-flex items-center space-x-3 bg-green-100 text-green-800 px-6 py-3 rounded-lg">
          <Check className="text-green-600" size={24} />
          <span className="font-semibold">Gratis 14 hari trial • Tidak perlu kartu kredit • Hemat 15% untuk pembayaran tahunan</span>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden ${
                plan.popular ? 'ring-4 ring-primary-500 relative' : ''
              }`}
            >
              {plan.popular && (
                <div className="bg-primary-500 text-white text-center py-2 font-semibold text-sm">
                  ⭐ PALING POPULER ⭐
                </div>
              )}
              
              <div className="p-8">
                {/* Plan Name */}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 text-sm mb-6">{plan.description}</p>

                {/* Pricing */}
                <div className="mb-6">
                  <div className="flex items-baseline mb-2">
                    <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600 ml-2">/ {plan.period}</span>
                  </div>
                  <p className="text-sm text-gray-500">
                    atau <strong className="text-green-600">{plan.yearlyPrice}/tahun</strong>
                    <span className="ml-1">(hemat 15%)</span>
                  </p>
                </div>

                {/* CTA Button */}
                <Link
                  href={plan.name === 'Enterprise' ? '/contact' : '/dashboard'}
                  className={`block w-full text-center py-3 px-6 rounded-lg font-semibold transition-all duration-200 mb-8 ${
                    plan.popular
                      ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-md hover:shadow-lg'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {plan.cta}
                </Link>

                {/* Features List */}
                <div className="space-y-3">
                  <p className="font-semibold text-gray-900 mb-3">Fitur yang termasuk:</p>
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <Check className="text-green-500 flex-shrink-0 mt-0.5" size={20} />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                  
                  {plan.notIncluded.length > 0 && (
                    <>
                      <p className="font-semibold text-gray-900 mt-6 mb-3">Tidak termasuk:</p>
                      {plan.notIncluded.map((feature, idx) => (
                        <div key={idx} className="flex items-start space-x-3">
                          <X className="text-gray-400 flex-shrink-0 mt-0.5" size={20} />
                          <span className="text-gray-500 text-sm">{feature}</span>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="section-container">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Pertanyaan yang Sering Diajukan
          </h2>
          
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-start space-x-3">
                <HelpCircle className="text-primary-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Metode pembayaran apa saja yang diterima?</h3>
                  <p className="text-gray-600">
                    Kami menerima pembayaran melalui <strong>GoPay, DANA, OVO, ShopeePay, Virtual Account (BCA, Mandiri, BNI, BRI), 
                    QRIS, dan Credit Card</strong> menggunakan gateway Midtrans yang aman.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-start space-x-3">
                <HelpCircle className="text-primary-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Apakah bisa cancel kapan saja?</h3>
                  <p className="text-gray-600">
                    Ya! Anda bisa cancel subscription kapan saja tanpa penalti. Jika tidak puas dalam 7 hari pertama, 
                    kami akan refund 100% tanpa pertanyaan. Lihat <Link href="/legal/refund" className="text-primary-600 hover:underline">kebijakan refund</Link> lengkap.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-start space-x-3">
                <HelpCircle className="text-primary-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Bagaimana cara upgrade atau downgrade paket?</h3>
                  <p className="text-gray-600">
                    Sangat mudah! Anda bisa upgrade atau downgrade paket langsung dari dashboard. Jika upgrade, 
                    Anda hanya bayar selisih harga secara prorata. Jika downgrade, sisa biaya akan menjadi credit untuk bulan berikutnya.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-start space-x-3">
                <HelpCircle className="text-primary-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Apakah data saya aman?</h3>
                  <p className="text-gray-600">
                    Sangat aman! Data Anda dienkripsi dengan standar enterprise (AES-256) dan disimpan di server 
                    yang compliance dengan regulasi Indonesia. Lihat <Link href="/legal/privacy" className="text-primary-600 hover:underline">kebijakan privasi</Link> lengkap.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-start space-x-3">
                <HelpCircle className="text-primary-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Bagaimana cara kerja free trial 14 hari?</h3>
                  <p className="text-gray-600">
                    Daftar sekarang dan dapatkan akses penuh ke semua fitur Professional selama 14 hari tanpa perlu 
                    memasukkan detail kartu kredit. Setelah trial berakhir, Anda bisa pilih paket atau extend trial jika butuh waktu lebih.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-start space-x-3">
                <HelpCircle className="text-primary-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Apa yang terjadi jika saya melebihi limit paket?</h3>
                  <p className="text-gray-600">
                    Kami akan memberi notifikasi saat Anda mendekati 80% limit. Jika melebihi, Anda bisa upgrade ke paket 
                    yang lebih tinggi atau bayar top-up untuk tambahan quota. Tidak ada service interruption.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-start space-x-3">
                <HelpCircle className="text-primary-600 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Apakah ada custom solution untuk enterprise?</h3>
                  <p className="text-gray-600">
                    Ya! Untuk Enterprise, kami menyediakan custom solution sesuai kebutuhan spesifik Anda termasuk 
                    on-premise deployment, custom SLA, dan dedicated infrastructure. <Link href="/contact" className="text-primary-600 hover:underline">Hubungi tim sales</Link> kami 
                    untuk diskusi lebih lanjut.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="section-container">
        <div className="bg-gradient-to-r from-primary-600 to-blue-600 rounded-2xl shadow-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            Masih Ragu? Hubungi Tim Kami
          </h2>
          <p className="text-xl mb-6 text-primary-100">
            Tim sales kami siap membantu Anda memilih paket yang tepat untuk bisnis Anda
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg">
              Hubungi Sales
            </Link>
            <a href="https://wa.me/6285712658316" target="_blank" rel="noopener noreferrer" className="bg-green-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-600 transition-all duration-200 shadow-lg">
              WhatsApp: +62 857-1265-8316
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
