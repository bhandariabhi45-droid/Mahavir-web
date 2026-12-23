import React from 'react';
import SeoHead from '../components/SeoHead';
import PageBanner, { PAGE_BANNERS } from '../components/PageBanner';
import { useWebsite } from '../context/WebsiteContext';

export default function Terms() {
  const { footer } = useWebsite();
  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Terms & Conditions', to: '/terms' },
  ];

  return (
    <>
      <SeoHead
        title="Terms & Conditions"
        description="Terms and clinical disclaimer for the Mahavir Clinic website."
        breadcrumbs={breadcrumbs}
      />
      <PageBanner
        eyebrow={<>Legal &amp; Governance</>}
        title={<>Terms &amp; Conditions</>}
        image={PAGE_BANNERS.legal}
        breadcrumbs={breadcrumbs}
      />
      <section className="section section-ivory">
        <div className="container" style={{ maxWidth: '840px' }}>
          <div className="luxury-card" style={{ padding: '2.25rem', lineHeight: 1.8, color: 'var(--text-secondary)' }}>
            <h2 style={{ fontSize: '1.7rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>
              Clinical Content &amp; Usage Terms
            </h2>
            <p style={{ marginBottom: '1.25rem' }}>{footer?.termsAndConditions}</p>
            <p>
              Unverified wellness proposals, demo clinic branches, and development placeholders are transparently labeled until formally verified and published by Mahavir Clinic administration.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
