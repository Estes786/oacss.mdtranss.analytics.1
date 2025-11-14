export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Platform <span className="text-primary-600">Analytics</span> untuk
              <br />
              Bisnis Digital Indonesia
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Tingkatkan performa bisnis Anda dengan analytics dashboard yang powerful,
              smart reporting, dan data security terpercaya.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="/pricing" 
                className="bg-primary-600 text-white px-8 py-4 rounded-lg hover:bg-primary-700 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold text-lg"
              >
                Mulai Sekarang
              </a>
              <a 
                href="/about" 
                className="bg-white text-primary-600 border-2 border-primary-600 px-8 py-4 rounded-lg hover:bg-primary-50 transition-all duration-200 font-semibold text-lg"
              >
                Pelajari Lebih Lanjut
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-3xl font-bold text-primary-600">Rp 10M+</p>
                <p className="text-gray-600 mt-1">Total Transaksi</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary-600">1,000+</p>
                <p className="text-gray-600 mt-1">Bisnis Terdaftar</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary-600">99.9%</p>
                <p className="text-gray-600 mt-1">Uptime Guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Fitur Unggulan Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Solusi lengkap untuk analytics dan reporting bisnis digital Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1: Analytics Dashboard */}
            <div className="bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="bg-primary-100 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-600">
                  <line x1="12" y1="20" x2="12" y2="10"></line>
                  <line x1="18" y1="20" x2="18" y2="4"></line>
                  <line x1="6" y1="20" x2="6" y2="16"></line>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Analytics Dashboard</h3>
              <p className="text-gray-600 leading-relaxed">
                Visualisasi data real-time dengan dashboard interaktif yang mudah dipahami.
                Monitor performa bisnis Anda kapan saja, di mana saja.
              </p>
            </div>

            {/* Feature 2: Smart Reporting */}
            <div className="bg-gradient-to-br from-green-50 to-white border border-green-100 rounded-xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="bg-green-100 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-600">
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <line x1="10" y1="9" x2="8" y2="9"></line>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Smart Reporting</h3>
              <p className="text-gray-600 leading-relaxed">
                Generate laporan otomatis dengan insights mendalam. Export ke PDF atau Excel
                untuk presentasi dan analisis lebih lanjut.
              </p>
            </div>

            {/* Feature 3: Data Security */}
            <div className="bg-gradient-to-br from-purple-50 to-white border border-purple-100 rounded-xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="bg-purple-100 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-600">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path>
                  <path d="m9 12 2 2 4-4"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Data Security</h3>
              <p className="text-gray-600 leading-relaxed">
                Enkripsi end-to-end dan backup otomatis. Data bisnis Anda aman dan
                terlindungi sesuai standar internasional.
              </p>
            </div>

            {/* Feature 4: Real-time Sync */}
            <div className="bg-gradient-to-br from-orange-50 to-white border border-orange-100 rounded-xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="bg-orange-100 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-600">
                  <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
                  <path d="M3 3v5h5"></path>
                  <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"></path>
                  <path d="M16 16h5v5"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Real-time Sync</h3>
              <p className="text-gray-600 leading-relaxed">
                Sinkronisasi data otomatis dari berbagai sumber. Selalu up-to-date dengan
                kondisi bisnis terkini.
              </p>
            </div>

            {/* Feature 5: Team Collaboration */}
            <div className="bg-gradient-to-br from-pink-50 to-white border border-pink-100 rounded-xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="bg-pink-100 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-pink-600">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Team Collaboration</h3>
              <p className="text-gray-600 leading-relaxed">
                Kolaborasi tim yang efektif dengan role-based access control. Kelola tim
                dan permission dengan mudah.
              </p>
            </div>

            {/* Feature 6: 24/7 Support */}
            <div className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 rounded-xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="bg-indigo-100 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-600">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">24/7 Support</h3>
              <p className="text-gray-600 leading-relaxed">
                Tim support kami siap membantu Anda kapan saja. Respon cepat via email,
                chat, atau WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Methods Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Metode Pembayaran
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Kami menerima berbagai metode pembayaran populer untuk kemudahan Anda
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {/* GoPay */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-6 text-center hover:border-primary-500 hover:shadow-lg transition-all duration-200">
              <div className="text-5xl mb-3">💚</div>
              <p className="font-semibold text-gray-900">GoPay</p>
            </div>

            {/* DANA */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-6 text-center hover:border-primary-500 hover:shadow-lg transition-all duration-200">
              <div className="text-5xl mb-3">💙</div>
              <p className="font-semibold text-gray-900">DANA</p>
            </div>

            {/* OVO */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-6 text-center hover:border-primary-500 hover:shadow-lg transition-all duration-200">
              <div className="text-5xl mb-3">💜</div>
              <p className="font-semibold text-gray-900">OVO</p>
            </div>

            {/* ShopeePay */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-6 text-center hover:border-primary-500 hover:shadow-lg transition-all duration-200">
              <div className="text-5xl mb-3">🧡</div>
              <p className="font-semibold text-gray-900">ShopeePay</p>
            </div>

            {/* QRIS */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-6 text-center hover:border-primary-500 hover:shadow-lg transition-all duration-200">
              <div className="text-5xl mb-3">📱</div>
              <p className="font-semibold text-gray-900">QRIS</p>
            </div>

            {/* Credit Card */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-6 text-center hover:border-primary-500 hover:shadow-lg transition-all duration-200 md:col-span-2">
              <div className="text-5xl mb-3">💳</div>
              <p className="font-semibold text-gray-900">Credit Card</p>
              <p className="text-xs text-gray-500 mt-1">Visa, Mastercard, JCB</p>
            </div>

            {/* Bank Transfer */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-6 text-center hover:border-primary-500 hover:shadow-lg transition-all duration-200 md:col-span-3">
              <div className="text-5xl mb-3">🏦</div>
              <p className="font-semibold text-gray-900">Virtual Account</p>
              <p className="text-xs text-gray-500 mt-1">BCA, Mandiri, BNI, BRI, Permata</p>
            </div>
          </div>

          <div className="mt-12 bg-primary-50 border-2 border-primary-200 rounded-xl p-8">
            <div className="flex items-start space-x-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-600 flex-shrink-0 mt-1">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path>
                <path d="m9 12 2 2 4-4"></path>
              </svg>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Pembayaran Aman & Terpercaya</h3>
                <p className="text-gray-700">
                  Semua transaksi dilindungi dengan enkripsi SSL dan diproses oleh 
                  <strong className="text-primary-700"> Midtrans Payment Gateway</strong>, 
                  payment processor terpercaya di Indonesia yang telah melayani jutaan transaksi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Siap Tingkatkan Performa Bisnis Anda?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Bergabunglah dengan ribuan bisnis yang telah mempercayai OASIS Analytics
            untuk analytics dan reporting mereka
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="/pricing" 
              className="bg-white text-primary-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold text-lg"
            >
              Lihat Paket Harga
            </a>
            <a 
              href="/contact" 
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-primary-600 transition-all duration-200 font-semibold text-lg"
            >
              Hubungi Sales
            </a>
          </div>

          <div className="mt-8 flex items-center justify-center space-x-2 text-blue-100">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path>
              <path d="m9 12 2 2 4-4"></path>
            </svg>
            <span className="text-sm">7-Day Money-Back Guarantee • No Credit Card Required</span>
          </div>
        </div>
      </section>
    </>
  )
}
