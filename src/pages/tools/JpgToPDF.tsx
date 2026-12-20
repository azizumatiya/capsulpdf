import { useState } from 'react';
import { FiImage, FiArrowUp, FiArrowDown } from 'react-icons/fi';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import ToolLayout from '../../components/ToolLayout';
import ProcessButton from '../../components/ProcessButton';
import SuccessResult from '../../components/SuccessResult';
import { imagesToPDF, downloadBlob, formatFileSize } from '../../utils/pdfTools';

export default function JpgToPDF() {
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Uint8Array | null>(null);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/jpeg': ['.jpg', '.jpeg'], 'image/png': ['.png'] },
    multiple: true,
    onDrop: (accepted) => {
      setFiles(prev => [...prev, ...accepted]);
      accepted.forEach(f => {
        const reader = new FileReader();
        reader.onload = (e) => setPreviews(prev => [...prev, e.target?.result as string]);
        reader.readAsDataURL(f);
      });
      setResult(null);
    },
  });

  const remove = (i: number) => {
    setFiles(prev => prev.filter((_, idx) => idx !== i));
    setPreviews(prev => prev.filter((_, idx) => idx !== i));
  };

  const moveUp = (i: number) => {
    if (i === 0) return;
    setFiles(prev => { const a = [...prev]; [a[i - 1], a[i]] = [a[i], a[i - 1]]; return a; });
    setPreviews(prev => { const a = [...prev]; [a[i - 1], a[i]] = [a[i], a[i - 1]]; return a; });
  };

  const moveDown = (i: number) => {
    if (i === files.length - 1) return;
    setFiles(prev => { const a = [...prev]; [a[i], a[i + 1]] = [a[i + 1], a[i]]; return a; });
    setPreviews(prev => { const a = [...prev]; [a[i], a[i + 1]] = [a[i + 1], a[i]]; return a; });
  };

  const process = async () => {
    if (!files.length) return toast.error('Please add images');
    setLoading(true);
    try {
      const pdf = await imagesToPDF(files);
      setResult(pdf);
      toast.success('Images converted to PDF!');
    } catch {
      toast.error('Failed to convert images');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => { setFiles([]); setPreviews([]); setResult(null); };

  return (
    <ToolLayout
      icon={<FiImage className="w-7 h-7" />}
      title="JPG to PDF"
      description="Convert JPG, PNG, and other images into a single PDF document."
      color="amber"
    >
      {result ? (
        <SuccessResult
          filename="images.pdf"
          onDownload={() => downloadBlob(result, 'images.pdf')}
          onReset={reset}
          message={`${files.length} image(s) converted to PDF.`}
        />
      ) : (
        <div className="space-y-6">
          <div
            {...getRootProps()}
            className={`cursor-pointer rounded-2xl border-2 border-dashed transition-all p-10 text-center
              ${isDragActive ? 'border-amber-400 bg-amber-50' : 'border-gray-200 bg-gray-50 hover:border-amber-300'}`}
          >
            <input {...getInputProps()} />
            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center">
                <FiImage className="w-6 h-6 text-amber-500" />
              </div>
              <div>
                <p className="font-semibold text-gray-800">Drop images here</p>
                <p className="text-sm text-gray-500 mt-1">JPG, PNG supported</p>
              </div>
              <span className="px-4 py-1.5 bg-amber-500 text-white text-sm font-medium rounded-lg">Add Images</span>
            </div>
          </div>

          <AnimatePresence>
            {files.length > 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
                <p className="text-sm font-semibold text-gray-700">{files.length} image(s) — arrange order</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {files.map((f, i) => (
                    <motion.div key={`${f.name}-${i}`} layout className="relative group bg-gray-50 rounded-xl overflow-hidden border border-gray-100">
                      <img src={previews[i]} alt={f.name} className="w-full h-32 object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <button onClick={() => moveUp(i)} disabled={i === 0} className="w-7 h-7 bg-white/90 rounded-lg flex items-center justify-center disabled:opacity-30">
                          <FiArrowUp className="w-3 h-3" />
                        </button>
                        <button onClick={() => moveDown(i)} disabled={i === files.length - 1} className="w-7 h-7 bg-white/90 rounded-lg flex items-center justify-center disabled:opacity-30">
                          <FiArrowDown className="w-3 h-3" />
                        </button>
                        <button onClick={() => remove(i)} className="w-7 h-7 bg-red-500 text-white rounded-lg flex items-center justify-center text-xs font-bold">✕</button>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                        <p className="text-white text-xs truncate">{f.name}</p>
                        <p className="text-white/70 text-xs">{formatFileSize(f.size)}</p>
                      </div>
                      <div className="absolute top-2 left-2 w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">{i + 1}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <ProcessButton onClick={process} loading={loading} disabled={!files.length} label={`Convert ${files.length || ''} Image(s) to PDF`} loadingLabel="Converting..." />
        </div>
      )}
    </ToolLayout>
  );
}
