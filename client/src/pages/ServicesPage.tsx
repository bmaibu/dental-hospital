import React, { useState, useEffect } from 'react';
import { hospitalService } from '../services/api';
import { ServiceCard } from '../components/ServiceCard';
import { Service } from '../types';
import { Sparkles, CheckCircle2, ShieldCheck, Calendar } from 'lucide-react';
import { useDataSync } from '../hooks/useDataSync';

interface ServicesPageProps {
  onOpenBooking?: (doctorId?: string, serviceId?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const fetchServices = () => {
    hospitalService.getServices().then(res => {
      if (res.services) setServices(res.services);
    });
  };

  useEffect(() => {
    fetchServices();
  }, []);

  useDataSync('services_updated', fetchServices);

  const categories = ['All', 'Restorative', 'Endodontics', 'Cosmetic', 'Orthodontics', 'Pediatric', 'Surgery'];

  const filteredServices = activeCategory === 'All'
    ? services
    : services.filter(s => s.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-extrabold text-hospital-700 uppercase tracking-widest bg-hospital-50 px-3.5 py-1 rounded-full">
          Dental Treatments
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Multispeciality Dental Services
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          From painless dental implants to invisible braces — discover our range of dental treatments performed under strict sterile conditions.
        </p>

        {/* Category Pills */}
        <div className="flex flex-wrap justify-center gap-2 pt-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeCategory === cat
                  ? 'bg-hospital-700 text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map((service) => (
          <ServiceCard
            key={service._id}
            service={service}
          />
        ))}
      </div>

      {/* Detailed Service Accordions / Breakdown */}
      <div className="bg-hospital-950 text-white p-8 sm:p-12 rounded-3xl space-y-8 border-t-4 border-gold-500 shadow-2xl">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl font-extrabold text-white">Treatment Excellence Guarantee</h2>
          <p className="text-xs text-slate-300">All treatments are backed by our hospital hygiene promise and digital pre-procedure counseling.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          <div className="bg-hospital-900 p-5 rounded-2xl border border-hospital-800 space-y-2">
            <h3 className="font-bold text-gold-400 text-sm">Painless Anesthesia</h3>
            <p className="text-slate-300">Computerized numbing techniques ensure patients feel zero discomfort during root canals & extractions.</p>
          </div>
          <div className="bg-hospital-900 p-5 rounded-2xl border border-hospital-800 space-y-2">
            <h3 className="font-bold text-gold-400 text-sm">Transparent Estimates</h3>
            <p className="text-slate-300">No hidden fees. Full itemized cost estimation provided before starting any clinical procedure.</p>
          </div>
          <div className="bg-hospital-900 p-5 rounded-2xl border border-hospital-800 space-y-2">
            <h3 className="font-bold text-gold-400 text-sm">Warranty & Followups</h3>
            <p className="text-slate-300">Implants and ceramic crowns come with official hospital warranty cards and complimentary review visits.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
