import React, { useState } from 'react';
import { AlertTriangle, Edit3, Plus, Save, Star, Trash2, Upload } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { useWebsite } from '../context/WebsiteContext';
import { processImageUpload } from '../services/storage';

export default function TestimonialManager() {
  const { testimonials, locations, saveTestimonials } = useWebsite();
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState('');

  const startNew = () => {
    setEditing({
      id: `test-${Date.now()}`,
      patientName: '',
      review: '',
      rating: 5,
      photo: '',
      branchId: locations[0]?.id || '',
      isVerified: false,
      isPublished: false,
      isPlaceholder: false,
    });
  };

  const handlePhoto = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { dataUrl, warning } = await processImageUpload(file);
      setEditing({ ...editing, photo: dataUrl });
      if (warning) setMsg(warning);
    } catch (err) {
      setMsg(err.message);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!editing.patientName.trim() || !editing.review.trim()) {
      setMsg('Patient display name and review text are required.');
      return;
    }
    if (editing.isPublished && !editing.isVerified) {
      setMsg('Mark testimonial as Verified before publishing publicly.');
      return;
    }
    const clean = { ...editing, isPlaceholder: false };
    const exists = testimonials.some((t) => t.id === clean.id);
    const next = exists
      ? testimonials.map((t) => (t.id === clean.id ? clean : t))
      : [clean, ...testimonials];
    saveTestimonials(next);
    setMsg('Saved testimonial.');
    setEditing(null);
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this testimonial?')) return;
    saveTestimonials(testimonials.filter((t) => t.id !== id));
    setMsg('Testimonial deleted.');
  };

  return (
    <>
      <SeoHead title="Testimonials Management" />
      <div className="admin-page-head">
        <div>
          <h1>Testimonials Management</h1>
          <p style={{ color: '#6B6558', fontSize: '0.9rem' }}>
            Manage verified patient reviews. Development placeholders remain unpublished by default.
          </p>
        </div>
        <button type="button" onClick={startNew} className="btn btn-gold btn-sm">
          <Plus size={15} /> Add Testimonial
        </button>
      </div>

      <div className="notice-banner" style={{ marginBottom: '1.25rem' }}>
        <AlertTriangle size={18} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
        <div>
          <strong>Authenticity Policy:</strong> Never publish fabricated patient reviews as genuine testimonials. Only verify and publish authentic, patient-consented feedback.
        </div>
      </div>

      {msg && <div role="status" className="admin-toast">{msg}</div>}

      {editing ? (
        <form onSubmit={handleSave} className="admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '1.5rem' }}>Edit Testimonial</h2>
            <button type="button" onClick={() => setEditing(null)} className="btn btn-outline-dark btn-sm">Cancel</button>
          </div>

          <div className="grid-3" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Patient Display Name *</label>
              <input className="form-control" value={editing.patientName} onChange={(e) => setEditing({ ...editing, patientName: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Rating (1–5)</label>
              <select className="form-control" value={editing.rating} onChange={(e) => setEditing({ ...editing, rating: Number(e.target.value) })}>
                {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} Stars</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Branch</label>
              <select className="form-control" value={editing.branchId} onChange={(e) => setEditing({ ...editing, branchId: e.target.value })}>
                {locations.map((loc) => <option key={loc.id} value={loc.id}>{loc.name}</option>)}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Review Text *</label>
            <textarea rows={3} className="form-control" value={editing.review} onChange={(e) => setEditing({ ...editing, review: e.target.value })} required />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            {editing.photo && <img src={editing.photo} alt="Patient" style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }} />}
            <label className="btn btn-outline-dark btn-sm">
              <Upload size={14} /> Optional Photo
              <input type="file" accept="image/*" hidden onChange={handlePhoto} />
            </label>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontWeight: 600 }}>
              <input
                type="checkbox"
                checked={editing.isVerified}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    isVerified: e.target.checked,
                    isPublished: e.target.checked ? editing.isPublished : false,
                  })
                }
              />
              <span>Verified Genuine Feedback</span>
            </label>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
              <input
                type="checkbox"
                disabled={!editing.isVerified}
                checked={editing.isPublished && editing.isVerified}
                onChange={(e) => setEditing({ ...editing, isPublished: e.target.checked })}
              />
              <span>Publish Live</span>
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn btn-gold"><Save size={15} /> Save Testimonial</button>
          </div>
        </form>
      ) : (
        <div className="admin-card">
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Review</th>
                  <th>Rating</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {testimonials.map((t) => (
                  <tr key={t.id}>
                    <td>
                      <strong>{t.patientName}</strong>
                      {t.isPlaceholder && <div className="badge badge-demo" style={{ marginTop: '0.25rem' }}>Placeholder</div>}
                    </td>
                    <td style={{ maxWidth: '400px' }}>{t.review}</td>
                    <td>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Star size={14} fill="#D4A017" color="#7A5408" aria-hidden="true" /> {t.rating}
                      </span>
                    </td>
                    <td>
                      {t.isPublished && t.isVerified ? (
                        <span className="badge badge-gold">Verified &amp; Published</span>
                      ) : (
                        <span className="badge badge-neutral">Unpublished</span>
                      )}
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button type="button" onClick={() => setEditing(structuredClone(t))} className="btn btn-outline-dark btn-sm"><Edit3 size={13} aria-hidden="true" /> Edit</button>
                        <button
                          type="button"
                          aria-label={`Delete testimonial from ${t.patientName}`}
                          onClick={() => handleDelete(t.id)}
                          className="btn btn-outline-dark btn-sm"
                          style={{ color: '#9A271B' }}
                        >
                          <Trash2 size={13} aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
