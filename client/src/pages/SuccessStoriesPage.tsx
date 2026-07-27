import React, { useState, useEffect } from 'react';
import { successStoryService } from '../services/api';
import { SuccessStory } from '../types';
import { useDataSync } from '../hooks/useDataSync';

export const SuccessStoriesPage: React.FC = () => {
  const [stories, setStories] = useState<SuccessStory[]>([]);

  const fetchStories = () => {
    successStoryService.getAll().then(res => {
      if (res.successStories) setStories(res.successStories);
    });
  };

  useEffect(() => {
    fetchStories();
  }, []);

  useDataSync('success_stories_updated', fetchStories);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-extrabold text-hospital-700 uppercase tracking-widest bg-hospital-50 px-3.5 py-1 rounded-full">
          Clinical Portfolio
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Smile Transformation Cases
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Real before and after clinical cases treated by our MDS dental surgeons at Srikanth Dental Hospital.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {stories.map((story) => (
          <div key={story._id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-lg space-y-4">
            <span className="text-xs font-bold bg-hospital-50 text-hospital-700 px-3 py-1 rounded-full">
              {story.category}
            </span>
            <h3 className="text-xl font-bold text-slate-900">{story.title}</h3>

            {/* Side-by-side Before/After */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <span className="text-[10px] font-extrabold text-slate-500 uppercase">Before Treatment</span>
                <img
                  src={story.beforeImage}
                  alt="Before"
                  className="w-full h-48 object-cover rounded-2xl border border-slate-200"
                />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-extrabold text-gold-600 uppercase">After Result</span>
                <img
                  src={story.afterImage}
                  alt="After"
                  className="w-full h-48 object-cover rounded-2xl border border-gold-300"
                />
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">{story.story}</p>

            <div className="pt-3 border-t border-slate-100 flex justify-between text-xs text-slate-500 font-semibold">
              <span>Patient Age: {story.patientAge} Yrs</span>
              <span>Treatment Time: <strong className="text-hospital-700">{story.duration}</strong></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
