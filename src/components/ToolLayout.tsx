import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { FiShield, FiZap, FiLock } from 'react-icons/fi';
import Layout from '../layouts/Layout';

interface ToolLayoutProps {
  icon: ReactNode;
  title: string;
  description: string;
  color?: string;
  children: ReactNode;
}

export default function ToolLayout({ icon, title, description, color = 'red', children }: ToolLayoutProps) {
  const colorMap: Record<string, string> = {
    red: 'from-red-50 to-orange-50 border-red-100',
    blue: 'from-blue-50 to-cyan-50 border-blue-100',
    green: 'from-green-50 to-emerald-50 border-green-100',
    amber: 'from-amber-50 to-yellow-50 border-amber-100',
  };
  const iconBg: Record<string, string> = {
    red: 'bg-red-100 text-red-600',
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    amber: 'bg-amber-100 text-amber-600',
  };

  return (
    <Layout>
      <div className="pt-24 pb-16 min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${iconBg[color]} mb-4 shadow-sm`}>
              {icon}
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">{description}</p>
          </motion.div>

          {/* Tool Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8"
          >
            {children}
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-center gap-8 mt-8"
          >
            {[
              { icon: FiShield, text: 'Files auto-deleted' },
              { icon: FiZap, text: 'Instant processing' },
              { icon: FiLock, text: '256-bit SSL' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-gray-400">
                <Icon className="w-3.5 h-3.5" />
                <span className="text-xs">{text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
