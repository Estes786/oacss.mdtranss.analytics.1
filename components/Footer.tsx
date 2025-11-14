import Link from 'next/link'
import { BarChart3, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <BarChart3 className="text-primary-400" size={32} />
              <span className="text-xl font-bold text-white">
                OASIS <span className="text-primary-400">Analytics</span>
              </span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Platform Business Intelligence terdepan untuk bisnis digital di Indonesia. 
              Analisis data, lacak performa, dan optimalkan revenue dengan teknologi AI.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <Mail size={16} className="text-primary-400" />
                <a href="mailto:elfaress2425@gmail.com" className="hover:text-primary-400 transition-colors">
                  elfaress2425@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Phone size={16} className="text-primary-400" />
                <a href="tel:+6285712658316" className="hover:text-primary-400 transition-colors">
                  +62 857-1265-8316
                </a>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <MapPin size={16} className="text-primary-400" />
                <span>Indonesia</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Perusahaan</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-primary-400 transition-colors">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-primary-400 transition-colors">
                  Harga
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary-400 transition-colors">
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/legal/privacy" className="hover:text-primary-400 transition-colors">
                  Kebijakan Privasi
                </Link>
              </li>
              <li>
                <Link href="/legal/terms" className="hover:text-primary-400 transition-colors">
                  Syarat & Ketentuan
                </Link>
              </li>
              <li>
                <Link href="/legal/refund" className="hover:text-primary-400 transition-colors">
                  Kebijakan Refund
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} OASIS Analytics. Seluruh hak cipta dilindungi.</p>
          <p className="mt-2">
            Platform Business Intelligence untuk Indonesia 🇮🇩
          </p>
        </div>
      </div>
    </footer>
  )
}
