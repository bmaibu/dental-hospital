import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShieldCheck, Award, Users, ArrowRight, Phone, CheckCircle2, Sparkles, MapPin, Clock, Calendar, HeartHandshake, Play, Heart } from 'lucide-react';
import { DoctorCard } from '../components/DoctorCard';
import { ServiceCard } from '../components/ServiceCard';
import { doctorService, hospitalService, successStoryService, blogService } from '../services/api';
import { Doctor, Service, SuccessStory, Blog } from '../types';
import { useDataSync } from '../hooks/useDataSync';

export const Home: React.FC = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [successStories, setSuccessStories] = useState<SuccessStory[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Active story for comparison slider
  const [sliderPos, setSliderPos] = useState<number>(50);

  const fetchData = async () => {
    try {
      const [docsRes, srvsRes, ssRes, blgRes] = await Promise.all([
        doctorService.getAll(),
        hospitalService.getServices(),
        successStoryService.getAll(),
        blogService.getAll()
      ]);
      if (docsRes.doctors) setDoctors(docsRes.doctors);
      if (srvsRes.services) setServices(srvsRes.services);
      if (ssRes.successStories) setSuccessStories(ssRes.successStories);
      if (blgRes.blogs) setBlogs(blgRes.blogs);
    } catch (err) {
      console.error('Error loading home data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useDataSync('doctors_updated', fetchData);
  useDataSync('services_updated', fetchData);
  useDataSync('success_stories_updated', fetchData);
  useDataSync('blogs_updated', fetchData);

  return (
    <div className="space-y-20 pb-16">
      {/* 1. Hero Banner */}
      <section className="relative hero-gradient pt-12 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Decorative background blurs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-hospital-300/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-gold-100 text-gold-800 border border-gold-300 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-sm">
              <Award className="w-4 h-4 text-gold-600" />
              <span>Premier Multispeciality Dental Center in Sun City, Hyderabad</span>
            </div>

            <h1 className="text-3xl sm:text-5xl xl:text-6xl font-extrabold text-hospital-950 tracking-tight leading-[1.15]">
              World-Class Dental Care & <span className="gradient-text">Painless Implants</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl font-medium">
              Experience gentle, state-of-the-art dentistry at <strong className="text-hospital-900">Srikanth Dental Hospital</strong>. From single-sitting root canals to 3D clear aligners and digital smile designing — we give you reasons to smile with confidence.
            </p>

            {/* Quick Specs Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-hospital-50 text-hospital-700 flex items-center justify-center font-bold">
                  🏥
                </div>
                <div>
                  <p className="text-base font-extrabold text-slate-900">MDS</p>
                  <p className="text-[11px] text-slate-500 font-semibold">Specialist Surgeons</p>
                </div>
              </div>

              <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gold-50 text-gold-600 flex items-center justify-center font-bold">
                  🏆
                </div>
                <div>
                  <p className="text-base font-extrabold text-slate-900">15+ Yrs</p>
                  <p className="text-[11px] text-slate-500 font-semibold">Clinical Excellence</p>
                </div>
              </div>

              <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3 col-span-2 sm:col-span-1">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                  💎
                </div>
                <div>
                  <p className="text-base font-extrabold text-slate-900">10,000+</p>
                  <p className="text-[11px] text-slate-500 font-semibold">Happy Patients</p>
                </div>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="tel:09773903193"
                className="flex items-center gap-2 bg-gradient-to-r from-hospital-700 via-hospital-600 to-hospital-800 hover:from-hospital-800 hover:to-hospital-900 text-white font-extrabold text-sm px-7 py-4 rounded-2xl shadow-lg hover:shadow-glow hover:scale-[1.02] transition-all"
              >
                <Phone className="w-5 h-5 text-emerald-400" />
                <span>Call 097739 03193</span>
              </a>

              <Link
                to="/contact"
                className="flex items-center gap-2 bg-white hover:bg-slate-50 text-hospital-900 font-bold text-sm px-6 py-4 rounded-2xl border border-slate-200 shadow-sm transition-all"
              >
                <span>Contact Hospital</span>
              </Link>
            </div>
          </div>

          {/* Hero Image Card / Clinic Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-hospital-600 to-gold-500 rounded-3xl blur opacity-30 group-hover:opacity-100 transition duration-1000"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-4 border border-slate-100 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1000&auto=format&fit=crop"
                  alt="Srikanth Dental Hospital Clinic"
                  className="w-full h-80 object-cover rounded-2xl shadow-inner"
                />

                {/* Overlay Badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-slate-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Srikanth Dental Hospital</h4>
                      <p className="text-[11px] text-slate-500">Above Bank of Baroda, Sun City, Hyderabad</p>
                    </div>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded-full">
                      Open Today (9am-9pm)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* 3. Why Choose Srikanth Dental Hospital */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-extrabold text-hospital-700 uppercase tracking-widest bg-hospital-50 px-3 py-1 rounded-full">
            Why Choose Us
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-3">
            A Higher Standard of Dental Excellence
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Combining advanced European dental technology, gentle specialist care, and 100% transparent treatment plans.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: '🛡️',
              title: '100% Painless Procedures',
              desc: 'Advanced computer-controlled anesthesia and gentle technique eliminate treatment discomfort.'
            },
            {
              icon: '🔬',
              title: 'Class-B Autoclave Sterilization',
              desc: 'Strict 6-step hospital grade sterilization protocols guaranteeing complete infection safety.'
            },
            {
              icon: '👨‍⚕️',
              title: 'MDS Specialist Surgeons',
              desc: 'Senior surgeons with 15+ years experience in implants, orthodontics, and endodontics.'
            },
            {
              icon: '💎',
              title: 'Affordable & EMI Options',
              desc: 'Transparent pricing with zero-interest monthly installment plans for major dental work.'
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-3xl border border-slate-100 shadow-md hover:shadow-lg transition-all space-y-3 group hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-2xl bg-hospital-50 group-hover:bg-hospital-100 flex items-center justify-center text-2xl transition-colors">
                {item.icon}
              </div>
              <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Popular Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <div>
            <span className="text-xs font-extrabold text-hospital-700 uppercase tracking-widest bg-hospital-50 px-3 py-1 rounded-full">
              Our Dental Specialties
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
              Comprehensive Dental Treatments
            </h2>
          </div>
          <Link
            to="/services"
            className="flex items-center gap-1.5 text-xs font-bold text-hospital-700 hover:text-hospital-900"
          >
            <span>View All 9+ Specialties</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, 6).map((service) => (
            <ServiceCard
              key={service._id}
              service={service}
            />
          ))}
        </div>
      </section>

      {/* 5. Our Specialist Doctors */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-16 px-4 sm:px-6 lg:px-8 border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-extrabold text-hospital-700 uppercase tracking-widest bg-hospital-50 px-3 py-1 rounded-full">
              Expert Medical Roster
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-3">
              Meet Our Dental Specialists
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Highly qualified MDS doctors dedicated to preserving your natural teeth and creating brilliant smiles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {doctors.map((doctor) => (
              <DoctorCard
                key={doctor._id}
                doctor={doctor}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Success Stories (Before & After Comparison) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-extrabold text-hospital-700 uppercase tracking-widest bg-hospital-50 px-3 py-1 rounded-full">
            Real Transformations
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-3">
            Before & After Treatment Stories
          </h2>
          <p className="text-xs text-slate-600 mt-2">
            See real clinical results from our dental implant, veneer, and aligner patients.
          </p>
        </div>

        {successStories.length > 0 && (
          <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-xl max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Interactive Image Slider */}
            <div className="relative h-72 rounded-2xl overflow-hidden shadow-inner select-none">
              <img
                src={successStories[0].afterImage}
                alt="After treatment"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute top-0 bottom-0 left-0 overflow-hidden border-r-2 border-white shadow-2xl"
                style={{ width: `${sliderPos}%` }}
              >
                <img
                  src={successStories[0].beforeImage}
                  alt="Before treatment"
                  className="absolute inset-0 w-full h-full object-cover max-w-none"
                  style={{ width: '100%', height: '100%' }}
                />
              </div>

              {/* Slider Input overlay */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
              />

              <div className="absolute top-3 left-3 bg-slate-950/80 text-white text-[10px] font-bold px-2.5 py-1 rounded-md">
                BEFORE
              </div>
              <div className="absolute top-3 right-3 bg-hospital-800 text-gold-400 text-[10px] font-bold px-2.5 py-1 rounded-md">
                AFTER
              </div>
            </div>

            {/* Story Details */}
            <div className="space-y-4">
              <span className="text-xs bg-hospital-50 text-hospital-700 font-bold px-3 py-1 rounded-full">
                {successStories[0].category}
              </span>
              <h3 className="text-xl font-bold text-slate-900">
                {successStories[0].title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {successStories[0].story}
              </p>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-700">
                <span>Treatment Duration: <strong className="text-hospital-700">{successStories[0].duration}</strong></span>
                <Link to="/success-stories" className="text-hospital-600 hover:underline">See All Cases →</Link>
              </div>
            </div>
          </div>
        )}
      </section>



      {/* 8. Hospital Timings & Popular Busy Graph */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 md:p-10 border border-slate-100 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold text-hospital-700 uppercase tracking-widest bg-hospital-50 px-3 py-1 rounded-full">
              Hospital Operating Hours
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Working Hours & Busy Times
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              We are open 6 days a week to accommodate work and school schedules. Walk-in appointments are welcome during operating hours.
            </p>

            <div className="space-y-2 pt-2 text-xs font-medium">
              <div className="flex justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="font-bold text-slate-900">Monday – Saturday</span>
                <span className="text-hospital-700 font-extrabold">9:00 AM – 9:00 PM</span>
              </div>
              <div className="flex justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="font-bold text-slate-700">Sunday</span>
                <span className="text-slate-500 font-semibold">Closed</span>
              </div>
            </div>
          </div>

          {/* Popular Busy Graph visualization matching Google Business image */}
          <div className="lg:col-span-7 bg-slate-50 p-6 rounded-2xl border border-slate-200/60 space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="text-xs font-extrabold uppercase text-slate-700">Popular Times (Fridays / Saturdays)</h4>
              <span className="text-[11px] text-hospital-700 font-semibold">10:00 AM: Usually a little busy</span>
            </div>

            {/* Simulated bar graph */}
            <div className="h-32 flex items-end gap-2 pt-4 px-2 border-b border-slate-300">
              {[35, 85, 60, 40, 25, 30, 45, 65, 75, 55, 30].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                  <div
                    className={`w-full rounded-t-md transition-all ${
                      i === 1 ? 'bg-hospital-600 group-hover:bg-hospital-700' : 'bg-hospital-400/80 group-hover:bg-hospital-500'
                    }`}
                    style={{ height: `${h}%` }}
                  ></div>
                </div>
              ))}
            </div>

            <div className="flex justify-between text-[10px] font-bold text-slate-500 px-1">
              <span>9 AM</span>
              <span>12 PM</span>
              <span>3 PM</span>
              <span>6 PM</span>
              <span>9 PM</span>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Latest Blog Posts */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <div>
            <span className="text-xs font-extrabold text-hospital-700 uppercase tracking-widest bg-hospital-50 px-3 py-1 rounded-full">
              Dental Health Insights
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
              Latest Oral Care Articles
            </h2>
          </div>
          <Link
            to="/blog"
            className="flex items-center gap-1.5 text-xs font-bold text-hospital-700 hover:text-hospital-900"
          >
            <span>Read All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogs.slice(0, 3).map((blog) => (
            <Link
              key={blog._id}
              to={`/blog#${blog.slug}`}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-md hover:shadow-xl transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="h-44 overflow-hidden relative">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-hospital-900 text-gold-400 text-[10px] font-bold px-2.5 py-1 rounded-full">
                    {blog.category}
                  </span>
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-hospital-700 transition-colors line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2">
                    {blog.summary}
                  </p>
                </div>
              </div>
              <div className="p-5 pt-0 text-[11px] font-semibold text-slate-400 flex justify-between items-center border-t border-slate-50 mt-2">
                <span>By {blog.author}</span>
                <span>{blog.readTime}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
