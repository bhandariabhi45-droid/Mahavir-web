import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Breadcrumbs from './Breadcrumbs';
import { sanitizeImageSrc } from '../services/security';

export const PAGE_BANNERS = {
  about: '/assets/banners/about.webp',
  doctor: '/assets/banners/doctor.webp',
  orthopaedics: '/assets/banners/orthopaedics.webp',
  wellness: '/assets/banners/wellness.webp',
  services: '/assets/banners/services.webp',
  locations: '/assets/banners/locations.webp',
  contact: '/assets/banners/contact.webp',
  programs: '/assets/banners/programs.webp',
  gallery: '/assets/banners/gallery.webp',
  legal: '/assets/banners/legal.webp',
};

/**
 * Reusable Cream & Gold inner-page banner with optional breadcrumbs and reduced-motion-safe imagery.
 */
export default function PageBanner({
  eyebrow,
  title,
  description,
  descriptionStyle,
  image,
  imagePosition = 'right center',
  breadcrumbs,
  topContent,
  children,
  style,
}) {
  const prefersReduced = useReducedMotion();
  const safeImage = sanitizeImageSrc(image);

  return (
    <section className="page-hero" style={style}>
      {safeImage && (
        <>
          <motion.div
            aria-hidden="true"
            initial={{ scale: prefersReduced ? 1 : 1.03, opacity: 0.85 }}
            animate={
              prefersReduced
                ? { scale: 1, opacity: 1 }
                : {
                    scale: [1.01, 1.04, 1.01],
                    x: [0, -8, 0],
                    opacity: 1,
                  }
            }
            transition={{
              opacity: { duration: 0.6, ease: 'easeOut' },
              scale: { duration: 15, repeat: Infinity, ease: 'easeInOut' },
              x: { duration: 15, repeat: Infinity, ease: 'easeInOut' },
            }}
            style={{
              position: 'absolute',
              inset: '-2%',
              backgroundImage: `url("${safeImage}")`,
              backgroundSize: 'cover',
              backgroundPosition: imagePosition,
              backgroundRepeat: 'no-repeat',
              willChange: prefersReduced ? 'auto' : 'transform',
              zIndex: 0,
            }}
          />

          <div
            aria-hidden="true"
            className="page-hero-overlay"
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(90deg, rgba(250, 246, 236, 0.96) 0%, rgba(250, 246, 236, 0.90) 48%, rgba(250, 246, 236, 0.55) 68%, rgba(250, 246, 236, 0.14) 100%)',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />
        </>
      )}

      <div className="container">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        {topContent}
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        {title && <h1>{title}</h1>}
        {description && <p style={descriptionStyle}>{description}</p>}
        {children}
      </div>
    </section>
  );
}
