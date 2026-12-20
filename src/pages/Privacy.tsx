import { motion } from 'framer-motion';
import Layout from '../layouts/Layout';

const sections = [
  {
    title: '1. Information We Collect',
    content: `We collect minimal information to provide our service. For anonymous users, we collect no personally identifiable information. For registered users, we collect your email address and name provided during registration. We do not collect or store information about the documents you process.`,
  },
  {
    title: '2. File Processing',
    content: `All uploaded files are processed either entirely in your browser (client-side) or in temporary server memory. Files are never written to permanent storage, never logged, and never accessible to our team. After processing completes and you download your result, all files are immediately and permanently deleted. We maintain no file processing history.`,
  },
  {
    title: '3. How We Use Your Information',
    content: `Your email address is used solely for authentication and account recovery. We do not sell, trade, or share your personal information with third parties. We do not use your information for advertising, profiling, or marketing without your explicit consent.`,
  },
  {
    title: '4. Cookies and Tracking',
    content: `We use essential cookies only for session management and authentication. We do not use advertising cookies, tracking pixels, or cross-site trackers. You can disable cookies in your browser settings, though this may affect authenticated features.`,
  },
  {
    title: '5. Data Security',
    content: `All connections to PDFPro are encrypted using TLS 1.2 or higher. We follow industry-standard security practices for data at rest and in transit. While we strive for maximum security, no internet transmission is 100% secure.`,
  },
  {
    title: '6. Your Rights',
    content: `You have the right to access, correct, or delete your account data at any time. To delete your account and all associated data, contact us at privacy@pdfpro.app. We will process deletion requests within 30 days.`,
  },
  {
    title: '7. Changes to This Policy',
    content: `We may update this privacy policy periodically. Material changes will be communicated via email to registered users. Continued use of the service after changes constitutes acceptance of the updated policy.`,
  },
  {
    title: '8. Contact',
    content: `For privacy-related questions or requests, contact us at privacy@pdfpro.app. We are committed to addressing your concerns promptly.`,
  },
];

export default function Privacy() {
  return (
    <Layout>
      <div className="pt-24 pb-20 min-h-screen bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
            <span className="text-red-500 font-semibold text-sm uppercase tracking-widest">Legal</span>
            <h1 className="text-4xl font-black text-gray-900 mt-2 mb-2">Privacy Policy</h1>
            <p className="text-gray-500 text-sm">Last updated: May 2025</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-green-50 border border-green-100 rounded-2xl p-5 mb-8">
            <p className="font-semibold text-green-900 text-sm mb-1">TL;DR — The short version</p>
            <p className="text-green-700 text-sm leading-relaxed">
              We don't store your files. We don't sell your data. We don't track you. We collect only what's needed to run the service. Your privacy is our top priority.
            </p>
          </motion.div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-8">
            {sections.map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <h2 className="text-lg font-bold text-gray-900 mb-3">{s.title}</h2>
                <p className="text-gray-600 text-sm leading-relaxed">{s.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
