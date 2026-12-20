import { useState } from 'react';
import { FiScissors, FiPlus, FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';
import ToolLayout from '../../components/ToolLayout';
import UploadZone from '../../components/UploadZone';
import ProcessButton from '../../components/ProcessButton';
import SuccessResult from '../../components/SuccessResult';
import { splitPDF, downloadBlob } from '../../utils/pdfTools';
import { PDFDocument } from 'pdf-lib';

type Range = { start: string; end: string };

export default function SplitPDF() {
  const [files, setFiles] = useState<File[]>([]);
  const [ranges, setRanges] = useState<Range[]>([{ start: '1', end: '1' }]);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Uint8Array[] | null>(null);
  const [pageCount, setPageCount] = useState(0);

  const handleFiles = async (newFiles: File[]) => {
    const f = newFiles[0];
    setFiles([f]);
    setResults(null);
    try {
      const bytes = await f.arrayBuffer();
      const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
      setPageCount(doc.getPageCount());
      setRanges([{ start: '1', end: String(doc.getPageCount()) }]);
    } catch {
      setPageCount(0);
    }
  };

  const addRange = () => setRanges(prev => [...prev, { start: '1', end: '1' }]);
  const removeRange = (i: number) => setRanges(prev => prev.filter((_, idx) => idx !== i));
  const updateRange = (i: number, key: 'start' | 'end', val: string) => {
    setRanges(prev => prev.map((r, idx) => idx === i ? { ...r, [key]: val } : r));
  };

  const process = async () => {
    if (!files[0]) return toast.error('Please upload a PDF');
    const parsedRanges = ranges.map(r => ({
      start: Math.max(1, parseInt(r.start) || 1),
      end: Math.min(pageCount || 999, parseInt(r.end) || 1),
    }));
    if (parsedRanges.some(r => r.start > r.end)) return toast.error('Invalid page range');

    setLoading(true);
    try {
      const split = await splitPDF(files[0], parsedRanges);
      setResults(split);
      toast.success(`Split into ${split.length} file(s)!`);
    } catch {
      toast.error('Failed to split PDF');
    } finally {
      setLoading(false);
    }
  };

  const downloadAll = async () => {
    if (!results) return;
    if (results.length === 1) {
      downloadBlob(results[0], 'split-1.pdf');
      return;
    }
    const JSZip = (await import('jszip')).default;
    const zip = new JSZip();
    results.forEach((r, i) => zip.file(`split-${i + 1}.pdf`, r));
    const blob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'split-pdfs.zip';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const reset = () => { setFiles([]); setResults(null); setRanges([{ start: '1', end: '1' }]); setPageCount(0); };

  return (
    <ToolLayout
      icon={<FiScissors className="w-7 h-7" />}
      title="Split PDF"
      description="Extract specific pages or page ranges from your PDF document."
      color="blue"
    >
      {results ? (
        <SuccessResult
          filename={results.length > 1 ? 'split-pdfs.zip' : 'split-1.pdf'}
          onDownload={downloadAll}
          onReset={reset}
          message={`Successfully split into ${results.length} file(s).`}
        />
      ) : (
        <div className="space-y-6">
          <UploadZone
            files={files}
            onFilesAccepted={handleFiles}
            onRemove={() => { setFiles([]); setPageCount(0); }}
          />

          {files[0] && pageCount > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-gray-700">Page ranges ({pageCount} pages total)</p>
                <button onClick={addRange} className="flex items-center gap-1 text-sm text-red-500 hover:text-red-600 font-medium">
                  <FiPlus className="w-3.5 h-3.5" /> Add range
                </button>
              </div>
              {ranges.map((r, i) => (
                <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <span className="text-xs font-semibold text-gray-500 w-16">Part {i + 1}</span>
                  <div className="flex items-center gap-2 flex-1">
                    <div className="flex-1">
                      <label className="text-xs text-gray-400 block mb-1">From page</label>
                      <input
                        type="number" min={1} max={pageCount} value={r.start}
                        onChange={e => updateRange(i, 'start', e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-200"
                      />
                    </div>
                    <span className="text-gray-300 mt-5">—</span>
                    <div className="flex-1">
                      <label className="text-xs text-gray-400 block mb-1">To page</label>
                      <input
                        type="number" min={1} max={pageCount} value={r.end}
                        onChange={e => updateRange(i, 'end', e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-200"
                      />
                    </div>
                  </div>
                  {ranges.length > 1 && (
                    <button onClick={() => removeRange(i)} className="text-gray-300 hover:text-red-400 transition-colors">
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          <ProcessButton onClick={process} loading={loading} disabled={!files[0]} label="Split PDF" loadingLabel="Splitting..." />
        </div>
      )}
    </ToolLayout>
  );
}
