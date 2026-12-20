import { motion } from 'framer-motion';
import { FiCheckCircle, FiDownload, FiRefreshCw } from 'react-icons/fi';

interface SuccessResultProps {
  filename: string;
  onDownload: () => void;
  onReset: () => void;
  message?: string;
}

export default function SuccessResult({ filename, onDownload, onReset, message = 'Your file is ready to download.' }: SuccessResultProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-8"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}
        className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
      >
        <FiCheckCircle className="w-8 h-8 text-green-500" />
      </motion.div>
      <h3 className="text-xl font-bold text-gray-900 mb-1">Done!</h3>
      <p className="text-gray-500 text-sm mb-6">{message}</p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <motion.button
          onClick={onDownload}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-red-500 text-white font-semibold rounded-xl hover:bg-red-600 transition-colors shadow-sm"
        >
          <FiDownload className="w-4 h-4" />
          Download {filename}
        </motion.button>
        <motion.button
          onClick={onReset}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors"
        >
          <FiRefreshCw className="w-4 h-4" />
          Process another
        </motion.button>
      </div>
      <p className="text-xs text-gray-400 mt-4 flex items-center justify-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block"></span>
        File will be automatically removed from our servers
      </p>
    </motion.div>
  );
}
