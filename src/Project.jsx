import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Play, X } from 'lucide-react';
import FitText from './FitText';
import { img, projects } from './data';
import { isPhone, link } from './hooks';

function Film({ project }) {
  const [on, setOn] = useState(false);
  return (
    <div className={`player ${project.vertical ? 'tall' : ''}`}>
      {on ? (
        <video src={isPhone() ? project.phoneFilm : project.film} poster={project.poster} controls autoPlay playsInline />
      ) : (
        <button onClick={() => setOn(true)}>
          <img src={project.poster} alt="" />
          <span><Play size={22} fill="currentColor" aria-hidden="true" /> Play film with sound</span>
        </button>
      )}
    </div>
  );
}

function Gallery({ items, title }) {
  const [open, setOpen] = useState(null);
  const dialog = useRef(null);
  useEffect(() => {
    if (open !== null && !dialog.current.open) dialog.current.showModal();
  }, [open]);
  const step = (d) => setOpen((n) => (n + d + items.length) % items.length);
  return (
    <>
      <div className={`gallery ${items.length === 1 ? 'single' : ''}`}>
        {items.map((it, i) => (
          <button key={it.small} onClick={() => setOpen(i)} aria-label={`Enlarge image ${i + 1} of ${items.length}`}>
            <img src={it.small} alt={`${title}, image ${i + 1}`} loading={i > 1 ? 'lazy' : 'eager'} />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}
        aria-label={`${title} images`}
      >
        {open !== null && <img src={items[open].large} alt={`${title}, image ${open + 1}`} />}
        <div>
          {items.length > 1 && <button onClick={() => step(-1)} aria-label="Previous image"><ArrowLeft /></button>}
          {items.length > 1 && <button onClick={() => step(1)} aria-label="Next image"><ArrowRight /></button>}
          <button onClick={() => dialog.current.close()} aria-label="Close"><X /></button>
        </div>
      </dialog>
    </>
  );
}

export default function Project({ project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const film = project.type === 'motion';
  const items = film
    ? [1, 2, 3].map((n) => ({ small: `/media/${project.media}-${n}.webp`, large: `/media/${project.media}-${n}.webp` }))
    : project.gallery.map((g) => ({ small: img(g, 1100), large: img(g, 2200) }));
  return (
    <main className="project wrap">
      <FitText text={project.title} max={260} />
      <div className="facts">
        <p>{project.description}</p>
        <dl>
          <div><dt>Work</dt><dd>{project.kind}</dd></div>
          <div><dt>Year</dt><dd>{project.year}</dd></div>
          {project.length && <div><dt>Length</dt><dd>{project.length}</dd></div>}
        </dl>
      </div>
      {film && <Film project={project} />}
      <Gallery items={items} title={project.title} />
      <a className="next" {...link(`/work/${next.slug}`)}>
        <span>Next project</span>
        <strong>{next.title} <ArrowRight aria-hidden="true" /></strong>
      </a>
    </main>
  );
}
