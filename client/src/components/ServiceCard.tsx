import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { Service } from '../types';

interface ServiceCardProps {
  service: Service;
  onBook?: (serviceId: string) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
      <div>
        {/* Service Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>

          {/* Category Tag */}
          <div className="absolute top-4 left-4 bg-hospital-900/90 text-gold-400 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
            {service.category}
          </div>
        </div>

        {/* Details */}
        <div className="p-6 space-y-3">
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-hospital-700 transition-colors">
            {service.title}
          </h3>

          <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
            {service.shortDescription}
          </p>

          {/* Features list */}
          <div className="space-y-1.5 pt-2 border-t border-slate-100">
            {service.features.slice(0, 3).map((feat, idx) => (
              <div key={idx} className="flex items-center gap-2 text-[11px] text-slate-700 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span className="truncate">{feat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="p-6 pt-0">
        <Link
          to={`/services#${service.slug}`}
          className="w-full flex items-center justify-center gap-2 bg-hospital-50 hover:bg-hospital-100 text-hospital-700 font-bold text-xs py-2.5 rounded-xl transition-colors text-center"
        >
          <span>View Procedure Details</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
