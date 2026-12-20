import { motion } from 'framer-motion';
import Layout from '../layouts/Layout';
import ToolCard from '../components/ToolCard';
import { FiDownload } from 'react-icons/fi';
import { FiGrid } from 'react-icons/fi';
import { FiCode } from 'react-icons/fi';
import { FiType } from 'react-icons/fi';

import {
  FiLayers,
  FiScissors,
  FiMinimize2,
  FiImage,
  FiFileText,
  FiRotateCw,
  FiDroplet,
  FiUnlock,
  FiTrash2,
  
} from 'react-icons/fi';

const tools = [
  {
    href: '/merge-pdf',
    icon: <FiLayers className="w-5 h-5" />,
    title: 'Merge PDF',
    description: 'Combine multiple PDF files into a single document in any order.',
    color: 'red'
  },
  {
    href: '/split-pdf',
    icon: <FiScissors className="w-5 h-5" />,
    title: 'Split PDF',
    description: 'Extract specific pages or split into multiple separate files.',
    color: 'blue'
  },
  {
    href: '/compress-pdf',
    icon: <FiMinimize2 className="w-5 h-5" />,
    title: 'Compress PDF',
    description: 'Reduce PDF file size while preserving document quality.',
    color: 'green'
  },
  {
    href: '/jpg-to-pdf',
    icon: <FiImage className="w-5 h-5" />,
    title: 'JPG to PDF',
    description: 'Turn JPG, PNG, and other images into a PDF document.',
    color: 'amber'
  },
  {
    href: '/pdf-to-jpg',
    icon: <FiFileText className="w-5 h-5" />,
    title: 'PDF to JPG',
    description: 'Convert every PDF page into a high-resolution image.',
    color: 'cyan'
  },
  {
    href: '/rotate-pdf',
    icon: <FiRotateCw className="w-5 h-5" />,
    title: 'Rotate PDF',
    description: 'Fix page orientation by rotating pages 90, 180, or 270 degrees.',
    color: 'rose'
  },

  {
    href: '/watermark-pdf',
    icon: <FiDroplet className="w-5 h-5" />,
    title: 'Watermark PDF',
    description: 'Add text watermarks to protect or brand your documents.',
    color: 'teal'
  },
  {
    href: '/unlock-pdf',
    icon: <FiUnlock className="w-5 h-5" />,
    title: 'Unlock PDF',
    description: 'Remove password protection when you know the password.',
    color: 'orange'
  },

  // REMOVE PDF PAGES
  {
    href: '/remove-pdf-pages',
    icon: <FiTrash2 className="w-5 h-5" />,
    title: 'Remove PDF Pages',
    description: 'Delete unwanted pages from your PDF document easily.',
    color: 'red'
  },
    {
  href: '/extract-pdf',
  icon: <FiDownload className="w-5 h-5" />,
  title: 'Extract PDF',
  description: 'Extract selected pages from a PDF into a new separate document.',
  color: 'blue'
 },
 {
  href: '/organize-pdf',
  icon: <FiGrid className="w-5 h-5" />,
  title: 'Organize PDF',
  description: 'Reorder, arrange, and remove PDF pages visually.',
  color: 'red'
},
{
  href: '/word-to-pdf',
  icon: <FiFileText className="w-5 h-5" />,
  title: 'Word to PDF',
  description: 'Convert DOCX Word documents into high-quality PDF files.',
  color: 'blue'
},
{
  href: '/excel-to-pdf',
  icon: <FiFileText className="w-5 h-5" />,
  title: 'Excel to PDF',
  description: 'Convert XLS & XLSX Excel spreadsheets into high-quality PDF files.',
  color: 'green'
},
{
  href: '/ppt-to-pdf',
  icon: <FiFileText className="w-5 h-5" />,
  title: 'PPT to PDF',
  description: 'Convert PPT & PPTX PowerPoint presentations into high-quality PDF files.',
  color: 'orange'
},
{
  href: '/html-to-pdf',
  icon: <FiCode className="w-5 h-5" />,
  title: 'HTML to PDF',
  description: 'Convert HTML web pages and files into high-quality PDF documents.',
  color: 'purple'
},
{
  href: '/rtf-to-pdf',
  icon: <FiFileText className="w-5 h-5" />,
  title: 'RTF to PDF',
  description: 'Convert RTF rich text documents into high-quality PDF files.',
  color: 'emerald'
},
{
  href: '/odt-to-pdf',
  icon: <FiFileText className="w-5 h-5" />,
  title: 'ODT to PDF',
  description: 'Convert ODT OpenDocument text files into high-quality PDF documents.',
  color: 'violet'
},
{
  href: '/pdf-to-word',
  icon: <FiFileText className="w-5 h-5" />,
  title: 'PDF to Word',
  description: 'Convert PDF documents into editable Word DOCX files.',
  color: 'blue'
},
{
  href: '/pdf-to-excel',
  icon: <FiFileText className="w-5 h-5" />,
  title: 'PDF to Excel',
  description: 'Convert PDF tables into editable Excel XLSX spreadsheets.',
  color: 'green'
},
{
  href: '/pdf-to-ppt',
  icon: <FiFileText className="w-5 h-5" />,
  title: 'PDF to PPT',
  description: 'Convert PDF documents into editable PowerPoint PPTX presentations.',
  color: 'orange'
},
];

export default function AllTools() {
  return (
    <Layout>
      <div className="pt-24 pb-16 min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-14"
          >
            <span className="text-red-500 font-semibold text-sm uppercase tracking-widest">
              All Tools
            </span>

            <h1 className="text-4xl font-black text-gray-900 mt-2 mb-3">
              PDF Tools
            </h1>

            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Every tool you need. Free, fast, and privacy-first.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {tools.map((tool, i) => (
              <motion.div
                key={tool.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <ToolCard {...tool} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}