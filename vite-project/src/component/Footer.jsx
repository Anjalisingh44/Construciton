import React from 'react';
import {
  FaFacebookF, FaInstagram, FaWhatsapp, FaTiktok, FaPhone,
  FaEnvelope
} from 'react-icons/fa';
import logo from '../assets/logo.png'
import { IoLocationSharp } from "react-icons/io5";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-slate-800 bg-slate-900 pt-16 pb-8 text-white md:pt-20">
      {/* Structural Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 md:px-8 xl:px-12">
        <div className="mb-16 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-5">

          {/* Identity Column */}
          <div className="space-y-6 md:col-span-2 lg:col-span-3">
            <div className="flex items-center gap-3">
              <div className="bg-white p-3 rounded-2xl shadow-xl">
                <img src={logo} alt="Homebizz Logo" className="h-10 w-auto" />
              </div>
              <div>
                <h2 className="font-black text-2xl tracking-tighter">HOME<span className="text-cyan-500">BIZZ</span></h2>
                <p className="text-[9px] uppercase tracking-[0.4em] font-black text-slate-500">Engineering</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm font-medium">
              Homebizz brings design, engineering, construction, and renovation together to help clients move from an idea to a finished space.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: FaFacebookF, href: "https://www.facebook.com/share/19i8F9CGmT/" },
                { Icon: FaInstagram, href: "https://www.instagram.com/homebizzengineering?igsh=ZTlhNnlzcnkyeDV2" },
                { Icon: FaTiktok, href: "https://www.tiktok.com/@homebizz_engineering?_t=ZS-8yhN4oCS9ie&_r=1" },
                { Icon: FaWhatsapp, href: "https://wa.me/9709848068" }
              ].map((social, i) => (
                <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:bg-cyan-600 hover:border-cyan-600 transition-all duration-300">
                  <social.Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Middle Columns */}
          <div className="lg:col-span-2">
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">Explore</h3>
            <ul className="space-y-3 text-sm font-medium text-slate-300">
              {[
                ['Home', '/'],
                ['About', '/about'],
                ['Services', '/services'],
                ['Projects', '/projects'],
                ['Team', '/team'],
                ['Contact', '/contact'],
                ['FAQ', '/faq']
              ].map(([label, href]) => (
                <li key={label}>
                  <Link to={href} className="hover:text-white transition-colors flex items-center group">
                    <span className="w-0 group-hover:w-3 h-px bg-cyan-500 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">Specialties</h3>
            <ul className="space-y-3 text-sm font-medium text-slate-300">
              {['Design and build', 'Renovation and repair', 'Interior design', 'Architectural and structural design'].map((service) => (
                <li key={service}>
                  <Link to="/services" className="transition-colors hover:text-white">{service}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-6 lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">Contact</h3>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <IoLocationSharp className="text-cyan-500 text-xl mt-0.5" />
                <a href="https://maps.google.com/?q=27.672000,85.344944" target="_blank" rel="noopener noreferrer" className="text-slate-300 text-sm font-medium transition-colors hover:text-white">
                  Balkumari,<br />Kathmandu, Nepal
                </a>
              </div>
              <div className="flex items-start gap-4">
                <FaPhone className="text-cyan-500 text-lg mt-0.5" />
                <div className="flex flex-col gap-1 text-slate-300 text-sm font-medium">
                  <a href="tel:+9779709848068" className="transition-colors hover:text-white">+977 9709848068</a>
                  <a href="tel:+9779861281739" className="transition-colors hover:text-white">+977 9861281739</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <FaEnvelope className="mt-0.5 text-cyan-500" />
                <a href="mailto:homebizzeng@gmail.com" className="break-all text-sm font-medium text-slate-300 transition-colors hover:text-white">
                  homebizzeng@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 lg:col-span-3">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">Find us</h3>
                <p className="mt-2 text-sm text-slate-300">Balkumari, Kathmandu, Nepal</p>
              </div>
              <a
                href="https://maps.google.com/?q=27.672000,85.344944"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-xs font-semibold text-cyan-400 transition-colors hover:text-white"
              >
                Open map →
              </a>
            </div>
            <div className="h-52 overflow-hidden border border-slate-700 bg-slate-800">
              <iframe
                title="Homebizz Engineering office map"
                src="https://www.google.com/maps?q=27.672000,85.344944&hl=en&z=15&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">
            &copy; {new Date().getFullYear()} Homebizz Engineering. Structural Integrity Guaranteed.
          </p>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest">
            <a href="#" className="text-slate-500 hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
