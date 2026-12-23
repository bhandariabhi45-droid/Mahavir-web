import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Edit3, Plus, Save, Trash2 } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { useWebsite } from '../context/WebsiteContext';

export default function FAQManager() {
  const { faqs, saveFaqs } = useWebsite();
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState('');

  const sorted = [...faqs].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  const startNew = () => {
    setEditing({
      id: `faq-${Date.now()}`,
      question: '',
      answer: '',
      isPublished: true,
      displayOrder: sorted.length + 1,
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!editing.question.trim() || !editing.answer.trim()) {
      setMsg('Both question and answer are required.');
      return;
    }
    const exists = faqs.some((f) => f.id === editing.id);
    const next = exists ? faqs.map((f) => (f.id === editing.id ? editing : f)) : [...faqs, editing];
    saveFaqs(next);
    setMsg('FAQ saved.');
    setEditing(null);
  };

  const moveOrder = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= sorted.length) return;
    const copy = [...sorted];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    saveFaqs(copy.map((f, i) => ({ ...f, displayOrder: i + 1 })));
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this FAQ?')) return;
    saveFaqs(faqs.filter((f) => f.id !== id));
    setMsg('FAQ deleted.');
  };

  return (
    <>
      <SeoHead title="FAQ Management" />
      <div className="admin-page-head">
        <div>
          <h1>FAQ Management</h1>
          <p style={{ color: '#6B6558', fontSize: '0.9rem' }}>Add, edit, reorder, and publish clinic FAQs.</p>
        </div>
        <button type="button" onClick={startNew} className="btn btn-gold btn-sm">
          <Plus size={15} /> Add Question
        </button>
      </div>

      {msg && <div className="admin-toast">{msg}</div>}

      {editing ? (
        <form onSubmit={handleSave} className="admin-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '1.5rem' }}>{faqs.some((f) => f.id === editing.id) ? 'Edit FAQ' : 'Add FAQ'}</h2>
            <button type="button" onClick={() => setEditing(null)} className="btn btn-outline-dark btn-sm">Cancel</button>
          </div>
          <div className="form-group">
            <label className="form-label">Question *</label>
            <input className="form-control" value={editing.question} onChange={(e) => setEditing({ ...editing, question: e.target.value })} required />
          </div>
          <div className="form-group">
            <label className="form-label">Answer *</label>
            <textarea rows={4} className="form-control" value={editing.answer} onChange={(e) => setEditing({ ...editing, answer: e.target.value })} required />
          </div>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
            <input type="checkbox" checked={editing.isPublished} onChange={(e) => setEditing({ ...editing, isPublished: e.target.checked })} />
            <span>Published</span>
          </label>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn btn-gold"><Save size={15} /> Save FAQ</button>
          </div>
        </form>
      ) : (
        <div className="admin-card">
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Question</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((faq, idx) => (
                  <tr key={faq.id}>
                    <td>
                      <div style={{ display: 'flex', gap: '0.25rem' }}>
                        <button type="button" onClick={() => moveOrder(idx, -1)} className="btn btn-outline-dark btn-sm"><ArrowUp size={12} /></button>
                        <button type="button" onClick={() => moveOrder(idx, 1)} className="btn btn-outline-dark btn-sm"><ArrowDown size={12} /></button>
                      </div>
                    </td>
                    <td>
                      <strong>{faq.question}</strong>
                      <div style={{ fontSize: '0.8rem', color: '#6B6558', marginTop: '0.2rem' }}>{faq.answer}</div>
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() =>
                          saveFaqs(
                            faqs.map((f) => (f.id === faq.id ? { ...f, isPublished: !f.isPublished } : f))
                          )
                        }
                        className={faq.isPublished ? 'badge badge-gold' : 'badge badge-neutral'}
                      >
                        {faq.isPublished ? 'Published' : 'Unpublished'}
                      </button>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button type="button" onClick={() => setEditing(structuredClone(faq))} className="btn btn-outline-dark btn-sm"><Edit3 size={13} /> Edit</button>
                        <button type="button" onClick={() => handleDelete(faq.id)} className="btn btn-outline-dark btn-sm" style={{ color: '#B4382A' }}><Trash2 size={13} /></button>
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
