import { useEffect } from 'react';

const DEFAULT_TITLE = 'HSCAura — Free HSC Quiz, Practice & Leaderboard';
const DEFAULT_DESCRIPTION = 'HSCAura is a free HSC quiz and practice platform with adaptive AI, live battles, leaderboard, badges, and NeuraX AI assistant for competitive exam preparation.';
const BASE_URL = 'https://hscaura.vercel.app';

function setMeta(name, value) {
  let el = document.querySelector(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('name', name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

function setCanonical(url) {
  let el = document.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}

export default function useSEO({ title = DEFAULT_TITLE, description = DEFAULT_DESCRIPTION, path = '/' }) {
  const canonical = `${BASE_URL}${path}`;

  useEffect(() => {
    document.title = title;
    setMeta('description', description);
    setCanonical(canonical);
  }, [title, description, canonical]);
}
