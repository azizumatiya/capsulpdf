import { useRef, useState } from 'react';

import { motion } from 'framer-motion';

import {
  FiFileText,
  FiDownload,
  FiCheckCircle
} from 'react-icons/fi';

import toast from 'react-hot-toast';

import JSZip from 'jszip';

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

export default function ODTToPDF() {

  const previewRef =
    useRef<HTMLDivElement>(null);

  const [file, setFile] =
    useState<File | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [result, setResult] =
    useState<Blob | null>(null);

  const [content, setContent] =
    useState('');

  const handleFile = async (
    files: File[]
  ) => {

    if (!files[0]) return;

    const selectedFile = files[0];

    const isODT =
      selectedFile.name
        .toLowerCase()
        .endsWith('.odt');

    if (!isODT) {

      toast.error(
        'Only ODT files supported'
      );

      return;
    }

    setFile(selectedFile);

    setResult(null);

    try {

      // READ ZIP
      const arrayBuffer =
        await selectedFile.arrayBuffer();

      const zip =
        await JSZip.loadAsync(
          arrayBuffer
        );

      // EXTRACT content.xml
      const contentFile =
        zip.file('content.xml');

      if (!contentFile) {

        toast.error(
          'Invalid ODT file'
        );

        return;
      }

      const xml =
        await contentFile.async(
          'text'
        );

      // REMOVE XML TAGS
      const cleanText =
        xml
          .replace(/<[^>]+>/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();

      setContent(cleanText);

      toast.success(
        'ODT loaded successfully'
      );

    } catch (error) {

      console.error(error);

      toast.error(
        'Failed to read ODT'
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
            scale: 2,
            backgroundColor:
              '#ffffff'
          }
        );

      const imgData =
        canvas.toDataURL(
          'image/png'
        );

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

      // MULTIPLE PAGES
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
        'ODT converted successfully!'
      );

    } catch (error) {

      console.error(error);

      toast.error(
        'Failed to convert ODT'
      );

    } finally {

      setLoading(false);
    }
  };

  const reset = () => {

    setFile(null);

    setResult(null);

    setContent('');
  };

  return (

    <ToolLayout
      icon={
        <FiDownload className="w-7 h-7" />
      }
      title="ODT to PDF"
      description="Convert ODT documents into PDF."
      color="violet"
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
          message="ODT converted successfully."
        />

      ) : (

        <div className="space-y-6">

          <UploadZone
            multiple={false}
            accept={{
              'application/vnd.oasis.opendocument.text': ['.odt']
            }}
            files={[]}
            onFilesAccepted={
              handleFile
            }
            onRemove={() =>
              setFile(null)
            }
            label="Drop ODT File Here"
            sublabel="Only ODT files supported"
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

                <div className="w-12 h-12 rounded-2xl bg-violet-100 text-violet-500 flex items-center justify-center">
                  <FiFileText className="w-6 h-6" />
                </div>

                <div className="flex-1 min-w-0">

                  <p className="text-sm font-semibold text-gray-800 truncate">
                    {file.name}
                  </p>

                  <p className="text-xs text-gray-400 mt-1">
                    {formatFileSize(
                      file.size
                    )}
                  </p>

                </div>

              </div>

            </motion.div>

          )}

          {content && (

            <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white">

              <div className="px-4 py-3 border-b bg-gray-50 text-sm font-semibold text-gray-700">
                ODT Preview
              </div>

              <div className="overflow-auto p-6 bg-gray-100">

                <div
                  ref={previewRef}
                  className="bg-white p-6 text-sm leading-7 text-black shadow rounded-xl whitespace-pre-wrap"
                >
                  {content}
                </div>

              </div>

            </div>

          )}

          <ProcessButton
            onClick={process}
            loading={loading}
            disabled={!file}
            label="Convert to PDF"
            loadingLabel="Converting ODT..."
          />

        </div>

      )}

    </ToolLayout>
  );
}