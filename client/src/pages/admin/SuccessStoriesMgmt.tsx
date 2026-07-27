import React, { useState, useEffect } from 'react';
import { successStoryService } from '../../services/api';
import { SuccessStory } from '../../types';
import { Plus, Edit2, Trash2, Search, X } from 'lucide-react';
import { ImageUpload } from '../../components/ImageUpload';

export const SuccessStoriesMgmt: React.FC = () => {
  const [stories, setStories] = useState<SuccessStory[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>('');

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingStory, setEditingStory] = useState<SuccessStory | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Restorative Dentistry',
    patientAge: 35,
    beforeImage: '',
    afterImage: '',
    story: '',
    duration: '2 Weeks'
  });

  const fetchStories = async () => {
    try {
      setLoading(true);
      const res = await successStoryService.getAll();
      if (res.successStories) setStories(res.successStories);
    } catch (err) {
      console.error('Error fetching success stories:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStories();
  }, []);

  const handleOpenModal = (storyItem?: SuccessStory) => {
    if (storyItem) {
      setEditingStory(storyItem);
      setFormData({
        title: storyItem.title,
        category: storyItem.category,
        patientAge: storyItem.patientAge,
        beforeImage: storyItem.beforeImage,
        afterImage: storyItem.afterImage,
        story: storyItem.story,
        duration: storyItem.duration
      });
    } else {
      setEditingStory(null);
      setFormData({
        title: '',
        category: 'Restorative Dentistry',
        patientAge: 35,
        beforeImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop',
        afterImage: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop',
        story: '',
        duration: '2 Weeks'
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingStory(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingStory) {
        await successStoryService.update(editingStory._id, formData);
      } else {
        await successStoryService.create(formData);
      }
      fetchStories();
      handleCloseModal();
    } catch (err) {
      console.error('Error saving success story:', err);
      alert('Failed to save story');
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this success story?')) {
      try {
        await successStoryService.delete(id);
        fetchStories();
      } catch (err) {
        console.error('Error deleting story:', err);
        alert('Failed to delete story');
      }
    }
  };

  const filteredStories = stories.filter(s =>
    s.title.toLowerCase().includes(search.toLowerCase()) ||
    s.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Success Stories</h1>
          <p className="text-sm text-slate-500">Manage patient transformation cases and before/after photos</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-hospital-700 hover:bg-hospital-800 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-md transition-all"
        >
          <Plus className="w-4 h-4" /> Add Case Study
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search by case title or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-hospital-500/20 focus:border-hospital-500"
        />
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 border-b border-slate-100 text-xs text-slate-500 font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Patient Age</th>
                <th className="px-6 py-4">Duration</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-slate-400">Loading cases...</td>
                </tr>
              ) : filteredStories.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-slate-400">No cases found</td>
                </tr>
              ) : (
                filteredStories.map((item) => (
                  <tr key={item._id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex -space-x-2 overflow-hidden">
                          <img src={item.beforeImage} alt="Before" className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover" />
                          <img src={item.afterImage} alt="After" className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover" />
                        </div>
                        <div className="font-bold text-slate-900">{item.title}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-hospital-50 text-hospital-700">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-slate-800">
                      {item.patientAge} Yrs
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-500">
                      {item.duration}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenModal(item)}
                          className="p-2 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(item._id)}
                          className="p-2 hover:bg-red-50 rounded-lg text-red-600 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-4">
              <h2 className="text-lg font-bold text-slate-900">
                {editingStory ? 'Edit Success Story' : 'Add New Transformation Case'}
              </h2>
              <button onClick={handleCloseModal} className="p-1 hover:bg-slate-100 rounded-lg text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Case Title</label>
                <input
                  type="text"
                  required
                  placeholder="Full Mouth Dental Implant Rehabilitation"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-hospital-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
                  <input
                    type="text"
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-hospital-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Patient Age</label>
                  <input
                    type="number"
                    required
                    value={formData.patientAge}
                    onChange={(e) => setFormData({ ...formData, patientAge: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-hospital-500"
                  />
                </div>
              </div>

              <ImageUpload
                label="Before Treatment Photo"
                value={formData.beforeImage}
                onChange={(val) => setFormData({ ...formData, beforeImage: val })}
                required
              />

              <ImageUpload
                label="After Treatment Photo"
                value={formData.afterImage}
                onChange={(val) => setFormData({ ...formData, afterImage: val })}
                required
              />

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Treatment Duration</label>
                <input
                  type="text"
                  placeholder="3 Weeks"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-hospital-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Case Description</label>
                <textarea
                  rows={3}
                  value={formData.story}
                  onChange={(e) => setFormData({ ...formData, story: e.target.value })}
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
                  Save Case Study
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
