import { BarChart3, TrendingUp, Users, DollarSign } from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Selamat datang di OASIS Analytics</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-900">Rp 10.5M</p>
              </div>
              <div className="bg-primary-100 p-3 rounded-lg">
                <DollarSign className="text-primary-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active Users</p>
                <p className="text-2xl font-bold text-gray-900">1,234</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <Users className="text-green-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Growth Rate</p>
                <p className="text-2xl font-bold text-gray-900">+32%</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <TrendingUp className="text-blue-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Projects</p>
                <p className="text-2xl font-bold text-gray-900">42</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <BarChart3 className="text-purple-600" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Coming Soon */}
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <BarChart3 className="mx-auto mb-4 text-primary-600" size={64} />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Dashboard Analytics Segera Hadir
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Kami sedang membangun dashboard analytics lengkap dengan visualisasi data real-time,
            smart insights, dan custom reports untuk bisnis Anda.
          </p>
          <a href="/pricing" className="inline-block btn-primary">
            Lihat Paket Harga
          </a>
        </div>
      </div>
    </div>
  )
}
