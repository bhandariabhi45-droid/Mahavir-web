import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ASSET_PATHS } from '../services/defaultData';
import { useWebsite } from '../context/WebsiteContext';

const SESSION_FLAG = 'mahavir_initial_loader_seen';

export default function Loader() {
  const { settings } = useWebsite();
  const [shouldRender, setShouldRender] = useState(() => {
    try {
      return !window.sessionStorage.getItem(SESSION_FLAG);
    } catch {
      return true;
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

    const start = performance.now();
    const duration = 1450;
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
    }, 1750);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(dismissTimer);
    };
  }, [shouldRender]);

  return (
    <AnimatePresence>
      {shouldRender && (
        <motion.div
          role="status"
          aria-label="Loading Mahavir Clinic"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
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
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              position: 'relative',
            }}
          >
            <motion.div
              animate={{
                scale: [1, 1.08, 1],
                opacity: [0.35, 0.65, 0.35],
              }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                top: '-24px',
                width: '260px',
                height: '200px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(212,160,23,0.34) 0%, transparent 70%)',
                filter: 'blur(22px)',
                pointerEvents: 'none',
              }}
            />

            <img
              src={ASSET_PATHS.logoImage}
              alt={settings?.clinicName || 'Mahavir Clinic'}
              style={{
                width: 'min(230px, 56vw)',
                height: 'auto',
                position: 'relative',
                zIndex: 1,
                filter: 'drop-shadow(0 6px 18px rgba(168, 121, 18, 0.25))',
              }}
            />

            <p
              style={{
                marginTop: '1.25rem',
                fontSize: '0.78rem',
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: '#8C6209',
                fontWeight: 600,
              }}
            >
              Orthopaedics &amp; Personalized Wellness
            </p>

            <div
              style={{
                width: 'min(260px, 68vw)',
                height: '3px',
                background: 'rgba(168, 121, 18, 0.18)',
                borderRadius: '999px',
                overflow: 'hidden',
                marginTop: '1.5rem',
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #A87912, #D4A017, #F3D77A)',
                  transition: 'width 60ms linear',
                }}
              />
            </div>

            <button
              type="button"
              onClick={() => setShouldRender(false)}
              style={{
                marginTop: '1.15rem',
                fontSize: '0.72rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#7C6E5A',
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
