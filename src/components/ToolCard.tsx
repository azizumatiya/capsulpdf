import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ToolCardProps {
  href: string;
  icon: ReactNode;
  title: string;
  description: string;
  color: string;
}

const colorMap: Record<string, { bg: string; text: string; border: string; hover: string }> = {
  red: { bg: 'bg-red-50', text: 'text-red-600', border: 'border-red-100', hover: 'hover:bg-red-50' },
  blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-100', hover: 'hover:bg-blue-50' },
  green: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-100', hover: 'hover:bg-green-50' },
  amber: { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-100', hover: 'hover:bg-amber-50' },
  cyan: { bg: 'bg-cyan-50', text: 'text-cyan-600', border: 'border-cyan-100', hover: 'hover:bg-cyan-50' },
  rose: { bg: 'bg-rose-50', text: 'text-rose-600', border: 'border-rose-100', hover: 'hover:bg-rose-50' },
  teal: { bg: 'bg-teal-50', text: 'text-teal-600', border: 'border-teal-100', hover: 'hover:bg-teal-50' },
  orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-100', hover: 'hover:bg-orange-50' },
};

export default function ToolCard({ href, icon, title, description, color }: ToolCardProps) {
  const c = colorMap[color] || colorMap.red;
  return (
    <motion.div whileHover={{ y: -4, scale: 1.02 }} transition={{ type: 'spring', stiffness: 300 }}>
      <Link
        to={href}
        className={`block bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-all duration-200 group ${c.hover}`}
      >
        <div className={`w-12 h-12 ${c.bg} rounded-xl flex items-center justify-center mb-4 ${c.text} group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
        <h3 className="font-semibold text-gray-900 mb-1.5">{title}</h3>
        <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
      </Link>
    </motion.div>
  );
}
