import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import Home from './Home';
import Project from './Project';
import FitText from './FitText';
import { CONTACT, projects } from './data';
import { link, reducedMotion } from './hooks';

const WIPE = 420; // ms, matches .wipe in index.css
const cleanPath = () => location.pathname.replace(/\/+$/, '') || '/';

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard blocked: the address is still a link */ }
  };
  return (
    <footer id="contact">
      <FitText as="h2" text="Let’s create" max={170} />
      <div className="reach">
        <p>Ready to bring your vision to life? Whether you’re looking for a brand redesign or a fresh digital experience, I’d love to collaborate.</p>
        <ul>
          <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <button onClick={copy} aria-label="Copy email address">{copied ? <Check size={18} /> : <Copy size={18} />}</button>
            <span role="status">{copied ? 'Copied' : ''}</span></li>
          <li><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></li>
          <li><a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        </ul>
      </div>
      <small>© {new Date().getFullYear()} Ankamah</small>
    </footer>
  );
}

export default function App() {
  const [path, setPath] = useState(cleanPath);
  const [wipe, setWipe] = useState('');
  const arrival = useRef(null); // where to land after a navigation: a #hash, a scroll position or the top

  useEffect(() => {
    history.scrollRestoration = 'manual';
    let timer;
    const swap = (change) => {
      if (reducedMotion()) { change(); return; }
      clearTimeout(timer);
      setWipe('in');
      timer = setTimeout(() => { change(); setWipe('out'); timer = setTimeout(() => setWipe(''), WIPE); }, WIPE);
    };
    const remember = () => history.replaceState({ y: scrollY }, '');
    const onRoute = (e) => {
      const url = new URL(e.detail, location.href);
      remember();
      const from = location.pathname;
      swap(() => {
        history.pushState(null, '', url);
        arrival.current = url.hash || 0;
        shown = cleanPath();
        setPath(shown);
        // Same page (for example the logo while already home): nothing re-renders, so scroll here.
        if (url.pathname === from && arrival.current !== null) {
          window.scrollTo({ top: 0, behavior: 'instant' });
          arrival.current = null;
        }
      });
    };
    let shown = cleanPath();
    const onPop = (e) => {
      const now = cleanPath();
      if (now === shown) {
        // Same page: a fresh #link is scrolled by the browser; Back returns to the saved spot.
        const y = e.state?.y ?? (location.hash ? null : 0);
        if (y !== null) window.scrollTo({ top: y, behavior: 'instant' });
        return;
      }
      shown = now;
      arrival.current = e.state?.y ?? (location.hash || 0);
      setPath(now);
    };
    // Keep the current scroll position in history so Back returns to the same place.
    let idle;
    const onScroll = () => { clearTimeout(idle); idle = setTimeout(remember, 150); };
    window.addEventListener('routechange', onRoute);
    window.addEventListener('popstate', onPop);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      clearTimeout(idle);
      window.removeEventListener('routechange', onRoute);
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const slug = path.match(/^\/work\/([^/]+)$/)?.[1];
  const project = projects.find((p) => p.slug === slug);

  useLayoutEffect(() => {
    document.title = project ? `${project.title}: ${project.kind} by Ankamah` : 'Ankamah, graphic and motion designer';
    const to = arrival.current ?? (location.hash || null);
    arrival.current = null;
    if (typeof to === 'string') document.querySelector(to)?.scrollIntoView({ behavior: 'instant' });
    else if (to !== null) window.scrollTo({ top: to, behavior: 'instant' });
  }, [path, project]);

  return (
    <>
      <header>
        <a className="logo" {...link('/')}>Ankamah.</a>
        <nav aria-label="Main">
          {project ? <a {...link(`/#${project.type === 'motion' ? 'work' : 'stills'}`)}>All work</a> : <a href="#work">Work</a>}
          <a className="cta" href="#contact">Let’s talk</a>
        </nav>
      </header>
      {project ? <Project key={project.slug} project={project} /> : <Home />}
      <Contact key={path} />
      <div className={`wipe ${wipe}`} aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ '--i': i }} />)}</div>
    </>
  );
}
