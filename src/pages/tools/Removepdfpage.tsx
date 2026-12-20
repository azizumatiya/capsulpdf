import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';
import ToolLayout from '../../components/ToolLayout';
import UploadZone from '../../components/UploadZone';
import ProcessButton from '../../components/ProcessButton';
import SuccessResult from '../../components/SuccessResult';
import { PDFDocument } from 'pdf-lib';
import { downloadBlob, formatFileSize } from '../../utils/pdfTools';

export default function RemovePDFPage() {
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Uint8Array | null>(null);

  const handleFile = (files: File[]) => {
    if (files[0]) {
      setFile(files[0]);
      setResult(null);
    }
  };

  const process = async () => {
    if (!file) return toast.error('Please upload a PDF');
    if (!pages.trim()) return toast.error('Enter page numbers to remove');

    setLoading(true);

    try {
      const bytes = await file.arrayBuffer();
      const pdf = await PDFDocument.load(bytes);

      const totalPages = pdf.getPageCount();

      const removePages = pages
        .split(',')
        .map(p => parseInt(p.trim()))
        .filter(p => !isNaN(p) && p > 0 && p <= totalPages)
        .map(p => p - 1);

      if (removePages.length === 0) {
        toast.error('Invalid page numbers');
        setLoading(false);
        return;
      }

      const newPdf = await PDFDocument.create();

      const keepPages = [];

      for (let i = 0; i < totalPages; i++) {
        if (!removePages.includes(i)) {
          keepPages.push(i);
        }
      }

      const copiedPages = await newPdf.copyPages(pdf, keepPages);

      copiedPages.forEach(page => {
        newPdf.addPage(page);
      });

      const pdfBytes = await newPdf.save();

      setResult(pdfBytes);
      toast.success('Pages removed successfully!');
    } catch (error) {
      console.error(error);
      toast.error('Failed to process PDF');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setFile(null);
    setPages('');
    setResult(null);
  };

  return (
    <ToolLayout
      icon={<FiTrash2 className="w-7 h-7" />}
      title="Remove PDF Pages"
      description="Remove unwanted pages from your PDF file easily."
      color="red"
    >
      {result ? (
        <SuccessResult
          filename="removed-pages.pdf"
          onDownload={() => downloadBlob(result, 'removed-pages.pdf')}
          onReset={reset}
          message="Selected pages removed successfully."
        />
      ) : (
        <div className="space-y-6">
          <UploadZone
            multiple={false}
            files={[]}
            onFilesAccepted={handleFile}
            onRemove={() => setFile(null)}
            label="Drop PDF here"
            sublabel="Upload a PDF file"
          />

          {file && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-gray-50 border border-gray-100 rounded-xl p-4"
            >
              <p className="text-sm font-medium text-gray-800 truncate">
                {file.name}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {formatFileSize(file.size)}
              </p>
            </motion.div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">
              Pages to remove
            </label>

            <input
              type="text"
              value={pages}
              onChange={(e) => setPages(e.target.value)}
              placeholder="Example: 1,3,5"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-400"
            />

            <p className="text-xs text-gray-400">
              Enter page numbers separated by commas
            </p>
          </div>

          <ProcessButton
            onClick={process}
            loading={loading}
            disabled={!file}
            label="Remove Pages"
            loadingLabel="Processing..."
          />
        </div>
      )}
    </ToolLayout>
  );
}