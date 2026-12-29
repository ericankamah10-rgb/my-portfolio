import { useEffect, useLayoutEffect, useState } from 'react';

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** No autoplay for people who asked for less motion or switched on their phone's data saver. */
export const quiet = () => reducedMotion() || Boolean(navigator.connection?.saveData);

/** Phones (upright or sideways) get the lighter files in /media/phone. */
export const isPhone = () => window.matchMedia('(max-width: 600px), (max-height: 500px)').matches;

/** Client-side navigation with real addresses. Fires `routechange` so the app can play its wipe. */
export function go(to) {
  window.dispatchEvent(new CustomEvent('routechange', { detail: to }));
}

/** Click handler for internal <a> tags; leaves new-tab clicks alone. */
export const link = (to) => ({
  href: to,
  onClick: (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    go(to);
  },
});

/** Calls `fn` once per frame while the page is scrolling or resizing. */
export function useScroll(fn) {
  // Layout effect: its cleanup runs before the elements are removed, so no late frame can reach them.
  useLayoutEffect(() => {
    let id = 0;
    const run = () => { id = 0; fn(); };
    const ask = () => { if (!id) id = requestAnimationFrame(run); };
    ask();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
    };
  }, [fn]);
}

/** True while the element is on (or near) the screen. */
export function useInView(ref, rootMargin = '0px') {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { rootMargin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return seen;
}
