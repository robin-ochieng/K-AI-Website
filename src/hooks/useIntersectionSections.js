import { useEffect, useState } from 'react';

// Hook: tracks visibility of <section id="..."> elements and returns a Set of visible IDs
export default function useIntersectionSections({ threshold = 0.1, rootMargin = '0px 0px -20% 0px' } = {}) {
  const [visibleSections, setVisibleSections] = useState(() => new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setVisibleSections((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold, root: null, rootMargin }
    );

    const observeExisting = () => {
      document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));
      // mark any section already in viewport as visible immediately
      document.querySelectorAll('section[id]').forEach((section) => {
        const rect = section.getBoundingClientRect();
        const inView = rect.top < window.innerHeight * 0.9 && rect.bottom > 0;
        if (inView && section.id) {
          setVisibleSections((prev) => new Set(prev).add(section.id));
        }
      });
    };

    observeExisting();

    const mo = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === 1) {
            const el = node;
            if (el.matches && el.matches('section[id]')) observer.observe(el);
            if (el.querySelectorAll) {
              el.querySelectorAll('section[id]').forEach((sec) => observer.observe(sec));
            }
          }
        });
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mo.disconnect();
    };
  }, [threshold, rootMargin]);

  return visibleSections;
}
