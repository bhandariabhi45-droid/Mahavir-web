import { useEffect } from 'react';
import { useWebsite } from '../context/WebsiteContext';

export default function SeoHead({ title, description }) {
  const { settings } = useWebsite();

  useEffect(() => {
    const clinicTitle = settings?.clinicName || 'Mahavir Clinic';
    document.title = title ? `${title} | ${clinicTitle}` : settings?.seoTitle || clinicTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        description || settings?.seoDescription || ''
      );
    }
  }, [title, description, settings]);

  return null;
}
