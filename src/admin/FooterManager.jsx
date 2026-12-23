import React, { useState } from 'react';
import { Plus, Save, Trash2 } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { useWebsite } from '../context/WebsiteContext';

export default function FooterManager() {
  const { footer, updateFooter } = useWebsite();
  const [draft, setDraft] = useState(() => structuredClone(footer));
  const [msg, setMsg] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    const res = updateFooter(draft);
    setMsg(res.ok ? 'Footer & legal texts saved.' : res.error);
  };

  const addQuickLink = () => {
    setDraft({
      ...draft,
      quickLinks: [...(draft.quickLinks || []), { label: 'New Link', path: '/' }],
    });
  };

  return (
    <>
      <SeoHead title="Footer Management" />
      <div className="admin-page-head">
        <div>
          <h1>Footer Management</h1>
          <p style={{ color: '#6B6558', fontSize: '0.9rem' }}>
            Customize footer brand text, quick links, copyright line, and Privacy Policy / Terms pages.
          </p>
        </div>
      </div>

      {msg && <div className="admin-toast">{msg}</div>}

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Footer About Description</label>
            <textarea rows={2} className="form-control" value={draft.aboutDescription} onChange={(e) => setDraft({ ...draft, aboutDescription: e.target.value })} />
          </div>

          <div className="form-group">
            <label className="form-label">Copyright Line</label>
            <input className="form-control" value={draft.copyrightText} onChange={(e) => setDraft({ ...draft, copyrightText: e.target.value })} />
          </div>

          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <input
              type="checkbox"
              checked={draft.showBranchesInFooter !== false}
              onChange={(e) => setDraft({ ...draft, showBranchesInFooter: e.target.checked })}
            />
            <span>Display 4 Clinic Branches in Footer</span>
          </label>
        </div>

        <div className="admin-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.45rem' }}>Footer Quick Links</h2>
            <button type="button" onClick={addQuickLink} className="btn btn-outline-dark btn-sm">
              <Plus size={14} /> Add Link
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {(draft.quickLinks || []).map((ql, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <input
                  className="form-control"
                  style={{ flex: 1, minWidth: '160px' }}
                  value={ql.label}
                  onChange={(e) => {
                    const next = [...draft.quickLinks];
                    next[idx] = { ...next[idx], label: e.target.value };
                    setDraft({ ...draft, quickLinks: next });
                  }}
                />
                <input
                  className="form-control"
                  style={{ flex: 1, minWidth: '160px' }}
                  value={ql.path}
                  onChange={(e) => {
                    const next = [...draft.quickLinks];
                    next[idx] = { ...next[idx], path: e.target.value };
                    setDraft({ ...draft, quickLinks: next });
                  }}
                />
                <button
                  type="button"
                  className="btn btn-outline-dark btn-sm"
                  style={{ color: '#B4382A' }}
                  onClick={() =>
                    setDraft({
                      ...draft,
                      quickLinks: draft.quickLinks.filter((_, i) => i !== idx),
                    })
                  }
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.45rem' }}>Legal Page Texts</h2>
          <div className="form-group">
            <label className="form-label">Privacy Policy Text (/privacy-policy)</label>
            <textarea rows={3} className="form-control" value={draft.privacyPolicy} onChange={(e) => setDraft({ ...draft, privacyPolicy: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Terms &amp; Conditions Text (/terms)</label>
            <textarea rows={3} className="form-control" value={draft.termsAndConditions} onChange={(e) => setDraft({ ...draft, termsAndConditions: e.target.value })} />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" className="btn btn-gold"><Save size={15} /> Save Footer Settings</button>
        </div>
      </form>
    </>
  );
}
