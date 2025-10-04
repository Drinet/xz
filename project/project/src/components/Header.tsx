import { Link } from 'react-router-dom';

export function Header() {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50 backdrop-blur-sm bg-white/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl font-heading font-bold text-navy">SiteSprint</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/templates" className="text-gray-700 hover:text-teal transition-colors duration-200">
            Templates
          </Link>
          <Link to="/faq" className="text-gray-700 hover:text-teal transition-colors duration-200">
            FAQ
          </Link>
          <a href="mailto:hello@sitesprint.app" className="text-gray-700 hover:text-teal transition-colors duration-200">
            Contact
          </a>
          <Link
            to="/order"
            className="bg-orange text-white px-6 py-2.5 rounded-lg font-medium hover:bg-orange/90 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            Order Now
          </Link>
        </nav>
      </div>
    </header>
  );
}
