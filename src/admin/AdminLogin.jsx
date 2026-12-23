import React, { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, Lock, LogIn } from 'lucide-react';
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

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = login(username, password);
    if (res.ok) {
      navigate(redirectTo, { replace: true });
    } else {
      setError(res.error);
    }
  };

  return (
    <>
      <SeoHead title="Admin Login" description="Demo Admin Dashboard Login for Mahavir Clinic CMS." />
      <div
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
              style={{ height: '64px', margin: '0 auto 0.9rem' }}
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
            <AlertTriangle size={18} color="#A87912" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong>Frontend Demo Authentication Only:</strong> Uses browser <code>LocalStorage</code> for demonstration and preview. This is <strong>not</strong> secure production authentication.
              <div style={{ marginTop: '0.45rem', color: '#8C6209', fontWeight: 600 }}>
                Demo Credentials: <code>admin</code> / <code>Mahavir@123</code>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="admin-user">
                Username
              </label>
              <input
                id="admin-user"
                type="text"
                className="form-control"
                placeholder="admin"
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
                className="form-control"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && (
              <div
                style={{
                  padding: '0.7rem 0.9rem',
                  borderRadius: '8px',
                  background: '#FDE8E6',
                  border: '1px solid #D9534F',
                  color: '#8B2118',
                  fontSize: '0.86rem',
                }}
              >
                {error}
              </div>
            )}

            <button type="submit" className="btn btn-gold" style={{ width: '100%', marginTop: '0.25rem' }}>
              <LogIn size={16} /> Sign In to Dashboard
            </button>
          </form>

          <div style={{ marginTop: '1.35rem', textAlign: 'center', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.84rem' }}>
            <Link to="/" style={{ color: '#5A4C3A', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <ArrowLeft size={14} /> Back to Website
            </Link>
            <button
              type="button"
              onClick={() => {
                setUsername('admin');
                setPassword('Mahavir@123');
              }}
              style={{ color: '#8C6209', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <Lock size={13} /> Autofill Demo
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
