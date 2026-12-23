import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { WebsiteProvider } from './context/WebsiteContext';
import BoneCursor from './components/BoneCursor';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Eager Home for fast LCP; lazy-load secondary and admin routes for minimal initial JS
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const Doctors = lazy(() => import('./pages/Doctors'));
const DoctorDetails = lazy(() => import('./pages/DoctorDetails'));
const Orthopaedics = lazy(() => import('./pages/Orthopaedics'));
const Wellness = lazy(() => import('./pages/Wellness'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetails = lazy(() => import('./pages/ServiceDetails'));
const Programs = lazy(() => import('./pages/Programs'));
const Locations = lazy(() => import('./pages/Locations'));
const LocationDetails = lazy(() => import('./pages/LocationDetails'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const Terms = lazy(() => import('./pages/Terms'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Lazy-loaded Admin Pages (excluded from public initial bundle)
const AdminLogin = lazy(() => import('./admin/AdminLogin'));
const AdminLayout = lazy(() => import('./admin/AdminLayout'));
const Dashboard = lazy(() => import('./admin/Dashboard'));
const HomepageManager = lazy(() => import('./admin/HomepageManager'));
const NavigationManager = lazy(() => import('./admin/NavigationManager'));
const DoctorManager = lazy(() => import('./admin/DoctorManager'));
const AboutManager = lazy(() => import('./admin/AboutManager'));
const ServiceManager = lazy(() => import('./admin/ServiceManager'));
const WellnessManager = lazy(() => import('./admin/WellnessManager'));
const ProgramManager = lazy(() => import('./admin/ProgramManager'));
const LocationManager = lazy(() => import('./admin/LocationManager'));
const TestimonialManager = lazy(() => import('./admin/TestimonialManager'));
const FAQManager = lazy(() => import('./admin/FAQManager'));
const EnquiryManager = lazy(() => import('./admin/EnquiryManager'));
const ContactManager = lazy(() => import('./admin/ContactManager'));
const FooterManager = lazy(() => import('./admin/FooterManager'));
const ThemeManager = lazy(() => import('./admin/ThemeManager'));
const BackupManager = lazy(() => import('./admin/BackupManager'));

function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        minHeight: '55vh',
        display: 'grid',
        placeItems: 'center',
        padding: '2rem',
        color: '#5A4C3A',
        fontWeight: 500,
      }}
    >
      Loading page...
    </div>
  );
}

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
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Loader />
      <Navbar />
      <main id="main-content" tabIndex={-1} style={{ flex: 1 }}>
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <WebsiteProvider>
          <BrowserRouter>
            <ScrollHandler />
            <BoneCursor />
            <Suspense fallback={<RouteFallback />}>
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
            </Suspense>
          </BrowserRouter>
        </WebsiteProvider>
      </AuthProvider>
    </MotionConfig>
  );
}
