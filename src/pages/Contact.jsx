import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  HeartHandshake,
  Info,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Star,
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PageBanner, { PAGE_BANNERS } from '../components/PageBanner';
import FAQ from '../components/FAQ';
import AppointmentForm from '../components/AppointmentForm';
import { getBranchGridClass } from '../services/defaultData';
import { useWebsite } from '../context/WebsiteContext';
import { sanitizeSafeUrl } from '../services/security';

export default function Contact() {
  const { settings, activeBranches, sortedBranches, publishedTestimonials, publishedFaqs } = useWebsite();
  const location = useLocation();
  const branches = activeBranches.length > 0 ? activeBranches : sortedBranches;
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const currentTestimonial = publishedTestimonials[testimonialIdx] || publishedTestimonials[0];
  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Contact & Appointment', to: '/contact' },
  ];
  const faqSchema =
    publishedFaqs.length > 0
      ? {
          '@type': 'FAQPage',
          mainEntity: publishedFaqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <SeoHead
        title="Contact & Appointment"
        description="Contact Mahavir Clinic branches, browse FAQs, read verified patient feedback, and submit an appointment enquiry."
        breadcrumbs={breadcrumbs}
        schema={faqSchema}
      />

      <PageBanner
        eyebrow="Multi-Branch Contact"
        title="Contact Mahavir Clinic"
        description="Reach any of our four centrally coordinated clinic branches, browse frequently asked questions, or submit an appointment enquiry."
        image={PAGE_BANNERS.contact}
        imagePosition="right top"
        breadcrumbs={breadcrumbs}
      />

      <section className="section section-ivory">
        <div className="container">
          {settings?.contactNotice && (
            <div className="notice-banner" style={{ marginBottom: '2rem' }}>
              <Info size={18} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>{settings.contactNotice}</div>
            </div>
          )}

          <div className={getBranchGridClass(branches.length, 2)} style={{ gap: '1.5rem' }}>
            {branches.map((branch) => {
              const safeTelUrl = sanitizeSafeUrl(`tel:${branch.phone || ''}`, { allowRelative: false, allowTelMail: true });
              const safeDirectionsUrl = sanitizeSafeUrl(branch.googleMapsDirectionsUrl, { allowRelative: false });
              return (
                <div key={branch.id} className="luxury-card" style={{ padding: '1.65rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                    <h2 style={{ fontSize: '1.55rem' }}>{branch.name}</h2>
                    {branch.isActive ? (
                      <span className="badge badge-gold">Active Branch</span>
                    ) : (
                      <span className="badge badge-demo">Demo · Unpublished</span>
                    )}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: '1.15rem' }}>
                    <div style={{ display: 'flex', gap: '0.55rem' }}>
                      <MapPin size={16} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{branch.address} ({branch.area}, {branch.city})</span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.55rem' }}>
                      <Phone size={16} color="#7A5408" aria-hidden="true" />
                      <span>{branch.phone || 'Contact number pending verification'}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.55rem' }}>
                      <Mail size={16} color="#7A5408" aria-hidden="true" />
                      <span>{branch.email || settings?.primaryEmail || 'Email pending verification'}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.55rem' }}>
                      <Clock size={16} color="#7A5408" aria-hidden="true" />
                      <span>{branch.openingDays} &middot; {branch.openingHours}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                    <Link to={`/locations/${branch.slug}`} className="btn btn-dark btn-sm">
                      Branch Details
                    </Link>
                    {safeTelUrl && (
                      <a href={safeTelUrl} className="btn btn-outline-dark btn-sm">
                        Call Branch
                      </a>
                    )}
                    {safeDirectionsUrl && (
                      <a
                        href={safeDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-dark btn-sm"
                        aria-label={`Get Google Maps directions to ${branch.name} (opens in new tab)`}
                      >
                        <Navigation size={14} aria-hidden="true" /> Directions
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Appointment Form */}
      <section id="appointment" className="section section-dark">
        <div className="container" style={{ maxWidth: '880px' }}>
          <div className="section-header centered">
            <div className="eyebrow">Request Consultation</div>
            <h2 className="section-title">Appointment Enquiry Form</h2>
          </div>
          <AppointmentForm dark defaultBranchId={location.state?.branchId || ''} />
        </div>
      </section>

      {/* FAQs & Verified Patient Feedback */}
      <section className="section section-white">
        <div className="container" style={{ maxWidth: '920px' }}>
          <div className="editorial-rule">
            <span>Helpful Information</span>
            <span>Clinic Q&amp;A</span>
          </div>
          <div className="section-header centered">
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>
          <FAQ />
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container" style={{ maxWidth: '820px' }}>
          <div className="editorial-rule">
            <span>Patient Perspectives</span>
            <span>{publishedTestimonials.length} Verified</span>
          </div>
          {publishedTestimonials.length > 0 && currentTestimonial ? (
            <div className="luxury-card" style={{ padding: '2.25rem', textAlign: 'center' }}>
              <div
                aria-label={`Rated ${currentTestimonial.rating || 5} out of 5 stars`}
                style={{ display: 'flex', justifyContent: 'center', gap: '0.25rem', marginBottom: '1rem' }}
              >
                {Array.from({ length: currentTestimonial.rating || 5 }).map((_, i) => (
                  <Star key={i} size={18} fill="#D4A017" color="#7A5408" aria-hidden="true" />
                ))}
              </div>
              <p className="font-display" style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.85rem)', lineHeight: 1.4, marginBottom: '1.2rem' }}>
                &ldquo;{currentTestimonial.review}&rdquo;
              </p>
              <strong style={{ display: 'block' }}>{currentTestimonial.patientName}</strong>
              <span className="badge badge-gold" style={{ marginTop: '0.45rem' }}>Verified Patient Feedback</span>
              {publishedTestimonials.length > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '1.35rem' }}>
                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    className="btn btn-outline-dark btn-sm"
                    onClick={() =>
                      setTestimonialIdx((prev) => (prev - 1 + publishedTestimonials.length) % publishedTestimonials.length)
                    }
                  >
                    <ChevronLeft size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next testimonial"
                    className="btn btn-outline-dark btn-sm"
                    onClick={() => setTestimonialIdx((prev) => (prev + 1) % publishedTestimonials.length)}
                  >
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="luxury-card" style={{ padding: '2rem', textAlign: 'center' }}>
              <HeartHandshake size={28} color="#7A5408" aria-hidden="true" style={{ margin: '0 auto 0.75rem' }} />
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.45rem' }}>Authentic Patient Reviews Only</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', maxWidth: '560px', margin: '0 auto 1.15rem' }}>
                Placeholder reviews are kept unpublished so no fabricated patient testimonials appear publicly. Verified reviews added in Admin &rarr; Testimonials display here automatically.
              </p>
              <Link to="/admin/testimonials" className="btn btn-outline-dark btn-sm">
                Manage Testimonials
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
