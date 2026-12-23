import React, { useState } from 'react';
import { Edit3, Plus, Save, Trash2, Upload } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { ASSET_PATHS } from '../services/defaultData';
import { useWebsite } from '../context/WebsiteContext';
import { processImageUpload, slugify } from '../services/storage';

const EMPTY_DOC = {
  id: '',
  name: '',
  slug: '',
  photo: '',
  qualifications: '',
  specialization: '',
  experience: '',
  education: [],
  registration: '',
  memberships: [],
  awards: [],
  bio: '',
  assignedBranches: [],
  practoReferenceUrl: '',
  isPublished: true,
  displayOrder: 1,
};

export default function DoctorManager() {
  const { doctors, locations, saveDoctors, syncLocationsWithDoctor } = useWebsite();
  const [editing, setEditing] = useState(null);
  const [eduText, setEduText] = useState('');
  const [memText, setMemText] = useState('');
  const [awardText, setAwardText] = useState('');
  const [msg, setMsg] = useState('');

  const startNew = () => {
    setEditing({ ...EMPTY_DOC, id: `doc-${Date.now()}`, displayOrder: doctors.length + 1 });
    setEduText('');
    setMemText('');
    setAwardText('');
  };

  const startEdit = (doc) => {
    setEditing(structuredClone(doc));
    setEduText((doc.education || []).join('\n'));
    setMemText((doc.memberships || []).join('\n'));
    setAwardText((doc.awards || []).join('\n'));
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

  const toggleBranch = (branchId) => {
    const current = editing.assignedBranches || [];
    const next = current.includes(branchId)
      ? current.filter((id) => id !== branchId)
      : [...current, branchId];
    setEditing({ ...editing, assignedBranches: next });
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!editing.name.trim()) {
      setMsg('Doctor name is required.');
      return;
    }
    const cleanDoc = {
      ...editing,
      slug: editing.slug.trim() || slugify(editing.name),
      education: eduText.split('\n').map((s) => s.trim()).filter(Boolean),
      memberships: memText.split('\n').map((s) => s.trim()).filter(Boolean),
      awards: awardText.split('\n').map((s) => s.trim()).filter(Boolean),
    };

    const exists = doctors.some((d) => d.id === cleanDoc.id);
    const nextList = exists
      ? doctors.map((d) => (d.id === cleanDoc.id ? cleanDoc : d))
      : [...doctors, cleanDoc];

    const res = saveDoctors(nextList);
    if (res.ok) {
      syncLocationsWithDoctor(cleanDoc);
      setMsg(`Saved profile for ${cleanDoc.name}.`);
      setEditing(null);
    } else {
      setMsg(res.error);
    }
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this doctor profile?')) return;
    saveDoctors(doctors.filter((d) => d.id !== id));
    setMsg('Doctor deleted.');
  };

  const togglePublish = (doc) => {
    saveDoctors(
      doctors.map((d) => (d.id === doc.id ? { ...d, isPublished: !d.isPublished } : d))
    );
  };

  return (
    <>
      <SeoHead title="Doctor Management" />
      <div className="admin-page-head">
        <div>
          <h1>Doctor Management</h1>
          <p style={{ color: '#6B6558', fontSize: '0.9rem' }}>
            Manage doctor credentials, biographies, photographs, and branch assignments.
          </p>
        </div>
        <button type="button" onClick={startNew} className="btn btn-gold btn-sm">
          <Plus size={15} /> Add Doctor
        </button>
      </div>

      {msg && <div className="admin-toast">{msg}</div>}

      {editing ? (
        <form onSubmit={handleSave} className="admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '1.5rem' }}>{doctors.some((d) => d.id === editing.id) ? 'Edit Doctor' : 'Add New Doctor'}</h2>
            <button type="button" onClick={() => setEditing(null)} className="btn btn-outline-dark btn-sm">
              Cancel
            </button>
          </div>

          <div className="grid-2" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input className="form-control" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">URL Slug</label>
              <input className="form-control" value={editing.slug} placeholder="auto-generated-from-name" onChange={(e) => setEditing({ ...editing, slug: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Qualifications</label>
              <input className="form-control" value={editing.qualifications} onChange={(e) => setEditing({ ...editing, qualifications: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Specialization</label>
              <input className="form-control" value={editing.specialization} onChange={(e) => setEditing({ ...editing, specialization: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Experience</label>
              <input className="form-control" value={editing.experience} onChange={(e) => setEditing({ ...editing, experience: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Medical Registration</label>
              <input className="form-control" value={editing.registration} onChange={(e) => setEditing({ ...editing, registration: e.target.value })} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Profile Biography</label>
            <textarea rows={3} className="form-control" value={editing.bio} onChange={(e) => setEditing({ ...editing, bio: e.target.value })} />
          </div>

          <div className="grid-3" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Education (one per line)</label>
              <textarea rows={4} className="form-control" value={eduText} onChange={(e) => setEduText(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Memberships (one per line)</label>
              <textarea rows={4} className="form-control" value={memText} onChange={(e) => setMemText(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Awards &amp; Training (one per line)</label>
              <textarea rows={4} className="form-control" value={awardText} onChange={(e) => setAwardText(e.target.value)} />
            </div>
          </div>

          <div>
            <label className="form-label" style={{ display: 'block', marginBottom: '0.5rem' }}>
              Assign to Clinic Branches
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

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            <img
              src={editing.photo || ASSET_PATHS.doctorImage}
              alt="Doctor preview"
              style={{ width: '76px', height: '76px', borderRadius: '10px', objectFit: 'cover' }}
            />
            <label className="btn btn-outline-dark btn-sm">
              <Upload size={14} /> Upload Doctor Photo
              <input type="file" accept="image/*" hidden onChange={handlePhoto} />
            </label>

            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
              <input
                type="checkbox"
                checked={editing.isPublished}
                onChange={(e) => setEditing({ ...editing, isPublished: e.target.checked })}
              />
              <span>Published on Website</span>
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <button type="submit" className="btn btn-gold">
              <Save size={15} /> Save Doctor Profile
            </button>
          </div>
        </form>
      ) : (
        <div className="admin-card">
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Doctor</th>
                  <th>Specialization</th>
                  <th>Assigned Branches</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {doctors.map((doc) => (
                  <tr key={doc.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <img src={doc.photo || ASSET_PATHS.doctorImage} alt={doc.name} style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'cover' }} />
                        <div>
                          <strong>{doc.name}</strong>
                          <div style={{ fontSize: '0.8rem', color: '#6B6558' }}>{doc.qualifications}</div>
                        </div>
                      </div>
                    </td>
                    <td>{doc.specialization}</td>
                    <td>{(doc.assignedBranches || []).length} Branch(es)</td>
                    <td>
                      <button
                        type="button"
                        onClick={() => togglePublish(doc)}
                        className={doc.isPublished ? 'badge badge-gold' : 'badge badge-neutral'}
                      >
                        {doc.isPublished ? 'Published' : 'Unpublished'}
                      </button>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.45rem' }}>
                        <button type="button" onClick={() => startEdit(doc)} className="btn btn-outline-dark btn-sm">
                          <Edit3 size={14} /> Edit
                        </button>
                        <button type="button" onClick={() => handleDelete(doc.id)} className="btn btn-outline-dark btn-sm" style={{ color: '#B4382A' }}>
                          <Trash2 size={14} />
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
