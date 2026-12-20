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

export default function ExcelToPDF() {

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
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    ];

    if (
      !validTypes.includes(
        selectedFile.type
      )
    ) {

      toast.error(
        'Only XLS & XLSX files supported'
      );

      return;
    }

    setFile(selectedFile);

    setResult(null);

    toast.success(
      'Excel file uploaded'
    );
  };

  const process = async () => {

    if (!file) {

      toast.error(
        'Please upload Excel file'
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

      // SAME BACKEND API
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
        'Excel converted successfully!'
      );

    } catch (error) {

      console.error(error);

      toast.error(
        'Failed to convert Excel'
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
      title="Excel to PDF"
      description="Convert Excel spreadsheets into perfectly formatted PDFs."
      color="green"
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
          message="Excel converted successfully."
        />

      ) : (

        <div className="space-y-6">

          <UploadZone
            multiple={false}
            accept={{
              'application/vnd.ms-excel': ['.xls'],
              'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx']
            }}
            files={[]}
            onFilesAccepted={
              handleFile
            }
            onRemove={() =>
              setFile(null)
            }
            label="Drop Excel File Here"
            sublabel="Only XLS & XLSX files supported"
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

                <div className="w-12 h-12 rounded-2xl bg-green-100 text-green-500 flex items-center justify-center">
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
            loadingLabel="Converting Excel to PDF..."
          />

        </div>

      )}

    </ToolLayout>
  );
}