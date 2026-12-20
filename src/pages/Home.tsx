import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  FiArrowRight, FiShield, FiZap, FiStar, FiCheck,
  FiChevronDown, FiLock, FiGlobe, FiCpu
} from 'react-icons/fi';
import { useDropzone } from 'react-dropzone';
import Layout from '../layouts/Layout';
import ToolCard from '../components/ToolCard';

const tools = [
  { href: '/merge-pdf', icon: '⊞', title: 'Merge PDF', description: 'Combine multiple PDFs into one seamless document.', color: 'red' },
  { href: '/split-pdf', icon: '⊟', title: 'Split PDF', description: 'Divide a PDF into separate files by page range.', color: 'blue' },
  { href: '/compress-pdf', icon: '⊡', title: 'Compress PDF', description: 'Reduce file size while maintaining quality.', color: 'green' },
  { href: '/jpg-to-pdf', icon: '🖼', title: 'JPG to PDF', description: 'Convert images to a professional PDF document.', color: 'amber' },
  { href: '/pdf-to-jpg', icon: '📄', title: 'PDF to JPG', description: 'Export every PDF page as a high-res image.', color: 'cyan' },
  { href: '/rotate-pdf', icon: '↻', title: 'Rotate PDF', description: 'Fix orientation of any page in your PDF.', color: 'rose' },
  { href: '/watermark-pdf', icon: '💧', title: 'Watermark PDF', description: 'Add custom text or logo watermarks to PDFs.', color: 'teal' },
  { href: '/unlock-pdf', icon: '🔓', title: 'Unlock PDF', description: 'Remove password protection from PDF files.', color: 'orange' },
];

const stats = [
  { value: '50M+', label: 'Files Processed' },
  { value: '4.9★', label: 'Average Rating' },
  { value: '190+', label: 'Countries' },
  { value: '0', label: 'Files Stored' },
];

const features = [
  {
    icon: FiShield,
    title: 'Privacy First',
    desc: 'Your files are processed in memory and auto-deleted immediately. We never store, log, or analyze your documents.',
    color: 'text-green-600 bg-green-50',
  },
  {
    icon: FiZap,
    title: 'Lightning Fast',
    desc: 'Powered by optimized PDF processing engines. Most files processed in under 3 seconds.',
    color: 'text-yellow-600 bg-yellow-50',
  },
  {
    icon: FiCpu,
    title: 'Browser-Native',
    desc: 'Many tools process entirely in your browser — your files never even leave your device.',
    color: 'text-blue-600 bg-blue-50',
  },
  {
    icon: FiLock,
    title: '256-bit SSL',
    desc: 'All connections are encrypted with the same security standard used by banks worldwide.',
    color: 'text-red-600 bg-red-50',
  },
  {
    icon: FiGlobe,
    title: 'Works Anywhere',
    desc: 'No installation needed. Works on any device, any browser, any operating system.',
    color: 'text-teal-600 bg-teal-50',
  },
  {
    icon: FiStar,
    title: 'No Limits on Free',
    desc: 'Free users get access to all core tools with generous file size limits.',
    color: 'text-amber-600 bg-amber-50',
  },
];

const steps = [
  { num: '01', title: 'Upload', desc: 'Drag & drop your PDF or click to select files from your device.' },
  { num: '02', title: 'Process', desc: 'Our engine processes your file instantly with precision and speed.' },
  { num: '03', title: 'Download', desc: 'Download your result. Files are deleted from our servers immediately.' },
];

const testimonials = [
  { name: 'Sarah K.', role: 'Marketing Manager', text: 'CapsulePDF replaced 3 separate tools for us. The compression quality is unmatched.', rating: 5 },
  { name: 'James L.', role: 'Freelance Designer', text: 'The privacy-first approach sold me. I handle confidential documents daily.', rating: 5 },
  { name: 'Priya M.', role: 'Legal Assistant', text: 'Merge, split, watermark — everything I need. Faster than any other tool I tried.', rating: 5 },
];

const faqs = [
  { q: 'Are my files secure?', a: 'Yes. Files are processed in memory or encrypted temporary storage and automatically deleted after download or within 30 minutes. We never read, sell, or analyze your files.' },
  { q: 'Do I need to create an account?', a: 'No account is needed for free tools. Creating an account unlocks higher file limits, batch processing, and priority speeds.' },
  { q: 'What file size is supported?', a: 'Free users can upload files up to 100MB. Pro users get up to 500MB. Business users get unlimited file sizes.' },
  { q: 'Is this really free?', a: 'Yes, all core PDF tools are completely free. Pro and Business plans unlock advanced features, higher limits, and API access.' },
  { q: 'What happens to my files after processing?', a: 'Files are auto-deleted immediately after you download the result. We maintain zero file history or storage.' },
];

function AnimatedSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [heroFiles, setHeroFiles] = useState<File[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const navigate = useNavigate();

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'application/pdf': ['.pdf'] },
    multiple: true,
    onDrop: (files) => {
      setHeroFiles(files);
      if (files.length > 1) navigate('/merge-pdf');
      else navigate('/merge-pdf');
    },
  });

  return (
    <Layout>
      {/* Hero */}
<section className="relative min-h-[75vh] lg:min-h-[80vh] flex items-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-red-50/30">   
     {/* Decorative background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-red-100/40 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-orange-100/30 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gray-100/20 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 bg-red-50 text-red-600 text-xs font-semibold px-3 py-1.5 rounded-full border border-red-100 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                Privacy-first PDF tools — No signup required
              </span>
            </motion.div>

           <motion.h1
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.1 }}
  className="text-5xl sm:text-5xl lg:text-7xl font-black text-gray-900 tracking-tight leading-[1.78] mb-6"
>
  PDF tools that feel{' '}
  <span className="relative">
    <span className="text-red-500">magical</span>

    <motion.span
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 0.5, delay: 0.7 }}
      className="absolute bottom-1 left-0 right-0 h-1 bg-red-200 rounded-full origin-left"
      aria-hidden="true"
    />
  </span>
</motion.h1>

{/* Primary CTA */}
<motion.a
  href="#tools"
  initial={{ opacity: 0, y: 15 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, delay: 0.4 }}
  className="inline-flex items-center justify-center rounded-xl bg-red-500 px-7 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
>
  Get Started
</motion.a>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              Merge, split, compress, convert, and more. Completely free. Files never stored. Works in your browser.
            </motion.p>

            {/* Upload Zone */}
            {/* <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              {...getRootProps()}
              className={`relative cursor-pointer rounded-3xl border-2 border-dashed transition-all duration-300 p-10 group mx-auto max-w-2xl
                ${isDragActive
                  ? 'border-red-400 bg-red-50/80 scale-[1.02] shadow-xl'
                  : 'border-gray-200 bg-white/80 hover:border-red-300 hover:shadow-lg backdrop-blur-sm'
                }`}
            >
              <input {...getInputProps()} />
              <div className="flex flex-col items-center gap-4">
                <motion.div
                  animate={{ y: isDragActive ? -8 : 0 }}
                  transition={{ type: 'spring' }}
                  className="relative"
                >
                  <div className="w-16 h-20 bg-red-500 rounded-2xl flex items-center justify-center shadow-lg shadow-red-200 group-hover:scale-105 transition-transform">
                    <span className="text-white text-2xl font-black">PDF</span>
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-400 rounded-full flex items-center justify-center shadow-sm">
                    <span className="text-white text-xs font-bold">+</span>
                  </div>
                </motion.div>
                <div>
                  <p className="text-gray-800 font-bold text-xl">{isDragActive ? 'Drop it!' : 'Drop your PDF here'}</p>
                  <p className="text-gray-500 text-sm mt-1">or click to browse — up to 100MB free</p>
                </div>
                <div className="flex flex-wrap gap-2 justify-center">
                  {['Merge', 'Split', 'Compress', 'Convert'].map(a => (
                    <span key={a} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-medium">{a}</span>
                  ))}
                </div>
              </div>
            </motion.div> */}

            {/* <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex items-center justify-center gap-6 mt-8 text-sm text-gray-400"
            >
              {['No signup required', 'Files auto-deleted', '100% free tools'].map(t => (
                <span key={t} className="flex items-center gap-1.5">
                  <FiCheck className="w-3.5 h-3.5 text-green-500" />
                  {t}
                </span>
              ))}
            </motion.div> */}
          </div>

          {/* Stats */}
          {/* <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-20 max-w-3xl mx-auto"
          >
            {stats.map(s => (
              <div key={s.label} className="text-center">
                <p className="text-3xl font-black text-gray-900">{s.value}</p>
                <p className="text-sm text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div> */}
        </div>
      </section>

      {/* Popular Tools */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-14">
            <span className="text-red-500 font-semibold text-sm uppercase tracking-widest">All Tools</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2 mb-3">Everything you need for PDFs</h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">Professional-grade tools, completely free. No software to install.</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {tools.map((tool, i) => (
              <motion.div
                key={tool.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <ToolCard {...tool} />
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/tools" className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors">
              View all tools <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-14">
            <span className="text-red-500 font-semibold text-sm uppercase tracking-widest">Why CapsulePDF</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2 mb-3">Built with you in mind</h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">Every decision we make starts with privacy, speed, and simplicity.</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="text-red-500 font-semibold text-sm uppercase tracking-widest">Process</span>
            <h2 className="text-4xl font-black text-gray-900 mt-2 mb-3">How it works</h2>
            <p className="text-gray-500 text-lg">Three steps to a better PDF.</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-red-100 via-red-200 to-red-100" />
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center relative"
              >
                <div className="w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center mx-auto mb-5 border-2 border-red-100">
                  <span className="text-red-500 font-black text-xl">{step.num}</span>
                </div>
                <h3 className="font-bold text-gray-900 text-xl mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-14">
            <span className="text-red-400 font-semibold text-sm uppercase tracking-widest">Reviews</span>
            <h2 className="text-4xl font-black text-white mt-2 mb-3">Loved by professionals</h2>
            <p className="text-gray-400 text-lg">Join millions who trust  with their documents.</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-900 rounded-2xl p-7 border border-gray-800"
              >
                <div className="flex mb-4">
                  {Array(t.rating).fill(0).map((_, j) => (
                    <FiStar key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-5">"{t.text}"</p>
                <div>
                  <p className="font-semibold text-white text-sm">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

     {/* Pricing Teaser */}
<section className="py-24 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <AnimatedSection className="text-center mb-14">
      <span className="text-red-500 font-semibold text-sm uppercase tracking-widest">Pricing</span>
      <h2 className="text-4xl font-black text-gray-900 mt-2 mb-3">Start free, scale when needed</h2>
      <p className="text-gray-500 text-lg">All core tools are free. Upgrade for power features.</p>
    </AnimatedSection>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
      {[
        { name: 'Free', price: '$0', period: 'forever', features: ['All PDF tools', '100MB file limit', '3 tasks/day', 'Browser processing'], cta: 'Get started', highlight: false },
        { name: 'Pro', price: '$9', period: '/month', features: ['Everything in Free', '500MB file limit', 'Unlimited tasks', 'Priority processing', 'No watermarks'], cta: 'Start Pro', highlight: true },
        { name: 'Business', price: '$29', period: '/month', features: ['Everything in Pro', 'Unlimited file size', 'API access', 'Team dashboard', 'Priority support'], cta: 'Start Business', highlight: false },
      ].map((plan, i) => (
        <motion.div
          key={plan.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className={`flex h-full flex-col rounded-2xl p-7 border-2 transition-all ${plan.highlight ? 'border-red-500 bg-red-50 shadow-xl shadow-red-100' : 'border-gray-100 bg-white'}`}
        >
          {plan.highlight && <span className="inline-block bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-4">Most Popular</span>}

          <h3 className="font-bold text-gray-900 text-lg">{plan.name}</h3>

          <div className="flex items-baseline gap-1 mt-2 mb-5">
            <span className="text-3xl font-black text-gray-900">{plan.price}</span>
            <span className="text-gray-500 text-sm">{plan.period}</span>
          </div>

          <ul className="space-y-2.5 mb-6">
            {plan.features.map(f => (
              <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                <FiCheck className="w-4 h-4 text-green-500 flex-shrink-0" />
                {f}
              </li>
            ))}
          </ul>

          <Link
            to={plan.highlight ? '/register' : plan.name === 'Free' ? '/tools' : '/pricing'}
            className={`mt-auto block text-center py-2.5 rounded-xl font-semibold text-sm transition-all ${plan.highlight ? 'bg-red-500 text-white hover:bg-red-600 shadow-sm' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
          >
            {plan.cta}
          </Link>
        </motion.div>
      ))}
    </div>

    <div className="text-center mt-8">
      <Link to="/pricing" className="text-sm text-gray-500 hover:text-gray-800 transition-colors inline-flex items-center gap-1">
        See full comparison <FiArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  </div>
</section>

{/* FAQ */}
<section className="py-24 bg-gray-50">
  <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
    <AnimatedSection className="text-center mb-12">
      <span className="text-red-500 font-semibold text-sm uppercase tracking-widest">FAQ</span>
      <h2 className="text-4xl font-black text-gray-900 mt-2 mb-3">Common questions</h2>
    </AnimatedSection>

    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.07 }}
          className="bg-white rounded-xl border border-gray-100 overflow-hidden"
        >
          <button
            onClick={() => setOpenFaq(openFaq === i ? null : i)}
            className="w-full flex items-center justify-between px-6 py-4 text-left"
          >
            <span className="font-semibold text-gray-900 text-sm">{faq.q}</span>
            <motion.span animate={{ rotate: openFaq === i ? 180 : 0 }}>
              <FiChevronDown className="w-4 h-4 text-gray-400" />
            </motion.span>
          </button>

          <motion.div
            initial={false}
            animate={{ height: openFaq === i ? 'auto' : 0 }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-4 text-sm text-gray-500 leading-relaxed">{faq.a}</p>
          </motion.div>
        </motion.div>
      ))}
    </div>
  </div>
</section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-gray-900 to-gray-950 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-red-500/5 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <AnimatedSection>
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">Start processing PDFs today</h2>
            <p className="text-gray-400 text-lg mb-8">No signup. No limits. No storage. Just results.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/tools" className="px-8 py-3.5 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition-all shadow-lg shadow-red-500/25 hover:shadow-xl hover:scale-[1.02]">
                Try all tools free
              </Link>
              <Link to="/register" className="px-8 py-3.5 bg-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-all backdrop-blur-sm border border-white/10">
                Create free account
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
}
