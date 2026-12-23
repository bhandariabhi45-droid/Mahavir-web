import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/**
 * Accessible breadcrumb navigation rendered inside inner PageBanner headers.
 */
export default function Breadcrumbs({ items = [] }) {
  if (!items || items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" style={{ marginBottom: '0.9rem' }}>
      <ol
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '0.4rem',
          fontSize: '0.84rem',
          color: '#5A4C3A',
          fontWeight: 500,
        }}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              {idx > 0 && <ChevronRight size={14} aria-hidden="true" color="#7A5408" />}
              {isLast || !item.to ? (
                <span aria-current="page" style={{ color: '#2B2216', fontWeight: 700 }}>
                  {item.label}
                </span>
              ) : (
                <Link to={item.to} style={{ color: '#7A5408', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
