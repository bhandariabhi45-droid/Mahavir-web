import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import PageBanner, { PAGE_BANNERS } from '../components/PageBanner';
import ServiceCard from '../components/ServiceCard';
import { useWebsite } from '../context/WebsiteContext';

const SERVICE_CATEGORIES = ['All', 'Orthopaedics', 'IV Therapy', 'Wellness', 'Diagnostics', 'Other'];

export default function Services() {
  const {
    publishedServices,
    publishedWellness,
    activeBranches,
    sortedBranches,
    getServicesForBranch,
  } = useWebsite();

  const navigate = useNavigate();
  const branches = activeBranches.length > 0 ? activeBranches : sortedBranches;
  const [category, setCategory] = useState('All');
  const [branchId, setBranchId] = useState('all');

  const allPublished = useMemo(
    () => [...publishedServices, ...publishedWellness],
    [publishedServices, publishedWellness]
  );

  const filtered = useMemo(() => {
    const pool = branchId === 'all' ? allPublished : getServicesForBranch(branchId);
    return pool.filter((svc) => category === 'All' || svc.category === category);
  }, [allPublished, branchId, category, getServicesForBranch]);

  const handleEnquire = () => {
    navigate('/contact#appointment', {
      state: { branchId: branchId !== 'all' ? branchId : '' },
    });
  };

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Clinical Services', to: '/services' },
  ];
  const servicesSchema = {
    '@type': 'ItemList',
    name: 'Clinical Services at Mahavir Clinic',
    itemListElement: allPublished.map((svc, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Service',
        name: svc.name,
        serviceType: svc.category,
        description: svc.shortDescription || svc.description,
      },
    })),
  };

  return (
    <>
      <SeoHead
        title="Clinical Services"
        description="Explore all published orthopaedic, diagnostic, and clinic-approved wellness services across Mahavir Clinic branches."
        breadcrumbs={breadcrumbs}
        schema={servicesSchema}
      />

      <PageBanner
        eyebrow="Services Directory"
        title="Comprehensive Clinic Services"
        description="Browse published orthopaedic specialties and clinic-approved services. Filter by category or branch to view offerings at each location."
        image={PAGE_BANNERS.services}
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
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
              {SERVICE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={category === cat ? 'btn btn-gold btn-sm' : 'btn btn-outline-dark btn-sm'}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <label htmlFor="svc-branch" style={{ fontSize: '0.86rem', fontWeight: 600 }}>
                Filter by Branch:
              </label>
              <select
                id="svc-branch"
                className="form-control"
                style={{ width: 'auto', minWidth: '220px' }}
                value={branchId}
                onChange={(e) => setBranchId(e.target.value)}
              >
                <option value="all">All Clinic Branches</option>
                {branches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} {!b.isActive ? '(Demo)' : ''}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="notice-banner">
              No published services found for the selected category or branch. Proposed IV &amp; Wellness items require clinical approval in Admin &rarr; IV &amp; Wellness before appearing here.
            </div>
          ) : (
            <div className="grid-3">
              {filtered.map((svc, idx) => (
                <ServiceCard key={svc.id} service={svc} index={idx} onEnquire={handleEnquire} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
