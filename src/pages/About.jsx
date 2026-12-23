import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, HeartHandshake, ShieldCheck } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PageBanner, { PAGE_BANNERS } from '../components/PageBanner';
import { ASSET_PATHS } from '../services/defaultData';
import { useWebsite } from '../context/WebsiteContext';
import { sanitizeImageSrc } from '../services/security';

export default function About() {
  const { about, homepage, publishedDoctors } = useWebsite();
  const journey = homepage?.journeySection || {};
  const whyChoose = homepage?.whyChooseSection || {};
  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
  ];
  const safeAboutImg = sanitizeImageSrc(about?.image || ASSET_PATHS.aboutPlaque);

  return (
    <>
      <SeoHead
        title="About Us"
        description={about?.summary || 'About Mahavir Clinic orthopaedic and wellness care philosophy.'}
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow={about?.eyebrow || 'About Mahavir Clinic'}
        title={about?.heading}
        description={about?.summary}
        image={PAGE_BANNERS.about}
        breadcrumbs={breadcrumbs}
      />

      <section className="section section-ivory">
        <div className="container">
          <div className="grid-2" style={{ gap: '3rem', alignItems: 'center' }}>
            <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border-gold)', boxShadow: 'var(--shadow-card)', background: '#FFFDF8' }}>
              <img
                src={safeAboutImg}
                alt="Dr. Ajay Rathod – MS, MCh (Ortho) Orthopaedic Surgeon clinic nameplate"
                loading="lazy"
                style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', objectPosition: 'center center' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="luxury-card" style={{ padding: '1.5rem' }}>
                <span className="badge badge-gold" style={{ marginBottom: '0.5rem' }}>Our Mission</span>
                <h2 style={{ fontSize: '1.6rem', marginBottom: '0.45rem' }}>Purposeful Medical Guidance</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{about?.mission}</p>
              </div>

              <div className="luxury-card" style={{ padding: '1.5rem' }}>
                <span className="badge badge-gold" style={{ marginBottom: '0.5rem' }}>Our Vision</span>
                <h2 style={{ fontSize: '1.6rem', marginBottom: '0.45rem' }}>Multi-Branch Continuity</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{about?.vision}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ gap: '2rem' }}>
            <div className="luxury-card" style={{ padding: '2rem' }}>
              <ShieldCheck size={24} color="#7A5408" aria-hidden="true" style={{ marginBottom: '0.75rem' }} />
              <h2 style={{ fontSize: '1.8rem', marginBottom: '0.65rem' }}>Healthcare Philosophy</h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>{about?.philosophy}</p>
            </div>
            <div className="luxury-card" style={{ padding: '2rem' }}>
              <HeartHandshake size={24} color="#7A5408" aria-hidden="true" style={{ marginBottom: '0.75rem' }} />
              <h2 style={{ fontSize: '1.8rem', marginBottom: '0.65rem' }}>Patient-Focused Approach</h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>{about?.patientApproach}</p>
            </div>
          </div>

          {about?.commitments?.length > 0 && (
            <div className="grid-3" style={{ marginTop: '2.25rem' }}>
              {about.commitments.map((item, idx) => (
                <div key={idx} className="luxury-card" style={{ padding: '1.5rem', background: 'var(--bg-page)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.55rem' }}>
                    <CheckCircle2 size={18} color="#7A5408" aria-hidden="true" />
                    <h3 style={{ fontSize: '1.3rem' }}>{item.title}</h3>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{item.detail}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4-Step Patient Journey (Moved cleanly to /about) */}
      <section className="section section-ivory">
        <div className="container">
          <div className="editorial-rule">
            <span>{journey.eyebrow || 'Patient Experience'}</span>
            <span>04 Steps</span>
          </div>
          <div className="section-header">
            <h2 className="section-title">{journey.heading || 'Your Guided Care Journey'}</h2>
            <p className="section-subtitle">{journey.description}</p>
          </div>
          <div className="grid-4">
            {(journey.steps || []).map((st, idx) => (
              <div key={idx} className="luxury-card" style={{ padding: '1.65rem 1.45rem', borderTop: '3px solid var(--gold-primary)' }}>
                <div className="font-display" aria-hidden="true" style={{ fontSize: '2.4rem', fontWeight: 700, color: 'rgba(122, 84, 8, 0.5)', lineHeight: 1, marginBottom: '0.7rem' }}>
                  {st.step || `0${idx + 1}`}
                </div>
                <h3 style={{ fontSize: '1.38rem', marginBottom: '0.5rem' }}>{st.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>{st.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Mahavir Clinic */}
      <section className="section section-charcoal">
        <div className="container">
          <div className="editorial-rule">
            <span>{whyChoose.eyebrow || 'The Mahavir Standard'}</span>
            <span>06 Commitments</span>
          </div>
          <div className="section-header">
            <h2 className="section-title">{whyChoose.heading || 'Why Choose Mahavir Clinic'}</h2>
          </div>
          <div className="grid-3">
            {(whyChoose.items || []).map((item, idx) => (
              <div key={idx} className="luxury-card" style={{ padding: '1.5rem' }}>
                <ShieldCheck size={22} color="#7A5408" aria-hidden="true" style={{ marginBottom: '0.8rem' }} />
                <h3 style={{ fontSize: '1.4rem', marginBottom: '0.45rem', textTransform: 'capitalize' }}>{item.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>{item.description}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2.5rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
            {publishedDoctors[0] && (
              <Link to={`/doctors/${publishedDoctors[0].slug}`} className="btn btn-dark">
                Meet {publishedDoctors[0].name} <ArrowRight size={15} aria-hidden="true" />
              </Link>
            )}
            <Link to="/locations" className="btn btn-gold">
              Explore Clinic Locations
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
