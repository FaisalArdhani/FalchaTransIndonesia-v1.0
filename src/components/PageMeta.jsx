import { useEffect } from 'react';

const SITE_URL = 'https://falcha-trans.com';

function setMeta(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([name, value]) => {
    element.setAttribute(name, value);
  });
}

export function PageMeta({ title, description, path, image, noIndex = false }) {
  useEffect(() => {
    document.title = title;
    const canonicalUrl = new URL(path ?? window.location.pathname, SITE_URL).href;
    const imageUrl = image ? new URL(image, SITE_URL).href : undefined;

    setMeta('meta[name="description"]', { name: 'description', content: description });
    setMeta('meta[name="robots"]', {
      name: 'robots',
      content: noIndex ? 'noindex, follow' : 'index, follow, max-image-preview:large',
    });

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    setMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' });
    setMeta('meta[property="og:locale"]', { property: 'og:locale', content: 'id_ID' });
    setMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: 'Falcha Trans Indonesia' });
    setMeta('meta[property="og:title"]', { property: 'og:title', content: title });
    setMeta('meta[property="og:description"]', { property: 'og:description', content: description });
    setMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title });
    setMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description });
    setMeta('meta[name="twitter:card"]', {
      name: 'twitter:card',
      content: imageUrl ? 'summary_large_image' : 'summary',
    });
    if (imageUrl) {
      setMeta('meta[property="og:image"]', { property: 'og:image', content: imageUrl });
      setMeta('meta[property="og:image:alt"]', { property: 'og:image:alt', content: title });
      setMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: imageUrl });
    }
  }, [description, image, noIndex, path, title]);

  return null;
}
