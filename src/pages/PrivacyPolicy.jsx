import React from 'react';
import SeoHead from '../components/SeoHead';
import PageBanner, { PAGE_BANNERS } from '../components/PageBanner';
import { useWebsite } from '../context/WebsiteContext';

export default function PrivacyPolicy() {
  const { footer } = useWebsite();
  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Privacy Policy', to: '/privacy-policy' },
  ];

  return (
    <>
      <SeoHead
        title="Privacy Policy"
        description="Privacy Policy for the Mahavir Clinic website."
        breadcrumbs={breadcrumbs}
      />
      <PageBanner
        eyebrow={<>Legal &amp; Governance</>}
        title="Privacy Policy"
        image={PAGE_BANNERS.legal}
        breadcrumbs={breadcrumbs}
      />
      <section className="section section-ivory">
        <div className="container" style={{ maxWidth: '840px' }}>
          <div className="luxury-card" style={{ padding: '2.25rem', lineHeight: 1.8, color: 'var(--text-secondary)' }}>
            <h2 style={{ fontSize: '1.7rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>
              Data Handling &amp; LocalStorage Notice
            </h2>
            <p style={{ marginBottom: '1.25rem' }}>{footer?.privacyPolicy}</p>
            <p>
              Any enquiries submitted through this frontend demonstration remain exclusively inside your own browser&apos;s LocalStorage until cleared or exported via the Admin Backup Manager.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
