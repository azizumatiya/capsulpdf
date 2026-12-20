import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiFileText, FiDownload } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { PDFDocument } from 'pdf-lib';

import ToolLayout from '../../components/ToolLayout';
import UploadZone from '../../components/UploadZone';
import ProcessButton from '../../components/ProcessButton';
import SuccessResult from '../../components/SuccessResult';

import { downloadBlob, formatFileSize } from '../../utils/pdfTools';

export default function ExtractPDF() {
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
    if (!file) {
      toast.error('Please upload a PDF');
      return;
    }

    if (!pages.trim()) {
      toast.error('Enter pages to extract');
      return;
    }

    setLoading(true);

    try {
      const bytes = await file.arrayBuffer();

      const pdf = await PDFDocument.load(bytes);

      const totalPages = pdf.getPageCount();

      const pageIndexes = pages
        .split(',')
        .map(p => parseInt(p.trim()))
        .filter(p => !isNaN(p) && p > 0 && p <= totalPages)
        .map(p => p - 1);

      if (pageIndexes.length === 0) {
        toast.error('Invalid page numbers');
        setLoading(false);
        return;
      }

      const newPdf = await PDFDocument.create();

      const copiedPages = await newPdf.copyPages(pdf, pageIndexes);

      copiedPages.forEach(page => {
        newPdf.addPage(page);
      });

      const pdfBytes = await newPdf.save();

      setResult(pdfBytes);

      toast.success('Pages extracted successfully!');
    } catch (error) {
      console.error(error);
      toast.error('Failed to extract pages');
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
      icon={<FiDownload className="w-7 h-7" />}
      title="Extract PDF Pages"
      description="Extract selected pages from your PDF into a new document."
      color="blue"
    >
      {result ? (
        <SuccessResult
          filename="extracted-pages.pdf"
          onDownload={() =>
            downloadBlob(result, 'extracted-pages.pdf')
          }
          onReset={reset}
          message="Pages extracted successfully."
        />
      ) : (
        <div className="space-y-6">

          <UploadZone
            multiple={false}
            files={[]}
            onFilesAccepted={handleFile}
            onRemove={() => setFile(null)}
            label="Drop PDF here"
            sublabel="Upload a PDF to extract pages"
          />

          {file && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-gray-50 rounded-xl border border-gray-100 p-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-500 flex items-center justify-center">
                  <FiFileText className="w-5 h-5" />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate">
                    {file.name}
                  </p>

                  <p className="text-xs text-gray-400">
                    {formatFileSize(file.size)}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">
              Pages to extract
            </label>

            <input
              type="text"
              value={pages}
              onChange={(e) => setPages(e.target.value)}
              placeholder="Example: 1,2,5"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
            />

            <p className="text-xs text-gray-400">
              Enter page numbers separated by commas
            </p>
          </div>

          <ProcessButton
            onClick={process}
            loading={loading}
            disabled={!file}
            label="Extract Pages"
            loadingLabel="Extracting..."
          />
        </div>
      )}
    </ToolLayout>
  );
}