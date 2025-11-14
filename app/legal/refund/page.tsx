import Link from 'next/link'
import { DollarSign, ArrowLeft } from 'lucide-react'

export default function RefundPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="font-medium">Kembali ke Home</span>
          </Link>
          <div className="flex items-center space-x-2">
            <DollarSign className="text-primary-600" size={24} />
            <span className="text-lg font-semibold text-gray-900">Kebijakan Refund</span>
          </div>
        </div>
      </nav>

      <main className="legal-content">
        <h1>Kebijakan Refund</h1>
        <p className="text-sm text-gray-500 mb-8">
          <strong>Terakhir diperbarui:</strong> 14 November 2025
        </p>

        <div className="mb-8 p-6 bg-green-50 border-l-4 border-green-600 rounded-lg">
          <div className="flex items-start space-x-3">
            <DollarSign className="text-green-600 mt-1" size={24} />
            <div>
              <h3 className="font-semibold text-green-900 mb-2">7-Day Money-Back Guarantee</h3>
              <p className="text-green-800">
                Kami menjamin kualitas layanan kami. Jika Anda tidak puas dalam 7 hari pertama subscription,
                kami akan memberikan refund 100% tanpa pertanyaan.
              </p>
            </div>
          </div>
        </div>

        <section className="mb-8">
          <h2>1. Eligibility untuk Refund</h2>

          <h3>1.1 Permintaan Refund yang Eligible</h3>
          <p>Anda dapat meminta refund jika:</p>
          <ul>
            <li><strong>Dalam 7 Hari:</strong> Permintaan refund dalam 7 hari sejak pembelian subscription awal</li>
            <li><strong>Service Unavailable:</strong> Layanan kami tidak tersedia lebih dari 24 jam berturut-turut</li>
            <li><strong>Technical Issues:</strong> Masalah teknis yang persistent dan kami tidak dapat resolve dalam waktu wajar</li>
            <li><strong>Billing Errors:</strong> Anda dicharge tidak benar atau charged multiple times</li>
            <li><strong>Unauthorized Charges:</strong> Akun Anda dicharge tanpa authorization</li>
            <li><strong>Service Not as Described:</strong> Layanan berbeda signifikan dari yang diiklankan</li>
          </ul>

          <h3>1.2 Permintaan yang TIDAK Eligible</h3>
          <p>Refund TIDAK akan diberikan untuk:</p>
          <ul>
            <li>Permintaan lebih dari 7 hari setelah pembelian (kecuali exceptions di atas)</li>
            <li>Change of mind setelah 7-day guarantee period</li>
            <li>Pelanggaran Terms of Service</li>
            <li>Subscription renewal charges (Anda harus cancel sebelum renewal date)</li>
            <li>Unused API quota atau storage (non-transferable)</li>
            <li>User error atau kesalahpahaman fitur</li>
            <li>Third-party service failures di luar kontrol kami</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2>2. Tipe Refund</h2>

          <h3>2.1 Full Refund</h3>
          <p>100% dari payment amount akan di-refund jika:</p>
          <ul>
            <li>Permintaan dibuat dalam 7 hari sejak initial purchase</li>
            <li>Service unavailable untuk extended period {'>'} 24 jam</li>
            <li>Billing error atau unauthorized charge confirmed</li>
            <li>Service critically fails untuk meet advertised functionality</li>
          </ul>

          <h3>2.2 Prorated Refund</h3>
          <p>Untuk annual subscriptions, prorated refunds mungkin available:</p>
          <ul>
            <li><strong>Calculation:</strong> (Remaining months / 12) × Annual subscription amount</li>
            <li><strong>Minimum:</strong> At least 3 months harus tersisa di subscription</li>
            <li><strong>Exclusions:</strong> Promotional discounts adalah non-refundable</li>
          </ul>
          <p>
            <strong>Contoh:</strong> Jika Anda bayar Rp 30.589.800 untuk annual Enterprise plan dan cancel setelah 6 bulan,
            Anda akan receive: (6/12) × Rp 30.589.800 = Rp 15.294.900
          </p>
        </section>

        <section className="mb-8">
          <h2>3. Cara Request Refund</h2>

          <h3>Step 1: Hubungi Kami</h3>
          <p>
            Email kami di{' '}
            <a href="mailto:elfaress2425@gmail.com" className="text-blue-600 hover:underline">
              elfaress2425@gmail.com
            </a>{' '}
            dengan:
          </p>
          <ul>
            <li><strong>Subject:</strong> "Refund Request - [Your Order ID]"</li>
            <li><strong>Nama lengkap</strong> sesuai registered di akun</li>
            <li><strong>Email address</strong> yang terkait dengan akun</li>
            <li><strong>Order ID</strong> (ditemukan di transaction confirmation email)</li>
            <li><strong>Reason untuk refund</strong> dengan detail spesifik</li>
            <li><strong>Payment proof</strong> (receipt atau transaction screenshot)</li>
          </ul>

          <h3>Step 2: Verification</h3>
          <p>Tim kami akan:</p>
          <ul>
            <li>Verify akun dan transaction details Anda (1-2 business days)</li>
            <li>Review usage history dan support tickets</li>
            <li>Assess refund eligibility berdasarkan policy ini</li>
            <li>Mungkin request informasi tambahan jika needed</li>
          </ul>

          <h3>Step 3: Decision</h3>
          <p>Anda akan receive response dalam 48 jam dengan either:</p>
          <ul>
            <li><strong>Approval:</strong> Refund amount dan processing timeline</li>
            <li><strong>Denial:</strong> Reason untuk denial dan alternative solutions</li>
            <li><strong>Partial Approval:</strong> Modified refund amount dengan explanation</li>
          </ul>

          <h3>Step 4: Processing</h3>
          <p>Jika approved, refund akan diproses dalam:</p>
          <ul>
            <li><strong>Bank Transfer / VA:</strong> 5-10 business days ke original account</li>
            <li><strong>E-Wallet (GoPay, DANA, OVO):</strong> 3-7 business days</li>
            <li><strong>Credit Card:</strong> 10-14 business days (depends on bank)</li>
            <li><strong>QRIS:</strong> 5-10 business days ke linked account</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2>4. Payment Method-Specific Policies</h2>

          <h3>4.1 Midtrans Payment Gateway</h3>
          <p>Semua refunds diproses melalui Midtrans, payment gateway partner kami:</p>
          <ul>
            <li>Refunds return ke original payment method yang digunakan</li>
            <li>Midtrans processing fees mungkin apply (non-refundable)</li>
            <li>Timeline depends on payment method dan bank</li>
            <li>Status updates available via Midtrans notification</li>
          </ul>

          <h3>4.2 Currency and Conversion</h3>
          <p>Semua transactions dan refunds dalam Indonesian Rupiah (IDR). Untuk international payments:</p>
          <ul>
            <li>Exchange rates fluctuate; refund mungkin differ slightly dari original charge</li>
            <li>Currency conversion fees adalah non-refundable</li>
            <li>International transaction fees by bank Anda adalah non-refundable</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2>5. Kontak untuk Refund</h2>
          <p>Jika Anda memiliki pertanyaan tentang kebijakan refund ini, silakan hubungi kami:</p>
          <div className="bg-gray-100 rounded-lg p-6 mt-4">
            <p className="mb-2"><strong>OASIS Analytics</strong></p>
            <p className="mb-2">
              <strong>Email:</strong>{' '}
              <a href="mailto:elfaress2425@gmail.com" className="text-blue-600 hover:underline">
                elfaress2425@gmail.com
              </a>
            </p>
            <p className="mb-2">
              <strong>Phone/WhatsApp:</strong>{' '}
              <a href="tel:+6285712658316" className="text-blue-600 hover:underline">
                +62 857-1265-8316
              </a>
            </p>
            <p className="mb-2">
              <strong>Alamat:</strong> Indonesia
            </p>
            <p className="mb-2">
              <strong>Business Hours:</strong> Senin - Jumat, 09:00 - 18:00 WIB
            </p>
            <p className="mb-2">
              <strong>Response Time:</strong> Maksimal 48 jam
            </p>
          </div>
        </section>

        <div className="mt-12 p-6 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-blue-900">
            <strong>Compliance:</strong> Kebijakan refund ini disusun sesuai dengan UU Perlindungan Konsumen Indonesia
            dan best practices internasional untuk e-commerce dan SaaS businesses.
          </p>
        </div>
      </main>
    </div>
  )
}
