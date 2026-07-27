import React, { useState, useEffect } from 'react';
import { galleryService } from '../../services/api';
import { GalleryItem } from '../../types';
import { Plus, Trash2, Search, X } from 'lucide-react';
import { ImageUpload } from '../../components/ImageUpload';

export const GalleryMgmt: React.FC = () => {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>('');

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Facility',
    imageUrl: '',
    description: ''
  });

  const fetchGallery = async () => {
    try {
      setLoading(true);
      const res = await galleryService.getAll();
      if (res.gallery) setGallery(res.gallery);
    } catch (err) {
      console.error('Error fetching gallery:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const handleOpenModal = () => {
    setFormData({
      title: '',
      category: 'Facility',
      imageUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop',
      description: ''
    });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await galleryService.create(formData);
      fetchGallery();
      handleCloseModal();
    } catch (err) {
      console.error('Error adding photo:', err);
      alert('Failed to add photo');
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this photo from gallery?')) {
      try {
        await galleryService.delete(id);
        fetchGallery();
      } catch (err) {
        console.error('Error deleting photo:', err);
        alert('Failed to delete photo');
      }
    }
  };

  const filtered = gallery.filter(g =>
    g.title.toLowerCase().includes(search.toLowerCase()) ||
    g.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Hospital Photo Gallery</h1>
          <p className="text-sm text-slate-500">Manage facility photos, surgical suite tours, and diagnostic bay images</p>
        </div>
        <button
          onClick={handleOpenModal}
          className="flex items-center gap-2 bg-hospital-700 hover:bg-hospital-800 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-md transition-all"
        >
          <Plus className="w-4 h-4" /> Add Photo
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search photo by title or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-hospital-500/20 focus:border-hospital-500"
        />
      </div>

      {/* Grid of gallery photos */}
      {loading ? (
        <div className="p-8 text-center text-slate-400">Loading gallery...</div>
      ) : filtered.length === 0 ? (
        <div className="p-8 text-center text-slate-400">No gallery photos found</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((item) => (
            <div key={item._id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden group relative">
              <div className="h-44 overflow-hidden relative">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 bg-slate-900/80 text-white px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md">
                  {item.category}
                </span>
                <button
                  onClick={() => handleDelete(item._id)}
                  className="absolute top-3 right-3 p-2 bg-red-600/90 text-white rounded-xl hover:bg-red-700 transition-colors shadow-md opacity-0 group-hover:opacity-100"
                  title="Delete photo"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-slate-900 text-sm line-clamp-1">{item.title}</h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{item.description || 'No description provided.'}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-4">
              <h2 className="text-lg font-bold text-slate-900">Add Photo to Gallery</h2>
              <button onClick={handleCloseModal} className="p-1 hover:bg-slate-100 rounded-lg text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Photo Title</label>
                <input
                  type="text"
                  required
                  placeholder="Digital X-Ray Diagnostic Bay"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-hospital-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-hospital-500 bg-white"
                >
                  <option value="Facility">Facility</option>
                  <option value="Equipment">Equipment</option>
                  <option value="Treatments">Treatments</option>
                </select>
              </div>

              <ImageUpload
                label="Gallery Photo"
                value={formData.imageUrl}
                onChange={(val) => setFormData({ ...formData, imageUrl: val })}
                required
              />

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-hospital-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-hospital-700 hover:bg-hospital-800 text-white rounded-xl text-sm font-semibold"
                >
                  Upload Photo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
