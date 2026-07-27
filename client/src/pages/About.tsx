import React from 'react';
import { ShieldCheck, Award, Heart, Sparkles, CheckCircle2 } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-extrabold text-hospital-700 uppercase tracking-widest bg-hospital-50 px-3.5 py-1 rounded-full">
          About Srikanth Dental Hospital
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Pioneering Excellence in Modern Dental Healthcare
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Located in Sun City, Hyderabad (Above Bank of Baroda), Srikanth Dental Hospital has been providing world-class multispeciality dental care for over 15 years.
        </p>
      </div>

      {/* Hospital History & Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-4">
          <span className="text-xs font-bold text-gold-600 uppercase tracking-wider">Our Heritage</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Dedicated to Gentle, Ethical, & Advanced Dental Treatments
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Founded with a commitment to bring painless, international-standard dental care to Hyderabad, Srikanth Dental Hospital has grown into a trusted multispeciality center with 10,000+ satisfied smile transformations.
          </p>
          <p className="text-xs text-slate-600 leading-relaxed">
            Our clinic features state-of-the-art diagnostic digital RVG X-rays, Class-B autoclave sterilizers, computerized implant planning, and laser whitening equipment.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-4 text-xs font-semibold">
            <div className="flex items-center gap-2 text-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>15+ Years Clinical Experience</span>
            </div>
            <div className="flex items-center gap-2 text-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>⭐ 4.9 Google Rating</span>
            </div>
            <div className="flex items-center gap-2 text-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>100% Sterile Operating Bay</span>
            </div>
            <div className="flex items-center gap-2 text-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>MDS Specialist Surgeons</span>
            </div>
          </div>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1000&auto=format&fit=crop"
            alt="Clinic interior"
            className="rounded-3xl shadow-xl border border-slate-100 object-cover w-full h-96"
          />
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-hospital-900 text-white p-8 rounded-3xl space-y-3 relative overflow-hidden shadow-xl">
          <div className="w-12 h-12 rounded-2xl bg-gold-500 text-hospital-950 flex items-center justify-center font-bold text-2xl">
            🎯
          </div>
          <h3 className="text-xl font-bold text-white">Our Mission</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            To deliver affordable, painless, and uncompromisingly high-quality dental care in a comforting environment using advanced dental technology and specialist precision.
          </p>
        </div>

        <div className="bg-gradient-to-br from-hospital-50 to-hospital-100 p-8 rounded-3xl space-y-3 border border-hospital-200 shadow-md">
          <div className="w-12 h-12 rounded-2xl bg-hospital-700 text-white flex items-center justify-center font-bold text-2xl">
            ✨
          </div>
          <h3 className="text-xl font-bold text-slate-900">Our Vision</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            To remain Telangana's top-rated center of dental excellence, recognized for innovation, ethics, and creating vibrant, healthy smiles across all generations.
          </p>
        </div>
      </div>

      {/* Facilities & Sterilization */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-extrabold text-slate-900">World-Class Infrastructure & Safety</h2>
          <p className="text-xs text-slate-600 mt-1">Our hospital is designed around strict infection prevention and patient comfort.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-md text-center space-y-2">
            <div className="text-3xl">🎛️</div>
            <h4 className="font-bold text-slate-900 text-sm">Digital RVG X-Rays</h4>
            <p className="text-xs text-slate-500">Low-radiation high-resolution digital imaging for instant accurate root & bone analysis.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-md text-center space-y-2">
            <div className="text-3xl">🧼</div>
            <h4 className="font-bold text-slate-900 text-sm">Class-B Sterilization</h4>
            <p className="text-xs text-slate-500">6-stage autoclave sterilization protocol ensuring 100% virus and bacterial neutralization.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-md text-center space-y-2">
            <div className="text-3xl">🛋️</div>
            <h4 className="font-bold text-slate-900 text-sm">Ergonomic Dental Chairs</h4>
            <p className="text-xs text-slate-500">Ultra-comfortable imported dental chairs with built-in massage and intraoral screens.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
