import { motion } from 'framer-motion';
import Layout from '../layouts/Layout';

const sections = [
  { title: '1. Acceptance of Terms', content: 'By accessing or using PDFPro, you agree to be bound by these Terms and Conditions. If you do not agree to all terms, please do not use our service.' },
  { title: '2. Description of Service', content: 'PDFPro provides web-based PDF processing tools including merging, splitting, compressing, converting, rotating, watermarking, and unlocking PDF files. The service is provided "as is" and may change at any time.' },
  { title: '3. User Responsibilities', content: 'You are solely responsible for the files you upload and process. You must have the legal right to process all files submitted to our service. You must not use PDFPro for illegal purposes or to process content that violates copyright, privacy, or other laws.' },
  { title: '4. File Processing and Privacy', content: 'Files uploaded to PDFPro are processed and immediately deleted. We do not retain copies of uploaded or processed files. You understand that once a download link expires, processed files cannot be recovered.' },
  { title: '5. Intellectual Property', content: 'All files you upload remain your intellectual property. By uploading files, you grant PDFPro a temporary, limited license to process the files solely for the purpose of providing the requested service. We claim no ownership of your documents.' },
  { title: '6. Service Limitations', content: 'We reserve the right to impose file size limits, processing limits, or rate limits. Free accounts may be subject to daily usage limits. We may modify or discontinue features at any time without notice.' },
  { title: '7. Disclaimer of Warranties', content: 'PDFPro is provided "as is" without warranties of any kind. We do not guarantee that the service will be error-free, uninterrupted, or that results will be completely accurate. Use the service at your own risk.' },
  { title: '8. Limitation of Liability', content: 'PDFPro shall not be liable for any indirect, incidental, special, or consequential damages arising from use of the service, including but not limited to data loss, file corruption, or service interruption.' },
  { title: '9. Changes to Terms', content: 'We reserve the right to modify these terms at any time. Continued use of the service constitutes acceptance of any changes. We will notify registered users of material changes by email.' },
  { title: '10. Contact', content: 'Questions about these terms? Contact us at legal@pdfpro.app.' },
];

export default function Terms() {
  return (
    <Layout>
      <div className="pt-24 pb-20 min-h-screen bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
            <span className="text-red-500 font-semibold text-sm uppercase tracking-widest">Legal</span>
            <h1 className="text-4xl font-black text-gray-900 mt-2 mb-2">Terms & Conditions</h1>
            <p className="text-gray-500 text-sm">Last updated: May 2025</p>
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
