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
    eyebrow: 'SARGNEXUS DIGITAL // COMPANY PORTFOLIO',
    title: 'WE BUILD. WE GROW. WE MAKE IT HAPPEN.',
    subtitle:
      'CUSTOM SOFTWARE, PERFORMANCE MARKETING, BRAND IDENTITY & CREATIVE PRODUCTION FOR GROWING BRANDS.',
    ctaLabel: 'EXPLORE PORTFOLIO',
    scrollHint: 'SCROLL DOWN OR CLICK TO ENTER // 07 PORTFOLIO PAGES',
    pillars: [
      { index: '01', title: 'BRAND & CREATIVE', subtitle: 'TODO(owner): VERIFIED CLIENT COUNT' },
      { index: '02', title: 'WEB & SOFTWARE', subtitle: 'TODO(owner): VERIFIED PROJECT COUNT' },
      { index: '03', title: 'PERFORMANCE ADS', subtitle: 'TODO(owner): VERIFIED SUPPORT HOURS' },
    ],
  },
  ending: {
    eyebrow: 'CORRIDOR · ABOUT SARGNEXUS DIGITAL',
    headline: 'WE BUILD DIGITAL SYSTEMS THAT BRANDS CAN RELY ON.',
    bio: 'A DIVISION OF SARGNEXUS PRIVATE LIMITED IN BHUBANESWAR, COMBINING PERFORMANCE MARKETING, MOTION CREATIVES, AND CUSTOM WEB ENGINEERING.',
    funFacts: [
      'TODO(owner): ADD SOURCED INDUSTRY INSIGHT OR RECENT PROJECT UPDATE.',
      'CAROUSEL DECKS LET VIEWERS SWIPE THROUGH PRODUCT CONTEXT AT THEIR OWN PACE.',
      'OPENING VIDEO FRAMES SET EXPECTATIONS QUICKLY IN MOBILE VERTICAL FEEDS.',
      'COORDINATED INSTAGRAM GRIDS KEEP A PROFILE COHESIVE ACROSS INDIVIDUAL POSTS.',
      'COMPLETE GOOGLE BUSINESS PROFILES HELP LOCAL SEARCHERS FIND ACCURATE CONTACT INFO.',
      'CUSTOMER-SHOT REELS ADD NATURAL CONTEXT ALONGSIDE STUDIO CAMPAIGN VISUALS.',
      'SARGNEXUS COMBINES CUSTOM SOFTWARE, SKILLTRIX TRAINING, AND DIGITAL MARKETING.',
      'SHARED COLOR AND TYPE SYSTEMS KEEP ADS, REELS, AND LANDING PAGES RECOGNIZABLE.',
      'RETARGETING WARM AUDIENCES KEEPS FOLLOW-UP MESSAGING RELEVANT TO PRIOR INTEREST.',
      'HIGH-CONTRAST TYPOGRAPHY IMPROVES LEGIBILITY ON SMALL MOBILE SCREENS.',
      'SEASONAL AND REGIONAL CAMPAIGNS CONNECT BRANDS TO TIMELY LOCAL CONVERSATIONS.',
      'STRUCTURED LANDING PAGES GIVE PAID TRAFFIC A CLEAR NEXT STEP TO TAKE.',
      'DIRECT WEEKLY CHECK-INS KEEP CREATIVE REVISIONS AND LAUNCHES MOVING.',
      'SHORT MOTION EXPLAINERS VISUALIZE PRODUCT DETAILS QUICKLY IN SOCIAL FEEDS.',
      'TESTING MULTIPLE CREATIVE ANGLES HELPS TEAMS SEE WHAT AUDIENCES RESPOND TO.',
      'EDUCATIONAL POSTS ANSWER COMMON BUYER QUESTIONS BEFORE AN INQUIRY CALL.',
      'INTERACTIVE 3D PORTFOLIOS SHOW TECHNICAL CRAFT ALONGSIDE DESIGN DELIVERABLES.',
      'BRAND IDENTITY EXTENDS BEYOND A LOGO INTO COPY, MOTION, AND INTERFACE BEHAVIOR.',
      'SERVER-SIDE EVENT TRACKING HELPS TEAMS MONITOR CAMPAIGN FORM SUBMISSIONS.',
      'SUBTLE UI FEEDBACK HELPS VISITORS ORIENT INSIDE A NON-STANDARD LAYOUT.',
      'VERTICAL EDITS WITH CLEAN AUDIO MIXING TRANSLATE WELL ACROSS REELS AND SHORTS.',
      'CLEAR OFFER MESSAGING MAKES CREATIVE WORK EASIER FOR PROSPECTS TO EVALUATE.',
      'BUILT IN BHUBANESWAR FOR CLIENTS WORKING ACROSS REGIONAL AND REMOTE MARKETS.',
      'EVERY DELIVERABLE SHOULD CONNECT BACK TO A SPECIFIC BUSINESS BRIEF.',
    ],
  },
  castle: {
    eyebrow: 'CASTLE · WHO WE WORK WITH',
    headline: 'TODO(owner): ADD APPROVED CLIENT NAMES & LOGOS.',
    body: 'TODO(owner): LIST REAL CLIENT SECTORS, LOGOS WITH PERMISSION TO PUBLISH, AND BRIEF PROJECT CONTEXT.',
    ctaLabel: 'VIEW WORK',
  },
  finale: {
    headline: "CONNECT · LET'S TALK ABOUT YOUR NEXT PROJECT",
    subtext: 'TODO(owner): CONFIRM RESPONSE WINDOW & INQUIRY ROUTING — USE EMAIL OR WHATSAPP BELOW',
  },
  menuItems: [
    { id: 'landing', label: 'LANDING · HOME', index: '00', action: 'landing' },
    { id: 'page-0', label: 'WHO WE ARE', index: '01', action: 'page-0' },
    { id: 'page-1', label: 'SERVICES & STACK', index: '02', action: 'page-1' },
    { id: 'page-2', label: 'CREATIVE SHOWCASE', index: '03', action: 'page-2' },
    { id: 'page-3', label: 'DESIGNS STUDIO', index: '04', action: 'page-3' },
    { id: 'page-4', label: 'VIDEOS', index: '05', action: 'page-4' },
    { id: 'page-5', label: 'CLIENT FEEDBACK', index: '06', action: 'page-5' },
    { id: 'page-6', label: 'WHY US & CONTACT', index: '07', action: 'page-6' },
    { id: 'carousel', label: 'PAGES · OUR WORK (07)', index: '08', action: 'carousel' },
    { id: 'corridor', label: 'CORRIDOR · ABOUT US', index: '09', action: 'corridor' },
    { id: 'castle', label: 'CASTLE · CLIENTS', index: '10', action: 'castle' },
    { id: 'finale', label: 'CONNECT · CONTACT', index: '11', action: 'finale' },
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
          subheadline: 'PRACTICAL CREATIVE & TECHNICAL EXECUTION',
          bullets: [
            'Mission: Help brands build clear digital presence across web, social & paid media',
            'Vision: Connect creative storytelling with structured software engineering',
            'Focus on clear deliverables aligned with each client brief',
          ],
          accentColor: '#e855b6',
          badge: 'PURPOSE',
          preset: 'metrics',
        },
        {
          id: 'p1-s4',
          sectionCode: 'PAGE 01 // 04',
          headline: 'BRAND PHILOSOPHY',
          subheadline: 'STRATEGY · DESIGN · EXECUTION',
          bullets: [
            'Strategy before aesthetics — every creative serves a brief',
            'Consistency across static feeds, motion reels & web touchpoints',
            'TODO(owner): Add real client reporting & review cadence details',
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
            'Corporate websites, portfolios & custom web applications',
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
            'Campaign setup for lead generation and product promotions',
            'Audience segmentation, creative testing & retargeting workflows',
            'TODO(owner): Confirm verified analytics & attribution tools offered',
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
            'Product & Service Promotions + social Campaign Creatives',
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
            'Authentic UGC Content crafted for social feeds & ad campaigns',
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
            'Website Design & Development structured for clear user journeys',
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
            'Checklist value points ("Design · Detail · Delivered") in poster layout',
            'TODO(owner): Add campaign brief, deliverables & verified outcome',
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
            'Reels, promos & campaign edits produced around the client brief',
            'Scope covers scripting cues, pacing, typography, grading & audio edit',
            'TODO(owner): Add confirmed client production workflow details',
          ],
          accentColor: '#ff7b29',
          badge: 'BRIEFING 01 // 02',
          preset: 'showcase',
        },
        {
          id: 'p5-s2',
          sectionCode: 'PAGE 05 // 02',
          headline: 'DELIVERED VIDEO REELS',
          subheadline: 'BRIEFING 02 · 11 DELIVERED VIDEO FILES AHEAD',
          bullets: [
            'Slides 03–13 showcase 11 uploaded video deliverables in a 360° loop',
            'Selecting slides 03–13 loads the Drive video preview beside this panel',
            'TODO(owner): Supply client names, project briefs & real outcomes for Reels 01–11',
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
            'Vertical edit pacing tailored for social feed playback',
            'TODO(owner): Add client name, brief & verified outcome',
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
            'Product showcase edit structured around the uploaded brief',
            'Smooth motion polish and narrative focus from start to finish',
            'TODO(owner): Add client name, brief & verified outcome',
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
            'Produced around client feedback & campaign brief scope',
            'Built to highlight core product details in short-form pacing',
            'TODO(owner): Add client name, brief & verified outcome',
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
            'Edited color, audio & pacing — TODO(owner): add client name & outcome',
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
      info: 'TODO(owner): ADD VERIFIED TESTIMONIALS, CLIENT APPROVALS & SOURCED OUTCOMES.',
      roles: ['TESTIMONIALS', 'TODO(owner)', 'OUTCOMES'],
      accentColor: '#11ff00',
      carouselColor: '#0e1d16',
      slides: [
        {
          id: 'p6-s1',
          sectionCode: 'PAGE 06 // 01',
          headline: 'CLIENT TESTIMONIALS',
          subheadline: 'TODO(owner): ADD APPROVED CLIENT QUOTES',
          bullets: [
            'TODO(owner): Client quote #1 with full name, company & publish permission',
            'TODO(owner): Client quote #2 with full name, company & publish permission',
            'TODO(owner): Client quote #3 with full name, company & publish permission',
          ],
          accentColor: '#11ff00',
          badge: 'TODO(owner)',
          preset: 'feedback',
        },
        {
          id: 'p6-s2',
          sectionCode: 'PAGE 06 // 02',
          headline: 'CLIENT REVIEWS',
          subheadline: 'TODO(owner): SUPPLY VERIFIED REVIEW LINKS OR SCORES',
          bullets: [
            'TODO(owner): Add Google Business / Clutch / direct client review URL',
            'TODO(owner): Confirm whether numeric ratings should be shown or omitted',
            'No unverified scores are displayed here',
          ],
          accentColor: '#2bc4ff',
          badge: 'TODO(owner)',
          preset: 'metrics',
        },
        {
          id: 'p6-s3',
          sectionCode: 'PAGE 06 // 03',
          headline: 'FEEDBACK SCREENSHOTS',
          subheadline: 'TODO(owner): UPLOAD REDACTED APPROVAL SCREENSHOTS',
          bullets: [
            'TODO(owner): Supply permissioned client message screenshots',
            'TODO(owner): Add project name & deliverable date for each snapshot',
            'TODO(owner): Verify all client names before publishing',
          ],
          accentColor: '#e855b6',
          badge: 'TODO(owner)',
          preset: 'feedback',
        },
        {
          id: 'p6-s4',
          sectionCode: 'PAGE 06 // 04',
          headline: 'CLIENT CASE OUTCOMES',
          subheadline: 'TODO(owner): ADD VERIFIED PROJECT RESULTS ONLY',
          bullets: [
            'TODO(owner): Client 01 brief, deliverable & real verified outcome',
            'TODO(owner): Client 02 brief, deliverable & real verified outcome',
            'TODO(owner): Client 03 brief, deliverable & real verified outcome',
          ],
          accentColor: '#11ff00',
          badge: 'TODO(owner)',
          preset: 'metrics',
        },
      ],
    },
    {
      slug: 'why-choose-us',
      pageNumber: '07',
      title: 'PAGE 07 // WHY CHOOSE US & CONTACT',
      shortTitle: 'WHY US & CONTACT',
      info: 'WORKING APPROACH, TEAM SCOPE & DIRECT CONTACT CHANNELS FOR SARGNEXUS DIGITAL.',
      roles: ['APPROACH', 'TODO(owner)', 'CONTACT'],
      accentColor: '#f5b800',
      carouselColor: '#1e190b',
      slides: [
        {
          id: 'p7-s1',
          sectionCode: 'PAGE 07 // 01',
          headline: 'WHY WORK WITH SARGNEXUS DIGITAL?',
          subheadline: 'ONE TEAM FOR WEB, DESIGN & CAMPAIGNS',
          bullets: [
            'Web engineering, graphic design, video & paid ads under one studio',
            'Direct coordination between technical and creative production',
            'TODO(owner): Add approved proof points or client sectors served',
          ],
          accentColor: '#f5b800',
          badge: 'TEAM SCOPE',
          preset: 'grid-card',
        },
        {
          id: 'p7-s2',
          sectionCode: 'PAGE 07 // 02',
          headline: 'OUR WORKING APPROACH',
          subheadline: 'STRUCTURED PRODUCTION WORKFLOW',
          bullets: [
            '01 Discovery & Brief Alignment -> 02 Plan & Content Scope',
            '03 Creative & Web Production -> 04 Launch & Handover',
            'TODO(owner): Specify reporting frequency & revision policy',
          ],
          accentColor: '#2bc4ff',
          badge: 'PROCESS',
          preset: 'metrics',
        },
        {
          id: 'p7-s3',
          sectionCode: 'PAGE 07 // 03',
          headline: 'HOW WE COLLABORATE',
          subheadline: 'CLEAR BRIEF · CLEAR DELIVERABLES',
          bullets: [
            'Software engineering practices applied to marketing & design assets',
            'TODO(owner): Confirm official support hours & response SLA',
            'TODO(owner): Confirm WhatsApp contact number & prefilled message',
          ],
          accentColor: '#7c5cff',
          badge: 'WORKFLOW',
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
