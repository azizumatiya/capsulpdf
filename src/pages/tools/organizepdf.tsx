import { useState } from 'react';
import { motion, Reorder } from 'framer-motion';
import {
  FiGrid,
  FiFileText,
  FiTrash2,
  FiMove
} from 'react-icons/fi';

import toast from 'react-hot-toast';
import { PDFDocument } from 'pdf-lib';

import ToolLayout from '../../components/ToolLayout';
import UploadZone from '../../components/UploadZone';
import ProcessButton from '../../components/ProcessButton';
import SuccessResult from '../../components/SuccessResult';

import {
  downloadBlob,
  formatFileSize
} from '../../utils/pdfTools';

type PageItem = {
  id: number;
  pageIndex: number;
};

export default function OrganizePDF() {
  const [file, setFile] = useState<File | null>(null);

  const [pages, setPages] = useState<PageItem[]>([]);

  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState<Uint8Array | null>(null);

  const handleFile = async (files: File[]) => {
    const uploaded = files[0];

    if (!uploaded) return;

    setFile(uploaded);
    setResult(null);

    try {
      const bytes = await uploaded.arrayBuffer();

      const pdf = await PDFDocument.load(bytes);

      const totalPages = pdf.getPageCount();

      const pageArray: PageItem[] = [];

      for (let i = 0; i < totalPages; i++) {
        pageArray.push({
          id: i + 1,
          pageIndex: i
        });
      }

      setPages(pageArray);

      toast.success(`${totalPages} pages loaded`);
    } catch {
      toast.error('Invalid PDF file');
    }
  };

  const removePage = (id: number) => {
    setPages(prev => prev.filter(page => page.id !== id));
  };

  const process = async () => {
    if (!file) {
      toast.error('Please upload a PDF');
      return;
    }

    if (pages.length === 0) {
      toast.error('No pages remaining');
      return;
    }

    setLoading(true);

    try {
      const bytes = await file.arrayBuffer();

      const pdf = await PDFDocument.load(bytes);

      const newPdf = await PDFDocument.create();

      const copiedPages = await newPdf.copyPages(
        pdf,
        pages.map(p => p.pageIndex)
      );

      copiedPages.forEach(page => {
        newPdf.addPage(page);
      });

      const pdfBytes = await newPdf.save();

      setResult(pdfBytes);

      toast.success('PDF organized successfully!');
    } catch (error) {
      console.error(error);

      toast.error('Failed to organize PDF');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setFile(null);
    setPages([]);
    setResult(null);
  };

  return (
    <ToolLayout
      icon={<FiGrid className="w-7 h-7" />}
      title="Organize PDF"
      description="Reorder, arrange, and remove PDF pages visually."
      color="red"
    >
      {result ? (
        <SuccessResult
          filename="organized.pdf"
          onDownload={() =>
            downloadBlob(result, 'organized.pdf')
          }
          onReset={reset}
          message="PDF pages organized successfully."
        />
      ) : (
        <div className="space-y-6">

          <UploadZone
            multiple={false}
            files={[]}
            onFilesAccepted={handleFile}
            onRemove={() => setFile(null)}
            label="Drop PDF here"
            sublabel="Upload PDF to organize pages"
          />

          {file && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-gray-50 border border-gray-100 rounded-xl p-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-100 text-red-500 flex items-center justify-center">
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

          {pages.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-700">
                  Organize Pages ({pages.length})
                </h3>

                <button
                  onClick={() => setPages([])}
                  className="text-xs text-red-500 hover:underline"
                >
                  Remove All
                </button>
              </div>

              <Reorder.Group
                axis="x"
                values={pages}
                onReorder={setPages}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
              >
                {pages.map((page, index) => (
                  <Reorder.Item
                    key={page.id}
                    value={page}
                    whileDrag={{
                      scale: 1.05
                    }}
                    className="bg-white border-2 border-red-100 rounded-2xl p-4 cursor-grab active:cursor-grabbing shadow-sm"
                  >
                    <div className="aspect-[3/4] rounded-xl bg-gray-100 flex flex-col items-center justify-center relative overflow-hidden">

                      <FiFileText className="w-12 h-12 text-gray-400 mb-2" />

                      <span className="text-sm font-bold text-gray-700">
                        Page {page.pageIndex + 1}
                      </span>

                      <button
                        onClick={() => removePage(page.id)}
                        className="absolute top-2 right-2 w-7 h-7 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
                      >
                        <FiTrash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-center gap-1 mt-3 text-gray-400 text-xs">
                      <FiMove className="w-3 h-3" />
                      Drag to reorder
                    </div>

                    <p className="text-center text-xs text-gray-500 mt-2">
                      Position {index + 1}
                    </p>
                  </Reorder.Item>
                ))}
              </Reorder.Group>
            </motion.div>
          )}

          <ProcessButton
            onClick={process}
            loading={loading}
            disabled={!file || pages.length === 0}
            label="Organize PDF"
            loadingLabel="Organizing..."
          />
        </div>
      )}
    </ToolLayout>
  );
}