import React, { useMemo, useRef, useState } from 'react';
import SeoHead from '../components/SeoHead';
import PageBanner, { PAGE_BANNERS } from '../components/PageBanner';
import ServiceCard from '../components/ServiceCard';
import AppointmentForm from '../components/AppointmentForm';
import { useWebsite } from '../context/WebsiteContext';

export default function Orthopaedics() {
  const { publishedServices, activeBranches, sortedBranches, getServicesForBranch } = useWebsite();
  const branches = activeBranches.length > 0 ? activeBranches : sortedBranches;

  const [branchId, setBranchId] = useState('all');
  const formRef = useRef(null);

  const orthoList = useMemo(() => {
    return branchId === 'all'
      ? publishedServices.filter((s) => s.category === 'Orthopaedics')
      : getServicesForBranch(branchId).filter((s) => s.category === 'Orthopaedics');
  }, [publishedServices, branchId, getServicesForBranch]);

  const handleEnquire = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Orthopaedics', to: '/orthopaedics' },
  ];
  const orthoSchema = {
    '@type': 'ItemList',
    name: 'Orthopaedic Services at Mahavir Clinic',
    itemListElement: orthoList.map((svc, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'MedicalProcedure',
        name: svc.name,
        description: svc.shortDescription || svc.description,
      },
    })),
  };

  return (
    <>
      <SeoHead
        title="Orthopaedic Services"
        description="Specialist orthopaedic consultations including knee pain, hip treatment, joint replacement, sports injury, arthroscopy, spine, and rehabilitation."
        breadcrumbs={breadcrumbs}
        schema={orthoSchema}
      />

      <PageBanner
        eyebrow="Specialized Orthopaedics"
        title={<>Orthopaedic Care &amp; Surgical Consultation</>}
        description="Evidence-led diagnosis, conservative pain management, and surgical consultation led by Dr. Ajay Rathod across our clinic branches."
        image={PAGE_BANNERS.orthopaedics}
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
            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Showing {orthoList.length} orthopaedic service(s)
            </span>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <label htmlFor="ortho-branch" style={{ fontSize: '0.86rem', fontWeight: 600 }}>
                Filter by Clinic Branch:
              </label>
              <select
                id="ortho-branch"
                className="form-control"
                style={{ width: 'auto', minWidth: '230px' }}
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

          {orthoList.length === 0 ? (
            <div className="notice-banner">
              No orthopaedic services matched the selected branch. Manage branch service assignments in Admin &rarr; Orthopaedic Services.
            </div>
          ) : (
            <div className="grid-3">
              {orthoList.map((svc, idx) => (
                <ServiceCard key={svc.id} service={svc} index={idx} onEnquire={handleEnquire} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section ref={formRef} className="section section-dark">
        <div className="container" style={{ maxWidth: '880px' }}>
          <div className="section-header centered">
            <div className="eyebrow">Schedule Evaluation</div>
            <h2 className="section-title">Orthopaedic Appointment Enquiry</h2>
          </div>
          <AppointmentForm
            dark
            defaultBranchId={branchId !== 'all' ? branchId : ''}
          />
        </div>
      </section>
    </>
  );
}
