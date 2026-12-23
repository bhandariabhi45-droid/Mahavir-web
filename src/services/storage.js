import {
  DEFAULT_ABOUT,
  DEFAULT_DOCTORS,
  DEFAULT_ENQUIRIES,
  DEFAULT_FAQS,
  DEFAULT_FOOTER,
  DEFAULT_GALLERY,
  DEFAULT_HOMEPAGE,
  DEFAULT_LOCATIONS,
  DEFAULT_NAVIGATION,
  DEFAULT_PROGRAMS,
  DEFAULT_SERVICES,
  DEFAULT_TESTIMONIALS,
  DEFAULT_WEBSITE_SETTINGS,
  DEFAULT_WELLNESS,
} from './defaultData';
import { recordSecurityEvent, stripUnsafeKeys } from './security';

export const STORAGE_KEYS = {
  SETTINGS: 'mahavir_website_settings',
  HOMEPAGE: 'mahavir_homepage',
  DOCTORS: 'mahavir_doctors',
  SERVICES: 'mahavir_services',
  WELLNESS: 'mahavir_wellness',
  LOCATIONS: 'mahavir_locations',
  GALLERY: 'mahavir_gallery',
  TESTIMONIALS: 'mahavir_testimonials',
  FAQS: 'mahavir_faqs',
  ENQUIRIES: 'mahavir_enquiries',
  PROGRAMS: 'mahavir_programs',
  NAVIGATION: 'mahavir_navigation',
  FOOTER: 'mahavir_footer',
  ABOUT: 'mahavir_about',
  ADMIN_SESSION: 'mahavir_admin_session',
};

export const CONTENT_DEFAULTS = {
  [STORAGE_KEYS.SETTINGS]: DEFAULT_WEBSITE_SETTINGS,
  [STORAGE_KEYS.HOMEPAGE]: DEFAULT_HOMEPAGE,
  [STORAGE_KEYS.DOCTORS]: DEFAULT_DOCTORS,
  [STORAGE_KEYS.SERVICES]: DEFAULT_SERVICES,
  [STORAGE_KEYS.WELLNESS]: DEFAULT_WELLNESS,
  [STORAGE_KEYS.LOCATIONS]: DEFAULT_LOCATIONS,
  [STORAGE_KEYS.GALLERY]: DEFAULT_GALLERY,
  [STORAGE_KEYS.TESTIMONIALS]: DEFAULT_TESTIMONIALS,
  [STORAGE_KEYS.FAQS]: DEFAULT_FAQS,
  [STORAGE_KEYS.ENQUIRIES]: DEFAULT_ENQUIRIES,
  [STORAGE_KEYS.PROGRAMS]: DEFAULT_PROGRAMS,
  [STORAGE_KEYS.NAVIGATION]: DEFAULT_NAVIGATION,
  [STORAGE_KEYS.FOOTER]: DEFAULT_FOOTER,
  [STORAGE_KEYS.ABOUT]: DEFAULT_ABOUT,
};

export function safeParseJSON(raw, fallback) {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return parsed ? stripUnsafeKeys(parsed) : fallback;
  } catch (err) {
    console.warn('[Mahavir Storage] Failed to parse stored JSON, falling back to default:', err);
    return fallback;
  }
}

export function loadKey(key) {
  const fallback = structuredClone(CONTENT_DEFAULTS[key]);
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      window.localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return safeParseJSON(raw, fallback);
  } catch (err) {
    console.error(`[Mahavir Storage] Error reading ${key}:`, err);
    return fallback;
  }
}

export function saveKey(key, value) {
  try {
    const serialized = JSON.stringify(value);
    window.localStorage.setItem(key, serialized);
    return { ok: true, bytes: serialized.length };
  } catch (err) {
    const isQuota =
      err?.name === 'QuotaExceededError' ||
      err?.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
      err?.code === 22;
    return {
      ok: false,
      error: isQuota
        ? 'Browser LocalStorage quota exceeded. Remove large images or compress uploads before saving.'
        : 'Unable to save to LocalStorage.',
    };
  }
}

export function initializeAllStorage() {
  try {
    if (!window.localStorage.getItem('mahavir_cream_v2')) {
      const rawSettings = window.localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (rawSettings) {
        const parsed = safeParseJSON(rawSettings, null);
        if (parsed && parsed.theme && (parsed.theme.textColor === '#111111' || parsed.theme.backgroundPage === '#FAF8F2')) {
          parsed.theme = { ...DEFAULT_WEBSITE_SETTINGS.theme };
          saveKey(STORAGE_KEYS.SETTINGS, parsed);
        }
      }
      window.localStorage.setItem('mahavir_cream_v2', '1');
    }
    if (!window.localStorage.getItem('mahavir_hero_bg_v3')) {
      const rawHome = window.localStorage.getItem(STORAGE_KEYS.HOMEPAGE);
      if (rawHome) {
        const parsedHome = safeParseJSON(rawHome, null);
        if (parsedHome?.hero?.image && parsedHome.hero.image.includes('Ajay')) {
          parsedHome.hero.image = CONTENT_DEFAULTS[STORAGE_KEYS.HOMEPAGE].hero.image;
          saveKey(STORAGE_KEYS.HOMEPAGE, parsedHome);
        }
      }
      window.localStorage.setItem('mahavir_hero_bg_v3', '1');
    }
    if (!window.localStorage.getItem('mahavir_cursor_std_v4')) {
      const rawSettings = window.localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (rawSettings) {
        const parsed = safeParseJSON(rawSettings, null);
        if (parsed?.theme) {
          parsed.theme.enableBoneCursor = false;
          saveKey(STORAGE_KEYS.SETTINGS, parsed);
        }
      }
      window.localStorage.setItem('mahavir_cursor_std_v4', '1');
    }
    if (!window.localStorage.getItem('mahavir_nav_gallery_v5')) {
      const rawNav = window.localStorage.getItem(STORAGE_KEYS.NAVIGATION);
      if (rawNav) {
        const parsedNav = safeParseJSON(rawNav, null);
        if (parsedNav?.items) {
          parsedNav.items = parsedNav.items.filter((i) => i.id !== 'nav-gallery' && i.path !== '/gallery');
          saveKey(STORAGE_KEYS.NAVIGATION, parsedNav);
        }
      }
      const rawFooter = window.localStorage.getItem(STORAGE_KEYS.FOOTER);
      if (rawFooter) {
        const parsedFooter = safeParseJSON(rawFooter, null);
        if (parsedFooter?.quickLinks) {
          parsedFooter.quickLinks = parsedFooter.quickLinks.filter((q) => q.path !== '/gallery');
          saveKey(STORAGE_KEYS.FOOTER, parsedFooter);
        }
      }
      const rawHome = window.localStorage.getItem(STORAGE_KEYS.HOMEPAGE);
      if (rawHome) {
        const parsedHome = safeParseJSON(rawHome, null);
        if (parsedHome?.visibility) {
          parsedHome.visibility.gallery = false;
          saveKey(STORAGE_KEYS.HOMEPAGE, parsedHome);
        }
      }
      window.localStorage.setItem('mahavir_nav_gallery_v5', '1');
    }
    if (!window.localStorage.getItem('mahavir_doctor_label_v6')) {
      const rawNav = window.localStorage.getItem(STORAGE_KEYS.NAVIGATION);
      if (rawNav) {
        const parsedNav = safeParseJSON(rawNav, null);
        if (parsedNav?.items) {
          parsedNav.items = parsedNav.items.map((i) =>
            i.id === 'nav-doctors' || i.path === '/doctors' ? { ...i, label: 'Doctor' } : i
          );
          saveKey(STORAGE_KEYS.NAVIGATION, parsedNav);
        }
      }
      const rawFooter = window.localStorage.getItem(STORAGE_KEYS.FOOTER);
      if (rawFooter) {
        const parsedFooter = safeParseJSON(rawFooter, null);
        if (parsedFooter?.quickLinks) {
          parsedFooter.quickLinks = parsedFooter.quickLinks.map((q) =>
            q.path === '/doctors' ? { ...q, label: 'Doctor' } : q
          );
          saveKey(STORAGE_KEYS.FOOTER, parsedFooter);
        }
      }
      window.localStorage.setItem('mahavir_doctor_label_v6', '1');
    }
    if (!window.localStorage.getItem('mahavir_doctor_direct_v7')) {
      const rawNav = window.localStorage.getItem(STORAGE_KEYS.NAVIGATION);
      if (rawNav) {
        const parsedNav = safeParseJSON(rawNav, null);
        if (parsedNav?.items) {
          parsedNav.items = parsedNav.items.map((i) =>
            i.id === 'nav-doctors' || i.path === '/doctors'
              ? { ...i, label: 'Doctor', path: '/doctors/dr-ajay-rathod' }
              : i
          );
          saveKey(STORAGE_KEYS.NAVIGATION, parsedNav);
        }
      }
      const rawFooter = window.localStorage.getItem(STORAGE_KEYS.FOOTER);
      if (rawFooter) {
        const parsedFooter = safeParseJSON(rawFooter, null);
        if (parsedFooter?.quickLinks) {
          parsedFooter.quickLinks = parsedFooter.quickLinks.map((q) =>
            q.path === '/doctors'
              ? { ...q, label: 'Doctor', path: '/doctors/dr-ajay-rathod' }
              : q
          );
          saveKey(STORAGE_KEYS.FOOTER, parsedFooter);
        }
      }
      window.localStorage.setItem('mahavir_doctor_direct_v7', '1');
    }
    if (!window.localStorage.getItem('mahavir_wellness_images_v8')) {
      const rawWellness = window.localStorage.getItem(STORAGE_KEYS.WELLNESS);
      if (rawWellness) {
        const parsedWellness = safeParseJSON(rawWellness, null);
        const defaultsById = Object.fromEntries(
          (CONTENT_DEFAULTS[STORAGE_KEYS.WELLNESS] || []).map((item) => [item.id, item])
        );
        if (Array.isArray(parsedWellness)) {
          const updatedWellness = parsedWellness.map((item) => {
            const def = defaultsById[item.id];
            if (!def) return item;
            return {
              ...item,
              image: item.image || def.image,
              icon: !item.icon || item.icon === 'Bone' ? def.icon : item.icon,
            };
          });
          saveKey(STORAGE_KEYS.WELLNESS, updatedWellness);
        }
      }
      window.localStorage.setItem('mahavir_wellness_images_v8', '1');
    }
    if (!window.localStorage.getItem('mahavir_footer_copyright_v9')) {
      const rawFooter = window.localStorage.getItem(STORAGE_KEYS.FOOTER);
      if (rawFooter) {
        const parsedFooter = safeParseJSON(rawFooter, null);
        if (parsedFooter?.copyrightText) {
          parsedFooter.copyrightText = parsedFooter.copyrightText
            .replace(/\s*Frontend demonstration build\.?/gi, '')
            .trim();
          saveKey(STORAGE_KEYS.FOOTER, parsedFooter);
        }
      }
      window.localStorage.setItem('mahavir_footer_copyright_v9', '1');
    }
    if (!window.localStorage.getItem('mahavir_branches_real_v10')) {
      const rawLocs = window.localStorage.getItem(STORAGE_KEYS.LOCATIONS);
      const defaultsById = Object.fromEntries(
        (CONTENT_DEFAULTS[STORAGE_KEYS.LOCATIONS] || []).map((loc) => [loc.id, loc])
      );
      if (rawLocs) {
        const parsedLocs = safeParseJSON(rawLocs, null);
        if (Array.isArray(parsedLocs)) {
          const updatedLocs = parsedLocs.map((loc) => {
            const def = defaultsById[loc.id];
            if (!def) return loc;
            return {
              ...def,
              phone: loc.phone || def.phone,
              whatsapp: loc.whatsapp || def.whatsapp,
              email: loc.email || def.email,
              images: Array.isArray(loc.images) && loc.images.length > 0 ? loc.images : def.images,
              availableServices:
                Array.isArray(loc.availableServices) && loc.availableServices.length > 0
                  ? loc.availableServices
                  : def.availableServices,
              assignedDoctors:
                Array.isArray(loc.assignedDoctors) && loc.assignedDoctors.length > 0
                  ? loc.assignedDoctors
                  : def.assignedDoctors,
            };
          });
          saveKey(STORAGE_KEYS.LOCATIONS, updatedLocs);
        }
      }
      const rawSettings = window.localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (rawSettings) {
        const parsedSettings = safeParseJSON(rawSettings, null);
        if (parsedSettings && /demo branches/i.test(parsedSettings.contactNotice || '')) {
          parsedSettings.contactNotice = CONTENT_DEFAULTS[STORAGE_KEYS.SETTINGS].contactNotice;
          saveKey(STORAGE_KEYS.SETTINGS, parsedSettings);
        }
      }
      window.localStorage.setItem('mahavir_branches_real_v10', '1');
    }
    if (!window.localStorage.getItem('mahavir_about_plaque_v12')) {
      const rawAbout = window.localStorage.getItem(STORAGE_KEYS.ABOUT);
      const targetImage = CONTENT_DEFAULTS[STORAGE_KEYS.ABOUT].image;
      const oldDoctorImg = CONTENT_DEFAULTS[STORAGE_KEYS.DOCTORS]?.[0]?.photo;
      if (rawAbout) {
        const parsedAbout = safeParseJSON(rawAbout, null);
        const curImg = parsedAbout?.image || '';
        const isLegacyDefault =
          !curImg ||
          curImg === oldDoctorImg ||
          (!curImg.startsWith('data:') && /Ajay.*Rathod|doctor\.webp/i.test(curImg));
        if (parsedAbout && isLegacyDefault) {
          parsedAbout.image = targetImage;
          saveKey(STORAGE_KEYS.ABOUT, parsedAbout);
        }
      }
      window.localStorage.setItem('mahavir_about_plaque_v12', '1');
    }
    if (!window.localStorage.getItem('mahavir_byculla_address_v13')) {
      const rawLocs = window.localStorage.getItem(STORAGE_KEYS.LOCATIONS);
      const defByculla = (CONTENT_DEFAULTS[STORAGE_KEYS.LOCATIONS] || []).find(
        (loc) => loc.id === 'branch-2'
      );
      if (rawLocs && defByculla) {
        const parsedLocs = safeParseJSON(rawLocs, null);
        if (Array.isArray(parsedLocs)) {
          const updatedLocs = parsedLocs.map((loc) => {
            if (loc.id !== 'branch-2') return loc;
            const isLegacyAddress =
              !loc.address || /^Byculla,\s*Mumbai,\s*Maharashtra$/i.test(loc.address.trim());
            if (!isLegacyAddress) return loc;
            return {
              ...loc,
              address: defByculla.address,
              area: defByculla.area,
              city: defByculla.city,
              googleMapsEmbedUrl: defByculla.googleMapsEmbedUrl,
              googleMapsDirectionsUrl: defByculla.googleMapsDirectionsUrl,
              notes: defByculla.notes,
            };
          });
          saveKey(STORAGE_KEYS.LOCATIONS, updatedLocs);
        }
      }
      window.localStorage.setItem('mahavir_byculla_address_v13', '1');
    }
    if (!window.localStorage.getItem('mahavir_aeo_faq_v15')) {
      const rawFaqs = window.localStorage.getItem(STORAGE_KEYS.FAQS);
      const faqById = Object.fromEntries(
        (CONTENT_DEFAULTS[STORAGE_KEYS.FAQS] || []).map((f) => [f.id, f])
      );
      if (rawFaqs) {
        const parsedFaqs = safeParseJSON(rawFaqs, null);
        if (Array.isArray(parsedFaqs)) {
          const updatedFaqs = parsedFaqs.map((f) => {
            const def = faqById[f.id];
            if (!def) return f;
            if (f.id === 'faq-1' && /frontend demo stores enquiries/i.test(f.answer || '')) {
              return { ...f, answer: def.answer };
            }
            if (f.id === 'faq-2' && /as soon as confirmed/i.test(f.answer || '')) {
              return { ...f, answer: def.answer };
            }
            return f;
          });
          saveKey(STORAGE_KEYS.FAQS, updatedFaqs);
        }
      }
      window.localStorage.setItem('mahavir_aeo_faq_v15', '1');
    }
  } catch {
    // Ignore migration errors
  }

  const state = {};
  Object.keys(CONTENT_DEFAULTS).forEach((key) => {
    state[key] = loadKey(key);
  });
  return state;
}

export function getStorageStats() {
  let mahavirBytes = 0;
  let totalBytes = 0;
  const breakdown = {};
  try {
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const k = window.localStorage.key(i);
      const v = window.localStorage.getItem(k) || '';
      const bytes = (k.length + v.length) * 2;
      totalBytes += bytes;
      if (k.startsWith('mahavir_')) {
        mahavirBytes += bytes;
        breakdown[k] = bytes;
      }
    }
  } catch {
    // Ignore storage read blocks
  }
  const estimatedQuotaBytes = 5 * 1024 * 1024;
  const percentUsed = Math.min(100, Math.round((totalBytes / estimatedQuotaBytes) * 100));
  return {
    mahavirKB: Math.round(mahavirBytes / 1024),
    totalKB: Math.round(totalBytes / 1024),
    quotaKB: Math.round(estimatedQuotaBytes / 1024),
    percentUsed,
    isNearLimit: percentUsed >= 75,
    breakdown,
  };
}

export function exportWebsiteBackup() {
  const data = {};
  Object.keys(CONTENT_DEFAULTS).forEach((key) => {
    data[key] = loadKey(key);
  });
  return {
    app: 'Mahavir Clinic Frontend CMS',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    data,
  };
}

export function validateBackupPayload(payload) {
  if (!payload || typeof payload !== 'object' || !payload.data || typeof payload.data !== 'object') {
    return { valid: false, error: 'Invalid backup file format. Expected { data: { ... } }.' };
  }
  const sanitizedData = stripUnsafeKeys(payload.data);
  const recognizedKeys = Object.keys(CONTENT_DEFAULTS).filter((k) => k in sanitizedData);
  if (recognizedKeys.length === 0) {
    return { valid: false, error: 'No recognized Mahavir Clinic content keys found in backup JSON.' };
  }
  const arrayKeys = [
    STORAGE_KEYS.DOCTORS,
    STORAGE_KEYS.SERVICES,
    STORAGE_KEYS.WELLNESS,
    STORAGE_KEYS.LOCATIONS,
    STORAGE_KEYS.GALLERY,
    STORAGE_KEYS.TESTIMONIALS,
    STORAGE_KEYS.FAQS,
    STORAGE_KEYS.ENQUIRIES,
    STORAGE_KEYS.PROGRAMS,
  ];
  for (const k of arrayKeys) {
    if (k in sanitizedData && !Array.isArray(sanitizedData[k])) {
      return { valid: false, error: `Invalid format for key "${k}". Expected an array.` };
    }
  }
  return { valid: true, keysCount: recognizedKeys.length, sanitizedData };
}

export function importWebsiteBackup(payload) {
  const check = validateBackupPayload(payload);
  if (!check.valid) return check;
  const updated = {};
  for (const key of Object.keys(CONTENT_DEFAULTS)) {
    const nextValue = key in check.sanitizedData ? check.sanitizedData[key] : loadKey(key);
    const res = saveKey(key, nextValue);
    if (!res.ok) return { valid: false, error: res.error };
    updated[key] = nextValue;
  }
  recordSecurityEvent('BACKUP_IMPORT', `Imported ${check.keysCount} content keys.`);
  return { valid: true, state: updated };
}

export function resetAllWebsiteData() {
  const next = {};
  Object.keys(CONTENT_DEFAULTS).forEach((key) => {
    const fresh = structuredClone(CONTENT_DEFAULTS[key]);
    saveKey(key, fresh);
    next[key] = fresh;
  });
  recordSecurityEvent('DATA_RESET', 'Reset website content to default configuration.');
  return next;
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

const ALLOWED_IMAGE_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

export function processImageUpload(file, { maxDimension = 1200, maxKB = 450 } = {}) {
  return new Promise((resolve, reject) => {
    if (!file || !ALLOWED_IMAGE_MIME_TYPES.has(file.type)) {
      reject(new Error('Please select a valid raster image file (PNG, JPG, or WebP). SVG files are blocked for security.'));
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      reject(new Error('Image exceeds 6 MB limit. Choose a smaller photograph for browser LocalStorage.'));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid or corrupted image file.'));
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          const ratio = Math.min(maxDimension / width, maxDimension / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        let quality = 0.84;
        let dataUrl = canvas.toDataURL('image/webp', quality);
        while (dataUrl.length * 0.75 > maxKB * 1024 && quality > 0.42) {
          quality -= 0.1;
          dataUrl = canvas.toDataURL('image/webp', quality);
        }
        const approxKB = Math.round((dataUrl.length * 0.75) / 1024);
        resolve({
          dataUrl,
          approxKB,
          warning:
            approxKB > 350
              ? `Image stored at ${approxKB} KB. Keep gallery uploads lean to preserve LocalStorage space.`
              : null,
        });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
