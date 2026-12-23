import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUp, ExternalLink, Save, Upload } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { useWebsite } from '../context/WebsiteContext';
import { processImageUpload } from '../services/storage';

const SECTION_LABELS = {
  hero: 'Hero Banner',
  highlights: 'Clinic Highlights',
  about: 'About Mahavir Clinic',
  doctor: 'Meet Our Doctor',
  orthopaedics: 'Orthopaedic Services',
  wellness: 'IV & Wellness Section',
  journey: '4-Step Patient Journey',
  programs: 'Wellness Programs',
  whyChoose: 'Why Choose Mahavir Clinic',
  locations: 'Our Clinic Locations (4 Branches)',
  gallery: 'Gallery Preview',
  testimonials: 'Patient Testimonials',
  faq: 'FAQ Accordion',
  appointment: 'Appointment Enquiry Form',
  contact: 'Contact Directory',
};

export default function HomepageManager() {
  const { homepage, updateHomepage } = useWebsite();
  const [draft, setDraft] = useState(() => structuredClone(homepage));
  const [statusMsg, setStatusMsg] = useState('');

  const saveAll = (e) => {
    e?.preventDefault();
    const res = updateHomepage(draft);
    setStatusMsg(res.ok ? 'Homepage changes saved and applied live.' : res.error);
  };

  const moveSection = (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= draft.sectionOrder.length) return;
    const nextOrder = [...draft.sectionOrder];
    [nextOrder[index], nextOrder[target]] = [nextOrder[target], nextOrder[index]];
    setDraft({ ...draft, sectionOrder: nextOrder });
  };

  const toggleSection = (key) => {
    setDraft({
      ...draft,
      visibility: {
        ...draft.visibility,
        [key]: !draft.visibility[key],
      },
    });
  };

  const handleHeroImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { dataUrl, warning } = await processImageUpload(file);
      setDraft({ ...draft, hero: { ...draft.hero, image: dataUrl } });
      setStatusMsg(warning || 'Hero image loaded. Click Save Changes to persist.');
    } catch (err) {
      setStatusMsg(err.message);
    }
  };

  return (
    <>
      <SeoHead title="Homepage Management" />
      <div className="admin-page-head">
        <div>
          <h1>Homepage Management</h1>
          <p style={{ color: '#6B6558', fontSize: '0.9rem' }}>
            Edit every homepage section, toggle visibility, and reorder sections dynamically.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
          <Link to="/" target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark btn-sm">
            <ExternalLink size={14} /> Preview Homepage
          </Link>
          <button type="button" onClick={saveAll} className="btn btn-gold btn-sm">
            <Save size={14} /> Save All Changes
          </button>
        </div>
      </div>

      {statusMsg && <div className="admin-toast">{statusMsg}</div>}

      <form onSubmit={saveAll} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Section Order & Visibility */}
        <div className="admin-card">
          <h2 style={{ fontSize: '1.45rem', marginBottom: '0.85rem' }}>Section Order &amp; Visibility</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {draft.sectionOrder.map((key, idx) => (key === 'gallery' ? null : (
              <div
                key={key}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  padding: '0.65rem 0.9rem',
                  borderRadius: '8px',
                  border: '1px solid rgba(17,17,17,0.08)',
                  background: draft.visibility[key] ? '#FAF8F2' : '#F1F1EF',
                }}
              >
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontWeight: 500 }}>
                  <input
                    type="checkbox"
                    checked={draft.visibility[key] !== false}
                    onChange={() => toggleSection(key)}
                  />
                  <span>{idx + 1}. {SECTION_LABELS[key] || key}</span>
                </label>

                <div style={{ display: 'flex', gap: '0.35rem' }}>
                  <button type="button" onClick={() => moveSection(idx, -1)} className="btn btn-outline-dark btn-sm" aria-label={`Move ${key} up`}>
                    <ArrowUp size={13} />
                  </button>
                  <button type="button" onClick={() => moveSection(idx, 1)} className="btn btn-outline-dark btn-sm" aria-label={`Move ${key} down`}>
                    <ArrowDown size={13} />
                  </button>
                </div>
              </div>
            )))}
          </div>
        </div>

        {/* Hero Section Editor */}
        <div className="admin-card">
          <h2 style={{ fontSize: '1.45rem', marginBottom: '1rem' }}>Section A: Hero Banner</h2>
          <div className="grid-2" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Eyebrow Tag</label>
              <input
                className="form-control"
                value={draft.hero.eyebrow}
                onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, eyebrow: e.target.value } })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Main Heading</label>
              <input
                className="form-control"
                value={draft.hero.heading}
                onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, heading: e.target.value } })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Subheading</label>
              <input
                className="form-control"
                value={draft.hero.subheading}
                onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, subheading: e.target.value } })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Doctor Name Badge</label>
              <input
                className="form-control"
                value={draft.hero.doctorName}
                onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, doctorName: e.target.value } })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Doctor Qualifications</label>
              <input
                className="form-control"
                value={draft.hero.doctorQualification}
                onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, doctorQualification: e.target.value } })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Doctor Role</label>
              <input
                className="form-control"
                value={draft.hero.doctorRole}
                onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, doctorRole: e.target.value } })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Primary Button Text</label>
              <input
                className="form-control"
                value={draft.hero.primaryButtonText}
                onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, primaryButtonText: e.target.value } })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Secondary Button Text</label>
              <input
                className="form-control"
                value={draft.hero.secondaryButtonText}
                onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, secondaryButtonText: e.target.value } })}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginTop: '1rem' }}>
            <label className="form-label">Hero Description</label>
            <textarea
              rows={2}
              className="form-control"
              value={draft.hero.description}
              onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, description: e.target.value } })}
            />
          </div>

          <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <img src={draft.hero.image} alt="Hero background preview" style={{ width: '104px', height: '58px', borderRadius: '8px', objectFit: 'cover' }} />
            <label className="btn btn-outline-dark btn-sm">
              <Upload size={14} /> Upload Hero Background Image
              <input type="file" accept="image/*" hidden onChange={handleHeroImageUpload} />
            </label>
          </div>
        </div>

        {/* Highlights */}
        <div className="admin-card">
          <h2 style={{ fontSize: '1.45rem', marginBottom: '1rem' }}>Section B: Clinic Highlights</h2>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label className="form-label">Highlights Heading</label>
            <input
              className="form-control"
              value={draft.highlights.heading}
              onChange={(e) => setDraft({ ...draft, highlights: { ...draft.highlights, heading: e.target.value } })}
            />
          </div>
          <div className="grid-2" style={{ gap: '1rem' }}>
            {draft.highlights.items.map((item, idx) => (
              <div key={item.id || idx} style={{ padding: '0.9rem', borderRadius: '8px', border: '1px solid rgba(17,17,17,0.1)' }}>
                <div className="form-group" style={{ marginBottom: '0.6rem' }}>
                  <label className="form-label">Title #{idx + 1}</label>
                  <input
                    className="form-control"
                    value={item.title}
                    onChange={(e) => {
                      const items = [...draft.highlights.items];
                      items[idx] = { ...items[idx], title: e.target.value };
                      setDraft({ ...draft, highlights: { ...draft.highlights, items } });
                    }}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <input
                    className="form-control"
                    value={item.description}
                    onChange={(e) => {
                      const items = [...draft.highlights.items];
                      items[idx] = { ...items[idx], description: e.target.value };
                      setDraft({ ...draft, highlights: { ...draft.highlights, items } });
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Wellness, Locations & Doctor Intros */}
        <div className="admin-card">
          <h2 style={{ fontSize: '1.45rem', marginBottom: '1rem' }}>Section Introductions (Doctor, Orthopaedics, Wellness, Locations)</h2>
          <div className="grid-2" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Doctor Section Heading</label>
              <input
                className="form-control"
                value={draft.doctorSection.heading}
                onChange={(e) => setDraft({ ...draft, doctorSection: { ...draft.doctorSection, heading: e.target.value } })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Orthopaedics Section Heading</label>
              <input
                className="form-control"
                value={draft.orthoSection.heading}
                onChange={(e) => setDraft({ ...draft, orthoSection: { ...draft.orthoSection, heading: e.target.value } })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Wellness Section Heading</label>
              <input
                className="form-control"
                value={draft.wellnessSection.heading}
                onChange={(e) => setDraft({ ...draft, wellnessSection: { ...draft.wellnessSection, heading: e.target.value } })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Locations Section Heading</label>
              <input
                className="form-control"
                value={draft.locationsSection.heading}
                onChange={(e) => setDraft({ ...draft, locationsSection: { ...draft.locationsSection, heading: e.target.value } })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Locations Section Subtitle</label>
              <input
                className="form-control"
                value={draft.locationsSection.subtitle}
                onChange={(e) => setDraft({ ...draft, locationsSection: { ...draft.locationsSection, subtitle: e.target.value } })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Wellness Section Description</label>
              <input
                className="form-control"
                value={draft.wellnessSection.description}
                onChange={(e) => setDraft({ ...draft, wellnessSection: { ...draft.wellnessSection, description: e.target.value } })}
              />
            </div>
          </div>
        </div>

        {/* 4-Step Patient Journey */}
        <div className="admin-card">
          <h2 style={{ fontSize: '1.45rem', marginBottom: '1rem' }}>Section G: 4-Step Patient Journey</h2>
          <div className="grid-2" style={{ gap: '1rem' }}>
            {draft.journeySection.steps.map((st, idx) => (
              <div key={idx} style={{ padding: '0.9rem', borderRadius: '8px', border: '1px solid rgba(17,17,17,0.1)' }}>
                <div className="form-group" style={{ marginBottom: '0.5rem' }}>
                  <label className="form-label">Step {st.step} Title</label>
                  <input
                    className="form-control"
                    value={st.title}
                    onChange={(e) => {
                      const steps = [...draft.journeySection.steps];
                      steps[idx] = { ...steps[idx], title: e.target.value };
                      setDraft({ ...draft, journeySection: { ...draft.journeySection, steps } });
                    }}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Step {st.step} Description</label>
                  <input
                    className="form-control"
                    value={st.description}
                    onChange={(e) => {
                      const steps = [...draft.journeySection.steps];
                      steps[idx] = { ...steps[idx], description: e.target.value };
                      setDraft({ ...draft, journeySection: { ...draft.journeySection, steps } });
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Mahavir Clinic */}
        <div className="admin-card">
          <h2 style={{ fontSize: '1.45rem', marginBottom: '1rem' }}>Section I: Why Choose Mahavir Clinic</h2>
          <div className="grid-2" style={{ gap: '1rem' }}>
            {draft.whyChooseSection.items.map((item, idx) => (
              <div key={idx} style={{ padding: '0.9rem', borderRadius: '8px', border: '1px solid rgba(17,17,17,0.1)' }}>
                <div className="form-group" style={{ marginBottom: '0.5rem' }}>
                  <label className="form-label">Pillar #{idx + 1}</label>
                  <input
                    className="form-control"
                    value={item.title}
                    onChange={(e) => {
                      const items = [...draft.whyChooseSection.items];
                      items[idx] = { ...items[idx], title: e.target.value };
                      setDraft({ ...draft, whyChooseSection: { ...draft.whyChooseSection, items } });
                    }}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <input
                    className="form-control"
                    value={item.description}
                    onChange={(e) => {
                      const items = [...draft.whyChooseSection.items];
                      items[idx] = { ...items[idx], description: e.target.value };
                      setDraft({ ...draft, whyChooseSection: { ...draft.whyChooseSection, items } });
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="submit" className="btn btn-gold">
            <Save size={16} /> Save Homepage Configuration
          </button>
        </div>
      </form>
    </>
  );
}
