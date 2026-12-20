import { useState } from 'react';
import { FiDroplet } from 'react-icons/fi';
import toast from 'react-hot-toast';
import ToolLayout from '../../components/ToolLayout';
import UploadZone from '../../components/UploadZone';
import ProcessButton from '../../components/ProcessButton';
import SuccessResult from '../../components/SuccessResult';
import { addTextWatermark, downloadBlob } from '../../utils/pdfTools';

export default function WatermarkPDF() {
  const [files, setFiles] = useState<File[]>([]);
  const [text, setText] = useState('CONFIDENTIAL');
  const [opacity, setOpacity] = useState(30);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Uint8Array | null>(null);

  const process = async () => {
    if (!files[0]) return toast.error('Please upload a PDF');
    if (!text.trim()) return toast.error('Enter watermark text');
    setLoading(true);
    try {
      const watermarked = await addTextWatermark(files[0], text, opacity / 100);
      setResult(watermarked);
      toast.success('Watermark added!');
    } catch {
      toast.error('Failed to add watermark');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => { setFiles([]); setResult(null); };

  const presets = ['CONFIDENTIAL', 'DRAFT', 'DO NOT COPY', 'SAMPLE'];

  return (
    <ToolLayout
      icon={<FiDroplet className="w-7 h-7" />}
      title="Watermark PDF"
      description="Add custom text watermarks to protect or brand your PDF documents."
      color="teal"
    >
      {result ? (
        <SuccessResult
          filename="watermarked.pdf"
          onDownload={() => downloadBlob(result, 'watermarked.pdf')}
          onReset={reset}
          message={`Watermark "${text}" added to all pages.`}
        />
      ) : (
        <div className="space-y-6">
          <UploadZone files={files} onFilesAccepted={f => setFiles([f[0]])} onRemove={() => setFiles([])} />

          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-2">Watermark text</label>
            <input
              type="text"
              value={text}
              onChange={e => setText(e.target.value)}
              maxLength={50}
              placeholder="Enter watermark text..."
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-transparent"
            />
            <div className="flex flex-wrap gap-2 mt-2">
              {presets.map(p => (
                <button key={p} onClick={() => setText(p)} className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${text === p ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-500'}`}>
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-gray-700">Opacity</label>
              <span className="text-sm text-gray-500 font-medium">{opacity}%</span>
            </div>
            <input
              type="range" min={10} max={80} value={opacity}
              onChange={e => setOpacity(parseInt(e.target.value))}
              className="w-full accent-red-500"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>Subtle</span><span>Visible</span>
            </div>
          </div>

          {text && (
            <div className="relative bg-gray-100 rounded-xl p-6 overflow-hidden h-24 flex items-center justify-center border border-gray-200">
              <span className="text-gray-300 text-lg font-black uppercase tracking-widest select-none" style={{ opacity: opacity / 100, transform: 'rotate(-15deg)' }}>
                {text}
              </span>
              <p className="absolute bottom-2 right-3 text-xs text-gray-400">Preview</p>
            </div>
          )}

          <ProcessButton onClick={process} loading={loading} disabled={!files[0] || !text.trim()} label="Add Watermark" loadingLabel="Adding watermark..." />
        </div>
      )}
    </ToolLayout>
  );
}
