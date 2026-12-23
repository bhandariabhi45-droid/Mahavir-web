import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Edit3, Plus, Save, Star, Trash2, Upload, X } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { useWebsite } from '../context/WebsiteContext';
import { processImageUpload, slugify } from '../services/storage';

const EMPTY_BRANCH = {
  id: '',
  name: '',
  slug: '',
  address: '',
  city: '',
  area: '',
  phone: '',
  whatsapp: '',
  email: '',
  images: [],
  openingDays: '',
  openingHours: '',
  availableServices: [],
  assignedDoctors: [],
  googleMapsEmbedUrl: '',
  googleMapsDirectionsUrl: '',
  latitude: '',
  longitude: '',
  isMainBranch: false,
  isActive: false,
  isVerified: false,
  isDemo: false,
  displayOrder: 1,
};

export default function LocationManager() {
  const {
    locations,
    doctors,
    services,
    wellness,
    saveLocations,
    syncDoctorsAndServicesWithLocation,
  } = useWebsite();

  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState('');

  const sorted = [...locations].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
  const allAssignableServices = [...services, ...wellness];

  const startNew = () => {
    setEditing({
      ...EMPTY_BRANCH,
      id: `branch-${Date.now()}`,
      displayOrder: sorted.length + 1,
    });
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { dataUrl, warning } = await processImageUpload(file);
      setEditing({ ...editing, images: [...(editing.images || []), dataUrl] });
      if (warning) setMsg(warning);
    } catch (err) {
      setMsg(err.message);
    }
  };

  const removePhoto = (index) => {
    setEditing({
      ...editing,
      images: (editing.images || []).filter((_, i) => i !== index),
    });
  };

  const toggleItem = (field, id) => {
    const curr = editing[field] || [];
    const next = curr.includes(id) ? curr.filter((x) => x !== id) : [...curr, id];
    setEditing({ ...editing, [field]: next });
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!editing.name.trim()) {
      setMsg('Branch name is required.');
      return;
    }
    const clean = {
      ...editing,
      slug: editing.slug.trim() || slugify(editing.name),
      isVerified: editing.isActive ? true : editing.isVerified,
      isDemo: !editing.isActive,
    };

    const exists = locations.some((l) => l.id === clean.id);
    let next = exists
      ? locations.map((l) => (l.id === clean.id ? clean : l))
      : [...locations, clean];

    if (clean.isMainBranch) {
      next = next.map((l) => ({ ...l, isMainBranch: l.id === clean.id }));
    }

    const res = saveLocations(next);
    if (res.ok) {
      syncDoctorsAndServicesWithLocation(clean);
      setMsg(`Saved clinic branch "${clean.name}".`);
      setEditing(null);
    } else {
      setMsg(res.error);
    }
  };

  const togglePublish = (branch) => {
    const nextActive = !branch.isActive;
    const next = locations.map((l) =>
      l.id === branch.id
        ? { ...l, isActive: nextActive, isVerified: nextActive, isDemo: !nextActive }
        : l
    );
    saveLocations(next);
    setMsg(`Branch "${branch.name}" is now ${nextActive ? 'Active / Published' : 'Unpublished'}.`);
  };

  const setMainBranch = (id) => {
    saveLocations(locations.map((l) => ({ ...l, isMainBranch: l.id === id })));
    setMsg('Updated main clinic branch.');
  };

  const moveOrder = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= sorted.length) return;
    const copy = [...sorted];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    saveLocations(copy.map((b, i) => ({ ...b, displayOrder: i + 1 })));
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this clinic branch record?')) return;
    saveLocations(locations.filter((l) => l.id !== id));
    setMsg('Clinic branch deleted.');
  };

  return (
    <>
      <SeoHead title="Clinic Locations Management" />
      <div className="admin-page-head">
        <div>
          <h1>Clinic Locations (Multi-Branch)</h1>
          <p style={{ color: '#6B6558', fontSize: '0.9rem' }}>
            Centrally manage all four clinic branches: addresses, contact numbers, hours, photographs, coordinates, assigned doctors, and available services.
          </p>
        </div>
        <button type="button" onClick={startNew} className="btn btn-gold btn-sm">
          <Plus size={15} /> Add Clinic Branch
        </button>
      </div>

      {msg && <div className="admin-toast">{msg}</div>}

      {editing ? (
        <form onSubmit={handleSave} className="admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '1.5rem' }}>
              {locations.some((l) => l.id === editing.id) ? `Edit ${editing.name}` : 'Add New Clinic Branch'}
            </h2>
            <button type="button" onClick={() => setEditing(null)} className="btn btn-outline-dark btn-sm">
              Cancel
            </button>
          </div>

          <div className="grid-2" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Branch Name *</label>
              <input className="form-control" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">URL Slug</label>
              <input className="form-control" value={editing.slug} placeholder="auto-generated" onChange={(e) => setEditing({ ...editing, slug: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Area / Locality</label>
              <input className="form-control" value={editing.area} onChange={(e) => setEditing({ ...editing, area: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">City</label>
              <input className="form-control" value={editing.city} onChange={(e) => setEditing({ ...editing, city: e.target.value })} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Complete Street Address</label>
            <textarea rows={2} className="form-control" value={editing.address} onChange={(e) => setEditing({ ...editing, address: e.target.value })} />
          </div>

          <div className="grid-3" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input className="form-control" value={editing.phone} placeholder="+91 ..." onChange={(e) => setEditing({ ...editing, phone: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">WhatsApp Number (Optional)</label>
              <input className="form-control" value={editing.whatsapp} placeholder="+91 ..." onChange={(e) => setEditing({ ...editing, whatsapp: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-control" value={editing.email} onChange={(e) => setEditing({ ...editing, email: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Opening Days</label>
              <input className="form-control" value={editing.openingDays} placeholder="e.g., Mon – Sat" onChange={(e) => setEditing({ ...editing, openingDays: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Opening Hours</label>
              <input className="form-control" value={editing.openingHours} placeholder="e.g., 10:00 AM – 7:00 PM" onChange={(e) => setEditing({ ...editing, openingHours: e.target.value })} />
            </div>
          </div>

          {/* Map & Coordinates */}
          <div className="grid-2" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Google Maps Embed URL</label>
              <input className="form-control" value={editing.googleMapsEmbedUrl} placeholder="https://www.google.com/maps/embed?..." onChange={(e) => setEditing({ ...editing, googleMapsEmbedUrl: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Google Maps Directions URL</label>
              <input className="form-control" value={editing.googleMapsDirectionsUrl} placeholder="https://maps.google.com/?q=..." onChange={(e) => setEditing({ ...editing, googleMapsDirectionsUrl: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Latitude (Real Coordinate Only)</label>
              <input className="form-control" value={editing.latitude} placeholder="e.g., 18.9932" onChange={(e) => setEditing({ ...editing, latitude: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Longitude (Real Coordinate Only)</label>
              <input className="form-control" value={editing.longitude} placeholder="e.g., 72.8397" onChange={(e) => setEditing({ ...editing, longitude: e.target.value })} />
            </div>
          </div>

          {/* Branch Photos */}
          <div>
            <label className="form-label" style={{ display: 'block', marginBottom: '0.5rem' }}>Clinic Photographs</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
              {(editing.images || []).map((img, i) => (
                <div key={i} style={{ position: 'relative', width: '96px', height: '72px', borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(17,17,17,0.15)' }}>
                  <img src={img} alt={`Branch ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <button
                    type="button"
                    onClick={() => removePhoto(i)}
                    aria-label="Remove branch image"
                    style={{ position: 'absolute', top: '3px', right: '3px', background: '#111111', color: '#FFFFFF', borderRadius: '50%', width: '26px', height: '26px', display: 'grid', placeItems: 'center' }}
                  >
                    <X size={13} aria-hidden="true" />
                  </button>
                </div>
              ))}
              <label className="btn btn-outline-dark btn-sm">
                <Upload size={14} /> Upload Clinic Photo
                <input type="file" accept="image/*" hidden onChange={handlePhotoUpload} />
              </label>
            </div>
          </div>

          {/* Assign Doctors */}
          <div>
            <label className="form-label" style={{ display: 'block', marginBottom: '0.5rem' }}>
              Assign Doctors to Branch
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              {doctors.map((doc) => (
                <label key={doc.id} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', padding: '0.45rem 0.75rem', borderRadius: '6px', border: '1px solid rgba(17,17,17,0.12)' }}>
                  <input
                    type="checkbox"
                    checked={(editing.assignedDoctors || []).includes(doc.id)}
                    onChange={() => toggleItem('assignedDoctors', doc.id)}
                  />
                  <span>{doc.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Assign Services */}
          <div>
            <label className="form-label" style={{ display: 'block', marginBottom: '0.5rem' }}>
              Assign Available Services at This Branch
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.5rem' }}>
              {allAssignableServices.map((svc) => (
                <label key={svc.id} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', padding: '0.4rem 0.65rem', borderRadius: '6px', border: '1px solid rgba(17,17,17,0.1)', fontSize: '0.84rem' }}>
                  <input
                    type="checkbox"
                    checked={(editing.availableServices || []).includes(svc.id)}
                    onChange={() => toggleItem('availableServices', svc.id)}
                  />
                  <span>{svc.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontWeight: 600 }}>
              <input type="checkbox" checked={editing.isMainBranch} onChange={(e) => setEditing({ ...editing, isMainBranch: e.target.checked })} />
              <span>Mark as Main Branch</span>
            </label>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontWeight: 600 }}>
              <input type="checkbox" checked={editing.isActive} onChange={(e) => setEditing({ ...editing, isActive: e.target.checked })} />
              <span>Publish Branch (Verified Live Location)</span>
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn btn-gold"><Save size={15} /> Save Clinic Branch</button>
          </div>
        </form>
      ) : (
        <div className="admin-card">
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Branch Name</th>
                  <th>City / Area</th>
                  <th>Doctors / Services</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((branch, idx) => (
                  <tr key={branch.id}>
                    <td>
                      <div style={{ display: 'flex', gap: '0.25rem' }}>
                        <button type="button" onClick={() => moveOrder(idx, -1)} className="btn btn-outline-dark btn-sm"><ArrowUp size={12} /></button>
                        <button type="button" onClick={() => moveOrder(idx, 1)} className="btn btn-outline-dark btn-sm"><ArrowDown size={12} /></button>
                      </div>
                    </td>
                    <td>
                      <strong>{branch.name}</strong>
                      {branch.isMainBranch && <span className="badge badge-gold" style={{ marginLeft: '0.4rem' }}>Main</span>}
                      <div style={{ fontSize: '0.78rem', color: '#6B6558' }}>/{branch.slug}</div>
                    </td>
                    <td>
                      <div>{branch.area}, {branch.city}</div>
                      <div style={{ fontSize: '0.78rem', color: '#6B6558' }}>{branch.phone || 'No phone yet'}</div>
                    </td>
                    <td>
                      {(branch.assignedDoctors || []).length} Doctors &middot; {(branch.availableServices || []).length} Services
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => togglePublish(branch)}
                        className={branch.isActive ? 'badge badge-gold' : 'badge badge-demo'}
                      >
                        {branch.isActive ? 'Active / Published' : 'Demo · Unpublished'}
                      </button>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                        <button type="button" onClick={() => setEditing(structuredClone(branch))} className="btn btn-outline-dark btn-sm">
                          <Edit3 size={13} /> Edit
                        </button>
                        {!branch.isMainBranch && (
                          <button type="button" onClick={() => setMainBranch(branch.id)} className="btn btn-outline-dark btn-sm" title="Set as main branch">
                            <Star size={13} />
                          </button>
                        )}
                        <button type="button" onClick={() => handleDelete(branch.id)} className="btn btn-outline-dark btn-sm" style={{ color: '#B4382A' }}>
                          <Trash2 size={13} />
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
