import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  Menu,
  X,
  ArrowRight,
  PlayCircle,
  PenTool,
  Play,
  ArrowLeft,
  Volume2,
  VolumeX,
  Maximize,
  User,
  Linkedin
} from 'lucide-react';

// Global custom animations and glassmorphism utilities preserved from original design
const styles = `
  @keyframes marquee {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  .animate-marquee-infinite {
    animation: marquee 20s linear infinite;
    display: flex;
    width: max-content;
  }
  .glass-nav {
    background: rgba(10, 10, 10, 0.7);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
  }
  html {
    scroll-behavior: smooth;
  }
  @keyframes blobPulse {
    0% { transform: scale(1) translate(0, 0); opacity: 0.3; }
    33% { transform: scale(1.1) translate(30px, -50px); opacity: 0.6; }
    66% { transform: scale(0.9) translate(-20px, 20px); opacity: 0.4; }
    100% { transform: scale(1) translate(0, 0); opacity: 0.3; }
  }
  .animate-pulse-slow {
    animation: blobPulse 15s infinite ease-in-out;
  }
`;

// Complete catalog of all portfolio works (Branding + Motion & 3D)
const allProjects = [
  {
    id: 14,
    title: "ThorAI",
    category: "BRANDING",
    year: "2026",
    thumbnailType: "image",
    thumbnail: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1795878628/Brand_Identity-01_bkkbbk.jpg",
    galleryLayout: "square-grid",
    gallery: [
      {
        type: 'image',
        url: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1795878628/Brand_Identity-01_bkkbbk.jpg",
        fullWidth: true
      }
    ],
    featured: true,
    description: "Creating a brand identity representative of ThorAI, a platform providing intelligent tools for businesses ranging from small-scale ventures to enterprise organizations. The visual system balances modern technological precision, clarity, and trust."
  },
  {
    id: 1,
    title: "CliniqueRN",
    category: "BRANDING",
    year: "2026",
    thumbnailType: "image",
    thumbnail: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1773704523/2_m1fqqh.jpg",
    galleryLayout: "square-grid",
    gallery: [
      { type: 'image', url: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1773704523/2_m1fqqh.jpg" },
      { type: 'image', url: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1773704505/Team_up_wsvo4n.jpg" },
      { type: 'image', url: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1773704329/NY_epodrw.jpg" },
      { type: 'image', url: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1773704330/1_gddv7v.jpg" }
    ],
    featured: true,
    description: "Brand identity for CliniqueRN, a premier NCLEX QBank tailored for nursing students. The designs prioritize a clean, trustworthy, and modern educational aesthetic. This gallery features core assets created for their brand rollout and student outreach."
  },
  {
    id: 2,
    title: "POD",
    category: "BRANDING",
    year: "2025",
    thumbnailType: "image",
    thumbnail: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1773703995/png_2_wqx3vu.png",
    galleryLayout: "square-grid",
    gallery: [
      { type: 'image', url: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1773703995/png_2_wqx3vu.png" },
      { type: 'image', url: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1773703929/1_smenmh.jpg" },
      { type: 'image', url: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1773703929/5_jhosuq.jpg" },
      { type: 'image', url: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1773703905/3_h4bcnb.jpg" }
    ],
    featured: true,
    description: "Brand identity system for POD. Focused on unconventional, bold typographic layouts and vibrant aesthetics. The collection features distinct design adaptations across various digital and promotional materials."
  },
  {
    id: 3,
    title: "Golden Bean Hotel",
    category: "BRANDING",
    year: "2024",
    thumbnailType: "image",
    thumbnail: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1773704067/room_kzua3e.jpg",
    galleryLayout: "square-grid",
    gallery: [
      { type: 'image', url: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1773704067/room_kzua3e.jpg" },
      { type: 'image', url: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1773704067/1_pttis5.jpg" },
      { type: 'image', url: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1773704066/5_sdnpqy.jpg" },
      { type: 'image', url: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1773704068/2_smngq5.jpg" },
      { type: 'image', url: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1773704120/1_rmdw0g.jpg" }
    ],
    featured: true,
    description: "Premium visual identity and promotional design for Golden Bean Hotel. The aesthetic reflects luxury, comfort, and top-tier hospitality. Showcasing 5 key promotional graphics designed for their digital presence and print campaigns."
  },
  {
    id: 4,
    title: "SSNIT Guesthouse",
    category: "BRANDING",
    year: "2023",
    thumbnailType: "image",
    thumbnail: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1773704160/1_aamdf6.jpg",
    galleryLayout: "square-grid",
    gallery: [
      { type: 'image', url: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1773704160/1_aamdf6.jpg", fullWidth: true },
      { type: 'image', url: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1773711508/467735637_961710495982064_7059807869236537969_n_uiuqg0.jpg" },
      { type: 'image', url: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1773711686/WhatsApp_Image_2026-03-17_at_1.40.56_AM_wpxkxe.jpg" },
      { type: 'image', url: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1773711499/EID_gq1boi.jpg" },
      { type: 'image', url: "https://res.cloudinary.com/dgqge5h7c/image/upload/v1773704191/Menu_2_w1ntcl.jpg" }
    ],
    featured: true,
    description: "Comprehensive branding and visual identity design for SSNIT Guesthouse. This project encompasses modernizing their core identity while maintaining their rich heritage. The gallery includes 5 key social media and print marketing deliverables designed for their rollout."
  },
  {
    id: 15,
    title: "ThorAI Commercial",
    category: "MOTION & 3D",
    year: "2026",
    thumbnailType: "video",
    thumbnail: "https://res.cloudinary.com/dgqge5h7c/video/upload/v1795870156/Final_Render_dirffr.mp4",
    galleryLayout: "landscape",
    gallery: [
      { type: 'video', url: "https://res.cloudinary.com/dgqge5h7c/video/upload/v1795870156/Final_Render_dirffr.mp4" }
    ],
    featured: true,
    description: "A flagship promotional motion graphics piece for ThorAI, showcasing how one intelligent workspace unifies customer conversations, payments, and order tracking across every sales channel for growing businesses."
  },
  {
    id: 13,
    title: "Counter Motion Graphics",
    category: "MOTION & 3D",
    year: "2026",
    thumbnailType: "video",
    thumbnail: "https://res.cloudinary.com/dgqge5h7c/video/upload/v1795870367/Counter_ntwikp.mp4",
    galleryLayout: "landscape",
    gallery: [
      { type: 'video', url: "https://res.cloudinary.com/dgqge5h7c/video/upload/v1795870367/Counter_ntwikp.mp4" }
    ],
    featured: true,
    description: "A sleek, kinetic counter motion graphics piece crafted with smooth easing, crisp typography, and polished visual pacing."
  },
  {
    id: 5,
    title: "CliniqueRN Ad",
    category: "MOTION & 3D",
    year: "2026",
    thumbnailType: "video",
    thumbnail: "https://res.cloudinary.com/dgqge5h7c/video/upload/v1773706989/Final_resized_ymay1d.mp4",
    galleryLayout: "landscape",
    gallery: [
      { type: 'video', url: "https://res.cloudinary.com/dgqge5h7c/video/upload/v1773706989/Final_resized_ymay1d.mp4" }
    ],
    featured: true,
    description: "A dynamic motion advertisement created for CliniqueRN, a premier NCLEX QBank platform tailored for nursing students. The animation was designed to engage users, highlight the platform's comprehensive study tools, and visually communicate the confidence that comes with thorough exam preparation."
  },
  {
    id: 6,
    title: "CliniqueRN YouTube Intro",
    category: "MOTION & 3D",
    year: "2026",
    thumbnailType: "video",
    thumbnail: "https://res.cloudinary.com/dgqge5h7c/video/upload/v1773706181/Logo_Intro_Video_tqx7nh.mp4",
    galleryLayout: "landscape",
    gallery: [
      { type: 'video', url: "https://res.cloudinary.com/dgqge5h7c/video/upload/v1773706181/Logo_Intro_Video_tqx7nh.mp4" }
    ],
    featured: false,
    description: "A sleek, dynamic YouTube channel intro sequence created for CliniqueRN. Designed to establish brand authority, capture viewer attention instantly, and set a professional tone for their educational content."
  },
  {
    id: 7,
    title: "Sheer Delight 3D Commercial",
    category: "MOTION & 3D",
    year: "2025",
    thumbnailType: "video",
    thumbnail: "https://res.cloudinary.com/dgqge5h7c/video/upload/v1773707803/Portfolio_hsl3bb.mp4",
    galleryLayout: "landscape",
    gallery: [
      { type: 'video', url: "https://res.cloudinary.com/dgqge5h7c/video/upload/v1773707803/Portfolio_hsl3bb.mp4" }
    ],
    featured: false,
    description: "A refreshing 3D commercial spot for Sheer Delight juice. This project focuses on vibrant lighting, dynamic camera movements, and photorealistic product rendering to maximize visual appetite appeal."
  },
  {
    id: 9,
    title: "CliniqueRN Edu: Heart Failure",
    category: "MOTION & 3D",
    year: "2026",
    thumbnailType: "video",
    thumbnail: "https://res.cloudinary.com/dgqge5h7c/video/upload/v1773706889/2_Waifu2x_1920X1080_Mp4_dl0xnv.mp4",
    galleryLayout: "landscape",
    gallery: [
      { type: 'video', url: "https://res.cloudinary.com/dgqge5h7c/video/upload/v1773706889/2_Waifu2x_1920X1080_Mp4_dl0xnv.mp4" }
    ],
    featured: false,
    description: "A detailed educational animation on Heart Failure for nursing students. The animation breaks down intricate cardiac mechanics into easy-to-understand, visually appealing segments to aid memory retention."
  },
  {
    id: 10,
    title: "Coca-Cola 3D Ad",
    category: "MOTION & 3D",
    year: "2024",
    thumbnailType: "video",
    thumbnail: "https://res.cloudinary.com/dgqge5h7c/video/upload/v1773707404/Coke-1_qx36sw.mp4",
    galleryLayout: "landscape",
    gallery: [
      { type: 'video', url: "https://res.cloudinary.com/dgqge5h7c/video/upload/v1773707404/Coke-1_qx36sw.mp4" }
    ],
    featured: false,
    description: "A conceptual 3D advertisement for Coca-Cola, highlighting product appeal through high-energy camera movements, detailed condensation texturing, and high-fidelity rendering."
  },
  {
    id: 11,
    title: "Foodie Joint Show Intro",
    category: "MOTION & 3D",
    year: "2024",
    thumbnailType: "video",
    thumbnail: "https://res.cloudinary.com/dgqge5h7c/video/upload/v1773541464/food_joint_y2chbf.mp4",
    galleryLayout: "landscape",
    gallery: [
      { type: 'video', url: "https://res.cloudinary.com/dgqge5h7c/video/upload/v1773541464/food_joint_y2chbf.mp4" }
    ],
    featured: false,
    description: "A vibrant, energetic show intro designed for Foodie Joint. Incorporates fast-paced transitions, bold kinetic typography, and mouth-watering visual cues to set the stage for culinary content."
  },
  {
    id: 12,
    title: "Nomination Motion Graphics",
    category: "MOTION & 3D",
    year: "2024",
    thumbnailType: "video",
    thumbnail: "https://res.cloudinary.com/dgqge5h7c/video/upload/v1773541474/BURNA_BOY_woefcl.mp4",
    galleryLayout: "landscape",
    gallery: [
      { type: 'video', url: "https://res.cloudinary.com/dgqge5h7c/video/upload/v1773541474/BURNA_BOY_woefcl.mp4" }
    ],
    featured: false,
    description: "High-energy award nomination motion graphics designed for broadcast and social media. Features dynamic text animations, sleek visual effects, and a premium award-show aesthetic."
  }
];

/**
 * Animated numeric counter triggered when scrolled into view.
 */
const Counter = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold: 0.5 });
    const current = ref.current;
    if (current) observer.observe(current);
    return () => { if (current) observer.unobserve(current); };
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let start = null;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }, [isVisible, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

/**
 * Scroll-reveal fade/slide animation wrapper.
 */
const FadeIn = ({ children, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08 }
    );
    const current = ref.current;
    if (current) observer.observe(current);
    return () => { if (current) observer.unobserve(current); };
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] w-full ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-24'
      }`}
    >
      {children}
    </div>
  );
};

export default function App() {
  // Only 'home' (with all works on the main page) and 'project' (case study detail view)
  const [currentView, setCurrentView] = useState('home');
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [introLoading, setIntroLoading] = useState(true);
  const [introVisible, setIntroVisible] = useState(true);
  const [lightboxMedia, setLightboxMedia] = useState(null);
  const [isShowreelMuted, setIsShowreelMuted] = useState(true);

  /**
   * Navigates between the main page (optionally scrolling to a section ID)
   * and an individual project detail view.
   */
  const navigateTo = (view, payload = null) => {
    try {
      setCurrentView(view);
      setIsMenuOpen(false);
      if (view === 'project') {
        setActiveProjectId(payload);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (typeof payload === 'string') {
        setTimeout(() => {
          const el = document.getElementById(payload);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (err) {
      console.error('Navigation error:', err);
    }
  };

  const scrollToContact = () => {
    setIsMenuOpen(false);
    setTimeout(() => {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // Lock body scroll when full-screen menu or media lightbox is open
  useEffect(() => {
    if (isMenuOpen || lightboxMedia) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMenuOpen, lightboxMedia]);

  // Intro curtain animation timer
  useEffect(() => {
    const revealTimer = setTimeout(() => setIntroLoading(false), 400);
    const cleanupTimer = setTimeout(() => setIntroVisible(false), 2000);
    return () => { clearTimeout(revealTimer); clearTimeout(cleanupTimer); };
  }, []);

  // Navbar glass background on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxMedia(null);
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Split projects into Motion Graphics (first) and Still Graphics (second)
  const motionProjects = allProjects.filter((p) => p.category === 'MOTION & 3D');
  const stillProjects = allProjects.filter((p) => p.category === 'BRANDING');

  const activeProjectDetails = allProjects.find((p) => p.id === activeProjectId);

  // Sync browser tab title with the active view
  useEffect(() => {
    if (currentView === 'project' && activeProjectDetails) {
      document.title = `${activeProjectDetails.title} — Ankamah | Graphic & Motion Designer`;
    } else {
      document.title = 'Ankamah — Graphic & Motion Designer';
    }
  }, [currentView, activeProjectDetails]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-orange-500 selection:text-black">
      {/* Intro Curtain Animation */}
      {introVisible && (
        <div className="fixed inset-0 z-[9999] flex pointer-events-none">
          {[...Array(5)].map((_, index) => (
            <div
              key={index}
              className={`flex-1 h-full bg-orange-500 transition-transform duration-[1200ms] ease-[cubic-bezier(0.85,0,0.15,1)] ${
                introLoading ? 'translate-y-0' : '-translate-y-full'
              }`}
              style={{ transitionDelay: introLoading ? '0ms' : `${index * 100}ms` }}
            />
          ))}
        </div>
      )}

      <style>{styles}</style>

      {/* Fixed Navigation Bar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          scrolled && !isMenuOpen
            ? 'glass-nav border-white/10 py-4'
            : 'bg-transparent border-transparent py-6'
        } px-6 md:px-12`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between relative z-50">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close Menu' : 'Open Menu'}
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:text-orange-500 hover:border-orange-500 transition-all"
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <button
              onClick={() => navigateTo('home')}
              className="text-2xl font-bold tracking-tighter hover:text-orange-500 transition-colors"
            >
              Ankamah.
            </button>
          </div>
          <div className="hidden md:flex items-center">
            <button
              onClick={scrollToContact}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                isMenuOpen
                  ? 'opacity-0 pointer-events-none'
                  : 'bg-orange-500 text-black hover:bg-orange-400'
              }`}
            >
              Let's Talk
            </button>
          </div>
          <div className="md:hidden">
            <button
              onClick={scrollToContact}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                isMenuOpen
                  ? 'opacity-0 pointer-events-none'
                  : 'bg-orange-500 text-black hover:bg-orange-400'
              }`}
            >
              Let's Talk
            </button>
          </div>
        </div>

        {/* Full-Screen Menu Overlay */}
        {isMenuOpen && (
          <div className="fixed inset-0 bg-[#0a0a0a]/98 backdrop-blur-3xl z-40 flex flex-col justify-center items-center gap-10 text-4xl md:text-6xl font-bold tracking-tighter">
            <button
              onClick={() => navigateTo('home', 'about')}
              className="hover:text-orange-500 transition-colors"
            >
              About
            </button>
            <button
              onClick={() => navigateTo('home', 'work')}
              className="hover:text-orange-500 transition-colors"
            >
              Work
            </button>
            <button
              onClick={scrollToContact}
              className="hover:text-orange-500 transition-colors text-orange-500"
            >
              Let's Talk
            </button>
            <a
              href="https://www.linkedin.com/in/eric-ankamah-09a3a2164"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex items-center justify-center w-16 h-16 rounded-full border border-white/20 text-gray-400 hover:text-orange-500 hover:border-orange-500 hover:bg-orange-500/10 transition-all"
            >
              <Linkedin size={28} />
            </a>
          </div>
        )}
      </nav>

      {/* =========================================================
          MAIN PAGE VIEW (Hero + Marquee + Showreel + Services + ALL WORKS + Stats + Endorsements)
      ========================================================== */}
      {currentView === 'home' && (
        <main className="animate-in fade-in duration-700">
          {/* Original Hero Section */}
          <section className="relative pt-32 md:pt-40 px-6 md:px-12 max-w-7xl mx-auto flex flex-col items-center min-h-[85vh] justify-center overflow-hidden">
            <div className="absolute top-16 md:top-20 left-1/2 -translate-x-[55%] lg:-translate-x-[60%] w-[140%] sm:w-[110%] md:w-[95%] lg:w-[80%] max-w-[900px] flex justify-center items-start z-10 pointer-events-none">
              <img
                src="https://res.cloudinary.com/dgqge5h7c/image/upload/v1797322833/jjj_aembov.png"
                alt="Ankamah"
                fetchPriority="high"
                loading="eager"
                className="w-full h-auto object-contain object-top origin-top drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
                style={{
                  WebkitMaskImage: 'linear-gradient(to bottom, black 65%, transparent 100%)',
                  maskImage: 'linear-gradient(to bottom, black 65%, transparent 100%)'
                }}
              />
            </div>

            <div className="relative z-30 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start max-w-7xl mx-auto w-full pb-32 md:pb-40 h-full">
              <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left z-30 pt-4 lg:pt-32">
                <div className="flex items-center gap-3 text-sm font-medium text-gray-300 bg-[#0a0a0a]/50 border border-white/10 px-4 py-2 rounded-full mb-6 backdrop-blur-md">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500"></span>
                  </span>
                  Available for Work
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter leading-tight max-w-[320px] drop-shadow-2xl">
                  Graphic and Motion Designer
                </h2>
              </div>

              <div className="order-1 lg:order-2 flex justify-center items-end relative w-full h-[300px] lg:h-auto lg:min-h-[550px] z-20 pointer-events-none"></div>

              <div className="order-3 lg:order-3 flex flex-col items-center lg:items-start text-center lg:text-left z-30 pt-4 lg:pt-32 lg:pl-8">
                <p className="text-gray-300 text-lg mb-8 font-light leading-relaxed max-w-[350px] drop-shadow-xl bg-[#0a0a0a]/20 backdrop-blur-sm p-4 rounded-2xl -ml-4">
                  Hi, I’m <span className="text-white font-bold">Ankamah</span> – a graphic and motion designer passionate about creating seamless digital experiences, dynamic animations, and visuals that connect and convert.
                </p>
                <button
                  onClick={() => navigateTo('home', 'work')}
                  className="relative flex items-center justify-center w-32 h-32 group mt-2 cursor-pointer outline-none"
                >
                  <div className="absolute inset-0 animate-[spin_10s_linear_infinite]">
                    <svg viewBox="0 0 100 100" className="w-full h-full fill-current text-gray-500 group-hover:text-orange-500 transition-colors">
                      <path id="circlePath" d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" fill="transparent" />
                      <text fontSize="8.5" letterSpacing="2.1" fontWeight="bold" className="uppercase">
                        <textPath href="#circlePath" startOffset="0%">See My Works • See My Works • </textPath>
                      </text>
                    </svg>
                  </div>
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-black group-hover:border-orange-500 transition-all">
                    <ArrowRight size={20} className="group-hover:rotate-45 transition-transform" />
                  </div>
                </button>
              </div>
            </div>

            <div className="absolute bottom-10 md:bottom-16 left-0 right-0 flex justify-center w-full z-40 pointer-events-none select-none">
              <h1 className="text-[26vw] md:text-[200px] lg:text-[240px] font-bold tracking-tighter leading-[0.75] text-white whitespace-nowrap drop-shadow-2xl">
                Ankamah
              </h1>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent z-30 pointer-events-none"></div>
          </section>

          {/* Software Marquee */}
          <div
            className="border-y border-white/10 py-6 overflow-hidden bg-white/[0.02] flex relative"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)'
            }}
          >
            <div className="animate-marquee-infinite opacity-50 hover:opacity-100 transition-opacity duration-700">
              {[1, 2, 3].map((set) => (
                <div key={set} className="flex gap-12 px-6 items-center w-max">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#31A8FF] rounded-md flex items-center justify-center text-[#001E36] font-bold text-sm shadow-[inset_0_0_0_1px_rgba(0,0,0,0.1)]">Ps</div>
                    <span className="text-2xl font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Photoshop</span>
                  </div>
                  <span className="text-gray-700">✦</span>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#FF9A00] rounded-md flex items-center justify-center text-[#330000] font-bold text-sm shadow-[inset_0_0_0_1px_rgba(0,0,0,0.1)]">Ai</div>
                    <span className="text-2xl font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Illustrator</span>
                  </div>
                  <span className="text-gray-700">✦</span>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#9999FF] rounded-md flex items-center justify-center text-[#00005B] font-bold text-sm shadow-[inset_0_0_0_1px_rgba(0,0,0,0.1)]">Ae</div>
                    <span className="text-2xl font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">After Effects</span>
                  </div>
                  <span className="text-gray-700">✦</span>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#EA77FF] rounded-md flex items-center justify-center text-[#2A002A] font-bold text-sm shadow-[inset_0_0_0_1px_rgba(0,0,0,0.1)]">Pr</div>
                    <span className="text-2xl font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Premiere Pro</span>
                  </div>
                  <span className="text-gray-700">✦</span>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#F5792A] rounded-md flex items-center justify-center shadow-[inset_0_0_0_1px_rgba(0,0,0,0.1)]">
                      <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-[#F5792A] rounded-full"></div>
                      </div>
                    </div>
                    <span className="text-2xl font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Blender</span>
                  </div>
                  <span className="text-gray-700">✦</span>
                </div>
              ))}
            </div>
          </div>

          {/* Showreel Section */}
          <section id="about" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
            <FadeIn>
              <div className="max-w-3xl mb-12 md:mb-16">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-6">
                  Bringing ideas to life through <span className="text-orange-500 italic">motion.</span>
                </h2>
              </div>
            </FadeIn>
            <FadeIn delay={200}>
              <div className="relative w-full aspect-video md:aspect-[21/9] rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-white/10 bg-black shadow-[0_0_80px_rgba(249,115,22,0.15)] group">
                <video
                  autoPlay
                  muted={isShowreelMuted}
                  loop
                  playsInline
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 group-hover:scale-105"
                  src="https://res.cloudinary.com/dgqge5h7c/video/upload/v1795870156/Final_Render_dirffr.mp4"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none"></div>
                <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 flex items-end justify-between w-[calc(100%-4rem)] md:w-[calc(100%-6rem)] z-10">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <button
                        onClick={() => setIsShowreelMuted(!isShowreelMuted)}
                        className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-black backdrop-blur-md hover:scale-110 transition-transform cursor-pointer shadow-[0_0_20px_rgba(249,115,22,0.5)] border-none outline-none"
                      >
                        {isShowreelMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                      </button>
                      <span
                        className="text-white font-bold tracking-widest uppercase text-xs md:text-sm drop-shadow-md cursor-pointer"
                        onClick={() => setIsShowreelMuted(!isShowreelMuted)}
                      >
                        {isShowreelMuted ? 'Unmute Showreel' : 'Mute Showreel'}
                      </span>
                    </div>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white drop-shadow-lg leading-none">
                      Motion in Action.
                    </h2>
                  </div>
                  <button
                    onClick={() => navigateTo('home', 'work')}
                    className="hidden md:flex items-center gap-2 text-white hover:text-orange-500 transition-colors font-medium border border-white/30 hover:border-orange-500 px-6 py-3 rounded-full backdrop-blur-md bg-black/40"
                  >
                    View All Projects <ArrowUpRight size={18} />
                  </button>
                </div>
              </div>
            </FadeIn>
          </section>

          {/* Services Section */}
          <section id="services" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/10 overflow-hidden">
            <FadeIn>
              <div className="mb-16 max-w-3xl">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">
                  Design Solutions That Elevate Your Brand
                </h2>
                <p className="text-gray-400 text-lg font-light">
                  From strategy to execution, I provide tailored design services that help brands stand out and create meaningful connections across all digital touchpoints.
                </p>
              </div>
            </FadeIn>
            <div className="space-y-0">
              <FadeIn delay={100}>
                <div className="border-t border-white/10 py-10 grid md:grid-cols-4 gap-4 md:gap-8 group hover:bg-orange-500/[0.03] transition-colors rounded-xl px-4 -mx-4 cursor-default">
                  <div className="text-gray-500 font-mono text-xl group-hover:text-orange-500/70 transition-colors duration-300">01</div>
                  <div className="md:col-span-3">
                    <div className="flex items-center gap-4 mb-4">
                      <PenTool className="text-gray-400 group-hover:text-orange-500 transition-colors duration-300" size={28} />
                      <h3 className="text-2xl md:text-3xl font-bold group-hover:text-orange-500 transition-colors duration-300">
                        Brand Identity &amp; Strategy
                      </h3>
                    </div>
                    <p className="text-gray-400 font-light text-lg max-w-2xl group-hover:text-gray-300 transition-colors duration-300">
                      From logo design to full brand systems, I create cohesive identities that reflect your vision and resonate with your target audience.
                    </p>
                  </div>
                </div>
              </FadeIn>
              <FadeIn delay={200}>
                <div className="border-t border-white/10 py-10 grid md:grid-cols-4 gap-4 md:gap-8 group hover:bg-orange-500/[0.03] transition-colors rounded-xl px-4 -mx-4 border-b cursor-default">
                  <div className="text-gray-500 font-mono text-xl group-hover:text-orange-500/70 transition-colors duration-300">02</div>
                  <div className="md:col-span-3">
                    <div className="flex items-center gap-4 mb-4">
                      <PlayCircle className="text-gray-400 group-hover:text-orange-500 transition-colors duration-300" size={28} />
                      <h3 className="text-2xl md:text-3xl font-bold group-hover:text-orange-500 transition-colors duration-300">
                        Motion Graphics &amp; 3D
                      </h3>
                    </div>
                    <p className="text-gray-400 font-light text-lg max-w-2xl group-hover:text-gray-300 transition-colors duration-300">
                      I bring ideas to life through dynamic motion design, explainer videos, and 3D animations that capture attention and tell compelling stories.
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </section>

          {/* =========================================================
              UNIFIED ALL WORKS DISPLAY ON THE MAIN PAGE
              Divided into two sections: Motion Graphics first,
              followed by Still Graphics.
          ========================================================== */}
          <section id="work" className="py-24 md:py-32 relative border-t border-white/10 bg-[#050505] overflow-hidden">
            {/* Ambient Orange Glow Background preserved from original work section */}
            <div className="absolute inset-0 w-full h-full z-0 pointer-events-none overflow-hidden">
              <div className="absolute top-[-5%] left-[-10%] w-[60vw] h-[60vw] bg-orange-600/30 blur-[150px] rounded-full mix-blend-screen animate-pulse-slow"></div>
              <div className="absolute bottom-[10%] right-[-10%] w-[70vw] h-[70vw] bg-orange-500/25 blur-[180px] rounded-full mix-blend-screen animate-pulse-slow" style={{ animationDelay: '3s' }}></div>
              <div className="absolute top-[35%] left-[20%] w-[50vw] h-[50vw] bg-orange-500/15 blur-[150px] rounded-full mix-blend-screen animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
            </div>

            <div className="px-6 md:px-12 max-w-7xl mx-auto relative z-10">
              {/* Section Intro + Quick Jump Links */}
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-16 md:mb-24">
                <FadeIn>
                  <div className="max-w-2xl">
                    <div className="text-orange-500 text-xs font-mono tracking-widest uppercase mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                      Selected Works ({allProjects.length})
                    </div>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-[1.1] text-white mb-5">
                      Crafting <span className="text-orange-500 italic font-serif font-medium">compelling</span> brand identities &amp; dynamic motion.
                    </h2>
                    <p className="text-gray-400 text-lg font-light">
                      Explore my motion graphics and still design works below. Select any project to view the full gallery.
                    </p>
                  </div>
                </FadeIn>

                {/* Quick Jump Buttons */}
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    onClick={() => navigateTo('home', 'motion-works')}
                    className="px-6 py-2.5 rounded-full text-sm font-bold tracking-wide transition-all duration-300 border cursor-pointer bg-orange-500 text-black border-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.4)] hover:bg-orange-400"
                  >
                    Motion Graphics ({motionProjects.length})
                  </button>
                  <button
                    onClick={() => navigateTo('home', 'still-works')}
                    className="px-6 py-2.5 rounded-full text-sm font-bold tracking-wide transition-all duration-300 border cursor-pointer bg-[#0a0a0a]/60 backdrop-blur-md text-gray-300 border-white/20 hover:border-orange-500 hover:text-orange-500"
                  >
                    Still Graphics ({stillProjects.length})
                  </button>
                </div>
              </div>

              {/* SECTION 01: MOTION GRAPHICS */}
              <div id="motion-works" className="scroll-mt-32 mb-24 md:mb-32">
                <FadeIn>
                  <div className="flex items-center gap-4 mb-10 pb-6 border-b border-white/10">
                    <span className="text-orange-500 font-mono text-sm tracking-widest">01</span>
                    <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-white">Motion Graphics</h3>
                    <span className="ml-auto text-xs font-mono uppercase tracking-widest text-gray-500">
                      {motionProjects.length} Projects
                    </span>
                  </div>
                </FadeIn>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                  {motionProjects.map((project, idx) => (
                    <FadeIn delay={(idx % 2) * 100} key={project.id}>
                      <div
                        onClick={() => navigateTo('project', project.id)}
                        className="group cursor-pointer flex flex-col h-full bg-[#0a0a0a]/90 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden hover:border-orange-500/60 hover:shadow-[0_0_45px_rgba(249,115,22,0.2)] transition-all duration-500"
                      >
                        <div className="w-full aspect-[4/3] bg-[#111] overflow-hidden relative">
                          <video
                            src={project.thumbnail}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>
                        <div className="p-8 flex flex-col flex-grow justify-between bg-white/[0.01]">
                          <div>
                            <div className="text-orange-500 text-xs font-mono tracking-widest mb-3 uppercase flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                              {project.category}
                            </div>
                            <h4 className="text-2xl md:text-3xl font-bold tracking-tight text-white group-hover:text-orange-50 transition-colors">
                              {project.title}
                            </h4>
                          </div>
                          <div className="flex items-center justify-between mt-8 border-t border-white/10 pt-6">
                            <span className="text-gray-500 font-mono text-sm">{project.year}</span>
                            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-orange-500 group-hover:border-orange-500 group-hover:text-black transition-all">
                              <ArrowUpRight size={18} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </div>

              {/* SECTION 02: STILL GRAPHICS */}
              <div id="still-works" className="scroll-mt-32">
                <FadeIn>
                  <div className="flex items-center gap-4 mb-10 pb-6 border-b border-white/10">
                    <span className="text-orange-500 font-mono text-sm tracking-widest">02</span>
                    <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-white">Still Graphics</h3>
                    <span className="ml-auto text-xs font-mono uppercase tracking-widest text-gray-500">
                      {stillProjects.length} Projects
                    </span>
                  </div>
                </FadeIn>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                  {stillProjects.map((project, idx) => (
                    <FadeIn delay={(idx % 2) * 100} key={project.id}>
                      <div
                        onClick={() => navigateTo('project', project.id)}
                        className="group cursor-pointer flex flex-col h-full bg-[#0a0a0a]/90 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden hover:border-orange-500/60 hover:shadow-[0_0_45px_rgba(249,115,22,0.2)] transition-all duration-500"
                      >
                        <div className="w-full aspect-[4/3] bg-[#111] overflow-hidden relative">
                          <img
                            src={project.thumbnail}
                            alt={project.title}
                            loading="lazy"
                            className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>
                        <div className="p-8 flex flex-col flex-grow justify-between bg-white/[0.01]">
                          <div>
                            <div className="text-orange-500 text-xs font-mono tracking-widest mb-3 uppercase flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                              {project.category}
                            </div>
                            <h4 className="text-2xl md:text-3xl font-bold tracking-tight text-white group-hover:text-orange-50 transition-colors">
                              {project.title}
                            </h4>
                          </div>
                          <div className="flex items-center justify-between mt-8 border-t border-white/10 pt-6">
                            <span className="text-gray-500 font-mono text-sm">{project.year}</span>
                            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-orange-500 group-hover:border-orange-500 group-hover:text-black transition-all">
                              <ArrowUpRight size={18} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Stats Counter Section */}
          <section className="py-20 border-y border-white/10 bg-white/[0.02] overflow-hidden">
            <FadeIn>
              <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 text-center">
                <div>
                  <div className="text-5xl font-bold mb-2 text-orange-500">
                    <Counter end={4} suffix="+" />
                  </div>
                  <div className="text-gray-400 text-sm uppercase tracking-wider font-medium">Years Experience</div>
                </div>
                <div>
                  <div className="text-5xl font-bold mb-2 text-orange-500">
                    <Counter end={10} suffix="+" />
                  </div>
                  <div className="text-gray-400 text-sm uppercase tracking-wider font-medium">Happy Clients</div>
                </div>
                <div>
                  <div className="text-5xl font-bold mb-2 text-orange-500">
                    <Counter end={20} suffix="+" />
                  </div>
                  <div className="text-gray-400 text-sm uppercase tracking-wider font-medium">Projects Done</div>
                </div>
              </div>
            </FadeIn>
          </section>

          {/* Collaborations & Endorsements */}
          <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
            <FadeIn>
              <div className="mb-16">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
                  Collaborations <br />&amp; Endorsements
                </h2>
                <p className="text-gray-400 text-lg font-light">
                  Hear from the leaders and visionaries I've had the privilege to work with.
                </p>
              </div>
            </FadeIn>
            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              <FadeIn delay={100}>
                <div className="p-8 border border-white/10 rounded-3xl bg-white/[0.02] flex flex-col justify-between h-full hover:border-orange-500/30 transition-colors">
                  <p className="text-lg font-light mb-8 leading-relaxed">
                    "Working with Ankamah on the visuals for SSNIT and SSNIT Guesthouse was an exceptional experience. His eye for detail and ability to translate our rich corporate heritage into modern, engaging designs is truly unmatched."
                  </p>
                  <div className="flex items-center gap-4 border-t border-white/10 pt-6 mt-auto">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-gray-700 to-gray-500 shrink-0 flex items-center justify-center text-white/80 shadow-inner">
                      <User size={20} />
                    </div>
                    <div>
                      <div className="font-bold">Mr. Lord Koramoah</div>
                      <div className="text-sm text-gray-500 line-clamp-2">Head of Corporate Affairs, SSNIT</div>
                    </div>
                  </div>
                </div>
              </FadeIn>
              <FadeIn delay={200}>
                <div className="p-8 border border-white/10 rounded-3xl bg-white/[0.02] flex flex-col justify-between h-full hover:border-orange-500/30 transition-colors">
                  <p className="text-lg font-light mb-8 leading-relaxed">
                    "Ankamah didn’t just design for us; he transformed our digital presence. His dynamic motion graphics and branding were directly responsible for skyrocketing our YouTube channel's growth and audience engagement numbers."
                  </p>
                  <div className="flex items-center gap-4 border-t border-white/10 pt-6 mt-auto">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-gray-600 to-gray-400 shrink-0 flex items-center justify-center text-white/80 shadow-inner">
                      <User size={20} />
                    </div>
                    <div>
                      <div className="font-bold">Mr. Bernard Botwey</div>
                      <div className="text-sm text-gray-500">CEO, CliniqueRN</div>
                    </div>
                  </div>
                </div>
              </FadeIn>
              <FadeIn delay={300}>
                <div className="p-8 border border-white/10 rounded-3xl bg-white/[0.02] flex flex-col justify-between h-full hover:border-orange-500/30 transition-colors">
                  <p className="text-lg font-light mb-8 leading-relaxed">
                    "In the fast-paced fintech space, standing out is critical. Ankamah delivered a bold, unconventional visual identity for POD that perfectly captured our vision and immediately resonated with our user base."
                  </p>
                  <div className="flex items-center gap-4 border-t border-white/10 pt-6 mt-auto">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-gray-800 to-gray-600 shrink-0 flex items-center justify-center text-white/80 shadow-inner">
                      <User size={20} />
                    </div>
                    <div>
                      <div className="font-bold">Mr. Sedinam</div>
                      <div className="text-sm text-gray-500">CEO, POD</div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </section>
        </main>
      )}

      {/* =========================================================
          INDIVIDUAL PROJECT DETAIL VIEW (Gallery & Lightbox)
      ========================================================== */}
      {currentView === 'project' && activeProjectDetails && (
        <main className="animate-in fade-in duration-700 min-h-screen pt-32 pb-32 px-6 md:px-12 max-w-7xl mx-auto">
          <FadeIn>
            <button
              onClick={() => navigateTo('home', 'work')}
              className="flex items-center gap-2 text-gray-400 hover:text-orange-500 transition-colors mb-12 group uppercase tracking-widest text-sm font-bold cursor-pointer"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Back to All Works
            </button>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-16 md:mb-24">
            <div className="lg:col-span-5 flex flex-col">
              <FadeIn delay={100}>
                <div className="text-orange-500 text-sm font-mono tracking-widest mb-4 uppercase flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                  {activeProjectDetails.category}
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-10">
                  {activeProjectDetails.title}
                </h1>
                <div className="grid grid-cols-2 gap-8">
                  <div className="border-t border-white/10 pt-6">
                    <h4 className="text-gray-500 text-xs tracking-widest uppercase mb-2">Role / Service</h4>
                    <p className="text-lg font-medium">{activeProjectDetails.category}</p>
                  </div>
                  <div className="border-t border-white/10 pt-6">
                    <h4 className="text-gray-500 text-xs tracking-widest uppercase mb-2">Year</h4>
                    <p className="text-lg font-medium">{activeProjectDetails.year}</p>
                  </div>
                </div>
              </FadeIn>
            </div>
            <div className="lg:col-span-7 lg:pt-12">
              <FadeIn delay={200}>
                <h3 className="text-2xl md:text-3xl font-medium leading-[1.4] tracking-tight text-white mb-6">
                  About the project
                </h3>
                <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed">
                  {activeProjectDetails.description}
                </p>
              </FadeIn>
            </div>
          </div>

          <FadeIn delay={300}>
            <div
              className={`grid gap-6 md:gap-8 ${
                activeProjectDetails.galleryLayout === 'square-grid'
                  ? 'grid-cols-1 md:grid-cols-2'
                  : 'grid-cols-1'
              }`}
            >
              {activeProjectDetails.gallery.map((media, idx) => (
                <div
                  key={idx}
                  onClick={() => setLightboxMedia(media)}
                  className={`group relative cursor-pointer w-full bg-[#111] overflow-hidden border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.5)] ${
                    media.fullWidth
                      ? 'md:col-span-2 rounded-[2rem]'
                      : activeProjectDetails.galleryLayout === 'landscape'
                      ? 'aspect-video rounded-[2rem]'
                      : 'aspect-square rounded-[2rem]'
                  }`}
                >
                  {media.type === 'video' ? (
                    <>
                      <video
                        src={media.url}
                        poster={media.url.replace(/\.mp4$/, '.jpg')}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="bg-orange-500 text-black px-6 py-3 rounded-full font-bold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-[0_0_30px_rgba(249,115,22,0.4)]">
                          <Play size={18} fill="currentColor" /> Play Full Video
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <img
                        src={media.url}
                        alt={`${activeProjectDetails.title} artwork ${idx + 1}`}
                        className={`w-full group-hover:scale-105 transition-transform duration-700 ${
                          media.fullWidth ? 'h-auto object-cover' : 'h-full object-cover'
                        }`}
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-6 py-3 rounded-full font-bold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                          <Maximize size={18} /> View Full Image
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={500}>
            <div className="mt-32 pt-16 border-t border-white/10 flex flex-col items-center text-center">
              <h3 className="text-3xl font-bold mb-8 tracking-tighter">
                Ready to start a similar project?
              </h3>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="mailto:ericankamah10@gmail.com"
                  target="_top"
                  className="bg-orange-500 text-black px-10 py-5 rounded-full font-bold text-lg hover:bg-orange-400 hover:scale-105 transition-all shadow-[0_0_30px_rgba(249,115,22,0.3)] inline-block"
                >
                  Let's discuss via Email
                </a>
                <a
                  href="tel:+233203745931"
                  className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-full font-bold text-lg hover:bg-white/20 hover:scale-105 transition-all inline-block"
                >
                  Call / Text Me
                </a>
              </div>
            </div>
          </FadeIn>
        </main>
      )}

      {/* Original Footer & Contact CTA */}
      <footer id="contact" className="pt-32 pb-12 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/10 mt-20 overflow-hidden">
        <FadeIn>
          <div className="bg-[#050505] border border-white/10 rounded-[3rem] relative overflow-hidden group hover:border-orange-500/50 transition-colors duration-700 min-h-[500px] md:min-h-[600px] flex items-end">
            <img
              src="https://res.cloudinary.com/dgqge5h7c/image/upload/v1773710950/me_s5ep21.jpg"
              alt="Eric Ankamah"
              className="absolute inset-0 w-full h-full object-cover object-top md:object-center group-hover:scale-105 transition-all duration-1000 grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 z-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/60 to-transparent pointer-events-none z-10 opacity-90 transition-opacity duration-700"></div>
            <div className="w-full p-8 md:p-12 lg:p-16 relative z-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
              <div className="text-left max-w-2xl">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter mb-4 text-white drop-shadow-lg">
                  Let's Create<br />Something Exceptional
                </h2>
                <p className="text-gray-300 text-base md:text-lg mb-0 font-light drop-shadow-md">
                  Ready to bring your vision to life? Whether you’re looking for a brand redesign or a fresh digital experience, I’d love to collaborate.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                <a
                  href="mailto:ericankamah10@gmail.com"
                  target="_top"
                  className="inline-flex items-center justify-center bg-orange-500 text-black px-8 py-4 rounded-full font-bold text-base md:text-lg hover:scale-105 hover:shadow-[0_0_40px_rgba(249,115,22,0.6)] transition-all"
                >
                  ericankamah10@gmail.com
                </a>
                <a
                  href="tel:+233203745931"
                  className="inline-flex items-center justify-center bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold text-base md:text-lg hover:bg-white/20 hover:scale-105 transition-all"
                >
                  (+233) 020 374 5931
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
        <div className="mt-20 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 font-light">
          <div>© 2026 Ankamah. All rights reserved.</div>
          <div className="flex gap-8 mt-6 md:mt-0">
            <a
              href="https://www.linkedin.com/in/eric-ankamah-09a3a2164"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-orange-500 transition-colors font-medium"
            >
              <Linkedin size={18} /> LinkedIn
            </a>
          </div>
        </div>
      </footer>

      {/* Full-Screen Media Lightbox */}
      {lightboxMedia && (
        <div
          onClick={() => setLightboxMedia(null)}
          className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 animate-in fade-in duration-300"
        >
          <button
            onClick={() => setLightboxMedia(null)}
            aria-label="Close Lightbox"
            className="absolute top-6 right-6 md:top-10 md:right-10 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-orange-500 hover:text-black hover:border-orange-500 transition-all z-50 shadow-2xl"
          >
            <X size={24} />
          </button>
          <div
            className="w-full h-full max-w-7xl mx-auto flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {lightboxMedia.type === 'video' ? (
              <video
                src={lightboxMedia.url}
                poster={lightboxMedia.url.replace(/\.mp4$/, '.jpg')}
                controls
                autoPlay
                className="max-w-full max-h-full object-contain rounded-xl shadow-[0_0_80px_rgba(0,0,0,0.8)]"
              />
            ) : (
              <img
                src={lightboxMedia.url}
                alt="Fullscreen view"
                className="max-w-full max-h-full object-contain rounded-xl shadow-[0_0_80px_rgba(0,0,0,0.8)]"
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
