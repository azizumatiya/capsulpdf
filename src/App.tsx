import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';

import Home from './pages/Home';
import AllTools from './pages/AllTools';
import MergePDF from './pages/tools/MergePDF';
import SplitPDF from './pages/tools/SplitPDF';
import CompressPDF from './pages/tools/CompressPDF';
import JpgToPDF from './pages/tools/JpgToPDF';
import PdfToJpg from './pages/tools/PdfToJpg';
import RotatePDF from './pages/tools/RotatePDF';
import WatermarkPDF from './pages/tools/WatermarkPDF';
import UnlockPDF from './pages/tools/UnlockPDF';
import RemovePDFPage from './pages/tools/removepdfpage';
import WordToPDF from './pages/tools/WordToPDF';
import ExcelToPDF from './pages/tools/exceltopdf';
import PPTToPDF from './pages/tools/ppttopdf';
import HTMLToPDF from './pages/tools/htmltopdf';
import TextToPDF from './pages/tools/texttopdf';
import ExtractPDF from './pages/tools/extractpdf';
import RTFToPDF from './pages/tools/rtftopdf';
import ODTToPDF from './pages/tools/odttopdf';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/Dashboard';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import NotFound from './pages/NotFound';
import OrganizePDF from './pages/tools/organizepdf';
import PDFToWord from './pages/tools/pdftoword';
import PDFToExcel from './pages/tools/pdftoexel';
import PDFToPPT from './pages/tools/pdftoppt';
// import ODTToPDF from './pages/tools/odttopdf';
// import TextToPDF from './pages/tools/texttopdf';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              borderRadius: '12px',
              background: '#1a1a1a',
              color: '#fff',
              fontSize: '14px',
              fontWeight: '500',
              padding: '12px 16px',
            },
            success: {
              iconTheme: { primary: '#22c55e', secondary: '#fff' },
            },
            error: {
              iconTheme: { primary: '#ef4444', secondary: '#fff' },
            },
          }}
        />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tools" element={<AllTools />} />
          <Route path="/merge-pdf" element={<MergePDF />} />
          <Route path="/split-pdf" element={<SplitPDF />} />
          <Route path="/compress-pdf" element={<CompressPDF />} />
          <Route path="/jpg-to-pdf" element={<JpgToPDF />} />
          <Route path="/pdf-to-jpg" element={<PdfToJpg />} />
          <Route path="/rotate-pdf" element={<RotatePDF />} />
          <Route path="/watermark-pdf" element={<WatermarkPDF />} />
          <Route path="/unlock-pdf" element={<UnlockPDF />} />
          <Route path="/remove-pdf-pages" element={<RemovePDFPage />} />
          <Route path="/extract-pdf" element={<ExtractPDF />} />
          <Route path="/organize-pdf" element={<OrganizePDF />} />
          <Route path="/word-to-pdf" element={<WordToPDF />} />
          <Route path="/excel-to-pdf" element={<ExcelToPDF />} />
          <Route path="/ppt-to-pdf" element={<PPTToPDF />} />
          <Route path="/html-to-pdf" element={<HTMLToPDF />} />
          <Route path="/text-to-pdf" element={<TextToPDF />} /> 
          <Route path="/rtf-to-pdf" element={<RTFToPDF />} />   
          <Route path="/odt-to-pdf" element={<ODTToPDF />} />
          <Route path="/pdf-to-word" element={<PDFToWord />} />
          <Route path="/pdf-to-excel" element={<PDFToExcel />} />
          <Route path="/pdf-to-ppt" element={<PDFToPPT />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
