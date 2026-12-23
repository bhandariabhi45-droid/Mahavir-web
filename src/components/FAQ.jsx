import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useWebsite } from '../context/WebsiteContext';

export default function FAQ({ items }) {
  const { publishedFaqs } = useWebsite();
  const list = items || publishedFaqs;
  const [openId, setOpenId] = useState(list[0]?.id || null);

  if (!list || list.length === 0) {
    return (
      <div className="notice-banner">
        No published FAQs available. Add and publish FAQs in Admin &rarr; FAQ Management.
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      {list.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div
            key={faq.id}
            style={{
              borderRadius: '12px',
              border: isOpen ? '1px solid var(--gold-primary)' : '1px solid var(--border-subtle)',
              background: 'var(--bg-surface)',
              overflow: 'hidden',
              transition: 'border-color 220ms ease',
            }}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              style={{
                width: '100%',
                padding: '1.25rem 1.4rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                textAlign: 'left',
              }}
            >
              <span
                className="font-display"
                style={{ fontSize: '1.3rem', fontWeight: 600, color: 'var(--text-primary)' }}
              >
                {faq.question}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.24 }}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: isOpen ? 'var(--gold-gradient)' : 'var(--bg-surface-alt)',
                  color: isOpen ? '#231B0E' : 'var(--text-primary)',
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                }}
              >
                <ChevronDown size={17} />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  style={{ overflow: 'hidden' }}
                >
                  <div
                    style={{
                      padding: '0 1.4rem 1.35rem',
                      color: 'var(--text-secondary)',
                      fontSize: '0.96rem',
                      lineHeight: 1.7,
                      borderTop: '1px solid var(--border-subtle)',
                      paddingTop: '1rem',
                    }}
                  >
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
