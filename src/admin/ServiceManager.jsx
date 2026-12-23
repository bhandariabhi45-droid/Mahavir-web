import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Edit3, Plus, Save, Trash2, Upload } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { useWebsite } from '../context/WebsiteContext';
import { processImageUpload, slugify } from '../services/storage';

const CATEGORIES = ['Orthopaedics', 'IV Therapy', 'Wellness', 'Diagnostics', 'Other'];
const ICONS = [
  'Bone', 'Activity', 'ShieldCheck', 'Sparkles', 'Zap', 'Microscope',
  'Layers', 'HeartPulse', 'Compass', 'Move', 'Shield', 'RefreshCw', 'Stethoscope',
];

const EMPTY_SERVICE = {
  id: '',
  name: '',
  slug: '',
  category: 'Orthopaedics',
  shortDescription: '',
  fullDescription: '',
  highlights: [],
  consultationInfo: '',
  image: '',
  icon: 'Bone',
  assignedBranches: [],
  isPublished: true,
  displayOrder: 1,
};

export default function ServiceManager() {
  const { services, locations, saveServices } = useWebsite();
  const [editing, setEditing] = useState(null);
  const [highlightsText, setHighlightsText] = useState('');
  const [msg, setMsg] = useState('');

  const sorted = [...services].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  const startNew = () => {
    setEditing({
      ...EMPTY_SERVICE,
      id: `svc-${Date.now()}`,
      displayOrder: sorted.length + 1,
      assignedBranches: locations.map((l) => l.id),
    });
    setHighlightsText('');
  };

  const startEdit = (svc) => {
    setEditing(structuredClone(svc));
    setHighlightsText((svc.highlights || []).join('\n'));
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
      setMsg('Service name is required.');
      return;
    }
    const clean = {
      ...editing,
      slug: editing.slug.trim() || slugify(editing.name),
      highlights: highlightsText.split('\n').map((s) => s.trim()).filter(Boolean),
    };
    const exists = services.some((s) => s.id === clean.id);
    const next = exists ? services.map((s) => (s.id === clean.id ? clean : s)) : [...services, clean];
    const res = saveServices(next);
    if (res.ok) {
      setMsg(`Saved service "${clean.name}".`);
      setEditing(null);
    } else {
      setMsg(res.error);
    }
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this service?')) return;
    saveServices(services.filter((s) => s.id !== id));
    setMsg('Service deleted.');
  };

  const moveOrder = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= sorted.length) return;
    const copy = [...sorted];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    saveServices(copy.map((s, i) => ({ ...s, displayOrder: i + 1 })));
  };

  const togglePublish = (svc) => {
    saveServices(
      services.map((s) => (s.id === svc.id ? { ...s, isPublished: !s.isPublished } : s))
    );
  };

  return (
    <>
      <SeoHead title="Orthopaedic & Clinical Services" />
      <div className="admin-page-head">
        <div>
          <h1>Orthopaedic &amp; Clinical Services</h1>
          <p style={{ color: '#6B6558', fontSize: '0.9rem' }}>
            Add, edit, delete, reorder, assign to branches, and publish clinic services.
          </p>
        </div>
        <button type="button" onClick={startNew} className="btn btn-gold btn-sm">
          <Plus size={15} /> Add Service
        </button>
      </div>

      {msg && <div className="admin-toast">{msg}</div>}

      {editing ? (
        <form onSubmit={handleSave} className="admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '1.5rem' }}>{services.some((s) => s.id === editing.id) ? 'Edit Service' : 'Add Service'}</h2>
            <button type="button" onClick={() => setEditing(null)} className="btn btn-outline-dark btn-sm">Cancel</button>
          </div>

          <div className="grid-2" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Service Name *</label>
              <input className="form-control" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">URL Slug</label>
              <input className="form-control" value={editing.slug} placeholder="auto-generated" onChange={(e) => setEditing({ ...editing, slug: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-control" value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Icon (when no photo)</label>
              <select className="form-control" value={editing.icon} onChange={(e) => setEditing({ ...editing, icon: e.target.value })}>
                {ICONS.map((ic) => <option key={ic} value={ic}>{ic}</option>)}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Short Description</label>
            <textarea rows={2} className="form-control" value={editing.shortDescription} onChange={(e) => setEditing({ ...editing, shortDescription: e.target.value })} />
          </div>

          <div className="form-group">
            <label className="form-label">Detailed Description</label>
            <textarea rows={3} className="form-control" value={editing.fullDescription} onChange={(e) => setEditing({ ...editing, fullDescription: e.target.value })} />
          </div>

          <div className="grid-2" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Consultation Scope Highlights (one per line)</label>
              <textarea rows={3} className="form-control" value={highlightsText} onChange={(e) => setHighlightsText(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Consultation Note</label>
              <textarea rows={3} className="form-control" value={editing.consultationInfo} onChange={(e) => setEditing({ ...editing, consultationInfo: e.target.value })} />
            </div>
          </div>

          <div>
            <label className="form-label" style={{ display: 'block', marginBottom: '0.5rem' }}>
              Available at Clinic Branches
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {locations.map((loc) => (
                <label key={loc.id} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', padding: '0.45rem 0.75rem', borderRadius: '6px', border: '1px solid rgba(17,17,17,0.12)' }}>
                  <input
                    type="checkbox"
                    checked={(editing.assignedBranches || []).includes(loc.id)}
                    onChange={() => toggleBranch(loc.id)}
                  />
                  <span>{loc.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            {editing.image && (
              <img src={editing.image} alt="Service preview" style={{ width: '80px', height: '56px', objectFit: 'cover', borderRadius: '8px' }} />
            )}
            <label className="btn btn-outline-dark btn-sm">
              <Upload size={14} /> Upload Service Image
              <input type="file" accept="image/*" hidden onChange={handleImage} />
            </label>
            {editing.image && (
              <button type="button" onClick={() => setEditing({ ...editing, image: '' })} className="btn btn-outline-dark btn-sm">
                Remove Image
              </button>
            )}
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
              <input type="checkbox" checked={editing.isPublished} onChange={(e) => setEditing({ ...editing, isPublished: e.target.checked })} />
              <span>Published</span>
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn btn-gold"><Save size={15} /> Save Service</button>
          </div>
        </form>
      ) : (
        <div className="admin-card">
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Service</th>
                  <th>Category</th>
                  <th>Branches</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((svc, idx) => (
                  <tr key={svc.id}>
                    <td>
                      <div style={{ display: 'flex', gap: '0.25rem' }}>
                        <button type="button" onClick={() => moveOrder(idx, -1)} className="btn btn-outline-dark btn-sm"><ArrowUp size={12} /></button>
                        <button type="button" onClick={() => moveOrder(idx, 1)} className="btn btn-outline-dark btn-sm"><ArrowDown size={12} /></button>
                      </div>
                    </td>
                    <td>
                      <strong>{svc.name}</strong>
                      <div style={{ fontSize: '0.78rem', color: '#6B6558' }}>/{svc.slug}</div>
                    </td>
                    <td><span className="badge badge-neutral">{svc.category}</span></td>
                    <td>{(svc.assignedBranches || []).length} Branch(es)</td>
                    <td>
                      <button
                        type="button"
                        onClick={() => togglePublish(svc)}
                        className={svc.isPublished ? 'badge badge-gold' : 'badge badge-neutral'}
                      >
                        {svc.isPublished ? 'Published' : 'Unpublished'}
                      </button>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button type="button" onClick={() => startEdit(svc)} className="btn btn-outline-dark btn-sm"><Edit3 size={13} /> Edit</button>
                        <button type="button" onClick={() => handleDelete(svc.id)} className="btn btn-outline-dark btn-sm" style={{ color: '#B4382A' }}><Trash2 size={13} /></button>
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
