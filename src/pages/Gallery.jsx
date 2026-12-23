import React, { useMemo, useState } from 'react';
import { Eye, Image as ImageIcon } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PageBanner, { PAGE_BANNERS } from '../components/PageBanner';
import Lightbox from '../components/Lightbox';
import { useWebsite } from '../context/WebsiteContext';
import { sanitizeImageSrc } from '../services/security';

const CATEGORIES = [
  'All',
  'Clinic interiors',
  'Reception',
  'Doctor photographs',
  'Medical facilities',
  'Clinic exterior',
];

export default function Gallery() {
  const { gallery, sortedBranches, activeBranches } = useWebsite();
  const branches = activeBranches.length > 0 ? activeBranches : sortedBranches;

  const [category, setCategory] = useState('All');
  const [branchFilter, setBranchFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const items = useMemo(() => {
    return gallery.filter((g) => {
      if (!g.isPublished) return false;
      const catOk = category === 'All' || g.category === category;
      const branchOk = branchFilter === 'all' || g.branchId === branchFilter;
      return catOk && branchOk;
    });
  }, [gallery, category, branchFilter]);

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Gallery', to: '/gallery' },
  ];

  return (
    <>
      <SeoHead
        title="Gallery"
        description="Explore Mahavir Clinic photography across doctor portraits, clinic interiors, medical facilities, and clinic branches."
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow="Visual Showcase"
        title={<>Clinic &amp; Brand Gallery</>}
        description="Filter clinic visuals by category or branch. Click any image card for full-screen lightbox preview."
        image={PAGE_BANNERS.gallery}
        breadcrumbs={breadcrumbs}
      />

      <section className="section section-ivory">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '2rem',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={category === cat}
                  className={category === cat ? 'btn btn-gold btn-sm' : 'btn btn-outline-dark btn-sm'}
                >
                  {cat}
                </button>
              ))}
            </div>

            <select
              aria-label="Filter gallery by branch"
              className="form-control"
              style={{ width: 'auto', minWidth: '220px' }}
              value={branchFilter}
              onChange={(e) => setBranchFilter(e.target.value)}
            >
              <option value="all">All Clinic Branches</option>
              {branches.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          {items.length === 0 ? (
            <div className="notice-banner">
              No published gallery items matched this filter. Upload or publish images via Admin &rarr; Gallery.
            </div>
          ) : (
            <div className="grid-3">
              {items.map((item, idx) => {
                const branch = branches.find((b) => b.id === item.branchId);
                const safeImg = sanitizeImageSrc(item.imageUrl);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Open ${item.title} in gallery preview`}
                    onClick={() => setLightboxIndex(idx)}
                    className="luxury-card"
                    style={{ textAlign: 'left', overflow: 'hidden', padding: 0 }}
                  >
                    <div
                      style={{
                        height: '250px',
                        background: '#F4ECDA',
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {safeImg ? (
                        <img
                          src={safeImg}
                          alt={item.title}
                          loading="lazy"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: safeImg.includes('Lotus') ? 'contain' : 'cover',
                            padding: safeImg.includes('Lotus') ? '1.5rem' : 0,
                          }}
                        />
                      ) : (
                        <div style={{ textAlign: 'center', padding: '1.5rem', color: '#5A4C3A' }}>
                          <ImageIcon size={34} color="#7A5408" aria-hidden="true" style={{ margin: '0 auto 0.5rem' }} />
                          <div style={{ fontSize: '0.84rem', color: '#7A5408', fontWeight: 600 }}>Placeholder Slot</div>
                        </div>
                      )}
                      <span
                        className="badge"
                        style={{
                          position: 'absolute',
                          top: '0.85rem',
                          left: '0.85rem',
                          background: 'rgba(255, 253, 248, 0.96)',
                          color: '#7A5408',
                          border: '1px solid rgba(212,160,23,0.45)',
                        }}
                      >
                        {item.category}
                      </span>
                      <span
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          bottom: '0.85rem',
                          right: '0.85rem',
                          width: '36px',
                          height: '36px',
                          borderRadius: '50%',
                          background: 'rgba(255, 253, 248, 0.96)',
                          color: '#7A5408',
                          border: '1px solid rgba(212,160,23,0.45)',
                          display: 'grid',
                          placeItems: 'center',
                        }}
                      >
                        <Eye size={16} />
                      </span>
                    </div>
                    <div style={{ padding: '1.1rem 1.3rem' }}>
                      <strong style={{ display: 'block', fontSize: '1.08rem', marginBottom: '0.2rem' }}>{item.title}</strong>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>{item.caption}</p>
                      {branch && (
                        <span style={{ fontSize: '0.8rem', color: '#7A5408', fontWeight: 600 }}>
                          {branch.name}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <Lightbox
        items={items}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
