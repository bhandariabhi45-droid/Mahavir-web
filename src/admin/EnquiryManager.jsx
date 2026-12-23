import React, { useMemo, useState } from 'react';
import { Search, Trash2 } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { useWebsite } from '../context/WebsiteContext';

const STATUSES = ['New', 'Contacted', 'Confirmed', 'Completed', 'Cancelled'];

export default function EnquiryManager() {
  const { enquiries, locations, updateEnquiry, deleteEnquiry } = useWebsite();
  const [branchFilter, setBranchFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return enquiries.filter((enq) => {
      const bOk = branchFilter === 'all' || enq.branchId === branchFilter;
      const sOk = statusFilter === 'all' || enq.status === statusFilter;
      const qOk =
        !search.trim() ||
        `${enq.fullName} ${enq.mobile} ${enq.email} ${enq.preferredService}`
          .toLowerCase()
          .includes(search.toLowerCase());
      return bOk && sOk && qOk;
    });
  }, [enquiries, branchFilter, statusFilter, search]);

  const handleDelete = (id) => {
    if (!window.confirm('Delete this enquiry record?')) return;
    deleteEnquiry(id);
  };

  return (
    <>
      <SeoHead title="Appointment Enquiries" />
      <div className="admin-page-head">
        <div>
          <h1>Appointment Enquiries</h1>
          <p style={{ color: '#6B6558', fontSize: '0.9rem' }}>
            Branch-associated demo enquiries stored in LocalStorage. Filter by clinic branch, search patients, and manage status.
          </p>
        </div>
      </div>

      <div className="admin-card" style={{ marginBottom: '1.25rem' }}>
        <div className="grid-3" style={{ gap: '1rem' }}>
          <div className="form-group">
            <label htmlFor="enq-search" className="form-label">Search Patient</label>
            <div style={{ position: 'relative' }}>
              <Search size={15} color="#7A5408" aria-hidden="true" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                id="enq-search"
                className="form-control"
                style={{ paddingLeft: '2.3rem' }}
                placeholder="Name, phone, email, or service..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="enq-branch" className="form-label">Filter by Branch</label>
            <select id="enq-branch" className="form-control" value={branchFilter} onChange={(e) => setBranchFilter(e.target.value)}>
              <option value="all">All Clinic Branches</option>
              {locations.map((loc) => (
                <option key={loc.id} value={loc.id}>{loc.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="enq-status" className="form-label">Filter by Status</label>
            <select id="enq-status" className="form-control" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">All Statuses</option>
              {STATUSES.map((st) => <option key={st} value={st}>{st}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="admin-card">
        {filtered.length === 0 ? (
          <p style={{ color: '#5E503E', padding: '1rem 0' }}>
            No appointment enquiries matched your filters. Submit an enquiry from the public Appointment Enquiry form to see it here.
          </p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Patient &amp; Contact</th>
                  <th>Clinic Branch</th>
                  <th>Consultation Date</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th>Delete</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((enq) => (
                  <tr key={enq.id}>
                    <td>
                      <strong>{enq.fullName}</strong>
                      <div style={{ fontSize: '0.8rem', color: '#5E503E' }}>{enq.mobile}</div>
                      <div style={{ fontSize: '0.8rem', color: '#5E503E' }}>{enq.email}</div>
                    </td>
                    <td>
                      <span className="badge badge-neutral">{enq.branchName}</span>
                    </td>
                    <td>
                      {enq.preferredService && <div style={{ fontWeight: 600 }}>{enq.preferredService}</div>}
                      <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#7A5408' }}>Date: {enq.preferredDate}</div>
                    </td>
                    <td style={{ maxWidth: '240px', fontSize: '0.84rem', color: '#5E584D' }}>
                      {enq.message || '—'}
                    </td>
                    <td>
                      <select
                        aria-label={`Status for ${enq.fullName}`}
                        className="form-control"
                        style={{ padding: '0.4rem 0.6rem', fontSize: '0.82rem', minWidth: '130px' }}
                        value={enq.status}
                        onChange={(e) => updateEnquiry(enq.id, { status: e.target.value })}
                      >
                        {STATUSES.map((st) => <option key={st} value={st}>{st}</option>)}
                      </select>
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => handleDelete(enq.id)}
                        className="btn btn-outline-dark btn-sm"
                        style={{ color: '#B4382A' }}
                        aria-label={`Delete enquiry from ${enq.fullName}`}
                      >
                        <Trash2 size={14} />
                      </button>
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
