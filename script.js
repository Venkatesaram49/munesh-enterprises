/* ==========================================================================
   MUNESH ENTERPRISES — THE COMPLETE EYEWEAR DISPLAY SOLUTION
   Proprietor: D. Subramanian | Sholinghur & Kakkalur, Thiruvallur
   Interactive Portfolio, Video Reels, Planner & Dual-Branch Script
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. VERIFIED BUSINESS CONFIGURATION (From Official Brochure & Owner)
     ------------------------------------------------------------------------ */
  const SHOP_CONFIG = {
    name: 'Munesh Enterprises',
    owner: 'D. Subramanian',
    tagline: 'The Complete Eyewear Display Solution',
    gstin: '33EUDPS7867E1Z7',
    primaryPhoneDisplay: '+91 97865 67414',
    secondaryPhoneDisplay: '+91 98940 75323',
    whatsappNumber: '919786567414',
    openHour: 9.5,   // 9:30 AM IST
    closeHour: 20.5, // 8:30 PM IST
    branches: {
      sholinghur: {
        label: 'Head Office Address (Sholinghur)',
        address: 'No. 32/1, Bazaar Street, Sholinghur – 631 102, Ranipet District, Tamil Nadu',
        mapsLink: 'https://maps.google.com/?q=No.+32/1,+Bazaar+Street,+Sholinghur,+Tamil+Nadu+631102',
        embedSrc: 'https://maps.google.com/maps?q=Bazaar+Street,+Sholinghur,+Tamil+Nadu+631102&t=&z=15&ie=UTF8&iwloc=&output=embed',
        iframeTitle: 'Map showing Munesh Enterprises Head Office in Sholinghur'
      },
      thiruvallur: {
        label: 'Branch Office Address (Kakkalur, Thiruvallur)',
        address: 'No. 39, Bhakiyam New Town, Kakkalur, Thiruvallur – 602 003, Tamil Nadu',
        mapsLink: 'https://maps.google.com/?q=Bhakiyam+New+Town,+Kakkalur,+Thiruvallur,+Tamil+Nadu+602003',
        embedSrc: 'https://maps.google.com/maps?q=Kakkalur,+Thiruvallur,+Tamil+Nadu+602003&t=&z=14&ie=UTF8&iwloc=&output=embed',
        iframeTitle: 'Map showing Munesh Enterprises Branch Office in Kakkalur, Thiruvallur'
      }
    }
  };

  /* ------------------------------------------------------------------------
     2. REAL COMPLETED PROJECTS & CATALOG PORTFOLIO
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: 'flagship-multi-brand',
      title: 'Multi-Brand Optical Flagship',
      subtitle: 'LED shelving walls, glass island counters & ceiling lighting grid',
      category: 'showrooms',
      categoryLabel: 'Full Showrooms',
      image: 'images/hero-showroom-showcase.jpg',
      orientation: 'landscape',
      finish: 'Matte Slate & Warm White LED',
      lighting: 'Continuous Concealed Strip + Brand Headers',
      capacity: '450 – 650 Frames',
      machining: 'German CNC Modular',
      description: 'Turnkey modern optical showroom built with sleek charcoal-and-white modular shelving, illuminated brand headers (Tommy, Nike, Velocity, Fastrack, Scott), matching glass island counters, and waiting lounge layout.'
    },
    {
      id: 'wood-slat-boutique',
      title: 'Warm Wood Slat Showroom',
      subtitle: 'Fluted wood paneling, warm track spots & integrated reception',
      category: 'showrooms',
      categoryLabel: 'Full Showrooms',
      image: 'images/project-specssavers-wide.jpg',
      orientation: 'landscape',
      finish: 'Natural Teak Laminate & Matte Black',
      lighting: 'Warm 3000K Recessed Shelf LED',
      capacity: '300 – 450 Frames',
      machining: 'Precision Edge-Banded Modular',
      description: 'Complete boutique optical interior combining vertical fluted wood slats, tall full-length try-on mirrors, warm backlit tray shelves, and a matching POS counter.'
    },
    {
      id: 'boutique-reception-angle',
      title: 'Branded POS & Wall Display',
      subtitle: 'Coordinated checkout desk with dual mirrored frame bays',
      category: 'counters',
      categoryLabel: 'Counters & Desks',
      image: 'images/project-specssavers-angle.jpg',
      orientation: 'landscape',
      finish: 'Warm Oak & Matte White Top',
      lighting: 'Track Spotlights + Shelf LEDs',
      capacity: '280 – 420 Frames',
      machining: 'Modular Knock-Down System',
      description: 'Ergonomic reception counter finished in matching oak laminate with crisp CNC-applied brand signage, paired seamlessly beside illuminated display racks.'
    },
    {
      id: 'curved-desk-brand-wall',
      title: 'Curved Reception & Brand Wall',
      subtitle: 'L-shaped executive desk with backlit luxury brand lightboxes',
      category: 'showrooms',
      categoryLabel: 'Full Showrooms',
      image: 'images/project-brand-wall-curved.jpg',
      orientation: 'landscape',
      finish: 'Stone Grey, Walnut & Warm Cream',
      lighting: 'Dual-Tone Lightbox + Warm Shelf LED',
      capacity: '350 – 500 Frames',
      machining: 'Custom Curved German Laminate',
      description: 'Statement curved billing desk accompanied by twin glass-top spectacles counters and floor-to-ceiling modular shelving capped with illuminated brand lightboxes.'
    },
    {
      id: 'corner-brand-showcase',
      title: 'L-Shape Illuminated Corner Wall',
      subtitle: 'Wrap-around brand bays with recessed LED square niches',
      category: 'racks',
      categoryLabel: 'Wall Racks & LED',
      image: 'images/project-brand-wall-police.jpg',
      orientation: 'landscape',
      finish: 'Ash Wood & Olive Matte Base',
      lighting: 'Cool Header Boxes + Warm Shelves',
      capacity: '320 – 480 Frames',
      machining: 'German CNC Modular',
      description: 'Corner-optimized modular optical wall engineered to maximize display density while keeping every shelf evenly lit with zero dark shadows.'
    },
    {
      id: 'center-pillar-showroom',
      title: 'Center Pillar Display Showroom',
      subtitle: '360° illuminated column rack surrounded by oak & pegboard walls',
      category: 'showrooms',
      categoryLabel: 'Full Showrooms',
      image: 'images/project-center-pillar-showroom.jpg',
      orientation: 'landscape',
      finish: 'Walnut & Warm Honey Oak',
      lighting: 'Column Uplight + Backlit Pegboards',
      capacity: '400 – 580 Frames',
      machining: 'Custom Architectural Carpentry',
      description: 'Turns a structural shop pillar into a hero eyewear display tower flanked by backlit pegboard walls, walnut storage cabinets, and crisp floating shelves.'
    },
    {
      id: 'glass-cabinet-wall',
      title: 'Illuminated Glass Showcase Bays',
      subtitle: 'Dust-free sliding glass cabinets with branded top headers',
      category: 'towers',
      categoryLabel: 'Towers & Glass',
      image: 'images/project-glass-cabinets.jpg',
      orientation: 'landscape',
      finish: 'Dark Wenge & Frosted Acrylic',
      lighting: 'High-CRI Cool White Cabinet LED',
      capacity: '250 – 380 Frames',
      machining: 'Toughened Glass & Precision Tracks',
      description: 'Premium enclosed glass cabinets built for high-value designer collections (Vogue, Oakley, Ray-Ban) with full-height side mirrors and soft-close base drawers.'
    },
    {
      id: 'oak-pegboard-wall',
      title: 'Backlit Acrylic Pegboard Wall',
      subtitle: 'Clean high-capacity peg display with warm walnut niche accents',
      category: 'racks',
      categoryLabel: 'Wall Racks & LED',
      image: 'images/project-pegboard-oak-wall.jpg',
      orientation: 'landscape',
      finish: 'Walnut, Cream Oak & Opal Acrylic',
      lighting: 'Backlit LED Sheets + Warm Niches',
      capacity: '260 – 400 Frames',
      machining: 'Laser-Cut Acrylic & CNC Wood',
      description: 'Ultra-bright edge-to-edge backlit acrylic pegboard panels that make every frame rim pop cleanly — finished with warm illuminated accent niches and mirror strips.'
    },
    {
      id: 'warm-oak-portal',
      title: 'LED Arch Entrance & Warm Oak Shop',
      subtitle: 'Frameless warm-oak shopfront portal with full perimeter lighting',
      category: 'showrooms',
      categoryLabel: 'Full Showrooms',
      image: 'images/project-warm-oak-portal.jpg',
      orientation: 'landscape',
      finish: 'Natural Warm Oak & Clear Glass',
      lighting: 'Perimeter Profile LED + Back Wall',
      capacity: '220 – 340 Frames',
      machining: 'German CNC Modular',
      description: 'Eye-catching compact optical showroom framed with a glowing LED entrance arch, crystal-clear glass side shelves, and seamless lower storage cabinets.'
    },
    {
      id: 'warm-oak-glass-shelf',
      title: 'Glass Shelving & Mirror Wall',
      subtitle: 'Floating tempered-glass ledges with integrated vertical mirror',
      category: 'racks',
      categoryLabel: 'Wall Racks & LED',
      image: 'images/project-warm-oak-shelf.jpg',
      orientation: 'portrait',
      finish: 'Warm Oak Veneer & Frosted Back',
      lighting: 'Continuous Linear LED Profile',
      capacity: '140 – 220 Frames',
      machining: 'Precision Glass Hardware & CNC',
      description: 'Sleek vertical optical display crafted with polished-edge glass shelves against frosted backlit panels and generous lockable base cabinets.'
    },
    {
      id: 'reception-led-desk',
      title: 'Sculpted LED Reception Desk',
      subtitle: 'Curved walnut-and-gloss-white counter with concealed warm glow',
      category: 'counters',
      categoryLabel: 'Counters & Desks',
      image: 'images/project-reception-led.jpg',
      orientation: 'landscape',
      finish: 'Gloss White Acrylic & Walnut',
      lighting: 'Recessed Warm Contour LED',
      capacity: 'POS & Billing Station',
      machining: 'Custom CNC Contour Cut',
      description: 'Signature welcome counter featuring a swept architectural curve backlit with warm concealed LED strip lighting — sets a premium first impression at your entrance.'
    },
    {
      id: 'glass-island-counter',
      title: 'Glass-Top Eyeglass Display Counter',
      subtitle: 'Signature spectacles silhouette cutout & angled tray deck',
      category: 'counters',
      categoryLabel: 'Counters & Desks',
      image: 'images/project-island-counter.jpg',
      orientation: 'portrait',
      finish: 'Matte Grey, Ivory & Clear Glass',
      lighting: 'Ambient Showroom Overhead',
      capacity: '80 – 140 Frames / Unit',
      machining: 'CNC Cutout & Toughened Glass',
      description: 'Freestanding glass-top display island engineered to showcase fast-moving optical trays at waist height, with spacious lockable rear drawers.'
    },
    {
      id: 'standalone-display-tower',
      title: 'Lockable Glass Showcase Tower',
      subtitle: 'Vertical brand tower with hinged glass doors & storage drawers',
      category: 'towers',
      categoryLabel: 'Towers & Glass',
      image: 'images/project-rayban-tower.jpg',
      orientation: 'portrait',
      finish: 'Matte Black & Toughened Glass',
      lighting: 'Multi-Tier Cool White LED Bars',
      capacity: '30 – 45 Hero Frames',
      machining: 'Lockable Glass Hardware & CNC',
      description: 'Compact freestanding showcase tower ideal for featured collections, sunglasses, or entrance zones where space is limited but visibility matters.'
    },
    {
      id: 'essilor-pegboard-bay',
      title: 'Modular Acrylic Display Units',
      subtitle: 'Ready-to-install 3-bay pegboards with branded graphic headers',
      category: 'racks',
      categoryLabel: 'Wall Racks & LED',
      image: 'images/project-pegboard-setup.jpg',
      orientation: 'portrait',
      finish: 'Dark Walnut & Opal White Acrylic',
      lighting: 'Uniform Rear LED Panel',
      capacity: '240 – 360 Frames',
      machining: 'Modular Pre-Fab Installation',
      description: 'High-density modular wall racks with interchangeable top lightbox posters for Essilor, Bifocal/Progressive, and blue-light lens promotions.'
    },
    {
      id: 'magenta-gloss-showroom',
      title: 'Custom Brand Color Showroom',
      subtitle: 'High-gloss color-matched cabinetry tailored to brand identity',
      category: 'showrooms',
      categoryLabel: 'Full Showrooms',
      image: 'images/project-magenta-showroom.jpg',
      orientation: 'landscape',
      finish: 'High-Gloss Berry & Pure White',
      lighting: 'Backlit Pegboards + Warm Niches',
      capacity: '300 – 450 Frames',
      machining: 'Color-Matched Acrylic Laminate',
      description: 'Proves every Munesh Enterprises build is tailored to the client — bold high-gloss brand colors integrated seamlessly across counters, pegboards, and mirrors.'
    },
    {
      id: 'lifestyle-graphic-rack',
      title: 'Graphic Backlit Shelf Unit',
      subtitle: 'Edge-lit shelves backed by vibrant men, women & kids imagery',
      category: 'racks',
      categoryLabel: 'Wall Racks & LED',
      image: 'images/project-graphic-shelves.jpg',
      orientation: 'portrait',
      finish: 'Natural Walnut & Printed Acrylic',
      lighting: 'Warm Strip Under Every Shelf',
      capacity: '160 – 260 Frames',
      machining: 'Precision Grooved CNC Panels',
      description: 'Visual merchandising wall uniting functional shelf storage with full-height custom eyewear lifestyle graphics to guide customers across zones.'
    },
    {
      id: 'boutique-storefront-rayban',
      title: 'Ray-Ban, Oakley & Vogue Storefront',
      subtitle: 'Complete street-facing multi-brand wall with consultation seating',
      category: 'showrooms',
      categoryLabel: 'Full Showrooms',
      image: 'images/project-showroom-front.jpg',
      orientation: 'portrait',
      finish: 'Warm Grey, Matte White & Glass',
      lighting: 'Header Lightboxes + Warm Shelf LED',
      capacity: '260 – 400 Frames',
      machining: 'German CNC Modular',
      description: 'Clean inviting storefront layout designed for maximum street-side appeal, combining branded display bays, consultation chairs, and a sleek glass counter behind stainless stanchions.'
    },
    {
      id: 'showroom-corridor-counters',
      title: 'Walk-Through Showroom & Counters',
      subtitle: 'Backlit pegboard panels, angled display ledges & twin glass islands',
      category: 'counters',
      categoryLabel: 'Counters & Desks',
      image: 'images/project-showroom-corridor.jpg',
      orientation: 'landscape',
      finish: 'Walnut, Cream White & Clear Glass',
      lighting: 'Backlit Wall Boxes + Diagonal LEDs',
      capacity: '300 – 460 Frames',
      machining: 'Modular Knock-Down System',
      description: 'Efficient retail corridor uniting twin spectacles-cutout glass counters, illuminated tabletop try-on mirrors, backlit optical boards, and diagonal feature shelves.'
    },
    {
      id: 'wood-rack-grid-wall',
      title: 'Warm Timber Modular Grid Wall',
      subtitle: 'Floor-to-ceiling 3-bay illuminated shelving with lower storage',
      category: 'racks',
      categoryLabel: 'Wall Racks & LED',
      image: 'images/project-wood-rack-wall.jpg',
      orientation: 'portrait',
      finish: 'Honey Oak & Walnut Edge Trim',
      lighting: 'Warm 3000K Under-Shelf Strip LED',
      capacity: '220 – 340 Frames',
      machining: 'German CNC Edge-Banded',
      description: 'Warm timber-framed three-column wall rack featuring evenly spaced LED-lit shelves for sunglasses and frames, paired with generous hinged base cabinets.'
    },
    {
      id: 'brochure-company',
      title: 'Official Company Brochure',
      subtitle: '18 years experience, services, GSTIN & both Tamil Nadu offices',
      category: 'brochures',
      categoryLabel: 'Catalog Brochures',
      image: 'images/brochure-overview.jpg',
      orientation: 'landscape',
      finish: 'Official Print Edition',
      lighting: 'Full Company Profile',
      capacity: 'Pan-India Execution',
      machining: 'GSTIN: 33EUDPS7867E1Z7',
      description: 'Complete overview of Munesh Enterprises — our 18-year journey, German-machinery craftsmanship, 8 core services, direct phone numbers (9786567414 / 9894075323), Sholinghur Head Office, and Kakkalur Thiruvallur Branch.'
    },
    {
      id: 'brochure-collection',
      title: 'Eyewear Display Collection Catalog',
      subtitle: 'Reception desks, counters, display trays, mirrors & frame sheets',
      category: 'brochures',
      categoryLabel: 'Catalog Brochures',
      image: 'images/brochure-display-collection.jpg',
      orientation: 'landscape',
      finish: 'Product Spec Sheet',
      lighting: 'Trays · Desks · Sheets',
      capacity: 'Custom Sizes Available',
      machining: 'Manufactured In-House',
      description: 'Browse our accessory & furniture catalog featuring reception counters, glass showcase counters, velvet/acrylic eyewear trays, mirror frames, and wall display sheets.'
    }
  ];

  /* ------------------------------------------------------------------------
     3. ALL 5 REAL SHOWROOM WALKTHROUGH VIDEOS
     ------------------------------------------------------------------------ */
  const VIDEOS = [
    {
      id: 'tour-1',
      title: 'Modern Multi-Brand Showroom Tour',
      desc: 'Full walkthrough of illuminated wall bays, glass island counters, and warm lighting alignment.',
      badge: 'Reel 01 · Featured Build',
      src: 'videos/showroom-tour-1.mp4',
      poster: 'images/hero-showroom-showcase.jpg',
      featured: true
    },
    {
      id: 'tour-2',
      title: 'Custom Modular Rack Installation',
      desc: 'Close-up walkthrough showcasing precision shelf spacing, mirror clarity, and LED finish.',
      badge: 'Reel 02 · Craftsmanship',
      src: 'videos/showroom-tour-2.mp4',
      poster: 'images/project-center-pillar-showroom.jpg',
      featured: false
    },
    {
      id: 'tour-3',
      title: 'Quick Showroom Lighting Preview',
      desc: 'Short reel highlighting uniform backlit display panels and modern optical aesthetics.',
      badge: 'Reel 03 · Quick Preview',
      src: 'videos/showroom-tour-3.mp4',
      poster: 'images/project-pegboard-oak-wall.jpg',
      featured: false
    },
    {
      id: 'tour-4',
      title: 'Reception Desk & Display Walkthrough',
      desc: 'Real site footage featuring sculpted counters, brand lightboxes, and visitor layout.',
      badge: 'Reel 04 · Full Space',
      src: 'videos/showroom-tour-4.mp4',
      poster: 'images/project-brand-wall-curved.jpg',
      featured: false
    },
    {
      id: 'tour-5',
      title: 'Completed Boutique Showroom Reveal',
      desc: 'Comprehensive handover tour capturing wood finishes, glass units, and storage drawers.',
      badge: 'Reel 05 · Handover Tour',
      src: 'videos/showroom-tour-5.mp4',
      poster: 'images/project-specssavers-wide.jpg',
      featured: false
    }
  ];

  /* ------------------------------------------------------------------------
     4. LED LIGHTING & DISPLAY SYSTEM STUDIO
     ------------------------------------------------------------------------ */
  const DISPLAY_SYSTEMS = [
    {
      id: 'warm-oak',
      name: 'Warm Oak LED Portal & Shelves',
      tag: 'Boutique Favorite',
      desc: 'Natural oak laminates paired with concealed linear LED strips for a calm, high-trust retail mood.',
      image: 'images/project-warm-oak-portal.jpg',
      capacity: '180 – 320 Frames',
      lighting: 'Concealed Strip LED',
      machining: 'German CNC Modular'
    },
    {
      id: 'pegboard',
      name: 'Backlit Acrylic Pegboard Wall',
      tag: 'High Density',
      desc: 'Uniformly backlit opal acrylic sheets engineered to display maximum optical frames cleanly.',
      image: 'images/project-pegboard-oak-wall.jpg',
      capacity: '260 – 450 Frames',
      lighting: 'Edge-Lit Back Panel',
      machining: 'Laser Acrylic + CNC'
    },
    {
      id: 'glass-cabinet',
      name: 'Enclosed Glass Showcase Bays',
      tag: 'Luxury Brands',
      desc: 'Dust-protected toughened glass bays ideal for designer eyewear, sunglasses, and high-ticket frames.',
      image: 'images/project-glass-cabinets.jpg',
      capacity: '250 – 380 Frames',
      lighting: 'Multi-Tier Bar LED',
      machining: 'Toughened Glass Fit'
    },
    {
      id: 'reception-counter',
      name: 'Sculpted Reception & Counters',
      tag: 'First Impression',
      desc: 'Custom curved billing desks with warm contour glow and matching glass-top display islands.',
      image: 'images/project-reception-led.jpg',
      capacity: 'POS + Tray Display',
      lighting: 'Contour Accent LED',
      machining: 'Custom CNC Profile'
    }
  ];

  const LED_MOODS = {
    warm: {
      badge: 'Warm 3000K Mood',
      caption: 'Creates a refined boutique glow that enriches gold, tortoise, wood, and classic metal frames.',
      filter: 'sepia(0.18) saturate(1.08) brightness(0.99)',
      tint: 'rgba(255, 204, 128, 0.22)'
    },
    neutral: {
      badge: 'Neutral 4000K Mood',
      caption: 'Balanced true-to-life daylight ideal for showing accurate lens tints and everyday frame colours.',
      filter: 'contrast(1.03) brightness(1.02)',
      tint: 'rgba(255, 250, 235, 0.08)'
    },
    crisp: {
      badge: 'Crisp Studio 6000K Mood',
      caption: 'High-clarity bright white illumination that makes modern acrylic walls and sunglasses sparkle.',
      filter: 'contrast(1.06) brightness(1.06) saturate(0.94)',
      tint: 'rgba(195, 224, 255, 0.22)'
    }
  };

  /* ------------------------------------------------------------------------
     5. 8 OFFICIAL SERVICES (Verbatim From Munesh Enterprises Brochure)
     ------------------------------------------------------------------------ */
  const SERVICES = [
    {
      title: 'Modular Showroom Designing',
      desc: 'Precision-engineered modular layouts that install cleanly without interrupting your ongoing shop sales.',
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>'
    },
    {
      title: 'Affordable Showroom Designing',
      desc: 'Smart budgeting and planning expertise delivering a high-impact showroom aesthetic within your target budget.',
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>'
    },
    {
      title: 'Product Designing',
      desc: 'Custom-proportioned wall racks, island counters, reception desks, and compact showcase towers.',
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>'
    },
    {
      title: 'Visual Merchandising',
      desc: 'Strategic frame zoning, backlit brand headers, and balanced lighting that guide customer attention.',
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="3"/><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/></svg>'
    },
    {
      title: 'Trays Manufacturing',
      desc: 'In-house velvet, acrylic, and rigid compartment display trays built to protect and showcase every frame.',
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 7h18l-2 11H5L3 7z"/><path d="M8 7v11M16 7v11"/></svg>'
    },
    {
      title: 'Mirrors Manufacturing',
      desc: 'Optical-grade counter mirrors and full-length framed wall mirrors integrated into display bays.',
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="m9 8 4-4M9 14l6-6"/></svg>'
    },
    {
      title: 'Customized Unit',
      desc: 'Made-to-measure corner units, center pillar racks, and lockable storage tailored to tricky floor plans.',
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>'
    },
    {
      title: 'Designing for Brands',
      desc: 'Illuminated header lightboxes, acrylic signage, and cohesive colour schemes for national & store brands.',
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'
    }
  ];

  /* ------------------------------------------------------------------------
     6. STATE & STORAGE
     ------------------------------------------------------------------------ */
  const STORAGE_KEYS = {
    shortlist: 'munesh_shortlist_v1',
    lastQuote: 'munesh_last_quote_v1'
  };

  let state = {
    category: 'all',
    sort: 'featured',
    customFilterIds: null,
    customFilterLabel: '',
    shortlist: loadJSON(STORAGE_KEYS.shortlist, []),
    activeProjectId: null,
    activeVideoIdx: 0,
    studioSystemId: 'warm-oak',
    studioLed: 'warm',
    plannerStep: 1,
    plannerAnswers: { size: null, style: null, addon: null },
    selectedSpaceSlot: '250 – 500 sq.ft',
    activeBranch: 'sholinghur'
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore storage errors */
    }
  }

  /* ------------------------------------------------------------------------
     7. UTILITIES & MODERN DIALOG HELPERS
     ------------------------------------------------------------------------ */
  let toastTimer;
  function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('visible'), 2800);
  }

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[c]));
  }

  function buildWhatsAppUrl(text) {
    return `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }

  function openDialog(id) {
    const dlg = document.getElementById(id);
    if (dlg && !dlg.open) dlg.showModal();
  }

  function closeDialog(id) {
    const dlg = document.getElementById(id);
    if (dlg && dlg.open) dlg.close();
  }

  // Fallback for <dialog closedby="any"> where not natively supported (Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      });
    }
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      showToast(text);
    }
  }

  /* ------------------------------------------------------------------------
     8. LIVE OFFICE STATUS (IST Asia/Kolkata)
     ------------------------------------------------------------------------ */
  function updateOfficeStatus() {
    const pill = document.getElementById('shop-status-pill');
    const text = document.getElementById('shop-status-text');
    if (!pill || !text) return;

    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).formatToParts(now);
      const day = parts.find((p) => p.type === 'weekday')?.value || '';
      const h = Number(parts.find((p) => p.type === 'hour')?.value || 0);
      const m = Number(parts.find((p) => p.type === 'minute')?.value || 0);
      const nowHours = h + m / 60;
      const isSunday = day === 'Sun';
      const isOpen = !isSunday && nowHours >= SHOP_CONFIG.openHour && nowHours < SHOP_CONFIG.closeHour;

      pill.classList.toggle('is-closed', !isOpen);
      if (isSunday) {
        text.textContent = 'Sunday · Calls & Appointments Open';
      } else if (isOpen) {
        text.textContent = 'Open Now · Call +91 97865 67414';
      } else {
        text.textContent = 'Closed · Opens Mon–Sat 9:30 AM IST';
      }
    } catch {
      text.textContent = 'Mon–Sat · 9:30 AM – 8:30 PM IST';
    }
  }

  /* ------------------------------------------------------------------------
     9. PROJECT GALLERY RENDERING, TABS & SORT
     ------------------------------------------------------------------------ */
  function getFilteredProjects() {
    let items = [...PROJECTS];
    if (state.customFilterIds) {
      items = items.filter((p) => state.customFilterIds.includes(p.id));
    } else if (state.category !== 'all') {
      items = items.filter((p) => p.category === state.category);
    }

    if (state.sort === 'title-asc') {
      items.sort((a, b) => a.title.localeCompare(b.title));
    } else if (state.sort === 'category') {
      items.sort((a, b) => a.categoryLabel.localeCompare(b.categoryLabel));
    }
    return items;
  }

  function renderGallery() {
    const grid = document.getElementById('gallery-grid');
    const countEl = document.getElementById('result-count');
    const banner = document.getElementById('active-filter-banner');
    const bannerText = document.getElementById('active-filter-text');
    if (!grid) return;

    const items = getFilteredProjects();
    if (countEl) {
      countEl.textContent = `${items.length} ${items.length === 1 ? 'item' : 'items'}`;
    }

    if (banner && bannerText) {
      if (state.customFilterIds) {
        banner.hidden = false;
        bannerText.textContent = state.customFilterLabel;
      } else {
        banner.hidden = true;
      }
    }

    if (!items.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3 style="font-family:var(--font-serif);font-size:1.6rem;margin:0 0 0.5rem;color:var(--emerald);">No matching projects found</h3>
          <p style="color:var(--ink-secondary);margin:0 0 1.25rem;">Try switching tabs or viewing all completed Munesh Enterprises works.</p>
          <button type="button" class="btn-secondary btn-sm" id="empty-reset-btn">Show All Works</button>
        </div>
      `;
      document.getElementById('empty-reset-btn')?.addEventListener('click', resetFilters);
      return;
    }

    grid.innerHTML = items.map((item) => {
      const saved = state.shortlist.includes(item.id);
      return `
        <article class="gallery-card">
          <div class="gallery-card-media ${item.orientation === 'portrait' ? 'is-portrait' : ''}" data-view-id="${item.id}" role="button" tabindex="0" aria-label="View details for ${escapeHTML(item.title)}">
            <img src="${item.image}" alt="${escapeHTML(item.title)} — ${escapeHTML(item.subtitle)}" loading="lazy" decoding="async">
            <span class="card-cat-badge">${escapeHTML(item.categoryLabel)}</span>
            <button type="button" class="gallery-card-save" data-save-id="${item.id}" aria-pressed="${saved}" aria-label="${saved ? 'Remove from' : 'Save to'} quote shortlist: ${escapeHTML(item.title)}" title="${saved ? 'Saved in shortlist' : 'Save for quote'}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
              </svg>
            </button>
          </div>
          <div class="gallery-card-body">
            <h3 class="gallery-card-title">${escapeHTML(item.title)}</h3>
            <p class="gallery-card-sub">${escapeHTML(item.subtitle)}</p>
            <div class="gallery-card-links">
              <button type="button" class="editorial-link" data-view-id="${item.id}">Inspect Build</button>
              <button type="button" class="editorial-link is-muted" data-enquire-id="${item.id}">Get Quote</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function setCategory(cat) {
    state.category = cat;
    state.customFilterIds = null;
    state.customFilterLabel = '';

    const tabs = [...document.querySelectorAll('#category-tabs .filter-tab')];
    for (const tab of tabs) {
      const selected = tab.dataset.category === cat;
      tab.setAttribute('aria-selected', String(selected));
      if (selected) {
        tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        document.getElementById('gallery-grid')?.setAttribute('aria-labelledby', tab.id);
      }
    }
    renderGallery();
  }

  function resetFilters() {
    state.sort = 'featured';
    const sortEl = document.getElementById('sort-select');
    if (sortEl) sortEl.value = 'featured';
    setCategory('all');
  }

  function setupCategoryTabs() {
    const tablist = document.getElementById('category-tabs');
    if (!tablist) return;
    const tabs = [...tablist.querySelectorAll('.filter-tab')];

    tablist.addEventListener('click', (e) => {
      const tab = e.target.closest('.filter-tab');
      if (!tab) return;
      setCategory(tab.dataset.category);
    });

    tablist.addEventListener('keydown', (e) => {
      const idx = tabs.indexOf(document.activeElement);
      if (idx === -1) return;
      let nextIdx = idx;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabs.length - 1;
      else return;

      e.preventDefault();
      tabs[nextIdx].focus();
      setCategory(tabs[nextIdx].dataset.category);
    });

    document.getElementById('sort-select')?.addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderGallery();
    });

    document.getElementById('clear-filter-btn')?.addEventListener('click', resetFilters);
  }

  /* ------------------------------------------------------------------------
     10. SHORTLIST DRAWER (localStorage + WhatsApp to D. Subramanian)
     ------------------------------------------------------------------------ */
  function toggleShortlist(id) {
    const item = PROJECTS.find((p) => p.id === id);
    if (!item) return;

    const idx = state.shortlist.indexOf(id);
    if (idx >= 0) {
      state.shortlist.splice(idx, 1);
      showToast(`Removed "${item.title}" from shortlist`);
    } else {
      state.shortlist.push(id);
      showToast(`Saved "${item.title}" to Quote Shortlist`);
    }
    saveJSON(STORAGE_KEYS.shortlist, state.shortlist);
    updateShortlistBadge();
    renderGallery();
    renderShortlistDrawer();
  }

  function updateShortlistBadge() {
    const badge = document.getElementById('shortlist-count');
    if (!badge) return;
    const count = state.shortlist.length;
    badge.textContent = String(count);
    badge.hidden = count === 0;
  }

  function renderShortlistDrawer() {
    const body = document.getElementById('shortlist-body');
    const waBtn = document.getElementById('send-shortlist-wa-btn');
    const clearBtn = document.getElementById('clear-shortlist-btn');
    if (!body) return;

    const savedItems = state.shortlist
      .map((id) => PROJECTS.find((p) => p.id === id))
      .filter(Boolean);

    if (!savedItems.length) {
      body.innerHTML = `
        <div style="text-align:center;padding:3rem 1rem;color:var(--ink-secondary);">
          <p style="font-family:var(--font-serif);font-size:1.5rem;color:var(--emerald);margin:0 0 0.5rem;">Your Quote Shortlist Is Empty</p>
          <p style="font-size:0.9rem;margin:0 0 1.25rem;">Tap the bookmark icon on any showroom photo or display unit to share your reference list directly with D. Subramanian.</p>
          <button type="button" class="btn-secondary btn-sm" data-close-dialog="shortlist-drawer">Browse Portfolio</button>
        </div>
      `;
      if (waBtn) waBtn.disabled = true;
      if (clearBtn) clearBtn.disabled = true;
      return;
    }

    if (waBtn) waBtn.disabled = false;
    if (clearBtn) clearBtn.disabled = false;

    body.innerHTML = `
      <p style="font-size:0.86rem;color:var(--ink-secondary);margin:0 0 1rem;">
        Send these reference designs to <strong>D. Subramanian</strong> (+91 97865 67414) on WhatsApp for a tailored estimate:
      </p>
      ${savedItems.map((item) => `
        <div class="tryon-item">
          <img src="${item.image}" alt="${escapeHTML(item.title)}">
          <div>
            <h3>${escapeHTML(item.title)}</h3>
            <p>${escapeHTML(item.categoryLabel)} &bull; ${escapeHTML(item.finish)}</p>
          </div>
          <button type="button" class="close-btn" data-remove-shortlist="${item.id}" aria-label="Remove ${escapeHTML(item.title)}">&times;</button>
        </div>
      `).join('')}
    `;
  }

  /* ------------------------------------------------------------------------
     11. PROJECT LIGHTBOX / QUICK-VIEW MODAL (with Prev/Next Navigation)
     ------------------------------------------------------------------------ */
  function openProjectModal(id) {
    const item = PROJECTS.find((p) => p.id === id);
    if (!item) return;
    state.activeProjectId = id;

    const titleEl = document.getElementById('project-modal-title');
    const bodyEl = document.getElementById('project-modal-body');
    if (!titleEl || !bodyEl) return;

    const saved = state.shortlist.includes(item.id);
    titleEl.textContent = item.title;
    bodyEl.innerHTML = `
      <div class="product-modal-grid">
        <div class="product-modal-img-wrap">
          <img src="${item.image}" alt="${escapeHTML(item.title)} — ${escapeHTML(item.subtitle)}">
        </div>
        <div>
          <span class="section-eyebrow">${escapeHTML(item.categoryLabel)}</span>
          <p style="color:var(--ink-secondary);margin:0.25rem 0 1rem;font-size:0.95rem;">${escapeHTML(item.description)}</p>

          <div class="spec-grid">
            <div class="spec-item"><span>Finish</span><strong>${escapeHTML(item.finish)}</strong></div>
            <div class="spec-item"><span>Lighting</span><strong>${escapeHTML(item.lighting)}</strong></div>
            <div class="spec-item"><span>Capacity</span><strong>${escapeHTML(item.capacity)}</strong></div>
            <div class="spec-item"><span>Build Method</span><strong>${escapeHTML(item.machining)}</strong></div>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:0.7rem;margin-top:1.25rem;">
            <button type="button" class="btn-primary btn-sm" id="modal-enquire-btn">Request Quote</button>
            <button type="button" class="btn-secondary btn-sm" id="modal-save-btn">${saved ? 'Saved in Shortlist' : 'Add to Shortlist'}</button>
            <a class="btn-whatsapp btn-sm" href="${buildWhatsAppUrl(`Vanakkam D. Subramanian (Munesh Enterprises), I liked "${item.title}" (${item.categoryLabel}). Please share details and quotation for a similar setup.`)}" target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
          </div>
        </div>
      </div>
    `;

    document.getElementById('modal-save-btn')?.addEventListener('click', (e) => {
      toggleShortlist(item.id);
      const isNowSaved = state.shortlist.includes(item.id);
      e.currentTarget.textContent = isNowSaved ? 'Saved in Shortlist' : 'Add to Shortlist';
    });

    document.getElementById('modal-enquire-btn')?.addEventListener('click', () => {
      closeDialog('project-dialog');
      openBookingModal('Specific Project Enquiry', `Interested in a build similar to "${item.title}" (${item.finish}).`);
    });

    openDialog('project-dialog');
  }

  function stepProject(delta) {
    if (!state.activeProjectId) return;
    const idx = PROJECTS.findIndex((p) => p.id === state.activeProjectId);
    const nextIdx = (idx + delta + PROJECTS.length) % PROJECTS.length;
    openProjectModal(PROJECTS[nextIdx].id);
  }

  /* ------------------------------------------------------------------------
     12. REAL SHOWROOM VIDEO WALKTHROUGH REELS & CINEMA LIGHTBOX
     ------------------------------------------------------------------------ */
  function renderVideos() {
    const grid = document.getElementById('video-grid');
    if (!grid) return;

    grid.innerHTML = VIDEOS.map((vid, idx) => `
      <article class="video-card ${vid.featured ? 'is-featured' : ''}">
        <button type="button" class="video-thumb-btn" data-video-idx="${idx}" aria-label="Play video: ${escapeHTML(vid.title)}">
          <img src="${vid.poster}" alt="${escapeHTML(vid.title)} thumbnail" loading="lazy">
          <span class="video-badge">${escapeHTML(vid.badge)}</span>
          <span class="video-play-ring" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </span>
        </button>
        <div class="video-card-body">
          <h3>${escapeHTML(vid.title)}</h3>
          <p>${escapeHTML(vid.desc)}</p>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('[data-video-idx]').forEach((btn) => {
      btn.addEventListener('click', () => openVideoModal(Number(btn.dataset.videoIdx)));
    });
  }

  function openVideoModal(idx) {
    const safeIdx = (idx + VIDEOS.length) % VIDEOS.length;
    state.activeVideoIdx = safeIdx;
    const vid = VIDEOS[safeIdx];
    const videoEl = document.getElementById('lightbox-video');
    const titleEl = document.getElementById('video-modal-title');
    const descEl = document.getElementById('video-modal-desc');
    const waEl = document.getElementById('video-modal-wa');

    if (titleEl) titleEl.textContent = vid.title;
    if (descEl) descEl.textContent = vid.desc;
    if (waEl) {
      waEl.href = buildWhatsAppUrl(`Vanakkam D. Subramanian (Munesh Enterprises), I watched "${vid.title}" on your website and would like a quotation for a similar optical showroom.`);
    }
    if (videoEl) {
      videoEl.src = vid.src;
      videoEl.poster = vid.poster;
      videoEl.load();
      openDialog('video-dialog');
      videoEl.play().catch(() => { /* autoplay may require click in some browsers */ });
    }
  }

  function setupVideoModal() {
    const dlg = document.getElementById('video-dialog');
    const videoEl = document.getElementById('lightbox-video');

    dlg?.addEventListener('close', () => {
      if (videoEl) {
        videoEl.pause();
        videoEl.currentTime = 0;
      }
    });

    document.getElementById('prev-video-btn')?.addEventListener('click', () => openVideoModal(state.activeVideoIdx - 1));
    document.getElementById('next-video-btn')?.addEventListener('click', () => openVideoModal(state.activeVideoIdx + 1));
    document.getElementById('hero-watch-tour-btn')?.addEventListener('click', () => openVideoModal(0));
  }

  /* ------------------------------------------------------------------------
     13. INTERACTIVE 3-STEP SHOWROOM DESIGN & BUDGET PLANNER
     ------------------------------------------------------------------------ */
  const PLANNER_STEPS = [
    {
      step: 1,
      key: 'size',
      question: 'What is the approximate size of your optical showroom?',
      options: [
        { value: 'compact', label: 'Compact (150–300 sq.ft)', sub: 'Smart wall racks, compact counter & bright mirrors' },
        { value: 'standard', label: 'Standard (300–600 sq.ft)', sub: 'Full multi-brand walls, island counter & billing desk' },
        { value: 'flagship', label: 'Flagship (600–1,200+ sq.ft)', sub: 'Luxury glass cabinets, center pillar & lounge zone' },
        { value: 'upgrade', label: 'Modular Upgrade / Units', sub: 'Replace racks, add reception desk, trays or mirrors' }
      ]
    },
    {
      step: 2,
      key: 'style',
      question: 'Which showroom aesthetic fits your brand best?',
      options: [
        { value: 'warm-oak', label: 'Warm Oak & Soft LED', sub: 'Inviting boutique wood tones & linear lighting' },
        { value: 'pegboard', label: 'Backlit Acrylic Pegboards', sub: 'Crisp high-density frame walls with bright backing' },
        { value: 'glass', label: 'Luxury Glass Cabinets', sub: 'Dust-free hinged/sliding showcases for top brands' },
        { value: 'custom-color', label: 'Custom Brand Color', sub: 'High-gloss laminate matched to your logo theme' }
      ]
    },
    {
      step: 3,
      key: 'addon',
      question: 'Which priority add-on do you need included?',
      options: [
        { value: 'reception', label: 'Sculpted Reception Desk', sub: 'LED-accented billing counter tailored to your entry' },
        { value: 'counters', label: 'Glass Island Counters', sub: 'Centre display decks with rear lockable storage' },
        { value: 'trays', label: 'Trays, Mirrors & Sheets', sub: 'In-house manufactured velvet/acrylic display accessories' },
        { value: 'branding', label: 'Complete Brand Headers', sub: 'Illuminated logo boxes & visual merchandising' }
      ]
    }
  ];

  function getPlannerResult() {
    const { size, style, addon } = state.plannerAnswers;
    const timelineMap = {
      compact: '10 – 15 Days Fabrication + Quick Setup',
      standard: '15 – 22 Days Turnkey Delivery',
      flagship: '22 – 35 Days Complete Execution',
      upgrade: '5 – 12 Days Zero-Disruption Install'
    };
    const moduleMap = {
      compact: '2–3 Wall Racks · 1 Counter · Mirror',
      standard: '4–6 Brand Bays · 2 Islands · Reception',
      flagship: 'Full Perimeter Bays · Glass Towers · Pillar',
      upgrade: 'Custom Modular Add-On Units'
    };

    const recIds = [];
    if (style === 'warm-oak') recIds.push('warm-oak-portal', 'wood-slat-boutique');
    else if (style === 'pegboard') recIds.push('oak-pegboard-wall', 'essilor-pegboard-bay');
    else if (style === 'glass') recIds.push('glass-cabinet-wall', 'standalone-display-tower');
    else recIds.push('magenta-gloss-showroom', 'curved-desk-brand-wall');

    if (addon === 'reception' && !recIds.includes('reception-led-desk')) recIds[1] = 'reception-led-desk';
    if (addon === 'counters' && !recIds.includes('glass-island-counter')) recIds[1] = 'glass-island-counter';
    if (addon === 'branding' && !recIds.includes('flagship-multi-brand')) recIds[1] = 'flagship-multi-brand';

    const recs = recIds.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);
    return {
      timeline: timelineMap[size] || '15 – 20 Days',
      modules: moduleMap[size] || 'Modular Optical Display Suite',
      recs
    };
  }

  function renderPlanner() {
    const shell = document.getElementById('planner-shell');
    if (!shell) return;

    const progressHtml = `
      <div class="quiz-progress">
        <div class="quiz-steps">
          ${[1, 2, 3].map((n) => {
            const cls = state.plannerStep === n ? 'is-active' : state.plannerStep > n ? 'is-done' : '';
            return `<span class="quiz-step-pill ${cls}"><span class="quiz-step-num">${n}</span>Step ${n}</span>`;
          }).join('')}
        </div>
        ${state.plannerStep > 1 ? `<button type="button" class="editorial-link" id="planner-restart-btn">Restart</button>` : ''}
      </div>
    `;

    if (state.plannerStep <= 3) {
      const cfg = PLANNER_STEPS[state.plannerStep - 1];
      const currentVal = state.plannerAnswers[cfg.key];
      shell.innerHTML = `
        ${progressHtml}
        <h3 class="quiz-question">${cfg.question}</h3>
        <div class="quiz-options">
          ${cfg.options.map((opt) => `
            <button type="button" class="quiz-option" data-plan-val="${opt.value}" aria-pressed="${currentVal === opt.value}">
              <strong>${opt.label}</strong>
              <small>${opt.sub}</small>
            </button>
          `).join('')}
        </div>
        <div class="quiz-nav">
          <button type="button" class="btn-secondary btn-sm" id="planner-back-btn" ${state.plannerStep === 1 ? 'disabled' : ''}>Back</button>
          <button type="button" class="btn-primary btn-sm" id="planner-next-btn" ${!currentVal ? 'disabled' : ''}>
            ${state.plannerStep === 3 ? 'See Recommended Plan' : 'Continue'}
          </button>
        </div>
      `;

      shell.querySelectorAll('.quiz-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.plannerAnswers[cfg.key] = btn.dataset.planVal;
          renderPlanner();
        });
      });

      document.getElementById('planner-back-btn')?.addEventListener('click', () => {
        if (state.plannerStep > 1) {
          state.plannerStep--;
          renderPlanner();
        }
      });

      document.getElementById('planner-next-btn')?.addEventListener('click', () => {
        if (!state.plannerAnswers[cfg.key]) return;
        state.plannerStep++;
        renderPlanner();
      });
    } else {
      const result = getPlannerResult();
      const summaryText = `Vanakkam D. Subramanian (Munesh Enterprises),\nI used your Showroom Planner:\n• Space: ${state.plannerAnswers.size}\n• Finish Style: ${state.plannerAnswers.style}\n• Priority Add-on: ${state.plannerAnswers.addon}\n• Suggested Modules: ${result.modules}\n• Reference Builds: ${result.recs.map((r) => r.title).join(', ')}\nPlease share an approximate budget & consultation slot.`;

      shell.innerHTML = `
        ${progressHtml}
        <div class="quiz-result-grid">
          <div>
            <span class="section-eyebrow">Your Tailored Showroom Blueprint</span>
            <h3 class="quiz-question" style="margin-bottom:0.5rem;">Recommended Modular Configuration</h3>
            <p style="color:var(--ink-secondary);margin:0;">Crafted on advanced German machinery and installed cleanly with minimal shop downtime. Exact pricing is confirmed after measuring your floor plan.</p>
            <div class="planner-summary-specs">
              <div class="planner-spec-box">
                <span>Suggested Units</span>
                <strong>${escapeHTML(result.modules)}</strong>
              </div>
              <div class="planner-spec-box">
                <span>Estimated Timeline</span>
                <strong>${escapeHTML(result.timeline)}</strong>
              </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
              <a href="${buildWhatsAppUrl(summaryText)}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp btn-sm">Send Plan on WhatsApp</a>
              <button type="button" class="btn-primary btn-sm" id="planner-book-btn">Book Free Measurement</button>
              <button type="button" class="btn-secondary btn-sm" id="planner-filter-btn">View in Gallery</button>
            </div>
          </div>
          <div class="quiz-rec-cards">
            ${result.recs.map((item) => `
              <div class="mini-frame-card">
                <img src="${item.image}" alt="${escapeHTML(item.title)}">
                <h4>${escapeHTML(item.title)}</h4>
                <button type="button" class="editorial-link" data-view-id="${item.id}">Inspect Build</button>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      document.getElementById('planner-book-btn')?.addEventListener('click', () => {
        openBookingModal('Complete Optical Showroom Design', `Planner selections: ${state.plannerAnswers.size}, ${state.plannerAnswers.style}, add-on: ${state.plannerAnswers.addon}.`);
      });

      document.getElementById('planner-filter-btn')?.addEventListener('click', () => {
        state.customFilterIds = result.recs.map((r) => r.id);
        state.customFilterLabel = 'Matched designs from your Showroom Planner';
        renderGallery();
        document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
      });
    }

    document.getElementById('planner-restart-btn')?.addEventListener('click', () => {
      state.plannerStep = 1;
      state.plannerAnswers = { size: null, style: null, addon: null };
      renderPlanner();
    });
  }

  /* ------------------------------------------------------------------------
     14. LED FINISH & DISPLAY SYSTEM STUDIO
     ------------------------------------------------------------------------ */
  function renderStudio() {
    const controls = document.getElementById('display-system-controls');
    if (!controls) return;

    controls.innerHTML = DISPLAY_SYSTEMS.map((sys) => `
      <button type="button" class="lens-option" data-system-id="${sys.id}" aria-pressed="${sys.id === state.studioSystemId}">
        <div class="lens-option-top">
          <strong>${escapeHTML(sys.name)}</strong>
          <span class="lens-option-price">${escapeHTML(sys.tag)}</span>
        </div>
        <p>${escapeHTML(sys.desc)}</p>
      </button>
    `).join('');

    controls.querySelectorAll('.lens-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.studioSystemId = btn.dataset.systemId;
        renderStudio();
      });
    });

    const active = DISPLAY_SYSTEMS.find((s) => s.id === state.studioSystemId) || DISPLAY_SYSTEMS[0];
    const mood = LED_MOODS[state.studioLed] || LED_MOODS.warm;
    const img = document.getElementById('studio-preview-img');
    const overlay = document.getElementById('studio-tint-overlay');
    const badge = document.getElementById('studio-badge');
    const caption = document.getElementById('studio-caption-text');

    if (img) {
      img.src = active.image;
      img.alt = `${active.name} under ${mood.badge}`;
      img.style.filter = mood.filter;
    }
    if (overlay) overlay.style.background = mood.tint;
    if (badge) badge.textContent = mood.badge;
    if (caption) caption.textContent = mood.caption;

    document.getElementById('spec-capacity').textContent = active.capacity;
    document.getElementById('spec-lighting').textContent = active.lighting;
    document.getElementById('spec-machining').textContent = active.machining;

    document.querySelectorAll('.scene-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.led === state.studioLed));
    });
  }

  /* ------------------------------------------------------------------------
     15. 8 OFFICIAL SERVICES GRID
     ------------------------------------------------------------------------ */
  function renderServices() {
    const grid = document.getElementById('services-grid');
    if (!grid) return;

    grid.innerHTML = SERVICES.map((svc) => `
      <div class="service-card">
        <div class="service-icon" aria-hidden="true">${svc.svg}</div>
        <h3>${escapeHTML(svc.title)}</h3>
        <p>${escapeHTML(svc.desc)}</p>
        <button type="button" class="editorial-link" data-service-enquire="${escapeHTML(svc.title)}">Enquire Now</button>
      </div>
    `).join('');

    grid.querySelectorAll('[data-service-enquire]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openBookingModal('Complete Optical Showroom Design', `Enquiry regarding service: ${btn.dataset.serviceEnquire}`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     16. DUAL-BRANCH ADDRESS & MAP SWITCHER
     ------------------------------------------------------------------------ */
  function switchBranch(branchKey) {
    const data = SHOP_CONFIG.branches[branchKey];
    if (!data) return;
    state.activeBranch = branchKey;

    document.querySelectorAll('.branch-tab').forEach((tab) => {
      tab.setAttribute('aria-selected', String(tab.dataset.branch === branchKey));
    });

    const labelEl = document.getElementById('active-branch-label');
    const addrEl = document.getElementById('shop-address');
    const linkEl = document.getElementById('branch-maps-link');
    const iframeEl = document.getElementById('branch-map-iframe');

    if (labelEl) labelEl.textContent = data.label;
    if (addrEl) addrEl.textContent = data.address;
    if (linkEl) linkEl.href = data.mapsLink;
    if (iframeEl) {
      iframeEl.src = data.embedSrc;
      iframeEl.title = data.iframeTitle;
    }
  }

  /* ------------------------------------------------------------------------
     17. INSTANT SEARCH DIALOG
     ------------------------------------------------------------------------ */
  function renderSearchResults(query) {
    const container = document.getElementById('search-results');
    if (!container) return;
    const q = query.trim().toLowerCase();

    const hits = PROJECTS.filter((item) =>
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q) ||
      item.finish.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q)
    );

    const quickLinks = [
      { label: 'Watch Showroom Video Tours (5 Real Reels)', href: '#videos' },
      { label: 'Plan Your Optical Showroom Setup (Interactive)', href: '#estimator' },
      { label: 'Services: Trays, Mirrors & Modular Showrooms', href: '#services' },
      { label: 'Request Free Quote from D. Subramanian', action: () => openBookingModal() },
      { label: 'Sholinghur & Kakkalur Thiruvallur Addresses', href: '#visit' }
    ].filter((l) => !q || l.label.toLowerCase().includes(q));

    let html = '';
    for (const item of hits) {
      html += `
        <button type="button" class="search-result-row" data-search-project="${item.id}">
          <img src="${item.image}" alt="${escapeHTML(item.title)}">
          <div>
            <strong style="font-family:var(--font-serif);font-size:1.18rem;color:var(--emerald);display:block;">${escapeHTML(item.title)}</strong>
            <span style="font-size:0.78rem;color:var(--ink-muted);">${escapeHTML(item.categoryLabel)} &bull; ${escapeHTML(item.finish)}</span>
          </div>
        </button>
      `;
    }

    for (const link of quickLinks) {
      html += `
        <button type="button" class="search-result-row" data-search-link="${encodeURIComponent(link.label)}">
          <div style="width:62px;height:46px;display:grid;place-items:center;background:var(--gold-tint);color:var(--emerald);flex:none;font-weight:600;">↗</div>
          <div><strong style="font-weight:500;font-size:0.9rem;color:var(--emerald);">${escapeHTML(link.label)}</strong></div>
        </button>
      `;
    }

    container.innerHTML = html || `<p style="text-align:center;color:var(--ink-muted);padding:1.5rem 0;">No matches for “${escapeHTML(query)}”. Try “LED wall”, “pegboard”, “reception”, “tower”, or “trays”.</p>`;

    container.querySelectorAll('[data-search-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeDialog('search-dialog');
        openProjectModal(btn.dataset.searchProject);
      });
    });

    container.querySelectorAll('[data-search-link]').forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        const chosen = quickLinks[idx];
        closeDialog('search-dialog');
        if (chosen?.action) chosen.action();
        else if (chosen?.href) document.querySelector(chosen.href)?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  /* ------------------------------------------------------------------------
     18. QUOTE / SITE CONSULTATION MODAL
     ------------------------------------------------------------------------ */
  function openBookingModal(service = 'Complete Optical Showroom Design', note = '') {
    const form = document.getElementById('booking-form');
    const confirmView = document.getElementById('booking-confirm-view');
    const errorEl = document.getElementById('booking-error');
    const serviceEl = document.getElementById('book-service');
    const noteEl = document.getElementById('book-note');

    if (form && confirmView) {
      form.hidden = false;
      confirmView.hidden = true;
    }
    if (errorEl) errorEl.hidden = true;
    if (serviceEl) {
      const matched = [...serviceEl.options].some((o) => o.value === service);
      serviceEl.value = matched ? service : serviceEl.options[0].value;
    }
    if (noteEl && note) noteEl.value = note;

    openDialog('booking-dialog');
  }

  function setupBookingForm() {
    const form = document.getElementById('booking-form');
    const confirmView = document.getElementById('booking-confirm-view');
    const errorEl = document.getElementById('booking-error');

    document.querySelectorAll('#space-slots .slot-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedSpaceSlot = btn.dataset.slot;
        document.querySelectorAll('#space-slots .slot-btn').forEach((b) =>
          b.setAttribute('aria-pressed', String(b === btn))
        );
      });
    });

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('book-name').value.trim();
      const phone = document.getElementById('book-phone').value.trim();
      const city = document.getElementById('book-city').value.trim();
      const service = document.getElementById('book-service').value;
      const note = document.getElementById('book-note').value.trim();

      if (!name || phone.replace(/\D/g, '').length < 10) {
        errorEl.textContent = 'Please enter your name and a valid 10-digit mobile number.';
        errorEl.hidden = false;
        return;
      }

      errorEl.hidden = true;
      const refCode = 'ME-' + Math.floor(100000 + Math.random() * 900000);
      saveJSON(STORAGE_KEYS.lastQuote, { refCode, name, phone, city, service, space: state.selectedSpaceSlot, note });

      const waMsg = [
        `Vanakkam D. Subramanian (Munesh Enterprises),`,
        `Quote Ref: ${refCode}`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        city ? `Location: ${city}` : '',
        `Requirement: ${service}`,
        `Space Size: ${state.selectedSpaceSlot}`,
        note ? `Notes: ${note}` : ''
      ].filter(Boolean).join('\n');

      form.hidden = true;
      confirmView.hidden = false;
      confirmView.innerHTML = `
        <span class="section-eyebrow">Enquiry Ready</span>
        <h2 style="font-family:var(--font-serif);font-size:2rem;margin:0;color:var(--emerald);">Thank You, ${escapeHTML(name)}</h2>
        <p style="color:var(--ink-secondary);margin:0.65rem 0;">Your quotation request for <strong>${escapeHTML(service)}</strong> (${escapeHTML(state.selectedSpaceSlot)}) has been prepared.</p>
        <div class="booking-ref">${refCode}</div>
        <p style="font-size:0.86rem;color:var(--ink-muted);margin:0 0 1.4rem;">Tap below to send directly to <strong>D. Subramanian (+91 97865 67414)</strong> on WhatsApp, or call <strong>+91 98940 75323</strong>.</p>
        <div style="display:flex;justify-content:center;flex-wrap:wrap;gap:0.75rem;">
          <a class="btn-whatsapp" href="${buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer">Send via WhatsApp</a>
          <a class="btn-secondary" href="tel:+919786567414">Call +91 97865 67414</a>
          <button type="button" class="btn-secondary" data-close-dialog="booking-dialog">Done</button>
        </div>
      `;
      showToast(`Quote reference ${refCode} ready!`);
    });
  }

  /* ------------------------------------------------------------------------
     19. GLOBAL EVENT WIRING & INITIALIZATION
     ------------------------------------------------------------------------ */
  function wireEvents() {
    document.addEventListener('click', (e) => {
      const closeTarget = e.target.closest('[data-close-dialog]');
      if (closeTarget) {
        closeDialog(closeTarget.dataset.closeDialog);
        return;
      }

      const saveBtn = e.target.closest('[data-save-id]');
      if (saveBtn) {
        e.stopPropagation();
        toggleShortlist(saveBtn.dataset.saveId);
        return;
      }

      const removeBtn = e.target.closest('[data-remove-shortlist]');
      if (removeBtn) {
        toggleShortlist(removeBtn.dataset.removeShortlist);
        return;
      }

      const copyBtn = e.target.closest('[data-copy-text]');
      if (copyBtn) {
        copyText(copyBtn.dataset.copyText, `Copied: ${copyBtn.dataset.copyText}`);
        return;
      }

      const enquireBtn = e.target.closest('[data-enquire-id]');
      if (enquireBtn) {
        const item = PROJECTS.find((p) => p.id === enquireBtn.dataset.enquireId);
        if (item) openBookingModal('Specific Project Enquiry', `Interested in "${item.title}" (${item.finish}).`);
        return;
      }

      const viewTarget = e.target.closest('[data-view-id]');
      if (viewTarget) {
        openProjectModal(viewTarget.dataset.viewId);
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('.gallery-card-media')) {
        e.preventDefault();
        openProjectModal(e.target.dataset.viewId);
      }
      if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement?.tagName || '')) {
        e.preventDefault();
        renderSearchResults('');
        openDialog('search-dialog');
      }
      // Arrow navigation inside open project or video lightbox
      const projectOpen = document.getElementById('project-dialog')?.open;
      const videoOpen = document.getElementById('video-dialog')?.open;
      if (projectOpen && e.key === 'ArrowRight') stepProject(1);
      if (projectOpen && e.key === 'ArrowLeft') stepProject(-1);
      if (videoOpen && e.key === 'ArrowRight') openVideoModal(state.activeVideoIdx + 1);
      if (videoOpen && e.key === 'ArrowLeft') openVideoModal(state.activeVideoIdx - 1);
    });

    document.getElementById('prev-project-btn')?.addEventListener('click', () => stepProject(-1));
    document.getElementById('next-project-btn')?.addEventListener('click', () => stepProject(1));

    // Search
    document.getElementById('open-search-btn')?.addEventListener('click', () => {
      renderSearchResults('');
      openDialog('search-dialog');
    });
    document.getElementById('search-input')?.addEventListener('input', (e) => renderSearchResults(e.target.value));

    // Shortlist Drawer
    document.getElementById('open-shortlist-btn')?.addEventListener('click', () => {
      renderShortlistDrawer();
      openDialog('shortlist-drawer');
    });
    document.getElementById('send-shortlist-wa-btn')?.addEventListener('click', () => {
      const savedItems = state.shortlist.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);
      if (!savedItems.length) return;
      const msg = [
        'Vanakkam D. Subramanian (Munesh Enterprises),',
        'I shortlisted these display references from your website:',
        ...savedItems.map((item, i) => `${i + 1}. ${item.title} (${item.categoryLabel})`)
      ].join('\n');
      window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    });
    document.getElementById('clear-shortlist-btn')?.addEventListener('click', () => {
      state.shortlist = [];
      saveJSON(STORAGE_KEYS.shortlist, []);
      updateShortlistBadge();
      renderGallery();
      renderShortlistDrawer();
      showToast('Quote shortlist cleared');
    });

    // Menu Drawer
    const menuBtn = document.getElementById('open-menu-btn');
    const menuDrawer = document.getElementById('menu-drawer');
    menuBtn?.addEventListener('click', () => {
      menuBtn.setAttribute('aria-expanded', 'true');
      openDialog('menu-drawer');
    });
    document.getElementById('close-menu-btn')?.addEventListener('click', () => closeDialog('menu-drawer'));
    menuDrawer?.addEventListener('close', () => menuBtn?.setAttribute('aria-expanded', 'false'));
    menuDrawer?.querySelectorAll('.menu-link').forEach((link) => {
      link.addEventListener('click', () => closeDialog('menu-drawer'));
    });
    document.getElementById('menu-book-btn')?.addEventListener('click', () => {
      closeDialog('menu-drawer');
      openBookingModal();
    });

    // Quote Triggers
    ['header-quote-btn', 'hero-book-btn', 'editorial-book-btn', 'footer-book-btn'].forEach((id) => {
      document.getElementById(id)?.addEventListener('click', () => openBookingModal());
    });

    // Studio LED Switcher
    document.querySelectorAll('.scene-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.studioLed = btn.dataset.led;
        renderStudio();
      });
    });

    // Dual-Branch Tabs & Copy Address
    document.querySelectorAll('.branch-tab').forEach((tab) => {
      tab.addEventListener('click', () => switchBranch(tab.dataset.branch));
    });
    document.getElementById('copy-address-btn')?.addEventListener('click', () => {
      const addr = SHOP_CONFIG.branches[state.activeBranch].address;
      copyText(addr, 'Office address copied!');
    });

    // Sticky Header & Scroll-to-Top
    const header = document.getElementById('site-header');
    const topBtn = document.getElementById('scroll-top-btn');
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      header?.classList.toggle('scrolled', y > 16);
      topBtn?.classList.toggle('visible', y > 520);
    }, { passive: true });
    topBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  function setupRevealAnimations() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;
    const targets = document.querySelectorAll('.section-heading, .highlights-strip, .video-card, .service-card, .brochure-card, .visit-card, .address-pill');
    targets.forEach((el) => el.classList.add('reveal-on-scroll'));
    const obs = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    targets.forEach((el) => obs.observe(el));
  }

  /* ------------------------------------------------------------------------
     HERO PHOTO CAROUSEL (all PROJECTS photos, brochures excluded)
     ------------------------------------------------------------------------ */
  function setupHeroCarousel() {
    const root = document.getElementById('hero-carousel');
    if (!root) return;
    const track = root.querySelector('.hero-slides');
    const dots = root.querySelector('.hero-dots');
    const count = root.querySelector('.hero-count');
    const first = track.firstElementChild;

    const seen = new Set([first.querySelector('img').getAttribute('src')]);
    const slides = [first];
    PROJECTS.forEach((p) => {
      if (p.category === 'brochures' || seen.has(p.image)) return;
      seen.add(p.image);
      const slide = document.createElement('div');
      slide.className = 'hero-slide';
      const img = document.createElement('img');
      img.alt = `${p.title}: ${p.subtitle}`;
      img.dataset.src = p.image;
      slide.appendChild(img);
      track.appendChild(slide);
      slides.push(slide);
    });

    const total = slides.length;
    const wrap = (i) => (i + total) % total;
    const buttons = slides.map((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', `Show photo ${i + 1}`);
      b.addEventListener('click', () => show(i, i > current ? 1 : -1));
      dots.appendChild(b);
      return b;
    });

    // Load only the photo on screen and its two neighbours
    function load(i) {
      const img = slides[wrap(i)].querySelector('img');
      if (img.dataset.src) {
        img.src = img.dataset.src;
        delete img.dataset.src;
      }
      slides[wrap(i)].style.setProperty('--photo', `url("${img.src}")`);
    }

    let current = 0;
    let timer;
    let hovering = false;
    let focused = false;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function schedule() {
      clearTimeout(timer);
      if (hovering || focused || reduceMotion.matches) return;
      timer = setTimeout(() => {
        // Wait while the tab is hidden or a popup (video tour, menu) is open
        if (document.hidden || document.querySelector('dialog[open]')) schedule();
        else show(current + 1, 1);
      }, 4500);
    }

    function mark() {
      buttons.forEach((b, i) => b.setAttribute('aria-current', String(i === current)));
      count.textContent = `${current + 1} / ${total}`;
      [current - 1, current, current + 1].forEach(load);
    }

    function show(index, direction) {
      const next = wrap(index);
      if (next !== current) {
        const outgoing = slides[current];
        const incoming = slides[next];
        slides.forEach((s) => {
          s.classList.remove('is-current', 'is-leaving');
          s.style.transform = '';
        });
        load(next);
        incoming.style.transition = 'none';
        incoming.style.transform = `translateX(${direction * 100}%)`;
        incoming.classList.add('is-current');
        void incoming.offsetWidth; // apply the start position before animating
        incoming.style.transition = '';
        incoming.style.transform = 'translateX(0)';
        outgoing.classList.add('is-leaving');
        outgoing.style.transform = `translateX(${-direction * 100}%)`;
        current = next;
        mark();
      }
      schedule();
    }

    root.querySelector('.is-prev').addEventListener('click', () => show(current - 1, -1));
    root.querySelector('.is-next').addEventListener('click', () => show(current + 1, 1));
    root.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') show(current - 1, -1);
      if (e.key === 'ArrowRight') show(current + 1, 1);
    });

    root.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') { hovering = true; schedule(); }
    });
    root.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse') { hovering = false; schedule(); }
    });
    // Pause for keyboard users only, so a tap or click does not stop autoplay
    root.addEventListener('focusin', (e) => { focused = e.target.matches(':focus-visible'); schedule(); });
    root.addEventListener('focusout', () => { focused = false; schedule(); });

    let startX = null;
    let startY = 0;
    root.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      clearTimeout(timer);
    }, { passive: true });
    root.addEventListener('touchend', (e) => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      startX = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(current + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
      else schedule();
    });
    root.addEventListener('touchcancel', () => { startX = null; schedule(); });

    mark();
    schedule();
  }

  function init() {
    updateOfficeStatus();
    setInterval(updateOfficeStatus, 60000);
    updateShortlistBadge();
    setupCategoryTabs();
    renderGallery();
    renderVideos();
    setupVideoModal();
    renderPlanner();
    renderStudio();
    renderServices();
    setupBookingForm();
    wireEvents();
    setupRevealAnimations();
    setupHeroCarousel();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();