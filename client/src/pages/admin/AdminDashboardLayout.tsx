import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Users, Briefcase, FileText,
  Image as ImageIcon, LogOut, Menu, X
} from 'lucide-react';

export const AdminDashboardLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Doctors', path: '/admin/doctors', icon: Users },
    { name: 'Services', path: '/admin/services', icon: Briefcase },
    { name: 'Success Stories', path: '/admin/success-stories', icon: ImageIcon },
    { name: 'Blog Posts', path: '/admin/blogs', icon: FileText },
    { name: 'Gallery', path: '/admin/gallery', icon: ImageIcon },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-slate-950 text-slate-300">
      <div className="p-6 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-hospital-700 to-gold-500 flex items-center justify-center font-bold text-white">
            S
          </div>
          <div>
            <h2 className="text-white font-bold tracking-tight leading-tight">Srikanth Dental</h2>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest">Admin Portal</p>
          </div>
        </div>
        <button className="lg:hidden text-slate-400 hover:text-white" onClick={() => setSidebarOpen(false)}>
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1 custom-scrollbar">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-hospital-700 text-white shadow-md'
                  : 'hover:bg-slate-900 hover:text-white'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-gold-300' : 'text-slate-500'}`} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-900 p-4 rounded-xl mb-4 border border-slate-800">
          <p className="text-xs text-white font-bold truncate">{user?.name}</p>
          <p className="text-[10px] text-slate-500 truncate">{user?.email}</p>
          <span className="inline-block mt-2 bg-slate-800 text-slate-300 text-[10px] px-2 py-0.5 rounded font-bold uppercase">
            {user?.role}
          </span>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-red-950/50 hover:bg-red-900/80 text-red-400 hover:text-red-300 text-xs font-bold rounded-xl transition-all border border-red-900/50"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 fixed inset-y-0 z-20 shadow-2xl">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm" onClick={() => setSidebarOpen(false)}></div>
          <div className="fixed inset-y-0 left-0 w-72 shadow-2xl animate-slideRight">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 lg:pl-64 flex flex-col min-h-screen relative">
        {/* Top Header */}
        <header className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-slate-200 h-16 flex items-center justify-between px-4 sm:px-8 shadow-sm">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-600 hover:text-hospital-700 bg-slate-100 rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-bold text-slate-900 truncate hidden sm:block">
              {navItems.find(i => i.path === location.pathname)?.name || 'Dashboard'}
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <Link to="/" target="_blank" className="text-xs font-semibold text-hospital-700 hover:underline flex items-center gap-1.5 bg-hospital-50 px-3 py-1.5 rounded-full border border-hospital-100">
              <span>View Live Website</span>
              <span className="text-[10px]">↗</span>
            </Link>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="flex-1 p-4 sm:p-8 overflow-x-hidden">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
};
