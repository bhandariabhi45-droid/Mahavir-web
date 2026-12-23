import React, { useState } from 'react';
import { RotateCcw, Save } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { DEFAULT_THEME_SETTINGS } from '../services/defaultData';
import { useWebsite } from '../context/WebsiteContext';

const FONT_DISPLAY_OPTIONS = [
  { label: 'Cormorant Garamond (Luxury Editorial Serif)', value: "'Cormorant Garamond', Georgia, serif" },
  { label: 'Georgia Classic Serif', value: 'Georgia, "Times New Roman", serif' },
  { label: 'Plus Jakarta Sans (Modern Clean)', value: "'Plus Jakarta Sans', sans-serif" },
];

const FONT_BODY_OPTIONS = [
  { label: 'Plus Jakarta Sans', value: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif" },
  { label: 'System UI Sans', value: 'system-ui, -apple-system, "Segoe UI", sans-serif' },
];

export default function ThemeManager() {
  const { settings, updateSettings } = useWebsite();
  const [theme, setTheme] = useState(() => ({ ...DEFAULT_THEME_SETTINGS, ...(settings?.theme || {}) }));
  const [msg, setMsg] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    const res = updateSettings({ ...settings, theme });
    setMsg(res.ok ? 'Theme variables updated live across the website.' : res.error);
  };

  const handleReset = () => {
    const fresh = structuredClone(DEFAULT_THEME_SETTINGS);
    setTheme(fresh);
    updateSettings({ ...settings, theme: fresh });
    setMsg('Theme reset to default Mahavir Clinic Black, Gold & Ivory palette.');
  };

  return (
    <>
      <SeoHead title="Theme Settings" />
      <div className="admin-page-head">
        <div>
          <h1>Theme Settings</h1>
          <p style={{ color: '#6B6558', fontSize: '0.9rem' }}>
            Customize global brand colors, typography, button geometry, theme mode, and custom bone cursor.
          </p>
        </div>
        <button type="button" onClick={handleReset} className="btn btn-outline-dark btn-sm">
          <RotateCcw size={14} /> Reset Theme
        </button>
      </div>

      {msg && <div className="admin-toast">{msg}</div>}

      <form onSubmit={handleSave} className="admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <h2 style={{ fontSize: '1.45rem' }}>Brand Color Palette</h2>
        <div className="grid-3" style={{ gap: '1rem' }}>
          {[
            { key: 'primaryGold', label: 'Primary Gold' },
            { key: 'secondaryGold', label: 'Secondary Gold' },
            { key: 'lightGold', label: 'Light Gold' },
            { key: 'backgroundPage', label: 'Background (Cream Mode)' },
            { key: 'surfaceColor', label: 'Card Surface Color' },
            { key: 'textColor', label: 'Primary Text Color' },
          ].map(({ key, label }) => (
            <div key={key} className="form-group">
              <label className="form-label">{label}</label>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <input
                  type="color"
                  value={theme[key]}
                  onChange={(e) => setTheme({ ...theme, [key]: e.target.value })}
                  style={{ width: '46px', height: '38px', padding: '2px', borderRadius: '6px', border: '1px solid rgba(17,17,17,0.16)' }}
                />
                <input
                  className="form-control"
                  value={theme[key]}
                  onChange={(e) => setTheme({ ...theme, [key]: e.target.value })}
                />
              </div>
            </div>
          ))}
        </div>

        <h2 style={{ fontSize: '1.45rem', marginTop: '0.5rem' }}>Typography, Buttons &amp; Experience</h2>
        <div className="grid-2" style={{ gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label">Heading Typography</label>
            <select className="form-control" value={theme.fontDisplay} onChange={(e) => setTheme({ ...theme, fontDisplay: e.target.value })}>
              {FONT_DISPLAY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Body Typography</label>
            <select className="form-control" value={theme.fontBody} onChange={(e) => setTheme({ ...theme, fontBody: e.target.value })}>
              {FONT_BODY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Button Border Radius</label>
            <select className="form-control" value={theme.buttonRadius} onChange={(e) => setTheme({ ...theme, buttonRadius: e.target.value })}>
              <option value="2px">Sharp Editorial (2px)</option>
              <option value="8px">Refined Luxury (8px)</option>
              <option value="12px">Soft Rounded (12px)</option>
              <option value="999px">Pill Buttons (999px)</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Public Theme Surface Mode</label>
            <select className="form-control" value={theme.themeMode} onChange={(e) => setTheme({ ...theme, themeMode: e.target.value })}>
              <option value="ivory">Classic Cream &amp; Gold Luxury (Default)</option>
              <option value="dark">Warm Espresso &amp; Gold</option>
            </select>
          </div>
        </div>

        <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', fontWeight: 500 }}>
          <input
            type="checkbox"
            checked={Boolean(theme.enableBoneCursor)}
            onChange={(e) => setTheme({ ...theme, enableBoneCursor: e.target.checked })}
          />
          <span>Enable Custom Golden Bone Mouse Pointer on Desktop</span>
        </label>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" className="btn btn-gold"><Save size={15} /> Apply &amp; Save Theme</button>
        </div>
      </form>
    </>
  );
}
