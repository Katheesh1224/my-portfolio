import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
export default function RouteScroll() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    let frame;
    if (hash) {
      let attempts = 0;
      const findTarget = () => {
        let id;
        try { id = decodeURIComponent(hash.slice(1)); } catch { return; }
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
        else if (++attempts < 20) frame = requestAnimationFrame(findTarget);
      };
      frame = requestAnimationFrame(findTarget);
    } else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);
  return null;
}
