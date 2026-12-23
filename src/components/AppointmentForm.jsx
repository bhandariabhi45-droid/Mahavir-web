import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Info, Send } from 'lucide-react';
import { useWebsite } from '../context/WebsiteContext';

export default function AppointmentForm({
  defaultBranchId = '',
  dark = false,
  compact = false,
}) {
  const {
    activeBranches,
    sortedBranches,
    addEnquiry,
  } = useWebsite();

  const selectableBranches = activeBranches.length > 0 ? activeBranches : sortedBranches;
  const usingDemoBranches = activeBranches.length === 0;

  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    email: '',
    branchId: defaultBranchId || selectableBranches[0]?.id || '',
    preferredDate: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submittedReceipt, setSubmittedReceipt] = useState(null);

  useEffect(() => {
    if (defaultBranchId) {
      setForm((prev) => ({ ...prev, branchId: defaultBranchId }));
    }
  }, [defaultBranchId]);

  const todayISO = new Date().toISOString().split('T')[0];

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const digits = form.mobile.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      next.mobile = 'Please enter a valid 10–15 digit mobile number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.branchId) {
      next.branchId = 'Please select a preferred clinic branch.';
    }
    if (!form.preferredDate) {
      next.preferredDate = 'Please select a preferred consultation date.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const selectedBranch = selectableBranches.find((b) => b.id === form.branchId);
    const res = addEnquiry({
      ...form,
      fullName: form.fullName.trim(),
      mobile: form.mobile.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
      branchName: selectedBranch?.name || 'Selected Branch',
      isDemoBranch: !selectedBranch?.isActive,
    });

    if (res.ok) {
      setSubmittedReceipt(res.enquiry);
      setForm((prev) => ({
        ...prev,
        fullName: '',
        mobile: '',
        email: '',
        preferredDate: '',
        message: '',
      }));
    } else {
      setErrors({ submit: res.error || 'Could not save enquiry locally.' });
    }
  };

  return (
    <div
      className={dark ? 'luxury-card-dark' : 'luxury-card'}
      style={{
        padding: compact ? '1.5rem' : 'clamp(1.6rem, 3.5vw, 2.5rem)',
      }}
    >
      <div className="notice-banner" style={{ marginBottom: '1.5rem' }}>
        <Info size={18} color="#D4A017" style={{ flexShrink: 0, marginTop: '2px' }} />
        <div>
          <strong>Frontend Demo Notice:</strong> This website runs strictly in frontend demonstration mode. Enquiries submitted here are saved locally in browser <code>LocalStorage</code> and appear inside the Admin Dashboard, and are <strong>not transmitted to Mahavir Clinic staff</strong>.
        </div>
      </div>

      {usingDemoBranches && (
        <div
          style={{
            marginBottom: '1.25rem',
            padding: '0.75rem 1rem',
            borderRadius: '8px',
            border: '1px dashed rgba(168, 121, 18, 0.55)',
            fontSize: '0.84rem',
            color: '#7A5408',
            background: 'rgba(212, 160, 23, 0.1)',
          }}
        >
          No branches are published as live yet; displaying the 4 temporary branch templates so you can test branch-wise enquiry routing into the Admin Dashboard.
        </div>
      )}

      {submittedReceipt && (
        <div
          role="status"
          style={{
            marginBottom: '1.5rem',
            padding: '1.25rem',
            borderRadius: '10px',
            border: '1px solid #D4A017',
            background: 'rgba(244, 236, 218, 0.72)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.45rem' }}>
            <CheckCircle2 size={20} color="#D4A017" />
            <strong style={{ fontSize: '1.05rem' }}>Demo Enquiry Saved Locally</strong>
          </div>
          <p style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
            Enquiry reference <strong>{submittedReceipt.id}</strong> for{' '}
            <strong>{submittedReceipt.fullName}</strong> has been logged under{' '}
            <strong>{submittedReceipt.branchName}</strong> (Status: <em>{submittedReceipt.status}</em>).
            Reminders: this frontend demo does not send messages to clinic staff.
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
        <div className="grid-2" style={{ gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label" htmlFor="enq-name">Full Name *</label>
            <input
              id="enq-name"
              type="text"
              className="form-control"
              placeholder="Enter patient full name"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            />
            {errors.fullName && <span className="form-error">{errors.fullName}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="enq-mobile">Mobile Number *</label>
            <input
              id="enq-mobile"
              type="tel"
              className="form-control"
              placeholder="e.g., +91 98XXXXXXXX"
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            />
            {errors.mobile && <span className="form-error">{errors.mobile}</span>}
          </div>
        </div>

        <div className="grid-2" style={{ gap: '1rem' }}>
          <div className="form-group">
            <label className="form-label" htmlFor="enq-email">Email Address *</label>
            <input
              id="enq-email"
              type="email"
              className="form-control"
              placeholder="patient@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="enq-date">Preferred Date *</label>
            <div style={{ position: 'relative' }}>
              <input
                id="enq-date"
                type="date"
                min={todayISO}
                className="form-control"
                value={form.preferredDate}
                onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
              />
            </div>
            {errors.preferredDate && <span className="form-error">{errors.preferredDate}</span>}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="enq-branch">Preferred Clinic Branch *</label>
          <select
            id="enq-branch"
            className="form-control"
            value={form.branchId}
            onChange={(e) => setForm({ ...form, branchId: e.target.value })}
          >
            <option value="">-- Select Clinic Branch --</option>
            {selectableBranches.map((branch) => (
              <option key={branch.id} value={branch.id}>
                {branch.name} {branch.isActive ? `(${branch.area})` : '(Demo · Unpublished)'}
              </option>
            ))}
          </select>
          {errors.branchId && <span className="form-error">{errors.branchId}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="enq-message">Symptoms or Consultation Note (Optional)</label>
          <textarea
            id="enq-message"
            rows={compact ? 3 : 4}
            className="form-control"
            placeholder="Briefly share joint concern, preferred time window, or questions..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
        </div>

        {errors.submit && <div className="form-error">{errors.submit}</div>}

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginTop: '0.35rem' }}>
          <span style={{ fontSize: '0.8rem', color: dark ? '#C2BAA7' : 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <Calendar size={14} color="#D4A017" />
            Associated directly with selected branch in Admin Enquiries.
          </span>

          <button type="submit" className="btn btn-gold">
            <Send size={15} />
            Submit Appointment Enquiry
          </button>
        </div>
      </form>
    </div>
  );
}
