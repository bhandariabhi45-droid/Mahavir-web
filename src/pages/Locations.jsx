import React, { useRef, useState } from 'react';
import SeoHead from '../components/SeoHead';
import PageBanner, { PAGE_BANNERS } from '../components/PageBanner';
import LocationCard from '../components/LocationCard';
import LocationFinder from '../components/LocationFinder';
import AppointmentForm from '../components/AppointmentForm';
import { getBranchGridClass } from '../services/defaultData';
import { useWebsite } from '../context/WebsiteContext';

export default function Locations() {
  const { homepage, activeBranches, sortedBranches } = useWebsite();
  const ls = homepage?.locationsSection || {};
  const branches = activeBranches.length > 0 ? activeBranches : sortedBranches;
  const branchGridClass = getBranchGridClass(branches.length, 4);

  const formRef = useRef(null);
  const [selectedBranchId, setSelectedBranchId] = useState('');

  const handleBookBranch = (branch) => {
    setSelectedBranchId(branch.id);
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <SeoHead
        title="Clinic Locations"
        description="Find all active Mahavir Clinic branches, available doctors, branch-specific orthopaedic services, and interactive directions."
      />

      <PageBanner
        eyebrow={ls.eyebrow || 'Clinic Network'}
        title={ls.heading || 'Our Clinic Locations'}
        description={ls.subtitle || 'Four locations. One commitment to your health.'}
        image={PAGE_BANNERS.locations}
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

      <section ref={formRef} className="section section-dark">
        <div className="container" style={{ maxWidth: '880px' }}>
          <div className="section-header centered">
            <div className="eyebrow">Branch Appointment</div>
            <h2 className="section-title">
              Book at Your Preferred Location
            </h2>
          </div>
          <AppointmentForm dark defaultBranchId={selectedBranchId} />
        </div>
      </section>
    </>
  );
}
