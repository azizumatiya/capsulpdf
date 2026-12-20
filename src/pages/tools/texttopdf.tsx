import { useRef, useState } from 'react';

import { motion } from 'framer-motion';

import {
  FiType,
  FiDownload,
  FiCheckCircle
} from 'react-icons/fi';

import toast from 'react-hot-toast';

import jsPDF from 'jspdf';

import html2canvas from 'html2canvas';

import ToolLayout from '../../components/ToolLayout';
import UploadZone from '../../components/UploadZone';
import ProcessButton from '../../components/ProcessButton';
import SuccessResult from '../../components/SuccessResult';

import {
  downloadBlob,
  formatFileSize
} from '../../utils/pdfTools';

export default function TextToPDF() {

  const previewRef =
    useRef<HTMLPreElement>(null);

  const [file, setFile] =
    useState<File | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [result, setResult] =
    useState<Blob | null>(null);

  const [textContent, setTextContent] =
    useState('');

  const handleFile = async (
    files: File[]
  ) => {

    if (!files[0]) return;

    const selectedFile = files[0];

    const isText =
      selectedFile.type === 'text/plain' ||
      selectedFile.name
        .toLowerCase()
        .endsWith('.txt');

    if (!isText) {

      toast.error(
        'Only TXT files supported'
      );

      return;
    }

    setFile(selectedFile);

    setResult(null);

    try {

      const text =
        await selectedFile.text();

      setTextContent(text);

      toast.success(
        'TXT loaded successfully'
      );

    } catch (error) {

      console.error(error);

      toast.error(
        'Failed to read TXT'
      );
    }
  };

  const process = async () => {

    if (!previewRef.current) {

      toast.error(
        'Preview unavailable'
      );

      return;
    }

    setLoading(true);

    try {

      const canvas =
        await html2canvas(
          previewRef.current,
          {
            scale: 3,
            backgroundColor: '#ffffff',
            useCORS: true
          }
        );

      const imgData =
        canvas.toDataURL('image/png');

      const pdf =
        new jsPDF({
          orientation: 'portrait',
          unit: 'pt',
          format: 'a4'
        });

      const pdfWidth =
        pdf.internal.pageSize.getWidth();

      const pdfHeight =
        pdf.internal.pageSize.getHeight();

      const margin = 20;

      const usableWidth =
        pdfWidth - margin * 2;

      const imgHeight =
        (canvas.height *
          usableWidth) /
        canvas.width;

      let heightLeft =
        imgHeight;

      let position = 0;

      // FIRST PAGE
      pdf.addImage(
        imgData,
        'PNG',
        margin,
        position + margin,
        usableWidth,
        imgHeight
      );

      heightLeft -=
        pdfHeight;

      // MULTI PAGE
      while (heightLeft > 0) {

        position =
          heightLeft -
          imgHeight;

        pdf.addPage();

        pdf.addImage(
          imgData,
          'PNG',
          margin,
          position + margin,
          usableWidth,
          imgHeight
        );

        heightLeft -=
          pdfHeight;
      }

      const blob =
        pdf.output('blob');

      setResult(blob);

      toast.success(
        'Perfect multi-page PDF created!'
      );

    } catch (error) {

      console.error(error);

      toast.error(
        'Failed to convert TXT'
      );

    } finally {

      setLoading(false);
    }
  };

  const reset = () => {

    setFile(null);

    setResult(null);

    setTextContent('');
  };

  return (

    <ToolLayout
      icon={
        <FiDownload className="w-7 h-7" />
      }
      title="Text to PDF"
      description="Convert TXT files into perfectly preserved PDFs."
      color="indigo"
    >

      {result ? (

        <SuccessResult
          filename="converted.pdf"
          onDownload={() =>
            downloadBlob(
              result,
              'converted.pdf'
            )
          }
          onReset={reset}
          message="TXT converted successfully."
        />

      ) : (

        <div className="space-y-6">

          <UploadZone
            multiple={false}
            accept={{
              'text/plain': ['.txt']
            }}
            files={[]}
            onFilesAccepted={
              handleFile
            }
            onRemove={() =>
              setFile(null)
            }
            label="Drop TXT File Here"
            sublabel="Only TXT files supported"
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

                <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-500 flex items-center justify-center">
                  <FiType className="w-6 h-6" />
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

          {textContent && (

            <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white">

              <div className="px-4 py-3 border-b bg-gray-50 text-sm font-semibold text-gray-700">
                TXT Preview
              </div>

              <div className="overflow-auto p-6 bg-gray-100">

                <pre
                  ref={previewRef}
                  className="bg-white inline-block p-6 text-sm leading-6 whitespace-pre font-mono text-black shadow"
                >
{textContent}
                </pre>

              </div>

            </div>

          )}

          <ProcessButton
            onClick={process}
            loading={loading}
            disabled={!file}
            label="Convert to PDF"
            loadingLabel="Creating Perfect TXT PDF..."
          />

        </div>

      )}

    </ToolLayout>
  );
}