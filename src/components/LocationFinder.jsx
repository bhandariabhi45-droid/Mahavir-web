import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  Info,
  MapPin,
  Navigation,
  Phone,
  Search,
  Stethoscope,
  Users,
} from 'lucide-react';
import { useWebsite } from '../context/WebsiteContext';
import { sanitizeMapEmbedUrl, sanitizeSafeUrl } from '../services/security';

export default function LocationFinder({ onBookBranch }) {
  const {
    activeBranches,
    sortedBranches,
    publishedServices,
    publishedWellness,
    getDoctorsForBranch,
    getServicesForBranch,
  } = useWebsite();

  const branchesPool = activeBranches.length > 0 ? activeBranches : sortedBranches;
  const allFilterableServices = [...publishedServices, ...publishedWellness];

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState('all');
  const [selectedBranchId, setSelectedBranchId] = useState(branchesPool[0]?.id || '');

  const filteredBranches = useMemo(() => {
    return branchesPool.filter((branch) => {
      const matchesText =
        !searchQuery.trim() ||
        `${branch.name} ${branch.city} ${branch.area} ${branch.address}`
          .toLowerCase()
          .includes(searchQuery.toLowerCase());

      const branchSvcIds = new Set(getServicesForBranch(branch.id).map((s) => s.id));
      const matchesService =
        selectedServiceId === 'all' ||
        branchSvcIds.has(selectedServiceId) ||
        (branch.availableServices || []).includes(selectedServiceId);

      return matchesText && matchesService;
    });
  }, [branchesPool, searchQuery, selectedServiceId, getServicesForBranch]);

  const activeSelection =
    filteredBranches.find((b) => b.id === selectedBranchId) || filteredBranches[0] || null;

  const verifiedBranchesWithCoords = branchesPool.filter(
    (b) =>
      b.isActive &&
      b.latitude !== '' &&
      b.longitude !== '' &&
      !Number.isNaN(Number(b.latitude)) &&
      !Number.isNaN(Number(b.longitude))
  );

  const selectedDocs = activeSelection ? getDoctorsForBranch(activeSelection.id) : [];
  const selectedSvcs = activeSelection ? getServicesForBranch(activeSelection.id) : [];
  const safeEmbedUrl = activeSelection ? sanitizeMapEmbedUrl(activeSelection.googleMapsEmbedUrl) : '';
  const safeDirectionsUrl = activeSelection
    ? sanitizeSafeUrl(activeSelection.googleMapsDirectionsUrl, { allowRelative: false })
    : '';
  const safeTelUrl = activeSelection
    ? sanitizeSafeUrl(`tel:${activeSelection.phone || ''}`, { allowRelative: false, allowTelMail: true })
    : '';

  return (
    <div>
      {activeBranches.length === 0 && (
        <div className="notice-banner" style={{ marginBottom: '1.5rem' }}>
          <Info size={18} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <strong>Demo Location Finder Preview:</strong> The four clinic branches are currently unpublished demo templates without fabricated addresses or coordinates. Publish verified branch details and map links in{' '}
            <Link to="/admin/locations" style={{ textDecoration: 'underline', color: '#7A5408', fontWeight: 600 }}>
              Admin &rarr; Clinic Locations
            </Link>{' '}
            to activate live pins.
          </div>
        </div>
      )}

      {/* Search & Filter Bar */}
      <div
        className="luxury-card"
        style={{
          padding: '1.25rem',
          marginBottom: '1.75rem',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.3fr) minmax(0, 1fr)',
          gap: '1rem',
        }}
      >
        <div className="form-group">
          <label className="form-label" htmlFor="finder-search">Search by Area, City, or Branch</label>
          <div style={{ position: 'relative' }}>
            <Search
              size={16}
              color="#7A5408"
              aria-hidden="true"
              style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              id="finder-search"
              type="text"
              className="form-control"
              style={{ paddingLeft: '2.45rem' }}
              placeholder="Type area, city, or branch name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="finder-service">Filter by Available Service</label>
          <select
            id="finder-service"
            className="form-control"
            value={selectedServiceId}
            onChange={(e) => setSelectedServiceId(e.target.value)}
          >
            <option value="all">All Published Services</option>
            {allFilterableServices.map((svc) => (
              <option key={svc.id} value={svc.id}>
                {svc.name} ({svc.category})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Split View: Branch List + Selected Detail & Map */}
      <div
        className="finder-split"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 0.95fr) minmax(0, 1.25fr)',
          gap: '1.75rem',
          alignItems: 'start',
        }}
      >
        {/* Left List of Matching Branches */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          {filteredBranches.length === 0 ? (
            <div className="luxury-card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
              No clinic branches matched your area or service filter.
            </div>
          ) : (
            filteredBranches.map((branch) => {
              const isSelected = activeSelection?.id === branch.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedBranchId(branch.id)}
                  className="luxury-card"
                  style={{
                    textAlign: 'left',
                    padding: '1.2rem 1.3rem',
                    borderColor: isSelected ? 'var(--gold-ink)' : undefined,
                    boxShadow: isSelected ? '0 0 0 2px rgba(122,84,8,0.28)' : undefined,
                    background: isSelected ? 'rgba(212, 160, 23, 0.08)' : 'var(--bg-surface)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.35rem', flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: '1.08rem' }}>{branch.name}</strong>
                    <div style={{ display: 'flex', gap: '0.35rem' }}>
                      {branch.isMainBranch && <span className="badge badge-gold">Main</span>}
                      {!branch.isActive && <span className="badge badge-demo">Demo</span>}
                    </div>
                  </div>
                  <div style={{ fontSize: '0.84rem', color: '#7A5408', fontWeight: 600, marginBottom: '0.3rem' }}>
                    {branch.area} &middot; {branch.city}
                  </div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {branch.address}
                  </p>
                </button>
              );
            })
          )}
        </div>

        {/* Right: Branch Details & Interactive Map */}
        {activeSelection && (
          <div className="luxury-card" style={{ overflow: 'hidden' }}>
            {/* Interactive Map Viewport */}
            <div
              style={{
                height: '290px',
                background: '#F4ECDA',
                color: '#2B2216',
                borderBottom: '1px solid var(--border-gold)',
                position: 'relative',
              }}
            >
              {activeSelection.isActive && safeEmbedUrl ? (
                <iframe
                  title={`Map for ${activeSelection.name}`}
                  src={safeEmbedUrl}
                  style={{ width: '100%', height: '100%', border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : activeSelection.isActive &&
                activeSelection.latitude &&
                activeSelection.longitude &&
                !Number.isNaN(Number(activeSelection.latitude)) &&
                !Number.isNaN(Number(activeSelection.longitude)) ? (
                <iframe
                  title={`Coordinates Map for ${activeSelection.name}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    `${activeSelection.latitude},${activeSelection.longitude}`
                  )}&z=15&output=embed`}
                  style={{ width: '100%', height: '100%', border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div
                  style={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1.75rem',
                    textAlign: 'center',
                    background: 'radial-gradient(circle at center, #FFFDF8 0%, #F2E7CF 80%)',
                  }}
                >
                  <MapPin size={34} color="#7A5408" aria-hidden="true" style={{ marginBottom: '0.75rem' }} />
                  <h3 style={{ fontSize: '1.35rem', color: '#7A5408', marginBottom: '0.45rem' }}>
                    {activeSelection.name} — Interactive Map
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#5A4C3A', maxWidth: '460px', lineHeight: 1.6 }}>
                    Verified map pins and interactive directions appear once real coordinates (Latitude / Longitude) or a Google Maps Embed URL are published in Admin &rarr; Clinic Locations.
                  </p>
                  {verifiedBranchesWithCoords.length > 0 && (
                    <div style={{ marginTop: '0.75rem', fontSize: '0.82rem', color: '#7A5408', fontWeight: 600 }}>
                      {verifiedBranchesWithCoords.length} verified branch coordinate(s) active.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Selected Branch Breakdown */}
            <div style={{ padding: '1.6rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                <div>
                  <span className="badge badge-gold" style={{ marginBottom: '0.45rem' }}>
                    {activeSelection.area} &middot; {activeSelection.city}
                  </span>
                  <h3 style={{ fontSize: '1.75rem' }}>{activeSelection.name}</h3>
                </div>
                <Link to={`/locations/${activeSelection.slug}`} className="btn btn-outline-dark btn-sm">
                  Full Branch Page
                </Link>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                  <MapPin size={16} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span>{activeSelection.address}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <Clock size={16} color="#7A5408" aria-hidden="true" />
                  <span>{activeSelection.openingDays} &middot; {activeSelection.openingHours}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <Phone size={16} color="#7A5408" aria-hidden="true" />
                  <span>{activeSelection.phone || 'Contact number pending verification'}</span>
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '1rem',
                  padding: '1rem',
                  borderRadius: '10px',
                  background: 'var(--bg-surface-alt)',
                  marginBottom: '1.25rem',
                }}
              >
                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#7A5408', display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.35rem' }}>
                    <Users size={13} aria-hidden="true" /> Assigned Doctors ({selectedDocs.length})
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--text-primary)' }}>
                    {selectedDocs.length > 0 ? selectedDocs.map((d) => d.name).join(', ') : 'Pending branch assignment'}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#7A5408', display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.35rem' }}>
                    <Stethoscope size={13} aria-hidden="true" /> Services ({selectedSvcs.length})
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--text-primary)' }}>
                    {selectedSvcs.slice(0, 3).map((s) => s.name).join(', ')}
                    {selectedSvcs.length > 3 ? ` +${selectedSvcs.length - 3} more` : ''}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                {safeTelUrl && (
                  <a href={safeTelUrl} className="btn btn-dark btn-sm">
                    <Phone size={14} aria-hidden="true" /> Call Branch
                  </a>
                )}
                {safeDirectionsUrl && (
                  <a
                    href={safeDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-dark btn-sm"
                    aria-label={`Get Google Maps directions to ${activeSelection.name} (opens in new tab)`}
                  >
                    <Navigation size={14} aria-hidden="true" /> Get Directions
                  </a>
                )}
                {onBookBranch && (
                  <button type="button" onClick={() => onBookBranch(activeSelection)} className="btn btn-gold btn-sm">
                    <Calendar size={14} aria-hidden="true" /> Book at This Branch
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 960px) {
          .finder-split {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
