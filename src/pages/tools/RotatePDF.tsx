import { useState } from 'react';
import { FiRotateCw } from 'react-icons/fi';
import toast from 'react-hot-toast';
import ToolLayout from '../../components/ToolLayout';
import UploadZone from '../../components/UploadZone';
import ProcessButton from '../../components/ProcessButton';
import SuccessResult from '../../components/SuccessResult';
import { rotatePDF, downloadBlob } from '../../utils/pdfTools';

const angles = [90, 180, 270];

export default function RotatePDF() {
  const [files, setFiles] = useState<File[]>([]);
  const [angle, setAngle] = useState(90);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Uint8Array | null>(null);

  const process = async () => {
    if (!files[0]) return toast.error('Please upload a PDF');
    setLoading(true);
    try {
      const rotated = await rotatePDF(files[0], angle);
      setResult(rotated);
      toast.success(`Rotated ${angle}° successfully!`);
    } catch {
      toast.error('Failed to rotate PDF');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => { setFiles([]); setResult(null); };

  return (
    <ToolLayout
      icon={<FiRotateCw className="w-7 h-7" />}
      title="Rotate PDF"
      description="Rotate all pages in your PDF by 90°, 180°, or 270°."
      color="rose"
    >
      {result ? (
        <SuccessResult
          filename="rotated.pdf"
          onDownload={() => downloadBlob(result, 'rotated.pdf')}
          onReset={reset}
          message={`All pages rotated by ${angle}°.`}
        />
      ) : (
        <div className="space-y-6">
          <UploadZone files={files} onFilesAccepted={f => setFiles([f[0]])} onRemove={() => setFiles([])} />

          <div>
            <p className="text-sm font-semibold text-gray-700 mb-3">Rotation angle</p>
            <div className="flex gap-3">
              {angles.map(a => (
                <button
                  key={a}
                  onClick={() => setAngle(a)}
                  className={`flex-1 py-3 rounded-xl border-2 text-sm font-semibold transition-all flex items-center justify-center gap-2 ${angle === a ? 'border-red-500 bg-red-50 text-red-600' : 'border-gray-200 text-gray-600 hover:border-red-200'}`}
                >
                  <FiRotateCw className="w-4 h-4" style={{ transform: `rotate(${a - 90}deg)` }} />
                  {a}°
                </button>
              ))}
            </div>
          </div>

          <ProcessButton onClick={process} loading={loading} disabled={!files[0]} label={`Rotate ${angle}°`} loadingLabel="Rotating..." />
        </div>
      )}
    </ToolLayout>
  );
}
