import { useState } from 'react';
import { Menu, X, Handshake } from 'lucide-react';

interface NavbarProps {
  onNavigate: (page: 'home' | 'partner') => void;
  currentPage: 'home' | 'partner';
}

export default function Navbar({ onNavigate, currentPage }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  const handlePartnerClick = () => {
    setIsMenuOpen(false);
    onNavigate('partner');
  };

  const handleHomeClick = () => {
    setIsMenuOpen(false);
    onNavigate('home');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 sm:py-3">
        <div className="flex items-center justify-between">
          <a href="#home" className="flex items-center group">
            <img
              src="/zyqora-logo-.png"
              alt="Zyqora"
              className="h-14 sm:h-16 w-auto object-contain transition-transform group-hover:scale-105"
            />
          </a>

          {/* Desktop Menu */}
          <div className="hidden xl:flex items-center gap-6 lg:gap-8">
            <a href="#home" onClick={handleHomeClick} className={`transition-colors ${currentPage === 'home' ? 'text-white' : 'text-gray-300 hover:text-white'}`}>Home</a>
            <a href="#features" onClick={handleHomeClick} className="text-gray-300 hover:text-white transition-colors">Features</a>
            <a href="#official-api" onClick={handleHomeClick} className="text-gray-300 hover:text-white transition-colors">Official API</a>
            <a href="#pricing" onClick={handleHomeClick} className="text-gray-300 hover:text-white transition-colors">Pricing</a>
            <a href="#download" onClick={handleHomeClick} className="text-gray-300 hover:text-white transition-colors">Download</a>
            <a href="#contact" onClick={handleHomeClick} className="text-gray-300 hover:text-white transition-colors">Contact</a>
            <button
              onClick={handlePartnerClick}
              className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all group border ${
                currentPage === 'partner'
                  ? 'border-cyan-400 text-cyan-400 bg-cyan-400/10'
                  : 'border-cyan-500/50 text-cyan-300 hover:border-cyan-400 hover:text-cyan-400 hover:bg-cyan-400/8'
              }`}
            >
              {/* subtle inner glow on hover */}
              <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/0 to-violet-500/0 group-hover:from-cyan-500/10 group-hover:to-violet-500/10 transition-all duration-300" />
              <Handshake className="relative w-3.5 h-3.5" />
              <span className="relative">Become a Partner</span>
              {/* live dot */}
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-cyan-400" />
              </span>
            </button>

            <a href="#download" className="relative group px-4 lg:px-6 py-2.5 rounded-lg overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-violet-500 opacity-100 group-hover:opacity-90 transition-opacity"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-violet-500 blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <span className="relative text-white font-semibold text-sm lg:text-base">Download Software</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="xl:hidden p-2 text-white"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`xl:hidden overflow-hidden transition-all duration-300 ${
            isMenuOpen ? 'max-h-[32rem] opacity-100 mt-4' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="flex flex-col gap-4 py-4 border-t border-white/10">
            <a
              href="#home"
              onClick={handleLinkClick}
              className="text-gray-300 hover:text-white transition-colors px-2 py-2"
            >
              Home
            </a>
            <a
              href="#features"
              onClick={handleLinkClick}
              className="text-gray-300 hover:text-white transition-colors px-2 py-2"
            >
              Features
            </a>
            <a
              href="#official-api"
              onClick={handleLinkClick}
              className="text-gray-300 hover:text-white transition-colors px-2 py-2"
            >
              Official API
            </a>
            <a
              href="#pricing"
              onClick={handleLinkClick}
              className="text-gray-300 hover:text-white transition-colors px-2 py-2"
            >
              Pricing
            </a>
            <a
              href="#download"
              onClick={handleLinkClick}
              className="text-gray-300 hover:text-white transition-colors px-2 py-2"
            >
              Download
            </a>
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="text-gray-300 hover:text-white transition-colors px-2 py-2"
            >
              Contact
            </a>
            <button
              onClick={handlePartnerClick}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border font-semibold text-sm transition-all group ${
                currentPage === 'partner'
                  ? 'border-cyan-400 text-cyan-400 bg-cyan-400/10'
                  : 'border-cyan-500/50 text-cyan-300 hover:border-cyan-400 hover:text-cyan-400 hover:bg-cyan-400/8'
              }`}
            >
              <Handshake className="w-3.5 h-3.5" />
              <span>Become a Partner</span>
              <span className="flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-1.5 w-1.5 rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-cyan-400" />
              </span>
            </button>

            <a
              href="#download"
              onClick={handleLinkClick}
              className="relative group px-6 py-3 rounded-lg overflow-hidden mt-2"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-violet-500"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-violet-500 blur-lg opacity-50"></div>
              <span className="relative text-white font-semibold text-center block">Download Software</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
