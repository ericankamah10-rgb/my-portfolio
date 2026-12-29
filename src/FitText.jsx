import { useLayoutEffect, useRef, useState } from 'react';

/** One line of type sized to fill its container. Letters slide up once on arrival, then stay still. */
export default function FitText({ text, as = 'h1', max = 999 }) {
  const Tag = as;
  const ref = useRef(null);
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    let dead = false;
    const fit = () => {
      el.style.fontSize = '100px';
      const natural = el.firstElementChild.getBoundingClientRect().width;
      el.style.fontSize = `${Math.min(max, (el.clientWidth / natural) * 99)}px`;
    };
    const ro = new ResizeObserver(fit);
    document.fonts.load('800 100px "Archivo Variable"').finally(() => {
      if (dead) return;
      fit();
      ro.observe(el);
      setReady(true);
    });
    return () => { dead = true; ro.disconnect(); };
  }, [text, max]);

  return (
    <Tag ref={ref} className="fit" data-ready={ready || undefined} aria-label={text}>
      <span aria-hidden="true">{[...text].map((c, i) => <i key={i} style={{ '--i': i }}>{c === ' ' ? '\u00a0' : c}</i>)}</span>
    </Tag>
  );
}
