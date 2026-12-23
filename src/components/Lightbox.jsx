import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Image as ImageIcon } from 'lucide-react';

export default function Lightbox({ items, activeIndex, onClose, onNavigate }) {
  const item = activeIndex !== null && items[activeIndex] ? items[activeIndex] : null;

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) {
        onNavigate((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, activeIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title || 'Gallery Preview'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 99980,
              background: 'rgba(43, 34, 22, 0.85)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
            }}
          >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '1.25rem',
              right: '1.25rem',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: '#FFFDF8',
              border: '1px solid rgba(212,160,23,0.55)',
              color: '#7A5408',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <X size={20} />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((activeIndex - 1 + items.length) % items.length);
                }}
                style={{
                  position: 'absolute',
                  left: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  background: '#FFFDF8',
                  border: '1px solid rgba(212,160,23,0.55)',
                  color: '#7A5408',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((activeIndex + 1) % items.length);
                }}
                style={{
                  position: 'absolute',
                  right: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  background: '#FFFDF8',
                  border: '1px solid rgba(212,160,23,0.55)',
                  color: '#7A5408',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '920px',
              width: '100%',
              background: '#FFFDF8',
              border: '1px solid rgba(212, 160, 23, 0.5)',
              borderRadius: '14px',
              overflow: 'hidden',
              boxShadow: '0 30px 80px rgba(43, 34, 22, 0.45)',
            }}
          >
            <div
              style={{
                background: '#F4ECDA',
                maxHeight: '72vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
              }}
            >
              {item.imageUrl ? (
                <img
                  src={item.imageUrl}
                  alt={item.title || item.caption}
                  style={{
                    maxHeight: '72vh',
                    width: 'auto',
                    maxWidth: '100%',
                    objectFit: 'contain',
                  }}
                />
              ) : (
                <div
                  style={{
                    padding: '5rem 2rem',
                    textAlign: 'center',
                    color: '#5A4C3A',
                  }}
                >
                  <ImageIcon size={48} color="#A87912" style={{ margin: '0 auto 1rem' }} />
                  <p style={{ fontSize: '1.05rem', color: '#2B2216', fontWeight: 600, marginBottom: '0.4rem' }}>
                    {item.title}
                  </p>
                  <p style={{ fontSize: '0.88rem' }}>
                    Placeholder slot — upload real clinic photography via Admin Gallery.
                  </p>
                </div>
              )}
            </div>
            <div
              style={{
                padding: '1.2rem 1.5rem',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.75rem',
                borderTop: '1px solid rgba(168,121,18,0.2)',
              }}
            >
              <div>
                <span className="badge badge-gold" style={{ marginBottom: '0.45rem' }}>
                  {item.category}
                </span>
                <h3 style={{ color: '#2B2216', fontSize: '1.35rem' }}>{item.title}</h3>
                {item.caption && (
                  <p style={{ color: '#5A4C3A', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                    {item.caption}
                  </p>
                )}
              </div>
              <span style={{ color: '#8C6209', fontWeight: 600, fontSize: '0.85rem' }}>
                {activeIndex + 1} / {items.length}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
