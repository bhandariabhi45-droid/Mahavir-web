import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bone,
  Image as ImageIcon,
  MapPin,
  Package,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import Hero from '../components/Hero';
import { renderClinicalIcon } from '../components/ServiceCard';
import { getBranchGridClass } from '../services/defaultData';
import { useWebsite } from '../context/WebsiteContext';

export default function Home() {
  const {
    homepage,
    about,
    settings,
    publishedDoctors,
    publishedServices,
    wellness,
    publishedWellness,
    publishedPrograms,
    activeBranches,
    sortedBranches,
  } = useWebsite();

  const visibility = homepage?.visibility || {};
  const hl = homepage?.highlights || {};
  const ls = homepage?.locationsSection || {};
  const ws = homepage?.wellnessSection || {};
  const os = homepage?.orthoSection || {};

  const leadDoctor = publishedDoctors[0];
  const orthoCount = publishedServices.filter((s) => s.category === 'Orthopaedics').length;
  const branchesToShow = activeBranches.length > 0 ? activeBranches : sortedBranches;

  const pageHubCards = [
    visibility.about !== false && {
      key: 'about',
      eyebrow: 'About Clinic',
      title: about?.heading || 'Clinical Precision & Patient Care',
      description:
        about?.summary ||
        'Explore our mission, vision, healthcare philosophy, and 4-step patient care journey.',
      to: '/about',
      cta: 'Visit About Page',
      icon: ShieldCheck,
    },
    visibility.doctor !== false &&
      leadDoctor && {
        key: 'doctor',
        eyebrow: 'Lead Specialist',
        title: leadDoctor.name,
        description: `${leadDoctor.qualifications} · ${leadDoctor.specialization}. View verified education, medical registration, and recognitions.`,
        to: `/doctors/${leadDoctor.slug}`,
        cta: 'View Doctor Profile',
        icon: Stethoscope,
      },
    visibility.orthopaedics !== false && {
      key: 'orthopaedics',
      eyebrow: 'Specialized Orthopaedics',
      title: os.heading || 'Orthopaedic & Joint Care',
      description: `Browse ${orthoCount} orthopaedic consultation areas including knee, hip, joint replacement, sports injury, arthroscopy, and spine care.`,
      to: '/orthopaedics',
      cta: 'Explore Orthopaedics',
      icon: Bone,
    },
    visibility.wellness !== false && {
      key: 'wellness',
      eyebrow: 'Preventive & Wellness Vision',
      title: ws.heading || 'Discover a New Approach to Wellness.',
      description:
        publishedWellness.length > 0
          ? `Explore ${publishedWellness.length} clinic-approved preventive and wellness protocols.`
          : `${wellness.length} proposed preventive & wellness consultation categories staged for clinical verification.`,
      to: '/wellness',
      cta: 'Explore IV & Wellness',
      icon: Sparkles,
    },
    visibility.programs !== false && {
      key: 'programs',
      eyebrow: 'Care Outlines',
      title: 'Wellness & Recovery Programs',
      description: `Review ${publishedPrograms.length} structured mobility, bone preservation, and guided wellness consultation programs.`,
      to: '/programs',
      cta: 'View Programs',
      icon: Package,
    },
    visibility.gallery !== false && {
      key: 'gallery',
      eyebrow: 'Visual Tour',
      title: 'Clinic & Brand Gallery',
      description:
        'Explore clinic photographs, specialist portraits, and branch spaces with category filters and lightbox view.',
      to: '/gallery',
      cta: 'Open Gallery',
      icon: ImageIcon,
    },
  ].filter(Boolean);

  const homeSchema = {
    '@type': 'MedicalClinic',
    name: settings?.clinicName || 'Mahavir Clinic',
    description: settings?.seoDescription,
    medicalSpecialty: 'Orthopedic',
    ...(leadDoctor
      ? {
          founder: {
            '@type': 'Physician',
            name: leadDoctor.name,
            medicalSpecialty: 'Orthopedic',
          },
        }
      : {}),
    department: branchesToShow.map((b) => ({
      '@type': 'MedicalClinic',
      name: `${settings?.clinicName || 'Mahavir Clinic'} — ${b.name}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: b.address,
        addressLocality: b.area,
        addressRegion: b.city,
        addressCountry: 'IN',
      },
    })),
  };

  return (
    <>
      <SeoHead
        title="Home"
        description={settings?.seoDescription}
        canonicalPath="/"
        schema={homeSchema}
      />

      {/* 1. Luxury Cream & Gold Hero with Orthopaedic Background */}
      {visibility.hero !== false && <Hero />}

      {/* 2. Concise 4-Pillar Highlights */}
      {visibility.highlights !== false && (
        <section className="section section-white">
          <div className="container">
            <div className="editorial-rule">
              <span>{hl.eyebrow || 'Clinical Standards'}</span>
              <span>04 Pillars</span>
            </div>
            <div className="section-header">
              <h2 className="section-title">{hl.heading || 'Care Built Around Trust & Clarity'}</h2>
            </div>
            <div className="grid-4">
              {(hl.items || []).map((item, idx) => (
                <motion.div
                  key={item.id || idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="luxury-card"
                  style={{ padding: '1.55rem', background: '#FAF6EC' }}
                >
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '10px',
                      background: 'rgba(212, 160, 23, 0.14)',
                      border: '1px solid rgba(212, 160, 23, 0.35)',
                      display: 'grid',
                      placeItems: 'center',
                      color: '#7A5408',
                      marginBottom: '1rem',
                    }}
                  >
                    {renderClinicalIcon(item.icon || 'Award', { size: 20 })}
                  </div>
                  <h3 style={{ fontSize: '1.35rem', marginBottom: '0.45rem' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. Dedicated Page Directory (Each section opens its full dedicated page) */}
      <section className="section section-ivory">
        <div className="container">
          <div className="editorial-rule">
            <span>Explore Mahavir Clinic</span>
            <span>Dedicated Pages</span>
          </div>
          <div className="section-header">
            <h2 className="section-title">Everything in Its Dedicated Space</h2>
            <p className="section-subtitle">
              Navigate directly to each dedicated page for full doctor credentials, orthopaedic treatments, wellness protocols, programs, and gallery views.
            </p>
          </div>

          <div className="grid-3">
            {pageHubCards.map(({ key, eyebrow, title, description, to, cta, icon: Icon }, idx) => (
              <motion.article
                key={key}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="luxury-card"
                style={{
                  padding: '1.65rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.25rem',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                    <span className="badge badge-gold">{eyebrow}</span>
                    <Icon size={18} color="#7A5408" aria-hidden="true" />
                  </div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.55rem' }}>{title}</h3>
                  <p style={{ fontSize: '0.91rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                    {description}
                  </p>
                </div>

                <Link
                  to={to}
                  className="btn btn-dark btn-sm"
                  style={{ alignSelf: 'flex-start' }}
                >
                  {cta} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Compact 4-Branch Locations Strip */}
      {visibility.locations !== false && (
        <section className="section section-white">
          <div className="container">
            <div className="editorial-rule">
              <span>{ls.eyebrow || 'Clinic Network'}</span>
              <span>{branchesToShow.length} Clinic Branches</span>
            </div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                gap: '1.25rem',
                marginBottom: '2rem',
              }}
            >
              <div>
                <h2 className="section-title">{ls.heading || 'Our Clinic Locations'}</h2>
                <p className="section-subtitle">
                  {ls.subtitle || 'Four locations. One commitment to your health.'}
                </p>
              </div>
              <Link to="/locations" className="btn btn-gold">
                Location Finder &amp; Full Details <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className={getBranchGridClass(branchesToShow.length, 4)}>
              {branchesToShow.map((branch) => (
                <Link
                  key={branch.id}
                  to={`/locations/${branch.slug}`}
                  className="luxury-card"
                  style={{
                    padding: '1.35rem',
                    background: '#FAF6EC',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.85rem',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', marginBottom: '0.6rem', flexWrap: 'wrap' }}>
                      <MapPin size={16} color="#7A5408" aria-hidden="true" />
                      {branch.isActive ? (
                        <span className="badge badge-gold">Active</span>
                      ) : (
                        <span className="badge badge-demo">Demo</span>
                      )}
                    </div>
                    <h3 style={{ fontSize: '1.35rem', marginBottom: '0.25rem' }}>{branch.name}</h3>
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                      {branch.area}, {branch.city}
                    </p>
                  </div>
                  <span style={{ fontSize: '0.86rem', fontWeight: 600, color: '#7A5408', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    View Branch Page <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
