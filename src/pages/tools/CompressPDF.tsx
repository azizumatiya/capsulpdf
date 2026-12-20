import { useState } from 'react';
import { FiMinimize2 } from 'react-icons/fi';
import toast from 'react-hot-toast';
import ToolLayout from '../../components/ToolLayout';
import UploadZone from '../../components/UploadZone';
import ProcessButton from '../../components/ProcessButton';
import SuccessResult from '../../components/SuccessResult';
import { compressPDF, downloadBlob, formatFileSize } from '../../utils/pdfTools';

export default function CompressPDF() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Uint8Array | null>(null);
  const [originalSize, setOriginalSize] = useState(0);
  const [compressedSize, setCompressedSize] = useState(0);

  const handleFiles = (newFiles: File[]) => {
    setFiles([newFiles[0]]);
    setOriginalSize(newFiles[0].size);
    setResult(null);
  };

  const process = async () => {
    if (!files[0]) return toast.error('Please upload a PDF');
    setLoading(true);
    try {
      const compressed = await compressPDF(files[0]);
      setResult(compressed);
      setCompressedSize(compressed.byteLength);
      const savings = Math.round((1 - compressed.byteLength / files[0].size) * 100);
      toast.success(savings > 0 ? `Compressed! Saved ${savings}%` : 'Optimized PDF structure');
    } catch {
      toast.error('Failed to compress PDF');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => { setFiles([]); setResult(null); setOriginalSize(0); setCompressedSize(0); };

  const savings = originalSize && compressedSize ? Math.round((1 - compressedSize / originalSize) * 100) : 0;

  return (
    <ToolLayout
      icon={<FiMinimize2 className="w-7 h-7" />}
      title="Compress PDF"
      description="Reduce your PDF file size while maintaining document quality."
      color="green"
    >
      {result ? (
        <div className="space-y-6">
          {savings >= 0 && (
            <div className="grid grid-cols-3 gap-4 p-5 bg-green-50 rounded-xl border border-green-100">
              <div className="text-center">
                <p className="text-xs text-gray-500 mb-1">Original</p>
                <p className="font-bold text-gray-900">{formatFileSize(originalSize)}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-500 mb-1">Compressed</p>
                <p className="font-bold text-green-600">{formatFileSize(compressedSize)}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-500 mb-1">Saved</p>
                <p className="font-bold text-green-600">{savings > 0 ? `${savings}%` : 'Optimized'}</p>
              </div>
            </div>
          )}
          <SuccessResult
            filename="compressed.pdf"
            onDownload={() => downloadBlob(result, 'compressed.pdf')}
            onReset={reset}
            message="Your PDF has been compressed and optimized."
          />
        </div>
      ) : (
        <div className="space-y-6">
          <UploadZone files={files} onFilesAccepted={handleFiles} onRemove={() => { setFiles([]); setOriginalSize(0); }} />
          {files[0] && (
            <div className="bg-green-50 rounded-xl p-4 border border-green-100">
              <p className="text-sm text-green-700 font-medium">Ready to compress</p>
              <p className="text-xs text-green-600 mt-1">Original size: {formatFileSize(files[0].size)}</p>
            </div>
          )}
          <ProcessButton onClick={process} loading={loading} disabled={!files[0]} label="Compress PDF" loadingLabel="Compressing..." />
        </div>
      )}
    </ToolLayout>
  );
}
