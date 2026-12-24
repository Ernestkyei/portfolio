import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import NexaFlowLogo from '../assets/nexaflow-it-enterprise-dark.svg';

const navLinks = [
  'About',
  'Skills',
  'Projects',
  'Education',
  'Experience',
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 py-5"
      style={{
        background:
          'linear-gradient(to bottom, rgba(4,13,26,0.95), transparent)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full flex items-center justify-between">

        {/* Logo */}
        <a href="#about" aria-label="NexaFlow Technologies home" onClick={closeMenu}>
          <img
            src={NexaFlowLogo}
            alt="NexaFlow Technologies"
            className="h-12 w-auto"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="nav-link"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white p-2 hover:text-blue-400 transition-colors"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? (
            <X size={28} />
          ) : (
            <Menu size={28} />
          )}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden absolute top-full left-0 right-0 bg-[#071426]/95 backdrop-blur-xl border-t border-white/10 shadow-xl"
        >
          <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col gap-5">
            {navLinks.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
                className="text-white/80 hover:text-blue-400 text-sm font-medium transition-colors py-2"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
