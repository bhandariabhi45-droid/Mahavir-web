import React, { useState } from 'react';
import { Image as ImageIcon, Plus, Save, Trash2, Upload } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { useWebsite } from '../context/WebsiteContext';
import { processImageUpload } from '../services/storage';

const CATEGORIES = [
  'Clinic interiors',
  'Reception',
  'Doctor photographs',
  'Medical facilities',
  'Clinic exterior',
];

export default function GalleryManager() {
  const { gallery, locations, saveGallery, storageStats } = useWebsite();
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState('');

  const startNew = () => {
    setEditing({
      id: `gal-${Date.now()}`,
      title: '',
      caption: '',
      category: 'Clinic interiors',
      branchId: locations[0]?.id || '',
      imageUrl: '',
      isPlaceholder: false,
      isPublished: true,
    });
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { dataUrl, approxKB, warning } = await processImageUpload(file);
      setEditing({ ...editing, imageUrl: dataUrl, isPlaceholder: false });
      setMsg(warning || `Image compressed cleanly to ${approxKB} KB for LocalStorage.`);
    } catch (err) {
      setMsg(err.message);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!editing.title.trim()) {
      setMsg('Image title is required.');
      return;
    }
    const exists = gallery.some((g) => g.id === editing.id);
    const next = exists
      ? gallery.map((g) => (g.id === editing.id ? editing : g))
      : [editing, ...gallery];

    const res = saveGallery(next);
    if (res.ok) {
      setMsg(`Saved gallery item "${editing.title}".`);
      setEditing(null);
    } else {
      setMsg(res.error);
    }
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this gallery item?')) return;
    saveGallery(gallery.filter((g) => g.id !== id));
    setMsg('Gallery item deleted.');
  };

  return (
    <>
      <SeoHead title="Gallery Management" />
      <div className="admin-page-head">
        <div>
          <h1>Gallery Management</h1>
          <p style={{ color: '#6B6558', fontSize: '0.9rem' }}>
            Upload clinic images with automatic WebP compression &amp; LocalStorage quota protection ({storageStats.percentUsed}% used).
          </p>
        </div>
        <button type="button" onClick={startNew} className="btn btn-gold btn-sm">
          <Plus size={15} /> Upload Image
        </button>
      </div>

      {msg && <div className="admin-toast">{msg}</div>}

      {editing ? (
        <form onSubmit={handleSave} className="admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '1.5rem' }}>{gallery.some((g) => g.id === editing.id) ? 'Edit Gallery Item' : 'Add Gallery Image'}</h2>
            <button type="button" onClick={() => setEditing(null)} className="btn btn-outline-dark btn-sm">Cancel</button>
          </div>

          <div className="grid-2" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Title *</label>
              <input className="form-control" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-control" value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Clinic Branch</label>
              <select className="form-control" value={editing.branchId} onChange={(e) => setEditing({ ...editing, branchId: e.target.value })}>
                {locations.map((loc) => <option key={loc.id} value={loc.id}>{loc.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Caption</label>
              <input className="form-control" value={editing.caption} onChange={(e) => setEditing({ ...editing, caption: e.target.value })} />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            {editing.imageUrl && (
              <img src={editing.imageUrl} alt="Gallery preview" style={{ width: '120px', height: '84px', objectFit: 'cover', borderRadius: '8px' }} />
            )}
            <label className="btn btn-outline-dark btn-sm">
              <Upload size={14} /> Choose Image File
              <input type="file" accept="image/*" hidden onChange={handleUpload} />
            </label>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
              <input type="checkbox" checked={editing.isPublished} onChange={(e) => setEditing({ ...editing, isPublished: e.target.checked })} />
              <span>Published</span>
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn btn-gold"><Save size={15} /> Save Gallery Item</button>
          </div>
        </form>
      ) : (
        <div className="grid-3">
          {gallery.map((item) => {
            const branch = locations.find((b) => b.id === item.branchId);
            return (
              <div key={item.id} className="admin-card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ height: '180px', background: '#F4ECDA', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <ImageIcon size={32} color="#7A5408" aria-hidden="true" />
                    )}
                  </div>
                  <div style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.4rem', marginBottom: '0.45rem' }}>
                      <span className="badge badge-neutral">{item.category}</span>
                      <button
                        type="button"
                        onClick={() =>
                          saveGallery(
                            gallery.map((g) => (g.id === item.id ? { ...g, isPublished: !g.isPublished } : g))
                          )
                        }
                        className={item.isPublished ? 'badge badge-gold' : 'badge badge-neutral'}
                      >
                        {item.isPublished ? 'Published' : 'Unpublished'}
                      </button>
                    </div>
                    <strong style={{ display: 'block', marginBottom: '0.2rem' }}>{item.title}</strong>
                    <p style={{ fontSize: '0.82rem', color: '#5E503E' }}>{item.caption}</p>
                    {branch && <div style={{ fontSize: '0.75rem', color: '#7A5408', fontWeight: 600, marginTop: '0.35rem' }}>{branch.name}</div>}
                  </div>
                </div>
                <div style={{ padding: '0.75rem 1rem', borderTop: '1px solid rgba(17,17,17,0.08)', display: 'flex', justifyContent: 'space-between' }}>
                  <button type="button" onClick={() => setEditing(structuredClone(item))} className="btn btn-outline-dark btn-sm">Edit</button>
                  <button
                    type="button"
                    aria-label={`Delete gallery item ${item.title}`}
                    onClick={() => handleDelete(item.id)}
                    className="btn btn-outline-dark btn-sm"
                    style={{ color: '#9A271B' }}
                  >
                    <Trash2 size={13} aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
