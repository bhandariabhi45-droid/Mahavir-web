import React, { useState } from 'react';
import { AlertTriangle, ArrowDown, ArrowUp, Edit3, Plus, Save, Trash2, Upload } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { useWebsite } from '../context/WebsiteContext';
import { processImageUpload, slugify } from '../services/storage';

const EMPTY_WELLNESS = {
  id: '',
  name: '',
  slug: '',
  category: 'IV Therapy',
  description: '',
  purpose: '',
  consultationInfo: '',
  image: '',
  assignedBranches: [],
  isPublished: false,
  clinicApproved: false,
  requiresClinicApproval: true,
  displayOrder: 1,
};

export default function WellnessManager() {
  const { wellness, locations, saveWellness } = useWebsite();
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState('');

  const sorted = [...wellness].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  const startNew = () => {
    setEditing({
      ...EMPTY_WELLNESS,
      id: `well-${Date.now()}`,
      displayOrder: sorted.length + 1,
    });
  };

  const handleImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { dataUrl, warning } = await processImageUpload(file);
      setEditing({ ...editing, image: dataUrl });
      if (warning) setMsg(warning);
    } catch (err) {
      setMsg(err.message);
    }
  };

  const toggleBranch = (branchId) => {
    const curr = editing.assignedBranches || [];
    const next = curr.includes(branchId)
      ? curr.filter((id) => id !== branchId)
      : [...curr, branchId];
    setEditing({ ...editing, assignedBranches: next });
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!editing.name.trim()) {
      setMsg('Wellness service title is required.');
      return;
    }
    if (editing.isPublished && !editing.clinicApproved) {
      setMsg('Clinic Approval is required before publishing any wellness protocol or medical information.');
      return;
    }
    const clean = {
      ...editing,
      slug: editing.slug.trim() || slugify(editing.name),
    };
    const exists = wellness.some((w) => w.id === clean.id);
    const next = exists ? wellness.map((w) => (w.id === clean.id ? clean : w)) : [...wellness, clean];
    const res = saveWellness(next);
    if (res.ok) {
      setMsg(`Saved wellness item "${clean.name}".`);
      setEditing(null);
    } else {
      setMsg(res.error);
    }
  };

  const toggleApprovalAndPublish = (item) => {
    if (!item.clinicApproved) {
      const ok = window.confirm(
        `Confirm clinic approval for "${item.name}"? Only publish once clinic medical leadership has verified the wording and confirmed this service is offered.`
      );
      if (!ok) return;
      saveWellness(
        wellness.map((w) =>
          w.id === item.id ? { ...w, clinicApproved: true, isPublished: true } : w
        )
      );
      setMsg(`"${item.name}" approved and published.`);
    } else {
      saveWellness(
        wellness.map((w) =>
          w.id === item.id ? { ...w, isPublished: !w.isPublished } : w
        )
      );
    }
  };

  const moveOrder = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= sorted.length) return;
    const copy = [...sorted];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    saveWellness(copy.map((w, i) => ({ ...w, displayOrder: i + 1 })));
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this wellness category?')) return;
    saveWellness(wellness.filter((w) => w.id !== id));
    setMsg('Wellness item deleted.');
  };

  return (
    <>
      <SeoHead title="IV & Wellness Management" />
      <div className="admin-page-head">
        <div>
          <h1>IV &amp; Wellness Management</h1>
          <p style={{ color: '#6B6558', fontSize: '0.9rem' }}>
            Proposed wellness categories remain unpublished by default until reviewed and approved by clinic leadership.
          </p>
        </div>
        <button type="button" onClick={startNew} className="btn btn-gold btn-sm">
          <Plus size={15} /> Add Wellness Service
        </button>
      </div>

      <div className="notice-banner" style={{ marginBottom: '1.25rem' }}>
        <AlertTriangle size={18} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
        <div>
          <strong>Clinical Governance Policy:</strong> Avoid guaranteed cure claims. Every IV or preventive wellness service requires explicit Clinic Approval before it appears publicly on the website.
        </div>
      </div>

      {msg && <div role="status" className="admin-toast">{msg}</div>}

      {editing ? (
        <form onSubmit={handleSave} className="admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '1.5rem' }}>{wellness.some((w) => w.id === editing.id) ? 'Edit Wellness Item' : 'Add Wellness Item'}</h2>
            <button type="button" onClick={() => setEditing(null)} className="btn btn-outline-dark btn-sm">Cancel</button>
          </div>

          <div className="grid-3" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Title *</label>
              <input className="form-control" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">URL Slug</label>
              <input className="form-control" value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-control" value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })}>
                <option value="IV Therapy">IV Therapy</option>
                <option value="Wellness">Wellness</option>
                <option value="Diagnostics">Diagnostics</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea rows={2} className="form-control" value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
          </div>

          <div className="grid-2" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Clinical Purpose</label>
              <textarea rows={2} className="form-control" value={editing.purpose} onChange={(e) => setEditing({ ...editing, purpose: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Consultation Information</label>
              <textarea rows={2} className="form-control" value={editing.consultationInfo} onChange={(e) => setEditing({ ...editing, consultationInfo: e.target.value })} />
            </div>
          </div>

          <div>
            <label className="form-label" style={{ display: 'block', marginBottom: '0.5rem' }}>Assign Clinic Branches</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {locations.map((loc) => (
                <label key={loc.id} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', padding: '0.45rem 0.75rem', borderRadius: '6px', border: '1px solid rgba(17,17,17,0.12)' }}>
                  <input type="checkbox" checked={(editing.assignedBranches || []).includes(loc.id)} onChange={() => toggleBranch(loc.id)} />
                  <span>{loc.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'center' }}>
            {editing.image && <img src={editing.image} alt="Wellness" style={{ width: '76px', height: '56px', objectFit: 'cover', borderRadius: '8px' }} />}
            <label className="btn btn-outline-dark btn-sm">
              <Upload size={14} /> Upload Image
              <input type="file" accept="image/*" hidden onChange={handleImage} />
            </label>

            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontWeight: 600 }}>
              <input
                type="checkbox"
                checked={Boolean(editing.clinicApproved)}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    clinicApproved: e.target.checked,
                    isPublished: e.target.checked ? editing.isPublished : false,
                  })
                }
              />
              <span>Clinic Medical Approval Verified</span>
            </label>

            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
              <input
                type="checkbox"
                disabled={!editing.clinicApproved}
                checked={Boolean(editing.isPublished && editing.clinicApproved)}
                onChange={(e) => setEditing({ ...editing, isPublished: e.target.checked })}
              />
              <span>Publish Live</span>
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn btn-gold"><Save size={15} /> Save Wellness Service</button>
          </div>
        </form>
      ) : (
        <div className="admin-card">
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Wellness Service</th>
                  <th>Category</th>
                  <th>Clinic Approval</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((item, idx) => (
                  <tr key={item.id}>
                    <td>
                      <div style={{ display: 'flex', gap: '0.25rem' }}>
                        <button type="button" onClick={() => moveOrder(idx, -1)} className="btn btn-outline-dark btn-sm"><ArrowUp size={12} /></button>
                        <button type="button" onClick={() => moveOrder(idx, 1)} className="btn btn-outline-dark btn-sm"><ArrowDown size={12} /></button>
                      </div>
                    </td>
                    <td>
                      <strong>{item.name}</strong>
                      <div style={{ fontSize: '0.78rem', color: '#6B6558' }}>{item.purpose}</div>
                    </td>
                    <td><span className="badge badge-neutral">{item.category}</span></td>
                    <td>
                      {item.clinicApproved ? (
                        <span className="badge badge-gold">Approved</span>
                      ) : (
                        <span className="badge badge-demo">Pending Approval</span>
                      )}
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => toggleApprovalAndPublish(item)}
                        className={item.isPublished && item.clinicApproved ? 'badge badge-gold' : 'badge badge-neutral'}
                      >
                        {item.isPublished && item.clinicApproved ? 'Published' : 'Unpublished'}
                      </button>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button type="button" onClick={() => setEditing(structuredClone(item))} className="btn btn-outline-dark btn-sm"><Edit3 size={13} /> Edit</button>
                        <button type="button" onClick={() => handleDelete(item.id)} className="btn btn-outline-dark btn-sm" style={{ color: '#B4382A' }}><Trash2 size={13} /></button>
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
