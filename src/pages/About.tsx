import { motion } from 'framer-motion';
import { FiShield, FiZap, FiHeart, FiGlobe } from 'react-icons/fi';
import Layout from '../layouts/Layout';

const values = [
  { icon: FiShield, title: 'Privacy by default', desc: 'Every design decision starts with your privacy. We built a platform where data never accumulates.', color: 'bg-green-50 text-green-600' },
  { icon: FiZap, title: 'Speed obsessed', desc: 'We optimize every millisecond. Your time matters — we process files as fast as physically possible.', color: 'bg-yellow-50 text-yellow-600' },
  { icon: FiHeart, title: 'Made for humans', desc: 'No dark patterns. No confusing UIs. Just tools that work the way you expect them to.', color: 'bg-red-50 text-red-600' },
  { icon: FiGlobe, title: 'Accessible to all', desc: 'Core tools are and always will be free. PDF work should not require expensive software.', color: 'bg-blue-50 text-blue-600' },
];

export default function About() {
  return (
    <Layout>
      <div className="pt-24 pb-20 min-h-screen">
        {/* Hero */}
        <section className="bg-gradient-to-br from-gray-50 to-white pb-20 pt-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="text-red-500 font-semibold text-sm uppercase tracking-widest">About us</span>
              <h1 className="text-4xl lg:text-5xl font-black text-gray-900 mt-2 mb-5">
                PDF tools built for privacy-conscious people
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed max-w-2xl mx-auto">
                We built PDFPro because we were frustrated with PDF tools that stored your files, required accounts, showed ads, or sold your data. PDFPro is different — privacy is the foundation, not an afterthought.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-white py-16 border-y border-gray-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {[
                { value: '50M+', label: 'Files processed' },
                { value: '190+', label: 'Countries served' },
                { value: '4.9/5', label: 'Average rating' },
                { value: '0', label: 'Files stored' },
              ].map((s, i) => (
                <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <p className="text-4xl font-black text-gray-900">{s.value}</p>
                  <p className="text-gray-500 text-sm mt-1">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-12">
              <h2 className="text-3xl font-black text-gray-900">Our values</h2>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm"
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${v.color}`}>
                    <v.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{v.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Privacy commitment */}
        <section className="py-20 bg-gray-950">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="w-14 h-14 bg-green-500/20 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <FiShield className="w-7 h-7 text-green-400" />
              </div>
              <h2 className="text-3xl font-black text-white mb-4">Our privacy promise</h2>
              <p className="text-gray-400 leading-relaxed text-lg">
                We will never sell your data, share your files with third parties, train AI models on your documents, or build a profile on you. Files are deleted immediately after processing. That's a promise we've kept since day one.
              </p>
            </motion.div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
