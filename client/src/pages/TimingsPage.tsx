import React from 'react';
import { Clock, Calendar, AlertTriangle, Phone } from 'lucide-react';

export const TimingsPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-extrabold text-hospital-700 uppercase tracking-widest bg-hospital-50 px-3.5 py-1 rounded-full">
          Hospital Schedules
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Working Hours & Doctor Schedules
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Find doctor consultation times and clinic operating hours at Srikanth Dental Hospital, Sun City, Hyderabad.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Weekly Hours */}
        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl space-y-6">
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Clock className="w-5 h-5 text-hospital-600" />
            <span>Clinic Operating Hours</span>
          </h3>

          <div className="space-y-3 text-xs">
            {[
              { day: 'Monday', hours: '9:00 AM – 9:00 PM', status: 'Normal Hours' },
              { day: 'Tuesday', hours: '9:00 AM – 9:00 PM', status: 'Normal Hours' },
              { day: 'Wednesday', hours: '9:00 AM – 9:00 PM', status: 'Normal Hours' },
              { day: 'Thursday', hours: '9:00 AM – 9:00 PM', status: 'Normal Hours' },
              { day: 'Friday', hours: '9:00 AM – 9:00 PM', status: 'Peak Consultation' },
              { day: 'Saturday', hours: '9:00 AM – 9:00 PM', status: 'Peak Consultation' },
              { day: 'Sunday', hours: 'Closed', status: 'Weekly Holiday' },
            ].map((row) => (
              <div
                key={row.day}
                className="flex justify-between items-center p-3 rounded-xl bg-slate-50 border border-slate-100"
              >
                <span className="font-bold text-slate-900">{row.day}</span>
                <div className="text-right">
                  <p className="font-extrabold text-hospital-700">{row.hours}</p>
                  <p className="text-[10px] text-slate-400">{row.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Doctor Slots & Holiday Notice */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-hospital-900 to-hospital-950 text-white p-8 rounded-3xl space-y-4 shadow-xl">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-gold-400" />
              <span>Doctor Consultation Timings</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-hospital-800/80 rounded-xl border border-hospital-700">
                <p className="font-bold text-gold-300">Dr. Srikanth M. (Implants & Surgery)</p>
                <p className="text-slate-300 mt-0.5">Mon - Sat: 9:30 AM - 2:00 PM, 5:00 PM - 8:30 PM</p>
              </div>

              <div className="p-3 bg-hospital-800/80 rounded-xl border border-hospital-700">
                <p className="font-bold text-gold-300">Dr. Ananya Reddy (Root Canals)</p>
                <p className="text-slate-300 mt-0.5">Mon - Sat: 10:00 AM - 1:30 PM, 4:30 PM - 8:00 PM</p>
              </div>

              <div className="p-3 bg-hospital-800/80 rounded-xl border border-hospital-700">
                <p className="font-bold text-gold-300">Dr. Rajesh Varma (Aligners & Braces)</p>
                <p className="text-slate-300 mt-0.5">Mon - Sat: 11:00 AM - 4:00 PM, 6:00 PM - 9:00 PM</p>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 p-6 rounded-3xl flex items-start gap-4 text-xs">
            <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-amber-900">Holiday Notice & Sundays</h4>
              <p className="text-amber-800 mt-1">
                The hospital is closed on Sundays and major public holidays. For any inquiries, please contact our hospital desk during working hours at <strong>097739 03193</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
