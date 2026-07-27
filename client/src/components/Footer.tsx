import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Star, ShieldCheck, Heart, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-hospital-950 text-slate-300 pt-16 pb-8 border-t-4 border-gold-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Hospital Info & Rating */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gold-500 flex items-center justify-center font-black text-hospital-950 text-xl shadow-md">
                S
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white tracking-tight">
                  SRIKANTH <span className="text-gold-400">DENTAL</span>
                </h3>
                <p className="text-xs text-hospital-300 font-medium">Multispeciality Hospital</p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Hyderabad's premier dental hospital specializing in Painless Dental Implants, Single-Sitting Root Canals, Digital Smile Designing, and Orthodontics.
            </p>

            <div className="bg-hospital-900/80 p-3.5 rounded-xl border border-hospital-800 space-y-1">
              <p className="text-xs font-bold text-gold-300">🏆 15+ Years of Clinical Excellence</p>
              <p className="text-[11px] text-slate-400">
                Serving Sun City, Hyderabad with state-of-the-art painless dentistry.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-l-2 border-gold-500 pl-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              {['About Us', 'Doctors', 'Services', 'Success Stories', 'Gallery', 'Timings', 'Blog', 'Contact', 'FAQ'].map((item) => {
                const path = '/' + item.toLowerCase().replace(/\s+/g, '-');
                return (
                  <li key={item}>
                    <Link
                      to={path === '/about-us' ? '/about' : path}
                      className="hover:text-gold-400 transition-colors flex items-center gap-1.5"
                    >
                      <span className="text-hospital-500">›</span> {item}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Dental Specialties */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-l-2 border-gold-500 pl-2">
              Dental Treatments
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                <span>Dental Implants & Surgery</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                <span>Single Sitting Root Canals</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                <span>Clear Aligners & Ceramic Braces</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                <span>Laser Teeth Whitening</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                <span>Cosmetic Veneers & Smile Design</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                <span>Pediatric Dentistry for Kids</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                <span>Wisdom Tooth Extraction</span>
              </li>
            </ul>
          </div>

          {/* Hospital Location & Hours */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-l-2 border-gold-500 pl-2">
              Visit Hospital
            </h4>
            <div className="space-y-2.5 text-xs text-slate-300">
              <a
                href="https://maps.app.goo.gl/BV9CuF1XUV7TjNyHA"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 hover:text-gold-300 transition-colors group"
              >
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <span>
                  Bandlaguda Jagir Road, Above Bank of Baroda, Himagiri Nagar, West End Colony, Sun City, Hyderabad, Bandlaguda Jagir, Telangana – 500091 ↗
                </span>
              </a>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <a href="tel:09773903193" className="hover:text-white font-bold text-white">
                  097739 03193
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Monday – Saturday</p>
                  <p className="text-slate-400">9:00 AM – 9:00 PM</p>

                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-hospital-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Srikanth Dental Hospital. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/contact" className="hover:text-white">Hospital Location</Link>
            <Link to="/faq" className="hover:text-white">Insurance & FAQ</Link>
            <Link to="/admin/login" className="text-gold-400 hover:underline">Admin Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
