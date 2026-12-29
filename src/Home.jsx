import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Clip from './Clip';
import FitText from './FitText';
import Timeline from './Timeline';
import { img, motion, PORTRAIT, projects, quotes, reelCues, stills } from './data';
import { isPhone, link, quiet, reducedMotion, useInView, useScroll } from './hooks';

const CLIPS = [['top', 'Intro'], ['reel', 'Showreel'], ['work', 'Motion'], ['stills', 'Stills'], ['about', 'About'], ['contact', 'Talk']];

function Reel() {
  const section = useRef(null);
  const screen = useRef(null);
  const video = useRef(null);
  const near = useInView(section, '600px');
  const seen = useInView(section);
  const [slug, setSlug] = useState(reelCues[0][1]);
  const project = projects.find((p) => p.slug === slug);

  // The frame grows from an inset window to its full size as you scroll into it.
  // Upright phones show the whole 16:9 picture, so it finishes growing sooner.
  useScroll(useCallback(() => {
    const r = section.current.getBoundingClientRect();
    const p = reducedMotion() ? 1 : Math.min(1, Math.max(0, (innerHeight - r.top) / Math.min(innerHeight, r.height * 1.4)));
    const e = p * p * (3 - 2 * p);
    screen.current.style.setProperty('--grow', `inset(${(1 - e) * 16}% ${(1 - e) * 24}% round ${(1 - e) * 28}px)`);
  }, []));

  useEffect(() => {
    if (seen && !quiet()) video.current?.play().catch(() => {});
    else video.current?.pause();
  }, [seen, near]);

  return (
    <section id="reel" ref={section}>
      <div className="screen" ref={screen}>
        <div className="picture">
          <img src="/media/reel.webp" alt="" />
          {near && (
            <video
              ref={video} src={isPhone() ? '/media/phone/reel.mp4' : '/media/reel.mp4'} muted loop playsInline
              preload={quiet() ? 'none' : 'auto'} controls={quiet()}
              onTimeUpdate={(e) => setSlug(reelCues.findLast(([t]) => e.currentTarget.currentTime >= t)[1])}
            />
          )}
        </div>
        <div className="caption">
          <h2>Showreel</h2>
          <a {...link(`/work/${slug}`)}>{project.title}: {project.kind} <ArrowRight size={20} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

/** Still project: moving across the cover flips through its artwork. */
function StillCard({ project }) {
  const [n, setN] = useState(0);
  const [awake, setAwake] = useState(false);
  const { gallery } = project;
  return (
    <a
      {...link(`/work/${project.slug}`)}
      draggable="false"
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setAwake(true); }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        setN(Math.min(gallery.length - 1, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * gallery.length))));
      }}
      onPointerLeave={() => setN(0)}
    >
      <div className="cover">
        {gallery.slice(0, awake ? undefined : 1).map((g, i) => (
          <img key={g} src={img(g, 900)} alt="" loading="lazy" draggable="false" className={i === n ? 'on' : ''} />
        ))}
      </div>
      <h3>{project.title}</h3>
      <p>{project.kind}, {project.year}</p>
    </a>
  );
}

export default function Home() {
  const portrait = useRef(null);
  useScroll(useCallback(() => {
    if (!reducedMotion()) portrait.current.style.translate = `0 ${Math.min(scrollY, innerHeight) * 0.18}px`;
  }, []));

  const [sheer, thor, counter, coke, intro, ...rest] = motion;
  return (
    <main>
      <section id="top" className="hero">
        <div className="portrait" ref={portrait}>
          <img src={img(PORTRAIT, 1200)} srcSet={`${img(PORTRAIT, 800)} 800w, ${img(PORTRAIT, 1200)} 1200w, ${img(PORTRAIT, 1800)} 1800w`} sizes="(max-width: 760px) 120vw, 62vw" alt="Portrait of Ankamah in an orange jacket" fetchPriority="high" />
        </div>
        <p className="role">Graphic and motion designer in Ghana</p>
        <p className="intro">I make brands move: 3D product films, animated adverts and the identities behind them. <a href="#contact">Available for work</a></p>
        <FitText text="Ankamah" />
      </section>

      <Reel />

      <section id="work" className="wrap">
        <h2 className="big">Motion</h2>
        <div className="features">
          <Clip project={sheer} className="full" />
          <Clip project={counter} className="side" />
          <div className="pair"><Clip project={thor} /><Clip project={intro} /></div>
          <Clip project={coke} className="full" />
        </div>
        <div className="more">{rest.map((p) => <Clip key={p.slug} project={p} />)}</div>
      </section>

      <section id="stills">
        <h2 className="big">Stills</h2>
        <div className="strip" tabIndex="0" role="region" aria-label="Still projects, scrolls sideways">
          {stills.map((p) => <StillCard key={p.slug} project={p} />)}
        </div>
      </section>

      <section id="about" className="wrap">
        <p className="statement">Over four years and more than ten clients, across fintech, health, food and hospitality.</p>
        <div className="services">
          <div><h3>Motion graphics and 3D</h3><p>I bring ideas to life through dynamic motion design, explainer videos, and 3D animations that capture attention and tell compelling stories.</p></div>
          <div><h3>Brand identity and strategy</h3><p>From logo design to full brand systems, I create cohesive identities that reflect your vision and resonate with your target audience.</p></div>
          <div><h3>Tools</h3><p>After Effects, Blender, Premiere Pro, Photoshop and Illustrator.</p></div>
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
