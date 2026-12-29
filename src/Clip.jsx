import { useEffect, useRef } from 'react';
import { isPhone, link, quiet, useInView } from './hooks';

/** A project film. Loops while on screen; moving a mouse across it scrubs through the clip. */
export default function Clip({ project, className = '' }) {
  const box = useRef(null);
  const video = useRef(null);
  const bar = useRef(null);
  const near = useInView(box, '300px');
  const seen = useInView(box, '-10%');
  const scrubbing = useRef(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (seen && !scrubbing.current && !quiet()) v.play().catch(() => {});
    else v.pause();
  }, [seen, near]);

  const scrub = (e) => {
    const v = video.current;
    if (e.pointerType !== 'mouse' || !v?.duration) return;
    const r = box.current.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    scrubbing.current = true;
    v.pause();
    if (!v.seeking) v.currentTime = p * (v.duration - 0.05);
    bar.current.style.transform = `translateX(${p * r.width}px)`;
  };
  const release = () => {
    if (!scrubbing.current) return;
    scrubbing.current = false;
    if (!quiet()) video.current?.play().catch(() => {});
  };

  return (
    <a className={`clip ${className}`} {...link(`/work/${project.slug}`)}>
      <div className={`frame ${project.vertical ? 'tall' : ''}`} ref={box} onPointerMove={scrub} onPointerLeave={release}>
        <img src={project.poster} alt="" loading="lazy" />
        {near && <video ref={video} src={isPhone() ? project.phonePreview : project.preview} muted loop playsInline preload={quiet() ? 'none' : 'auto'} />}
        <b ref={bar} />
      </div>
      <h3>{project.title}</h3>
      <p>{project.kind}, {project.year}</p>
    </a>
  );
}
