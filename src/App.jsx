import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { WebsiteProvider } from './context/WebsiteContext';
import BoneCursor from './components/BoneCursor';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import Doctors from './pages/Doctors';
import DoctorDetails from './pages/DoctorDetails';
import Orthopaedics from './pages/Orthopaedics';
import Wellness from './pages/Wellness';
import Services from './pages/Services';
import ServiceDetails from './pages/ServiceDetails';
import Programs from './pages/Programs';
import Locations from './pages/Locations';
import LocationDetails from './pages/LocationDetails';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import NotFound from './pages/NotFound';

// Admin Pages
import AdminLogin from './admin/AdminLogin';
import AdminLayout from './admin/AdminLayout';
import Dashboard from './admin/Dashboard';
import HomepageManager from './admin/HomepageManager';
import NavigationManager from './admin/NavigationManager';
import DoctorManager from './admin/DoctorManager';
import AboutManager from './admin/AboutManager';
import ServiceManager from './admin/ServiceManager';
import WellnessManager from './admin/WellnessManager';
import ProgramManager from './admin/ProgramManager';
import LocationManager from './admin/LocationManager';
import TestimonialManager from './admin/TestimonialManager';
import FAQManager from './admin/FAQManager';
import EnquiryManager from './admin/EnquiryManager';
import ContactManager from './admin/ContactManager';
import FooterManager from './admin/FooterManager';
import ThemeManager from './admin/ThemeManager';
import BackupManager from './admin/BackupManager';

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 80);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function PublicLayout() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Loader />
      <Navbar />
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <WebsiteProvider>
        <BrowserRouter>
          <ScrollHandler />
          <BoneCursor />
          <Routes>
            {/* Public Website Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/doctors" element={<Doctors />} />
              <Route path="/doctors/:slug" element={<DoctorDetails />} />
              <Route path="/orthopaedics" element={<Orthopaedics />} />
              <Route path="/wellness" element={<Wellness />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceDetails />} />
              <Route path="/programs" element={<Programs />} />
              <Route path="/locations" element={<Locations />} />
              <Route path="/locations/:slug" element={<LocationDetails />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="*" element={<NotFound />} />
            </Route>

            {/* Admin Login & Protected Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="homepage" element={<HomepageManager />} />
              <Route path="navigation" element={<NavigationManager />} />
              <Route path="doctors" element={<DoctorManager />} />
              <Route path="about" element={<AboutManager />} />
              <Route path="services" element={<ServiceManager />} />
              <Route path="wellness" element={<WellnessManager />} />
              <Route path="programs" element={<ProgramManager />} />
              <Route path="locations" element={<LocationManager />} />
              <Route path="testimonials" element={<TestimonialManager />} />
              <Route path="faqs" element={<FAQManager />} />
              <Route path="enquiries" element={<EnquiryManager />} />
              <Route path="contact" element={<ContactManager />} />
              <Route path="footer" element={<FooterManager />} />
              <Route path="theme" element={<ThemeManager />} />
              <Route path="backup" element={<BackupManager />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </WebsiteProvider>
    </AuthProvider>
  );
}
