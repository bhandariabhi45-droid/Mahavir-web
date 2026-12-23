import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Edit3, Plus, Save, Trash2 } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { useWebsite } from '../context/WebsiteContext';
import { slugify } from '../services/storage';

const EMPTY_PROGRAM = {
  id: '',
  name: '',
  slug: '',
  description: '',
  includedServices: [],
  duration: '',
  price: '',
  assignedBranches: [],
  isPublished: true,
  isDemoTemplate: true,
  displayOrder: 1,
};

export default function ProgramManager() {
  const { programs, locations, savePrograms } = useWebsite();
  const [editing, setEditing] = useState(null);
  const [incText, setIncText] = useState('');
  const [msg, setMsg] = useState('');

  const sorted = [...programs].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  const startNew = () => {
    setEditing({ ...EMPTY_PROGRAM, id: `prog-${Date.now()}`, displayOrder: sorted.length + 1 });
    setIncText('');
  };

  const startEdit = (prog) => {
    setEditing(structuredClone(prog));
    setIncText((prog.includedServices || []).join('\n'));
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
      setMsg('Program name is required.');
      return;
    }
    const clean = {
      ...editing,
      slug: editing.slug.trim() || slugify(editing.name),
      includedServices: incText.split('\n').map((s) => s.trim()).filter(Boolean),
    };
    const exists = programs.some((p) => p.id === clean.id);
    const next = exists ? programs.map((p) => (p.id === clean.id ? clean : p)) : [...programs, clean];
    savePrograms(next);
    setMsg(`Saved program "${clean.name}".`);
    setEditing(null);
  };

  const moveOrder = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= sorted.length) return;
    const copy = [...sorted];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    savePrograms(copy.map((p, i) => ({ ...p, displayOrder: i + 1 })));
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this program?')) return;
    savePrograms(programs.filter((p) => p.id !== id));
    setMsg('Program deleted.');
  };

  return (
    <>
      <SeoHead title="Programs & Packages" />
      <div className="admin-page-head">
        <div>
          <h1>Programs &amp; Packages</h1>
          <p style={{ color: '#6B6558', fontSize: '0.9rem' }}>
            Configure recovery &amp; wellness packages. Leave pricing empty to show &ldquo;Upon Consultation&rdquo; without inventing clinic prices.
          </p>
        </div>
        <button type="button" onClick={startNew} className="btn btn-gold btn-sm">
          <Plus size={15} /> Add Program
        </button>
      </div>

      {msg && <div className="admin-toast">{msg}</div>}

      {editing ? (
        <form onSubmit={handleSave} className="admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '1.5rem' }}>{programs.some((p) => p.id === editing.id) ? 'Edit Program' : 'Add Program'}</h2>
            <button type="button" onClick={() => setEditing(null)} className="btn btn-outline-dark btn-sm">Cancel</button>
          </div>

          <div className="grid-2" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Program Name *</label>
              <input className="form-control" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Duration</label>
              <input className="form-control" value={editing.duration} placeholder="e.g., 4–6 Weeks" onChange={(e) => setEditing({ ...editing, duration: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Optional Price (leave blank if upon consultation)</label>
              <input className="form-control" value={editing.price} placeholder="Leave blank unless clinic-confirmed" onChange={(e) => setEditing({ ...editing, price: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">URL Slug</label>
              <input className="form-control" value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea rows={2} className="form-control" value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
          </div>

          <div className="form-group">
            <label className="form-label">Included Services / Steps (one per line)</label>
            <textarea rows={4} className="form-control" value={incText} onChange={(e) => setIncText(e.target.value)} />
          </div>

          <div>
            <label className="form-label" style={{ display: 'block', marginBottom: '0.5rem' }}>Assign Branches</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {locations.map((loc) => (
                <label key={loc.id} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', padding: '0.45rem 0.75rem', borderRadius: '6px', border: '1px solid rgba(17,17,17,0.12)' }}>
                  <input type="checkbox" checked={(editing.assignedBranches || []).includes(loc.id)} onChange={() => toggleBranch(loc.id)} />
                  <span>{loc.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
              <input type="checkbox" checked={editing.isDemoTemplate} onChange={(e) => setEditing({ ...editing, isDemoTemplate: e.target.checked })} />
              <span>Mark as Template</span>
            </label>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
              <input type="checkbox" checked={editing.isPublished} onChange={(e) => setEditing({ ...editing, isPublished: e.target.checked })} />
              <span>Published</span>
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn btn-gold"><Save size={15} /> Save Program</button>
          </div>
        </form>
      ) : (
        <div className="admin-card">
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Program</th>
                  <th>Duration</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((prog, idx) => (
                  <tr key={prog.id}>
                    <td>
                      <div style={{ display: 'flex', gap: '0.25rem' }}>
                        <button type="button" onClick={() => moveOrder(idx, -1)} className="btn btn-outline-dark btn-sm"><ArrowUp size={12} /></button>
                        <button type="button" onClick={() => moveOrder(idx, 1)} className="btn btn-outline-dark btn-sm"><ArrowDown size={12} /></button>
                      </div>
                    </td>
                    <td><strong>{prog.name}</strong></td>
                    <td>{prog.duration}</td>
                    <td>{prog.price || 'Upon Consultation'}</td>
                    <td>
                      <button
                        type="button"
                        onClick={() =>
                          savePrograms(
                            programs.map((p) => (p.id === prog.id ? { ...p, isPublished: !p.isPublished } : p))
                          )
                        }
                        className={prog.isPublished ? 'badge badge-gold' : 'badge badge-neutral'}
                      >
                        {prog.isPublished ? 'Published' : 'Unpublished'}
                      </button>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button type="button" onClick={() => startEdit(prog)} className="btn btn-outline-dark btn-sm"><Edit3 size={13} /> Edit</button>
                        <button type="button" onClick={() => handleDelete(prog.id)} className="btn btn-outline-dark btn-sm" style={{ color: '#B4382A' }}><Trash2 size={13} /></button>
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
