import { useRef, useState } from 'react';

import { motion } from 'framer-motion';

import {
  FiFileText,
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

export default function RTFToPDF() {

  const previewRef =
    useRef<HTMLDivElement>(null);

  const [file, setFile] =
    useState<File | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [result, setResult] =
    useState<Blob | null>(null);

  const [rtfContent, setRtfContent] =
    useState('');

  const handleFile = async (
    files: File[]
  ) => {

    if (!files[0]) return;

    const selectedFile = files[0];

    const isRTF =
      selectedFile.type === 'application/rtf' ||
      selectedFile.name
        .toLowerCase()
        .endsWith('.rtf');

    if (!isRTF) {

      toast.error(
        'Only RTF files supported'
      );

      return;
    }

    setFile(selectedFile);

    setResult(null);

    try {

      const text =
        await selectedFile.text();

      setRtfContent(text);

      toast.success(
        'RTF loaded successfully'
      );

    } catch (error) {

      console.error(error);

      toast.error(
        'Failed to read RTF'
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

      const pdf =
        new jsPDF({
          orientation: 'portrait',
          unit: 'pt',
          format: 'a4'
        });

      const pdfWidth =
        pdf.internal.pageSize.getWidth();

      const margin = 20;

      const content =
        previewRef.current;

      // TOTAL CONTENT HEIGHT
      const totalHeight =
        content.scrollHeight;

      // ONE PDF PAGE HEIGHT
      const pageHeight = 1100;

      let currentY = 0;

      let firstPage = true;

      // MULTI PAGE LOOP
      while (
        currentY < totalHeight
      ) {

        // TEMP PAGE DIV
        const pageDiv =
          document.createElement('div');

        pageDiv.style.position =
          'absolute';

        pageDiv.style.left =
          '-99999px';

        pageDiv.style.top = '0';

        pageDiv.style.width =
          content.offsetWidth + 'px';

        pageDiv.style.height =
          pageHeight + 'px';

        pageDiv.style.overflow =
          'hidden';

        pageDiv.style.background =
          '#ffffff';

        pageDiv.style.padding =
          '0';

        // CLONE CONTENT
        const cloned =
          content.cloneNode(
            true
          ) as HTMLElement;

        cloned.style.transform =
          `translateY(-${currentY}px)`;

        cloned.style.margin = '0';

        pageDiv.appendChild(
          cloned
        );

        document.body.appendChild(
          pageDiv
        );

        // RENDER PAGE
        const canvas =
          await html2canvas(
            pageDiv,
            {
              scale: 2,
              backgroundColor:
                '#ffffff',
              useCORS: true
            }
          );

        document.body.removeChild(
          pageDiv
        );

        const imgData =
          canvas.toDataURL(
            'image/png'
          );

        const usableWidth =
          pdfWidth - margin * 2;

        const imgHeight =
          (canvas.height *
            usableWidth) /
          canvas.width;

        if (!firstPage) {

          pdf.addPage();
        }

        pdf.addImage(
          imgData,
          'PNG',
          margin,
          margin,
          usableWidth,
          imgHeight
        );

        firstPage = false;

        currentY += pageHeight;
      }

      const blob =
        pdf.output('blob');

      setResult(blob);

      toast.success(
        'Perfect RTF PDF created!'
      );

    } catch (error) {

      console.error(error);

      toast.error(
        'Failed to convert RTF'
      );

    } finally {

      setLoading(false);
    }
  };

  const reset = () => {

    setFile(null);

    setResult(null);

    setRtfContent('');
  };

  return (

    <ToolLayout
      icon={
        <FiDownload className="w-7 h-7" />
      }
      title="RTF to PDF"
      description="Convert RTF documents into perfectly preserved PDFs."
      color="emerald"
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
          message="RTF converted successfully."
        />

      ) : (

        <div className="space-y-6">

          <UploadZone
            multiple={false}
            accept={{
              'application/rtf': ['.rtf']
            }}
            files={[]}
            onFilesAccepted={
              handleFile
            }
            onRemove={() =>
              setFile(null)
            }
            label="Drop RTF File Here"
            sublabel="Only RTF files supported"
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

                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-500 flex items-center justify-center">
                  <FiFileText className="w-6 h-6" />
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

          {rtfContent && (

            <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white">

              <div className="px-4 py-3 border-b bg-gray-50 text-sm font-semibold text-gray-700">
                RTF Preview
              </div>

              <div className="overflow-auto p-6 bg-gray-100">

                <div
                  ref={previewRef}
                  className="bg-white inline-block p-6 text-sm leading-6 text-black shadow whitespace-pre-wrap min-w-full"
                >
                  {rtfContent}
                </div>

              </div>

            </div>

          )}

          <ProcessButton
            onClick={process}
            loading={loading}
            disabled={!file}
            label="Convert to PDF"
            loadingLabel="Creating Perfect RTF PDF..."
          />

        </div>

      )}

    </ToolLayout>
  );
}