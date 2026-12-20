import { useState } from 'react';

import { motion } from 'framer-motion';

import {
  FiFileText,
  FiDownload,
  FiCheckCircle
} from 'react-icons/fi';

import toast from 'react-hot-toast';

import ToolLayout from '../../components/ToolLayout';
import UploadZone from '../../components/UploadZone';
import ProcessButton from '../../components/ProcessButton';
import SuccessResult from '../../components/SuccessResult';

import {
  downloadBlob,
  formatFileSize
} from '../../utils/pdfTools';

export default function WordToPDF() {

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

    const selectedFile = files[0];

    const validTypes = [
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];

    if (
      !validTypes.includes(
        selectedFile.type
      )
    ) {

      toast.error(
        'Only DOC & DOCX supported'
      );

      return;
    }

    setFile(selectedFile);

    setResult(null);

    toast.success(
      'Word file uploaded'
    );
  };

  const process = async () => {

    if (!file) {

      toast.error(
        'Please upload Word file'
      );

      return;
    }

    setLoading(true);

    try {

      const formData =
        new FormData();

      formData.append(
        'file',
        file
      );

      const response =
        await fetch(
          'http://localhost:5000/convert-word-to-pdf',
          {
            method: 'POST',
            body: formData
          }
        );

      if (!response.ok) {

        throw new Error(
          'Conversion failed'
        );
      }

      const blob =
        await response.blob();

      setResult(blob);

      toast.success(
        'Perfect PDF generated!'
      );

    } catch (error) {

      console.error(error);

      toast.error(
        'Failed to convert'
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
      title="Word to PDF"
      description="Convert Word files into perfectly formatted PDFs."
      color="blue"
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
          message="Word converted successfully."
        />

      ) : (

        <div className="space-y-6">

          <UploadZone
            multiple={false}
            accept={{
              'application/msword': ['.doc'],
              'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
            }}
            files={[]}
            onFilesAccepted={
              handleFile
            }
            onRemove={() =>
              setFile(null)
            }
            label="Drop Word File Here"
            sublabel="Only DOC & DOCX supported"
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
            label="Convert to PDF"
            loadingLabel="Creating Perfect PDF..."
          />

        </div>

      )}

    </ToolLayout>
  );
}