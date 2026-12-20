import { motion } from 'framer-motion';
import { FiLoader } from 'react-icons/fi';

interface ProcessButtonProps {
  onClick: () => void;
  loading: boolean;
  disabled?: boolean;
  label: string;
  loadingLabel?: string;
  className?: string;
}

export default function ProcessButton({ onClick, loading, disabled, label, loadingLabel = 'Processing...', className = '' }: ProcessButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled || loading}
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      className={`w-full py-3.5 px-6 rounded-xl font-semibold text-white transition-all duration-200 flex items-center justify-center gap-2 shadow-sm
        ${disabled || loading
          ? 'bg-gray-300 cursor-not-allowed shadow-none'
          : 'bg-red-500 hover:bg-red-600 hover:shadow-md cursor-pointer'
        } ${className}`}
    >
      {loading && <FiLoader className="w-4 h-4 animate-spin" />}
      {loading ? loadingLabel : label}
    </motion.button>
  );
}
