import React, { useState, useEffect } from 'react';
import { galleryService } from '../services/api';
import { GalleryItem } from '../types';
import { useDataSync } from '../hooks/useDataSync';

export const GalleryPage: React.FC = () => {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [activeTag, setActiveTag] = useState<string>('All');

  const fetchGallery = () => {
    galleryService.getAll().then(res => {
      if (res.gallery) setGallery(res.gallery);
    });
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  useDataSync('gallery_updated', fetchGallery);

  const tags = ['All', 'Facility', 'Equipment', 'Treatments'];

  const filtered = activeTag === 'All'
    ? gallery
    : gallery.filter(g => g.category.toLowerCase() === activeTag.toLowerCase());

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-extrabold text-hospital-700 uppercase tracking-widest bg-hospital-50 px-3.5 py-1 rounded-full">
          Hospital Tour
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Hospital Photo Gallery
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Take a look inside Srikanth Dental Hospital — our comfortable lounge, operatories, and advanced surgical equipment in Sun City, Hyderabad.
        </p>

        <div className="flex flex-wrap justify-center gap-2 pt-4">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTag === tag
                  ? 'bg-hospital-700 text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((item) => (
          <div key={item._id} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-md group">
            <div className="h-60 overflow-hidden relative">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 bg-slate-950/80 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                {item.category}
              </span>
            </div>
            <div className="p-4 space-y-1">
              <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
              <p className="text-xs text-slate-500">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
