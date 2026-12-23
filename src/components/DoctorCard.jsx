import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Calendar, MapPin, ShieldCheck } from 'lucide-react';
import { ASSET_PATHS } from '../services/defaultData';
import { useWebsite } from '../context/WebsiteContext';
import { sanitizeImageSrc } from '../services/security';

export default function DoctorCard({ doctor, onBook }) {
  const { locations } = useWebsite();
  const branchNames = locations
    .filter((l) => (doctor.assignedBranches || []).includes(l.id) || (l.assignedDoctors || []).includes(doctor.id))
    .map((l) => l.name);
  const safePhoto = sanitizeImageSrc(doctor.photo || ASSET_PATHS.doctorImage);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
      className="luxury-card"
      style={{
        overflow: 'hidden',
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 320px) minmax(0, 1fr)',
      }}
    >
      <div style={{ position: 'relative', background: '#F4ECDA', minHeight: '280px' }}>
        <img
          src={safePhoto}
          alt={`${doctor.name} — ${doctor.specialization}`}
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center top',
          }}
        />
      </div>

      <div style={{ padding: 'clamp(1.5rem, 3vw, 2.25rem)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <span className="badge badge-gold">{doctor.specialization}</span>
            {doctor.registration && (
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <ShieldCheck size={14} color="#7A5408" aria-hidden="true" /> {doctor.registration}
              </span>
            )}
          </div>

          <h3 style={{ fontSize: 'clamp(1.75rem, 2.5vw, 2.25rem)', marginBottom: '0.35rem' }}>
            {doctor.name}
          </h3>
          <p style={{ color: '#7A5408', fontWeight: 600, fontSize: '0.96rem', marginBottom: '0.85rem' }}>
            {doctor.qualifications} {doctor.experience ? `· ${doctor.experience}` : ''}
          </p>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1rem' }}>
            {doctor.bio}
          </p>

          {doctor.awards?.length > 0 && (
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '0.8rem' }}>
              <Award size={15} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0, marginTop: '3px' }} />
              <span>{doctor.awards[0]}</span>
            </div>
          )}

          {branchNames.length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              <MapPin size={14} color="#7A5408" aria-hidden="true" />
              <span>Assigned Branches:</span>
              <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{branchNames.join(' · ')}</span>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
          <Link to={`/doctors/${doctor.slug}`} className="btn btn-dark btn-sm">
            View Profile <ArrowRight size={15} aria-hidden="true" />
          </Link>
          {onBook && (
            <button type="button" onClick={() => onBook(doctor)} className="btn btn-gold btn-sm">
              <Calendar size={15} aria-hidden="true" /> Book Consultation
            </button>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 780px) {
          .luxury-card {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </motion.article>
  );
}
