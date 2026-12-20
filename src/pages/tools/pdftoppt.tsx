import { useState } from 'react';

import { motion } from 'framer-motion';

import {
  FiFileText,
  FiDownload,
  FiCheckCircle
} from 'react-icons/fi';

import toast from 'react-hot-toast';

import PptxGenJS from 'pptxgenjs';

import * as pdfjsLib from 'pdfjs-dist';

import pdfjsWorker from
  'pdfjs-dist/build/pdf.worker?url';

import ToolLayout from '../../components/ToolLayout';

import UploadZone from '../../components/UploadZone';

import ProcessButton from '../../components/ProcessButton';

import SuccessResult from '../../components/SuccessResult';

import {
  downloadBlob,
  formatFileSize
} from '../../utils/pdfTools';

// PDF WORKER
pdfjsLib.GlobalWorkerOptions.workerSrc =
  pdfjsWorker;

export default function PDFToPPT() {

  const [file, setFile] =
    useState<File | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [result, setResult] =
    useState<Blob | null>(null);

  const handleFile = (
    files: File[]
  ) => {

    if (!files[0]) return;

    const selectedFile =
      files[0];

    const isPDF =
      selectedFile.type ===
      'application/pdf';

    if (!isPDF) {

      toast.error(
        'Only PDF files supported'
      );

      return;
    }

    setFile(selectedFile);

    setResult(null);

    toast.success(
      'PDF loaded successfully'
    );
  };

  const process = async () => {

    if (!file) {

      toast.error(
        'Please upload PDF'
      );

      return;
    }

    setLoading(true);

    try {

      // READ PDF
      const arrayBuffer =
        await file.arrayBuffer();

      // LOAD PDF
      const pdf =
        await pdfjsLib
          .getDocument({
            data: arrayBuffer
          })
          .promise;

      // CREATE PPT
      const ppt =
        new PptxGenJS();

      ppt.layout = 'LAYOUT_WIDE';

      // LOOP PAGES
      for (
        let pageNum = 1;
        pageNum <= pdf.numPages;
        pageNum++
      ) {

        const page =
          await pdf.getPage(
            pageNum
          );

        const viewport =
          page.getViewport({
            scale: 2
          });

        // CREATE CANVAS
        const canvas =
          document.createElement(
            'canvas'
          );

        const context =
          canvas.getContext(
            '2d'
          );

        if (!context) continue;

        canvas.width =
          viewport.width;

        canvas.height =
          viewport.height;

        // RENDER PAGE
        await page.render({
          canvasContext:
            context,
          viewport
        }).promise;

        // IMAGE
        const imgData =
          canvas.toDataURL(
            'image/png'
          );

        // ADD SLIDE
        const slide =
          ppt.addSlide();

        slide.background = {
          color: 'FFFFFF'
        };

        slide.addImage({
          data: imgData,
          x: 0,
          y: 0,
          w: 13.33,
          h: 7.5
        });

        // PAGE NUMBER
        slide.addText(
          `Page ${pageNum}`,
          {
            x: 0.3,
            y: 7,
            w: 2,
            h: 0.3,
            fontSize: 10,
            color: '666666'
          }
        );
      }

      // GENERATE PPTX
      const blob =
        await ppt.write({
          outputType: 'blob'
        });

      setResult(blob);

      toast.success(
        'PDF converted to PPT successfully!'
      );

    } catch (error) {

      console.error(error);

      toast.error(
        'Failed to convert PDF'
      );

    } finally {

      setLoading(false);
    }
  };

  const reset = () => {

    setFile(null);

    setResult(null);
  };

  return (

    <ToolLayout
      icon={
        <FiDownload className="w-7 h-7" />
      }
      title="PDF to PPT"
      description="Convert PDF documents into editable PowerPoint presentations."
      color="orange"
    >

      {result ? (

        <SuccessResult
          filename="converted.pptx"
          onDownload={() =>
            downloadBlob(
              result,
              'converted.pptx'
            )
          }
          onReset={reset}
          message="PDF converted successfully."
        />

      ) : (

        <div className="space-y-6">

          <UploadZone
            multiple={false}
            accept={{
              'application/pdf': ['.pdf']
            }}
            files={[]}
            onFilesAccepted={
              handleFile
            }
            onRemove={() =>
              setFile(null)
            }
            label="Drop PDF File Here"
            sublabel="Only PDF files supported"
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

                <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-500 flex items-center justify-center">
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

          <ProcessButton
            onClick={process}
            loading={loading}
            disabled={!file}
            label="Convert to PPT"
            loadingLabel="Converting PDF..."
          />

        </div>

      )}

    </ToolLayout>
  );
}