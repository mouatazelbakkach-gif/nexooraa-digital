(() => {
  'use strict';

  const BUSINESS_EMAIL = 'mouatazelbakkch@gmail.com';
  const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/' + BUSINESS_EMAIL;
  const SETTINGS_KEY = 'nexora_settings_v5';
  const DRAFT_KEY = 'nexora_quote_draft_v5';

  const DEFAULT_SETTINGS = {
    lang: 'en',
    highContrast: false,
    reducedMotion: false,
    compactSpacing: false,
    showScrollBar: true,
    saveDraft: true
  };

  const TRANSLATIONS = {
    en: {
      pageTitle: 'NEXORA DIGITAL — We Build Websites That Grow Your Business',
      skipLink: 'Skip to main content',
      navAbout: 'About',
      navServices: 'Services',
      navWork: 'Work',
      navPricing: 'Pricing',
      navProcess: 'Process',
      navFaq: 'FAQ',
      navQuote: 'Request a Free Quote',
      settingsBtn: 'Settings',
      heroEyebrow: 'NEXORA DIGITAL · WEB DESIGN AGENCY',
      heroHeadline: 'WE BUILD WEBSITES THAT <span class="text-gradient">GROW YOUR BUSINESS.</span>',
      heroSubtitle: 'Professional websites designed to attract customers, build trust and help your business grow online.',
      ctaPrimary: 'Get Your Website <span aria-hidden="true">↗</span>',
      ctaSecondary: 'View Our Work <span aria-hidden="true">↓</span>',
      ctaGhost: 'Request a Free Quote',
      hl1: 'Mobile-First & Desktop Responsive',
      hl2: 'Transparent €249 / €499 / €799 Packages',
      hl3: 'Direct Human Communication',
      previewNavRight: 'SERVICES · MENU · CONTACT',
      previewInspect: 'Inspect Concept ↗',
      previewUseLayout: 'Use This Layout',
      previewFooterRight: 'RESPONSIVE DESKTOP & MOBILE',
      aboutEyebrow: '01 / ABOUT NEXORA DIGITAL',
      aboutTitle: 'Built for local businesses ready to stand out online.',
      aboutLead: 'Many capable local businesses lose inquiries because their website is outdated, slow, hard to use on a phone, or missing. NEXORA DIGITAL builds clear, trustworthy websites focused on real customer action.',
      ben1Title: 'Clear Customer Conversion',
      ben1Desc: 'Focused sections, clear service explanations, and direct call-to-action paths help visitors request a quote or call with confidence.',
      ben2Title: 'Designed for Mobile & Desktop',
      ben2Desc: 'Built so your layout, typography, and buttons adapt cleanly across smartphones, tablets, and widescreen monitors.',
      ben3Title: 'Fast & Search-Friendly Structure',
      ben3Desc: 'Semantic HTML5, clean CSS, metadata, and structured headings give your site a solid foundation for search visibility.',
      ben4Title: 'Honest Scope & Pricing',
      ben4Desc: 'Every project starts with a clear written scope and transparent pricing—with zero surprise charges or automatic billing.',
      industriesLabel: 'Target customers we build for:',
      ind1: 'Barbershops & Hair Salons',
      ind2: 'Restaurants & Cafés',
      ind3: 'Garages & Car Dealerships',
      ind4: 'Clothing Stores',
      ind5: 'Beauty Salons',
      ind6: 'Construction Companies',
      ind7: 'Freelancers',
      ind8: 'Local Businesses & Startups',
      srvEyebrow: '02 / SERVICES',
      srvTitle: 'Eight core web services <span class="text-muted">for growing businesses.</span>',
      srvLead: 'Each service explains what is included, who it is for, what problem it solves, and what you receive.',
      dtIncludes: 'What it includes',
      dtFor: 'Who it is for',
      dtProblem: 'Problem it solves',
      dtReceive: 'What you receive',
      s1Title: 'Business Website',
      s1Inc: 'Custom multi-section or multi-page layout presenting your services, company story, value points, and quote form.',
      s1For: 'Local companies, construction firms, garages, salons, and service businesses.',
      s1Prob: 'Prevents lost trust when potential customers look you up online and find nothing or an outdated page.',
      s1Rec: 'A structured, responsive business website ready for launch with clear calls to action.',
      s1Cta: 'Request a Quote for Business Website →',
      s2Title: 'Landing Page',
      s2Inc: 'Focused single-page design centered on one specific service, promotion, or lead-generation goal.',
      s2For: 'Freelancers, startups, seasonal campaigns, and businesses promoting a specific offer.',
      s2Prob: 'Keeps visitors focused on one clear message and inquiry path without distracting navigation.',
      s2Rec: 'A fast, persuasive single-page site designed to turn traffic into inquiries.',
      s2Cta: 'Request a Quote for Landing Page →',
      s3Title: 'E-commerce Website',
      s3Inc: 'Product presentation structure, category organization, responsive product grids, and storefront setup guidance.',
      s3For: 'Clothing stores, specialty shops, and local retailers selling products online.',
      s3Prob: 'Lets customers browse products and inquire or shop beyond physical store hours.',
      s3Rec: 'A clean online store layout and setup plan (third-party commerce/payment fees are separate and disclosed upfront).',
      s3Cta: 'Request a Quote for E-commerce →',
      s4Title: 'Website Redesign',
      s4Inc: 'Visual refresh, cleaner layout hierarchy, improved typography, modernized sections, and mobile usability fixes.',
      s4For: 'Businesses with an existing website that looks dated, cluttered, or inconsistent on modern screens.',
      s4Prob: 'Replaces an old-fashioned first impression with a sharper, more credible digital presence.',
      s4Rec: 'A modernized website that preserves your core business information while upgrading design and clarity.',
      s4Cta: 'Request a Quote for Redesign →',
      s5Title: 'Website Maintenance',
      s5Inc: 'Text and photo updates, service or menu adjustments, link checks, and routine content upkeep.',
      s5For: 'Business owners who prefer delegating ongoing site updates rather than editing code themselves.',
      s5Prob: 'Keeps hours, offers, and contact details accurate so customers never see outdated information.',
      s5Rec: 'Reliable ongoing maintenance support under agreed terms—never auto-billed without consent.',
      s5Cta: 'Request a Quote for Maintenance →',
      s6Title: 'Website Optimization',
      s6Inc: 'Asset optimization, clean code structure, heading/metadata review, and layout responsiveness improvements.',
      s6For: 'Sites that feel sluggish to load or lack clean on-page structure and readability.',
      s6Prob: 'Helps reduce visitor drop-off caused by slow loading or confusing page structure.',
      s6Rec: 'A cleaner, faster-loading website with improved structure and on-page SEO fundamentals.',
      s6Cta: 'Request a Quote for Optimization →',
      s7Title: 'Mobile-Friendly Design',
      s7Inc: 'Responsive grids, accessible tap targets, legible mobile font sizing, and mobile navigation menu.',
      s7For: 'Restaurants, cafés, salons, garages, and local services whose customers search on phones.',
      s7Prob: 'Fixes cramped text, overflowing elements, and awkward mobile menus on smartphones and tablets.',
      s7Rec: 'A responsive interface verified across desktop, tablet, and smartphone viewports.',
      s7Cta: 'Request a Quote for Mobile Design →',
      s8Title: 'Website Hosting Assistance',
      s8Inc: 'Practical guidance on domain names, DNS records, HTTPS/SSL setup, and publishing static/hosted sites.',
      s8For: 'First-time website owners who want clear help getting their site online without technical guesswork.',
      s8Prob: 'Eliminates confusion around connecting a domain, enabling HTTPS, and publishing files.',
      s8Rec: 'Step-by-step launch assistance so your site is published cleanly over HTTPS (hosting/domain fees are separate).',
      s8Cta: 'Request a Quote for Hosting Help →',
      portEyebrow: '03 / PORTFOLIO & CONCEPT DEMOS',
      portTitle: 'Design concepts <span class="text-muted">by business category.</span>',
      portLead: 'Interactive concept demonstrations illustrating layout structure and responsive views. All items shown here are concept demonstrations, not completed client commissions.',
      fltAll: 'All Concepts (4)',
      fltSalon: 'Barbershop & Beauty',
      fltHosp: 'Restaurant & Café',
      fltAuto: 'Garage & Dealership',
      fltConst: 'Construction & Store',
      conceptBadge: 'CONCEPT DEMO',
      p1SubBadge: 'BARBERSHOP & BEAUTY CONCEPT',
      p1Meta: 'Service Tiers · Hours & Location · Mobile Inquiry',
      p1Cat: 'CONCEPT DEMO · BARBERSHOPS & SALONS',
      p1Desc: 'Shows how a barbershop or beauty salon can display services, pricing clarity, opening hours, and quick mobile contact options.',
      p2SubBadge: 'RESTAURANT & CAFÉ CONCEPT',
      p2Meta: 'Menu Highlights · Opening Hours · Table Requests',
      p2Cat: 'CONCEPT DEMO · RESTAURANTS & CAFÉS',
      p2Desc: 'Focused on helping guests check menu offerings, dietary notes, hours, and booking/contact details easily on any device.',
      p3SubBadge: 'GARAGE & DEALERSHIP CONCEPT',
      p3Meta: 'Repair & Inspection · Vehicle Listings · Quote Form',
      p3Cat: 'CONCEPT DEMO · GARAGES & CAR DEALERSHIPS',
      p3Desc: 'Structured around clear maintenance and inspection services, vehicle showcases, and direct service quote requests.',
      p4SubBadge: 'CONSTRUCTION & RETAIL CONCEPT',
      p4Meta: 'Project Scope · Catalog Layout · Estimate Request',
      p4Cat: 'CONCEPT DEMO · CONSTRUCTION & STORES',
      p4Desc: 'Illustrates structured project capability sections and clean product/estimate layouts adaptable to contractors or retail stores.',
      inspectBtn: 'Inspect Responsive Preview',
      portNote: 'Concept label notice: These four previews are demonstration concepts created by NEXORA DIGITAL to show layout and responsive behavior—not completed client projects or fabricated client metrics.',
      prcEyebrow: '04 / PRICING PACKAGES',
      prcTitle: 'Transparent packages <span class="text-muted">with clear boundaries.</span>',
      prcLead: 'Start with a clear base package and review any optional extras in writing before approving work.',
      t1Desc: 'A clean one-page website for freelancers, solo professionals, or new local businesses.',
      t1F1: 'Professional one-page website',
      t1F2: 'Responsive design',
      t1F3: 'Contact section',
      t1F4: 'Basic SEO setup',
      t1Btn: 'Choose STARTER (€249)',
      t2Popular: 'POPULAR FOR SMALL BUSINESS',
      t2Desc: 'A structured multi-page business website for local companies growing their online presence.',
      t2F1: 'Multi-section business website',
      t2F2: 'Up to 5 pages',
      t2F3: 'Contact form',
      t2F4: 'Responsive design',
      t2F5: 'Basic SEO setup',
      t2Btn: 'Choose BUSINESS (€499)',
      t3Desc: 'An extended website for businesses needing up to 10 pages, deeper customization, and extra features.',
      t3F1: 'Extended professional website',
      t3F2: 'Up to 10 pages',
      t3F3: 'Advanced design',
      t3F4: 'More customization',
      t3F5: 'SEO setup',
      t3F6: 'Additional functionality depending on requirements',
      t3Btn: 'Choose PREMIUM (€799)',
      prcDisclosure: '<strong>Pricing & Consent Notice:</strong> Package prices cover the specified website design and build scope. Custom functionality, domain registration, web hosting, and third-party services or subscriptions may cost extra and will be discussed and agreed in advance. <strong>Customers are never charged automatically without their explicit consent.</strong>',
      procEyebrow: '05 / WORK PROCESS',
      procTitle: 'How we build <span class="text-muted">step by step.</span>',
      procLead: 'A clear, collaborative process from initial inquiry to launch.',
      st1Num: 'STEP 01',
      st1Title: 'Inquiry & Scope',
      st1Desc: 'You share your goals, business type, and preferred package. We clarify requirements and outline transparent pricing.',
      st2Num: 'STEP 02',
      st2Title: 'Layout & Design',
      st2Desc: 'We shape the page structure, visual hierarchy, and responsive styling aligned with your brand.',
      st3Num: 'STEP 03',
      st3Title: 'Build & Testing',
      st3Desc: 'We write clean HTML, CSS, and JavaScript and check links, forms, and layouts across screen sizes.',
      st4Num: 'STEP 04',
      st4Title: 'Review & Launch',
      st4Desc: 'After your confirmation, we help with hosting/deployment steps so your website goes live over HTTPS.',
      testEyebrow: '06 / TESTIMONIALS',
      testTitle: 'Only genuine feedback, <span class="text-muted">never invented.</span>',
      testLead: 'We do not display fake testimonials, invented ratings, or made-up quotes.',
      testBadge: 'GENUINE TESTIMONIALS ONLY',
      testBoxTitle: 'Real Client Feedback Will Appear Here as Earned',
      testBoxDesc: 'NEXORA DIGITAL commits to publishing only genuine testimonials from real customers who have worked with us and approved their feedback. If you are looking for a dedicated partner for your business website, reach out via the quote form below.',
      testCta: 'Request a Free Quote ↗',
      faqEyebrow: '07 / FAQ',
      faqTitle: 'Common questions <span class="text-muted">answered clearly.</span>',
      faqLead: 'Straightforward answers about packages, hosting, devices, and billing.',
      faqQ1: 'What is included in STARTER (€249), BUSINESS (€499), and PREMIUM (€799)?',
      faqA1: 'STARTER (€249) covers a responsive one-page website with a contact section and basic SEO setup. BUSINESS (€499) covers a multi-section site up to 5 pages with a contact form, responsive design, and basic SEO setup. PREMIUM (€799) covers an extended site up to 10 pages with advanced design, more customization, SEO setup, and additional functionality depending on requirements.',
      faqQ2: 'Can custom features, domains, hosting, or third-party tools cost extra?',
      faqA2: 'Yes. Custom functionality, domain names, hosting plans, and third-party services may cost extra depending on what you need, and any extras are discussed beforehand rather than billed automatically without your consent.',
      faqQ3: 'Will the website work on mobile phones, tablets, and desktop browsers?',
      faqA3: 'Yes. The site is designed to adapt across desktop, tablet, and smartphone screens and to work in modern versions of Chrome, Edge, Firefox, and Safari.',
      faqQ4: 'How do I contact NEXORA DIGITAL for a quote?',
      faqA4: 'Use the quote request form in the Contact section below or email <strong>mouatazelbakkch@gmail.com</strong> directly.',
      cntEyebrow: '08 / CONTACT & LEAD GENERATION',
      cntTitle: 'Start your project <span class="text-gradient">with NEXORA DIGITAL.</span>',
      cntLead: 'Fill out the form with your project details to request a quote. All required fields are validated before submission, and inquiries are routed to <strong>mouatazelbakkch@gmail.com</strong>.',
      directEmailLabel: 'Business Contact Email',
      copyEmailBtn: 'Copy Email',
      emailCopiedMsg: 'Email copied.',
      privTitle: 'Privacy & Cookies',
      privDesc: 'We only ask for information needed to respond to your inquiry. Review our <button type="button" class="inline-link-btn" id="openPrivacyBtn">Privacy & Cookie Information</button> at any time.',
      lblName: 'Full name',
      phName: 'Your full name',
      lblBusiness: 'Business name',
      phBusiness: 'Your business name',
      lblEmail: 'Email address',
      phEmail: 'name@example.com',
      lblPhone: 'Phone number',
      lblOptional: '(optional)',
      phPhone: 'Optional phone number',
      lblType: 'Type of website',
      optSelectType: 'Select type of website...',
      lblBudget: 'Budget',
      optSelectBudget: 'Select budget...',
      budStarter: '€249 — STARTER (One-page website)',
      budBusiness: '€499 — BUSINESS (Up to 5 pages)',
      budPremium: '€799 — PREMIUM (Up to 10 pages)',
      budCustom: '€800+ — Custom / Additional scope',
      budUnsure: 'Unsure — Need guidance',
      lblDesc: 'Project description',
      phDesc: 'Tell us what your business does, what pages or features you want, and your timeline...',
      lblConsent: 'I agree that NEXORA DIGITAL may use the details submitted above to respond to my inquiry according to the Privacy Policy.',
      submitBtn: 'Send Quote Request ↗',
      submittingBtn: 'Submitting...',
      deliveryNote: 'Sends to <strong>mouatazelbakkch@gmail.com</strong> via FormSubmit HTTPS relay (requires one-time recipient activation on first live submission; if not yet active or offline, you can send via your email client).',
      footerTagline: 'Modern, fast, responsive websites built to help businesses grow online.',
      footerPort: 'Portfolio Concepts',
      footerContact: 'Contact',
      footerPriv: 'Privacy & Cookies',
      rights: 'All rights reserved.',
      setEyebrow: 'PREFERENCES & CONTROLS',
      setTitle: 'Website Settings',
      setLangLabel: 'Language / Taal / Langue',
      setLangDesc: 'Switch the website interface language (English, Nederlands, Français).',
      setContrastLabel: 'High-Contrast Readability',
      setContrastDesc: 'Increase text and border contrast across cards, labels, and navigation.',
      setMotionLabel: 'Reduced Motion',
      setMotionDesc: 'Minimize hover lifts, smooth transitions, and decorative glow motion.',
      setCompactLabel: 'Compact Spacing',
      setCompactDesc: 'Tighten vertical section spacing for denser reading on desktop and mobile.',
      setScrollBarLabel: 'Top Reading Progress Bar',
      setScrollBarDesc: 'Show or hide the slim progress indicator at the top of the screen.',
      setDraftLabel: 'Save Form Draft Locally',
      setDraftDesc: 'Keep unfinished quote form inputs in browser storage until submitted or reset.',
      setResetBtn: 'Reset to Defaults',
      setDoneBtn: 'Done',
      vpDesktop: 'Desktop',
      vpMobile: 'Mobile',
      demoNote: 'Concept demonstration only — customizable for your business.',
      demoRequestCta: 'Request a Quote ↗',
      privEyebrow: 'PRIVACY & COOKIE POLICY',
      privModalTitle: 'Privacy & Cookie Policy',
      privCloseBtn: 'Close',
      privBody: '<h4>1. Contact & Inquiry Handling</h4><p>Inquiries submitted through NEXORA DIGITAL are directed to <strong>mouatazelbakkch@gmail.com</strong> so we can answer your request and provide quote information.</p><h4>2. Data Collected</h4><p>We collect only the fields entered in the form (name, business name, email, optional phone number, website type, budget, and project description). No unnecessary personal information or passwords are collected.</p><h4>3. How Information Is Sent</h4><p>Form data is sanitized on the client and submitted over HTTPS to FormSubmit for delivery to <strong>mouatazelbakkch@gmail.com</strong>, with a <code>mailto:</code> option if background relay delivery is unavailable or awaiting activation.</p><h4>4. Cookies & Storage</h4><p>This website does not set advertising cookies or third-party tracking cookies. Local browser storage is only used for your selected language, display preferences, and optional form draft. We do not claim formal legal certification or GDPR compliance without an independent legal/compliance audit.</p>',
      errName: 'Please enter your full name (at least 2 characters).',
      errBusiness: 'Please enter your business name.',
      errEmail: 'Please enter a valid email address.',
      errPhone: 'Please enter a valid phone number or leave it blank.',
      errType: 'Please select a type of website.',
      errBudget: 'Please select a budget option.',
      errDesc: 'Please enter a brief project description (at least 10 characters).',
      errConsent: 'Please confirm consent so we can reply to your inquiry.',
      errBanner: 'Please fix the highlighted fields before submitting.'
    },
    nl: {
      pageTitle: 'NEXORA DIGITAL — Wij Bouwen Websites Die Jouw Bedrijf Laten Groeien',
      skipLink: 'Ga naar hoofdinhoud',
      navAbout: 'Over ons',
      navServices: 'Diensten',
      navWork: 'Werk',
      navPricing: 'Prijzen',
      navProcess: 'Werkwijze',
      navFaq: 'FAQ',
      navQuote: 'Gratis Offerte',
      settingsBtn: 'Instellingen',
      heroEyebrow: 'NEXORA DIGITAL · WEB DESIGN BUREAU',
      heroHeadline: 'WIJ BOUWEN WEBSITES DIE <span class="text-gradient">JOUW BEDRIJF LATEN GROEIEN.</span>',
      heroSubtitle: 'Professionele websites ontworpen om klanten aan te trekken, vertrouwen op te bouwen en jouw bedrijf online te laten groeien.',
      ctaPrimary: 'Start Jouw Website <span aria-hidden="true">↗</span>',
      ctaSecondary: 'Bekijk Concepten <span aria-hidden="true">↓</span>',
      ctaGhost: 'Vraag Een Gratis Offerte Aan',
      hl1: 'Mobiel-Eerst & Desktop Responsief',
      hl2: 'Heldere €249 / €499 / €799 Pakketten',
      hl3: 'Direct Menselijk Contact',
      previewNavRight: 'DIENSTEN · MENU · CONTACT',
      previewInspect: 'Bekijk Concept ↗',
      previewUseLayout: 'Gebruik Deze Stijl',
      previewFooterRight: 'RESPONSIEF DESKTOP & MOBIEL',
      aboutEyebrow: '01 / OVER NEXORA DIGITAL',
      aboutTitle: 'Gebouwd voor lokale bedrijven die online willen opvallen.',
      aboutLead: 'Veel sterke lokale bedrijven lopen aanvragen mis door een verouderde, trage, slecht op mobiel werkende of ontbrekende website. NEXORA DIGITAL bouwt duidelijke, betrouwbare websites gericht op echte klantactie.',
      ben1Title: 'Duidelijke Klantconversie',
      ben1Desc: 'Gerichte secties, heldere dienstbeschrijvingen en directe actieknoppen helpen bezoekers met vertrouwen een offerte aan te vragen of contact op te nemen.',
      ben2Title: 'Ontworpen voor Mobiel & Desktop',
      ben2Desc: 'Opgebouwd zodat lay-out, typografie en knoppen netjes meeschalen op smartphones, tablets en brede schermen.',
      ben3Title: 'Snelle & Zoekvriendelijke Structuur',
      ben3Desc: 'Semantische HTML5, nette CSS, metadata en heldere koppen geven je site een degelijke basis voor zoekzichtbaarheid.',
      ben4Title: 'Eerlijke Scope & Prijzen',
      ben4Desc: 'Elk project start met een duidelijke omschrijving en transparante prijzen—zonder verrassingen of automatische incasso.',
      industriesLabel: 'Doelgroepen waarvoor we bouwen:',
      ind1: 'Kapperszaken & Kapsalons',
      ind2: 'Restaurants & Cafés',
      ind3: 'Garages & Autodealers',
      ind4: 'Kledingwinkels',
      ind5: 'Schoonheidssalons',
      ind6: 'Bouwbedrijven',
      ind7: 'Freelancers',
      ind8: 'Lokale Bedrijven & Startups',
      srvEyebrow: '02 / DIENSTEN',
      srvTitle: 'Acht kernwebdiensten <span class="text-muted">voor groeiende bedrijven.</span>',
      srvLead: 'Elke dienst toont wat is inbegrepen, voor wie het is, welk probleem het oplost en wat je ontvangt.',
      dtIncludes: 'Wat is inbegrepen',
      dtFor: 'Voor wie het is',
      dtProblem: 'Welk probleem het oplost',
      dtReceive: 'Wat je ontvangt',
      s1Title: 'Business Website',
      s1Inc: 'Op maat gemaakte secties of pagina’s voor diensten, bedrijfsverhaal, kernpunten en offerteformulier.',
      s1For: 'Lokale bedrijven, bouwbedrijven, garages, salons en dienstverleners.',
      s1Prob: 'Voorkomt gemist vertrouwen wanneer klanten je online opzoeken en niets of een verouderde pagina vinden.',
      s1Rec: 'Een gestructureerde, responsieve bedrijfswebsite klaar voor lancering met duidelijke call-to-actions.',
      s1Cta: 'Offerte Aanvragen voor Business Website →',
      s2Title: 'Landing Page',
      s2Inc: 'Gerichte één-pagina opzet rond één specifieke dienst, actie of aanvraagdoel.',
      s2For: 'Freelancers, startups, seizoensacties en bedrijven met een specifiek aanbod.',
      s2Prob: 'Houdt bezoekers gefocust op één duidelijke boodschap en aanvraagroute zonder afleiding.',
      s2Rec: 'Een snelle, overtuigende landingspagina gericht op aanvragen.',
      s2Cta: 'Offerte Aanvragen voor Landing Page →',
      s3Title: 'E-commerce Website',
      s3Inc: 'Productpresentatie, categorie-indeling, responsieve productgrids en begeleiding bij winkelopzet.',
      s3For: 'Kledingwinkels, speciaalzaken en lokale retailers die online willen verkopen.',
      s3Prob: 'Laat klanten producten bekijken en aanvragen of bestellen buiten openingstijden.',
      s3Rec: 'Een overzichtelijke webshop-opzet en stappenplan (eventuele externe winkel-/betaalkosten staan los en worden vooraf besproken).',
      s3Cta: 'Offerte Aanvragen voor E-commerce →',
      s4Title: 'Website Redesign',
      s4Inc: 'Visuele opfrisbeurt, betere hiërarchie, moderne typografie, vernieuwde secties en mobiele verbeteringen.',
      s4For: 'Bedrijven met een bestaande website die verouderd, rommelig of onhandig op mobiel oogt.',
      s4Prob: 'Vervangt een gedateerde eerste indruk door een scherpere, geloofwaardige uitstraling.',
      s4Rec: 'Een gemoderniseerde website met behoud van je bedrijfsinformatie en betere leesbaarheid.',
      s4Cta: 'Offerte Aanvragen voor Redesign →',
      s5Title: 'Website Maintenance',
      s5Inc: 'Tekst- en fotoupdates, aanpassingen aan diensten of menu’s, linkcontroles en regulier beheer.',
      s5For: 'Ondernemers die lopende updates liever uitbesteden dan zelf code aan te passen.',
      s5Prob: 'Houdt openingstijden, acties en contactgegevens actueel voor bezoekers.',
      s5Rec: 'Betrouwbaar onderhoud volgens gemaakte afspraken—nooit automatisch belast zonder toestemming.',
      s5Cta: 'Offerte Aanvragen voor Maintenance →',
      s6Title: 'Website Optimization',
      s6Inc: 'Bestandsoptimalisatie, nette codestructuur, nazicht van koppen/metadata en responsiviteit.',
      s6For: 'Websites die traag aanvoelen of een onduidelijke paginastructuur hebben.',
      s6Prob: 'Helpt uitval van bezoekers door trage laadtijden of onoverzichtelijke opbouw te verminderen.',
      s6Rec: 'Een opgeschoonde, vlottere website met betere structuur en basis-SEO.',
      s6Cta: 'Offerte Aanvragen voor Optimization →',
      s7Title: 'Mobile-Friendly Design',
      s7Inc: 'Responsieve grids, prettige tikvlakken, leesbare mobiele tekstgroottes en mobiel menu.',
      s7For: 'Restaurants, cafés, salons, garages en lokale diensten waar klanten via telefoon zoeken.',
      s7Prob: 'Verhelpt krappe tekst, overlopende elementen en lastige mobiele menu’s.',
      s7Rec: 'Een responsieve interface nagekeken op desktop, tablet en smartphone.',
      s7Cta: 'Offerte Aanvragen voor Mobile Design →',
      s8Title: 'Website Hosting Assistance',
      s8Inc: 'Praktische hulp bij domeinnamen, DNS-instellingen, HTTPS/SSL en publicatie van je website.',
      s8For: 'Starters en ondernemers die zonder technisch gepuzzel online willen gaan.',
      s8Prob: 'Neemt verwarring rond domeinkoppeling, HTTPS en bestandspublicatie weg.',
      s8Rec: 'Stap-voor-stap hulp bij publicatie over HTTPS (hosting- en domeinkosten zijn apart).',
      s8Cta: 'Offerte Aanvragen voor Hosting Hulp →',
      portEyebrow: '03 / PORTFOLIO & CONCEPTDEMO’S',
      portTitle: 'Ontwerpconcepten <span class="text-muted">per bedrijfscategorie.</span>',
      portLead: 'Interactieve conceptdemonstraties voor lay-out en responsieve weergave. Alle getoonde items zijn conceptdemonstraties en geen opgeleverde klantopdrachten.',
      fltAll: 'Alle Concepten (4)',
      fltSalon: 'Kapper & Beauty',
      fltHosp: 'Restaurant & Café',
      fltAuto: 'Garage & Dealer',
      fltConst: 'Bouw & Winkel',
      conceptBadge: 'CONCEPTDEMO',
      p1SubBadge: 'KAPPER & BEAUTY CONCEPT',
      p1Meta: 'Dienstniveaus · Tijden & Locatie · Mobiel Contact',
      p1Cat: 'CONCEPTDEMO · KAPPERSZAKEN & SALONS',
      p1Desc: 'Laat zien hoe een kapperszaak of salon diensten, prijsduidelijkheid, openingstijden en snel mobiel contact kan tonen.',
      p2SubBadge: 'RESTAURANT & CAFÉ CONCEPT',
      p2Meta: 'Menu-uitgelicht · Openingstijden · Tafelverzoeken',
      p2Cat: 'CONCEPTDEMO · RESTAURANTS & CAFÉS',
      p2Desc: 'Gericht op gasten die op elk scherm eenvoudig menupunten, openingstijden en contactgegevens willen bekijken.',
      p3SubBadge: 'GARAGE & DEALER CONCEPT',
      p3Meta: 'Onderhoud & Keuring · Aanbod · Offerteformulier',
      p3Cat: 'CONCEPTDEMO · GARAGES & AUTODEALERS',
      p3Desc: 'Opgebouwd rond onderhoud, keuringen, voertuigpresentatie en directe offerte-aanvragen.',
      p4SubBadge: 'BOUW & WINKEL CONCEPT',
      p4Meta: 'Projectscope · Cataloguslay-out · Prijsaanvraag',
      p4Cat: 'CONCEPTDEMO · BOUW & WINKELS',
      p4Desc: 'Toont gestructureerde projectsecties en nette product-/offerte-indelingen voor aannemers of winkels.',
      inspectBtn: 'Bekijk Responsieve Preview',
      portNote: 'Conceptmelding: Deze vier previews zijn demonstratieconcepten van NEXORA DIGITAL om lay-out en responsiviteit te tonen—geen afgeronde klantprojecten of verzonnen cijfers.',
      prcEyebrow: '04 / PRIJSPAKKETTEN',
      prcTitle: 'Heldere pakketten <span class="text-muted">met duidelijke grenzen.</span>',
      prcLead: 'Begin met een helder basispakket en bespreek eventuele opties vooraf schriftelijk voordat we starten.',
      t1Desc: 'Een verzorgde één-pagina website voor freelancers, zzp’ers of startende lokale ondernemers.',
      t1F1: 'Professionele één-pagina website',
      t1F2: 'Responsief ontwerp',
      t1F3: 'Contactsectie',
      t1F4: 'Basis-SEO inrichting',
      t1Btn: 'Kies STARTER (€249)',
      t2Popular: 'POPULAIR VOOR MKB',
      t2Desc: 'Een gestructureerde bedrijfswebsite met meerdere pagina’s voor groeiende lokale bedrijven.',
      t2F1: 'Bedrijfswebsite met meerdere secties',
      t2F2: 'Tot 5 pagina’s',
      t2F3: 'Contactformulier',
      t2F4: 'Responsief ontwerp',
      t2F5: 'Basis-SEO inrichting',
      t2Btn: 'Kies BUSINESS (€499)',
      t3Desc: 'Een uitgebreide website tot 10 pagina’s met meer maatwerk, vormgeving en extra mogelijkheden.',
      t3F1: 'Uitgebreide professionele website',
      t3F2: 'Tot 10 pagina’s',
      t3F3: 'Geavanceerd ontwerp',
      t3F4: 'Meer maatwerk',
      t3F5: 'SEO-inrichting',
      t3F6: 'Extra functionaliteit afhankelijk van wensen',
      t3Btn: 'Kies PREMIUM (€799)',
      prcDisclosure: '<strong>Prijs- & Toestemmingsverklaring:</strong> Pakketprijzen dekken de omschreven ontwerp- en bouws cope. Maatwerkfunctionaliteit, domeinregistratie, webhosting en diensten of abonnementen van derden kunnen extra kosten en worden vooraf besproken. <strong>Klanten worden nooit automatisch belast zonder uitdrukkelijke toestemming.</strong>',
      procEyebrow: '05 / WERKWIJZE',
      procTitle: 'Hoe wij bouwen <span class="text-muted">stap voor stap.</span>',
      procLead: 'Een heldere samenwerking van eerste aanvraag tot livegang.',
      st1Num: 'STAP 01',
      st1Title: 'Aanvraag & Scope',
      st1Desc: 'Je deelt je doelen, bedrijfstype en gewenst pakket. Wij verduidelijken de eisen en transparante prijzen.',
      st2Num: 'STAP 02',
      st2Title: 'Lay-out & Ontwerp',
      st2Desc: 'Wij bepalen paginastructuur, visuele hiërarchie en responsieve styling passend bij jouw merk.',
      st3Num: 'STAP 03',
      st3Title: 'Bouw & Controle',
      st3Desc: 'Wij schrijven nette HTML, CSS en JavaScript en controleren links, formulieren en schermformaten.',
      st4Num: 'STAP 04',
      st4Title: 'Beoordeling & Livegang',
      st4Desc: 'Na jouw akkoord helpen we bij hosting en publicatie zodat je site via HTTPS online komt.',
      testEyebrow: '06 / REVIEWS',
      testTitle: 'Alleen echte feedback, <span class="text-muted">nooit verzonnen.</span>',
      testLead: 'Wij tonen geen nep-reviews, verzonnen scores of bedachte citaten.',
      testBadge: 'ALLEEN ECHTE FEEDBACK',
      testBoxTitle: 'Echte Klantfeedback Verschijnt Zodra Die Is Verdiend',
      testBoxDesc: 'NEXORA DIGITAL publiceert uitsluitend echte reviews van klanten die met ons hebben samengewerkt en akkoord hebben gegeven. Zoek je een betrokken partner voor je bedrijfswebsite? Vul dan het offerteformulier hieronder in.',
      testCta: 'Vraag Een Gratis Offerte Aan ↗',
      faqEyebrow: '07 / FAQ',
      faqTitle: 'Veelgestelde vragen <span class="text-muted">duidelijk beantwoord.</span>',
      faqLead: 'Duidelijke antwoorden over pakketten, hosting, apparaten en betalingen.',
      faqQ1: 'Wat zit er in STARTER (€249), BUSINESS (€499) en PREMIUM (€799)?',
      faqA1: 'STARTER (€249) omvat een responsieve één-pagina website met contactsectie en basis-SEO. BUSINESS (€499) omvat een website tot 5 pagina’s met contactformulier, responsief ontwerp en basis-SEO. PREMIUM (€799) omvat een uitgebreide website tot 10 pagina’s met geavanceerd ontwerp, meer maatwerk, SEO en extra functies afhankelijk van wensen.',
      faqQ2: 'Kunnen maatwerk, domeinen, hosting of tools van derden extra kosten?',
      faqA2: 'Ja. Maatwerkfuncties, domeinnamen, hostingpakketten en diensten van derden kunnen extra kosten afhankelijk van wat je nodig hebt, en meerwerk wordt vooraf afgesproken—nooit automatisch zonder toestemming.',
      faqQ3: 'Werkt de website op mobiele telefoons, tablets en desktopbrowsers?',
      faqA3: 'Ja. De website schaalt mee op desktop, tablet en smartphone en werkt in moderne versies van Chrome, Edge, Firefox en Safari.',
      faqQ4: 'Hoe neem ik contact op met NEXORA DIGITAL voor een offerte?',
      faqA4: 'Gebruik het offerteformulier in de contactsectie hieronder of mail rechtstreeks naar <strong>mouatazelbakkch@gmail.com</strong>.',
      cntEyebrow: '08 / CONTACT & OFFERTEAANVRAAG',
      cntTitle: 'Start jouw project <span class="text-gradient">met NEXORA DIGITAL.</span>',
      cntLead: 'Vul het formulier in met je projectgegevens voor een offerte. Alle verplichte velden worden gecontroleerd en aanvragen gaan naar <strong>mouatazelbakkch@gmail.com</strong>.',
      directEmailLabel: 'Zakelijk E-mailadres',
      copyEmailBtn: 'Kopieer E-mail',
      emailCopiedMsg: 'E-mail gekopieerd.',
      privTitle: 'Privacy & Cookies',
      privDesc: 'We vragen alleen gegevens die nodig zijn om op je aanvraag te reageren. Bekijk onze <button type="button" class="inline-link-btn" id="openPrivacyBtn">Privacy- & Cookie-informatie</button> op elk moment.',
      lblName: 'Volledige naam',
      phName: 'Jouw volledige naam',
      lblBusiness: 'Bedrijfsnaam',
      phBusiness: 'Jouw bedrijfsnaam',
      lblEmail: 'E-mailadres',
      phEmail: 'naam@voorbeeld.nl',
      lblPhone: 'Telefoonnummer',
      lblOptional: '(optioneel)',
      phPhone: 'Optioneel telefoonnummer',
      lblType: 'Type website',
      optSelectType: 'Kies type website...',
      lblBudget: 'Budget',
      optSelectBudget: 'Kies budget...',
      budStarter: '€249 — STARTER (Één-pagina website)',
      budBusiness: '€499 — BUSINESS (Tot 5 pagina’s)',
      budPremium: '€799 — PREMIUM (Tot 10 pagina’s)',
      budCustom: '€800+ — Maatwerk / Extra scope',
      budUnsure: 'Nog niet zeker — Graag advies',
      lblDesc: 'Projectomschrijving',
      phDesc: 'Vertel wat je bedrijf doet, welke pagina’s of functies je wilt en wat je planning is...',
      lblConsent: 'Ik ga ermee akkoord dat NEXORA DIGITAL bovenstaande gegevens gebruikt om op mijn aanvraag te reageren volgens het Privacybeleid.',
      submitBtn: 'Offerteaanvraag Versturen ↗',
      submittingBtn: 'Bezig met versturen...',
      deliveryNote: 'Verstuurt naar <strong>mouatazelbakkch@gmail.com</strong> via FormSubmit HTTPS-relay (vereist eenmalige activering bij de eerste live inzending vanaf je domein; bij geen bevestiging kun je ook direct via je e-mailprogramma sturen).',
      footerTagline: 'Moderne, snelle en responsieve websites gebouwd om bedrijven online te laten groeien.',
      footerPort: 'Portfolio Concepten',
      footerContact: 'Contact',
      footerPriv: 'Privacy & Cookies',
      rights: 'Alle rechten voorbehouden.',
      setEyebrow: 'VOORKEUREN & INSTELLINGEN',
      setTitle: 'Website-instellingen',
      setLangLabel: 'Taal / Language / Langue',
      setLangDesc: 'Kies de taal van de website (English, Nederlands, Français).',
      setContrastLabel: 'Hoog Contrast Leesbaarheid',
      setContrastDesc: 'Verhoog tekst- en randcontrast op kaarten, labels en navigatie.',
      setMotionLabel: 'Minder Beweging',
      setMotionDesc: 'Beperk hover-bewegingen, overgangen en decoratieve gloed.',
      setCompactLabel: 'Compacte Afstand',
      setCompactDesc: 'Maak verticale sectie-afstanden compacter voor dichter lezen.',
      setScrollBarLabel: 'Leesvoortgangsbalk Bovenaan',
      setScrollBarDesc: 'Toon of verberg de dunne voortgangsbalk bovenaan het scherm.',
      setDraftLabel: 'Conceptformulier Lokaal Bewaren',
      setDraftDesc: 'Bewaar nog niet verzonden formuliervelden lokaal tot verzending of reset.',
      setResetBtn: 'Standaardwaarden',
      setDoneBtn: 'Gereed',
      vpDesktop: 'Desktop',
      vpMobile: 'Mobiel',
      demoNote: 'Alleen conceptdemonstratie — aanpasbaar voor jouw bedrijf.',
      demoRequestCta: 'Offerte Aanvragen ↗',
      privEyebrow: 'PRIVACY- & COOKIEBELEID',
      privModalTitle: 'Privacy- & Cookiebeleid',
      privCloseBtn: 'Sluiten',
      privBody: '<h4>1. Contact & Verwerking van Aanvragen</h4><p>Aanvragen via NEXORA DIGITAL worden gericht aan <strong>mouatazelbakkch@gmail.com</strong> om je vraag te beantwoorden en offerte-informatie te verstrekken.</p><h4>2. Verzamelde Gegevens</h4><p>Wij verzamelen uitsluitend de velden die je invult (naam, bedrijfsnaam, e-mailadres, optioneel telefoonnummer, websitetype, budget en projectomschrijving). Er worden geen wachtwoorden of overbodige persoonsgegevens gevraagd.</p><h4>3. Verzending</h4><p>Invoer wordt op de client opgeschoond en via HTTPS naar FormSubmit gestuurd voor bezorging op <strong>mouatazelbakkch@gmail.com</strong>, met een <code>mailto:</code>-optie als de achtergrondverbinding niet beschikbaar is of nog geactiveerd moet worden.</p><h4>4. Cookies & Opslag</h4><p>Deze website plaatst geen advertentie- of trackingcookies van derden. Lokale browseropslag wordt alleen gebruikt voor je gekozen taal, weergave-instellingen en optioneel formulierconcept. Wij claimen geen formele AVG-/GDPR-certificering zonder onafhankelijke juridische/compliance-toets.</p>',
      errName: 'Vul je volledige naam in (minstens 2 tekens).',
      errBusiness: 'Vul je bedrijfsnaam in.',
      errEmail: 'Vul een geldig e-mailadres in.',
      errPhone: 'Vul een geldig telefoonnummer in of laat het veld leeg.',
      errType: 'Kies een type website.',
      errBudget: 'Kies een budgetoptie.',
      errDesc: 'Geef een korte projectomschrijving (minstens 10 tekens).',
      errConsent: 'Bevestig je toestemming zodat we op je aanvraag kunnen reageren.',
      errBanner: 'Corrigeer de gemarkeerde velden voordat je verstuurt.'
    },
    fr: {
      pageTitle: 'NEXORA DIGITAL — Nous Créons des Sites Qui Font Croître Votre Entreprise',
      skipLink: 'Aller au contenu principal',
      navAbout: 'À propos',
      navServices: 'Services',
      navWork: 'Projets',
      navPricing: 'Tarifs',
      navProcess: 'Processus',
      navFaq: 'FAQ',
      navQuote: 'Devis Gratuit',
      settingsBtn: 'Paramètres',
      heroEyebrow: 'NEXORA DIGITAL · AGENCE WEB',
      heroHeadline: 'NOUS CRÉONS DES SITES QUI <span class="text-gradient">FONT CROÎTRE VOTRE ENTREPRISE.</span>',
      heroSubtitle: 'Des sites web professionnels conçus pour attirer des clients, inspirer confiance et développer votre activité en ligne.',
      ctaPrimary: 'Obtenir Votre Site <span aria-hidden="true">↗</span>',
      ctaSecondary: 'Voir Les Concepts <span aria-hidden="true">↓</span>',
      ctaGhost: 'Demander un Devis Gratuit',
      hl1: 'Mobile-First & Adaptatif Desktop',
      hl2: 'Offres Claires €249 / €499 / €799',
      hl3: 'Communication Humaine Directe',
      previewNavRight: 'SERVICES · MENU · CONTACT',
      previewInspect: 'Voir le Concept ↗',
      previewUseLayout: 'Utiliser Ce Style',
      previewFooterRight: 'RESPONSIVE DESKTOP & MOBILE',
      aboutEyebrow: '01 / À PROPOS DE NEXORA DIGITAL',
      aboutTitle: 'Conçu pour les entreprises locales prêtes à se démarquer.',
      aboutLead: 'Beaucoup d’entreprises locales perdent des demandes à cause d’un site obsolète, lent, peu pratique sur mobile ou inexistant. NEXORA DIGITAL crée des sites clairs et fiables orientés action client.',
      ben1Title: 'Conversion Client Claire',
      ben1Desc: 'Des sections ciblées, des services lisibles et des appels à l’action directs aident les visiteurs à demander un devis en confiance.',
      ben2Title: 'Pensé pour Mobile & Desktop',
      ben2Desc: 'Mise en page, typographie et boutons adaptés aux smartphones, tablettes et grands écrans.',
      ben3Title: 'Structure Rapide & Référençable',
      ben3Desc: 'HTML5 sémantique, CSS soigné, métadonnées et hiérarchie de titres pour une base SEO solide.',
      ben4Title: 'Périmètre & Tarifs Honnêtes',
      ben4Desc: 'Chaque projet démarre avec un périmètre clair et des tarifs transparents—sans frais cachés ni prélèvement automatique.',
      industriesLabel: 'Secteurs accompagnés :',
      ind1: 'Barbiers & Coiffeurs',
      ind2: 'Restaurants & Cafés',
      ind3: 'Garages & Concessions Auto',
      ind4: 'Boutiques de Vêtements',
      ind5: 'Instituts de Beauté',
      ind6: 'Entreprises de BTP',
      ind7: 'Indépendants & Freelances',
      ind8: 'Commerces Locaux & Startups',
      srvEyebrow: '02 / SERVICES',
      srvTitle: 'Huit services web essentiels <span class="text-muted">pour votre croissance.</span>',
      srvLead: 'Chaque service précise ce qui est inclus, pour qui il est conçu, le problème résolu et ce que vous recevez.',
      dtIncludes: 'Ce qui est inclus',
      dtFor: 'Pour qui',
      dtProblem: 'Problème résolu',
      dtReceive: 'Ce que vous recevez',
      s1Title: 'Site Vitrine Entreprise',
      s1Inc: 'Mise en page multi-sections ou multi-pages présentant vos services, votre histoire, vos atouts et un formulaire de devis.',
      s1For: 'Entreprises locales, BTP, garages, salons et prestataires de services.',
      s1Prob: 'Évite la perte de confiance lorsqu’un client cherche votre entreprise en ligne.',
      s1Rec: 'Un site vitrine structuré et responsif prêt pour la mise en ligne.',
      s1Cta: 'Demander un Devis — Site Vitrine →',
      s2Title: 'Page d’Atterrissage (Landing Page)',
      s2Inc: 'Page unique ciblée sur une offre, un service ou une campagne spécifique.',
      s2For: 'Freelances, startups, offres saisonnières et lancements ciblés.',
      s2Prob: 'Maintient l’attention sur un message clair et une demande simple.',
      s2Rec: 'Une page unique rapide et structurée pour générer des prises de contact.',
      s2Cta: 'Demander un Devis — Landing Page →',
      s3Title: 'Site E-commerce',
      s3Inc: 'Présentation produits, organisation par catégories, grilles responsives et conseils de mise en place.',
      s3For: 'Boutiques de vêtements, commerces spécialisés et détaillants locaux.',
      s3Prob: 'Permet de découvrir vos produits et demander ou commander au-delà des horaires d’ouverture.',
      s3Rec: 'Une structure boutique claire et un plan de mise en place (les frais tiers e-commerce/paiement sont séparés et annoncés).',
      s3Cta: 'Demander un Devis — E-commerce →',
      s4Title: 'Refonte de Site Web',
      s4Inc: 'Modernisation visuelle, meilleure hiérarchie, typographie soignée et ergonomie mobile.',
      s4For: 'Entreprises disposant d’un site vieillissant, chargé ou peu lisible sur mobile.',
      s4Prob: 'Remplace une impression dépassée par une présence actuelle et crédible.',
      s4Rec: 'Un site modernisé conservant vos informations clés avec une meilleure clarté.',
      s4Cta: 'Demander un Devis — Refonte →',
      s5Title: 'Maintenance de Site Web',
      s5Inc: 'Mises à jour textes et photos, ajustements services/menus, vérification des liens et suivi courant.',
      s5For: 'Dirigeants préférant déléguer les mises à jour courantes de leur site.',
      s5Prob: 'Maintient horaires, offres et coordonnées exacts pour vos visiteurs.',
      s5Rec: 'Un suivi de maintenance selon les termes convenus—jamais facturé automatiquement sans accord.',
      s5Cta: 'Demander un Devis — Maintenance →',
      s6Title: 'Optimisation de Site Web',
      s6Inc: 'Allègement des ressources, code propre, révision titres/métadonnées et réactivité.',
      s6For: 'Sites lents à charger ou manquant de structure et de lisibilité.',
      s6Prob: 'Réduit les départs liés à la lenteur ou à une navigation confuse.',
      s6Rec: 'Un site plus fluide, mieux structuré et doté des bases SEO.',
      s6Cta: 'Demander un Devis — Optimisation →',
      s7Title: 'Design Mobile-Friendly',
      s7Inc: 'Grilles responsives, zones tactiles confortables, tailles de police lisibles et menu mobile.',
      s7For: 'Restaurants, cafés, salons, garages et services locaux consultés sur mobile.',
      s7Prob: 'Corrige les textes étroits, débordements et menus mobiles peu pratiques.',
      s7Rec: 'Une interface vérifiée sur ordinateur, tablette et smartphone.',
      s7Cta: 'Demander un Devis — Design Mobile →',
      s8Title: 'Aide à l’Hébergement Web',
      s8Inc: 'Accompagnement pratique sur noms de domaine, DNS, HTTPS/SSL et mise en ligne.',
      s8For: 'Créateurs et entreprises souhaitant publier leur site sans complexité technique.',
      s8Prob: 'Évite les blocages liés au domaine, au certificat HTTPS et à la publication.',
      s8Rec: 'Aide étape par étape pour publier en HTTPS (frais d’hébergement et de domaine distincts).',
      s8Cta: 'Demander un Devis — Aide Hébergement →',
      portEyebrow: '03 / PORTFOLIO & DÉMOS CONCEPTS',
      portTitle: 'Concepts de design <span class="text-muted">par secteur d’activité.</span>',
      portLead: 'Démonstrations interactives illustrant la structure et l’affichage responsif. Tous les éléments présentés sont des concepts et non des réalisations clients livrées.',
      fltAll: 'Tous les Concepts (4)',
      fltSalon: 'Barbier & Beauté',
      fltHosp: 'Restaurant & Café',
      fltAuto: 'Garage & Auto',
      fltConst: 'BTP & Boutique',
      conceptBadge: 'DÉMO CONCEPT',
      p1SubBadge: 'CONCEPT BARBIER & BEAUTÉ',
      p1Meta: 'Prestations · Horaires & Accès · Contact Mobile',
      p1Cat: 'DÉMO CONCEPT · BARBIERS & SALONS',
      p1Desc: 'Illustre comment un salon ou barbier peut présenter prestations, repères tarifaires, horaires et contact rapide sur mobile.',
      p2SubBadge: 'CONCEPT RESTAURANT & CAFÉ',
      p2Meta: 'Aperçu Carte · Horaires · Demandes de Table',
      p2Cat: 'DÉMO CONCEPT · RESTAURANTS & CAFÉS',
      p2Desc: 'Pensé pour consulter facilement la carte, les horaires et les coordonnées sur tout écran.',
      p3SubBadge: 'CONCEPT GARAGE & AUTO',
      p3Meta: 'Entretien & Contrôle · Véhicules · Demande de Devis',
      p3Cat: 'DÉMO CONCEPT · GARAGES & CONCESSIONS',
      p3Desc: 'Structuré autour de l’entretien, des contrôles, des véhicules et des demandes de devis.',
      p4SubBadge: 'CONCEPT BTP & BOUTIQUE',
      p4Meta: 'Périmètre Chantier · Grille Produits · Demande d’Estimation',
      p4Cat: 'DÉMO CONCEPT · BTP & BOUTIQUES',
      p4Desc: 'Présente des blocs de capacités et grilles produits/devis adaptables aux artisans ou boutiques.',
      inspectBtn: 'Inspecter l’Aperçu Responsif',
      portNote: 'Mention concept : Ces quatre aperçus sont des démonstrations créées par NEXORA DIGITAL pour illustrer la mise en page et la réactivité—pas des projets clients achevés ni des chiffres fictifs.',
      prcEyebrow: '04 / OFFRES TARIFAIRES',
      prcTitle: 'Des offres transparentes <span class="text-muted">au périmètre clair.</span>',
      prcLead: 'Partez d’une base claire et validez par écrit toute option supplémentaire avant le démarrage.',
      t1Desc: 'Un site d’une page soigné pour indépendants, freelances ou nouvelles activités locales.',
      t1F1: 'Site professionnel d’une page',
      t1F2: 'Design responsif',
      t1F3: 'Section de contact',
      t1F4: 'Configuration SEO de base',
      t1Btn: 'Choisir STARTER (€249)',
      t2Popular: 'POPULAIRE POUR PME',
      t2Desc: 'Un site d’entreprise structuré sur plusieurs pages pour développer votre présence en ligne.',
      t2F1: 'Site d’entreprise multi-sections',
      t2F2: 'Jusqu’à 5 pages',
      t2F3: 'Formulaire de contact',
      t2F4: 'Design responsif',
      t2F5: 'Configuration SEO de base',
      t2Btn: 'Choisir BUSINESS (€499)',
      t3Desc: 'Un site complet jusqu’à 10 pages avec design avancé, personnalisation poussée et options.',
      t3F1: 'Site professionnel étendu',
      t3F2: 'Jusqu’à 10 pages',
      t3F3: 'Design avancé',
      t3F4: 'Plus de personnalisation',
      t3F5: 'Configuration SEO',
      t3F6: 'Fonctionnalités supplémentaires selon besoins',
      t3Btn: 'Choisir PREMIUM (€799)',
      prcDisclosure: '<strong>Mention Tarifs & Consentement :</strong> Les tarifs couvrent le périmètre de conception et création indiqué. Les fonctionnalités sur mesure, noms de domaine, hébergement et services ou abonnements tiers peuvent entraîner un coût supplémentaire discuté à l’avance. <strong>Aucun prélèvement automatique n’est effectué sans votre accord explicite.</strong>',
      procEyebrow: '05 / PROCESSUS DE TRAVAIL',
      procTitle: 'Comment nous avançons <span class="text-muted">étape par étape.</span>',
      procLead: 'Un déroulement clair de la première prise de contact jusqu’à la mise en ligne.',
      st1Num: 'ÉTAPE 01',
      st1Title: 'Demande & Périmètre',
      st1Desc: 'Vous partagez vos objectifs, votre activité et l’offre souhaitée. Nous clarifions le périmètre et les tarifs.',
      st2Num: 'ÉTAPE 02',
      st2Title: 'Structure & Design',
      st2Desc: 'Nous définissons l’architecture des pages, la hiérarchie visuelle et le style responsif.',
      st3Num: 'ÉTAPE 03',
      st3Title: 'Développement & Tests',
      st3Desc: 'Nous rédigeons un code HTML, CSS et JS propre et vérifions liens, formulaires et formats d’écran.',
      st4Num: 'ÉTAPE 04',
      st4Title: 'Validation & Mise en Ligne',
      st4Desc: 'Après votre validation, nous accompagnons l’hébergement et la publication en HTTPS.',
      testEyebrow: '06 / TÉMOIGNAGES',
      testTitle: 'Uniquement des retours réels, <span class="text-muted">jamais inventés.</span>',
      testLead: 'Nous n’affichons ni faux témoignages, ni notes inventées, ni citations fictives.',
      testBadge: 'RETOURS RÉELS UNIQUEMENT',
      testBoxTitle: 'Les Avis Clients Réels Apparaîtront au Fil des Collaborations',
      testBoxDesc: 'NEXORA DIGITAL s’engage à publier uniquement de vrais témoignages de clients ayant collaboré avec nous et validé leur retour. Pour discuter de votre projet web, utilisez le formulaire ci-dessous.',
      testCta: 'Demander un Devis Gratuit ↗',
      faqEyebrow: '07 / FAQ',
      faqTitle: 'Questions fréquentes <span class="text-muted">avec réponses claires.</span>',
      faqLead: 'Réponses directes sur les offres, l’hébergement, les écrans et la facturation.',
      faqQ1: 'Que comprennent STARTER (€249), BUSINESS (€499) et PREMIUM (€799) ?',
      faqA1: 'STARTER (€249) inclut un site responsif d’une page avec contact et SEO de base. BUSINESS (€499) inclut un site jusqu’à 5 pages avec formulaire de contact, design responsif et SEO de base. PREMIUM (€799) inclut un site étendu jusqu’à 10 pages avec design avancé, personnalisation accrue, SEO et fonctionnalités selon besoins.',
      faqQ2: 'Les options sur mesure, domaines, hébergement ou outils tiers peuvent-ils coûter plus cher ?',
      faqA2: 'Oui. Des fonctionnalités spécifiques, noms de domaine, hébergements ou services tiers peuvent s’ajouter selon vos besoins et sont toujours discutés au préalable—jamais facturés automatiquement sans accord.',
      faqQ3: 'Le site fonctionne-t-il sur mobile, tablette et ordinateur ?',
      faqA3: 'Oui. L’interface s’adapte aux écrans mobiles, tablettes et ordinateurs dans les navigateurs récents (Chrome, Edge, Firefox, Safari).',
      faqQ4: 'Comment contacter NEXORA DIGITAL pour un devis ?',
      faqA4: 'Utilisez le formulaire de devis ci-dessous ou envoyez un e-mail direct à <strong>mouatazelbakkch@gmail.com</strong>.',
      cntEyebrow: '08 / CONTACT & DEMANDE DE DEVIS',
      cntTitle: 'Lancez votre projet <span class="text-gradient">avec NEXORA DIGITAL.</span>',
      cntLead: 'Remplissez le formulaire pour demander un devis. Les champs obligatoires sont vérifiés avant envoi et les demandes sont acheminées vers <strong>mouatazelbakkch@gmail.com</strong>.',
      directEmailLabel: 'E-mail Professionnel',
      copyEmailBtn: 'Copier l’E-mail',
      emailCopiedMsg: 'E-mail copié.',
      privTitle: 'Confidentialité & Cookies',
      privDesc: 'Nous demandons uniquement les informations utiles pour répondre à votre demande. Consultez notre <button type="button" class="inline-link-btn" id="openPrivacyBtn">Politique de Confidentialité & Cookies</button> à tout moment.',
      lblName: 'Nom complet',
      phName: 'Votre nom complet',
      lblBusiness: 'Nom de l’entreprise',
      phBusiness: 'Nom de votre entreprise',
      lblEmail: 'Adresse e-mail',
      phEmail: 'nom@exemple.fr',
      lblPhone: 'Téléphone',
      lblOptional: '(facultatif)',
      phPhone: 'Numéro facultatif',
      lblType: 'Type de site web',
      optSelectType: 'Choisir le type de site...',
      lblBudget: 'Budget',
      optSelectBudget: 'Choisir un budget...',
      budStarter: '€249 — STARTER (Site d’une page)',
      budBusiness: '€499 — BUSINESS (Jusqu’à 5 pages)',
      budPremium: '€799 — PREMIUM (Jusqu’à 10 pages)',
      budCustom: '€800+ — Sur mesure / Périmètre étendu',
      budUnsure: 'Pas encore sûr — Besoin de conseils',
      lblDesc: 'Description du projet',
      phDesc: 'Décrivez votre activité, les pages ou fonctions souhaitées et vos délais...',
      lblConsent: 'J’accepte que NEXORA DIGITAL utilise les informations saisies ci-dessus pour répondre à ma demande conformément à la Politique de Confidentialité.',
      submitBtn: 'Envoyer la Demande de Devis ↗',
      submittingBtn: 'Envoi en cours...',
      deliveryNote: 'Envoi vers <strong>mouatazelbakkch@gmail.com</strong> via le relais HTTPS FormSubmit (activation unique requise lors du premier envoi depuis votre domaine ; sinon envoi possible via votre messagerie).',
      footerTagline: 'Des sites modernes, rapides et responsifs pour aider les entreprises à se développer en ligne.',
      footerPort: 'Concepts Portfolio',
      footerContact: 'Contact',
      footerPriv: 'Confidentialité & Cookies',
      rights: 'Tous droits réservés.',
      setEyebrow: 'PRÉFÉRENCES & RÉGLAGES',
      setTitle: 'Paramètres du Site',
      setLangLabel: 'Langue / Language / Taal',
      setLangDesc: 'Choisissez la langue de l’interface (English, Nederlands, Français).',
      setContrastLabel: 'Contraste Élevé',
      setContrastDesc: 'Renforce le contraste des textes et bordures sur les cartes et menus.',
      setMotionLabel: 'Animations Réduites',
      setMotionDesc: 'Limite les transitions, effets de survol et lueurs décoratives.',
      setCompactLabel: 'Espacement Compact',
      setCompactDesc: 'Réduit l’espacement vertical des sections pour une lecture plus dense.',
      setScrollBarLabel: 'Barre de Progression de Lecture',
      setScrollBarDesc: 'Affiche ou masque la fine barre de progression en haut de page.',
      setDraftLabel: 'Sauvegarde Locale du Brouillon',
      setDraftDesc: 'Conserve les champs du formulaire localement jusqu’à l’envoi ou la réinitialisation.',
      setResetBtn: 'Réinitialiser',
      setDoneBtn: 'Terminé',
      vpDesktop: 'Desktop',
      vpMobile: 'Mobile',
      demoNote: 'Démonstration de concept uniquement — personnalisable pour votre entreprise.',
      demoRequestCta: 'Demander un Devis ↗',
      privEyebrow: 'POLITIQUE DE CONFIDENTIALITÉ & COOKIES',
      privModalTitle: 'Politique de Confidentialité & Cookies',
      privCloseBtn: 'Fermer',
      privBody: '<h4>1. Traitement des Demandes</h4><p>Les demandes envoyées via NEXORA DIGITAL sont transmises à <strong>mouatazelbakkch@gmail.com</strong> afin de répondre à votre message et préparer un devis.</p><h4>2. Données Collectées</h4><p>Seules les informations saisies dans le formulaire sont traitées (nom, entreprise, e-mail, téléphone facultatif, type de site, budget et description). Aucun mot de passe ni donnée superflue n’est demandé.</p><h4>3. Mode d’Envoi</h4><p>Les données sont nettoyées côté client puis envoyées en HTTPS vers FormSubmit à destination de <strong>mouatazelbakkch@gmail.com</strong>, avec une option <code>mailto:</code> si le relais est indisponible ou en attente d’activation.</p><h4>4. Cookies & Stockage Local</h4><p>Ce site n’utilise pas de cookies publicitaires ni de traceurs tiers. Le stockage local sert uniquement à la langue, aux préférences d’affichage et au brouillon optionnel. Aucune certification légale ou conformité RGPD formelle n’est revendiquée sans audit juridique indépendant.</p>',
      errName: 'Veuillez saisir votre nom complet (au moins 2 caractères).',
      errBusiness: 'Veuillez saisir le nom de votre entreprise.',
      errEmail: 'Veuillez saisir une adresse e-mail valide.',
      errPhone: 'Veuillez saisir un numéro valide ou laisser le champ vide.',
      errType: 'Veuillez sélectionner un type de site web.',
      errBudget: 'Veuillez sélectionner une fourchette de budget.',
      errDesc: 'Veuillez saisir une brève description du projet (au moins 10 caractères).',
      errConsent: 'Veuillez confirmer votre accord pour que nous puissions répondre.',
      errBanner: 'Veuillez corriger les champs signalés avant l’envoi.'
    }
  };

  let settings = { ...DEFAULT_SETTINGS };
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
    settings = { ...DEFAULT_SETTINGS, ...saved };
    if (!['en', 'nl', 'fr'].includes(settings.lang)) settings.lang = 'en';
  } catch {
    settings = { ...DEFAULT_SETTINGS };
  }

  function t(key) {
    const dict = TRANSLATIONS[settings.lang] || TRANSLATIONS.en;
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : TRANSLATIONS.en[key] || '';
  }

  function applyLanguage() {
    document.documentElement.lang = settings.lang;
    document.title = t('pageTitle');

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      el.textContent = t(k);
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const k = el.dataset.i18nHtml;
      el.innerHTML = t(k);
      if (k === 'privDesc') {
        bindPrivacyOpeners();
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
    });

    document.querySelectorAll('.lang-btn').forEach(btn => {
      const active = btn.dataset.lang === settings.lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    renderHeroPreview(currentHeroKey);
  }

  const scrollBar = document.getElementById('scrollBar');

  function applySettings() {
    document.body.classList.toggle('high-contrast', Boolean(settings.highContrast));
    document.body.classList.toggle('reduced-motion', Boolean(settings.reducedMotion));
    document.body.classList.toggle('compact-spacing', Boolean(settings.compactSpacing));
    if (scrollBar) {
      scrollBar.classList.toggle('is-hidden', !settings.showScrollBar);
    }

    const c1 = document.getElementById('optHighContrast');
    const c2 = document.getElementById('optReducedMotion');
    const c3 = document.getElementById('optCompactSpacing');
    const c4 = document.getElementById('optShowScrollBar');
    const c5 = document.getElementById('optSaveDraft');

    if (c1) c1.checked = Boolean(settings.highContrast);
    if (c2) c2.checked = Boolean(settings.reducedMotion);
    if (c3) c3.checked = Boolean(settings.compactSpacing);
    if (c4) c4.checked = Boolean(settings.showScrollBar);
    if (c5) c5.checked = Boolean(settings.saveDraft);

    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota/privacy errors
    }

    applyLanguage();
  }

  // Dynamic copyright year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Top scroll indicator
  window.addEventListener('scroll', () => {
    if (!scrollBar || !settings.showScrollBar) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    scrollBar.style.width = Math.min(100, Math.max(0, progress)) + '%';
  }, { passive: true });

  // Mobile navigation menu
  const menuToggle = document.getElementById('menuToggle');
  const primaryNav = document.getElementById('primaryNav');
  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.querySelector('.menu-icon').textContent = isOpen ? '×' : '☰';
    });

    primaryNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.querySelector('.menu-icon').textContent = '☰';
      });
    });
  }

  // Hero interactive concept preview switcher
  const heroPreviews = {
    barber: {
      url: 'concept-barbershop.nexora.site',
      brand: 'BLADE & CO.',
      badge: { en: 'CONCEPT DEMO · BARBERSHOP', nl: 'CONCEPTDEMO · KAPPER', fr: 'DÉMO CONCEPT · BARBIER' },
      headline: {
        en: 'Sharp Cuts.<br>Effortless Booking.',
        nl: 'Strakke Coupes.<br>Eenvoudig Contact.',
        fr: 'Coupes Soignées.<br>Contact Rapide.'
      },
      sub: {
        en: 'Clean mobile layout designed so local clients can check prices and reach out in seconds.',
        nl: 'Overzichtelijke mobiele lay-out zodat klanten snel tarieven zien en contact opnemen.',
        fr: 'Mise en page mobile claire pour consulter les offres et contacter en quelques secondes.'
      },
      index: { en: 'CONCEPT 01 / 03', nl: 'CONCEPT 01 / 03', fr: 'CONCEPT 01 / 03' },
      themeClass: 'theme-barber',
      demoKey: 'barber',
      service: 'Business Website'
    },
    restaurant: {
      url: 'concept-bistro.nexora.site',
      brand: 'ATELIER BISTRO',
      badge: { en: 'CONCEPT DEMO · RESTAURANT & CAFÉ', nl: 'CONCEPTDEMO · RESTAURANT & CAFÉ', fr: 'DÉMO CONCEPT · RESTAURANT & CAFÉ' },
      headline: {
        en: 'Seasonal Dining.<br>Instant Menu Access.',
        nl: 'Seizoensgerechten.<br>Direct Menu Inzicht.',
        fr: 'Cuisine de Saison.<br>Carte Accessible.'
      },
      sub: {
        en: 'Responsive menu, opening hours, and table inquiry flow built for local hospitality.',
        nl: 'Responsief menu, openingstijden en reserveringsaanvragen voor horeca.',
        fr: 'Carte responsive, horaires et demandes de table pour la restauration.'
      },
      index: { en: 'CONCEPT 02 / 03', nl: 'CONCEPT 02 / 03', fr: 'CONCEPT 02 / 03' },
      themeClass: 'theme-restaurant',
      demoKey: 'restaurant',
      service: 'Business Website'
    },
    garage: {
      url: 'concept-autoservice.nexora.site',
      brand: 'APEX AUTO',
      badge: { en: 'CONCEPT DEMO · GARAGE & DEALERSHIP', nl: 'CONCEPTDEMO · GARAGE & DEALER', fr: 'DÉMO CONCEPT · GARAGE & AUTO' },
      headline: {
        en: 'Trusted Service.<br>Fast Repair Quotes.',
        nl: 'Betrouwbare Service.<br>Snelle Offertes.',
        fr: 'Service Fiable.<br>Devis Rapides.'
      },
      sub: {
        en: 'Clear service and inspection sections with straightforward quote requests.',
        nl: 'Duidelijke onderhouds- en keuringssecties met directe offerteaanvraag.',
        fr: 'Sections entretien et contrôle avec demandes de devis simples.'
      },
      index: { en: 'CONCEPT 03 / 03', nl: 'CONCEPT 03 / 03', fr: 'CONCEPT 03 / 03' },
      themeClass: 'theme-garage',
      demoKey: 'garage',
      service: 'Business Website'
    }
  };

  let currentHeroKey = 'barber';
  const previewCanvas = document.getElementById('previewCanvas');
  const heroInspectBtn = document.getElementById('heroInspectDemoBtn');
  const heroQuoteLink = document.getElementById('heroQuoteLink');

  function renderHeroPreview(key) {
    const data = heroPreviews[key] || heroPreviews.barber;
    const lang = settings.lang || 'en';
    if (!previewCanvas) return;
    previewCanvas.className = 'preview-canvas ' + data.themeClass;
    document.getElementById('previewUrl').textContent = data.url;
    document.getElementById('previewBrand').textContent = data.brand;
    document.getElementById('previewBadge').textContent = data.badge[lang] || data.badge.en;
    document.getElementById('previewHeadline').innerHTML = data.headline[lang] || data.headline.en;
    document.getElementById('previewSub').textContent = data.sub[lang] || data.sub.en;
    document.getElementById('previewIndex').textContent = data.index[lang] || data.index.en;
    if (heroInspectBtn) heroInspectBtn.dataset.demo = data.demoKey;
  }

  document.querySelectorAll('.switch-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.preview;
      if (!heroPreviews[key]) return;
      currentHeroKey = key;
      document.querySelectorAll('.switch-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderHeroPreview(key);
    });
  });

  if (heroQuoteLink) {
    heroQuoteLink.addEventListener('click', () => {
      const data = heroPreviews[currentHeroKey] || heroPreviews.barber;
      const serviceEl = document.getElementById('websiteType');
      const descEl = document.getElementById('projectDescription');
      if (serviceEl) serviceEl.value = data.service;
      if (descEl && !descEl.value.trim()) {
        descEl.value = `Hello NEXORA DIGITAL, I would like a website with a layout direction similar to ${data.brand}.`;
        saveDraftIfEnabled();
      }
    });
  }

  // Portfolio category filter
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter;
      document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      document.querySelectorAll('.portfolio-card').forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // FAQ accordion toggle
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const nextState = !expanded;
      btn.setAttribute('aria-expanded', String(nextState));
      const icon = btn.querySelector('.faq-icon');
      if (icon) icon.textContent = nextState ? '−' : '+';
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : btn.nextElementSibling;
      if (panel) panel.hidden = !nextState;
    });
  });

  // Concept preview modal
  const demoCatalog = {
    barber: {
      tag: { en: 'CONCEPT DEMO · BARBERSHOPS & SALONS', nl: 'CONCEPTDEMO · KAPPERSZAKEN & SALONS', fr: 'DÉMO CONCEPT · BARBIERS & SALONS' },
      title: 'Blade & Co. Barbers',
      serviceType: 'Business Website',
      headline: {
        en: 'Clear Service Tiers, Hours & Mobile Contact',
        nl: 'Duidelijke Diensten, Tijden & Mobiel Contact',
        fr: 'Prestations Claires, Horaires & Contact Mobile'
      },
      description: {
        en: 'Concept layout demonstrating how a barbershop or beauty salon can structure services, pricing clarity, opening hours, and quick mobile inquiry links.',
        nl: 'Conceptlay-out die toont hoe een kapperszaak of salon diensten, prijsduidelijkheid, openingstijden en contact kan indelen.',
        fr: 'Aperçu illustrant l’organisation des prestations, repères tarifaires, horaires et contact rapide.'
      },
      features: {
        en: ['Structured service & pricing sections', 'Mobile-ready navigation & tap-friendly layout', 'Opening hours & location block', 'Direct quote & inquiry connection'],
        nl: ['Overzichtelijke dienst- en prijssecties', 'Mobiel menu & prettige tikvlakken', 'Openingstijden & locatieblok', 'Directe koppeling naar offerteformulier'],
        fr: ['Sections prestations et repères clairs', 'Navigation mobile fluide', 'Horaires et localisation lisibles', 'Lien direct vers la demande de devis']
      }
    },
    restaurant: {
      tag: { en: 'CONCEPT DEMO · RESTAURANTS & CAFÉS', nl: 'CONCEPTDEMO · RESTAURANTS & CAFÉS', fr: 'DÉMO CONCEPT · RESTAURANTS & CAFÉS' },
      title: 'Atelier Bistro',
      serviceType: 'Business Website',
      headline: {
        en: 'Readable Menu, Hours & Guest Inquiries',
        nl: 'Leesbaar Menu, Tijden & Gastverzoeken',
        fr: 'Carte Lisible, Horaires & Demandes Clients'
      },
      description: {
        en: 'Concept layout created for restaurants and cafés so visitors can check menu sections, hours, and booking/contact options without awkward zooming.',
        nl: 'Conceptlay-out voor restaurants en cafés zodat gasten menu-onderdelen, tijden en contact zonder inzoomen bekijken.',
        fr: 'Conçu pour consulter la carte, les horaires et le contact facilement sur tout écran.'
      },
      features: {
        en: ['Clean mobile menu & highlight layout', 'Clear opening hours & address details', 'Table & group inquiry section', 'Responsive layout across phone, tablet & desktop'],
        nl: ['Heldere mobiele menu- & uitgelichte lay-out', 'Duidelijke openingstijden & adres', 'Sectie voor tafel- & groepsaanvragen', 'Responsief op mobiel, tablet & desktop'],
        fr: ['Mise en page claire de la carte', 'Horaires et adresse visibles', 'Demandes de table ou groupe', 'Adapté mobile, tablette et desktop']
      }
    },
    garage: {
      tag: { en: 'CONCEPT DEMO · GARAGES & CAR DEALERSHIPS', nl: 'CONCEPTDEMO · GARAGES & AUTODEALERS', fr: 'DÉMO CONCEPT · GARAGES & CONCESSIONS' },
      title: 'Apex Auto Service',
      serviceType: 'Business Website',
      headline: {
        en: 'Maintenance, Inspections & Service Quotes',
        nl: 'Onderhoud, Keuringen & Serviceoffertes',
        fr: 'Entretien, Contrôles & Demandes de Devis'
      },
      description: {
        en: 'Concept layout designed for garages and car dealerships to present services clearly and let drivers request maintenance or vehicle inquiries.',
        nl: 'Conceptlay-out voor garages en dealers om diensten helder te presenteren en offerteaanvragen te stroomlijnen.',
        fr: 'Structuré pour présenter l’entretien, les contrôles et faciliter les demandes de devis.'
      },
      features: {
        en: ['Service & inspection breakdown', 'Structured quote request flow', 'Clear trust & business info blocks', 'Fast mobile & desktop presentation'],
        nl: ['Overzicht van onderhoud & keuring', 'Duidelijke offerte-aanvraagroute', 'Heldere bedrijfs- & vertrouwensblokken', 'Snelle weergave op mobiel & desktop'],
        fr: ['Détail des prestations et contrôles', 'Parcours de demande de devis simple', 'Blocs d’information clairs', 'Affichage rapide mobile et desktop']
      }
    },
    construction: {
      tag: { en: 'CONCEPT DEMO · CONSTRUCTION & STORES', nl: 'CONCEPTDEMO · BOUW & WINKELS', fr: 'DÉMO CONCEPT · BTP & BOUTIQUES' },
      title: 'Vanguard Build & Goods',
      serviceType: 'Business Website',
      headline: {
        en: 'Project Scope, Storefront & Estimate Requests',
        nl: 'Projectscope, Winkelopzet & Prijsaanvragen',
        fr: 'Périmètre Projet, Boutique & Estimations'
      },
      description: {
        en: 'Concept layout showing structured project capability sections and clean product/estimate layouts adaptable to contractors or retail businesses.',
        nl: 'Conceptlay-out met gestructureerde projectsecties en product-/offerte-indelingen voor bouw of winkels.',
        fr: 'Illustre des sections projets et grilles produits/devis adaptables au BTP ou commerce.'
      },
      features: {
        en: ['Clear project capability & category layout', 'Estimate & inquiry request form', 'Responsive grids for items & services', 'Easy expansion as your business grows'],
        nl: ['Overzichtelijke project- & categorie-indeling', 'Formulier voor prijs- & informatieaanvraag', 'Responsieve grids voor diensten & items', 'Eenvoudig uit te breiden bij groei'],
        fr: ['Organisation claire par catégories', 'Formulaire de demande d’estimation', 'Grilles responsives services et produits', 'Évolutif selon vos besoins']
      }
    }
  };

  const demoModal = document.getElementById('demoModal');
  const demoStage = document.getElementById('demoStage');
  const demoScreen = document.getElementById('demoScreen');
  let activeDemoService = 'Business Website';
  let activeDemoTitle = '';

  function openDemoModal(demoKey) {
    const item = demoCatalog[demoKey];
    if (!item || !demoModal) return;

    const lang = settings.lang || 'en';
    const tagText = item.tag[lang] || item.tag.en;
    const headlineText = item.headline[lang] || item.headline.en;
    const descText = item.description[lang] || item.description.en;
    const feats = item.features[lang] || item.features.en;

    activeDemoService = item.serviceType;
    activeDemoTitle = item.title;

    document.getElementById('demoModalTag').textContent = tagText;
    document.getElementById('demoModalTitle').textContent = item.title;
    demoScreen.innerHTML = `
      <span class="eyebrow">${escapeHtml(tagText)}</span>
      <h4>${escapeHtml(headlineText)}</h4>
      <p>${escapeHtml(descText)}</p>
      <div class="demo-feature-grid">
        ${feats.map(f => `<div class="demo-pill-box">✓ ${escapeHtml(f)}</div>`).join('')}
      </div>
    `;

    demoModal.hidden = false;
    document.getElementById('closeDemoModal').focus();
  }

  function closeDemoModal() {
    if (demoModal) demoModal.hidden = true;
  }

  document.querySelectorAll('.open-demo-btn').forEach(btn => {
    btn.addEventListener('click', () => openDemoModal(btn.dataset.demo));
  });

  if (heroInspectBtn) {
    heroInspectBtn.addEventListener('click', () => openDemoModal(heroInspectBtn.dataset.demo || 'barber'));
  }

  document.getElementById('closeDemoModal')?.addEventListener('click', closeDemoModal);
  demoModal?.addEventListener('click', e => {
    if (e.target === demoModal) closeDemoModal();
  });

  document.querySelectorAll('.vp-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.vp-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (demoStage) {
        demoStage.classList.toggle('mobile', btn.dataset.vp === 'mobile');
      }
    });
  });

  document.getElementById('demoRequestBtn')?.addEventListener('click', () => {
    closeDemoModal();
    const serviceEl = document.getElementById('websiteType');
    const descEl = document.getElementById('projectDescription');
    if (serviceEl) serviceEl.value = activeDemoService;
    if (descEl && !descEl.value.trim()) {
      descEl.value = `Hello NEXORA DIGITAL, I am interested in a website inspired by the "${activeDemoTitle}" concept demo.`;
      saveDraftIfEnabled();
    }
  });

  // Settings modal
  const settingsModal = document.getElementById('settingsModal');
  function openSettingsModal() {
    if (!settingsModal) return;
    settingsModal.hidden = false;
    document.getElementById('closeSettingsModal').focus();
  }
  function closeSettingsModal() {
    if (settingsModal) settingsModal.hidden = true;
  }

  document.getElementById('openSettingsBtn')?.addEventListener('click', openSettingsModal);
  document.getElementById('footerSettingsBtn')?.addEventListener('click', openSettingsModal);
  document.getElementById('closeSettingsModal')?.addEventListener('click', closeSettingsModal);
  document.getElementById('saveCloseSettingsBtn')?.addEventListener('click', closeSettingsModal);
  settingsModal?.addEventListener('click', e => {
    if (e.target === settingsModal) closeSettingsModal();
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const nextLang = btn.dataset.lang;
      if (['en', 'nl', 'fr'].includes(nextLang)) {
        settings.lang = nextLang;
        applySettings();
      }
    });
  });

  document.getElementById('optHighContrast')?.addEventListener('change', e => {
    settings.highContrast = e.target.checked;
    applySettings();
  });

  document.getElementById('optReducedMotion')?.addEventListener('change', e => {
    settings.reducedMotion = e.target.checked;
    applySettings();
  });

  document.getElementById('optCompactSpacing')?.addEventListener('change', e => {
    settings.compactSpacing = e.target.checked;
    applySettings();
  });

  document.getElementById('optShowScrollBar')?.addEventListener('change', e => {
    settings.showScrollBar = e.target.checked;
    applySettings();
  });

  document.getElementById('optSaveDraft')?.addEventListener('change', e => {
    settings.saveDraft = e.target.checked;
    if (!settings.saveDraft) {
      try { localStorage.removeItem(DRAFT_KEY); } catch {}
    } else {
      saveDraftIfEnabled();
    }
    applySettings();
  });

  document.getElementById('resetSettingsBtn')?.addEventListener('click', () => {
    settings = { ...DEFAULT_SETTINGS };
    applySettings();
  });

  // Privacy modal
  const privacyModal = document.getElementById('privacyModal');
  function openPrivacyModal() {
    if (!privacyModal) return;
    privacyModal.hidden = false;
    document.getElementById('closePrivacyModal').focus();
  }
  function closePrivacyModal() {
    if (privacyModal) privacyModal.hidden = true;
  }

  function bindPrivacyOpeners() {
    document.getElementById('openPrivacyBtn')?.addEventListener('click', openPrivacyModal);
  }
  bindPrivacyOpeners();

  document.getElementById('footerPrivacyBtn')?.addEventListener('click', openPrivacyModal);
  document.getElementById('closePrivacyModal')?.addEventListener('click', closePrivacyModal);
  document.getElementById('acceptPrivacyBtn')?.addEventListener('click', closePrivacyModal);
  privacyModal?.addEventListener('click', e => {
    if (e.target === privacyModal) closePrivacyModal();
  });

  // Escape key closes open modals
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeDemoModal();
      closePrivacyModal();
      closeSettingsModal();
    }
  });

  // Optional form draft persistence
  const draftFieldIds = ['fullName', 'businessName', 'emailAddress', 'phoneNumber', 'websiteType', 'budgetRange', 'projectDescription'];

  function saveDraftIfEnabled() {
    if (!settings.saveDraft) return;
    const draft = {};
    draftFieldIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) draft[id] = el.value;
    });
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {}
  }

  function restoreDraftIfEnabled() {
    if (!settings.saveDraft) return;
    try {
      const draft = JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}');
      draftFieldIds.forEach(id => {
        const el = document.getElementById(id);
        if (el && typeof draft[id] === 'string' && !el.value) {
          el.value = draft[id];
        }
      });
    } catch {}
  }

  draftFieldIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', saveDraftIfEnabled);
      el.addEventListener('change', saveDraftIfEnabled);
    }
  });

  // Prefill quote form from CTAs, industry tags, and pricing packages
  document.querySelectorAll('[data-prefill-service]').forEach(el => {
    el.addEventListener('click', () => {
      const serviceSelect = document.getElementById('websiteType');
      if (serviceSelect) {
        serviceSelect.value = el.dataset.prefillService;
        saveDraftIfEnabled();
      }
    });
  });

  document.querySelectorAll('.industry-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      const serviceSelect = document.getElementById('websiteType');
      const descInput = document.getElementById('projectDescription');
      if (serviceSelect && tag.dataset.industryService) {
        serviceSelect.value = tag.dataset.industryService;
      }
      if (descInput && !descInput.value.trim() && tag.dataset.industryLabel) {
        descInput.value = `Hello NEXORA DIGITAL, I run a business in (${tag.dataset.industryLabel}) and would like a quote for a new website.`;
      }
      saveDraftIfEnabled();
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      document.getElementById('fullName')?.focus();
    });
  });

  document.querySelectorAll('[data-prefill-package]').forEach(el => {
    el.addEventListener('click', () => {
      const serviceSelect = document.getElementById('websiteType');
      const budgetSelect = document.getElementById('budgetRange');
      const descInput = document.getElementById('projectDescription');
      if (serviceSelect && !serviceSelect.value) {
        serviceSelect.value = 'Business Website';
      }
      if (budgetSelect && el.dataset.prefillBudget) {
        budgetSelect.value = el.dataset.prefillBudget;
      }
      if (descInput && !descInput.value.trim()) {
        descInput.value = `Hello NEXORA DIGITAL, I would like to request a quote for the ${el.dataset.prefillPackage} package.`;
      }
      saveDraftIfEnabled();
    });
  });

  // Copy business email helper
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyFeedback = document.getElementById('copyFeedback');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(BUSINESS_EMAIL);
        if (copyFeedback) copyFeedback.textContent = t('emailCopiedMsg');
      } catch {
        if (copyFeedback) copyFeedback.textContent = BUSINESS_EMAIL;
      }
      setTimeout(() => {
        if (copyFeedback) copyFeedback.textContent = '';
      }, 3000);
    });
  }

  // Sanitization & validation helpers
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sanitizeText(str) {
    return String(str || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
  }

  const quoteForm = document.getElementById('quoteForm');
  const submitBtn = document.getElementById('submitBtn');
  const formBanner = document.getElementById('formBanner');
  let isSubmitting = false;

  function setFieldError(id, message) {
    const input = document.getElementById(id);
    const err = document.getElementById('err-' + id);
    if (input) {
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
    if (err) {
      err.textContent = message || '';
    }
  }

  function validateForm() {
    let valid = true;

    const fullName = sanitizeText(document.getElementById('fullName').value);
    const businessName = sanitizeText(document.getElementById('businessName').value);
    const email = sanitizeText(document.getElementById('emailAddress').value);
    const phone = sanitizeText(document.getElementById('phoneNumber').value);
    const websiteType = sanitizeText(document.getElementById('websiteType').value);
    const budgetRange = sanitizeText(document.getElementById('budgetRange').value);
    const description = sanitizeText(document.getElementById('projectDescription').value);
    const consent = document.getElementById('privacyConsent').checked;

    if (fullName.length < 2) {
      setFieldError('fullName', t('errName'));
      valid = false;
    } else {
      setFieldError('fullName', '');
    }

    if (businessName.length < 2) {
      setFieldError('businessName', t('errBusiness'));
      valid = false;
    } else {
      setFieldError('businessName', '');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email)) {
      setFieldError('emailAddress', t('errEmail'));
      valid = false;
    } else {
      setFieldError('emailAddress', '');
    }

    if (phone && !/^[+()0-9\s-]{6,30}$/.test(phone)) {
      setFieldError('phoneNumber', t('errPhone'));
      valid = false;
    } else {
      setFieldError('phoneNumber', '');
    }

    if (!websiteType) {
      setFieldError('websiteType', t('errType'));
      valid = false;
    } else {
      setFieldError('websiteType', '');
    }

    if (!budgetRange) {
      setFieldError('budgetRange', t('errBudget'));
      valid = false;
    } else {
      setFieldError('budgetRange', '');
    }

    if (description.length < 10) {
      setFieldError('projectDescription', t('errDesc'));
      valid = false;
    } else {
      setFieldError('projectDescription', '');
    }

    if (!consent) {
      setFieldError('privacyConsent', t('errConsent'));
      valid = false;
    } else {
      setFieldError('privacyConsent', '');
    }

    return {
      valid,
      payload: {
        fullName,
        businessName,
        email,
        phone: phone || 'Not provided',
        websiteType,
        budgetRange,
        description
      }
    };
  }

  if (quoteForm) {
    quoteForm.addEventListener('submit', async e => {
      e.preventDefault();
      if (isSubmitting) return;

      // Spam honeypot check
      const honey = document.getElementById('website_url');
      if (honey && honey.value.trim() !== '') {
        return;
      }

      formBanner.className = 'form-banner';
      formBanner.textContent = '';

      const { valid, payload } = validateForm();
      if (!valid) {
        formBanner.className = 'form-banner error';
        formBanner.textContent = t('errBanner');
        return;
      }

      isSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.textContent = t('submittingBtn');

      try {
        const res = await fetch(FORMSUBMIT_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            _subject: `NEXORA DIGITAL Inquiry — ${payload.businessName} (${payload.websiteType})`,
            _captcha: 'false',
            Full_Name: payload.fullName,
            Business_Name: payload.businessName,
            Email: payload.email,
            Phone: payload.phone,
            Website_Type: payload.websiteType,
            Budget: payload.budgetRange,
            Project_Description: payload.description
          })
        });

        const result = await res.json().catch(() => ({}));
        if (res.ok && (result.success === 'true' || result.success === true)) {
          formBanner.className = 'form-banner success';
          formBanner.textContent = `Thank you, ${payload.fullName}. Your inquiry has been sent to ${BUSINESS_EMAIL} via FormSubmit.`;
          quoteForm.reset();
          try { localStorage.removeItem(DRAFT_KEY); } catch {}
        } else {
          throw new Error('Relay unavailable or pending activation');
        }
      } catch {
        const subject = encodeURIComponent(`NEXORA DIGITAL Inquiry — ${payload.businessName} (${payload.websiteType})`);
        const body = encodeURIComponent(
          `Full name: ${payload.fullName}\n` +
          `Business name: ${payload.businessName}\n` +
          `Email address: ${payload.email}\n` +
          `Phone number: ${payload.phone}\n` +
          `Type of website: ${payload.websiteType}\n` +
          `Budget: ${payload.budgetRange}\n\n` +
          `Project description:\n${payload.description}`
        );
        formBanner.className = 'form-banner error';
        formBanner.innerHTML = `Background relay did not confirm delivery (it may be offline or awaiting activation). You can send directly to <strong>${BUSINESS_EMAIL}</strong> via <a href="mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}" style="color:inherit;text-decoration:underline;">your email client</a>.`;
      } finally {
        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = t('submitBtn');
      }
    });
  }

  // Initialize settings & optional draft on load
  applySettings();
  restoreDraftIfEnabled();
})();
