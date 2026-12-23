import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Save } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { useWebsite } from '../context/WebsiteContext';

export default function NavigationManager() {
  const { navigation, updateNavigation } = useWebsite();
  const [draft, setDraft] = useState(() => structuredClone(navigation));
  const [msg, setMsg] = useState('');

  const move = (idx, dir) => {
    const sorted = [...draft.items].sort((a, b) => a.order - b.order);
    const target = idx + dir;
    if (target < 0 || target >= sorted.length) return;
    [sorted[idx], sorted[target]] = [sorted[target], sorted[idx]];
    const reindexed = sorted.map((it, i) => ({ ...it, order: i + 1 }));
    setDraft({ ...draft, items: reindexed });
  };

  const handleSave = (e) => {
    e.preventDefault();
    const res = updateNavigation(draft);
    setMsg(res.ok ? 'Navigation menu updated successfully.' : res.error);
  };

  const sortedItems = [...draft.items].sort((a, b) => a.order - b.order);

  return (
    <>
      <SeoHead title="Navigation Management" />
      <div className="admin-page-head">
        <div>
          <h1>Navigation Management</h1>
          <p style={{ color: '#6B6558', fontSize: '0.9rem' }}>
            Control navbar link labels, visibility toggles, display order, and CTA buttons.
          </p>
        </div>
      </div>

      {msg && <div className="admin-toast">{msg}</div>}

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="admin-card">
          <h2 style={{ fontSize: '1.45rem', marginBottom: '1rem' }}>Menu Links</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {sortedItems.map((item, idx) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  flexWrap: 'wrap',
                  padding: '0.75rem 1rem',
                  borderRadius: '8px',
                  border: '1px solid rgba(17,17,17,0.1)',
                }}
              >
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', minWidth: '90px' }}>
                  <input
                    type="checkbox"
                    checked={item.isVisible}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        items: draft.items.map((x) =>
                          x.id === item.id ? { ...x, isVisible: e.target.checked } : x
                        ),
                      })
                    }
                  />
                  <span>Visible</span>
                </label>

                <input
                  className="form-control"
                  style={{ maxWidth: '240px' }}
                  value={item.label}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      items: draft.items.map((x) =>
                        x.id === item.id ? { ...x, label: e.target.value } : x
                      ),
                    })
                  }
                />

                <span style={{ fontSize: '0.84rem', color: '#6B6558', flex: 1 }}>
                  Route: <code>{item.path}</code>
                </span>

                <div style={{ display: 'flex', gap: '0.35rem' }}>
                  <button type="button" className="btn btn-outline-dark btn-sm" onClick={() => move(idx, -1)}>
                    <ArrowUp size={13} />
                  </button>
                  <button type="button" className="btn btn-outline-dark btn-sm" onClick={() => move(idx, 1)}>
                    <ArrowDown size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-card">
          <h2 style={{ fontSize: '1.45rem', marginBottom: '1rem' }}>Action Buttons</h2>
          <div className="grid-2" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Book Appointment Label</label>
              <input
                className="form-control"
                value={draft.bookButtonLabel}
                onChange={(e) => setDraft({ ...draft, bookButtonLabel: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Call Now Label</label>
              <input
                className="form-control"
                value={draft.callButtonLabel}
                onChange={(e) => setDraft({ ...draft, callButtonLabel: e.target.value })}
              />
            </div>
          </div>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem' }}>
            <input
              type="checkbox"
              checked={draft.showCallButton !== false}
              onChange={(e) => setDraft({ ...draft, showCallButton: e.target.checked })}
            />
            <span>Show Call Now Button in Navbar</span>
          </label>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" className="btn btn-gold">
            <Save size={15} /> Save Navigation Settings
          </button>
        </div>
      </form>
    </>
  );
}
