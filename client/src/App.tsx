import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Components
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Patient Pages
import { Home } from './pages/Home';
import { About } from './pages/About';
import { DoctorsPage } from './pages/DoctorsPage';
import { ServicesPage } from './pages/ServicesPage';
import { SuccessStoriesPage } from './pages/SuccessStoriesPage';
import { GalleryPage } from './pages/GalleryPage';
import { TimingsPage } from './pages/TimingsPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { FAQPage } from './pages/FAQPage';

// Admin Pages
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminDashboardLayout } from './pages/admin/AdminDashboardLayout';
import { DoctorsMgmt } from './pages/admin/DoctorsMgmt';
import { ServicesMgmt } from './pages/admin/ServicesMgmt';
import { SuccessStoriesMgmt } from './pages/admin/SuccessStoriesMgmt';
import { BlogsMgmt } from './pages/admin/BlogsMgmt';
import { GalleryMgmt } from './pages/admin/GalleryMgmt';

const PatientLayout: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 bg-slate-50">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

const ProtectedAdminRoute: React.FC = () => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">Loading...</div>;
  return isAuthenticated ? <AdminDashboardLayout /> : <Navigate to="/admin/login" replace />;
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <Routes>
        {/* Patient Portal Routes */}
        <Route path="/" element={<PatientLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="doctors" element={<DoctorsPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="success-stories" element={<SuccessStoriesPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="timings" element={<TimingsPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="faq" element={<FAQPage />} />
        </Route>

        {/* Admin Portal Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<ProtectedAdminRoute />}>
          <Route index element={<Navigate to="/admin/doctors" replace />} />
          <Route path="doctors" element={<DoctorsMgmt />} />
          <Route path="services" element={<ServicesMgmt />} />
          <Route path="success-stories" element={<SuccessStoriesMgmt />} />
          <Route path="blogs" element={<BlogsMgmt />} />
          <Route path="gallery" element={<GalleryMgmt />} />
        </Route>

        {/* 404 Route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
};
