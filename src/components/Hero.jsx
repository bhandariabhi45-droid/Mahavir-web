import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { ASSET_PATHS } from '../services/defaultData';
import { useWebsite } from '../context/WebsiteContext';
import { sanitizeImageSrc } from '../services/security';

export default function Hero() {
  const { homepage } = useWebsite();
  const hero = homepage?.hero || {};
  const bgImage = sanitizeImageSrc(hero.image || ASSET_PATHS.orthoShowcase);
  const prefersReduced = useReducedMotion();

  return (
    <section
      className="hero-bg-section"
      style={{
        minHeight: 'clamp(580px, 88vh, 780px)',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 'calc(var(--nav-height) + 2.5rem)',
        paddingBottom: '4rem',
        backgroundColor: '#FAF6EC',
        color: '#2B2216',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid rgba(212, 160, 23, 0.35)',
      }}
    >
      {/* Animated Orthopaedic Background Image Layer */}
      <motion.div
        aria-hidden="true"
        initial={{ scale: prefersReduced ? 1 : 1.04, opacity: 0.9 }}
        animate={
          prefersReduced
            ? { scale: 1, opacity: 1 }
            : {
                scale: [1.01, 1.045, 1.01],
                x: [0, -12, 0],
                y: [0, -6, 0],
                opacity: 1,
              }
        }
        transition={{
          opacity: { duration: 0.7, ease: 'easeOut' },
          scale: { duration: 14, repeat: Infinity, ease: 'easeInOut' },
          x: { duration: 14, repeat: Infinity, ease: 'easeInOut' },
          y: { duration: 10, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="hero-animated-bg"
        style={{
          position: 'absolute',
          inset: '-2%',
          backgroundImage: bgImage ? `url("${bgImage}")` : 'none',
          backgroundSize: 'cover',
          backgroundPosition: 'right center',
          backgroundRepeat: 'no-repeat',
          willChange: prefersReduced ? 'auto' : 'transform',
          zIndex: 0,
        }}
      />

      {/* Subtle Moving Golden Radiance Shimmer */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: [0.18, 0.36, 0.18],
            scale: [1, 1.12, 1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '8%',
            right: '10%',
            width: '460px',
            height: '460px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(243, 215, 122, 0.38) 0%, transparent 68%)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
      )}

      {/* Soft Cream Legibility Gradient Overlay */}
      <div
        aria-hidden="true"
        className="hero-cream-overlay"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(90deg, rgba(250, 246, 236, 0.94) 0%, rgba(250, 246, 236, 0.82) 42%, rgba(250, 246, 236, 0.22) 70%, rgba(250, 246, 236, 0.04) 100%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{
            maxWidth: '590px',
          }}
        >
          <div className="eyebrow">{hero.eyebrow || 'Orthopaedic Surgery & Personalized Wellness'}</div>

          <h1
            style={{
              fontSize: 'clamp(2.85rem, 5.4vw, 4.65rem)',
              lineHeight: 1.06,
              marginBottom: '1rem',
              color: '#2B2216',
            }}
          >
            {hero.heading || 'Your Health. Our Priority.'}
          </h1>

          <p
            className="font-display"
            style={{
              fontSize: 'clamp(1.35rem, 2.2vw, 1.85rem)',
              color: '#7A5408',
              marginBottom: '1rem',
              fontWeight: 700,
            }}
          >
            {hero.subheading || 'Advanced Orthopaedic Care & Personalized Wellness.'}
          </p>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.25vw, 1.1rem)',
              color: '#4A3D2C',
              maxWidth: '540px',
              lineHeight: 1.72,
              marginBottom: '1.75rem',
            }}
          >
            {hero.description ||
              'Professional medical guidance focused on better movement, recovery and overall well-being.'}
          </p>

          {/* Doctor Credentials Strip */}
          <div
            style={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '0.8rem 1.2rem',
              padding: '0.9rem 1.3rem',
              borderRadius: '10px',
              background: 'rgba(255, 253, 248, 0.94)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(212, 160, 23, 0.45)',
              boxShadow: '0 6px 20px rgba(122, 84, 8, 0.08)',
              marginBottom: '1.9rem',
            }}
          >
            <ShieldCheck size={20} color="#7A5408" aria-hidden="true" />
            <div>
              <div style={{ fontWeight: 700, color: '#2B2216', fontSize: '1rem' }}>
                {hero.doctorName || 'Dr. Ajay Rathod'}
              </div>
              <div style={{ fontSize: '0.84rem', color: '#7A5408', fontWeight: 600 }}>
                {hero.doctorQualification || 'MBBS, MS – Orthopaedics'} &middot;{' '}
                <span style={{ color: '#4A3D2C', fontWeight: 500 }}>
                  {hero.doctorRole || 'Orthopaedic Surgeon'}
                </span>
              </div>
            </div>
          </div>

          {/* Primary Action Button */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
            <Link to="/services" className="btn btn-gold">
              {hero.secondaryButtonText || 'Explore Our Services'}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-animated-bg {
            background-position: center bottom !important;
          }
          .hero-cream-overlay {
            background: linear-gradient(180deg, rgba(250, 246, 236, 0.92) 0%, rgba(250, 246, 236, 0.86) 65%, rgba(250, 246, 236, 0.72) 100%) !important;
          }
        }
      `}</style>
    </section>
  );
}
