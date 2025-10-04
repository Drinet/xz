import { Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-6 h-6 text-teal" />
              <span className="text-xl font-heading font-bold text-white">SiteSprint</span>
            </div>
            <p className="text-gray-400 text-sm max-w-md">
              Custom websites built fast — starting at $50. Professional web design delivered in 2–5 days.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-teal transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/templates" className="text-gray-400 hover:text-teal transition-colors text-sm">
                  Templates
                </Link>
              </li>
              <li>
                <Link to="/order" className="text-gray-400 hover:text-teal transition-colors text-sm">
                  Order
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-400 hover:text-teal transition-colors text-sm">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/terms" className="text-gray-400 hover:text-teal transition-colors text-sm">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-400 hover:text-teal transition-colors text-sm">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            © {currentYear} SiteSprint. Custom websites built fast.
          </p>
          <a
            href="mailto:hello@sitesprint.app"
            className="text-gray-400 hover:text-teal transition-colors text-sm"
          >
            hello@sitesprint.app
          </a>
        </div>
      </div>
    </footer>
  );
}
