import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Clock,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Stethoscope,
  Users,
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PageBanner, { PAGE_BANNERS } from '../components/PageBanner';
import ServiceCard from '../components/ServiceCard';
import AppointmentForm from '../components/AppointmentForm';
import { ASSET_PATHS } from '../services/defaultData';
import { useWebsite } from '../context/WebsiteContext';
import { sanitizeImageSrc, sanitizeMapEmbedUrl, sanitizeSafeUrl } from '../services/security';

export default function LocationDetails() {
  const { slug } = useParams();
  const { locations, getDoctorsForBranch, getServicesForBranch } = useWebsite();
  const branch = locations.find((b) => b.slug === slug);

  if (!branch) {
    return (
      <>
        <SeoHead title="Clinic Branch Not Found" noIndex />
        <PageBanner
          title="Clinic Branch Not Found"
          description="The requested clinic branch slug does not match any active or demo branch record."
          image={PAGE_BANNERS.locations}
          style={{ minHeight: '70vh', display: 'flex', alignItems: 'center' }}
        >
          <Link to="/locations" className="btn btn-gold" style={{ marginTop: '1.5rem' }}>
            View All Clinic Locations
          </Link>
        </PageBanner>
      </>
    );
  }

  const branchDoctors = getDoctorsForBranch(branch.id);
  const branchServices = getServicesForBranch(branch.id);
  const hasCoords =
    branch.isActive &&
    branch.latitude !== '' &&
    branch.longitude !== '' &&
    !Number.isNaN(Number(branch.latitude)) &&
    !Number.isNaN(Number(branch.longitude));

  const safeEmbedUrl = sanitizeMapEmbedUrl(branch.googleMapsEmbedUrl);
  const safeDirectionsUrl = sanitizeSafeUrl(branch.googleMapsDirectionsUrl, { allowRelative: false });
  const safeTelUrl = sanitizeSafeUrl(`tel:${branch.phone || ''}`, { allowRelative: false, allowTelMail: true });
  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Clinic Locations', to: '/locations' },
    { label: branch.name, to: `/locations/${branch.slug}` },
  ];
  const branchSchema = {
    '@type': 'MedicalClinic',
    name: `Mahavir Clinic — ${branch.name}`,
    medicalSpecialty: 'Orthopedic',
    address: {
      '@type': 'PostalAddress',
      streetAddress: branch.address,
      addressLocality: branch.area,
      addressRegion: branch.city,
      addressCountry: 'IN',
    },
    ...(branch.phone ? { telephone: branch.phone } : {}),
  };

  return (
    <>
      <SeoHead
        title={branch.name}
        description={`${branch.name} (${branch.area}, ${branch.city}) — ${branch.address}. Doctors, available services, hours, and consultation enquiries.`}
        breadcrumbs={breadcrumbs}
        schema={branchSchema}
      />

      <PageBanner
        title={branch.name}
        description={`${branch.area} · ${branch.city}`}
        image={branch.image || PAGE_BANNERS.locations}
        breadcrumbs={breadcrumbs}
        topContent={(
          <>
            <Link
              to="/locations"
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
              <ArrowLeft size={15} aria-hidden="true" /> Back to All Locations
            </Link>

            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
              {branch.isMainBranch && <span className="badge badge-gold">Main Branch</span>}
              {branch.isActive ? (
                <span className="badge badge-gold">Active Published Branch</span>
              ) : (
                <span className="badge badge-demo">Demo Template · Unpublished</span>
              )}
            </div>
          </>
        )}
      />

      <section className="section section-ivory">
        <div className="container">
          {!branch.isActive && (
            <div className="notice-banner" style={{ marginBottom: '2rem' }}>
              <Info size={18} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong>Unverified Branch Template:</strong> This branch currently displays demo placeholder fields until verified clinic address, phone, opening hours, and map coordinates are saved &amp; published in{' '}
                <Link to="/admin/locations" style={{ textDecoration: 'underline', fontWeight: 600, color: '#7A5408' }}>
                  Admin &rarr; Clinic Locations
                </Link>.
              </div>
            </div>
          )}

          {/* Top Grid: Branch Contact Info + Map / Images */}
          <div className="grid-2" style={{ gap: '2rem', alignItems: 'start', marginBottom: '3.5rem' }}>
            <div className="luxury-card" style={{ padding: '2rem' }}>
              <h2 style={{ fontSize: '1.85rem', marginBottom: '1.25rem' }}>Branch Information</h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem', fontSize: '0.96rem', color: 'var(--text-secondary)', marginBottom: '1.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
                  <MapPin size={18} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <div>
                    <strong style={{ display: 'block', color: 'var(--text-primary)' }}>Clinic Address</strong>
                    <span>{branch.address}</span>
                    <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                      {branch.area}, {branch.city}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
                  <Clock size={18} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <div>
                    <strong style={{ display: 'block', color: 'var(--text-primary)' }}>Opening Days &amp; Hours</strong>
                    <span>{branch.openingDays}</span>
                    <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{branch.openingHours}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
                  <Phone size={18} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <div>
                    <strong style={{ display: 'block', color: 'var(--text-primary)' }}>Telephone</strong>
                    <span>{branch.phone || 'Contact number pending verification'}</span>
                  </div>
                </div>

                {branch.whatsapp && (
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
                    <MessageCircle size={18} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <div>
                      <strong style={{ display: 'block', color: 'var(--text-primary)' }}>WhatsApp</strong>
                      <span>{branch.whatsapp}</span>
                    </div>
                  </div>
                )}

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
                  <Mail size={18} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <div>
                    <strong style={{ display: 'block', color: 'var(--text-primary)' }}>Branch Email</strong>
                    <span>{branch.email || 'Email pending verification'}</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {safeTelUrl && (
                  <a href={safeTelUrl} className="btn btn-gold btn-sm">
                    <Phone size={15} aria-hidden="true" /> Call Branch
                  </a>
                )}
                {safeDirectionsUrl ? (
                  <a
                    href={safeDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-dark btn-sm"
                    aria-label={`Get Google Maps directions to ${branch.name} (opens in new tab)`}
                  >
                    <Navigation size={15} aria-hidden="true" /> Get Directions
                  </a>
                ) : hasCoords ? (
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${branch.latitude},${branch.longitude}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-dark btn-sm"
                    aria-label={`Get Google Maps directions to ${branch.name} (opens in new tab)`}
                  >
                    <Navigation size={15} aria-hidden="true" /> Get Directions
                  </a>
                ) : null}
              </div>
            </div>

            {/* Map & Branch Photos */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div
                className="luxury-card"
                style={{ overflow: 'hidden', height: '300px', background: '#F4ECDA', color: '#2B2216' }}
              >
                {branch.isActive && safeEmbedUrl ? (
                  <iframe
                    title={`Google Map for ${branch.name}`}
                    src={safeEmbedUrl}
                    style={{ width: '100%', height: '100%', border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : hasCoords ? (
                  <iframe
                    title={`Map for ${branch.name}`}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(
                      `${branch.latitude},${branch.longitude}`
                    )}&z=15&output=embed`}
                    style={{ width: '100%', height: '100%', border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div
                    style={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '1.75rem',
                      textAlign: 'center',
                      background: 'radial-gradient(circle at center, #FFFDF8 0%, #F2E7CF 80%)',
                    }}
                  >
                    <MapPin size={32} color="#7A5408" aria-hidden="true" style={{ marginBottom: '0.75rem' }} />
                    <strong style={{ color: '#7A5408', fontSize: '1.1rem', marginBottom: '0.4rem' }}>
                      Google Maps Pending Verification
                    </strong>
                    <p style={{ fontSize: '0.88rem', color: '#5A4C3A', maxWidth: '400px' }}>
                      Add a verified Google Maps Embed URL or real Latitude/Longitude in Admin &rarr; Clinic Locations and publish this branch to activate the live map.
                    </p>
                  </div>
                )}
              </div>

              {branch.images?.length > 0 && (
                <div className="grid-2" style={{ gap: '0.85rem' }}>
                  {branch.images.map((img, i) => {
                    const safeImg = sanitizeImageSrc(img);
                    if (!safeImg) return null;
                    return (
                      <div key={i} style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--border-gold)', height: '140px' }}>
                        <img src={safeImg} alt={`${branch.name} photo ${i + 1}`} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Available Doctors at this Branch */}
          <div style={{ marginBottom: '3.5rem' }}>
            <div className="editorial-rule">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Users size={14} aria-hidden="true" /> Doctors Available at {branch.name}
              </span>
              <span>{branchDoctors.length} Assigned</span>
            </div>

            {branchDoctors.length === 0 ? (
              <div className="notice-banner">
                No doctors are currently assigned to {branch.name}. Assign doctors in Admin &rarr; Clinic Locations or Doctor Management.
              </div>
            ) : (
              <div className="grid-2" style={{ gap: '1.5rem' }}>
                {branchDoctors.map((doc) => (
                  <div key={doc.id} className="luxury-card" style={{ padding: '1.25rem', display: 'flex', gap: '1.25rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <img
                      src={sanitizeImageSrc(doc.photo || ASSET_PATHS.doctorImage)}
                      alt={`${doc.name} — ${doc.specialization}`}
                      loading="lazy"
                      style={{ width: '96px', height: '96px', borderRadius: '12px', objectFit: 'cover', objectPosition: 'center top' }}
                    />
                    <div style={{ flex: 1, minWidth: '200px' }}>
                      <h2 style={{ fontSize: '1.45rem', marginBottom: '0.2rem' }}>{doc.name}</h2>
                      <div style={{ color: '#7A5408', fontSize: '0.88rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                        {doc.qualifications} &middot; {doc.specialization}
                      </div>
                      <Link to={`/doctors/${doc.slug}`} className="btn btn-outline-dark btn-sm">
                        View Doctor Profile
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Available Services ONLY at this Branch */}
          <div>
            <div className="editorial-rule">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Stethoscope size={14} aria-hidden="true" /> Services Available at {branch.name}
              </span>
              <span>{branchServices.length} Services</span>
            </div>

            {branchServices.length === 0 ? (
              <div className="notice-banner">
                No published services are currently assigned to this branch. Manage branch service assignments in Admin &rarr; Clinic Locations.
              </div>
            ) : (
              <div className="grid-3">
                {branchServices.map((svc, idx) => (
                  <ServiceCard key={svc.id} service={svc} index={idx} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container" style={{ maxWidth: '880px' }}>
          <div className="section-header centered">
            <div className="eyebrow">Branch Enquiry</div>
            <h2 className="section-title">
              Request Consultation at {branch.name}
            </h2>
          </div>
          <AppointmentForm dark defaultBranchId={branch.id} />
        </div>
      </section>
    </>
  );
}
