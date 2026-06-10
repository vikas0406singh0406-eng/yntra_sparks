import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 border-t border-slate-200/60 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Info Column */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center p-1.5">
                <img src="/logo.png" alt="Yntra Sparks Logo" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg font-bold tracking-tight text-brand-blue leading-none">
                  Yntra <span className="text-brand-orange">Sparks</span>
                </span>
                <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest mt-1">
                  Experience Science
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed mt-2">
              Transforming STEM learning through interactive, curriculum-aligned science and robotics kits. Inspiring the next generation of real-world innovators.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a href="#" className="w-9 h-9 rounded-xl bg-white hover:bg-brand-orange/10 hover:text-brand-orange text-slate-400 border border-slate-200/50 flex items-center justify-center transition-all shadow-sm" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-white hover:bg-brand-orange/10 hover:text-brand-orange text-slate-400 border border-slate-200/50 flex items-center justify-center transition-all shadow-sm" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-white hover:bg-brand-orange/10 hover:text-brand-orange text-slate-400 border border-slate-200/50 flex items-center justify-center transition-all shadow-sm" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-white hover:bg-brand-orange/10 hover:text-brand-orange text-slate-400 border border-slate-200/50 flex items-center justify-center transition-all shadow-sm" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-6 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-brand-orange" /> Navigation
            </h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-sm text-slate-500 hover:text-brand-orange transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/products" className="text-sm text-slate-500 hover:text-brand-orange transition-colors">Our STEM & Robotics Kits</Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-slate-500 hover:text-brand-orange transition-colors">About Us & Timeline</Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-slate-500 hover:text-brand-orange transition-colors">Contact Support</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <div className="text-sm text-slate-500">
                  <span className="block font-semibold text-slate-700">Email Inquiry</span>
                  <a href="mailto:info@yntrasparks.com" className="hover:text-brand-orange">info@yntrasparks.com</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <div className="text-sm text-slate-500">
                  <span className="block font-semibold text-slate-700">Call Us</span>
                  <a href="tel:+18005557836" className="hover:text-brand-orange">+1 (800) 555-STEM</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <div className="text-sm text-slate-500">
                  <span className="block font-semibold text-slate-700">Headquarters</span>
                  <span>102 Innovation Way, Tech Park, Suite 400</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter / CTA Column */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-6">Newsletter</h4>
            <p className="text-sm text-slate-500 mb-4 leading-relaxed">
              Stay updated with new STEM kits launch, classroom experiments, and robotics workshops.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <input
                type="email"
                placeholder="Enter email"
                className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm w-full focus:outline-none focus:border-brand-orange"
                required
              />
              <button
                type="submit"
                className="bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer"
              >
                Join
              </button>
            </form>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-200/60 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400">
            &copy; {currentYear} Yntra Sparks STEM Solutions. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-slate-400">
            <a href="#" className="hover:text-brand-orange">Privacy Policy</a>
            <a href="#" className="hover:text-brand-orange">Terms of Service</a>
            <a href="#" className="hover:text-brand-orange">Sitemap</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
export default Footer;
