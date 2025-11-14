import Link from 'next/link'
import { Shield, ArrowLeft } from 'lucide-react'

export default function PrivacyPage() {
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
            <Shield className="text-primary-600" size={24} />
            <span className="text-lg font-semibold text-gray-900">Kebijakan Privasi</span>
          </div>
        </div>
      </nav>

      <main className="legal-content">
        <h1>Kebijakan Privasi</h1>
        <p className="text-sm text-gray-500 mb-8">
          <strong>Terakhir diperbarui:</strong> 14 November 2025
        </p>

        <div className="mb-8 p-6 bg-primary-50 border-l-4 border-primary-600 rounded-lg">
          <p className="text-primary-900">
            <strong>OASIS Analytics</strong> menghargai privasi Anda. Kebijakan privasi ini menjelaskan 
            bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi pribadi Anda saat 
            menggunakan platform kami. Kami berkomitmen untuk melindungi data Anda sesuai dengan 
            hukum perlindungan data Indonesia dan standar internasional.
          </p>
        </div>

        <section className="mb-8">
          <h2>1. Informasi yang Kami Kumpulkan</h2>

          <h3>1.1 Informasi yang Anda Berikan Langsung</h3>
          <p>Ketika Anda menggunakan layanan kami, kami mengumpulkan informasi yang Anda berikan secara langsung:</p>
          <ul>
            <li><strong>Data Akun:</strong> Nama lengkap, alamat email, nomor telepon, password (dienkripsi)</li>
            <li><strong>Data Pembayaran:</strong> Informasi pembayaran diproses melalui Midtrans (payment gateway). Kami tidak menyimpan detail kartu kredit lengkap di server kami</li>
            <li><strong>Data Bisnis:</strong> Nama perusahaan, alamat bisnis, NPWP (untuk invoice)</li>
            <li><strong>Data Kontak:</strong> Informasi yang Anda berikan saat menghubungi customer support kami</li>
            <li><strong>Data Proyek:</strong> Data analytics, reports, dan insights yang Anda buat di platform</li>
          </ul>

          <h3>1.2 Informasi yang Dikumpulkan Secara Otomatis</h3>
          <p>Ketika Anda menggunakan platform kami, kami secara otomatis mengumpulkan:</p>
          <ul>
            <li><strong>Log Aktivitas:</strong> IP address, browser type, device type, operating system</li>
            <li><strong>Cookies & Tracking:</strong> Untuk mengingat preferensi Anda dan meningkatkan pengalaman pengguna</li>
            <li><strong>Usage Data:</strong> Halaman yang dikunjungi, fitur yang digunakan, waktu akses</li>
            <li><strong>Performance Data:</strong> Kecepatan loading, error messages, API response time</li>
          </ul>

          <h3>1.3 Informasi dari Pihak Ketiga</h3>
          <p>Kami dapat menerima informasi dari:</p>
          <ul>
            <li><strong>Midtrans:</strong> Status pembayaran, transaction ID, payment method used</li>
            <li><strong>Third-party Integrations:</strong> Jika Anda menghubungkan akun pihak ketiga (Google Analytics, Facebook Ads, dll)</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2>2. Bagaimana Kami Menggunakan Informasi Anda</h2>
          <p>Kami menggunakan informasi yang dikumpulkan untuk:</p>

          <h3>2.1 Penyediaan Layanan</h3>
          <ul>
            <li>Membuat dan mengelola akun Anda</li>
            <li>Memproses transaksi dan pembayaran</li>
            <li>Menyediakan akses ke fitur analytics dan reporting</li>
            <li>Mengirim konfirmasi order dan invoice</li>
            <li>Memberikan customer support</li>
          </ul>

          <h3>2.2 Komunikasi</h3>
          <ul>
            <li>Mengirim email transaksional (konfirmasi pembayaran, reset password, dll)</li>
            <li>Mengirim update produk dan fitur baru (dapat di-unsubscribe kapan saja)</li>
            <li>Memberikan notifikasi penting terkait akun Anda</li>
            <li>Merespons pertanyaan dan permintaan support</li>
          </ul>

          <h3>2.3 Peningkatan Layanan</h3>
          <ul>
            <li>Menganalisis penggunaan platform untuk improve user experience</li>
            <li>Mengembangkan fitur baru berdasarkan feedback pengguna</li>
            <li>Melakukan troubleshooting dan fix bugs</li>
            <li>Mengoptimalkan performa platform</li>
          </ul>

          <h3>2.4 Keamanan & Fraud Prevention</h3>
          <ul>
            <li>Mendeteksi dan mencegah aktivitas mencurigakan</li>
            <li>Melindungi dari unauthorized access</li>
            <li>Memonitor compliance dengan Terms of Service</li>
            <li>Memenuhi kewajiban hukum dan regulasi</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2>3. Dengan Siapa Kami Membagikan Informasi Anda</h2>
          <p>Kami tidak menjual data pribadi Anda kepada pihak ketiga. Namun, kami dapat membagikan informasi dengan:</p>

          <h3>3.1 Service Providers</h3>
          <ul>
            <li><strong>Midtrans:</strong> Payment gateway untuk memproses pembayaran Anda secara aman</li>
            <li><strong>Supabase:</strong> Database hosting untuk menyimpan data Anda dengan enkripsi</li>
            <li><strong>Vercel:</strong> Hosting platform untuk website dan aplikasi</li>
            <li><strong>Email Service:</strong> Untuk mengirim email transaksional dan marketing (jika Anda opt-in)</li>
          </ul>

          <h3>3.2 Compliance dengan Hukum</h3>
          <p>Kami dapat mengungkapkan informasi Anda jika diwajibkan oleh hukum atau untuk:</p>
          <ul>
            <li>Mematuhi perintah pengadilan, proses hukum, atau permintaan pemerintah</li>
            <li>Melindungi hak, properti, atau keamanan OASIS Analytics, pengguna, atau publik</li>
            <li>Mendeteksi, mencegah, atau menangani fraud, keamanan, atau masalah teknis</li>
          </ul>

          <h3>3.3 Business Transfers</h3>
          <p>
            Jika OASIS Analytics terlibat dalam merger, akuisisi, atau penjualan aset, data pribadi Anda 
            dapat ditransfer sebagai bagian dari transaksi bisnis. Kami akan memberi tahu Anda 
            sebelum data Anda ditransfer dan menjadi subjek kebijakan privasi yang berbeda.
          </p>
        </section>

        <section className="mb-8">
          <h2>4. Keamanan Data</h2>
          <p>Kami menerapkan langkah-langkah keamanan teknis dan organisasi untuk melindungi data Anda:</p>

          <h3>4.1 Enkripsi</h3>
          <ul>
            <li><strong>Data in Transit:</strong> Semua komunikasi menggunakan SSL/TLS encryption (HTTPS)</li>
            <li><strong>Data at Rest:</strong> Data di database dienkripsi menggunakan AES-256 encryption</li>
            <li><strong>Password:</strong> Disimpan menggunakan bcrypt hashing dengan salt</li>
          </ul>

          <h3>4.2 Access Control</h3>
          <ul>
            <li>Row Level Security (RLS) di database untuk isolasi data antar pengguna</li>
            <li>Two-factor authentication (2FA) tersedia untuk akun Anda</li>
            <li>Akses admin terbatas dan dilog untuk audit trail</li>
          </ul>

          <h3>4.3 Infrastructure Security</h3>
          <ul>
            <li>Server hosting di data center yang compliance dengan ISO 27001</li>
            <li>Regular security audits dan penetration testing</li>
            <li>Automated backup harian dengan enkripsi</li>
            <li>DDoS protection dan firewall</li>
          </ul>

          <h3>4.4 Incident Response</h3>
          <p>
            Meskipun kami mengambil langkah-langkah untuk melindungi data Anda, tidak ada sistem yang 100% aman. 
            Jika terjadi data breach yang mempengaruhi data pribadi Anda, kami akan memberi tahu Anda 
            dalam waktu 72 jam sesuai dengan regulasi.
          </p>
        </section>

        <section className="mb-8">
          <h2>5. Hak Anda atas Data Pribadi</h2>
          <p>Sesuai dengan hukum perlindungan data Indonesia, Anda memiliki hak:</p>

          <h3>5.1 Akses & Portabilitas</h3>
          <ul>
            <li><strong>Akses:</strong> Meminta copy data pribadi yang kami miliki tentang Anda</li>
            <li><strong>Export:</strong> Download data Anda dalam format CSV atau JSON</li>
            <li><strong>Portabilitas:</strong> Transfer data Anda ke service provider lain</li>
          </ul>

          <h3>5.2 Koreksi & Update</h3>
          <ul>
            <li>Update informasi akun Anda kapan saja melalui dashboard</li>
            <li>Koreksi data yang tidak akurat atau tidak lengkap</li>
            <li>Hubungi kami jika ada kesulitan mengupdate informasi</li>
          </ul>

          <h3>5.3 Penghapusan (Right to be Forgotten)</h3>
          <ul>
            <li>Request penghapusan data pribadi Anda</li>
            <li>Kami akan menghapus data dalam 30 hari (kecuali ada kewajiban hukum untuk menyimpan)</li>
            <li>Beberapa data mungkin tetap di backup selama 90 hari</li>
          </ul>

          <h3>5.4 Opt-out Marketing</h3>
          <ul>
            <li>Unsubscribe dari email marketing kapan saja (klik unsubscribe di footer email)</li>
            <li>Anda tetap akan menerima email transaksional penting (invoice, reset password, dll)</li>
          </ul>

          <h3>5.5 Objection & Restriction</h3>
          <ul>
            <li>Object terhadap pemrosesan data Anda untuk tujuan tertentu</li>
            <li>Request pembatasan pemrosesan dalam kondisi tertentu</li>
          </ul>

          <p className="mt-4">
            <strong>Cara Menggunakan Hak Anda:</strong> Kirim email ke{' '}
            <a href="mailto:elfaress2425@gmail.com" className="text-blue-600 hover:underline">
              elfaress2425@gmail.com
            </a>{' '}
            dengan subjek "Data Privacy Request" dan kami akan merespons dalam 14 hari kerja.
          </p>
        </section>

        <section className="mb-8">
          <h2>6. Penyimpanan Data</h2>
          
          <h3>6.1 Periode Penyimpanan</h3>
          <p>Kami menyimpan data pribadi Anda selama:</p>
          <ul>
            <li><strong>Akun Aktif:</strong> Selama akun Anda aktif dan Anda menggunakan layanan kami</li>
            <li><strong>Setelah Cancel:</strong> 12 bulan setelah cancel untuk memudahkan reactivation</li>
            <li><strong>Legal Requirements:</strong> Sesuai kewajiban hukum (misal: data invoice untuk tax compliance)</li>
            <li><strong>Backup:</strong> Data di backup disimpan hingga 90 hari setelah deletion</li>
          </ul>

          <h3>6.2 Lokasi Penyimpanan</h3>
          <ul>
            <li><strong>Primary:</strong> Singapore data center (Supabase Asia-Pacific region)</li>
            <li><strong>Backup:</strong> Multi-region backup untuk disaster recovery</li>
            <li><strong>Transfer Data:</strong> Jika data ditransfer ke negara lain, kami memastikan proteksi yang setara</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2>7. Cookies & Tracking Technologies</h2>

          <h3>7.1 Jenis Cookies yang Kami Gunakan</h3>
          <ul>
            <li><strong>Essential Cookies:</strong> Diperlukan untuk fungsi dasar platform (login, session management)</li>
            <li><strong>Performance Cookies:</strong> Menganalisis bagaimana pengguna menggunakan platform</li>
            <li><strong>Functional Cookies:</strong> Mengingat preferensi Anda (language, theme)</li>
            <li><strong>Marketing Cookies:</strong> Menampilkan ads yang relevan (hanya jika Anda opt-in)</li>
          </ul>

          <h3>7.2 Third-party Cookies</h3>
          <ul>
            <li><strong>Google Analytics:</strong> Anonymous usage analytics</li>
            <li><strong>Midtrans:</strong> Payment processing tracking</li>
          </ul>

          <h3>7.3 Kontrol Cookies</h3>
          <p>
            Anda dapat mengontrol cookies melalui browser settings Anda. Note: Disable essential cookies 
            dapat mempengaruhi fungsi platform.
          </p>
        </section>

        <section className="mb-8">
          <h2>8. Privasi Anak-anak</h2>
          <p>
            OASIS Analytics tidak ditujukan untuk anak-anak di bawah 18 tahun. Kami tidak sengaja 
            mengumpulkan informasi pribadi dari anak-anak. Jika Anda adalah orang tua atau wali dan 
            mengetahui bahwa anak Anda memberikan kami informasi pribadi, silakan hubungi kami 
            dan kami akan menghapus informasi tersebut.
          </p>
        </section>

        <section className="mb-8">
          <h2>9. Perubahan Kebijakan Privasi</h2>
          <p>
            Kami dapat mengupdate kebijakan privasi ini dari waktu ke waktu. Perubahan material 
            akan kami notifikasi melalui:
          </p>
          <ul>
            <li>Email ke alamat terdaftar Anda</li>
            <li>Notifikasi prominent di platform</li>
            <li>Update "Last Updated" date di bagian atas halaman ini</li>
          </ul>
          <p>
            Penggunaan layanan yang berkelanjutan setelah perubahan berarti Anda menerima 
            kebijakan privasi yang diperbarui.
          </p>
        </section>

        <section className="mb-8">
          <h2>10. Kontak Kami</h2>
          <p>Jika Anda memiliki pertanyaan tentang kebijakan privasi ini, silakan hubungi kami:</p>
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
            <strong>Compliance:</strong> Kebijakan privasi ini disusun sesuai dengan UU ITE Indonesia, 
            Peraturan Menteri Komunikasi dan Informatika tentang Perlindungan Data Pribadi, 
            dan best practices internasional termasuk GDPR.
          </p>
        </div>
      </main>
    </div>
  )
}
