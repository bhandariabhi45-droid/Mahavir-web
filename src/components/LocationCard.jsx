import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  Clock,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Stethoscope,
  Users,
} from 'lucide-react';
import { ASSET_PATHS } from '../services/defaultData';
import { useWebsite } from '../context/WebsiteContext';

export default function LocationCard({ branch, index = 0, onBookBranch }) {
  const { getDoctorsForBranch, getServicesForBranch } = useWebsite();
  const assignedDocs = getDoctorsForBranch(branch.id);
  const availableSvcs = getServicesForBranch(branch.id);
  const previewImage = branch.images?.[0] || null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.25) }}
      className="luxury-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
        height: '100%',
      }}
    >
      <div>
        {/* Branch Image / Warm Cream Brand Visual */}
        <div
          style={{
            height: '190px',
            position: 'relative',
            background: 'linear-gradient(145deg, #FFFDF8 0%, #F4ECDA 55%, #EADCB9 100%)',
            borderBottom: '1px solid rgba(168, 121, 18, 0.22)',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {previewImage ? (
            <img
              src={previewImage}
              alt={branch.name}
              loading="lazy"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <div style={{ textAlign: 'center', padding: '1.25rem' }}>
              <img
                src={ASSET_PATHS.logoImage}
                alt={branch.name}
                style={{ height: '62px', width: 'auto', margin: '0 auto 0.65rem' }}
              />
              <div style={{ fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#8C6209', fontWeight: 700 }}>
                {branch.isActive ? 'Clinic Branch' : 'Branch Template'}
              </div>
            </div>
          )}

          <div
            style={{
              position: 'absolute',
              top: '0.85rem',
              left: '0.85rem',
              right: '0.85rem',
              display: 'flex',
              justifyContent: 'space-between',
              gap: '0.4rem',
              flexWrap: 'wrap',
            }}
          >
            {branch.isMainBranch && (
              <span className="badge" style={{ background: '#FFFDF8', color: '#7A5408', border: '1px solid #D4A017' }}>
                Main Branch
              </span>
            )}
            {branch.isActive ? (
              <span className="badge" style={{ background: 'rgba(255, 253, 248, 0.94)', color: '#7A5408', border: '1px solid rgba(212,160,23,0.5)' }}>
                Active
              </span>
            ) : (
              <span className="badge" style={{ background: 'rgba(255, 253, 248, 0.94)', color: '#8C6209', border: '1px dashed rgba(168,121,18,0.6)' }}>
                Demo · Unpublished
              </span>
            )}
          </div>
        </div>

        <div style={{ padding: '1.4rem' }}>
          <div style={{ fontSize: '0.76rem', textTransform: 'uppercase', letterSpacing: '0.14em', color: '#8C6209', fontWeight: 700, marginBottom: '0.3rem' }}>
            {branch.area} &middot; {branch.city}
          </div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>{branch.name}</h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.87rem', color: 'var(--text-secondary)' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              <MapPin size={15} color="#A87912" style={{ flexShrink: 0, marginTop: '3px' }} />
              <span>{branch.address}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Clock size={15} color="#A87912" style={{ flexShrink: 0 }} />
              <span>{branch.openingDays} ({branch.openingHours})</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Phone size={15} color="#A87912" style={{ flexShrink: 0 }} />
              <span>{branch.phone || 'Phone pending verification'}</span>
            </div>
            {branch.email && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={15} color="#A87912" style={{ flexShrink: 0 }} />
                <span>{branch.email}</span>
              </div>
            )}
          </div>

          <div
            style={{
              marginTop: '1rem',
              paddingTop: '0.85rem',
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.8rem',
              color: 'var(--text-muted)',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Users size={13} color="#A87912" /> {assignedDocs.length} Doctor{assignedDocs.length === 1 ? '' : 's'}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Stethoscope size={13} color="#A87912" /> {availableSvcs.length} Service{availableSvcs.length === 1 ? '' : 's'}
            </span>
          </div>
        </div>
      </div>

      <div
        style={{
          padding: '0.95rem 1.4rem 1.35rem',
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.5rem',
        }}
      >
        <Link to={`/locations/${branch.slug}`} className="btn btn-dark btn-sm" style={{ flex: '1 1 auto' }}>
          Branch Details <ArrowRight size={14} />
        </Link>

        {branch.phone && (
          <a href={`tel:${branch.phone.replace(/[^+\d]/g, '')}`} className="btn btn-outline-dark btn-sm">
            <Phone size={14} /> Call Now
          </a>
        )}

        {branch.googleMapsDirectionsUrl && (
          <a
            href={branch.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-dark btn-sm"
          >
            <Navigation size={14} /> Directions
          </a>
        )}

        {onBookBranch && (
          <button
            type="button"
            onClick={() => onBookBranch(branch)}
            className="btn btn-gold btn-sm"
            style={{ width: '100%' }}
          >
            <Calendar size={14} /> Book Appointment
          </button>
        )}
      </div>
    </motion.article>
  );
}
