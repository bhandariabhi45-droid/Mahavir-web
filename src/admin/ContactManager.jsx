import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Save } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { useWebsite } from '../context/WebsiteContext';

export default function ContactManager() {
  const { settings, locations, updateSettings } = useWebsite();
  const [draft, setDraft] = useState(() => structuredClone(settings));
  const [msg, setMsg] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    const res = updateSettings(draft);
    setMsg(res.ok ? 'Contact and social settings saved.' : res.error);
  };

  return (
    <>
      <SeoHead title="Contact Management" />
      <div className="admin-page-head">
        <div>
          <h1>Contact Management</h1>
          <p style={{ color: '#6B6558', fontSize: '0.9rem' }}>
            Manage central contact details, social media profiles, and clinic notice messaging. Individual branch phone numbers and maps are managed under Clinic Locations.
          </p>
        </div>
        <Link to="/admin/locations" className="btn btn-dark btn-sm">Edit Individual Branches</Link>
      </div>

      {msg && <div className="admin-toast">{msg}</div>}

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="admin-card">
          <h2 style={{ fontSize: '1.45rem', marginBottom: '1rem' }}>Primary Contact &amp; Social Media</h2>
          <div className="grid-3" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Primary Helpline Phone</label>
              <input className="form-control" value={draft.primaryPhone || ''} placeholder="+91 ..." onChange={(e) => setDraft({ ...draft, primaryPhone: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Primary Email</label>
              <input type="email" className="form-control" value={draft.primaryEmail || ''} placeholder="info@..." onChange={(e) => setDraft({ ...draft, primaryEmail: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">WhatsApp Number</label>
              <input className="form-control" value={draft.whatsappNumber || ''} placeholder="+91 ..." onChange={(e) => setDraft({ ...draft, whatsappNumber: e.target.value })} />
            </div>
          </div>

          <div className="grid-2" style={{ gap: '1rem', marginTop: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Instagram URL</label>
              <input className="form-control" value={draft.socialLinks?.instagram || ''} placeholder="https://instagram.com/..." onChange={(e) => setDraft({ ...draft, socialLinks: { ...draft.socialLinks, instagram: e.target.value } })} />
            </div>
            <div className="form-group">
              <label className="form-label">Facebook URL</label>
              <input className="form-control" value={draft.socialLinks?.facebook || ''} placeholder="https://facebook.com/..." onChange={(e) => setDraft({ ...draft, socialLinks: { ...draft.socialLinks, facebook: e.target.value } })} />
            </div>
            <div className="form-group">
              <label className="form-label">LinkedIn URL</label>
              <input className="form-control" value={draft.socialLinks?.linkedin || ''} placeholder="https://linkedin.com/..." onChange={(e) => setDraft({ ...draft, socialLinks: { ...draft.socialLinks, linkedin: e.target.value } })} />
            </div>
            <div className="form-group">
              <label className="form-label">YouTube URL</label>
              <input className="form-control" value={draft.socialLinks?.youtube || ''} placeholder="https://youtube.com/..." onChange={(e) => setDraft({ ...draft, socialLinks: { ...draft.socialLinks, youtube: e.target.value } })} />
            </div>
          </div>

          <div className="form-group" style={{ marginTop: '1rem' }}>
            <label className="form-label">Contact Page Notice Banner</label>
            <textarea rows={2} className="form-control" value={draft.contactNotice || ''} onChange={(e) => setDraft({ ...draft, contactNotice: e.target.value })} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.25rem' }}>
            <button type="submit" className="btn btn-gold"><Save size={15} /> Save Contact Settings</button>
          </div>
        </div>

        <div className="admin-card">
          <h2 style={{ fontSize: '1.45rem', marginBottom: '0.85rem' }}>Branch Contact Snapshot</h2>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Branch</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Hours</th>
                </tr>
              </thead>
              <tbody>
                {locations.map((loc) => (
                  <tr key={loc.id}>
                    <td><strong>{loc.name}</strong></td>
                    <td>{loc.phone || 'Pending verification'}</td>
                    <td>{loc.email || 'Pending verification'}</td>
                    <td>{loc.openingDays} ({loc.openingHours})</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </form>
    </>
  );
}
