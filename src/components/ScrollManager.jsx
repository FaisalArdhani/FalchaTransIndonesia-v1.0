import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === '/' && location.state?.scrollTo) {
      const targetId = location.state.scrollTo;
      let frameId;
      let attempts = 0;

      const scrollWhenReady = () => {
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
          return;
        }

        attempts += 1;
        if (attempts < 240) {
          frameId = window.requestAnimationFrame(scrollWhenReady);
        }
      };

      frameId = window.requestAnimationFrame(scrollWhenReady);
      return () => window.cancelAnimationFrame(frameId);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.state]);

  return null;
}
