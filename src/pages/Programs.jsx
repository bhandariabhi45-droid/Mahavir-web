import React, { useRef, useState } from 'react';
import { CheckCircle2, Clock, Info } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PageBanner, { PAGE_BANNERS } from '../components/PageBanner';
import AppointmentForm from '../components/AppointmentForm';
import { useWebsite } from '../context/WebsiteContext';

export default function Programs() {
  const { homepage, publishedPrograms, locations } = useWebsite();
  const ps = homepage?.programsSection || {};
  const formRef = useRef(null);

  const handleEnquire = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Programs', to: '/programs' },
  ];

  return (
    <>
      <SeoHead
        title="Wellness & Recovery Programs"
        description={ps.description || 'Structured recovery and consultation program templates at Mahavir Clinic.'}
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow={ps.eyebrow || 'Structured Care Templates'}
        title={ps.heading || 'Wellness & Recovery Programs'}
        description={ps.description}
        image={PAGE_BANNERS.programs}
        breadcrumbs={breadcrumbs}
      />

      <section className="section section-ivory">
        <div className="container">
          <div className="notice-banner" style={{ marginBottom: '2rem' }}>
            <Info size={18} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Program Notice:</strong> Program outlines and optional pricing are configurable by clinic administration. Where no fee is listed, consultation charges and program fees are confirmed directly by the clinic following initial clinical evaluation.
            </div>
          </div>

          <h2 className="sr-only">Available Care Programs</h2>

          {publishedPrograms.length === 0 ? (
            <div className="notice-banner">
              No published programs currently available. Add or publish programs in Admin &rarr; Programs &amp; Packages.
            </div>
          ) : (
            <div className="grid-3">
              {publishedPrograms.map((prog) => {
                const branchNames = locations
                  .filter((l) => (prog.assignedBranches || []).includes(l.id))
                  .map((l) => l.name);

                return (
                  <article
                    key={prog.id}
                    className="luxury-card"
                    style={{
                      padding: '1.85rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '1.25rem',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.8rem' }}>
                        <span className="badge badge-gold">
                          <Clock size={12} aria-hidden="true" /> {prog.duration}
                        </span>
                        {prog.isDemoTemplate && <span className="badge badge-demo">Template</span>}
                      </div>

                      <h3 style={{ fontSize: '1.65rem', marginBottom: '0.6rem' }}>{prog.name}</h3>
                      <p style={{ fontSize: '0.93rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '1.1rem' }}>
                        {prog.description}
                      </p>

                      <strong style={{ display: 'block', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#7A5408', marginBottom: '0.5rem' }}>
                        Included Consultation Steps
                      </strong>
                      <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.88rem', marginBottom: '1rem' }}>
                        {(prog.includedServices || []).map((svc, idx) => (
                          <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <CheckCircle2 size={15} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0 }} />
                            <span>{svc}</span>
                          </li>
                        ))}
                      </ul>

                      {branchNames.length > 0 && (
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                          Branches: {branchNames.join(', ')}
                        </div>
                      )}
                    </div>

                    <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ fontWeight: 600, color: '#7A5408', fontSize: '0.92rem' }}>
                        {prog.price ? prog.price : 'Upon Consultation'}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleEnquire(prog)}
                        className="btn btn-gold btn-sm"
                      >
                        Enquire
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section ref={formRef} className="section section-dark">
        <div className="container" style={{ maxWidth: '880px' }}>
          <div className="section-header centered">
            <div className="eyebrow">Program Enquiry</div>
            <h2 className="section-title">Request Program Details</h2>
          </div>
          <AppointmentForm dark />
        </div>
      </section>
    </>
  );
}
