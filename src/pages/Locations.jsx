import React from 'react';
import { useNavigate } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import PageBanner, { PAGE_BANNERS } from '../components/PageBanner';
import LocationCard from '../components/LocationCard';
import LocationFinder from '../components/LocationFinder';
import { getBranchGridClass } from '../services/defaultData';
import { useWebsite } from '../context/WebsiteContext';

export default function Locations() {
  const { homepage, activeBranches, sortedBranches } = useWebsite();
  const navigate = useNavigate();
  const ls = homepage?.locationsSection || {};
  const branches = activeBranches.length > 0 ? activeBranches : sortedBranches;
  const branchGridClass = getBranchGridClass(branches.length, 4);

  const handleBookBranch = (branch) => {
    navigate('/contact#appointment', { state: { branchId: branch.id } });
  };

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Clinic Locations', to: '/locations' },
  ];
  const locationsSchema = {
    '@type': 'ItemList',
    itemListElement: branches.map((b, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'MedicalClinic',
        name: `Mahavir Clinic — ${b.name}`,
        address: {
          '@type': 'PostalAddress',
          streetAddress: b.address,
          addressLocality: b.area,
          addressRegion: b.city,
          addressCountry: 'IN',
        },
      },
    })),
  };

  return (
    <>
      <SeoHead
        title="Clinic Locations"
        description="Find all active Mahavir Clinic branches, available doctors, branch-specific orthopaedic services, and interactive directions."
        breadcrumbs={breadcrumbs}
        schema={locationsSchema}
      />

      <PageBanner
        eyebrow={ls.eyebrow || 'Clinic Network'}
        title={ls.heading || 'Our Clinic Locations'}
        description={ls.subtitle || 'Four locations. One commitment to your health.'}
        image={PAGE_BANNERS.locations}
        breadcrumbs={breadcrumbs}
      />

      <section className="section section-ivory">
        <div className="container">
          <div className="editorial-rule">
            <span>All Branch Cards</span>
            <span>{branches.length} {branches.length === 1 ? 'Branch' : 'Branches'}</span>
          </div>
          <div className={branchGridClass} style={{ marginBottom: '4rem' }}>
            {branches.map((branch, idx) => (
              <LocationCard
                key={branch.id}
                branch={branch}
                index={idx}
                onBookBranch={handleBookBranch}
              />
            ))}
          </div>

          <div className="editorial-rule">
            <span>Interactive Location Finder</span>
            <span>Search &amp; Filter</span>
          </div>
          <div className="section-header">
            <h2 className="section-title">Search Branch by Area or Service</h2>
            <p className="section-subtitle">
              Filter clinic branches by locality or clinical service, inspect assigned doctors, and view branch directions.
            </p>
          </div>
          <LocationFinder onBookBranch={handleBookBranch} />
        </div>
      </section>
    </>
  );
}
