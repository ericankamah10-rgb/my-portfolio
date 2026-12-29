import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Clip from './Clip';
import Timeline from './Timeline';
import { img, motion, PORTRAIT, projects, quotes, reelCues, stills } from './data';
import { isPhone, link, quiet, reducedMotion, useInView, useScroll } from './hooks';

const CLIPS = [['top', 'Intro'], ['reel', 'Showreel'], ['work', 'Films'], ['stills', 'Stills'], ['about', 'About'], ['contact', 'Talk']];

const TOOLS = [['Ps', 'Photoshop', '#31a8ff'], ['Ai', 'Illustrator', '#ff9a00'], ['Ae', 'After Effects', '#9999ff'], ['Pr', 'Premiere Pro', '#ea77ff'], ['Bl', 'Blender', '#f5792a']];

function Tools() {
  return (
    <div className="tools">
      {[0, 1, 2, 3].map((n) => (
        <ul key={n} aria-hidden={n > 0 || undefined}>
          {TOOLS.map(([short, name, color]) => <li key={name}><b style={{ background: color }} aria-hidden="true">{short}</b>{name}</li>)}
        </ul>
      ))}
    </div>
  );
}

const STRIP = 737 / 4445; // height / width of the lettering in /public/name.svg

/** The cue playing at time `t`: [start, project, where to look in the frame for the lettering (0 top, 1 bottom)]. */
const cueAt = (t) => reelCues.findLast(([start]) => t >= start) ?? reelCues[0];

/** The name as a window onto the showreel: it paints the reel's current frame, so the two always match. */
function Name({ box, reel, seen }) {
  const canvas = useRef(null);
  useEffect(() => {
    const v = reel.current;
    if (!seen || !v) return;
    const c = canvas.current;
    const ctx = c.getContext('2d');
    let id = 0;
    const paint = () => {
      id = requestAnimationFrame(paint);
      if (v.readyState < 2) return;
      const h = v.videoWidth * STRIP;
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(v, 0, (v.videoHeight - h) * cueAt(v.currentTime)[2], v.videoWidth, h, 0, 0, c.width, c.height);
      // Lift the shadows so dark scenes never swallow the letters.
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = '#5a544d';
      ctx.fillRect(0, 0, c.width, c.height);
    };
    paint();
    return () => cancelAnimationFrame(id);
  }, [reel, seen]);
  return (
    <h1 className="name" ref={box}>
      <span className="sr">Ankamah</span>
      <canvas ref={canvas} width="1280" height={Math.round(1280 * STRIP)} aria-hidden="true" />
    </h1>
  );
}

function Reel({ section, video, seen }) {
  const screen = useRef(null);
  const [slug, setSlug] = useState(reelCues[0][1]);
  const project = projects.find((p) => p.slug === slug);

  // The frame opens out to full width as it comes into view.
  useScroll(useCallback(() => {
    const r = section.current.getBoundingClientRect();
    const p = reducedMotion() ? 1 : Math.min(1, Math.max(0, (innerHeight - r.top) / Math.min(innerHeight * 0.8, r.height)));
    const e = 1 - (1 - p) ** 2;
    screen.current.style.setProperty('--grow', `inset(${(1 - e) * 10}% ${(1 - e) * 18}% round ${(1 - e) * 24}px)`);
  }, [section]));

  // Plays while either the lettering or the showreel is on screen.
  useEffect(() => {
    if (seen && !quiet()) video.current.play().catch(() => {});
    else video.current.pause();
  }, [seen, video]);

  return (
    <section id="reel" ref={section}>
      <div className="screen" ref={screen}>
        <div className="picture">
          <img src="/media/reel.webp" alt="" />
          <video
            ref={video} src={isPhone() ? '/media/phone/reel.mp4' : '/media/reel.mp4'} muted loop playsInline
            preload={quiet() ? 'none' : 'auto'} controls={quiet()}
            onTimeUpdate={(e) => setSlug(cueAt(e.currentTarget.currentTime)[1])}
          />
        </div>
        <div className="caption">
          <h2>Showreel</h2>
          <a {...link(`/work/${slug}`)}>{project.title}: {project.kind} <ArrowRight size={20} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

/** Two rows of artwork that slide past each other as you scroll. */
function Wall() {
  const box = useRef(null);
  useScroll(useCallback(() => {
    if (reducedMotion()) return;
    const r = box.current.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
    [...box.current.children].forEach((row, i) => {
      const spare = row.scrollWidth - innerWidth;
      row.style.transform = `translateX(${-spare * (i ? 1 - p : p)}px)`;
    });
  }, []));
  const art = stills.flatMap((p) => p.gallery.map((id, i) => ({ id, p, ratio: p.ratios?.[i] ?? 1 })));
  // Deal the artwork out alternately so each row mixes every client.
  const rows = [art.filter((_, i) => i % 2 === 0), art.filter((_, i) => i % 2)];
  return (
    <div className="wall" ref={box} aria-hidden="true">
      {rows.map((row, i) => (
        <div key={i}>
          {row.map(({ id, p, ratio }) => (
            <a key={id} {...link(`/work/${p.slug}`)} tabIndex="-1" draggable="false">
              <img src={img(id, 640)} alt="" loading="lazy" style={{ aspectRatio: ratio }} draggable="false" />
            </a>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const name = useRef(null);
  const section = useRef(null);
  const reel = useRef(null);
  const nameSeen = useInView(name);
  const reelSeen = useInView(section);

  const [sheer, thor, counter, coke, intro, ad, heart, food, burna] = motion;
  return (
    <main>
      <section id="top" className="hero">
        <div className="portrait">
          <img src={img(PORTRAIT, 1200)} srcSet={`${img(PORTRAIT, 800)} 800w, ${img(PORTRAIT, 1200)} 1200w, ${img(PORTRAIT, 1800)} 1800w`} sizes="(max-width: 860px) 130vw, 900px" alt="Portrait of Ankamah in an orange jacket" fetchPriority="high" />
        </div>
        <div className="role">
          <a className="badge" href="#contact"><i aria-hidden="true" />Available for Work</a>
          <p>Graphic and Motion Designer</p>
        </div>
        <div className="intro">
          <p>Hi, I’m <strong>Ankamah</strong> – a graphic and motion designer passionate about creating seamless digital experiences, dynamic animations, and visuals that connect and convert.</p>
          <a className="spin" href="#work" aria-label="See my works">
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <path id="ring" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" fill="none" />
              <text><textPath href="#ring" textLength="232">SEE MY WORKS • SEE MY WORKS • </textPath></text>
            </svg>
            <ArrowRight size={20} aria-hidden="true" />
          </a>
        </div>
        <Name box={name} reel={reel} seen={nameSeen} />
      </section>

      <Tools />

      <Reel section={section} video={reel} seen={nameSeen || reelSeen} />

      <section id="work" className="wrap">
        <h2 className="sr">Films</h2>
        <div className="grid">
          <Clip project={coke} className="wide" />
          <Clip project={counter} className="slim" />
          <Clip project={thor} className="half" />
          <Clip project={sheer} className="half" />
          <Clip project={intro} className="third" />
          <Clip project={food} className="third" />
          <Clip project={burna} className="third" />
          <Clip project={ad} className="half" />
          <Clip project={heart} className="half" />
        </div>
      </section>

      <section id="stills">
        <h2 className="sr">Stills</h2>
        <Wall />
        <ul className="index">
          {stills.map((p) => <li key={p.slug}><a {...link(`/work/${p.slug}`)}><strong>{p.title}</strong><span>{p.kind}</span></a></li>)}
        </ul>
      </section>

      <section id="about" className="wrap">
        <p className="statement">Over four years and more than ten clients, across fintech, health, food and hospitality.</p>
        <div className="services">
          <div><h3>Motion graphics and 3D</h3><p>I bring ideas to life through dynamic motion design, explainer videos, and 3D animations that capture attention and tell compelling stories.</p></div>
          <div><h3>Brand identity and strategy</h3><p>From logo design to full brand systems, I create cohesive identities that reflect your vision and resonate with your target audience.</p></div>
        </div>
        <div className="quotes">
          {quotes.map((q) => (
            <figure key={q.name}><blockquote>{q.text}</blockquote><figcaption>{q.name}<span>{q.role}</span></figcaption></figure>
          ))}
        </div>
      </section>
      <Timeline clips={CLIPS} />
    </main>
  );
}
