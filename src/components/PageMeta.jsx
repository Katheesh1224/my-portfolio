import { useEffect } from 'react';
import { profile } from '../data/portfolio';
export default function PageMeta({ title, description, path }) {
  useEffect(() => {
    const fullTitle = `${title} | ${profile.name}`;
    document.title = fullTitle;
    const update = (attribute, key, content) => {
      let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
      if (!element) { element = document.createElement('meta'); element.setAttribute(attribute, key); document.head.appendChild(element); }
      element.setAttribute('content', content);
    };
    update('name', 'description', description);
    update('property', 'og:title', fullTitle); update('property', 'og:description', description);
    update('property', 'og:url', `${profile.canonicalBase}${path === '/' ? '' : path}`);
    update('name', 'twitter:title', fullTitle); update('name', 'twitter:description', description);
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = `${profile.canonicalBase}${path === '/' ? '' : path}`;
  }, [title, description, path]);
  return null;
}
