import Link from "next/link"
import { ArrowLeft, FileText } from "lucide-react"

export default function TermsPage() {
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
            <FileText className="text-primary-600" size={24} />
            <span className="text-lg font-semibold text-gray-900">Terms & Conditions</span>
          </div>
        </div>
      </nav>

      <main className="legal-content py-12">
        <h1>Terms & Conditions</h1>
        <p className="text-sm text-gray-500 mb-8">
          <strong>Last Updated:</strong> November 14, 2025
        </p>

        <div className="mb-8 p-6 bg-amber-50 border-l-4 border-amber-600 rounded-lg">
          <p className="text-amber-900">
            <strong>PENTING:</strong> Dengan mengakses dan menggunakan platform OASIS Analytics,
            Anda menyetujui untuk terikat dengan Syarat & Ketentuan ini. Jika Anda tidak setuju
            dengan syarat ini, harap tidak menggunakan layanan kami.
          </p>
        </div>

        <section className="mb-8">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing or using OASIS Analytics ("the Service", "Platform", "We", "Our"), you agree to be bound by these Terms and Conditions ("Terms"). 
            If you disagree with any part of these terms, you may not access the Service.
          </p>
          <p>
            These Terms apply to all visitors, users, and others who access or use the Service.
          </p>
        </section>

        <section className="mb-8">
          <h2>2. Service Description</h2>
          <h3>2.1 What is OASIS Analytics?</h3>
          <p>
            OASIS Analytics is a Business Intelligence Platform that provides data analytics, growth metrics, and performance monitoring tools for digital businesses in Indonesia.
          </p>
          <p>Our Service includes but is not limited to:</p>
          <ul>
            <li><strong>Data Analytics Dashboard:</strong> Real-time analytics and insights</li>
            <li><strong>Content Optimization:</strong> SEO and engagement metrics analysis</li>
            <li><strong>Growth Reporting:</strong> Predictive analytics and trend forecasting</li>
            <li><strong>Omnichannel Monitoring:</strong> Multi-platform performance tracking</li>
            <li><strong>API Access:</strong> Integration with your existing tools (Professional & Enterprise plans)</li>
          </ul>

          <h3>2.2 Service Availability</h3>
          <p>
            We strive to maintain 99.9% uptime for our Service. However, we do not guarantee uninterrupted access and may need to suspend the Service for maintenance, updates, or due to circumstances beyond our control.
          </p>
        </section>

        <section className="mb-8">
          <h2>3. Account Registration</h2>
          <h3>3.1 Account Creation</h3>
          <p>To use our Service, you must:</p>
          <ul>
            <li>Be at least 18 years old or have parental/guardian consent</li>
            <li>Provide accurate, current, and complete information during registration</li>
            <li>Maintain the security of your password and account</li>
            <li>Accept responsibility for all activities that occur under your account</li>
          </ul>

          <h3>3.2 Account Security</h3>
          <p>
            You are responsible for safeguarding your account credentials. Notify us immediately if you suspect unauthorized access. 
            We are not liable for losses resulting from unauthorized use of your account.
          </p>

          <h3>3.3 Account Termination</h3>
          <p>You may terminate your account at any time through your account settings. We reserve the right to terminate or suspend accounts that violate these Terms.</p>
        </section>

        <section className="mb-8">
          <h2>4. Subscription Plans & Pricing</h2>
          <h3>4.1 Available Plans</h3>
          <p>We offer three subscription tiers:</p>
          <ul>
            <li><strong>Starter:</strong> Rp 299.000 per month - Ideal for freelancers and small businesses</li>
            <li><strong>Professional:</strong> Rp 999.000 per month - For growing agencies and companies</li>
            <li><strong>Enterprise:</strong> Rp 2.999.000 per month - Custom solutions for large organizations</li>
          </ul>
          <p>Annual subscriptions receive a 15% discount on all plans.</p>

          <h3>4.2 Free Trial</h3>
          <p>
            All new users receive a 14-day free trial. No credit card required for trial activation. 
            You can cancel anytime during the trial period without being charged.
          </p>

          <h3>4.3 Billing Cycle</h3>
          <ul>
            <li><strong>Monthly:</strong> Billed on the same day each month</li>
            <li><strong>Annual:</strong> Billed once per year with 15% savings</li>
          </ul>

          <h3>4.4 Price Changes</h3>
          <p>
            We reserve the right to modify subscription fees. Price changes will be communicated 30 days in advance and will not affect existing subscriptions until the next renewal period.
          </p>
        </section>

        <section className="mb-8">
          <h2>5. Payment Terms</h2>
          <h3>5.1 Accepted Payment Methods</h3>
          <p>We accept payments through Midtrans Payment Gateway, including:</p>
          <ul>
            <li><strong>E-Wallets:</strong> GoPay, DANA, OVO, ShopeePay</li>
            <li><strong>Virtual Accounts:</strong> BCA, Mandiri, BNI, BRI, Permata</li>
            <li><strong>QRIS:</strong> All QRIS-compatible applications</li>
            <li><strong>Credit/Debit Cards:</strong> Visa, Mastercard, JCB</li>
          </ul>

          <h3>5.2 Automatic Renewal</h3>
          <p>
            Subscriptions automatically renew at the end of each billing cycle unless canceled before the renewal date. 
            You will receive an email reminder 7 days before renewal.
          </p>

          <h3>5.3 Failed Payments</h3>
          <p>
            If a payment fails, we will attempt to charge your payment method up to 3 times over 7 days. 
            If all attempts fail, your account will be suspended until payment is received.
          </p>

          <h3>5.4 Taxes</h3>
          <p>
            All prices are in Indonesian Rupiah (IDR) and do not include applicable taxes (PPN 11%). 
            Taxes will be calculated and added at checkout based on Indonesian tax regulations.
          </p>
        </section>

        <section className="mb-8">
          <h2>6. Refund Policy</h2>
          <p>
            We offer a 7-day money-back guarantee for all new subscriptions. For complete refund terms and conditions, 
            please refer to our{" "}
            <Link href="/legal/refund" className="text-blue-600 hover:underline font-semibold">
              Refund Policy
            </Link>.
          </p>

          <h3>6.1 Key Refund Points</h3>
          <ul>
            <li>Full refund within 7 days of initial purchase</li>
            <li>Prorated refunds available for annual plans (specific conditions apply)</li>
            <li>No refunds for subscription renewals (must cancel before renewal date)</li>
            <li>Processing time: 3-14 business days depending on payment method</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2>7. Data Usage & Privacy</h2>
          <h3>7.1 Your Data</h3>
          <p>
            You retain full ownership of all data you input into the Service. We do not claim ownership of your analytics data, reports, or content.
          </p>

          <h3>7.2 Data Privacy</h3>
          <p>
            We are committed to protecting your privacy. Our data collection, storage, and usage practices are detailed in our{" "}
            <Link href="/legal/privacy" className="text-blue-600 hover:underline font-semibold">
              Privacy Policy
            </Link>.
          </p>

          <h3>7.3 Data Security</h3>
          <ul>
            <li>All data transmitted is encrypted using SSL/TLS protocols</li>
            <li>Database backups performed daily</li>
            <li>Compliance with Indonesian data protection regulations (UU ITE)</li>
            <li>Regular security audits and penetration testing</li>
          </ul>

          <h3>7.4 Data Retention</h3>
          <p>
            Upon account termination, your data will be retained for 90 days to allow for reactivation. 
            After 90 days, all data will be permanently deleted unless required by law to retain.
          </p>
        </section>

        <section className="mb-8">
          <h2>8. User Responsibilities</h2>
          <h3>8.1 Acceptable Use</h3>
          <p>You agree to use the Service only for lawful purposes and in accordance with these Terms. You agree NOT to:</p>
          <ul>
            <li>Violate any applicable local, national, or international law</li>
            <li>Transmit any malicious code, viruses, or harmful data</li>
            <li>Attempt to gain unauthorized access to our systems or other users' accounts</li>
            <li>Use the Service to spam, harass, or abuse others</li>
            <li>Reverse engineer, decompile, or disassemble any part of the Service</li>
            <li>Resell or redistribute the Service without explicit written permission</li>
            <li>Use automated scripts or bots to access the Service</li>
            <li>Exceed your plan's usage limits deliberately</li>
          </ul>

          <h3>8.2 Content Responsibility</h3>
          <p>
            You are solely responsible for the content you analyze or upload to the Service. 
            We do not monitor or verify the accuracy of your data.
          </p>

          <h3>8.3 Compliance</h3>
          <p>
            You must comply with all applicable laws regarding data privacy, intellectual property, and consumer protection when using our Service.
          </p>
        </section>

        <section className="mb-8">
          <h2>9. Service Level Agreement (SLA)</h2>
          <h3>9.1 Uptime Guarantee</h3>
          <p>
            We aim to provide 99.9% uptime for Professional and Enterprise plans. 
            If we fall below this threshold in any given month, you may be eligible for service credits.
          </p>

          <h3>9.2 Planned Maintenance</h3>
          <p>
            Scheduled maintenance will be announced at least 48 hours in advance via email and platform notifications. 
            Maintenance typically occurs during low-traffic hours (00:00-04:00 WIB).
          </p>

          <h3>9.3 Support Response Times</h3>
          <ul>
            <li><strong>Starter Plan:</strong> Email support within 48 hours (business days)</li>
            <li><strong>Professional Plan:</strong> Priority support within 24 hours</li>
            <li><strong>Enterprise Plan:</strong> Dedicated support with 4-hour response time</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2>10. Intellectual Property</h2>
          <h3>10.1 Our IP Rights</h3>
          <p>
            The Service, including its original content, features, and functionality, is owned by OASIS Analytics and is protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.
          </p>

          <h3>10.2 Your License</h3>
          <p>
            We grant you a non-exclusive, non-transferable, revocable license to access and use the Service for your internal business purposes, subject to these Terms.
          </p>

          <h3>10.3 Restrictions</h3>
          <p>
            You may not copy, modify, distribute, sell, or lease any part of our Service or software. 
            You may not attempt to extract source code unless explicitly permitted by open-source licenses.
          </p>
        </section>

        <section className="mb-8">
          <h2>11. Limitation of Liability</h2>
          <h3>11.1 No Warranty</h3>
          <p>
            The Service is provided "AS IS" and "AS AVAILABLE" without any warranties of any kind, either express or implied, including but not limited to merchantability, fitness for a particular purpose, or non-infringement.
          </p>

          <h3>11.2 Liability Cap</h3>
          <p>
            To the maximum extent permitted by law, OASIS Analytics shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses.
          </p>
          <p>
            Our total liability for any claims arising from or related to the Service shall not exceed the amount you paid us in the 12 months preceding the claim.
          </p>

          <h3>11.3 Exclusions</h3>
          <p>We are not liable for:</p>
          <ul>
            <li>Service interruptions due to third-party provider failures</li>
            <li>Data loss due to user error or account security breaches</li>
            <li>Business decisions made based on Service analytics</li>
            <li>Force majeure events (natural disasters, war, pandemics, etc.)</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2>12. Indemnification</h2>
          <p>
            You agree to indemnify, defend, and hold harmless OASIS Analytics, its officers, directors, employees, and agents from any claims, liabilities, damages, losses, and expenses, including reasonable attorney fees, arising out of or in any way connected with:
          </p>
          <ul>
            <li>Your access to or use of the Service</li>
            <li>Your violation of these Terms</li>
            <li>Your violation of any third-party rights, including intellectual property or privacy rights</li>
            <li>Any data you input or analyze using the Service</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2>13. Termination</h2>
          <h3>13.1 By You</h3>
          <p>
            You may cancel your subscription at any time through your account settings. 
            Cancellation takes effect at the end of the current billing period. No refunds for partial months.
          </p>

          <h3>13.2 By Us</h3>
          <p>We reserve the right to suspend or terminate your access to the Service if:</p>
          <ul>
            <li>You violate these Terms</li>
            <li>Payment fails after multiple attempts</li>
            <li>You engage in fraudulent or illegal activity</li>
            <li>Your use negatively impacts our Service or other users</li>
          </ul>

          <h3>13.3 Effect of Termination</h3>
          <p>
            Upon termination, your right to use the Service will immediately cease. 
            You will retain access to export your data for 30 days after termination. 
            After 90 days, all data will be permanently deleted.
          </p>
        </section>

        <section className="mb-8">
          <h2>14. Dispute Resolution</h2>
          <h3>14.1 Governing Law</h3>
          <p>
            These Terms shall be governed by and construed in accordance with the laws of the Republic of Indonesia, without regard to its conflict of law provisions.
          </p>

          <h3>14.2 Jurisdiction</h3>
          <p>
            Any disputes arising from these Terms or the Service shall be subject to the exclusive jurisdiction of the courts in Jakarta, Indonesia.
          </p>

          <h3>14.3 Informal Resolution</h3>
          <p>
            Before filing any formal legal action, you agree to first contact us at{" "}
            <a href="mailto:elfaress2425@gmail.com" className="text-blue-600 hover:underline">
              elfaress2425@gmail.com
            </a>{" "}
            to attempt to resolve the dispute informally. We commit to responding within 5 business days.
          </p>
        </section>

        <section className="mb-8">
          <h2>15. Changes to Terms</h2>
          <h3>15.1 Modification Rights</h3>
          <p>
            We reserve the right to modify these Terms at any time. Material changes will be communicated via:
          </p>
          <ul>
            <li>Email notification to your registered address</li>
            <li>Prominent notice on our website</li>
            <li>In-app notification upon next login</li>
          </ul>

          <h3>15.2 Acceptance of Changes</h3>
          <p>
            Continued use of the Service after changes take effect constitutes acceptance of the new Terms. 
            If you do not agree to the changes, you must stop using the Service and may cancel your subscription for a prorated refund.
          </p>

          <h3>15.3 Change Notice Period</h3>
          <p>
            Material changes will be effective 30 days after posting. Non-material changes (typo corrections, clarifications) take effect immediately.
          </p>
        </section>

        <section className="mb-8">
          <h2>16. Miscellaneous</h2>
          <h3>16.1 Entire Agreement</h3>
          <p>
            These Terms, along with our Privacy Policy and Refund Policy, constitute the entire agreement between you and OASIS Analytics regarding the Service.
          </p>

          <h3>16.2 Severability</h3>
          <p>
            If any provision of these Terms is found to be unenforceable or invalid, that provision will be limited or eliminated to the minimum extent necessary, and the remaining provisions will remain in full force and effect.
          </p>

          <h3>16.3 Waiver</h3>
          <p>
            Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
          </p>

          <h3>16.4 Assignment</h3>
          <p>
            You may not assign or transfer these Terms or your account without our prior written consent. 
            We may assign these Terms without restriction.
          </p>

          <h3>16.5 Force Majeure</h3>
          <p>
            We shall not be liable for any failure to perform our obligations under these Terms due to circumstances beyond our reasonable control, including but not limited to natural disasters, war, terrorism, riots, embargoes, acts of civil or military authorities, fire, floods, accidents, pandemics, network infrastructure failures, or strikes.
          </p>
        </section>

        <section className="mb-8">
          <h2>17. Contact Information</h2>
          <p>For questions, concerns, or complaints about these Terms, please contact us:</p>
          <div className="bg-gray-100 p-6 rounded-lg space-y-2">
            <p>
              <strong>Email:</strong>{" "}
              <a href="mailto:elfaress2425@gmail.com" className="text-blue-600 hover:underline">
                elfaress2425@gmail.com
              </a>
            </p>
            <p>
              <strong>Phone:</strong>{" "}
              <a href="tel:+6285712658316" className="text-blue-600 hover:underline">
                +62 857-1265-8316
              </a>
            </p>
            <p>
              <strong>WhatsApp:</strong>{" "}
              <a href="https://wa.me/6285712658316" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                +62 857-1265-8316
              </a>
            </p>
            <p>
              <strong>Address:</strong> Indonesia
            </p>
            <p>
              <strong>Business Hours:</strong> Monday - Friday, 09:00 - 18:00 WIB
            </p>
            <p>
              <strong>Response Time:</strong> Within 48 hours for general inquiries
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2>18. Acknowledgment</h2>
          <p>
            BY USING THE SERVICE, YOU ACKNOWLEDGE THAT YOU HAVE READ THESE TERMS AND CONDITIONS, UNDERSTAND THEM, AND AGREE TO BE BOUND BY THEM.
          </p>
          <p>
            If you do not agree to these Terms, you must immediately stop using the Service and close your account.
          </p>
        </section>

        <div className="mt-12 pt-8 border-t border-gray-300">
          <p className="text-sm text-gray-600">
            <strong>Document Version:</strong> 1.0.0
            <br />
            <strong>Effective Date:</strong> November 14, 2025
            <br />
            <strong>Next Review:</strong> February 14, 2026
          </p>
        </div>
      </main>
    </div>
  )
}
