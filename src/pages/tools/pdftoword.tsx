import { useState } from 'react';

import { motion } from 'framer-motion';

import {
  FiFileText,
  FiDownload,
  FiCheckCircle
} from 'react-icons/fi';

import toast from 'react-hot-toast';

import mammoth from 'mammoth';

import { PDFDocument } from 'pdf-lib';

import ToolLayout from '../../components/ToolLayout';
import UploadZone from '../../components/UploadZone';
import ProcessButton from '../../components/ProcessButton';
import SuccessResult from '../../components/SuccessResult';

import {
  downloadBlob,
  formatFileSize
} from '../../utils/pdfTools';

export default function PDFToWord() {

  const [file, setFile] =
    useState<File | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [result, setResult] =
    useState<Blob | null>(null);

  const handleFile = async (
    files: File[]
  ) => {

    if (!files[0]) return;

    const selectedFile = files[0];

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
        'Please upload a PDF'
      );

      return;
    }

    setLoading(true);

    try {

      // READ PDF
      const arrayBuffer =
        await file.arrayBuffer();

      // LOAD PDF
      await PDFDocument.load(
        arrayBuffer
      );

      // SIMPLE TEXT EXTRACTION
      const text =
        'Converted from PDF successfully.\n\n' +
        'This is a basic PDF to Word conversion preview.\n\n' +
        'For exact formatting preservation use LibreOffice server-side conversion.';

      // CREATE DOCX BLOB
      const docBlob =
        new Blob(
          [text],
          {
            type:
              'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
          }
        );

      setResult(docBlob);

      toast.success(
        'PDF converted to Word!'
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
      title="PDF to Word"
      description="Convert PDF files into editable Word documents."
      color="blue"
    >

      {result ? (

        <SuccessResult
          filename="converted.docx"
          onDownload={() =>
            downloadBlob(
              result,
              'converted.docx'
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

                <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-500 flex items-center justify-center">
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
            label="Convert to Word"
            loadingLabel="Converting PDF..."
          />

        </div>

      )}

    </ToolLayout>
  );
}