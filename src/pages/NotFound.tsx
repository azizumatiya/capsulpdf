import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiHome } from 'react-icons/fi';
import Layout from '../layouts/Layout';

export default function NotFound() {
  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="relative inline-block mb-8">
            <div className="text-[120px] font-black text-gray-100 select-none leading-none">404</div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-24 bg-red-500 rounded-2xl flex items-center justify-center shadow-xl shadow-red-200">
                <span className="text-white font-black text-2xl">PDF</span>
              </div>
            </div>
          </div>
          <h1 className="text-2xl font-black text-gray-900 mb-3">Page not found</h1>
          <p className="text-gray-500 mb-8 leading-relaxed">
            This page seems to have been split, merged, or compressed into oblivion.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/" className="flex items-center justify-center gap-2 px-6 py-3 bg-red-500 text-white font-semibold rounded-xl hover:bg-red-600 transition-colors shadow-sm">
              <FiHome className="w-4 h-4" /> Go home
            </Link>
            <button onClick={() => window.history.back()} className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors">
              <FiArrowLeft className="w-4 h-4" /> Go back
            </button>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
