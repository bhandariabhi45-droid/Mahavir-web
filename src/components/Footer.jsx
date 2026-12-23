import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Shield } from 'lucide-react';
import { ASSET_PATHS } from '../services/defaultData';
import { useWebsite } from '../context/WebsiteContext';

export default function Footer() {
  const { footer, settings, activeBranches, sortedBranches } = useWebsite();
  const branchesToDisplay = activeBranches.length > 0 ? activeBranches : sortedBranches;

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
                style={{ height: '48px', width: 'auto', objectFit: 'contain' }}
              />
              <div>
                <div className="font-display" style={{ fontSize: '1.2rem', fontWeight: 700, color: '#7A5408' }}>
                  {settings?.clinicName || 'MAHAVIR CLINIC'}
                </div>
                <div style={{ fontSize: '0.72rem', color: '#5A4C3A' }}>
                  Orthopaedics &amp; Personalized Wellness
                </div>
              </div>
            </Link>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.84rem', color: '#4A3D2C' }}>
              {settings?.primaryPhone && (
                <a href={`tel:${settings.primaryPhone}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Phone size={13} color="#A87912" /> {settings.primaryPhone}
                </a>
              )}
              {settings?.primaryEmail && (
                <a href={`mailto:${settings.primaryEmail}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Mail size={13} color="#A87912" /> {settings.primaryEmail}
                </a>
              )}
            </div>
          </div>

          {/* Main Links */}
          <div>
            <h4 style={{ color: '#7A5408', fontSize: '1.05rem', marginBottom: '0.65rem' }}>Quick Links</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.4rem 0.9rem', fontSize: '0.86rem' }}>
              {(footer?.quickLinks || []).map((link, idx) => (
                <Link key={idx} to={link.path} style={{ color: '#4A3D2C' }}>
                  {link.label}
                </Link>
              ))}
              <Link to="/orthopaedics" style={{ color: '#4A3D2C' }}>Orthopaedics</Link>
              <Link to="/wellness" style={{ color: '#4A3D2C' }}>IV &amp; Wellness</Link>
              <Link
                to="/admin/login"
                style={{ color: '#8C6209', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
              >
                <Shield size={12} /> Admin Portal
              </Link>
            </div>
          </div>

          {/* 4 Clinic Branches (Compact) */}
          {footer?.showBranchesInFooter !== false && (
            <div>
              <h4 style={{ color: '#7A5408', fontSize: '1.05rem', marginBottom: '0.65rem' }}>
                Clinic Branches ({branchesToDisplay.length})
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: branchesToDisplay.length === 1 ? 'minmax(0, 1fr)' : 'repeat(2, minmax(0, 1fr))', gap: '0.45rem', fontSize: '0.82rem' }}>
                {branchesToDisplay.map((branch) => (
                  <Link
                    key={branch.id}
                    to={`/locations/${branch.slug}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      padding: '0.38rem 0.6rem',
                      borderRadius: '6px',
                      background: 'rgba(255, 253, 248, 0.72)',
                      border: '1px solid rgba(168, 121, 18, 0.22)',
                      color: '#2B2216',
                      fontWeight: 500,
                    }}
                  >
                    <MapPin size={12} color="#A87912" style={{ flexShrink: 0 }} />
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
            fontSize: '0.8rem',
            color: '#5A4C3A',
          }}
        >
          <span>
            {(footer?.copyrightText || `© ${new Date().getFullYear()} Mahavir Clinic. All rights reserved.`)
              .replace(/\s*Frontend demonstration build\.?/gi, '')
              .trim()}
          </span>
          <div style={{ display: 'flex', gap: '1.15rem', flexWrap: 'wrap' }}>
            <Link to="/privacy-policy" style={{ color: '#4A3D2C', fontWeight: 500 }}>Privacy Policy</Link>
            <Link to="/terms" style={{ color: '#4A3D2C', fontWeight: 500 }}>Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
