import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { useScroll } from './hooks';

const FPS = 24;
const pad = (n) => String(n).padStart(2, '0');

/** Phones: sections share the bar equally so each is wide enough to tap. Otherwise widths follow section length. */
const even = () => window.matchMedia('(max-width: 860px)').matches;

/** The page as a comp: each section is a clip, the playhead is your scroll position, and you can drag it. */
export default function Timeline({ clips }) {
  const track = useRef(null);
  const head = useRef(null);
  const code = useRef(null);
  const [spans, setSpans] = useState([]);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      const total = document.documentElement.scrollHeight - innerHeight;
      // A clip starts once its section reaches the middle of the screen.
      const tops = clips.map(([id]) => Math.min(total, document.getElementById(id).getBoundingClientRect().top + scrollY - innerHeight / 2));
      tops[0] = 0;
      const n = tops.length;
      setSpans(tops.map((t, i) => {
        const end = tops[i + 1] ?? total;
        return even() ? { top: t, end, left: i / n, width: 1 / n } : { top: t, end, left: t / total, width: (end - t) / total };
      }));
    };
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    return () => ro.disconnect();
  }, [clips]);

  useScroll(useCallback(() => {
    const total = document.documentElement.scrollHeight - innerHeight;
    const p = total > 0 ? Math.min(1, Math.max(0, scrollY / total)) : 0;
    const f = Math.round(p * 60 * FPS);
    code.current.textContent = `00:${pad(Math.floor(f / FPS / 60))}:${pad(Math.floor(f / FPS) % 60)}:${pad(f % FPS)}`;
    let now = 0;
    spans.forEach((s, i) => { if (scrollY >= s.top) now = i; });
    setActive(now);
    const s = spans[now];
    if (s) head.current.style.left = `${(s.left + s.width * Math.min(1, (scrollY - s.top) / Math.max(1, s.end - s.top))) * 100}%`;
  }, [spans]));

  // Click a clip to jump to its section; press and drag to scrub the page.
  const press = useRef(null);
  const dragged = useRef(false);
  const seek = (e) => {
    const r = track.current.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const s = spans.findLast((x) => p >= x.left) ?? spans[0];
    window.scrollTo({ top: s.top + ((p - s.left) / s.width) * (s.end - s.top), behavior: 'instant' });
  };

  return (
    <nav className="timeline" aria-label="Page timeline">
      <output ref={code} aria-hidden="true">00:00:00:00</output>
      <em aria-hidden="true">{clips[active][1]}</em>
      <div
        className="track"
        ref={track}
        onPointerDown={(e) => { if (e.button) return; press.current = e.clientX; dragged.current = false; }}
        onPointerMove={(e) => {
          if (press.current === null) return;
          if (!dragged.current) {
            if (Math.abs(e.clientX - press.current) < 4) return;
            dragged.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
          }
          seek(e);
        }}
        onPointerUp={() => { press.current = null; }}
        onPointerCancel={() => { press.current = null; }}
        onPointerLeave={() => { if (!dragged.current) press.current = null; }}
      >
        {spans.map((s, i) => (
          <a
            key={clips[i][0]}
            href={`#${clips[i][0]}`}
            draggable="false"
            aria-current={i === active ? 'true' : undefined}
            style={{ left: `${s.left * 100}%`, width: `${s.width * 100}%` }}
            onClick={(e) => { if (dragged.current) e.preventDefault(); }}
          >
            {clips[i][1]}
          </a>
        ))}
        <b ref={head} />
      </div>
    </nav>
  );
}
