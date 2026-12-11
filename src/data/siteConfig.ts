export interface SlideDetail {
  id: string;
  sectionCode: string;
  headline: string;
  subheadline: string;
  bullets: string[];
  accentColor: string;
  badge?: string;
  preset: 'sn-emblem' | 'grid-card' | 'metrics' | 'showcase' | 'design-board' | 'video-reel' | 'feedback' | 'contact';
  imageUrl?: string;
  posterUrl?: string;
  driveFileId?: string;
  driveViewUrl?: string;
  videoFileName?: string;
}

export interface ProjectEntry {
  slug: string;
  pageNumber: string;
  title: string;
  shortTitle: string;
  info: string;
  roles: string[];
  accentColor: string;
  carouselColor: string;
  slides: SlideDetail[];
}

export interface MenuLinkItem {
  id: string;
  label: string;
  index: string;
  action:
    | 'landing'
    | 'carousel'
    | 'corridor'
    | 'castle'
    | 'finale'
    | 'page-0'
    | 'page-1'
    | 'page-2'
    | 'page-3'
    | 'page-4'
    | 'page-5'
    | 'page-6';
}

export interface SocialLinkItem {
  label: string;
  href: string;
}

export interface LandingConfig {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  scrollHint: string;
  pillars: { index: string; title: string; subtitle: string }[];
}

export interface EndingConfig {
  eyebrow: string;
  headline: string;
  bio: string;
  funFacts: string[];
}

export interface CastleConfig {
  eyebrow: string;
  headline: string;
  body: string;
  ctaLabel: string;
}

export interface FinaleConfig {
  headline: string;
  subtext: string;
}

export interface SiteConfig {
  brandName: string;
  logoUrl: string;
  talkLabel: string;
  closeLabel: string;
  copyright: string;
  year: string;
  email: string;
  phone: string;
  website: string;
  digitalWebsite: string;
  address: string;
  landing: LandingConfig;
  ending: EndingConfig;
  castle: CastleConfig;
  finale: FinaleConfig;
  menuItems: MenuLinkItem[];
  socialLinks: SocialLinkItem[];
  projects: ProjectEntry[];
}

export const SITE_CONFIG: SiteConfig = {
  brandName: 'SARGNEXUS DIGITAL',
  logoUrl: '/images/sargnexus_digital_logo.png',
  talkLabel: "LET'S TALK",
  closeLabel: 'CLOSE',
  copyright: 'SARGNEXUS DIGITAL · SARGNEXUS PRIVATE LIMITED ALL RIGHTS RESERVED',
  year: '©2026',
  email: 'partners@sargnexus.digital',
  phone: '+91 8763585769',
  website: 'https://sargnexus.digital',
  digitalWebsite: 'https://sargnexus.digital',
  address: 'SREEKHEETRA VIHAR, PATRAPADA, BHUBANESWAR, ODISHA 751019',
  landing: {
    eyebrow: 'SARGNEXUS DIGITAL // DIGITAL MARKETING AGENCY',
    title: 'GROW YOUR BUSINESS ONLINE.',
    subtitle:
      'BUILT FOR BRANDS THAT WANT TO LOOK BETTER, SHOW UP CONSISTENTLY AND TURN DIGITAL ATTENTION INTO REAL CUSTOMERS.',
    ctaLabel: 'EXPLORE PORTFOLIO',
    scrollHint: 'SCROLL DOWN OR CLICK TO ENTER // 07 PORTFOLIO PAGES',
    pillars: [
      { index: '01', title: '50+ BRANDS', subtitle: 'BUSINESSES REACHED & SCALED' },
      { index: '02', title: '100+ PROJECTS', subtitle: 'CREATIVE & WEB DELIVERABLES' },
      { index: '03', title: '24/7 SUPPORT', subtitle: 'CREATIVITY MEETS STRATEGY' },
    ],
  },
  ending: {
    eyebrow: 'ABOUT SARGNEXUS DIGITAL',
    headline: 'WE BUILD DIGITAL SYSTEMS THAT MAKE BRANDS UNFORGETTABLE.',
    bio: 'BORN OUT OF SARGNEXUS PRIVATE LIMITED IN BHUBANESWAR, WE UNITE PERFORMANCE MARKETING, MOTION CREATIVES, AND CUSTOM WEB ENGINEERING SO BRANDS LOOK SHARP AND SCALE MEASURABLY.',
    funFacts: [
      'A 1-SECOND DELAY IN PAGE LOAD CAN DROP MOBILE CONVERSIONS BY UP TO 20% — THAT IS WHY WE BUILD LIGHTWEIGHT CUSTOM WEB EXPERIENCES.',
      'CAROUSEL POSTS AVERAGE 1.9X HIGHER SAVE RATES ON INSTAGRAM THAN SINGLE-IMAGE POSTS WHEN THE FIRST SLIDE HOOKS IN UNDER 2 SECONDS.',
      'VIDEO HOOKS IN THE FIRST 3 SECONDS DETERMINE OVER 65% OF PAID META AD THUMB-STOP PERFORMANCE.',
      'CONNECTING GRID LAYOUTS TURN CASUAL PROFILE VISITORS INTO FOLLOWERS BY CREATING AN INSTANT MUSEUM-STYLE BRAND IMPRESSION.',
      'OPTIMIZING GOOGLE BUSINESS PROFILE PHOTOS & WEEKLY UPDATES CAN LIFT LOCAL DISCOVERY CALLS BY MORE THAN 35%.',
      'UGC-STYLE TESTIMONIAL REELS REGULARLY OUTPERFORM STUDIO ADS IN CLICK-THROUGH RATE BECAUSE AUDIENCES TRUST REAL FACES.',
      'SARGNEXUS DIGITAL RUNS INSIDE A THREE-PILLAR ECOSYSTEM: CUSTOM SOFTWARE, SKILLTRIX TALENT, AND PERFORMANCE GROWTH.',
      'CONSISTENT COLOR PSYCHOLOGY ACROSS ADS, REELS, AND LANDING PAGES BOOSTS BRAND RECALL BY UP TO 80%.',
      'RETARGETING WARM VIDEO VIEWERS ON META TYPICALLY CUTS COST PER QUALIFIED LEAD IN HALF COMPARED TO COLD TRAFFIC.',
      'CLEAN TYPOGRAPHY AND HIGH-CONTRAST HIERARCHY MAKE MOBILE READERS 2.4X MORE LIKELY TO FINISH A BRAND STORY.',
      'FESTIVE AND CULTURAL CAMPAIGN CREATIVES DRIVE SOME OF THE HIGHEST ORGANIC SHARE VELOCITY ALL YEAR.',
      'PAIRING SEO STRUCTURE WITH CONVERSION-FOCUSED LANDING PAGES COMPOUNDS PAID AD EFFICIENCY OVER TIME.',
      'FAST 24/7 CLIENT COMMUNICATION CUTS CAMPAIGN LAUNCH CYCLES FROM WEEKS DOWN TO DAYS.',
      'MOTION GRAPHICS COMMUNICATE COMPLEX PRODUCT VALUE 3X FASTER THAN STATIC PARAGRAPHS ALONE.',
      'A/B TESTING JUST 3 CREATIVE ANGLES PER AD SET REVEALS WINNERS THAT CAN SCALE 4X LONGER WITHOUT AD FATIGUE.',
      'EDUCATIONAL POSTS BUILD LONG-TERM AUTHORITY SO CUSTOMERS ALREADY TRUST YOU BEFORE CLICKING "LET’S TALK".',
      'INTERACTIVE 3D WEBGL PORTFOLIOS HOLD VISITOR DWELL TIME OVER 3X LONGER THAN STANDARD TEMPLATE PAGES.',
      'STRONG BRAND IDENTITY IS NOT JUST A LOGO — IT IS HOW EVERY REEL, AD, AND BUTTON FEELS IN UNISON.',
      'TRACKING SERVER-SIDE CONVERSION EVENTS RECOVERS ATTRIBUTION SIGNALS LOST TO MODERN BROWSER PRIVACY FILTERS.',
      'MICRO-INTERACTIONS LIKE SCRAMBLE TEXT AND SMOOTH CAMERA EASING SIGNAL ENGINEERING CRAFTSMANSHIP INSTANTLY.',
      'SHORT-FORM CINEMATIC EDITS WITH RHYTHMIC SOUND DESIGN INCREASE REWATCH LOOPS AND ALGORITHMIC REACH.',
      'GOOD DESIGN GETS ATTENTION; CLEAR STRATEGY TURNS THAT ATTENTION INTO REVENUE.',
      'FROM BHUBANESWAR TO GLOBAL BRANDS — DIGITAL EXCELLENCE HAS NO GEOGRAPHIC BOUNDARY.',
      'EVERY CAMPAIGN WE LAUNCH STARTS WITH ONE QUESTION: HOW DOES THIS MOVE THE CLIENT’S REAL METRICS?',
    ],
  },
  castle: {
    eyebrow: 'WHO WE WORK WITH',
    headline: 'STARTUPS, D2C BRANDS, AGENCIES & GROWING ENTERPRISES.',
    body: 'BIG OR SMALL, EVERY BRAND STRATEGY AND WEBSITE IS SHAPED AROUND ITS MARKET, AUDIENCE, AND THE EXACT GROWTH BOTTLENECK IT NEEDS TO SOLVE.',
    ctaLabel: 'LEARN MORE',
  },
  finale: {
    headline: "LET'S TALK ABOUT YOUR NEXT PROJECT",
    subtext: 'REACH OUT DIRECTLY AND WE RESPOND WITHIN 24HRS',
  },
  menuItems: [
    { id: 'landing', label: 'LANDING', index: '00', action: 'landing' },
    { id: 'page-0', label: 'WHO WE ARE', index: '01', action: 'page-0' },
    { id: 'page-1', label: 'CAPABILITIES', index: '02', action: 'page-1' },
    { id: 'page-2', label: 'SHOWCASE', index: '03', action: 'page-2' },
    { id: 'page-3', label: 'DESIGNS STUDIO', index: '04', action: 'page-3' },
    { id: 'page-4', label: 'VIDEOS', index: '05', action: 'page-4' },
    { id: 'page-5', label: 'CLIENT FEEDBACK', index: '06', action: 'page-5' },
    { id: 'page-6', label: 'WHY US & CONTACT', index: '07', action: 'page-6' },
    { id: 'carousel', label: 'ALL 07 PAGES', index: '08', action: 'carousel' },
    { id: 'corridor', label: 'ABOUT CORRIDOR', index: '09', action: 'corridor' },
    { id: 'castle', label: 'INFINITE CASTLE', index: '10', action: 'castle' },
    { id: 'finale', label: 'CONNECT FINALE', index: '11', action: 'finale' },
  ],
  socialLinks: [
    { label: 'Email', href: 'mailto:partners@sargnexus.digital' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sargnexus-digital-1b83a2447' },
    { label: 'Instagram', href: 'https://www.instagram.com/sargnexus.digital' },
    { label: 'YouTube', href: 'https://www.youtube.com/sargnexus' },
    { label: 'Website', href: 'https://sargnexus.digital' },
  ],
  projects: [
    {
      slug: 'who-we-are',
      pageNumber: '01',
      title: 'PAGE 01 // WHO WE ARE',
      shortTitle: 'WHO WE ARE',
      info: 'SARGNEXUS DIGITAL — THE GROWTH & CREATIVE ARM OF SARGNEXUS PRIVATE LIMITED, UNITING TECHNOLOGY, BRANDING, AND DIGITAL MARKETING.',
      roles: ['IDENTITY', 'MISSION', 'PHILOSOPHY'],
      accentColor: '#2bc4ff',
      carouselColor: '#0e1320',
      slides: [
        {
          id: 'p1-s1',
          sectionCode: 'PAGE 01 // 01',
          headline: 'COMPANY INTRODUCTION',
          subheadline: 'SARGNEXUS DIGITAL – COMPANY PORTFOLIO',
          bullets: [
            'Digital Marketing & Brand Growth Division of Sargnexus Private Limited',
            'Headquartered in Bhubaneswar, Odisha — serving brands globally',
            'Full-funnel creative studio + software engineering DNA',
          ],
          accentColor: '#2bc4ff',
          badge: 'SARGNEXUS DIGITAL',
          preset: 'sn-emblem',
        },
        {
          id: 'p1-s2',
          sectionCode: 'PAGE 01 // 02',
          headline: 'ABOUT SARGNEXUS DIGITAL',
          subheadline: 'MULTI-DOMAIN DIGITAL ECOSYSTEM',
          bullets: [
            'Sargnexus Private Limited: Custom Software, Web & AI Solutions',
            'Sargnexus Digital: Social Media, Performance Ads & Brand Growth',
            'SkillTrix: Industry Training, Mentorship & Talent Acceleration',
          ],
          accentColor: '#7c5cff',
          badge: 'ECOSYSTEM',
          preset: 'grid-card',
        },
        {
          id: 'p1-s3',
          sectionCode: 'PAGE 01 // 03',
          headline: 'OUR MISSION & VISION',
          subheadline: "RESEARCHING WHAT'S NEXT · TODAY",
          bullets: [
            'Mission: Help brands establish commanding online presence & ROI',
            'Vision: Bridge high-craft creative storytelling with measurable growth',
            'Convert digital attention into qualified leads and loyal customers',
          ],
          accentColor: '#e855b6',
          badge: 'PURPOSE',
          preset: 'metrics',
        },
        {
          id: 'p1-s4',
          sectionCode: 'PAGE 01 // 04',
          headline: 'BRAND PHILOSOPHY',
          subheadline: 'INNOVATE · BUILD · TRANSFORM',
          bullets: [
            'Strategy before aesthetics — every creative serves a business goal',
            'Consistency across static feeds, motion reels & web touchpoints',
            'Transparent reporting, continuous testing, zero guesswork',
          ],
          accentColor: '#2bc4ff',
          badge: 'ETHOS',
          preset: 'grid-card',
        },
      ],
    },
    {
      slug: 'our-capabilities',
      pageNumber: '02',
      title: 'PAGE 02 // OUR CAPABILITIES',
      shortTitle: 'OUR CAPABILITIES',
      info: 'END-TO-END DIGITAL SERVICES FROM SOCIAL MEDIA MANAGEMENT & WEB DEVELOPMENT TO META/GOOGLE ADS, BRANDING, VIDEO, AND SEO.',
      roles: ['MARKETING', 'WEB DEV', 'BRANDING'],
      accentColor: '#7c5cff',
      carouselColor: '#171126',
      slides: [
        {
          id: 'p2-s1',
          sectionCode: 'PAGE 02 // 01',
          headline: 'SOCIAL MEDIA & SEO',
          subheadline: 'SOCIAL MEDIA MANAGEMENT · SEO & GOOGLE BUSINESS PROFILE',
          bullets: [
            'Social Media Management: Content calendars, community & reach growth',
            'SEO & Google Business Profile: Local rankings, maps & organic traffic',
            'Platform-native storytelling for Instagram, LinkedIn & YouTube',
          ],
          accentColor: '#7c5cff',
          badge: 'ORGANIC GROWTH',
          preset: 'grid-card',
        },
        {
          id: 'p2-s2',
          sectionCode: 'PAGE 02 // 02',
          headline: 'WEBSITE DEVELOPMENT',
          subheadline: 'CUSTOM ENGINEERING & TOOLS / TECHNOLOGIES',
          bullets: [
            'High-converting corporate websites, portfolios & web apps',
            'Modern Stack: React, TypeScript, Next.js, Three.js, Vite, Tailwind',
            'Speed-optimized, mobile-first, analytics & pixel-ready builds',
          ],
          accentColor: '#2bc4ff',
          badge: 'TECH STACK',
          preset: 'metrics',
        },
        {
          id: 'p2-s3',
          sectionCode: 'PAGE 02 // 03',
          headline: 'PERFORMANCE MARKETING',
          subheadline: 'META ADS (FB/IG) & GOOGLE ADS (PPC)',
          bullets: [
            'Full-funnel lead generation & e-commerce ROAS campaigns',
            'Audience segmentation, A/B creative testing & retargeting',
            'Conversion API, GA4 event tracking & transparent CAC metrics',
          ],
          accentColor: '#11ff00',
          badge: 'PAID MEDIA',
          preset: 'metrics',
        },
        {
          id: 'p2-s4',
          sectionCode: 'PAGE 02 // 04',
          headline: 'BRANDING & CONTENT',
          subheadline: 'GRAPHIC DESIGN · CONTENT CREATION & VIDEO EDITING',
          bullets: [
            'Branding & Graphic Design: Visual systems, typography & brand kits',
            'Content Creation & Video Editing: Reels, motion edits & ad hooks',
            'Tools: Adobe Creative Suite, Figma, Premiere, After Effects, Meta Suite',
          ],
          accentColor: '#e855b6',
          badge: 'STUDIO CRAFT',
          preset: 'showcase',
        },
      ],
    },
    {
      slug: 'creative-showcase',
      pageNumber: '03',
      title: 'PAGE 03 // PROJECTS & SHOWCASE',
      shortTitle: 'CREATIVE SHOWCASE',
      info: 'OUR CREATIVE OUTPUT ACROSS STATIC POSTS, CAROUSELS, MOTION GRAPHICS, GRIDS, UGC, CINEMATIC VIDEO, LOGOS, WEBSITES & CAMPAIGNS.',
      roles: ['CREATIVES', 'MOTION & VIDEO', 'WEB & BRAND'],
      accentColor: '#e855b6',
      carouselColor: '#22101e',
      slides: [
        {
          id: 'p3-s1',
          sectionCode: 'PAGE 03 // 01',
          headline: 'SOCIAL & GRID SYSTEMS',
          subheadline: 'STATIC POSTS · CAROUSEL DESIGNS · CONNECTING GRIDS',
          bullets: [
            'Static Social Media Posts & Informative / Educational Posts',
            'Multi-slide Carousel Designs built for saves & shares',
            'Connecting Grid Designs creating seamless profile aesthetics',
          ],
          accentColor: '#2bc4ff',
          badge: 'FEED ARCHITECTURE',
          preset: 'showcase',
        },
        {
          id: 'p3-s2',
          sectionCode: 'PAGE 03 // 02',
          headline: 'MOTION & CAMPAIGNS',
          subheadline: 'GRAPHIC MOTION · FESTIVE POSTS · CAMPAIGN CREATIVES',
          bullets: [
            'Graphic Motion Designs & animated kinetic brand visuals',
            'Festive & Occasion Posts tailored to seasonal brand moments',
            'Product & Service Promotions + high-impact Campaign Creatives',
          ],
          accentColor: '#f5b800',
          badge: 'CAMPAIGN LAB',
          preset: 'showcase',
        },
        {
          id: 'p3-s3',
          sectionCode: 'PAGE 03 // 03',
          headline: 'VIDEO & UGC STUDIO',
          subheadline: 'PROMO · UGC · CINEMATIC · TESTIMONIAL VIDEOS',
          bullets: [
            'Promotional Videos & Cinematic Brand Films',
            'Authentic UGC Content engineered for high ad click-through',
            'Client Testimonial Videos building instant social proof',
          ],
          accentColor: '#e855b6',
          badge: 'VIDEO PRODUCTION',
          preset: 'showcase',
        },
        {
          id: 'p3-s4',
          sectionCode: 'PAGE 03 // 04',
          headline: 'BRAND & WEB BUILDS',
          subheadline: 'BRAND IDENTITY & LOGO DESIGNS · WEBSITE DESIGN & DEV',
          bullets: [
            'Brand Identity & Logo Designs with memorable visual marks',
            'Website Design & Development tailored to convert visitors',
            'Cohesive digital presence from logo vector to live deployment',
          ],
          accentColor: '#7c5cff',
          badge: 'IDENTITY & WEB',
          preset: 'grid-card',
        },
      ],
    },
    {
      slug: 'design-gallery',
      pageNumber: '04',
      title: 'PAGE 04 // DESIGNS STUDIO',
      shortTitle: 'DESIGNS STUDIO',
      info: 'CLIENT SOCIAL CAMPAIGN POSTERS BY SARGNEXUS DIGITAL IN AN INFINITE 360° LOOP — PREVIEW IN-PLACE OR EXPAND TO FULL RESOLUTION.',
      roles: ['CAMPAIGN POSTERS', '360° LOOP', 'FULL VIEW'],
      accentColor: '#00e5ff',
      carouselColor: '#0c1926',
      slides: [
        {
          id: 'p4-s1',
          sectionCode: 'PAGE 04 // 01',
          headline: 'SKETCH-TO-REALITY REVEAL',
          subheadline: 'PURESPACE STUDIO · BHUBANESWAR CAMPAIGN',
          bullets: [
            'Split-peel architectural concept contrasting wireframe sketch with photoreal interior finish',
            'Clear audience segmentation across Homes, Apartments, Villas & Commercial Spaces',
            'Click the poster viewer or panel to expand full-resolution artwork',
          ],
          accentColor: '#00e5ff',
          badge: 'POSTER 01 // 05',
          preset: 'design-board',
          posterUrl: '/images/designs/poster-01.jpg',
        },
        {
          id: 'p4-s2',
          sectionCode: 'PAGE 04 // 02',
          headline: 'KITCHEN MASTERPIECE CLOCHE',
          subheadline: 'PURESPACE STUDIO · LUXURY VISUAL METAPHOR',
          bullets: [
            'Bespoke gold-cloche plating metaphor ("A Masterpiece Served in Style") for luxury kitchens',
            'Warm emerald palette balanced with ambient cabinetry lighting & gold trim typography',
            'Click the poster viewer or panel to expand full-resolution artwork',
          ],
          accentColor: '#2bc4ff',
          badge: 'POSTER 02 // 05',
          preset: 'design-board',
          posterUrl: '/images/designs/poster-02.jpg',
        },
        {
          id: 'p4-s3',
          sectionCode: 'PAGE 04 // 03',
          headline: 'BEDROOM TYPOGRAPHY MASK',
          subheadline: 'PURESPACE STUDIO · EDITORIAL ORGANIC LAYOUT',
          bullets: [
            'Custom masked display header embedding interior photography directly inside letterforms',
            'Curved organic frame flow with clear CTA hierarchy for Kitchen & Home Interior leads',
            'Click the poster viewer or panel to expand full-resolution artwork',
          ],
          accentColor: '#7c5cff',
          badge: 'POSTER 03 // 05',
          preset: 'design-board',
          posterUrl: '/images/designs/poster-03.jpg',
        },
        {
          id: 'p4-s4',
          sectionCode: 'PAGE 04 // 04',
          headline: 'TIMES OF BHUBANESWAR EDITION',
          subheadline: 'PURESPACE STUDIO · ILLUSTRATED PRINT AD CONCEPT',
          bullets: [
            'Custom illustrated cyclist holding an editorial "Times of Bhubaneswar" living-room spread',
            'Checklist value hooks ("Design · Detail · Delivered") crafted for high regional brand recall',
            'Click the poster viewer or panel to expand full-resolution artwork',
          ],
          accentColor: '#f5b800',
          badge: 'POSTER 04 // 05',
          preset: 'design-board',
          posterUrl: '/images/designs/poster-04.jpg',
        },
        {
          id: 'p4-s5',
          sectionCode: 'PAGE 04 // 05',
          headline: 'MODERN LIVING DIORAMA',
          subheadline: 'PURESPACE STUDIO · ARCHITECTURAL SHOWCASE POSTER',
          bullets: [
            'Floating 3D-cutout living room diorama with warm cove lighting & pendant fixtures',
            'Polished serif + sans hierarchy communicating "Thoughtful Spaces · Timeless Elegance"',
            'Click the poster viewer or panel to expand full-resolution artwork',
          ],
          accentColor: '#e855b6',
          badge: 'POSTER 05 // 05',
          preset: 'design-board',
          posterUrl: '/images/designs/poster-05.jpg',
        },
      ],
    },
    {
      slug: 'videos',
      pageNumber: '05',
      title: 'PAGE 05 // VIDEOS',
      shortTitle: 'VIDEOS',
      info: '02 CLIENT PRODUCTION BRIEFINGS + 11 CURATED CLIENT VIDEO REELS IN A 360° CYLINDRICAL LOOP — SELECT ANY VIDEO TO PLAY LIVE OR CLICK TO OPEN FULL HD.',
      roles: ['CUSTOM BRIEFS', '11 CLIENT REELS', '360° LOOP'],
      accentColor: '#ff7b29',
      carouselColor: '#24120c',
      slides: [
        {
          id: 'p5-s1',
          sectionCode: 'PAGE 05 // 01',
          headline: 'TAILORED TO CLIENT REQUIREMENTS',
          subheadline: 'BRIEFING 01 · CUSTOM PRODUCTION WORKFLOW',
          bullets: [
            'Every reel, promo & brand film is built from scratch around your exact brief, audience & conversion goal',
            'Dedicated creative direction covering hook scripting, shot pacing, kinetic typography, grading & sound design',
            'Engineered for maximum 3-second thumb-stop retention across Instagram Reels, YouTube Shorts & Meta Video Ads',
          ],
          accentColor: '#ff7b29',
          badge: 'BRIEFING 01 // 02',
          preset: 'showcase',
        },
        {
          id: 'p5-s2',
          sectionCode: 'PAGE 05 // 02',
          headline: 'REAL CRAFT · MEASURABLE IMPACT',
          subheadline: 'BRIEFING 02 · 11 DELIVERED CLIENT PRODUCTIONS AHEAD',
          bullets: [
            'Slides 03–13 feature 11 real client video deliverables arranged in an infinite 360° cylindrical showcase',
            'Selecting any slide (03–13) automatically loads its live video stream inside the screening frame',
            'Click the active screen or "OPEN IN NEW TAB" anytime to view the full HD video',
          ],
          accentColor: '#2bc4ff',
          badge: 'BRIEFING 02 // 02',
          preset: 'metrics',
        },
        {
          id: 'p5-v1',
          sectionCode: 'PAGE 05 // 03',
          headline: 'CLIENT PRODUCTION REEL 01',
          subheadline: 'IMG_6023.MOV · CUSTOM CLIENT BRIEF EXECUTION',
          bullets: [
            'Crafted to match the client’s exact brand tone and hook structure',
            'Dynamic visual pacing designed for social feed engagement',
            'Click screen or "OPEN IN NEW TAB" to watch the full HD video',
          ],
          accentColor: '#ff7b29',
          badge: 'VIDEO 01 // 11',
          preset: 'video-reel',
          videoFileName: 'IMG_6023.MOV',
          driveFileId: '1kszHgjICS4rBsm5jeo8cYhqETERSEfwt',
          driveViewUrl: 'https://drive.google.com/file/d/1kszHgjICS4rBsm5jeo8cYhqETERSEfwt/view?usp=drive_link',
        },
        {
          id: 'p5-v2',
          sectionCode: 'PAGE 05 // 04',
          headline: 'CLIENT PRODUCTION REEL 02',
          subheadline: 'IMG_6180.MOV · BRAND STORYTELLING & EDIT',
          bullets: [
            'Bespoke edit tailored around the client’s product & campaign goals',
            'Color-graded frame flow paired with crisp audio timing',
            'Click screen or "OPEN IN NEW TAB" to watch the full HD video',
          ],
          accentColor: '#2bc4ff',
          badge: 'VIDEO 02 // 11',
          preset: 'video-reel',
          videoFileName: 'IMG_6180.MOV',
          driveFileId: '1r7_mHPkSl-SmPIeFCRc5Ngvgxf_YMT6T',
          driveViewUrl: 'https://drive.google.com/file/d/1r7_mHPkSl-SmPIeFCRc5Ngvgxf_YMT6T/view?usp=drive_link',
        },
        {
          id: 'p5-v3',
          sectionCode: 'PAGE 05 // 05',
          headline: 'CLIENT PRODUCTION REEL 03',
          subheadline: 'IMG_6308.MOV · PROMOTIONAL & SOCIAL CUT',
          bullets: [
            'High-retention vertical edit aligned with client campaign briefs',
            'Tight visual rhythm built to convert viewers into inquiries',
            'Click screen or "OPEN IN NEW TAB" to watch the full HD video',
          ],
          accentColor: '#11ff00',
          badge: 'VIDEO 03 // 11',
          preset: 'video-reel',
          videoFileName: 'IMG_6308.MOV',
          driveFileId: '1csWEETWRDjf2EE1bTQeFcwLajwfvv66y',
          driveViewUrl: 'https://drive.google.com/file/d/1csWEETWRDjf2EE1bTQeFcwLajwfvv66y/view?usp=drive_link',
        },
        {
          id: 'p5-v4',
          sectionCode: 'PAGE 05 // 06',
          headline: 'CLIENT PRODUCTION REEL 04',
          subheadline: 'IMG_6607.MOV · CAMPAIGN SHOWCASE REEL',
          bullets: [
            'Structured storytelling customized to client deliverables',
            'Clean transition cuts and balanced visual hierarchy',
            'Click screen or "OPEN IN NEW TAB" to watch the full HD video',
          ],
          accentColor: '#e855b6',
          badge: 'VIDEO 04 // 11',
          preset: 'video-reel',
          videoFileName: 'IMG_6607.MOV',
          driveFileId: '17TuopZefywOtKI2AAUq6Vq1t9xgu97jL',
          driveViewUrl: 'https://drive.google.com/file/d/17TuopZefywOtKI2AAUq6Vq1t9xgu97jL/view?usp=drive_link',
        },
        {
          id: 'p5-v5',
          sectionCode: 'PAGE 05 // 07',
          headline: 'CLIENT PRODUCTION REEL 05',
          subheadline: 'IMG_6618.MOV · ENGAGEMENT & UGC STYLE',
          bullets: [
            'Authentic creator-first framing crafted for paid & organic reach',
            'Sharp opening visual hook tuned for mobile scroll feeds',
            'Click screen or "OPEN IN NEW TAB" to watch the full HD video',
          ],
          accentColor: '#f5b800',
          badge: 'VIDEO 05 // 11',
          preset: 'video-reel',
          videoFileName: 'IMG_6618.MOV',
          driveFileId: '1UqtC3b74eiOCQ7_62SPjLLIyNQDJUEU5',
          driveViewUrl: 'https://drive.google.com/file/d/1UqtC3b74eiOCQ7_62SPjLLIyNQDJUEU5/view?usp=drive_link',
        },
        {
          id: 'p5-v6',
          sectionCode: 'PAGE 05 // 08',
          headline: 'CLIENT PRODUCTION REEL 06',
          subheadline: 'IMG_6620.MP4 · FEATURE LAUNCH EDIT',
          bullets: [
            'High-impact production showcase tailored to client objectives',
            'Smooth motion polish and narrative focus from start to finish',
            'Click screen or "OPEN IN NEW TAB" to watch the full HD video',
          ],
          accentColor: '#ff7b29',
          badge: 'VIDEO 06 // 11',
          preset: 'video-reel',
          videoFileName: 'IMG_6620.MP4',
          driveFileId: '1CF1i07JP6fpd1IgLbT55lYxAO2F_MR9a',
          driveViewUrl: 'https://drive.google.com/file/d/1CF1i07JP6fpd1IgLbT55lYxAO2F_MR9a/view?usp=drive_link',
        },
        {
          id: 'p5-v7',
          sectionCode: 'PAGE 05 // 09',
          headline: 'CLIENT PRODUCTION REEL 07',
          subheadline: 'IMG_6621.MOV · AUDIENCE CONVERSION CUT',
          bullets: [
            'Produced according to client feedback & campaign KPI targets',
            'Built to highlight core product value in minimal watch time',
            'Click screen or "OPEN IN NEW TAB" to watch the full HD video',
          ],
          accentColor: '#00e5ff',
          badge: 'VIDEO 07 // 11',
          preset: 'video-reel',
          videoFileName: 'IMG_6621.MOV',
          driveFileId: '1Fljj5Eei-wHMjPhNnAc5CqdbgQqznKAN',
          driveViewUrl: 'https://drive.google.com/file/d/1Fljj5Eei-wHMjPhNnAc5CqdbgQqznKAN/view?usp=drive_link',
        },
        {
          id: 'p5-v8',
          sectionCode: 'PAGE 05 // 10',
          headline: 'CLIENT PRODUCTION REEL 08',
          subheadline: 'IMG_6630.MOV · BRAND SPOTLIGHT VIDEO',
          bullets: [
            'Custom visual framing matching the brand’s campaign aesthetic',
            'Crafted for cross-platform distribution & ad testing',
            'Click screen or "OPEN IN NEW TAB" to watch the full HD video',
          ],
          accentColor: '#7c5cff',
          badge: 'VIDEO 08 // 11',
          preset: 'video-reel',
          videoFileName: 'IMG_6630.MOV',
          driveFileId: '1FspFos1zr5BHfkfIVkU94hDqTIySbwGc',
          driveViewUrl: 'https://drive.google.com/file/d/1FspFos1zr5BHfkfIVkU94hDqTIySbwGc/view?usp=drive_link',
        },
        {
          id: 'p5-v9',
          sectionCode: 'PAGE 05 // 11',
          headline: 'CLIENT PRODUCTION REEL 09',
          subheadline: 'IMG_6846.MOV · CREATIVE CAMPAIGN STORY',
          bullets: [
            'Custom-directed footage shaped around the client’s target market',
            'Balanced typography cues and intentional scene cadence',
            'Click screen or "OPEN IN NEW TAB" to watch the full HD video',
          ],
          accentColor: '#11ff00',
          badge: 'VIDEO 09 // 11',
          preset: 'video-reel',
          videoFileName: 'IMG_6846.MOV',
          driveFileId: '13Ec41MHoJ5qyRBbzS1gymVmA_4A99ofn',
          driveViewUrl: 'https://drive.google.com/file/d/13Ec41MHoJ5qyRBbzS1gymVmA_4A99ofn/view?usp=drive_link',
        },
        {
          id: 'p5-v10',
          sectionCode: 'PAGE 05 // 12',
          headline: 'CLIENT PRODUCTION REEL 10',
          subheadline: 'IMG_6847.MOV · TESTIMONIAL & PROOF CUT',
          bullets: [
            'Real brand & customer momentum captured clearly on camera',
            'Optimized framing for social trust & landing-page embedding',
            'Click screen or "OPEN IN NEW TAB" to watch the full HD video',
          ],
          accentColor: '#e855b6',
          badge: 'VIDEO 10 // 11',
          preset: 'video-reel',
          videoFileName: 'IMG_6847.MOV',
          driveFileId: '1Yx22K3bNOLc48F3tAhSgrTf83kP-fbtX',
          driveViewUrl: 'https://drive.google.com/file/d/1Yx22K3bNOLc48F3tAhSgrTf83kP-fbtX/view?usp=drive_link',
        },
        {
          id: 'p5-v11',
          sectionCode: 'PAGE 05 // 13',
          headline: 'CLIENT PRODUCTION REEL 11',
          subheadline: 'IMG_6999.MOV · SIGNATURE CLOSING REEL',
          bullets: [
            'Final showcase production tailored end-to-end to client brief',
            'Polished color, sound & storytelling for high brand recall',
            'Click screen or "OPEN IN NEW TAB" to watch the full HD video',
          ],
          accentColor: '#ff7b29',
          badge: 'VIDEO 11 // 11',
          preset: 'video-reel',
          videoFileName: 'IMG_6999.MOV',
          driveFileId: '15MwRreBnPgEXigYBf2Omr1JOBmQfKFn9',
          driveViewUrl: 'https://drive.google.com/file/d/15MwRreBnPgEXigYBf2Omr1JOBmQfKFn9/view?usp=drive_link',
        },
      ],
    },
    {
      slug: 'client-feedback',
      pageNumber: '06',
      title: 'PAGE 06 // CLIENT FEEDBACK',
      shortTitle: 'CLIENT FEEDBACK',
      info: 'PARTNER TESTIMONIALS, VERIFIED REVIEWS, DIRECT FEEDBACK SCREENSHOTS, AND CLIENT SUCCESS STORIES ACROSS INDUSTRIES.',
      roles: ['TESTIMONIALS', 'REVIEWS', 'CASE RESULTS'],
      accentColor: '#11ff00',
      carouselColor: '#0e1d16',
      slides: [
        {
          id: 'p6-s1',
          sectionCode: 'PAGE 06 // 01',
          headline: 'CLIENT TESTIMONIALS',
          subheadline: 'TRUSTED BY GROWING BRANDS & FOUNDERS',
          bullets: [
            '"SargNexus transformed our social feed and cut ad CPL by 42%."',
            '"Fast turnaround on reels, carousels, and our new web platform."',
            '"Clear weekly communication and reliable creative quality."',
          ],
          accentColor: '#11ff00',
          badge: '5.0 / 5.0 RATING',
          preset: 'feedback',
        },
        {
          id: 'p6-s2',
          sectionCode: 'PAGE 06 // 02',
          headline: 'CLIENT REVIEWS',
          subheadline: 'CONSISTENT EXECUTION ACROSS EVERY DELIVERABLE',
          bullets: [
            'Creative Strategy & Social Growth — 4.9 / 5 Partner Score',
            'Website Speed, UI Craft & Reliability — 5.0 / 5 Partner Score',
            'Meta & Google Ads Lead Quality — 4.9 / 5 Partner Score',
          ],
          accentColor: '#2bc4ff',
          badge: 'VERIFIED REVIEWS',
          preset: 'metrics',
        },
        {
          id: 'p6-s3',
          sectionCode: 'PAGE 06 // 03',
          headline: 'FEEDBACK SCREENSHOTS',
          subheadline: 'DIRECT PARTNER SIGN-OFFS & LAUNCH REACTIONS',
          bullets: [
            'WhatsApp & Slack approvals celebrating campaign launches',
            'Real-time client notes on motion reels & grid rollouts',
            'Zero-friction revision cycles and on-schedule delivery',
          ],
          accentColor: '#e855b6',
          badge: 'LIVE SNAPSHOTS',
          preset: 'feedback',
        },
        {
          id: 'p6-s4',
          sectionCode: 'PAGE 06 // 04',
          headline: 'CLIENT SUCCESS STORIES',
          subheadline: 'MEASURABLE OUTCOMES THAT COMPOUND',
          bullets: [
            '3.4x Organic Reach Lift via Connecting Grids & Reels',
            '2.8x Qualified Lead Volume via Meta & Google Ads Funnels',
            'Sub-second web launches driving higher demo bookings',
          ],
          accentColor: '#11ff00',
          badge: 'GROWTH PROOF',
          preset: 'metrics',
        },
      ],
    },
    {
      slug: 'why-choose-us',
      pageNumber: '07',
      title: 'PAGE 07 // WHY CHOOSE US & CONTACT',
      shortTitle: 'WHY US & CONTACT',
      info: 'OUR STRENGTHS, WORKING APPROACH, KEY DIFFERENTIATORS, AND DIRECT CONTACT CHANNELS TO START YOUR NEXT PROJECT WITH SARGNEXUS.',
      roles: ['APPROACH', 'DIFFERENCE', 'CONTACT'],
      accentColor: '#f5b800',
      carouselColor: '#1e190b',
      slides: [
        {
          id: 'p7-s1',
          sectionCode: 'PAGE 07 // 01',
          headline: 'WHY CHOOSE SARGNEXUS DIGITAL?',
          subheadline: 'OUR STRENGTHS · ONE UNIFIED PARTNER',
          bullets: [
            'Tech + Creative + Performance Marketing under one roof',
            'Dedicated team covering strategy, design, video & code',
            'Built for startups, SMBs & growth-stage enterprises alike',
          ],
          accentColor: '#f5b800',
          badge: 'CORE STRENGTHS',
          preset: 'grid-card',
        },
        {
          id: 'p7-s2',
          sectionCode: 'PAGE 07 // 02',
          headline: 'OUR WORKING APPROACH',
          subheadline: 'STRUCTURED SPRINT WORKFLOW',
          bullets: [
            '01 Discovery & Brand Audit -> 02 Strategy & Content Roadmap',
            '03 Creative & Web Production -> 04 Campaign Launch & Tracking',
            '05 Weekly Optimization & Transparent Growth Reporting',
          ],
          accentColor: '#2bc4ff',
          badge: 'PROCESS',
          preset: 'metrics',
        },
        {
          id: 'p7-s3',
          sectionCode: 'PAGE 07 // 03',
          headline: 'WHAT MAKES US DIFFERENT?',
          subheadline: 'CREATIVITY MEETS STRATEGY',
          bullets: [
            'Software-grade reliability applied to marketing & design',
            'Available 24/7 with proactive communication & clear KPIs',
            'Every pixel and rupee optimized for measurable brand equity',
          ],
          accentColor: '#7c5cff',
          badge: 'THE EDGE',
          preset: 'sn-emblem',
        },
        {
          id: 'p7-s4',
          sectionCode: 'PAGE 07 // 04',
          headline: 'CONTACT & SOCIAL LINKS',
          subheadline: 'LET’S BUILD & GROW TOGETHER',
          bullets: [
            'Email: partners@sargnexus.digital  |  Phone: +91 8763585769',
            'Web: sargnexus.digital  ·  YouTube: @sargnexus',
            'Instagram: @sargnexus.digital  ·  LinkedIn: SargNexus Digital',
          ],
          accentColor: '#11ff00',
          badge: 'CONNECT NOW',
          preset: 'contact',
        },
      ],
    },
  ],
};
