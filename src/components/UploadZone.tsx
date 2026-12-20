import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUploadCloud, FiFile, FiX, FiCheckCircle } from 'react-icons/fi';
import { formatFileSize } from '../utils/pdfTools';

interface UploadZoneProps {
  accept?: Record<string, string[]>;
  multiple?: boolean;
  maxSize?: number;
  onFilesAccepted: (files: File[]) => void;
  files: File[];
  onRemove: (index: number) => void;
  label?: string;
  sublabel?: string;
}

export default function UploadZone({
  accept = { 'application/pdf': ['.pdf'] },
  multiple = false,
  maxSize = 100 * 1024 * 1024,
  onFilesAccepted,
  files,
  onRemove,
  label = 'Drop your PDF here',
  sublabel = 'or click to browse files',
}: UploadZoneProps) {
  const [rejected, setRejected] = useState<string[]>([]);

  const onDrop = useCallback((accepted: File[], rejectedFiles: { file: File; errors: { message: string }[] }[]) => {
    if (accepted.length) onFilesAccepted(accepted);
    if (rejectedFiles.length) {
      setRejected(rejectedFiles.map(r => r.errors[0]?.message || 'File rejected'));
      setTimeout(() => setRejected([]), 3000);
    }
  }, [onFilesAccepted]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    multiple,
    maxSize,
  });

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={`relative cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-200 p-12 text-center group
          ${isDragActive
            ? 'border-red-400 bg-red-50 scale-[1.02]'
            : 'border-gray-200 bg-gray-50 hover:border-red-300 hover:bg-red-50/30'
          }`}
      >
        <input {...getInputProps()} />
        <motion.div
          animate={{ scale: isDragActive ? 1.1 : 1 }}
          transition={{ type: 'spring', stiffness: 300 }}
          className="flex flex-col items-center gap-4"
        >
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-200 ${isDragActive ? 'bg-red-100 text-red-500' : 'bg-white text-gray-400 shadow-sm group-hover:bg-red-50 group-hover:text-red-400'}`}>
            <FiUploadCloud className="w-7 h-7" />
          </div>
          <div>
            <p className="text-gray-800 font-semibold text-lg">{label}</p>
            <p className="text-gray-500 text-sm mt-1">{sublabel}</p>
            <p className="text-gray-400 text-xs mt-2">Max file size: {formatFileSize(maxSize)}</p>
          </div>
          <div className="px-4 py-2 bg-red-500 text-white text-sm font-medium rounded-lg shadow-sm group-hover:bg-red-600 transition-colors">
            Select {multiple ? 'Files' : 'File'}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {rejected.map((msg, i) => (
          <motion.p key={i} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-red-500 text-sm text-center">
            {msg}
          </motion.p>
        ))}
      </AnimatePresence>

      <AnimatePresence>
        {files.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
            {files.map((file, i) => (
              <motion.div
                key={`${file.name}-${i}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm group"
              >
                <div className="w-9 h-9 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FiFile className="w-4 h-4 text-red-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{file.name}</p>
                  <p className="text-xs text-gray-400">{formatFileSize(file.size)}</p>
                </div>
                <FiCheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                <button
                  onClick={(e) => { e.stopPropagation(); onRemove(i); }}
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-300 hover:bg-red-50 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <FiX className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
