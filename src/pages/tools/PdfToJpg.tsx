import { useState } from 'react';
import { FiFileText, FiDownload } from 'react-icons/fi';
import toast from 'react-hot-toast';
import ToolLayout from '../../components/ToolLayout';
import UploadZone from '../../components/UploadZone';
import ProcessButton from '../../components/ProcessButton';
import { pdfToImages, downloadDataURL } from '../../utils/pdfTools';

export default function PdfToJpg() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<string[]>([]);

  const process = async () => {
    if (!files[0]) return toast.error('Please upload a PDF');
    setLoading(true);
    try {
      const imgs = await pdfToImages(files[0]);
      setImages(imgs);
      toast.success(`Converted ${imgs.length} page(s) to JPG!`);
    } catch {
      toast.error('Failed to convert PDF. Try a different PDF.');
    } finally {
      setLoading(false);
    }
  };

  const downloadAll = async () => {
    if (images.length === 1) {
      downloadDataURL(images[0], 'page-1.jpg');
      return;
    }
    const JSZip = (await import('jszip')).default;
    const zip = new JSZip();
    images.forEach((img, i) => {
      const base64 = img.split(',')[1];
      zip.file(`page-${i + 1}.jpg`, base64, { base64: true });
    });
    const blob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'pdf-pages.zip'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const reset = () => { setFiles([]); setImages([]); };

  return (
    <ToolLayout
      icon={<FiFileText className="w-7 h-7" />}
      title="PDF to JPG"
      description="Convert every page of your PDF into high-resolution JPG images."
      color="cyan"
    >
      <div className="space-y-6">
        {images.length === 0 ? (
          <>
            <UploadZone files={files} onFilesAccepted={f => setFiles([f[0]])} onRemove={() => setFiles([])} />
            <ProcessButton onClick={process} loading={loading} disabled={!files[0]} label="Convert to JPG" loadingLabel="Converting pages..." />
          </>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-gray-800">{images.length} page(s) converted</p>
              <button onClick={downloadAll} className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white text-sm font-semibold rounded-xl hover:bg-red-600 transition-colors">
                <FiDownload className="w-4 h-4" />
                Download {images.length > 1 ? 'All (ZIP)' : 'JPG'}
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {images.map((img, i) => (
                <div key={i} className="relative group rounded-xl overflow-hidden border border-gray-100 shadow-sm">
                  <img src={img} alt={`Page ${i + 1}`} className="w-full h-40 object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={() => downloadDataURL(img, `page-${i + 1}.jpg`)}
                      className="px-3 py-1.5 bg-white text-gray-900 text-xs font-semibold rounded-lg flex items-center gap-1"
                    >
                      <FiDownload className="w-3 h-3" /> Download
                    </button>
                  </div>
                  <div className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-0.5 rounded-md">Page {i + 1}</div>
                </div>
              ))}
            </div>
            <button onClick={reset} className="w-full py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors text-sm">
              Convert another PDF
            </button>
          </div>
        )}
      </div>
    </ToolLayout>
  );
}
