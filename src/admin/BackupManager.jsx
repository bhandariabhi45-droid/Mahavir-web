import React, { useState } from 'react';
import { AlertTriangle, Download, RotateCcw, Upload } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { useWebsite } from '../context/WebsiteContext';
import { exportWebsiteBackup, validateBackupPayload } from '../services/storage';

export default function BackupManager() {
  const { storageStats, importFromBackup, resetToDemo } = useWebsite();
  const [msg, setMsg] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const handleExport = () => {
    const payload = exportWebsiteBackup();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mahavir-clinic-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMsg('Backup JSON exported successfully (admin session excluded for safety).');
  };

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const check = validateBackupPayload(parsed);
      if (!check.valid) {
        setMsg(check.error);
        return;
      }
      if (!window.confirm(`Import ${check.keysCount} website content collections from "${file.name}"? This overwrites current LocalStorage content while keeping your admin session active.`)) {
        return;
      }
      const res = importFromBackup(parsed);
      setMsg(res.valid ? 'Backup imported and applied across the website.' : res.error);
    } catch {
      setMsg('Invalid JSON file. Could not parse backup.');
    }
    e.target.value = '';
  };

  const handleReset = () => {
    resetToDemo();
    setConfirmReset(false);
    setMsg('All website data has been reset to factory demo defaults. Your admin session remains signed in.');
  };

  return (
    <>
      <SeoHead title="Backup & Restore" />
      <div className="admin-page-head">
        <div>
          <h1>Backup &amp; Restore</h1>
          <p style={{ color: '#6B6558', fontSize: '0.9rem' }}>
            Export complete LocalStorage data to JSON, import backups, or reset demo content safely.
          </p>
        </div>
      </div>

      {msg && <div className="admin-toast">{msg}</div>}

      <div className="grid-3" style={{ gap: '1.25rem', marginBottom: '1.75rem' }}>
        <div className="admin-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.4rem', marginBottom: '0.45rem' }}>Export Website JSON</h2>
            <p style={{ fontSize: '0.88rem', color: '#6B6558' }}>
              Download all content collections (branches, doctors, services, wellness, enquiries, theme).
            </p>
          </div>
          <button type="button" onClick={handleExport} className="btn btn-gold btn-sm">
            <Download size={15} /> Export JSON Backup
          </button>
        </div>

        <div className="admin-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.4rem', marginBottom: '0.45rem' }}>Import Backup JSON</h2>
            <p style={{ fontSize: '0.88rem', color: '#6B6558' }}>
              Restore content from a previously exported Mahavir Clinic JSON backup file with schema validation.
            </p>
          </div>
          <label className="btn btn-dark btn-sm" style={{ alignSelf: 'flex-start' }}>
            <Upload size={15} /> Import JSON File
            <input type="file" accept="application/json,.json" hidden onChange={handleImport} />
          </label>
        </div>

        <div className="admin-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem', borderColor: 'rgba(180, 56, 42, 0.3)' }}>
          <div>
            <h2 style={{ fontSize: '1.4rem', marginBottom: '0.45rem', color: '#B4382A' }}>Reset Demo Data</h2>
            <p style={{ fontSize: '0.88rem', color: '#6B6558' }}>
              Restore initial demo state across all content keys. Keeps admin authentication session active.
            </p>
          </div>
          {!confirmReset ? (
            <button type="button" onClick={() => setConfirmReset(true)} className="btn btn-outline-dark btn-sm" style={{ color: '#B4382A', alignSelf: 'flex-start' }}>
              <RotateCcw size={15} /> Reset to Defaults
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <button type="button" onClick={handleReset} className="btn btn-sm" style={{ background: '#B4382A', color: '#FFFFFF' }}>
                <AlertTriangle size={14} /> Confirm Reset
              </button>
              <button type="button" onClick={() => setConfirmReset(false)} className="btn btn-outline-dark btn-sm">
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="admin-card">
        <h2 style={{ fontSize: '1.4rem', marginBottom: '0.75rem' }}>
          LocalStorage Usage Breakdown ({storageStats.mahavirKB} KB / {storageStats.quotaKB} KB)
        </h2>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Storage Key</th>
                <th>Size (Bytes)</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(storageStats.breakdown || {})
                .filter(([k]) => !/gallery/i.test(k) && !/_v\d+$/.test(k))
                .map(([k, bytes]) => (
                  <tr key={k}>
                    <td><code>{k}</code></td>
                    <td>{bytes.toLocaleString()} B</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
