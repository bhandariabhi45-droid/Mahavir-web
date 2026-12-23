# Mahavir Clinic — Multi-Branch Orthopaedic & Wellness Platform

A complete, luxury, frontend-only React + Vite web application for **Mahavir Clinic** representing **four centrally managed clinic branches** under one unified brand and LocalStorage CMS.

---

## Key Features

- **Luxury Brand Identity:** Built around the Mahavir Clinic Golden Lotus Emblem (`#D4A017`, `#A87912`, `#F3D77A`, `#111111`, `#202020`, `#FAF8F2`) with editorial typography (`Cormorant Garamond` + `Plus Jakarta Sans`).
- **Custom Golden Bone Mouse Pointer:** Smooth SVG bone pointer (`src/components/BoneCursor.jsx`) with interactive hover response on desktop; automatically disabled on touch/coarse-pointer devices.
- **Golden Lotus Initial Loader:** Displays once per browser session on fresh website entry (`src/components/Loader.jsx`) without interrupting internal route transitions.
- **Multi-Branch Architecture (4 Clinic Locations):**
  - Unified `/locations` directory + Interactive Location Finder (`LocationFinder.jsx`) with area/city search, service filter, and verified map/coordinate support.
  - Individual branch detail pages (`/locations/:slug`) displaying branch-assigned doctors, branch-available services, opening hours, directions, and preselected appointment enquiry forms.
  - Unverified temporary branch records (`Branch 1 – Mahavir Clinic` through `Branch 4 – Mahavir Clinic`) remain unpublished (`isActive: false`) by default until verified and published in Admin.
- **Clinical & Content Governance:**
  - Verified profile details for **Dr. Ajay Rathod** (`MBBS, MS – Orthopaedics`, MMC Reg. `77428`).
  - 12 editable Orthopaedic service categories with dynamic detail routes (`/services/:slug`).
  - 10 proposed IV & Wellness categories kept unpublished (`isPublished: false`) by default requiring explicit clinic medical approval before publishing.
  - Development testimonial placeholders kept unpublished so no fabricated patient reviews appear live.
- **Complete Admin Dashboard (`/admin/login`):**
  - Protected routes with LocalStorage demo persistence (`Username: admin`, `Password: Mahavir@123`).
  - Full management for Homepage sections (order, visibility, content), Navigation, Doctors, About Clinic, Services, IV & Wellness, Programs, Clinic Locations, Gallery (with WebP compression & quota tracking), Testimonials, FAQs, Appointment Enquiries, Contact, Footer/Legal texts, Theme CSS variables, and JSON Backup/Restore/Reset.

---

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation & Local Development
```bash
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

### Production Build
```bash
npm run build
npm run preview
```

---

## Demo Admin Access

- **URL:** `/admin/login`
- **Username:** `admin`
- **Password:** `Mahavir@123`

> **Important Notice:** Authentication and enquiry storage operate strictly via browser `LocalStorage` for frontend demonstration purposes only. They do not transmit enquiries to clinic staff and are not production security controls.
# Mahavir-web
