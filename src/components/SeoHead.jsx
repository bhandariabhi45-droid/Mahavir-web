import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useWebsite } from '../context/WebsiteContext';
import { sanitizeImageSrc } from '../services/security';

const BASE_FALLBACK_ORIGIN = 'https://mahavirclinic.in';

function getSiteOrigin() {
  const envUrl = import.meta.env?.VITE_SITE_URL;
  if (envUrl) return envUrl.replace(/\/+$/, '');
  if (typeof window !== 'undefined' && window.location?.origin) {
    const { origin } = window.location;
    if (!origin.includes('localhost') && !origin.includes('127.0.0.1')) {
      return origin.replace(/\/+$/, '');
    }
  }
  return BASE_FALLBACK_ORIGIN;
}

function upsertMeta(selector, createAttrs, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(createAttrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Manages page title, meta description, canonical URL, Open Graph/Twitter cards,
 * robots directives, and page-specific Schema.org JSON-LD.
 */
export default function SeoHead({
  title,
  description,
  canonicalPath,
  noIndex = false,
  ogType = 'website',
  schema,
  breadcrumbs,
}) {
  const { settings } = useWebsite();
  const { pathname } = useLocation();

  useEffect(() => {
    const clinicTitle = settings?.clinicName || 'Mahavir Clinic';
    const resolvedTitle = title ? `${title} | ${clinicTitle}` : settings?.seoTitle || clinicTitle;
    const resolvedDesc = description || settings?.seoDescription || '';
    const origin = getSiteOrigin();
    const path = canonicalPath || pathname || '/';
    const canonicalUrl = `${origin}${path.startsWith('/') ? path : `/${path}`}`;
    const ogImagePath = sanitizeImageSrc('/assets/mahavir-logo.webp');
    const ogImageUrl = ogImagePath.startsWith('http') ? ogImagePath : `${origin}${ogImagePath}`;

    const effectiveNoIndex = Boolean(noIndex || pathname.startsWith('/admin'));

    document.title = resolvedTitle;

    upsertMeta('meta[name="description"]', { name: 'description' }, resolvedDesc);
    upsertMeta('meta[name="robots"]', { name: 'robots' }, effectiveNoIndex ? 'noindex, nofollow' : 'index, follow');
    upsertLink('canonical', canonicalUrl);

    upsertMeta('meta[property="og:type"]', { property: 'og:type' }, ogType);
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name' }, clinicTitle);
    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, resolvedTitle);
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, resolvedDesc);
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
    upsertMeta('meta[property="og:image"]', { property: 'og:image' }, ogImageUrl);

    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, resolvedTitle);
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, resolvedDesc);

    const scriptId = 'mahavir-page-jsonld';
    const existingScript = document.getElementById(scriptId);

    if (effectiveNoIndex) {
      if (existingScript) existingScript.remove();
      return;
    }

    const graph = [];
    graph.push({
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: resolvedTitle,
      description: resolvedDesc,
      isPartOf: { '@id': `${origin}/#website` },
    });

    if (Array.isArray(breadcrumbs) && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.label,
          item: `${origin}${crumb.to || path}`,
        })),
      });
    }

    if (Array.isArray(schema)) {
      graph.push(...schema.filter(Boolean));
    } else if (schema && typeof schema === 'object') {
      graph.push(schema);
    }

    const payload = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });

    let script = existingScript;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = payload;
  }, [title, description, canonicalPath, pathname, noIndex, ogType, schema, breadcrumbs, settings]);

  return null;
}
