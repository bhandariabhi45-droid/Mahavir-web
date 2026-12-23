import React, { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  Bone,
  CalendarCheck,
  Database,
  ExternalLink,
  FileText,
  HelpCircle,
  Home,
  Info,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  MessageSquareQuote,
  Navigation,
  Package,
  Palette,
  Phone,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { ASSET_PATHS } from '../services/defaultData';
import { useAuth } from '../context/AuthContext';
import { useWebsite } from '../context/WebsiteContext';
import SeoHead from '../components/SeoHead';
import './admin.css';

const ADMIN_LINKS = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/homepage', label: 'Homepage Management', icon: Home },
  { to: '/admin/navigation', label: 'Navigation Management', icon: Navigation },
  { to: '/admin/doctors', label: 'Doctor Management', icon: Users },
  { to: '/admin/about', label: 'About Clinic', icon: Info },
  { to: '/admin/services', label: 'Orthopaedic Services', icon: Bone },
  { to: '/admin/wellness', label: 'IV & Wellness', icon: Sparkles },
  { to: '/admin/programs', label: 'Programs & Packages', icon: Package },
  { to: '/admin/locations', label: 'Clinic Locations', icon: MapPin },
  { to: '/admin/testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { to: '/admin/faqs', label: 'FAQ Management', icon: HelpCircle },
  { to: '/admin/enquiries', label: 'Appointment Enquiries', icon: CalendarCheck },
  { to: '/admin/contact', label: 'Contact Management', icon: Phone },
  { to: '/admin/footer', label: 'Footer Management', icon: FileText },
  { to: '/admin/theme', label: 'Theme Settings', icon: Palette },
  { to: '/admin/backup', label: 'Backup & Restore', icon: Database },
];

export default function AdminLayout() {
  const { logout, session } = useAuth();
  const { storageStats, storageError, clearStorageError, enquiries } = useWebsite();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const newEnquiryCount = enquiries.filter((e) => e.status === 'New').length;

  useEffect(() => {
    if (!sidebarOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sidebarOpen]);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="admin-shell">
      <SeoHead title="Admin CMS" description="Mahavir Clinic Admin Content Management Portal" noIndex />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {sidebarOpen && (
        <div
          aria-hidden="true"
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.55)',
            zIndex: 45,
          }}
        />
      )}

      <aside id="admin-sidebar" className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-brand">
          <img
            src={ASSET_PATHS.logoImage}
            alt="Mahavir Clinic"
            width="38"
            height="38"
            style={{ height: '38px', width: 'auto' }}
          />
          <div style={{ flex: 1 }}>
            <div className="font-display" style={{ fontSize: '1.1rem', fontWeight: 700, color: '#7A5408', lineHeight: 1.1 }}>
              MAHAVIR CLINIC
            </div>
            <div style={{ fontSize: '0.68rem', color: '#5A4C3A', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Admin CMS (Demo)
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="admin-mobile-trigger"
            aria-label="Close admin sidebar"
            style={{ color: '#7A5408', minWidth: '40px', minHeight: '40px', alignItems: 'center', justifyContent: 'center' }}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Admin navigation" className="admin-nav-list">
          {ADMIN_LINKS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) => `admin-nav-link ${isActive ? 'active' : ''}`}
            >
              <Icon size={16} aria-hidden="true" style={{ flexShrink: 0 }} />
              <span style={{ flex: 1 }}>{label}</span>
              {to === '/admin/enquiries' && newEnquiryCount > 0 && (
                <span
                  aria-label={`${newEnquiryCount} new enquiries`}
                  style={{
                    fontSize: '0.7rem',
                    padding: '0.1rem 0.45rem',
                    borderRadius: '999px',
                    background: '#D4A017',
                    color: '#231B0E',
                    fontWeight: 700,
                  }}
                >
                  {newEnquiryCount}
                </span>
              )}
            </NavLink>
          ))}

          <div style={{ marginTop: '0.65rem', paddingTop: '0.65rem', borderTop: '1px solid rgba(168,121,18,0.22)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="admin-nav-link"
              style={{ color: '#7A5408', fontWeight: 600 }}
            >
              <ExternalLink size={16} aria-hidden="true" />
              <span>Website Preview</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="admin-nav-link"
              style={{ width: '100%', textAlign: 'left', color: '#9E2A1E', fontWeight: 600 }}
            >
              <LogOut size={16} aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </nav>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="btn btn-outline-dark btn-sm admin-mobile-trigger"
              aria-label="Open admin sidebar"
              aria-expanded={sidebarOpen}
              aria-controls="admin-sidebar"
            >
              <Menu size={18} aria-hidden="true" />
            </button>
            <div>
              <strong style={{ fontSize: '0.95rem' }}>Mahavir Clinic CMS</strong>
              <span style={{ marginLeft: '0.6rem', fontSize: '0.75rem', color: '#5E503E' }}>
                Signed in as {session?.username || 'admin'} (Demo Session)
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            <span
              className="badge"
              style={{
                background: storageStats.isNearLimit ? '#FDE8E6' : '#FAF8F2',
                color: storageStats.isNearLimit ? '#9A271B' : '#5E503E',
                border: '1px solid rgba(17,17,17,0.12)',
              }}
            >
              Storage: {storageStats.mahavirKB} KB / {storageStats.quotaKB} KB ({storageStats.percentUsed}%)
            </span>
            <Link to="/" className="btn btn-dark btn-sm">
              View Public Site
            </Link>
          </div>
        </header>

        <main id="main-content" tabIndex={-1} className="admin-content">
          {storageError && (
            <div role="alert" className="admin-toast" style={{ background: '#FDE8E6', borderColor: '#B4382A', color: '#7D2016' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <AlertTriangle size={18} aria-hidden="true" /> {storageError}
              </span>
              <button type="button" onClick={clearStorageError} style={{ fontWeight: 700 }}>
                Dismiss
              </button>
            </div>
          )}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
