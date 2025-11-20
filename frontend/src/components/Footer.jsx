import { Phone, Mail, Linkedin, Twitter, Facebook, MapPin } from 'lucide-react';

// Configuration constants
const BRAND = {
  name: 'Swastha Plus',
  description: 'Your trusted partner in healthcare. Making medical services accessible, affordable, and convenient for everyone.',
  parts: [
    { text: 'Swastha', color: 'text-white' },
    { text: 'Plus', color: 'text-[#0090ba]' }
  ]
};

const PAGE_LINKS = [
  { id: 'home', name: 'Home', href: '#home' },
  { id: 'services', name: 'Services', href: '#services' },
  { id: 'works', name: 'Works', href: '#works' },
  { id: 'team', name: 'Our Team', href: '#team' },
  { id: 'contact', name: 'Contact', href: '#contact' }
];

const CONTACT_INFO = [
  {
    id: 'phone',
    icon: Phone,
    text: '123456789089',
    href: 'tel:+123456789089',
    ariaLabel: 'Call us at 123456789089'
  },
  {
    id: 'email',
    icon: Mail,
    text: 'info@swasthaplus.com',
    href: 'mailto:info@swasthaplus.com',
    ariaLabel: 'Email us at info@swasthaplus.com'
  },
  {
    id: 'address',
    icon: MapPin,
    text: 'Kathmandu, Nepal',
    href: null,
    ariaLabel: 'Our location in Kathmandu, Nepal'
  }
];

const SOCIAL_LINKS = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: Linkedin,
    color: '#0077B5',
    hoverColor: '#005885'
  },
  {
    id: 'twitter',
    name: 'Twitter',
    href: 'https://twitter.com',
    icon: Twitter,
    color: '#1DA1F2',
    hoverColor: '#0d8bd9'
  },
  {
    id: 'facebook',
    name: 'Facebook',
    href: 'https://facebook.com',
    icon: Facebook,
    color: '#1877F2',
    hoverColor: '#0c5dbf'
  }
];

// Logo Component
const FooterLogo = () => (
  <a 
    href="#home" 
    className="inline-block mb-6 group"
    aria-label="Swastha Plus Home"
  >
    <h2 className="text-3xl lg:text-[32px] font-bold tracking-wide">
      {BRAND.parts.map((part, index) => (
        <span 
          key={index} 
          className={`${part.color} transition-opacity group-hover:opacity-80`}
        >
          {part.text}{index < BRAND.parts.length - 1 ? ' ' : ''}
        </span>
      ))}
    </h2>
  </a>
);

// Quick Links Component
const QuickLinks = () => (
  <nav aria-labelledby="footer-links-heading">
    <h3 
      id="footer-links-heading"
      className="font-bold text-xl lg:text-[25px] text-white mb-6"
    >
      Quick Links
    </h3>
    <ul className="space-y-3">
      {PAGE_LINKS.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            className="text-base lg:text-lg text-white/90 hover:text-[#0090ba] transition-all duration-200 inline-flex items-center group"
          >
            <span className="relative">
              {link.name}
              <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#0090ba] transition-all duration-300 group-hover:w-full" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  </nav>
);

// Contact Info Component
const ContactInfo = () => (
  <div>
    <h3 
      id="footer-contact-heading"
      className="font-bold text-xl lg:text-[25px] text-white mb-6"
    >
      Contact Us
    </h3>
    <address className="not-italic space-y-4 mb-8">
      {CONTACT_INFO.map((contact) => {
        const Icon = contact.icon;
        const isClickable = contact.href !== null;
        
        const content = (
          <>
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#0090ba]/10 group-hover:bg-[#0090ba]/20 transition-colors">
              <Icon className="w-5 h-5 text-[#0090ba]" aria-hidden="true" />
            </div>
            <span className="text-base lg:text-lg text-white/90 group-hover:text-[#0090ba] transition-colors">
              {contact.text}
            </span>
          </>
        );

        return isClickable ? (
          <a
            key={contact.id}
            href={contact.href}
            aria-label={contact.ariaLabel}
            className="flex items-center gap-4 group"
          >
            {content}
          </a>
        ) : (
          <div 
            key={contact.id}
            className="flex items-center gap-4 group"
            aria-label={contact.ariaLabel}
          >
            {content}
          </div>
        );
      })}
    </address>

    {/* Social Media Icons */}
    <div>
      <h4 className="text-sm font-semibold text-white/70 mb-4 uppercase tracking-wider">
        Follow Us
      </h4>
      <div className="flex gap-3" role="list" aria-label="Social media links">
        {SOCIAL_LINKS.map((social) => {
          const Icon = social.icon;
          return (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit our ${social.name} page`}
              className="group flex items-center justify-center w-11 h-11 rounded-lg transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50"
              style={{ backgroundColor: social.color }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = social.hoverColor}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = social.color}
            >
              <Icon className="w-5 h-5 text-white" aria-hidden="true" />
            </a>
          );
        })}
      </div>
    </div>
  </div>
);

// Copyright Component
const Copyright = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <div className="text-center pt-8 border-t border-white/10">
      <p className="text-sm lg:text-base text-white/70">
        © {currentYear} {BRAND.name}. All rights reserved.
      </p>
      <div className="flex items-center justify-center gap-4 mt-3 text-xs lg:text-sm text-white/50">
        <a 
          href="#privacy" 
          className="hover:text-[#0090ba] transition-colors"
        >
          Privacy Policy
        </a>
        <span>•</span>
        <a 
          href="#terms" 
          className="hover:text-[#0090ba] transition-colors"
        >
          Terms of Service
        </a>
      </div>
    </div>
  );
};

// Main Footer Component
const Footer = () => {
  return (
    <footer 
      className="relative bg-slate-900 mt-20"
      role="contentinfo"
      aria-label="Site footer"
    >
      {/* Main Footer Content */}
      <div className="max-w-full mx-auto px-6 sm:px-10 lg:px-20 xl:px-24 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Column 1 - Brand */}
          <div className="md:col-span-2 lg:col-span-1">
            <FooterLogo />
            <p className="text-base lg:text-lg text-white/80 leading-relaxed max-w-md">
              {BRAND.description}
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <QuickLinks />
          </div>

          {/* Column 3 - Contact */}
          <div>
            <ContactInfo />
          </div>
        </div>

        {/* Copyright Section */}
        <Copyright />
      </div>
    </footer>
  );
};

export default Footer;