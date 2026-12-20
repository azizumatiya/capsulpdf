import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiUser, FiLayers, FiScissors, FiMinimize2, FiImage,
  FiFileText, FiRotateCw, FiDroplet, FiUnlock, FiArrowRight,
  FiStar, FiShield, FiZap
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import Layout from '../layouts/Layout';

const tools = [
  { href: '/merge-pdf', icon: FiLayers, label: 'Merge PDF', color: 'text-red-500 bg-red-50' },
  { href: '/split-pdf', icon: FiScissors, label: 'Split PDF', color: 'text-blue-500 bg-blue-50' },
  { href: '/compress-pdf', icon: FiMinimize2, label: 'Compress', color: 'text-green-500 bg-green-50' },
  { href: '/jpg-to-pdf', icon: FiImage, label: 'JPG to PDF', color: 'text-amber-500 bg-amber-50' },
  { href: '/pdf-to-jpg', icon: FiFileText, label: 'PDF to JPG', color: 'text-cyan-500 bg-cyan-50' },
  { href: '/rotate-pdf', icon: FiRotateCw, label: 'Rotate PDF', color: 'text-rose-500 bg-rose-50' },
  { href: '/watermark-pdf', icon: FiDroplet, label: 'Watermark', color: 'text-teal-500 bg-teal-50' },
  { href: '/unlock-pdf', icon: FiUnlock, label: 'Unlock PDF', color: 'text-orange-500 bg-orange-50' },
];

export default function Dashboard() {
  const { user, profile, subscription, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) navigate('/login');
  }, [user, loading, navigate]);

  if (loading || !user) return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
      </div>
    </Layout>
  );

  const plan = subscription?.plan || 'free';
  const displayName = profile?.full_name || user.email?.split('@')[0] || 'User';
  const initials = displayName.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <Layout>
      <div className="pt-24 pb-16 min-h-screen bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-red-500 rounded-2xl flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-lg">{initials}</span>
              </div>
              <div>
                <h1 className="text-2xl font-black text-gray-900">Hi, {displayName.split(' ')[0]}!</h1>
                <p className="text-gray-500 text-sm">{user.email}</p>
              </div>
              <div className="ml-auto">
                <span className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide ${plan === 'free' ? 'bg-gray-100 text-gray-600' : plan === 'pro' ? 'bg-red-100 text-red-600' : 'bg-gray-900 text-white'}`}>
                  {plan} plan
                </span>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
          >
            {[
              { label: 'Files Processed', value: '0', sub: 'No history stored', icon: FiShield, color: 'text-green-500 bg-green-50' },
              { label: 'Current Plan', value: plan.charAt(0).toUpperCase() + plan.slice(1), sub: plan === 'free' ? 'Upgrade for more' : 'Active', icon: FiStar, color: 'text-yellow-500 bg-yellow-50' },
              { label: 'Tools Available', value: '8', sub: 'All tools unlocked', icon: FiZap, color: 'text-blue-500 bg-blue-50' },
            ].map(({ label, value, sub, icon: Icon, color }) => (
              <div key={label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs text-gray-500 font-medium">{label}</p>
                    <p className="text-2xl font-black text-gray-900 mt-1">{value}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
                  </div>
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Privacy notice */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-green-50 border border-green-100 rounded-2xl p-5 mb-8 flex items-start gap-4"
          >
            <div className="w-9 h-9 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <FiShield className="w-4 h-4 text-green-600" />
            </div>
            <div>
              <p className="font-semibold text-green-900 text-sm">Your privacy is protected</p>
              <p className="text-green-700 text-xs mt-1 leading-relaxed">
                We never store your files or processing history. Your dashboard shows account info only — no file logs, no upload history, no document storage.
              </p>
            </div>
          </motion.div>

          {/* Tools grid */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h2 className="font-bold text-gray-900 mb-4">Quick access</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {tools.map(({ href, icon: Icon, label, color }, i) => (
                <motion.div key={href} whileHover={{ scale: 1.03, y: -2 }} transition={{ type: 'spring', stiffness: 300 }}>
                  <Link to={href} className="flex flex-col items-center gap-2.5 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{label}</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Upgrade CTA */}
          {plan === 'free' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-7 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                <div>
                  <div className="inline-flex items-center gap-1.5 bg-red-500/20 text-red-400 text-xs font-bold px-3 py-1 rounded-full mb-3">
                    <FiStar className="w-3 h-3" /> Upgrade to Pro
                  </div>
                  <h3 className="text-white font-bold text-lg">Unlock unlimited processing</h3>
                  <p className="text-gray-400 text-sm mt-1">500MB files, unlimited tasks, priority speed, and more.</p>
                </div>
                <Link to="/pricing" className="flex-shrink-0 flex items-center gap-2 px-5 py-2.5 bg-red-500 text-white font-semibold rounded-xl hover:bg-red-600 transition-colors text-sm">
                  See plans <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          )}

          {/* Account info */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-8 bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <FiUser className="w-4 h-4" /> Account
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2.5 border-b border-gray-50">
                <span className="text-sm text-gray-500">Email</span>
                <span className="text-sm font-medium text-gray-900">{user.email}</span>
              </div>
              <div className="flex justify-between items-center py-2.5 border-b border-gray-50">
                <span className="text-sm text-gray-500">Full name</span>
                <span className="text-sm font-medium text-gray-900">{profile?.full_name || '—'}</span>
              </div>
              <div className="flex justify-between items-center py-2.5">
                <span className="text-sm text-gray-500">Plan</span>
                <span className="text-sm font-medium text-gray-900 capitalize">{plan}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
