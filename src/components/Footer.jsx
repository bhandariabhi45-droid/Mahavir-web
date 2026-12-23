import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Shield } from 'lucide-react';
import { ASSET_PATHS } from '../services/defaultData';
import { useWebsite } from '../context/WebsiteContext';
import { sanitizeSafeUrl } from '../services/security';

export default function Footer() {
  const { footer, settings, activeBranches, sortedBranches } = useWebsite();
  const branchesToDisplay = activeBranches.length > 0 ? activeBranches : sortedBranches;
  const safePhoneHref = sanitizeSafeUrl(`tel:${settings?.primaryPhone || ''}`, { allowRelative: false, allowTelMail: true });
  const safeEmailHref = sanitizeSafeUrl(`mailto:${settings?.primaryEmail || ''}`, { allowRelative: false, allowTelMail: true });

  return (
    <footer
      style={{
        background: 'linear-gradient(180deg, #F5ECDA 0%, #ECE0C6 100%)',
        color: '#2B2216',
        borderTop: '1px solid rgba(212, 160, 23, 0.42)',
      }}
    >
      <div className="container" style={{ paddingTop: '2.25rem', paddingBottom: '1.35rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.75rem',
            paddingBottom: '1.5rem',
            borderBottom: '1px solid rgba(168, 121, 18, 0.22)',
            alignItems: 'start',
          }}
        >
          {/* Brand & Essential Contact */}
          <div>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.65rem' }}>
              <img
                src={ASSET_PATHS.logoImage}
                alt={settings?.clinicName || 'Mahavir Clinic'}
                width="48"
                height="48"
                loading="lazy"
                style={{ height: '48px', width: 'auto', objectFit: 'contain' }}
              />
              <div>
                <div className="font-display" style={{ fontSize: '1.2rem', fontWeight: 700, color: '#7A5408' }}>
                  {settings?.clinicName || 'MAHAVIR CLINIC'}
                </div>
                <div style={{ fontSize: '0.78rem', color: '#4A3D2C' }}>
                  Orthopaedics &amp; Personalized Wellness
                </div>
              </div>
            </Link>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.86rem', color: '#4A3D2C' }}>
              {safePhoneHref && (
                <a href={safePhoneHref} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Phone size={13} color="#7A5408" aria-hidden="true" /> {settings.primaryPhone}
                </a>
              )}
              {safeEmailHref && (
                <a href={safeEmailHref} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Mail size={13} color="#7A5408" aria-hidden="true" /> {settings.primaryEmail}
                </a>
              )}
            </div>
          </div>

          {/* Main Links */}
          <nav aria-label="Footer navigation">
            <h2 style={{ color: '#7A5408', fontSize: '1.08rem', marginBottom: '0.65rem' }}>Quick Links</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.45rem 0.9rem', fontSize: '0.88rem' }}>
              {(footer?.quickLinks || []).map((link, idx) => {
                const safePath = sanitizeSafeUrl(link.path) || '/';
                return (
                  <Link key={idx} to={safePath} style={{ color: '#3F3323', padding: '0.15rem 0' }}>
                    {link.label}
                  </Link>
                );
              })}
              <Link to="/orthopaedics" style={{ color: '#3F3323', padding: '0.15rem 0' }}>Orthopaedics</Link>
              <Link to="/wellness" style={{ color: '#3F3323', padding: '0.15rem 0' }}>IV &amp; Wellness</Link>
              <Link
                to="/admin/login"
                style={{ color: '#7A5408', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.3rem', padding: '0.15rem 0' }}
              >
                <Shield size={12} aria-hidden="true" /> Admin Portal
              </Link>
            </div>
          </nav>

          {/* 4 Clinic Branches (Compact) */}
          {footer?.showBranchesInFooter !== false && (
            <div>
              <h2 style={{ color: '#7A5408', fontSize: '1.08rem', marginBottom: '0.65rem' }}>
                Clinic Branches ({branchesToDisplay.length})
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: branchesToDisplay.length === 1 ? 'minmax(0, 1fr)' : 'repeat(2, minmax(0, 1fr))', gap: '0.45rem', fontSize: '0.84rem' }}>
                {branchesToDisplay.map((branch) => (
                  <Link
                    key={branch.id}
                    to={`/locations/${branch.slug}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      padding: '0.42rem 0.65rem',
                      borderRadius: '6px',
                      background: 'rgba(255, 253, 248, 0.85)',
                      border: '1px solid rgba(168, 121, 18, 0.28)',
                      color: '#2B2216',
                      fontWeight: 500,
                    }}
                  >
                    <MapPin size={12} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0 }} />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {branch.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Copyright & Legal */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            paddingTop: '1rem',
            fontSize: '0.84rem',
            color: '#4A3D2C',
          }}
        >
          <span>
            {(footer?.copyrightText || `© ${new Date().getFullYear()} Mahavir Clinic. All rights reserved.`)
              .replace(/\s*Frontend demonstration build\.?/gi, '')
              .trim()}
          </span>
          <div style={{ display: 'flex', gap: '1.15rem', flexWrap: 'wrap' }}>
            <Link to="/privacy-policy" style={{ color: '#3F3323', fontWeight: 500 }}>Privacy Policy</Link>
            <Link to="/terms" style={{ color: '#3F3323', fontWeight: 500 }}>Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
