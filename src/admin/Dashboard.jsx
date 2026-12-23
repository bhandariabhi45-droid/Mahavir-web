import React from 'react';
import { Link } from 'react-router-dom';
import {
  Bone,
  CalendarCheck,
  MapPin,
  MessageSquareQuote,
  Sparkles,
  Users,
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { useWebsite } from '../context/WebsiteContext';

export default function Dashboard() {
  const {
    locations,
    activeBranches,
    doctors,
    services,
    wellness,
    testimonials,
    enquiries,
    getDoctorsForBranch,
    getServicesForBranch,
  } = useWebsite();

  const orthoCount = services.filter((s) => s.category === 'Orthopaedics').length;
  const pendingEnquiries = enquiries.filter((e) => e.status === 'New' || e.status === 'Contacted').length;

  const stats = [
    { label: 'Total Branches', value: locations.length, sub: `${activeBranches.length} Active / Published`, icon: MapPin, to: '/admin/locations' },
    { label: 'Active Branches', value: activeBranches.length, sub: 'Live on public website', icon: MapPin, to: '/admin/locations' },
    { label: 'Total Doctors', value: doctors.length, sub: `${doctors.filter((d) => d.isPublished).length} Published`, icon: Users, to: '/admin/doctors' },
    { label: 'Total Services', value: services.length + wellness.length, sub: `${orthoCount} Orthopaedic · ${wellness.length} Wellness`, icon: Bone, to: '/admin/services' },
    { label: 'Orthopaedic Services', value: orthoCount, sub: `${services.filter((s) => s.category === 'Orthopaedics' && s.isPublished).length} Published`, icon: Bone, to: '/admin/services' },
    { label: 'Wellness Services', value: wellness.length, sub: `${wellness.filter((w) => w.isPublished && w.clinicApproved).length} Clinic Approved`, icon: Sparkles, to: '/admin/wellness' },
    { label: 'Testimonials', value: testimonials.length, sub: `${testimonials.filter((t) => t.isPublished && t.isVerified).length} Verified & Live`, icon: MessageSquareQuote, to: '/admin/testimonials' },
    { label: 'Total Enquiries', value: enquiries.length, sub: 'Saved in LocalStorage', icon: CalendarCheck, to: '/admin/enquiries' },
    { label: 'Pending Enquiries', value: pendingEnquiries, sub: 'New or Contacted status', icon: CalendarCheck, to: '/admin/enquiries' },
  ];

  return (
    <>
      <SeoHead title="Admin Dashboard" />
      <div className="admin-page-head">
        <div>
          <h1>Dashboard Overview</h1>
          <p style={{ color: '#6B6558', fontSize: '0.92rem' }}>
            Central multi-branch control panel for Mahavir Clinic content, branches, and enquiries.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
          <Link to="/admin/locations" className="btn btn-gold btn-sm">Manage 4 Branches</Link>
          <Link to="/admin/homepage" className="btn btn-dark btn-sm">Edit Homepage</Link>
        </div>
      </div>

      {/* Dynamic Metrics Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '1rem',
          marginBottom: '1.75rem',
        }}
      >
        {stats.map(({ label, value, sub, icon: Icon, to }) => (
          <Link key={label} to={to} className="admin-card" style={{ display: 'block' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#5E503E' }}>{label}</span>
              <Icon size={18} color="#7A5408" aria-hidden="true" />
            </div>
            <div className="font-display" style={{ fontSize: '2.35rem', fontWeight: 700, lineHeight: 1.05, marginBottom: '0.3rem' }}>
              {value}
            </div>
            <div style={{ fontSize: '0.78rem', color: '#7A5408', fontWeight: 600 }}>{sub}</div>
          </Link>
        ))}
      </div>

      {/* Branch-wise Overview */}
      <div className="admin-card" style={{ marginBottom: '1.75rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <h2 style={{ fontSize: '1.5rem' }}>Branch-Wise Overview</h2>
          <Link to="/admin/locations" style={{ fontSize: '0.86rem', color: '#7A5408', fontWeight: 600 }}>
            Configure Branches &rarr;
          </Link>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Branch</th>
                <th>Area / City</th>
                <th>Status</th>
                <th>Doctors</th>
                <th>Services</th>
                <th>Enquiries</th>
              </tr>
            </thead>
            <tbody>
              {locations.map((b) => {
                const branchEnqCount = enquiries.filter((e) => e.branchId === b.id).length;
                return (
                  <tr key={b.id}>
                    <td>
                      <strong>{b.name}</strong>
                      {b.isMainBranch && (
                        <span className="badge badge-gold" style={{ marginLeft: '0.5rem' }}>Main</span>
                      )}
                    </td>
                    <td>{b.area}, {b.city}</td>
                    <td>
                      {b.isActive ? (
                        <span className="badge badge-gold">Active</span>
                      ) : (
                        <span className="badge badge-demo">Unpublished Demo</span>
                      )}
                    </td>
                    <td>{getDoctorsForBranch(b.id).length}</td>
                    <td>{getServicesForBranch(b.id).length}</td>
                    <td>{branchEnqCount}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Enquiries */}
      <div className="admin-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <h2 style={{ fontSize: '1.5rem' }}>Recent Appointment Enquiries</h2>
          <Link to="/admin/enquiries" style={{ fontSize: '0.86rem', color: '#7A5408', fontWeight: 600 }}>
            Open Enquiry Manager &rarr;
          </Link>
        </div>

        {enquiries.length === 0 ? (
          <p style={{ color: '#6B6558', fontSize: '0.92rem' }}>
            No appointment enquiries submitted yet. Submit one on the public site to test live branch routing.
          </p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Branch</th>
                  <th>Service</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {enquiries.slice(0, 5).map((enq) => (
                  <tr key={enq.id}>
                    <td>
                      <strong>{enq.fullName}</strong>
                      <div style={{ fontSize: '0.78rem', color: '#6B6558' }}>{enq.mobile}</div>
                    </td>
                    <td>{enq.branchName}</td>
                    <td>{enq.preferredService || 'Consultation Enquiry'}</td>
                    <td>{enq.preferredDate}</td>
                    <td>
                      <span className="badge badge-gold">{enq.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
