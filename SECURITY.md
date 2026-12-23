# Mahavir Clinic — Security Policy & CERT-In Compliance Architecture Notes

> **Important Notice:** This repository currently implements a **client-side React + Vite Single-Page Application (SPA)** storing preview/CMS state in browser `LocalStorage` without a dedicated backend server or database. Accordingly, this project does **not** claim official CERT-In certification or full server-side regulatory compliance until paired with hardened production hosting and backend services.

---

## 1. Applicability Assessment (CERT-In Directions dated 28 April 2022)

Under Section 70B(6) of the Information Technology Act, 2000, CERT-In directions apply to service providers, intermediaries, data centres, body corporates, and government organisations operating ICT infrastructure in India.

| Requirement | Frontend Implementation Status | Production Hosting / Backend Requirement |
|---|---|---|
| **HTTP Security Headers & HSTS** | CSP & `Referrer-Policy` meta tags in `index.html`; deployable header templates in `public/_headers` | Enforce HSTS (`Strict-Transport-Security`), TLS 1.2/1.3, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and CSP at CDN/reverse proxy |
| **Input Validation & XSS/Injection** | URL scheme allowlists, strict raster MIME uploads (SVG blocked), prototype-pollution filtering, control-char sanitization (`src/services/security.js`) | Validate and parameterize all inputs server-side (SQL/NoSQL injection defense when backend DB is added) |
| **Authentication & Session Security** | Salted SHA-256 verification via Web Crypto, 5-attempt client throttle lockout, 2-hour session expiry | Replace demo client auth with server-side authentication, Argon2id/bcrypt hashing, CSRF tokens, and `HttpOnly; Secure; SameSite=Strict` cookies |
| **180-Day Log Retention (Indian Jurisdiction)** | Browser-local non-sensitive operational event log (`mahavir_security_events`, 100 entries max) | Configure centralized, append-only security/access logs stored in Indian jurisdiction for at least **180 rolling days** |
| **System Time Synchronization** | Client timestamps recorded in UTC ISO-8601 | Configure hosting servers, reverse proxies, and log collectors to synchronize via **NTP (NPL/NIC India or trusted stratum servers)** |
| **6-Hour Incident Reporting** | Documented procedure below | Clinic IT/security contact must report covered cybersecurity incidents to `incident@cert-in.org.in` within **6 hours** of noticing/being brought to notice |

---

## 2. Incident Response & Reporting Procedure (6-Hour Window)

1. **Detection & Triage (0–1 hour):** Capture UTC timestamps, affected host/URL, HTTP logs, and preserve volatile/access logs without altering evidence.
2. **Containment (1–3 hours):** Revoke compromised credentials/tokens, isolate affected endpoint/hosting deployment, and block malicious IPs/origins at WAF/CDN.
3. **CERT-In Notification (Within 6 hours):** Submit mandatory incident details (incident type, timeline, impact, source indicators) to CERT-In (`incident@cert-in.org.in` / CERT-In portal) when applicable.
4. **Eradication, Recovery & Post-Incident Review:** Patch root cause, rotate secrets, verify integrity via clean rebuild, and retain all incident logs for >= 180 days.

---

## 3. Responsible Security Practices

- Keep `npm audit` dependencies updated and verify builds before deployment.
- Never embed production API keys, patient PHI, or plaintext credentials in frontend code.
- Configure HTTPS-only hosting with TLS 1.2+ and disable directory listing and source maps in production.
