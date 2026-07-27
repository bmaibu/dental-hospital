import React, { useState, useEffect } from 'react';
import { doctorService } from '../services/api';
import { DoctorCard } from '../components/DoctorCard';
import { Doctor } from '../types';
import { useDataSync } from '../hooks/useDataSync';

interface DoctorsPageProps {
  onOpenBooking?: (doctorId?: string) => void;
}

export const DoctorsPage: React.FC<DoctorsPageProps> = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [filter, setFilter] = useState<string>('All');

  const fetchDoctors = () => {
    doctorService.getAll().then(res => {
      if (res.doctors) setDoctors(res.doctors);
    });
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  useDataSync('doctors_updated', fetchDoctors);

  const specializations = ['All', 'Oral Surgery', 'Endodontics', 'Orthodontics', 'Pediatric'];

  const filteredDoctors = filter === 'All'
    ? doctors
    : doctors.filter(d => d.specialization.toLowerCase().includes(filter.toLowerCase()) || d.services.some(s => s.toLowerCase().includes(filter.toLowerCase())));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-extrabold text-hospital-700 uppercase tracking-widest bg-hospital-50 px-3.5 py-1 rounded-full">
          Specialist Team
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Our Senior Dental Doctors
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Meet our team of board-certified MDS surgeons and specialists available for consultation at Sun City, Hyderabad.
        </p>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-2 pt-4">
          {specializations.map((spec) => (
            <button
              key={spec}
              onClick={() => setFilter(spec)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filter === spec
                  ? 'bg-hospital-700 text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {spec}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredDoctors.map((doc) => (
          <DoctorCard key={doc._id} doctor={doc} />
        ))}
      </div>
    </div>
  );
};
