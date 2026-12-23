import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { ASSET_PATHS } from '../services/defaultData';

export default function NotFound() {
  return (
    <>
      <SeoHead title="Page Not Found (404)" noIndex />
      <section
        className="section-dark"
        style={{
          minHeight: '85vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: 'var(--nav-height)',
          textAlign: 'center',
        }}
      >
        <div className="container" style={{ maxWidth: '620px' }}>
          <img
            src={ASSET_PATHS.logoImage}
            alt="Mahavir Clinic"
            width="78"
            height="78"
            style={{ height: '78px', width: 'auto', margin: '0 auto 1.5rem' }}
          />
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Error 404</div>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#2B2216', marginBottom: '0.85rem' }}>
            Page Not Found
          </h1>
          <p style={{ color: '#5A4C3A', marginBottom: '2rem', lineHeight: 1.7 }}>
            The page you requested may have moved or its route is currently unavailable. Return to the Mahavir Clinic homepage or browse our clinic locations.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-gold">
              <ArrowLeft size={16} aria-hidden="true" /> Return Home
            </Link>
            <Link to="/locations" className="btn btn-outline-gold">
              View Locations
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
