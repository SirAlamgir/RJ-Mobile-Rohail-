import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Reusable ScrollToTop component that resets the scroll position to the top
 * whenever the route pathname changes.
 * Also resets any custom scrollable containers if present.
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // 1. Reset standard window scroll position immediately
    try {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant'
      });
    } catch {
      window.scrollTo(0, 0);
    }

    // 2. Fallback for documentElement and body scroll
    if (document.documentElement) {
      document.documentElement.scrollTop = 0;
    }
    if (document.body) {
      document.body.scrollTop = 0;
    }

    // 3. Handle any custom scrollable containers if present in layouts
    const scrollContainers = document.querySelectorAll(
      '[data-scroll-container], main, .overflow-y-auto, .overflow-y-scroll'
    );
    scrollContainers.forEach((container) => {
      if (container && typeof container.scrollTop === 'number') {
        container.scrollTop = 0;
      }
    });
  }, [pathname]);

  return null;
};

export default ScrollToTop;
