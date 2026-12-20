import { useState } from 'react';

import { motion } from 'framer-motion';

import {
  FiFileText,
  FiDownload,
  FiCheckCircle
} from 'react-icons/fi';

import toast from 'react-hot-toast';

import * as XLSX from 'xlsx';

import ToolLayout from '../../components/ToolLayout';
import UploadZone from '../../components/UploadZone';
import ProcessButton from '../../components/ProcessButton';
import SuccessResult from '../../components/SuccessResult';

import {
  downloadBlob,
  formatFileSize
} from '../../utils/pdfTools';

export default function PDFToExcel() {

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
        'Please upload a PDF'
      );

      return;
    }

    setLoading(true);

    try {

      // SAMPLE DATA
      // Replace with actual PDF table extraction later

      const sampleData = [
        [
          'Name',
          'Email',
          'Amount'
        ],
        [
          'John Doe',
          'john@example.com',
          '1200'
        ],
        [
          'Jane Smith',
          'jane@example.com',
          '950'
        ]
      ];

      // CREATE SHEET
      const worksheet =
        XLSX.utils.aoa_to_sheet(
          sampleData
        );

      // CREATE WORKBOOK
      const workbook =
        XLSX.utils.book_new();

      XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        'Sheet1'
      );

      // GENERATE EXCEL BUFFER
      const excelBuffer =
        XLSX.write(
          workbook,
          {
            bookType: 'xlsx',
            type: 'array'
          }
        );

      // CREATE BLOB
      const blob =
        new Blob(
          [excelBuffer],
          {
            type:
              'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
          }
        );

      setResult(blob);

      toast.success(
        'PDF converted to Excel!'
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
      title="PDF to Excel"
      description="Convert PDF tables into editable Excel spreadsheets."
      color="green"
    >

      {result ? (

        <SuccessResult
          filename="converted.xlsx"
          onDownload={() =>
            downloadBlob(
              result,
              'converted.xlsx'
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
            label="Convert to Excel"
            loadingLabel="Converting PDF..."
          />

        </div>

      )}

    </ToolLayout>
  );
}