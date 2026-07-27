import React from 'react';
import { Clock, Calendar, ShieldCheck, Award } from 'lucide-react';
import { Doctor } from '../types';

interface DoctorCardProps {
  doctor: Doctor;
  onBook?: (doctorId: string) => void;
}

export const DoctorCard: React.FC<DoctorCardProps> = ({ doctor }) => {
  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
      <div>
        {/* Photo Container with gradient overlay */}
        <div className="relative h-64 overflow-hidden bg-gradient-to-b from-hospital-50 to-slate-100">
          <img
            src={doctor.photo}
            alt={doctor.name}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80"></div>



          {/* Experience tag */}
          <div className="absolute top-4 left-4 bg-hospital-900/90 text-gold-400 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1.5 shadow-md text-[11px] font-extrabold tracking-wide uppercase">
            <Award className="w-3.5 h-3.5" />
            <span>{doctor.experienceYears}+ Yrs Experience</span>
          </div>

          {/* Doctor Title Overlay */}
          <div className="absolute bottom-3 left-4 right-4 text-white">
            <h3 className="text-xl font-bold tracking-tight text-white drop-shadow-sm">
              {doctor.name}
            </h3>
            <p className="text-xs text-gold-300 font-semibold">{doctor.specialization}</p>
          </div>
        </div>

        {/* Content body */}
        <div className="p-5 space-y-4">
          <p className="text-xs text-hospital-700 font-bold bg-hospital-50 inline-block px-2.5 py-1 rounded-lg">
            🎓 {doctor.qualification}
          </p>

          <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
            {doctor.bio}
          </p>

          {/* Schedule */}
          <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-600">
            <Clock className="w-3.5 h-3.5 text-hospital-600 shrink-0" />
            <span className="font-medium truncate">{doctor.timings}</span>
          </div>

          {/* Services offered tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {doctor.services.map((srv, idx) => (
              <span
                key={idx}
                className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium"
              >
                ✓ {srv}
              </span>
            ))}
          </div>
        </div>
      </div>


    </div>
  );
};
