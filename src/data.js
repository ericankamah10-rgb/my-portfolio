// Every project on the site. `slug` becomes the address: /work/<slug>
const R2 = 'https://pub-4061fa4fdfaf420e811f904bc1389f2f.r2.dev/';
const CLD_VIDEO = 'https://res.cloudinary.com/dgqge5h7c/video/upload/';
const CLD_IMAGE = 'https://res.cloudinary.com/dgqge5h7c/image/upload/';

/** Cloudinary image resized to `w` pixels, in the lightest format the browser accepts. */
export const img = (id, w) => `${CLD_IMAGE}c_limit,w_${w},f_auto,q_auto/${id}`;

export const PORTRAIT = 'v1797322833/jjj_aembov.png';

export const CONTACT = {
  email: 'ericankamah10@gmail.com',
  phone: '+233 20 374 5931',
  tel: '+233203745931',
  linkedin: 'https://www.linkedin.com/in/eric-ankamah-09a3a2164',
};

// Motion: `media` names the files in /public/media (<media>.mp4 preview, .webp poster, -1/-2/-3.webp frames)
export const motion = [
  {
    slug: 'sheer-delight', media: 'sheer', title: 'Sheer Delight', kind: '3D commercial', year: '2025', length: '23 sec',
    film: `${CLD_VIDEO}v1773707803/Portfolio_hsl3bb.mp4`,
    description: 'A refreshing 3D commercial spot for Sheer Delight juice. This project focuses on vibrant lighting, dynamic camera movements, and photorealistic product rendering to maximize visual appetite appeal.',
  },
  {
    slug: 'thorai-commercial', media: 'thor', title: 'ThorAI', kind: 'Commercial', year: '2026', length: '36 sec',
    film: `${R2}Final_Render_dirffr.mp4`,
    description: 'A flagship promotional motion graphics piece for ThorAI, showcasing how one intelligent workspace unifies customer conversations, payments, and order tracking across every sales channel for growing businesses.',
  },
  {
    slug: 'counter', media: 'counter', title: 'Counter', kind: 'Launch countdown', year: '2026', length: '14 sec', vertical: true,
    film: `${R2}Counter_ntwikp.mp4`,
    description: 'A sleek, kinetic counter motion graphics piece crafted with smooth easing, crisp typography, and polished visual pacing.',
  },
  {
    slug: 'coca-cola', media: 'coke', title: 'Coca-Cola', kind: '3D concept ad', year: '2024', length: '30 sec',
    film: `${R2}Coke-1_qx36sw.mp4`,
    description: 'A conceptual 3D advertisement for Coca-Cola, highlighting product appeal through high-energy camera movements, detailed condensation texturing, and high-fidelity rendering.',
  },
  {
    slug: 'cliniquern-intro', media: 'crnintro', title: 'CliniqueRN intro', kind: 'YouTube intro', year: '2026', length: '10 sec',
    film: `${CLD_VIDEO}v1773706181/Logo_Intro_Video_tqx7nh.mp4`,
    description: 'A sleek, dynamic YouTube channel intro sequence created for CliniqueRN. Designed to establish brand authority, capture viewer attention instantly, and set a professional tone for their educational content.',
  },
  {
    slug: 'cliniquern-ad', media: 'crnad', title: 'CliniqueRN ad', kind: 'Motion advert', year: '2026', length: '52 sec',
    film: `${CLD_VIDEO}v1773706989/Final_resized_ymay1d.mp4`,
    description: "A dynamic motion advertisement created for CliniqueRN, a premier NCLEX QBank platform tailored for nursing students. The animation was designed to engage users, highlight the platform's comprehensive study tools, and visually communicate the confidence that comes with thorough exam preparation.",
  },
  {
    slug: 'heart-failure', media: 'heart', title: 'Heart Failure', kind: 'Educational animation', year: '2026', length: '6 min 52 sec',
    film: `${CLD_VIDEO}v1773706889/2_Waifu2x_1920X1080_Mp4_dl0xnv.mp4`,
    description: 'A detailed educational animation on Heart Failure for nursing students. The animation breaks down intricate cardiac mechanics into easy-to-understand, visually appealing segments to aid memory retention.',
  },
  {
    slug: 'foodies-joint', media: 'food', title: 'Foodies Joint', kind: 'Show intro', year: '2024', length: '16 sec',
    film: `${R2}food_joint_y2chbf.mp4`,
    description: 'A vibrant, energetic show intro designed for Foodies Joint. Incorporates fast-paced transitions, bold kinetic typography, and mouth-watering visual cues to set the stage for culinary content.',
  },
  {
    slug: 'nomination', media: 'burna', title: 'Nomination', kind: 'Award graphics', year: '2024', length: '15 sec',
    film: `${R2}BURNA_BOY_woefcl.mp4`,
    description: 'High-energy award nomination motion graphics designed for broadcast and social media. Features dynamic text animations, sleek visual effects, and a premium award-show aesthetic.',
  },
].map((p) => ({ ...p, type: 'motion',
  poster: `/media/${p.media}.webp`, preview: `/media/${p.media}.mp4`,
  phonePreview: `/media/phone/${p.media}.mp4`,
  // Heart Failure runs almost seven minutes, so its full film stays on Cloudinary for every device.
  phoneFilm: p.media === 'heart' ? p.film : `/media/phone/${p.media}-film.mp4`,
}));

// Stills: `ratios` holds width / height for any artwork that isn't square
export const stills = [
  {
    slug: 'golden-bean-hotel', title: 'Golden Bean Hotel', kind: 'Hospitality campaign', year: '2024',
    gallery: ['v1773704067/room_kzua3e.jpg', 'v1773704067/1_pttis5.jpg', 'v1773704066/5_sdnpqy.jpg', 'v1773704068/2_smngq5.jpg'],
    // Hidden until the artwork is corrected (it reads "Consititution"): 'v1773704120/1_rmdw0g.jpg'
    description: 'Premium visual identity and promotional design for Golden Bean Hotel. The aesthetic reflects luxury, comfort, and top-tier hospitality. Showcasing key promotional graphics designed for their digital presence and print campaigns.',
  },
  {
    slug: 'pod', title: 'POD', kind: 'Brand identity', year: '2025',
    gallery: ['v1773703995/png_2_wqx3vu.png', 'v1773703929/1_smenmh.jpg', 'v1773703929/5_jhosuq.jpg', 'v1773703905/3_h4bcnb.jpg'],
    ratios: [2480 / 3508],
    description: 'Brand identity system for POD. Focused on unconventional, bold typographic layouts and vibrant aesthetics. The collection features distinct design adaptations across various digital and promotional materials.',
  },
  {
    slug: 'thorai-identity', title: 'ThorAI', kind: 'Brand identity', year: '2026',
    gallery: ['v1795878628/Brand_Identity-01_bkkbbk.jpg'], ratios: [3 / 4],
    description: 'Creating a brand identity representative of ThorAI, a platform providing intelligent tools for businesses ranging from small-scale ventures to enterprise organizations. The visual system balances modern technological precision, clarity, and trust.',
  },
  {
    slug: 'ssnit-guesthouse', title: 'SSNIT Guesthouse', kind: 'Hospitality branding', year: '2023',
    gallery: ['v1773704160/1_aamdf6.jpg', 'v1773711508/467735637_961710495982064_7059807869236537969_n_uiuqg0.jpg', 'v1773711686/WhatsApp_Image_2026-03-17_at_1.40.56_AM_wpxkxe.jpg', 'v1773711499/EID_gq1boi.jpg', 'v1773704191/Menu_2_w1ntcl.jpg'],
    ratios: [1440 / 570, 1, 1280 / 900, 1, 1748 / 2480],
    description: 'Comprehensive branding and visual identity design for SSNIT Guesthouse. This project encompasses modernizing their core identity while maintaining their rich heritage. The gallery includes 5 key social media and print marketing deliverables designed for their rollout.',
  },
  {
    slug: 'cliniquern-identity', title: 'CliniqueRN', kind: 'Brand identity', year: '2026',
    gallery: ['v1773704523/2_m1fqqh.jpg', 'v1773704505/Team_up_wsvo4n.jpg', 'v1773704329/NY_epodrw.jpg', 'v1773704330/1_gddv7v.jpg'],
    description: 'Brand identity for CliniqueRN, a premier NCLEX QBank tailored for nursing students. The designs prioritize a clean, trustworthy, and modern educational aesthetic. This gallery features core assets created for their brand rollout and student outreach.',
  },
].map((p) => ({ ...p, type: 'still' }));

export const projects = [...motion, ...stills];

// When each project appears in /media/reel.mp4 (seconds), and which part of the frame shows inside the
// lettering at the top of the page (0 = top, 1 = bottom). Keep in step with the edit.
export const reelCues = [
  [0, 'sheer-delight', 0.45], [3.6, 'counter', 0.24], [6.4, 'coca-cola', 0.6], [11.2, 'thorai-commercial', 0.37], [14.4, 'cliniquern-intro', 0.5],
  [17.2, 'heart-failure', 0.4], [18.8, 'foodies-joint', 0.4], [20.8, 'nomination', 0.32], [22.4, 'sheer-delight', 0.65],
];

export const quotes = [
  { text: 'Working with Ankamah on the visuals for SSNIT and SSNIT Guesthouse was an exceptional experience. His eye for detail and ability to translate our rich corporate heritage into modern, engaging designs is truly unmatched.', name: 'Mr. Lord Koramoah', role: 'Head of Corporate Affairs, SSNIT' },
  { text: 'Ankamah didn’t just design for us; he transformed our digital presence. His dynamic motion graphics and branding were directly responsible for skyrocketing our YouTube channel’s growth and audience engagement numbers.', name: 'Mr. Bernard Botwey', role: 'CEO, CliniqueRN' },
  { text: 'In the fast-paced fintech space, standing out is critical. Ankamah delivered a bold, unconventional visual identity for POD that perfectly captured our vision and immediately resonated with our user base.', name: 'Mr. Sedinam', role: 'CEO, POD' },
];
