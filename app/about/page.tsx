import { BarChart3, TrendingUp, Users, Shield } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-blue-100 py-20">
        <div className="section-container text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Tentang OASIS Analytics
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Platform Business Intelligence terdepan untuk bisnis digital di Indonesia.
            Kami membantu perusahaan mengubah data menjadi keputusan bisnis yang menguntungkan.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="card">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Misi Kami</h2>
            <p className="text-gray-700 leading-relaxed">
              Memberdayakan bisnis digital di Indonesia dengan platform analytics yang mudah digunakan,
              terjangkau, dan powerful. Kami percaya bahwa setiap bisnis, dari startup hingga enterprise,
              berhak memiliki akses ke data intelligence yang berkualitas untuk membuat keputusan yang lebih baik.
            </p>
          </div>
          <div className="card">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Visi Kami</h2>
            <p className="text-gray-700 leading-relaxed">
              Menjadi platform Business Intelligence #1 di Indonesia yang dipercaya oleh ribuan bisnis untuk
              menganalisis data, mengoptimalkan performa, dan meningkatkan revenue. Kami berkomitmen untuk
              terus berinovasi dan memberikan value terbaik kepada customer kami.
            </p>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="bg-white py-16">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Apa yang Kami Lakukan</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              OASIS Analytics menyediakan solusi lengkap untuk kebutuhan data analytics dan business intelligence Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="text-center">
              <div className="bg-primary-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="text-primary-600" size={36} />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Analytics Dashboard</h3>
              <p className="text-gray-600 leading-relaxed">
                Dashboard interaktif dengan visualisasi data real-time. Monitor semua metrik bisnis penting
                Anda dalam satu tempat dengan UI yang intuitif dan mudah dipahami.
              </p>
            </div>

            {/* Service 2 */}
            <div className="text-center">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="text-green-600" size={36} />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Smart Reporting</h3>
              <p className="text-gray-600 leading-relaxed">
                Buat laporan custom dengan AI-powered insights. Sistem kami menganalisis data Anda dan
                memberikan rekomendasi actionable untuk meningkatkan performa bisnis.
              </p>
            </div>

            {/* Service 3 */}
            <div className="text-center">
              <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-purple-600" size={36} />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Data Security</h3>
              <p className="text-gray-600 leading-relaxed">
                Data bisnis Anda dilindungi dengan enkripsi enterprise-grade. Kami compliance dengan regulasi
                privasi Indonesia dan mengikuti best practices internasional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-container">
        <div className="card">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Platform Terpercaya</h2>
            <p className="text-xl text-gray-600">Dipercaya oleh bisnis digital di seluruh Indonesia</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-primary-600 mb-2">Rp 10M+</div>
              <p className="text-gray-600 text-lg">Total Transaksi Diproses</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary-600 mb-2">1000+</div>
              <p className="text-gray-600 text-lg">Pengguna Aktif</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary-600 mb-2">95%</div>
              <p className="text-gray-600 text-lg">Tingkat Kepuasan Customer</p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="bg-gray-100 py-16">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Teknologi yang Kami Gunakan</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Dibangun dengan teknologi modern dan reliable untuk performa terbaik
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-8 shadow-md">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Frontend</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Next.js 15 (React 19) - Framework modern</li>
                <li>• TypeScript - Type-safe development</li>
                <li>• Tailwind CSS - Styling yang efficient</li>
                <li>• Vercel Deployment - Fast global CDN</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Backend</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Supabase - Database & Auth</li>
                <li>• PostgreSQL - Reliable database</li>
                <li>• Edge Functions - Low latency APIs</li>
                <li>• Midtrans Gateway - Secure payment</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Mengapa Memilih OASIS Analytics?</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="flex items-start space-x-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <Users className="text-green-600" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Mudah Digunakan</h3>
              <p className="text-gray-600">
                Interface yang intuitif, tidak perlu background teknis yang advanced. Tim Anda bisa langsung productive.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <TrendingUp className="text-blue-600" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">ROI yang Jelas</h3>
              <p className="text-gray-600">
                Lihat hasil nyata dalam waktu singkat. Customer kami average meningkatkan revenue 30% dalam 6 bulan.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <Shield className="text-purple-600" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Keamanan Terjamin</h3>
              <p className="text-gray-600">
                Data Anda dienkripsi dan disimpan di server yang compliance dengan regulasi Indonesia.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="bg-orange-100 p-3 rounded-lg">
              <BarChart3 className="text-orange-600" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Support 24/7</h3>
              <p className="text-gray-600">
                Tim support kami siap membantu Anda kapanpun. Response time average {'<'} 2 jam untuk customer Professional & Enterprise.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-600 py-16">
        <div className="section-container text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Siap Bergabung dengan OASIS Analytics?</h2>
          <p className="text-xl mb-8 text-primary-100">
            Mulai gratis hari ini dan rasakan perbedaannya
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/pricing"
              className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg"
            >
              Lihat Paket Harga
            </a>
            <a
              href="/contact"
              className="bg-primary-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-800 transition-all duration-200 border-2 border-white"
            >
              Hubungi Kami
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
