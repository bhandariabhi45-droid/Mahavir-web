import React, { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Info, LogIn } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import { ASSET_PATHS } from '../services/defaultData';
import { useAuth } from '../context/AuthContext';

export default function AdminLogin() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/admin/dashboard';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setError('');
    setSubmitting(true);
    try {
      const res = await login(username, password);
      if (res.ok) {
        navigate(redirectTo, { replace: true });
      } else {
        setError(res.error);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Admin Login"
        description="Mahavir Clinic administrator sign-in."
        noIndex
      />
      <main
        id="main-content"
        className="section-dark"
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem 1.25rem',
        }}
      >
        <div
          className="luxury-card"
          style={{
            width: '100%',
            maxWidth: '460px',
            padding: '2.25rem',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <img
              src={ASSET_PATHS.logoImage}
              alt="Mahavir Clinic"
              width="64"
              height="64"
              style={{ height: '64px', width: 'auto', margin: '0 auto 0.9rem' }}
            />
            <span className="eyebrow" style={{ justifyContent: 'center', marginBottom: '0.4rem' }}>
              CMS Administration
            </span>
            <h1 style={{ fontSize: '2.1rem', color: '#2B2216' }}>Admin Login</h1>
          </div>

          <div
            className="notice-banner"
            style={{ marginBottom: '1.5rem', fontSize: '0.84rem' }}
          >
            <Info size={18} color="#7A5408" aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Session Notice:</strong> CMS changes are stored locally in this browser. For production multi-user security, pair this interface with server-side authentication.
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="admin-user">
                Username
              </label>
              <input
                id="admin-user"
                type="text"
                autoComplete="username"
                maxLength={64}
                required
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'admin-login-error' : undefined}
                className="form-control"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="admin-pass">
                Password
              </label>
              <input
                id="admin-pass"
                type="password"
                autoComplete="current-password"
                maxLength={128}
                required
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'admin-login-error' : undefined}
                className="form-control"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && (
              <div
                id="admin-login-error"
                role="alert"
                aria-live="assertive"
                style={{
                  padding: '0.7rem 0.9rem',
                  borderRadius: '8px',
                  background: '#FDE8E6',
                  border: '1px solid #B4382A',
                  color: '#7D1E16',
                  fontSize: '0.86rem',
                  fontWeight: 500,
                }}
              >
                {error}
              </div>
            )}

            <button type="submit" disabled={submitting} className="btn btn-gold" style={{ width: '100%', marginTop: '0.25rem' }}>
              <LogIn size={16} aria-hidden="true" /> {submitting ? 'Signing In...' : 'Sign In to Dashboard'}
            </button>
          </form>

          <div style={{ marginTop: '1.35rem', textAlign: 'center', fontSize: '0.84rem' }}>
            <Link to="/" style={{ color: '#5A4C3A', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontWeight: 500 }}>
              <ArrowLeft size={14} aria-hidden="true" /> Back to Website
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
