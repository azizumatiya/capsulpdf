import { useState } from 'react';
import { FiUnlock, FiEye, FiEyeOff } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { PDFDocument } from 'pdf-lib';
import ToolLayout from '../../components/ToolLayout';
import UploadZone from '../../components/UploadZone';
import ProcessButton from '../../components/ProcessButton';
import SuccessResult from '../../components/SuccessResult';
import { downloadBlob } from '../../utils/pdfTools';

export default function UnlockPDF() {
  const [files, setFiles] = useState<File[]>([]);
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Uint8Array | null>(null);

  const process = async () => {
    if (!files[0]) return toast.error('Please upload a PDF');
    setLoading(true);
    try {
      const bytes = await files[0].arrayBuffer();
      const doc = await PDFDocument.load(bytes, {
        ignoreEncryption: true,
        ...(password ? { password } : {}),
      });
      const unlocked = await doc.save();
      setResult(unlocked);
      toast.success('PDF unlocked!');
    } catch {
      toast.error('Could not unlock PDF. The password may be incorrect.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => { setFiles([]); setResult(null); setPassword(''); };

  return (
    <ToolLayout
      icon={<FiUnlock className="w-7 h-7" />}
      title="Unlock PDF"
      description="Remove password protection from PDFs when you know the password."
      color="orange"
    >
      {result ? (
        <SuccessResult
          filename="unlocked.pdf"
          onDownload={() => downloadBlob(result, 'unlocked.pdf')}
          onReset={reset}
          message="Password protection removed from your PDF."
        />
      ) : (
        <div className="space-y-6">
          <UploadZone files={files} onFilesAccepted={f => setFiles([f[0]])} onRemove={() => setFiles([])} />

          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-2">PDF Password (optional)</label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter PDF password if required..."
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm pr-11 focus:outline-none focus:ring-2 focus:ring-red-200 focus:border-transparent"
              />
              <button
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPass ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-1.5">Leave blank to attempt removal without a password</p>
          </div>

          <div className="bg-orange-50 border border-orange-100 rounded-xl p-4">
            <p className="text-sm text-orange-700 font-medium">Important note</p>
            <p className="text-xs text-orange-600 mt-1 leading-relaxed">
              This tool can only remove password protection from PDFs where you know the owner password. It cannot bypass unknown encryption.
            </p>
          </div>

          <ProcessButton onClick={process} loading={loading} disabled={!files[0]} label="Unlock PDF" loadingLabel="Unlocking..." />
        </div>
      )}
    </ToolLayout>
  );
}
