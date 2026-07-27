import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare, ExternalLink } from 'lucide-react';

export const ContactPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-extrabold text-hospital-700 uppercase tracking-widest bg-hospital-50 px-3.5 py-1 rounded-full">
          Get in Touch
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Contact Srikanth Dental Hospital
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Have questions about a treatment or need help finding us? Reach out to our Sun City team directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Contact Info Cards */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">Hospital Address & Hotline</h3>

            <div className="space-y-5 text-xs">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-hospital-50 text-hospital-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">Srikanth Dental Hospital</p>
                  <p className="text-slate-600 leading-relaxed mt-0.5">
                    Bandlaguda Jagir Road, Above Bank of Baroda, Himagiri Nagar, West End Colony, Sun City, Hyderabad, Bandlaguda Jagir, Telangana – 500091
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Hospital Phone Hotline</p>
                  <a href="tel:09773903193" className="text-hospital-700 font-extrabold text-sm hover:underline">
                    097739 03193
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold-50 text-gold-600 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Email Address</p>
                  <p className="text-slate-600">contact@srikanthdental.com</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Working Hours</p>
                  <p className="text-slate-600">Mon - Sat: 9:00 AM – 9:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Direct WhatsApp button */}
          <div className="pt-4 border-t border-slate-100">
            <a
              href="https://wa.me/919773903193"
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-3.5 rounded-2xl shadow-md transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat with Us on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Google Maps Embed Section */}
        <div className="lg:col-span-7 bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-xl p-4 flex flex-col justify-between space-y-3 min-h-[380px]">
          <div className="px-3 pt-1 flex flex-wrap justify-between items-center gap-2">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Hospital Location Map (Sun City, Hyderabad)</h3>
              <span className="text-xs text-hospital-700 font-semibold">Landmark: Above Bank of Baroda</span>
            </div>
            <a
              href="https://maps.app.goo.gl/BV9CuF1XUV7TjNyHA"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-hospital-700 hover:bg-hospital-800 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-sm transition-colors"
            >
              <span>Get Directions on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="w-full flex-1 rounded-2xl overflow-hidden border border-slate-200 min-h-[320px]">
            <iframe
              title="Srikanth Dental Hospital Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.828782974864!2d78.375253!3d17.355152!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9753767dc44f%3A0xf9640e019e94a62f!2sSRIKANTH+DENTAL+HOSPITAL!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};
