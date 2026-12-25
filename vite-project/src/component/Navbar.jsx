import React, { useState } from 'react';
import logo from '../assets/logo.png';
import {
  FaPhone,
  FaEnvelope,
  FaFacebookF,
  FaWhatsapp,
  FaLinkedinIn,
  FaInstagram,
  FaTiktok
} from 'react-icons/fa';
import { HashLink } from 'react-router-hash-link';

const Navbar = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { label: 'Home', href: '/#home' },
    { label: 'About', href: '/#about' },
    { label: 'Services', href: '/#ourservices' },
    { label: 'Projects', href: '/#projects' },
    { label: 'Team', href: '/#Team' },
    { label: 'Contact', href: '/#contact' },
    { label: 'FAQ', href: '/#faq' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 glass-nav shadow-sm">
      {/* Top Info Bar */}
      <div className="bg-slate-900 border-b border-white/5 hidden lg:flex items-center px-8 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-white relative h-[40px]">
        {/* Centered Phone & Email */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-8">
          <a href="tel:+9779709848068" className="group flex items-center gap-2">
            <FaPhone className="text-cyan-400 group-hover:scale-110 transition-transform" />
            <span className="opacity-80 group-hover:opacity-100 transition-opacity">+977 9709848068</span>
          </a>
          <div className="w-px h-3 bg-white/20"></div>
          <a href="mailto:homebizzeng@gmail.com" className="group flex items-center gap-2">
            <FaEnvelope className="text-cyan-400 group-hover:scale-110 transition-transform" />
            <span className="opacity-80 group-hover:opacity-100 transition-opacity">homebizzeng@gmail.com</span>
          </a>
        </div>

        {/* Right: Social Icons */}
        <div className="ml-auto flex items-center gap-5 text-sm">
          {[
            { Icon: FaFacebookF, href: "https://www.facebook.com/share/19i8F9CGmT/" },
            { Icon: FaInstagram, href: "https://www.instagram.com/homebizzengineering?igsh=ZTlhNnlzcnkyeDV2" },
            { Icon: FaTiktok, href: "https://www.tiktok.com/@homebizz_engineering?_t=ZS-8yhN4oCS9ie&_r=1" },
            { Icon: FaWhatsapp, href: "https://wa.me/9709848068" }
          ].map((social, i) => (
            <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
              <social.Icon />
            </a>
          ))}
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="flex h-[70px] items-center justify-between px-5 md:px-8 xl:px-12">
        <HashLink smooth to="/#home" aria-label="Homebizz Engineering home" className="flex h-[45px] w-[120px] items-center">
          <img src={logo} alt="Homebizz Engineering" className="h-auto w-[100px]" />
        </HashLink>

        {/* Desktop Menu */}
        <div className="hidden flex-1 items-center justify-center gap-4 lg:flex xl:gap-7">
          {navLinks.map((link, idx) => (
            <HashLink
              key={idx}
              smooth
              to={link.href}
              className="group relative"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-700 transition-colors duration-300 group-hover:text-cyan-800">
                {link.label}
              </span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-500 transition-all duration-500 group-hover:w-full"></span>
              {/* Subtle Dot Indicator for high-end feel */}
              <span className="absolute -top-1 -right-1 w-1 h-1 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 scale-0 group-hover:scale-100"></span>
            </HashLink>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <HashLink smooth to="/#contact" className="btn-cyan-elegant !min-h-11 !px-5 !text-xs uppercase tracking-[0.1em]">
            Contact Us
          </HashLink>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMobileMenuOpen}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 focus:outline-none lg:hidden"
          onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className={`w-6 h-0.5 bg-slate-900 transition-all ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : 'bg-cyan-600'}`}></span>
          <span className={`w-6 h-0.5 bg-slate-900 transition-all ${isMobileMenuOpen ? 'opacity-0' : 'bg-slate-900'}`}></span>
          <span className={`w-6 h-0.5 bg-slate-900 transition-all ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : 'bg-cyan-600'}`}></span>
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      <div className={`overflow-hidden transition-all duration-500 lg:hidden bg-white/95 backdrop-blur-xl ${isMobileMenuOpen ? 'max-h-screen border-t' : 'max-h-0'}`}>
        <div className="p-8 flex flex-col gap-6 text-center">
          {navLinks.map((link, idx) => (
            <HashLink
              key={idx}
              smooth
              to={link.href}
              onClick={handleLinkClick}
              className="text-lg font-black text-slate-800 hover:text-cyan-600 transition-colors uppercase tracking-[0.05em]"
            >
              {link.label}
            </HashLink>
          ))}
          <HashLink smooth to="/#contact" onClick={handleLinkClick} className="btn-cyan-elegant w-full !py-4 uppercase tracking-[0.12em]">
            Get Started
          </HashLink>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
