import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  HeartPulse,
  Info,
  Microscope,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PageBanner, { PAGE_BANNERS } from '../components/PageBanner';
import ServiceCard from '../components/ServiceCard';
import AppointmentForm from '../components/AppointmentForm';
import { useWebsite } from '../context/WebsiteContext';
import { sanitizeImageSrc } from '../services/security';

export default function Wellness() {
  const { homepage, wellness, publishedWellness } = useWebsite();
  const ws = homepage?.wellnessSection || {};
  const formRef = useRef(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'IV & Wellness', to: '/wellness' },
  ];

  return (
    <>
      <SeoHead
        title="IV & Wellness"
        description={ws.description || 'Explore personalized wellness, preventive health and medically supervised care.'}
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow={ws.eyebrow || 'Preventive & Wellness Vision'}
        title={ws.heading || 'Wellness With Medical Precision'}
        description={
          ws.description ||
          'Preventive care, recovery support and lifestyle guidance shaped around your health profile—not trends or generic protocols.'
        }
        image={PAGE_BANNERS.wellness}
        breadcrumbs={breadcrumbs}
      />

      <section className="wellness-intro-section section">
        <div className="container">
          <div className="wellness-intro-grid">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
            >
              <div className="eyebrow">A Guided Wellness Journey</div>
              <h2 className="section-title">Care begins with understanding.</h2>
              <p className="wellness-intro-copy">
                Every recommendation should follow a conversation, a clinical assessment and—when
                appropriate—objective testing. Our approach avoids one-size-fits-all plans and
                unverified promises.
              </p>
            </motion.div>

            <div className="wellness-stat-grid">
              {[
                { icon: Stethoscope, value: '01', label: 'Physician-led assessment' },
                { icon: Microscope, value: '02', label: 'Evidence-informed screening' },
                { icon: ClipboardCheck, value: '03', label: 'Individualised follow-up' },
              ].map((item, idx) => (
                <motion.div
                  key={item.value}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="wellness-stat-card"
                >
                  <item.icon size={22} aria-hidden="true" />
                  <span>{item.value}</span>
                  <strong>{item.label}</strong>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container">
          <div className="editorial-rule">
            <span>Clinical Wellness Standard</span>
            <span>Physician-Guided</span>
          </div>
          <h2 className="sr-only">Clinical Wellness Pillars &amp; Offerings</h2>

          <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
            {[
              {
                title: 'Consultation Before Intervention',
                desc: 'A proposed wellness protocol begins with a clinical history review and physician assessment—not an off-the-shelf package.',
              },
              {
                title: 'Diagnostic Clarity',
                desc: 'Recommendations are informed by individual health parameters and laboratory findings where clinically appropriate.',
              },
              {
                title: 'Verified Medical Claims Only',
                desc: 'Unverified wellness categories remain unpublished until formally reviewed and approved by clinic leadership.',
              },
            ].map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="luxury-card wellness-principle-card"
              >
                <ShieldCheck size={23} color="#7A5408" aria-hidden="true" />
                <h3>{pillar.title}</h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>{pillar.desc}</p>
              </motion.div>
            ))}
          </div>

          {publishedWellness.length > 0 ? (
            <>
              <div className="section-header">
                <div className="eyebrow">Approved Wellness Offerings</div>
                <h2 className="section-title">Clinic-Approved Wellness Services</h2>
                <p className="section-subtitle">
                  The options below have been formally approved for publication. Your clinician
                  remains responsible for determining whether any offering is suitable for you.
                </p>
              </div>
              <div className="grid-3">
                {publishedWellness.map((item, idx) => (
                  <ServiceCard
                    key={item.id}
                    service={item}
                    index={idx}
                    showReadMore={false}
                    onEnquire={(w) => scrollToForm(w.name)}
                  />
                ))}
              </div>
            </>
          ) : (
            <div>
              <div className="wellness-review-banner" style={{ marginBottom: '2rem' }}>
                <Info size={18} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Pending clinic verification.</strong> The {wellness.length} categories below
                  are proposed templates, not confirmed treatments. They remain unpublished until
                  reviewed and approved by Mahavir Clinic leadership.{' '}
                  <Link to="/admin/wellness" style={{ textDecoration: 'underline', fontWeight: 600, color: '#7A5408' }}>
                    Admin &rarr; IV &amp; Wellness
                  </Link>.
                </div>
              </div>

              <div className="grid-2" style={{ gap: '1.35rem' }}>
                {wellness.map((item) => {
                  const safeImg = sanitizeImageSrc(item.image);
                  return (
                    <motion.article
                      key={item.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.42 }}
                      className="wellness-offering-card"
                    >
                      <div className="wellness-offering-content">
                        {safeImg && (
                          <div className="wellness-offering-image">
                            <img
                              src={safeImg}
                              alt={`${item.name} proposed wellness template`}
                              loading="lazy"
                            />
                            <span className="badge badge-demo">Proposed</span>
                          </div>
                        )}
                        <div className="wellness-offering-body">
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.65rem', flexWrap: 'wrap' }}>
                            <span className="badge badge-neutral">{item.category}</span>
                          </div>
                          <h3>{item.name}</h3>
                          <p>{item.description}</p>
                          <div className="wellness-offering-detail">
                            <HeartPulse size={16} aria-hidden="true" />
                            <span><strong>Proposed purpose</strong><br />{item.purpose}</span>
                          </div>
                          <div className="wellness-offering-detail muted">
                            <CheckCircle2 size={16} aria-hidden="true" />
                            <span><strong>Consultation scope</strong><br />{item.consultationInfo}</span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => scrollToForm('General Wellness Consultation Enquiry')}
                        className="btn btn-outline-dark btn-sm"
                      >
                        Register consultation interest <ArrowRight size={14} aria-hidden="true" />
                      </button>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      <section ref={formRef} className="section section-dark">
        <div className="container" style={{ maxWidth: '880px' }}>
          <div className="section-header centered">
            <div className="eyebrow">Wellness Consultation</div>
            <h2 className="section-title">Submit Wellness Enquiry</h2>
          </div>
          <AppointmentForm dark />
        </div>
      </section>
    </>
  );
}
