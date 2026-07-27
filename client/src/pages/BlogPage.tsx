import React, { useState, useEffect } from 'react';
import { blogService } from '../services/api';
import { Blog } from '../types';
import { Search, Calendar, User, Clock } from 'lucide-react';
import { useDataSync } from '../hooks/useDataSync';

export const BlogPage: React.FC = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [search, setSearch] = useState<string>('');
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);

  const fetchBlogs = () => {
    blogService.getAll().then(res => {
      if (res.blogs) setBlogs(res.blogs);
    });
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  useDataSync('blogs_updated', fetchBlogs);

  const filtered = blogs.filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    b.category.toLowerCase().includes(search.toLowerCase()) ||
    b.summary.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-extrabold text-hospital-700 uppercase tracking-widest bg-hospital-50 px-3.5 py-1 rounded-full">
          Dental Blog & Tips
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Oral Health & Procedure Guides
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Learn expert tips on maintaining healthy teeth, understanding root canals, clear aligners, and dental hygiene.
        </p>

        {/* Search bar */}
        <div className="max-w-md mx-auto pt-4 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
          <input
            type="text"
            placeholder="Search articles e.g. root canal, aligners..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 text-xs rounded-2xl border border-slate-300 shadow-sm focus:ring-2 focus:ring-hospital-500 focus:outline-none"
          />
        </div>
      </div>

      {selectedBlog ? (
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-xl max-w-4xl mx-auto space-y-6 animate-fadeIn">
          <button
            onClick={() => setSelectedBlog(null)}
            className="text-xs font-bold text-hospital-700 hover:underline"
          >
            ← Back to all articles
          </button>

          <img
            src={selectedBlog.image}
            alt={selectedBlog.title}
            className="w-full h-80 object-cover rounded-2xl"
          />

          <div className="space-y-3">
            <span className="text-xs bg-hospital-50 text-hospital-700 font-bold px-3 py-1 rounded-full">
              {selectedBlog.category}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{selectedBlog.title}</h2>
            <div className="flex items-center gap-4 text-xs text-slate-500 font-semibold border-b border-slate-100 pb-4">
              <span>By {selectedBlog.author}</span>
              <span>•</span>
              <span>Published {selectedBlog.publishedAt}</span>
              <span>•</span>
              <span>{selectedBlog.readTime}</span>
            </div>
          </div>

          <div className="prose prose-slate max-w-none text-xs sm:text-sm leading-relaxed whitespace-pre-line text-slate-700">
            {selectedBlog.content}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filtered.map((blog) => (
            <div
              key={blog._id}
              onClick={() => setSelectedBlog(blog)}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-md hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="h-48 overflow-hidden relative">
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
                  <p className="text-xs text-slate-600 line-clamp-3">
                    {blog.summary}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 text-[11px] font-semibold text-slate-400 flex justify-between items-center border-t border-slate-50 mt-2">
                <span>By {blog.author}</span>
                <span className="text-hospital-600 font-bold group-hover:underline">Read Article →</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
