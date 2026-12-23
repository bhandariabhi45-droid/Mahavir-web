import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_THEME_SETTINGS,
} from '../services/defaultData';
import {
  STORAGE_KEYS,
  getStorageStats,
  importWebsiteBackup,
  initializeAllStorage,
  resetAllWebsiteData,
  saveKey,
} from '../services/storage';

const WebsiteContext = createContext(null);

function applyThemeVariables(theme = DEFAULT_THEME_SETTINGS) {
  const root = document.documentElement;
  const merged = { ...DEFAULT_THEME_SETTINGS, ...theme };
  root.style.setProperty('--gold-primary', merged.primaryGold);
  root.style.setProperty('--gold-secondary', merged.secondaryGold);
  root.style.setProperty('--gold-light', merged.lightGold);
  root.style.setProperty('--radius-btn', merged.buttonRadius);
  root.style.setProperty('--font-display', merged.fontDisplay);
  root.style.setProperty('--font-body', merged.fontBody);

  if (merged.themeMode === 'dark') {
    root.setAttribute('data-theme-mode', 'dark');
    root.style.removeProperty('--bg-page');
    root.style.removeProperty('--bg-surface');
    root.style.removeProperty('--text-primary');
  } else {
    root.removeAttribute('data-theme-mode');
    root.style.setProperty('--bg-page', merged.backgroundPage);
    root.style.setProperty('--bg-surface', merged.surfaceColor);
    root.style.setProperty('--text-primary', merged.textColor);
  }
}

export function WebsiteProvider({ children }) {
  const [store, setStore] = useState(() => initializeAllStorage());
  const [storageStats, setStorageStats] = useState(() => getStorageStats());
  const [storageError, setStorageError] = useState(null);

  const settings = store[STORAGE_KEYS.SETTINGS];
  const homepage = store[STORAGE_KEYS.HOMEPAGE];
  const doctors = store[STORAGE_KEYS.DOCTORS];
  const services = store[STORAGE_KEYS.SERVICES];
  const wellness = store[STORAGE_KEYS.WELLNESS];
  const locations = store[STORAGE_KEYS.LOCATIONS];
  const gallery = store[STORAGE_KEYS.GALLERY];
  const testimonials = store[STORAGE_KEYS.TESTIMONIALS];
  const faqs = store[STORAGE_KEYS.FAQS];
  const enquiries = store[STORAGE_KEYS.ENQUIRIES];
  const programs = store[STORAGE_KEYS.PROGRAMS];
  const navigation = store[STORAGE_KEYS.NAVIGATION];
  const footer = store[STORAGE_KEYS.FOOTER];
  const about = store[STORAGE_KEYS.ABOUT];

  useEffect(() => {
    applyThemeVariables(settings?.theme);
  }, [settings?.theme]);

  // Cross-tab sync when previewing public pages while editing in Admin
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key && e.key.startsWith('mahavir_') && e.key !== STORAGE_KEYS.ADMIN_SESSION) {
        setStore(initializeAllStorage());
        setStorageStats(getStorageStats());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const persistSlice = useCallback((key, updater) => {
    let outcome = { ok: true };
    setStore((prev) => {
      const nextSlice = typeof updater === 'function' ? updater(prev[key]) : updater;
      const res = saveKey(key, nextSlice);
      if (!res.ok) {
        outcome = res;
        setStorageError(res.error);
        return prev;
      }
      setStorageError(null);
      return { ...prev, [key]: nextSlice };
    });
    setStorageStats(getStorageStats());
    return outcome;
  }, []);

  const updateSettings = (val) => persistSlice(STORAGE_KEYS.SETTINGS, val);
  const updateHomepage = (val) => persistSlice(STORAGE_KEYS.HOMEPAGE, val);
  const updateNavigation = (val) => persistSlice(STORAGE_KEYS.NAVIGATION, val);
  const updateFooter = (val) => persistSlice(STORAGE_KEYS.FOOTER, val);
  const updateAbout = (val) => persistSlice(STORAGE_KEYS.ABOUT, val);
  const saveDoctors = (val) => persistSlice(STORAGE_KEYS.DOCTORS, val);
  const saveServices = (val) => persistSlice(STORAGE_KEYS.SERVICES, val);
  const saveWellness = (val) => persistSlice(STORAGE_KEYS.WELLNESS, val);
  const saveLocations = (val) => persistSlice(STORAGE_KEYS.LOCATIONS, val);
  const saveGallery = (val) => persistSlice(STORAGE_KEYS.GALLERY, val);
  const saveTestimonials = (val) => persistSlice(STORAGE_KEYS.TESTIMONIALS, val);
  const saveFaqs = (val) => persistSlice(STORAGE_KEYS.FAQS, val);
  const savePrograms = (val) => persistSlice(STORAGE_KEYS.PROGRAMS, val);
  const saveEnquiries = (val) => persistSlice(STORAGE_KEYS.ENQUIRIES, val);

  // Sync branch <-> doctor/service assignments cleanly from either side
  const syncLocationsWithDoctor = (doctorRecord) => {
    const docId = doctorRecord.id;
    const branchIds = doctorRecord.assignedBranches || [];
    persistSlice(STORAGE_KEYS.LOCATIONS, (prevLocs) =>
      prevLocs.map((loc) => {
        const hasDoc = (loc.assignedDoctors || []).includes(docId);
        const shouldHave = branchIds.includes(loc.id);
        if (hasDoc === shouldHave) return loc;
        return {
          ...loc,
          assignedDoctors: shouldHave
            ? [...(loc.assignedDoctors || []), docId]
            : (loc.assignedDoctors || []).filter((id) => id !== docId),
        };
      })
    );
  };

  const syncDoctorsAndServicesWithLocation = (locationRecord) => {
    const locId = locationRecord.id;
    const docIds = locationRecord.assignedDoctors || [];
    const svcIds = locationRecord.availableServices || [];

    persistSlice(STORAGE_KEYS.DOCTORS, (prevDocs) =>
      prevDocs.map((doc) => {
        const hasLoc = (doc.assignedBranches || []).includes(locId);
        const shouldHave = docIds.includes(doc.id);
        if (hasLoc === shouldHave) return doc;
        return {
          ...doc,
          assignedBranches: shouldHave
            ? [...(doc.assignedBranches || []), locId]
            : (doc.assignedBranches || []).filter((id) => id !== locId),
        };
      })
    );

    persistSlice(STORAGE_KEYS.SERVICES, (prevSvcs) =>
      prevSvcs.map((svc) => {
        const hasLoc = (svc.assignedBranches || []).includes(locId);
        const shouldHave = svcIds.includes(svc.id);
        if (hasLoc === shouldHave) return svc;
        return {
          ...svc,
          assignedBranches: shouldHave
            ? [...(svc.assignedBranches || []), locId]
            : (svc.assignedBranches || []).filter((id) => id !== locId),
        };
      })
    );

    persistSlice(STORAGE_KEYS.WELLNESS, (prevWell) =>
      prevWell.map((item) => {
        const hasLoc = (item.assignedBranches || []).includes(locId);
        const shouldHave = svcIds.includes(item.id);
        if (hasLoc === shouldHave) return item;
        return {
          ...item,
          assignedBranches: shouldHave
            ? [...(item.assignedBranches || []), locId]
            : (item.assignedBranches || []).filter((id) => id !== locId),
        };
      })
    );
  };

  const addEnquiry = (enquiryData) => {
    const branch = locations.find((b) => b.id === enquiryData.branchId);
    const newEntry = {
      id: `enq-${Date.now()}`,
      ...enquiryData,
      branchName: branch ? branch.name : enquiryData.branchName || 'Selected Branch',
      status: 'New',
      adminNote: '',
      createdAt: new Date().toISOString(),
    };
    const res = persistSlice(STORAGE_KEYS.ENQUIRIES, (prev) => [newEntry, ...prev]);
    return { ...res, enquiry: newEntry };
  };

  const updateEnquiry = (id, patch) =>
    persistSlice(STORAGE_KEYS.ENQUIRIES, (prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );

  const deleteEnquiry = (id) =>
    persistSlice(STORAGE_KEYS.ENQUIRIES, (prev) => prev.filter((item) => item.id !== id));

  const resetToDemo = () => {
    const fresh = resetAllWebsiteData();
    setStore(fresh);
    setStorageStats(getStorageStats());
    setStorageError(null);
  };

  const importFromBackup = (payload) => {
    const res = importWebsiteBackup(payload);
    if (res.valid) {
      setStore(res.state);
      setStorageStats(getStorageStats());
      setStorageError(null);
    }
    return res;
  };

  const activeBranches = [...locations]
    .filter((l) => l.isActive)
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  const sortedBranches = [...locations].sort(
    (a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)
  );

  const publishedDoctors = [...doctors]
    .filter((d) => d.isPublished)
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  const publishedServices = [...services]
    .filter((s) => s.isPublished)
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  const publishedWellness = [...wellness]
    .filter((w) => w.isPublished && w.clinicApproved)
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  const publishedPrograms = [...programs]
    .filter((p) => p.isPublished)
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  const publishedTestimonials = testimonials.filter((t) => t.isPublished && t.isVerified);
  const publishedFaqs = [...faqs]
    .filter((f) => f.isPublished)
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  const getDoctorsForBranch = (branchId) => {
    const branch = locations.find((b) => b.id === branchId);
    const branchAssigned = branch?.assignedDoctors || [];
    return publishedDoctors.filter(
      (doc) => (doc.assignedBranches || []).includes(branchId) || branchAssigned.includes(doc.id)
    );
  };

  const getServicesForBranch = (branchId) => {
    const branch = locations.find((b) => b.id === branchId);
    const branchSvcs = branch?.availableServices || [];
    const regular = publishedServices.filter(
      (svc) => (svc.assignedBranches || []).includes(branchId) || branchSvcs.includes(svc.id)
    );
    const well = publishedWellness.filter(
      (w) => (w.assignedBranches || []).includes(branchId) || branchSvcs.includes(w.id)
    );
    return [...regular, ...well];
  };

  return (
    <WebsiteContext.Provider
      value={{
        settings,
        homepage,
        doctors,
        publishedDoctors,
        services,
        publishedServices,
        wellness,
        publishedWellness,
        locations,
        sortedBranches,
        activeBranches,
        gallery,
        testimonials,
        publishedTestimonials,
        faqs,
        publishedFaqs,
        enquiries,
        programs,
        publishedPrograms,
        navigation,
        footer,
        about,
        storageStats,
        storageError,
        clearStorageError: () => setStorageError(null),
        updateSettings,
        updateHomepage,
        updateNavigation,
        updateFooter,
        updateAbout,
        saveDoctors,
        saveServices,
        saveWellness,
        saveLocations,
        saveGallery,
        saveTestimonials,
        saveFaqs,
        savePrograms,
        saveEnquiries,
        syncLocationsWithDoctor,
        syncDoctorsAndServicesWithLocation,
        addEnquiry,
        updateEnquiry,
        deleteEnquiry,
        resetToDemo,
        importFromBackup,
        getDoctorsForBranch,
        getServicesForBranch,
      }}
    >
      {children}
    </WebsiteContext.Provider>
  );
}

export function useWebsite() {
  const ctx = useContext(WebsiteContext);
  if (!ctx) throw new Error('useWebsite must be used inside WebsiteProvider');
  return ctx;
}
