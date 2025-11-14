import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'OASIS Analytics - Platform Business Intelligence untuk Indonesia',
  description: 'Platform analytics dan reporting terdepan untuk bisnis digital di Indonesia. Dashboard analytics, smart reporting, dan data security untuk pertumbuhan bisnis Anda.',
  keywords: ['business intelligence', 'analytics platform', 'data analytics', 'Indonesia', 'SaaS', 'business dashboard', 'reporting tools', 'data visualization'],
  authors: [{ name: 'OASIS Analytics Team' }],
  openGraph: {
    title: 'OASIS Analytics - Platform Business Intelligence untuk Indonesia',
    description: 'Platform analytics dan reporting terdepan untuk bisnis digital di Indonesia',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script
          type="text/javascript"
          src="https://app.sandbox.midtrans.com/snap/snap.js"
          data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY}
          async
        />
      </head>
      <body className={inter.className}>
        <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <a href="/" className="flex items-center space-x-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-600">
                    <line x1="12" y1="20" x2="12" y2="10"></line>
                    <line x1="18" y1="20" x2="18" y2="4"></line>
                    <line x1="6" y1="20" x2="6" y2="16"></line>
                  </svg>
                  <span className="text-xl font-bold text-gray-900">
                    OASIS <span className="text-primary-600">Analytics</span>
                  </span>
                </a>
              </div>
              
              <div className="hidden md:flex items-center space-x-8">
                <a href="/about" className="text-gray-700 hover:text-primary-600 transition">Tentang Kami</a>
                <a href="/pricing" className="text-gray-700 hover:text-primary-600 transition">Harga</a>
                <a href="/contact" className="text-gray-700 hover:text-primary-600 transition">Kontak</a>
                <a href="/dashboard" className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition font-semibold">
                  Mulai Sekarang
                </a>
              </div>
            </div>
          </div>
        </nav>

        <main className="min-h-screen">
          {children}
        </main>

        <footer className="bg-gray-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1">
                <div className="flex items-center space-x-2 mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-400">
                    <line x1="12" y1="20" x2="12" y2="10"></line>
                    <line x1="18" y1="20" x2="18" y2="4"></line>
                    <line x1="6" y1="20" x2="6" y2="16"></line>
                  </svg>
                  <span className="text-lg font-bold">OASIS Analytics</span>
                </div>
                <p className="text-gray-400 text-sm">
                  Platform Business Intelligence terdepan untuk bisnis digital Indonesia.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Produk</h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li><a href="/pricing" className="hover:text-white transition">Harga</a></li>
                  <li><a href="/about" className="hover:text-white transition">Tentang Kami</a></li>
                  <li><a href="/dashboard" className="hover:text-white transition">Dashboard</a></li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Legal</h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li><a href="/legal/privacy" className="hover:text-white transition">Kebijakan Privasi</a></li>
                  <li><a href="/legal/terms" className="hover:text-white transition">Syarat & Ketentuan</a></li>
                  <li><a href="/legal/refund" className="hover:text-white transition">Kebijakan Refund</a></li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Kontak</h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li className="flex items-center space-x-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-400">
                      <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                    </svg>
                    <a href="mailto:elfaress2425@gmail.com" className="hover:text-white transition">elfaress2425@gmail.com</a>
                  </li>
                  <li className="flex items-center space-x-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-400">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                    <a href="tel:+6285712658316" className="hover:text-white transition">+62 857-1265-8316</a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
              <p>&copy; 2025 OASIS Analytics. Semua hak dilindungi.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
