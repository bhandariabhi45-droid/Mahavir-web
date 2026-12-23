import React, { useCallback, useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Menu, Phone, X, MapPin, Shield } from 'lucide-react';
import { ASSET_PATHS } from '../services/defaultData';
import { useWebsite } from '../context/WebsiteContext';
import { useAccessibleDialog } from '../hooks/useAccessibleDialog';
import { sanitizeSafeUrl } from '../services/security';

export default function Navbar() {
  const { navigation, settings, activeBranches, sortedBranches } = useWebsite();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [callModalOpen, setCallModalOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const closeMobile = useCallback(() => setMobileOpen(false), []);
  const closeCallModal = useCallback(() => setCallModalOpen(false), []);
  const mobileDrawerRef = useAccessibleDialog(mobileOpen, closeMobile);
  const callDialogRef = useAccessibleDialog(callModalOpen, closeCallModal);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const visibleItems = [...(navigation?.items || [])]
    .filter((item) => item.isVisible)
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  const branchesForCall = activeBranches.length > 0 ? activeBranches : sortedBranches;

  const handleBookClick = () => {
    setMobileOpen(false);
    const el = document.getElementById('appointment');
    if ((location.pathname === '/' || location.pathname === '/contact') && el) {
      el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    navigate('/contact#appointment');
  };

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 900,
          height: 'var(--nav-height)',
          display: 'flex',
          alignItems: 'center',
          background: scrolled ? 'rgba(250, 246, 236, 0.96)' : 'transparent',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(212, 160, 23, 0.42)'
            : '1px solid transparent',
          boxShadow: scrolled ? '0 8px 28px rgba(122, 84, 8, 0.08)' : 'none',
          transition: 'background 300ms ease, border-color 300ms ease, box-shadow 300ms ease, backdrop-filter 300ms ease',
        }}
      >
        <div
          className="container"
          style={{
            maxWidth: '1360px',
            padding: '0 clamp(1rem, 2.2vw, 1.75rem)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.85rem',
          }}
        >
          {/* Left: Brand Emblem + Wordmark */}
          <Link
            to="/"
            aria-label={settings?.clinicName || 'Mahavir Clinic Home'}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.55rem',
              flexShrink: 0,
            }}
          >
            <img
              src={ASSET_PATHS.logoImage}
              alt="Mahavir Clinic Golden Lotus Emblem"
              width="42"
              height="42"
              style={{
                height: '42px',
                width: 'auto',
                objectFit: 'contain',
                filter: 'drop-shadow(0 2px 6px rgba(168, 121, 18, 0.22))',
              }}
            />
            <div className="nav-brand-text" style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05 }}>
              <span
                className="font-display"
                style={{
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: '#7A5408',
                  whiteSpace: 'nowrap',
                }}
              >
                {settings?.clinicName || 'MAHAVIR CLINIC'}
              </span>
              <span
                style={{
                  fontSize: '0.62rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#4A3D2C',
                  whiteSpace: 'nowrap',
                }}
              >
                Orthopaedics &amp; Wellness
              </span>
            </div>
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="desktop-nav"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'clamp(0.55rem, 0.92vw, 1.05rem)',
            }}
          >
            {visibleItems.map((item) => {
              const safePath = sanitizeSafeUrl(item.path) || '/';
              return (
                <NavLink
                  key={item.id}
                  to={safePath}
                  end={safePath === '/'}
                  style={({ isActive }) => ({
                    fontSize: '0.82rem',
                    fontWeight: isActive ? 700 : 500,
                    letterSpacing: '0.02em',
                    color: isActive ? '#7A5408' : '#2B2216',
                    borderBottom: isActive ? '2px solid #7A5408' : '2px solid transparent',
                    padding: '0.35rem 0',
                    transition: 'color 200ms ease, border-color 200ms ease',
                    whiteSpace: 'nowrap',
                  })}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Right: Action Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
            {navigation?.showCallButton !== false && (
              <button
                type="button"
                onClick={() => setCallModalOpen(true)}
                className="btn btn-outline-gold btn-sm nav-cta-btn"
                style={{ padding: '0.5rem 0.85rem', fontSize: '0.8rem' }}
              >
                <Phone size={13} aria-hidden="true" />
                <span>{navigation?.callButtonLabel || 'Call Now'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleBookClick}
              className="btn btn-gold btn-sm nav-cta-btn"
              style={{ padding: '0.5rem 0.95rem', fontSize: '0.8rem' }}
            >
              <Calendar size={13} aria-hidden="true" />
              <span>{navigation?.bookButtonLabel || 'Book Appointment'}</span>
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="mobile-menu-toggle"
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '8px',
                border: '1px solid rgba(168, 121, 18, 0.45)',
                color: '#7A5408',
                background: '#FFFDF8',
                display: 'none',
                placeItems: 'center',
              }}
            >
              {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <style>{`
          @media (max-width: 1260px) {
            .desktop-nav { display: none !important; }
            .mobile-menu-toggle { display: grid !important; }
          }
          @media (max-width: 600px) {
            .nav-cta-btn { display: none !important; }
          }
          .desktop-nav a:hover {
            color: #7A5408 !important;
          }
        `}</style>
      </header>

      {/* Mobile Navigation Drawer (Warm Cream) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            ref={mobileDrawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 890,
              background: 'linear-gradient(180deg, #FAF6EC 0%, #F2E9D5 100%)',
              padding: 'calc(var(--nav-height) + 1.5rem) 1.5rem 2rem',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '2rem',
            }}
          >
            <nav aria-label="Mobile navigation" style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {visibleItems.map((item) => {
                const safePath = sanitizeSafeUrl(item.path) || '/';
                return (
                  <NavLink
                    key={item.id}
                    to={safePath}
                    end={safePath === '/'}
                    style={({ isActive }) => ({
                      padding: '0.85rem 1rem',
                      borderRadius: '8px',
                      fontSize: '1.05rem',
                      fontWeight: isActive ? 700 : 500,
                      color: '#2B2216',
                      background: isActive ? 'var(--gold-gradient)' : '#FFFDF8',
                      border: '1px solid rgba(168, 121, 18, 0.24)',
                    })}
                  >
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <button type="button" onClick={handleBookClick} className="btn btn-gold" style={{ width: '100%' }}>
                <Calendar size={16} aria-hidden="true" />
                {navigation?.bookButtonLabel || 'Book Appointment'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setCallModalOpen(true);
                }}
                className="btn btn-outline-gold"
                style={{ width: '100%' }}
              >
                <Phone size={16} aria-hidden="true" />
                {navigation?.callButtonLabel || 'Call Now'}
              </button>
              <Link
                to="/admin/login"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  color: '#7A5408',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  padding: '0.6rem',
                }}
              >
                <Shield size={14} aria-hidden="true" /> Admin Dashboard
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Call Branch Selector Modal (Warm Cream) */}
      <AnimatePresence>
        {callModalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="call-branch-dialog-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCallModal}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 995,
              background: 'rgba(43, 34, 22, 0.45)',
              backdropFilter: 'blur(6px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem',
            }}
          >
            <motion.div
              ref={callDialogRef}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '500px',
                background: '#FFFDF8',
                color: '#2B2216',
                border: '1px solid rgba(212, 160, 23, 0.5)',
                borderRadius: '14px',
                padding: '1.6rem',
                boxShadow: '0 24px 64px rgba(122, 84, 8, 0.22)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div>
                  <span className="eyebrow" style={{ marginBottom: '0.25rem' }}>Clinic Directory</span>
                  <h2 id="call-branch-dialog-title" style={{ fontSize: '1.6rem', color: '#7A5408' }}>
                    Call a Clinic Branch
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeCallModal}
                  aria-label="Close call dialog"
                  style={{ color: '#5A4C3A', width: '40px', height: '40px', display: 'grid', placeItems: 'center', borderRadius: '8px' }}
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              {activeBranches.length === 0 && (
                <div className="notice-banner" style={{ marginBottom: '1rem', fontSize: '0.84rem' }}>
                  Verified branch phone numbers have not yet been published in Admin &rarr; Clinic Locations. Showing branch templates below.
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {branchesForCall.map((branch) => {
                  const safeTel = sanitizeSafeUrl(`tel:${branch.phone || ''}`, { allowRelative: false, allowTelMail: true });
                  return (
                    <div
                      key={branch.id}
                      style={{
                        padding: '0.9rem 1rem',
                        borderRadius: '10px',
                        background: '#FAF6EC',
                        border: '1px solid rgba(168, 121, 18, 0.22)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.75rem',
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <strong style={{ fontSize: '0.95rem' }}>{branch.name}</strong>
                          {!branch.isActive && <span className="badge badge-demo">Demo</span>}
                        </div>
                        <div style={{ fontSize: '0.82rem', color: '#5A4C3A', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.2rem' }}>
                          <MapPin size={12} color="#7A5408" aria-hidden="true" />
                          <span>{branch.area}, {branch.city}</span>
                        </div>
                      </div>
                      {safeTel ? (
                        <a href={safeTel} className="btn btn-gold btn-sm">
                          <Phone size={13} aria-hidden="true" /> {branch.phone}
                        </a>
                      ) : (
                        <Link
                          to={`/locations/${branch.slug}`}
                          onClick={closeCallModal}
                          className="btn btn-outline-dark btn-sm"
                        >
                          View Branch
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
