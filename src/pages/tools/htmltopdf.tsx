import { useRef, useState } from 'react';

import { motion } from 'framer-motion';

import {
  FiCode,
  FiDownload,
  FiCheckCircle
} from 'react-icons/fi';

import toast from 'react-hot-toast';

import html2pdf from 'html2pdf.js';

import ToolLayout from '../../components/ToolLayout';
import UploadZone from '../../components/UploadZone';
import ProcessButton from '../../components/ProcessButton';
import SuccessResult from '../../components/SuccessResult';

import {
  formatFileSize
} from '../../utils/pdfTools';

export default function HTMLToPDF() {

  const [file, setFile] =
    useState<File | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [htmlContent, setHtmlContent] =
    useState('');

  const [converted, setConverted] =
    useState(false);

  const previewRef =
    useRef<HTMLDivElement>(null);

  const handleFile = async (
    files: File[]
  ) => {

    if (!files[0]) return;

    const selectedFile = files[0];

    const isHTML =
      selectedFile.name.endsWith('.html') ||
      selectedFile.name.endsWith('.htm');

    if (!isHTML) {

      toast.error(
        'Only HTML files supported'
      );

      return;
    }

    setFile(selectedFile);

    setConverted(false);

    try {

      const text =
        await selectedFile.text();

      setHtmlContent(text);

      toast.success(
        'HTML loaded successfully'
      );

    } catch (error) {

      console.error(error);

      toast.error(
        'Failed to read HTML'
      );
    }
  };

  const process = async () => {

    if (!previewRef.current) {

      toast.error(
        'Preview not available'
      );

      return;
    }

    setLoading(true);

    try {

      const options = {

        margin: 0,

        filename: 'converted.pdf',

        image: {
          type: 'jpeg',
          quality: 1
        },

        html2canvas: {
          scale: 3,
          useCORS: true,
          logging: false
        },

        jsPDF: {
          unit: 'mm',
          format: 'a4',
          orientation: 'portrait'
        },

        pagebreak: {
          mode: [
            'avoid-all',
            'css',
            'legacy'
          ]
        }
      };

      await html2pdf()
        .set(options)
        .from(previewRef.current)
        .save();

      setConverted(true);

      toast.success(
        'Perfect PDF generated!'
      );

    } catch (error) {

      console.error(error);

      toast.error(
        'Failed to convert HTML'
      );

    } finally {

      setLoading(false);

    }
  };

  const reset = () => {

    setFile(null);

    setHtmlContent('');

    setConverted(false);
  };

  return (

    <ToolLayout
      icon={
        <FiDownload className="w-7 h-7" />
      }
      title="HTML to PDF"
      description="Convert HTML files into perfectly formatted PDFs."
      color="purple"
    >

      <div className="space-y-6">

        <UploadZone
          multiple={false}
          accept={{
            'text/html': ['.html', '.htm']
          }}
          files={[]}
          onFilesAccepted={
            handleFile
          }
          onRemove={() =>
            setFile(null)
          }
          label="Drop HTML File Here"
          sublabel="Only HTML files supported"
        />

        {file && (

          <motion.div
            initial={{
              opacity: 0,
              y: 10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            className="bg-gray-50 border border-gray-100 rounded-2xl p-4"
          >

            <div className="flex items-center gap-3">

              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-500 flex items-center justify-center">
                <FiCode className="w-6 h-6" />
              </div>

              <div className="flex-1 min-w-0">

                <p className="text-sm font-semibold text-gray-800 truncate">
                  {file.name}
                </p>

                <div className="flex items-center gap-2 mt-1">

                  <p className="text-xs text-gray-400">
                    {formatFileSize(
                      file.size
                    )}
                  </p>

                  <span className="text-gray-300">
                    •
                  </span>

                  <div className="flex items-center gap-1 text-green-500">

                    <FiCheckCircle className="w-3.5 h-3.5" />

                    <span className="text-xs font-medium">
                      Ready
                    </span>

                  </div>

                </div>

              </div>

            </div>

          </motion.div>

        )}

        {htmlContent && (

          <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white">

            <div className="px-4 py-3 border-b bg-gray-50 text-sm font-semibold text-gray-700">
              HTML Preview
            </div>

            <div className="bg-gray-100 p-6 overflow-auto max-h-[800px]">

              <div
                ref={previewRef}
                className="bg-white shadow-lg mx-auto"
                style={{
                  width: '794px',
                  minHeight: '1123px'
                }}
                dangerouslySetInnerHTML={{
                  __html: htmlContent
                }}
              />

            </div>

          </div>

        )}

        <ProcessButton
          onClick={process}
          loading={loading}
          disabled={!file}
          label="Convert to PDF"
          loadingLabel="Generating Perfect PDF..."
        />

      </div>

    </ToolLayout>
  );
}