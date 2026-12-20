import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiLayers, FiArrowUp, FiArrowDown } from 'react-icons/fi';
import toast from 'react-hot-toast';
import ToolLayout from '../../components/ToolLayout';
import UploadZone from '../../components/UploadZone';
import ProcessButton from '../../components/ProcessButton';
import SuccessResult from '../../components/SuccessResult';
import { mergePDFs, downloadBlob, formatFileSize } from '../../utils/pdfTools';

export default function MergePDF() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Uint8Array | null>(null);

  const handleAdd = (newFiles: File[]) => {
    setFiles(prev => [...prev, ...newFiles]);
    setResult(null);
  };

  const handleRemove = (i: number) => setFiles(prev => prev.filter((_, idx) => idx !== i));

  const moveUp = (i: number) => {
    if (i === 0) return;
    setFiles(prev => { const a = [...prev]; [a[i - 1], a[i]] = [a[i], a[i - 1]]; return a; });
  };

  const moveDown = (i: number) => {
    if (i === files.length - 1) return;
    setFiles(prev => { const a = [...prev]; [a[i], a[i + 1]] = [a[i + 1], a[i]]; return a; });
  };

  const process = async () => {
    if (files.length < 2) return toast.error('Add at least 2 PDFs to merge');
    setLoading(true);
    try {
      const merged = await mergePDFs(files);
      setResult(merged);
      toast.success('PDFs merged successfully!');
    } catch {
      toast.error('Failed to merge PDFs. Make sure files are valid PDFs.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => { setFiles([]); setResult(null); };

  return (
    <ToolLayout
      icon={<FiLayers className="w-7 h-7" />}
      title="Merge PDF"
      description="Combine multiple PDF files into one document. Drag to reorder pages."
      color="red"
    >
      {result ? (
        <SuccessResult
          filename="merged.pdf"
          onDownload={() => downloadBlob(result, 'merged.pdf')}
          onReset={reset}
          message={`Successfully merged ${files.length} PDFs.`}
        />
      ) : (
        <div className="space-y-6">
          <UploadZone
            multiple
            files={[]}
            onFilesAccepted={handleAdd}
            onRemove={() => {}}
            label="Drop PDFs to merge"
            sublabel="Add multiple PDFs — arrange them below"
          />

          {files.length > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
              <p className="text-sm font-semibold text-gray-700 mb-3">Merge order ({files.length} files)</p>
              {files.map((f, i) => (
                <motion.div
                  key={`${f.name}-${i}`}
                  layout
                  className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3 border border-gray-100"
                >
                  <span className="w-6 h-6 bg-red-100 text-red-500 rounded-md text-xs font-bold flex items-center justify-center">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 truncate">{f.name}</p>
                    <p className="text-xs text-gray-400">{formatFileSize(f.size)}</p>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => moveUp(i)} disabled={i === 0} className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-200 disabled:opacity-30 transition-colors">
                      <FiArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => moveDown(i)} disabled={i === files.length - 1} className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-200 disabled:opacity-30 transition-colors">
                      <FiArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => handleRemove(i)} className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-400 transition-colors text-xs font-bold">✕</button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          <ProcessButton onClick={process} loading={loading} disabled={files.length < 2} label={`Merge ${files.length} PDFs`} loadingLabel="Merging..." />
        </div>
      )}
    </ToolLayout>
  );
}
