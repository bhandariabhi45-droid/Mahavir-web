import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PageBanner, { PAGE_BANNERS } from '../components/PageBanner';
import AppointmentForm from '../components/AppointmentForm';
import { renderClinicalIcon } from '../components/ServiceCard';
import { useWebsite } from '../context/WebsiteContext';
import { sanitizeImageSrc } from '../services/security';

const CATEGORY_BANNERS = {
  Orthopaedics: PAGE_BANNERS.orthopaedics,
  'IV Therapy': PAGE_BANNERS.wellness,
  Diagnostics: '/assets/wellness/well-9.webp',
  Wellness: PAGE_BANNERS.programs,
};

export default function ServiceDetails() {
  const { slug } = useParams();
  const { publishedServices, publishedWellness, locations } = useWebsite();

  const allPublished = [...publishedServices, ...publishedWellness];
  const service = allPublished.find((s) => s.slug === slug);

  if (!service) {
    return (
      <>
        <SeoHead title="Service Not Found" noIndex />
        <PageBanner
          title="Service Not Found or Unpublished"
          description="This service is either unavailable or awaiting clinic verification and publication."
          image={PAGE_BANNERS.services}
          style={{ minHeight: '70vh', display: 'flex', alignItems: 'center' }}
        >
          <Link to="/services" className="btn btn-gold" style={{ marginTop: '1.5rem' }}>
            Browse Published Services
          </Link>
        </PageBanner>
      </>
    );
  }

  const assignedBranches = locations.filter(
    (b) =>
      (service.assignedBranches || []).includes(b.id) ||
      (b.availableServices || []).includes(service.id)
  );
  const bannerImage = service.image || CATEGORY_BANNERS[service.category] || PAGE_BANNERS.services;
  const safeServiceImg = sanitizeImageSrc(service.image);
  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Services', to: '/services' },
    { label: service.name, to: `/services/${service.slug}` },
  ];
  const serviceSchema = {
    '@type': service.category === 'Orthopaedics' ? 'MedicalProcedure' : 'Service',
    name: service.name,
    description: service.fullDescription || service.shortDescription || service.description,
    provider: {
      '@type': 'MedicalClinic',
      name: 'Mahavir Clinic',
    },
  };

  return (
    <>
      <SeoHead
        title={service.name}
        description={service.shortDescription || service.description}
        breadcrumbs={breadcrumbs}
        schema={serviceSchema}
      />

      <PageBanner
        eyebrow={service.category}
        title={service.name}
        description={service.shortDescription || service.description}
        image={bannerImage}
        breadcrumbs={breadcrumbs}
        topContent={(
          <Link
            to="/services"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              color: '#7A5408',
              fontWeight: 600,
              fontSize: '0.86rem',
              marginBottom: '1rem',
            }}
          >
            <ArrowLeft size={15} aria-hidden="true" /> Back to All Services
          </Link>
        )}
      />

      <section className="section section-ivory">
        <div className="container">
          <div className="grid-2" style={{ gap: '2.5rem', alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {safeServiceImg && (
                <div style={{ borderRadius: '14px', overflow: 'hidden', border: '1px solid var(--border-gold)' }}>
                  <img
                    src={safeServiceImg}
                    alt={`${service.name} — ${service.category}`}
                    loading="lazy"
                    style={{ width: '100%', maxHeight: '360px', objectFit: 'cover' }}
                  />
                </div>
              )}

              <div className="luxury-card" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1rem' }}>
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '12px',
                      background: 'rgba(212, 160, 23, 0.12)',
                      display: 'grid',
                      placeItems: 'center',
                      color: '#7A5408',
                    }}
                  >
                    {renderClinicalIcon(service.icon, { size: 22 }, service.category)}
                  </div>
                  <h2 style={{ fontSize: '1.8rem' }}>Clinical Overview</h2>
                </div>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.78, marginBottom: '1.25rem' }}>
                  {service.fullDescription || service.description}
                </p>

                {service.purpose && (
                  <div style={{ padding: '1rem', borderRadius: '10px', background: 'var(--bg-page)', borderLeft: '3px solid var(--gold-primary)', marginBottom: '1rem' }}>
                    <strong style={{ display: 'block', fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#7A5408' }}>
                      Intended Clinical Purpose
                    </strong>
                    <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                      {service.purpose}
                    </p>
                  </div>
                )}

                {service.consultationInfo && (
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                    <ShieldCheck size={18} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{service.consultationInfo}</span>
                  </div>
                )}
              </div>

              {service.highlights?.length > 0 && (
                <div className="luxury-card" style={{ padding: '1.75rem' }}>
                  <h3 style={{ fontSize: '1.45rem', marginBottom: '0.9rem' }}>Consultation Scope</h3>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                    {service.highlights.map((h, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', color: 'var(--text-secondary)' }}>
                        <CheckCircle2 size={16} color="#7A5408" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="luxury-card" style={{ padding: '1.75rem' }}>
                <h3 style={{ fontSize: '1.45rem', marginBottom: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <MapPin size={18} color="#7A5408" aria-hidden="true" /> Available at Clinic Branches
                </h3>
                {assignedBranches.length > 0 ? (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                    {assignedBranches.map((b) => (
                      <Link key={b.id} to={`/locations/${b.slug}`} className="btn btn-outline-dark btn-sm">
                        {b.name} {!b.isActive ? '(Demo)' : ''}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    Branch availability pending assignment in Admin.
                  </p>
                )}
              </div>
            </div>

            <div>
              <h2 style={{ fontSize: '1.9rem', marginBottom: '0.5rem' }}>Enquire About {service.name}</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem', fontSize: '0.95rem' }}>
                Choose your preferred branch and consultation date below.
              </p>
              <AppointmentForm
                defaultBranchId={assignedBranches[0]?.id || ''}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
