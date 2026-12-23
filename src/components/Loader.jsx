import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ASSET_PATHS } from '../services/defaultData';
import { useWebsite } from '../context/WebsiteContext';

const SESSION_FLAG = 'mahavir_initial_loader_seen';

export default function Loader() {
  const { settings } = useWebsite();
  const prefersReduced = useReducedMotion();
  const [shouldRender, setShouldRender] = useState(() => {
    try {
      return !window.sessionStorage.getItem(SESSION_FLAG);
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!shouldRender) return;

    try {
      window.sessionStorage.setItem(SESSION_FLAG, '1');
    } catch {
      // Ignore sessionStorage blocks
    }

    if (prefersReduced) {
      setShouldRender(false);
      return undefined;
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setShouldRender(false);
    };
    window.addEventListener('keydown', onKeyDown);

    const start = performance.now();
    const duration = 360;
    let frameId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        frameId = requestAnimationFrame(tick);
      }
    };
    frameId = requestAnimationFrame(tick);

    const dismissTimer = setTimeout(() => {
      setShouldRender(false);
    }, 450);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      cancelAnimationFrame(frameId);
      clearTimeout(dismissTimer);
    };
  }, [shouldRender, prefersReduced]);

  return (
    <AnimatePresence>
      {shouldRender && !prefersReduced && (
        <motion.div
          role="status"
          aria-label="Loading Mahavir Clinic"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99990,
            background: 'radial-gradient(circle at 50% 44%, #FFFDF8 0%, #F5ECDA 65%, #EDE1C8 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
          }}
        >
          <motion.div
            initial={{ opacity: 0.85, scale: 0.96, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              position: 'relative',
            }}
          >
            <img
              src={ASSET_PATHS.logoImage}
              alt={settings?.clinicName || 'Mahavir Clinic'}
              width="220"
              height="220"
              style={{
                width: 'min(220px, 54vw)',
                height: 'auto',
                position: 'relative',
                zIndex: 1,
                filter: 'drop-shadow(0 6px 18px rgba(168, 121, 18, 0.25))',
              }}
            />

            <p
              style={{
                marginTop: '1.1rem',
                fontSize: '0.82rem',
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: '#7A5408',
                fontWeight: 700,
              }}
            >
              Orthopaedics &amp; Personalized Wellness
            </p>

            <div
              aria-hidden="true"
              style={{
                width: 'min(260px, 68vw)',
                height: '3px',
                background: 'rgba(168, 121, 18, 0.18)',
                borderRadius: '999px',
                overflow: 'hidden',
                marginTop: '1.2rem',
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #A87912, #D4A017, #F3D77A)',
                  transition: 'width 50ms linear',
                }}
              />
            </div>

            <button
              type="button"
              onClick={() => setShouldRender(false)}
              style={{
                marginTop: '1rem',
                minHeight: '36px',
                padding: '0.35rem 0.75rem',
                fontSize: '0.78rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#5A4C3A',
                fontWeight: 600,
              }}
            >
              Entering Clinic ({progress}%)
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
