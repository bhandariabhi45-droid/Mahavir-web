import React, { useState } from 'react';
import { Save, Upload } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { useWebsite } from '../context/WebsiteContext';
import { processImageUpload } from '../services/storage';

export default function AboutManager() {
  const { about, updateAbout } = useWebsite();
  const [draft, setDraft] = useState(() => structuredClone(about));
  const [msg, setMsg] = useState('');

  const handleImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { dataUrl, warning } = await processImageUpload(file);
      setDraft({ ...draft, image: dataUrl });
      setMsg(warning || 'Image loaded. Click Save About Content to apply.');
    } catch (err) {
      setMsg(err.message);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    const res = updateAbout(draft);
    setMsg(res.ok ? 'About Clinic content saved.' : res.error);
  };

  return (
    <>
      <SeoHead title="About Clinic Management" />
      <div className="admin-page-head">
        <div>
          <h1>About Clinic Management</h1>
          <p style={{ color: '#6B6558', fontSize: '0.9rem' }}>
            Update clinic story, mission, vision, healthcare philosophy, and patient-centred approach.
          </p>
        </div>
      </div>

      {msg && <div className="admin-toast">{msg}</div>}

      <form onSubmit={handleSave} className="admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
        <div className="grid-2" style={{ gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Eyebrow</label>
            <input className="form-control" value={draft.eyebrow} onChange={(e) => setDraft({ ...draft, eyebrow: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Main Heading</label>
            <input className="form-control" value={draft.heading} onChange={(e) => setDraft({ ...draft, heading: e.target.value })} />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Clinic Summary</label>
          <textarea rows={3} className="form-control" value={draft.summary} onChange={(e) => setDraft({ ...draft, summary: e.target.value })} />
        </div>

        <div className="grid-2" style={{ gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Mission</label>
            <textarea rows={3} className="form-control" value={draft.mission} onChange={(e) => setDraft({ ...draft, mission: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Vision</label>
            <textarea rows={3} className="form-control" value={draft.vision} onChange={(e) => setDraft({ ...draft, vision: e.target.value })} />
          </div>
        </div>

        <div className="grid-2" style={{ gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Healthcare Philosophy</label>
            <textarea rows={3} className="form-control" value={draft.philosophy} onChange={(e) => setDraft({ ...draft, philosophy: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Patient-Focused Approach</label>
            <textarea rows={3} className="form-control" value={draft.patientApproach} onChange={(e) => setDraft({ ...draft, patientApproach: e.target.value })} />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <img src={draft.image} alt="About clinic" style={{ width: '90px', height: '68px', objectFit: 'cover', borderRadius: '8px' }} />
          <label className="btn btn-outline-dark btn-sm">
            <Upload size={14} /> Upload About Image
            <input type="file" accept="image/*" hidden onChange={handleImage} />
          </label>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" className="btn btn-gold">
            <Save size={15} /> Save About Content
          </button>
        </div>
      </form>
    </>
  );
}
