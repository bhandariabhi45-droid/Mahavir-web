import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  Award,
  Bone,
  Compass,
  Droplets,
  HeartHandshake,
  HeartPulse,
  Layers,
  MapPin,
  Microscope,
  Move,
  RefreshCw,
  Shield,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Zap,
} from 'lucide-react';
import { sanitizeImageSrc } from '../services/security';

const ICON_MAP = {
  Activity,
  Award,
  Bone,
  Compass,
  Droplets,
  HeartHandshake,
  HeartPulse,
  Layers,
  MapPin,
  Microscope,
  Move,
  RefreshCw,
  Shield,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Zap,
};

const CATEGORY_ICON_DEFAULTS = {
  'IV Therapy': 'Droplets',
  Diagnostics: 'Microscope',
  Wellness: 'Sparkles',
  Orthopaedics: 'Bone',
};

export function renderClinicalIcon(name, props = {}, category = '') {
  const resolvedName = name || CATEGORY_ICON_DEFAULTS[category] || 'Sparkles';
  const IconComp = ICON_MAP[resolvedName] || Sparkles;
  return <IconComp aria-hidden="true" {...props} />;
}

export default function ServiceCard({ service, index = 0, onEnquire, showReadMore = true, detailPath }) {
  const description = service.shortDescription || service.description || '';
  const safeImage = sanitizeImageSrc(service.image);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.28) }}
      className="luxury-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
        height: '100%',
      }}
    >
      <div>
        {safeImage ? (
          <div style={{ height: '185px', overflow: 'hidden', position: 'relative', background: '#F4ECDA' }}>
            <img
              src={safeImage}
              alt={`${service.name} — ${service.category}`}
              loading="lazy"
              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 450ms ease' }}
            />
            <span
              className="badge badge-gold"
              style={{
                position: 'absolute',
                top: '0.85rem',
                left: '0.85rem',
                background: 'rgba(255, 253, 248, 0.96)',
              }}
            >
              {service.category}
            </span>
          </div>
        ) : (
          <div
            style={{
              padding: '1.5rem 1.5rem 0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
            }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'rgba(212, 160, 23, 0.14)',
                border: '1px solid rgba(212, 160, 23, 0.36)',
                display: 'grid',
                placeItems: 'center',
                color: '#7A5408',
              }}
            >
              {renderClinicalIcon(service.icon, { size: 22 }, service.category)}
            </div>
            <span className="badge badge-gold">{service.category}</span>
          </div>
        )}

        <div style={{ padding: '1.35rem 1.5rem 1rem' }}>
          <h3 style={{ fontSize: '1.45rem', marginBottom: '0.6rem', color: 'var(--text-primary)' }}>
            {service.name}
          </h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
            {description}
          </p>
          {service.purpose && (
            <p style={{ fontSize: '0.84rem', color: '#7A5408', marginTop: '0.65rem' }}>
              <strong>Purpose:</strong> {service.purpose}
            </p>
          )}
        </div>
      </div>

      <div
        style={{
          padding: '0.95rem 1.5rem 1.35rem',
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          flexWrap: 'wrap',
        }}
      >
        {showReadMore && (
          <Link
            to={detailPath || `/services/${service.slug}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.88rem',
              fontWeight: 600,
              color: '#7A5408',
            }}
          >
            Read More <ArrowRight size={15} aria-hidden="true" />
          </Link>
        )}

        {onEnquire && (
          <button
            type="button"
            onClick={() => onEnquire(service)}
            className="btn btn-outline-dark btn-sm"
          >
            Enquire
          </button>
        )}
      </div>
    </motion.article>
  );
}
