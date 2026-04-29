import { useEffect, useRef } from 'react';

/**
 * Wraps children and adds a scroll-triggered reveal on every child
 * that has the data-sr attribute.
 * Usage: wrap a section's card container in <ScrollReveal>
 */
export default function useScrollReveal(deps: unknown[] = []) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const targets = el.querySelectorAll<HTMLElement>('[data-sr]');
    targets.forEach((t) => t.classList.add('sr-hidden'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = el.dataset.srDelay ?? '0';
            setTimeout(() => {
              el.classList.remove('sr-hidden');
              el.classList.add('sr-visible');
            }, Number(delay));
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.12 },
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return containerRef;
}
