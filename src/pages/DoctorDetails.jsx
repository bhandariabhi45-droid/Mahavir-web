import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Award,
  BookOpen,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PageBanner, { PAGE_BANNERS } from '../components/PageBanner';
import { ASSET_PATHS } from '../services/defaultData';
import { useWebsite } from '../context/WebsiteContext';
import { sanitizeImageSrc } from '../services/security';

export default function DoctorDetails() {
  const { slug } = useParams();
  const { publishedDoctors, locations } = useWebsite();
  const doctor = publishedDoctors.find((d) => d.slug === slug);

  if (!doctor) {
    return (
      <>
        <SeoHead title="Doctor Profile Not Found" noIndex />
        <PageBanner
          title="Doctor Profile Not Found"
          description="The requested doctor profile is unavailable or unpublished."
          image={PAGE_BANNERS.doctor}
          style={{ minHeight: '70vh', display: 'flex', alignItems: 'center' }}
        >
          <Link to="/doctors" className="btn btn-gold" style={{ marginTop: '1.5rem' }}>
            View Doctor Profile
          </Link>
        </PageBanner>
      </>
    );
  }

  const assignedBranches = locations.filter(
    (loc) =>
      (doctor.assignedBranches || []).includes(loc.id) ||
      (loc.assignedDoctors || []).includes(doctor.id)
  );
  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: doctor.name, to: `/doctors/${doctor.slug}` },
  ];
  const physicianSchema = {
    '@type': 'Physician',
    name: doctor.name,
    description: doctor.bio,
    medicalSpecialty: 'Orthopedic',
    alumniOf: doctor.education || [],
    memberOf: (doctor.memberships || []).map((m) => ({
      '@type': 'Organization',
      name: m,
    })),
    worksFor: assignedBranches.map((b) => ({
      '@type': 'MedicalClinic',
      name: `Mahavir Clinic — ${b.name}`,
    })),
  };
  const safePhoto = sanitizeImageSrc(doctor.photo || ASSET_PATHS.doctorImage);

  return (
    <>
      <SeoHead
        title={`${doctor.name} – ${doctor.specialization}`}
        description={doctor.bio}
        breadcrumbs={breadcrumbs}
        schema={physicianSchema}
      />

      <PageBanner
        eyebrow={doctor.specialization}
        title={doctor.name}
        description={`${doctor.qualifications || ''}${doctor.experience ? ` · ${doctor.experience}` : ''}`}
        descriptionStyle={{ color: '#7A5408', fontWeight: 600, fontSize: '1.15rem' }}
        image={PAGE_BANNERS.doctor}
        breadcrumbs={breadcrumbs}
      >
        {publishedDoctors.length > 1 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1.25rem' }}>
            {publishedDoctors.map((d) => (
              <Link
                key={d.id}
                to={`/doctors/${d.slug}`}
                className={d.id === doctor.id ? 'btn btn-gold btn-sm' : 'btn btn-outline-dark btn-sm'}
              >
                {d.name}
              </Link>
            ))}
          </div>
        )}
      </PageBanner>

      <section className="section section-ivory">
        <div className="container">
          <div className="grid-2" style={{ gap: '2rem', alignItems: 'start' }}>
            {/* Left Column: Portrait, Registration & Branch Assignments */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div
                style={{
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '1px solid var(--border-gold)',
                  boxShadow: 'var(--shadow-card)',
                  background: '#F4ECDA',
                }}
              >
                <img
                  src={safePhoto}
                  alt={`${doctor.name} — ${doctor.specialization}`}
                  style={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', objectPosition: 'center top' }}
                />
              </div>

              {doctor.registration && (
                <div className="luxury-card" style={{ padding: '1.35rem', display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <ShieldCheck size={22} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#7A5408', fontWeight: 700 }}>
                      Medical Registration
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.96rem' }}>{doctor.registration}</div>
                  </div>
                </div>
              )}

              {assignedBranches.length > 0 && (
                <div className="luxury-card" style={{ padding: '1.5rem' }}>
                  <h2 style={{ fontSize: '1.35rem', marginBottom: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MapPin size={18} color="#7A5408" aria-hidden="true" /> Clinic Branch Assignments
                  </h2>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))', gap: '0.55rem' }}>
                    {assignedBranches.map((b) => (
                      <Link key={b.id} to={`/locations/${b.slug}`} className="btn btn-outline-dark btn-sm" style={{ justifyContent: 'flex-start' }}>
                        {b.name} {!b.isActive ? '(Demo)' : ''}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Profile, Education, Memberships & Recognitions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="luxury-card" style={{ padding: '1.65rem' }}>
                <h2 style={{ fontSize: '1.65rem', marginBottom: '0.65rem' }}>Professional Profile</h2>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.72 }}>{doctor.bio}</p>
              </div>

              {doctor.education?.length > 0 && (
                <div className="luxury-card" style={{ padding: '1.65rem' }}>
                  <h2 style={{ fontSize: '1.4rem', marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <BookOpen size={18} color="#7A5408" aria-hidden="true" /> Education &amp; Qualifications
                  </h2>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {doctor.education.map((edu, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', color: 'var(--text-secondary)' }}>
                        <CheckCircle2 size={15} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0 }} /> {edu}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {doctor.memberships?.length > 0 && (
                <div className="luxury-card" style={{ padding: '1.65rem' }}>
                  <h2 style={{ fontSize: '1.4rem', marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Users size={18} color="#7A5408" aria-hidden="true" /> Professional Memberships
                  </h2>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {doctor.memberships.map((mem, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', color: 'var(--text-secondary)' }}>
                        <CheckCircle2 size={15} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0 }} /> {mem}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {doctor.awards?.length > 0 && (
                <div className="luxury-card" style={{ padding: '1.65rem' }}>
                  <h2 style={{ fontSize: '1.4rem', marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Award size={18} color="#7A5408" aria-hidden="true" /> Recognitions &amp; Training Milestones
                  </h2>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {doctor.awards.map((aw, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', color: 'var(--text-secondary)' }}>
                        <CheckCircle2 size={15} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0 }} /> {aw}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
