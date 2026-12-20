import { Link } from 'react-router-dom';
import { FiTwitter, FiGithub, FiLinkedin, FiShield, FiZap } from 'react-icons/fi';

const toolLinks = [
  { label: 'Merge PDF', href: '/merge-pdf' },
  { label: 'Split PDF', href: '/split-pdf' },
  { label: 'Compress PDF', href: '/compress-pdf' },
  { label: 'JPG to PDF', href: '/jpg-to-pdf' },
  { label: 'PDF to JPG', href: '/pdf-to-jpg' },
  { label: 'Rotate PDF', href: '/rotate-pdf' },
  { label: 'Watermark PDF', href: '/watermark-pdf' },
  { label: 'Unlock PDF', href: '/unlock-pdf' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">P</span>
              </div>
              <span className="font-bold text-white text-lg">PDF<span className="text-red-500">Pro</span></span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed mb-5">
              The fastest, most private PDF toolkit on the web. No signup required. Files never stored.
            </p>
            <div className="flex items-center gap-2 bg-gray-900 rounded-lg px-3 py-2.5 border border-gray-800 w-fit">
              <FiShield className="w-4 h-4 text-green-400" />
              <span className="text-xs text-gray-400">Privacy-first. Files auto-delete.</span>
            </div>
          </div>

          {/* Tools */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-4">PDF Tools</h4>
            <ul className="space-y-2.5">
              {toolLinks.map(t => (
                <li key={t.href}>
                  <Link to={t.href} className="text-sm text-gray-500 hover:text-white transition-colors">{t.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Company</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'About', href: '/about' },
                { label: 'Pricing', href: '/pricing' },
                { label: 'Contact', href: '/contact' },
                { label: 'All Tools', href: '/tools' },
              ].map(l => (
                <li key={l.href}>
                  <Link to={l.href} className="text-sm text-gray-500 hover:text-white transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Legal</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Privacy Policy', href: '/privacy' },
                { label: 'Terms & Conditions', href: '/terms' },
              ].map(l => (
                <li key={l.href}>
                  <Link to={l.href} className="text-sm text-gray-500 hover:text-white transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h4 className="font-semibold text-white text-sm mb-3">Security</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <FiShield className="w-3.5 h-3.5 text-green-400" />
                  <span className="text-xs text-gray-500">256-bit SSL encryption</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiZap className="w-3.5 h-3.5 text-yellow-400" />
                  <span className="text-xs text-gray-500">Instant file deletion</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">&copy; {new Date().getFullYear()} PDFPro. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-gray-600 hover:text-white transition-colors"><FiTwitter className="w-4 h-4" /></a>
            <a href="#" className="text-gray-600 hover:text-white transition-colors"><FiGithub className="w-4 h-4" /></a>
            <a href="#" className="text-gray-600 hover:text-white transition-colors"><FiLinkedin className="w-4 h-4" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
