import { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';

// Configuration constants
const BRAND = {
  name: 'Swastha Plus',
  parts: [
    { text: 'Swastha', color: 'text-[#10217d]' },
    { text: 'Plus', color: 'text-[#0090ba]' }
  ]
};

const NAV_LINKS = [
  { id: 'services', name: 'Services', href: '#services' },
  { id: 'works', name: 'Works', href: '#works' },
  { id: 'statistic', name: 'Statistic', href: '#statistic' },
  { id: 'client', name: 'Client', href: '#client' },
  { id: 'team', name: 'Our Team', href: '/our-team' },
  { id: 'contact', name: 'Contact', href: '/contact' }
];

const COLORS = {
  primary: '#10217d',
  primaryHover: '#0d1a63',
  secondary: '#0090ba',
  text: '#121212'
};

// Logo Component
const Logo = () => (
  <a 
    href="/" 
    className="flex items-center group"
    aria-label="Swastha Plus Home"
  >
    <h1 className="text-3xl lg:text-[32px] font-bold tracking-wide">
      {BRAND.parts.map((part, index) => (
        <span key={index} className={`${part.color} transition-opacity group-hover:opacity-80`}>
          {part.text}{index < BRAND.parts.length - 1 ? ' ' : ''}
        </span>
      ))}
    </h1>
  </a>
);

// Navigation Links Component
const NavLinks = ({ activeLink, onLinkClick, isMobile = false }) => (
  <ul className={`flex ${isMobile ? 'flex-col space-y-4' : 'gap-8 lg:gap-10'} items-center`}>
    {NAV_LINKS.map((link) => (
      <li key={link.id}>
        <a
          href={link.href}
          onClick={() => onLinkClick(link.id)}
          className={`
            text-lg lg:text-xl font-medium whitespace-nowrap
            transition-all duration-200 hover:text-[#0090ba] 
            relative after:absolute after:bottom-0 after:left-0 after:h-0.5 
            after:w-0 hover:after:w-full after:bg-[#0090ba] 
            after:transition-all after:duration-300
            ${activeLink === link.id 
              ? 'text-[#0090ba] font-semibold' 
              : 'text-[#121212]'
            }
          `}
          aria-current={activeLink === link.id ? 'page' : undefined}
        >
          {link.name}
        </a>
      </li>
    ))}
  </ul>
);

// CTA Button Component
const CTAButton = ({ isMobile = false }) => (
  <button
    onClick={() => console.log('Download initiated')}
    className={`
      bg-[#10217d] text-white font-medium
      flex items-center justify-center gap-2
      px-5 lg:px-6 py-3 rounded-full
      transition-all duration-200
      hover:bg-[#0d1a63] hover:shadow-lg hover:scale-105
      active:scale-95 focus:outline-none focus:ring-4 focus:ring-blue-400/50
      ${isMobile ? 'w-full' : ''}
    `}
    aria-label="Download Swastha Plus application"
  >
    <Download size={18} />
    <span className="text-sm lg:text-base tracking-wide">
      DOWNLOAD NOW
    </span>
  </button>
);

// Mobile Menu Component
const MobileMenu = ({ isOpen, activeLink, onLinkClick, onClose }) => {
  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      
      {/* Menu Panel */}
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white shadow-2xl overflow-y-auto">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <Logo />
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-6 py-8">
            <NavLinks 
              activeLink={activeLink} 
              onLinkClick={(id) => {
                onLinkClick(id);
                onClose();
              }}
              isMobile
            />
          </nav>

          {/* CTA Button */}
          <div className="p-6 border-t">
            <CTAButton isMobile />
          </div>
        </div>
      </div>
    </div>
  );
};

// Main Navbar Component
const Navbar = () => {
  const [activeLink, setActiveLink] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (linkId) => {
    setActiveLink(linkId);
  };

  return (
    <>
           <nav 
        className={`
          fixed top-0 left-0 right-0 bg-white z-40
          transition-shadow duration-300
          ${isScrolled ? 'shadow-md' : 'shadow-none'}
        `}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-full mx-auto px-6 sm:px-10 lg:px-20 xl:px-24 py-4 lg:py-5">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Logo />

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              <NavLinks activeLink={activeLink} onLinkClick={handleLinkClick} />
            </div>

            {/* Desktop CTA Button */}
            <div className="hidden lg:block">
              <CTAButton />
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Open menu"
              aria-expanded={isMobileMenuOpen}
            >
              <Menu size={24} color={COLORS.primary} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        activeLink={activeLink}
        onLinkClick={handleLinkClick}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Spacer to prevent content jump */}
      <div className="h-[72px] lg:h-[88px]" aria-hidden="true" />
    </>
  );
};

export default Navbar;