import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheck, FiX, FiZap } from 'react-icons/fi';
import Layout from '../layouts/Layout';

const plans = [
  {
    name: 'Free',
    price: { monthly: 0, annual: 0 },
    desc: 'Everything you need for basic PDF tasks.',
    cta: 'Get started free',
    ctaHref: '/register',
    highlight: false,
    features: [
      { label: 'All 8 PDF tools', included: true },
      { label: '100MB file limit', included: true },
      { label: '3 tasks per day', included: true },
      { label: 'Browser-side processing', included: true },
      { label: 'No account required', included: true },
      { label: 'Priority processing', included: false },
      { label: 'Batch processing', included: false },
      { label: 'API access', included: false },
      { label: 'Team accounts', included: false },
    ],
  },
  {
    name: 'Pro',
    price: { monthly: 9, annual: 7 },
    desc: 'For professionals who need more power.',
    cta: 'Start Pro free',
    ctaHref: '/register',
    highlight: true,
    badge: 'Most Popular',
    features: [
      { label: 'All 8 PDF tools', included: true },
      { label: '500MB file limit', included: true },
      { label: 'Unlimited tasks', included: true },
      { label: 'Browser-side processing', included: true },
      { label: 'Priority processing', included: true },
      { label: 'Batch processing', included: true },
      { label: 'No watermarks', included: true },
      { label: 'API access', included: false },
      { label: 'Team accounts', included: false },
    ],
  },
  {
    name: 'Business',
    price: { monthly: 29, annual: 23 },
    desc: 'For teams and organizations at scale.',
    cta: 'Start Business',
    ctaHref: '/register',
    highlight: false,
    features: [
      { label: 'All 8 PDF tools', included: true },
      { label: 'Unlimited file size', included: true },
      { label: 'Unlimited tasks', included: true },
      { label: 'Browser-side processing', included: true },
      { label: 'Priority processing', included: true },
      { label: 'Batch processing', included: true },
      { label: 'No watermarks', included: true },
      { label: 'API access', included: true },
      { label: 'Team accounts (5 seats)', included: true },
    ],
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <Layout>
      <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
            <span className="text-red-500 font-semibold text-sm uppercase tracking-widest">Pricing</span>
            <h1 className="text-4xl lg:text-5xl font-black text-gray-900 mt-2 mb-3">Simple, transparent pricing</h1>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">Start free. Upgrade only when you need more.</p>

            <div className="flex items-center justify-center gap-3 mt-7">
              <span className={`text-sm font-medium ${!annual ? 'text-gray-900' : 'text-gray-400'}`}>Monthly</span>
              <button
                onClick={() => setAnnual(!annual)}
                className={`relative w-12 h-6 rounded-full transition-colors ${annual ? 'bg-red-500' : 'bg-gray-200'}`}
              >
                <motion.div animate={{ x: annual ? 24 : 2 }} className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
              </button>
              <span className={`text-sm font-medium ${annual ? 'text-gray-900' : 'text-gray-400'}`}>
                Annual <span className="text-green-600 font-bold ml-1">Save 20%</span>
              </span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-2xl p-7 border-2 ${plan.highlight ? 'border-red-500 bg-white shadow-xl shadow-red-100 relative' : 'border-gray-100 bg-white'}`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                      <FiZap className="w-3 h-3" /> {plan.badge}
                    </span>
                  </div>
                )}
                <h3 className="font-bold text-gray-900 text-xl">{plan.name}</h3>
                <p className="text-gray-500 text-sm mt-1 mb-5">{plan.desc}</p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-black text-gray-900">${annual ? plan.price.annual : plan.price.monthly}</span>
                  <span className="text-gray-500 text-sm">/{annual ? 'mo, billed annually' : 'month'}</span>
                </div>
                <Link
                  to={plan.ctaHref}
                  className={`block text-center py-3 rounded-xl font-semibold text-sm transition-all mb-6 ${plan.highlight ? 'bg-red-500 text-white hover:bg-red-600 shadow-sm' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
                >
                  {plan.cta}
                </Link>
                <ul className="space-y-3">
                  {plan.features.map(f => (
                    <li key={f.label} className="flex items-center gap-2.5 text-sm">
                      {f.included
                        ? <FiCheck className="w-4 h-4 text-green-500 flex-shrink-0" />
                        : <FiX className="w-4 h-4 text-gray-200 flex-shrink-0" />}
                      <span className={f.included ? 'text-gray-700' : 'text-gray-400'}>{f.label}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* FAQ */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-20 max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-black text-gray-900 mb-3">Have questions?</h2>
            <p className="text-gray-500 mb-6">All paid plans come with a 14-day free trial. Cancel anytime.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              {[
                { q: 'Can I cancel anytime?', a: 'Yes, cancel anytime from your account. No questions asked.' },
                { q: 'Is billing secure?', a: 'We use Stripe for payments — the industry standard for secure billing.' },
                { q: 'What happens to free users?', a: 'Free tier remains free forever. No feature removal.' },
                { q: 'Do you store my files?', a: 'Never. Files are processed and deleted immediately, on all plans.' },
              ].map(({ q, a }) => (
                <div key={q} className="bg-white rounded-xl p-5 border border-gray-100">
                  <p className="font-semibold text-gray-900 text-sm mb-1.5">{q}</p>
                  <p className="text-gray-500 text-xs leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
