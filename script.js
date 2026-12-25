/* ==========================================================================
   CAPITAL CONSTRUCTION — Interactive Logic & Awesome WhatsApp Experience
   Styled after Dynamic Super Software | Lead Engineer: Er. Azhar Attar
   Phone / WhatsApp: +91 76929 39293
   ========================================================================== */

(() => {
  'use strict';

  const WA_NUMBER = '917692939293';
  const DISPLAY_PHONE = '76-9293-9293';

  const buildWaUrl = (text) =>
    `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

  const formatTime = () =>
    new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

  const formatLakhs = (val) => {
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
    return `₹${(val / 100000).toFixed(1)}L`;
  };

  /* --------------------------------------------------------------------------
     Toast Helper
     -------------------------------------------------------------------------- */
  const toastEl = document.getElementById('toast');
  let toastTimer;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  };

  /* --------------------------------------------------------------------------
     Footer Year & Welcome Time
     -------------------------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const welcomeTime = document.getElementById('waWelcomeTime');
  if (welcomeTime) welcomeTime.textContent = formatTime();

  /* --------------------------------------------------------------------------
     Floating Glass Navbar Scroll State, Scroll-to-Top & Active Spy (DSS Style)
     -------------------------------------------------------------------------- */
  const header = document.getElementById('siteHeader');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const navLinks = [...document.querySelectorAll('.nav-menu a')];
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle('nav-scrolled', y > 32);
    scrollTopBtn?.classList.toggle('show', y > 360);

    const scrollPos = y + 170;
    let activeId = sections[0]?.id;
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) activeId = sec.id;
    });
    navLinks.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${activeId}`);
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* --------------------------------------------------------------------------
     Mobile Navigation Drawer
     -------------------------------------------------------------------------- */
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  const toggleDrawer = (open) => {
    mobileDrawer?.classList.toggle('open', open);
    mobileMenuBtn?.classList.toggle('active', open);
    mobileDrawer?.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  mobileMenuBtn?.addEventListener('click', () => toggleDrawer(true));
  drawerCloseBtn?.addEventListener('click', () => toggleDrawer(false));
  drawerBackdrop?.addEventListener('click', () => toggleDrawer(false));
  mobileDrawer?.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => toggleDrawer(false))
  );

  /* --------------------------------------------------------------------------
     Reveal on Scroll
     -------------------------------------------------------------------------- */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    revealItems.forEach((el) => io.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }

  /* --------------------------------------------------------------------------
     Bilingual Toggle (English / हिंदी) — Full Coverage
     -------------------------------------------------------------------------- */
  const translations = {
    en: {
      navHome: 'Home',
      navWhy: 'About Us',
      navServices: 'Services',
      navProjects: 'Projects',
      navEstimator: 'Estimator',
      navProcess: 'Process',
      navContact: 'Contact Us',
      btnChatWa: 'Chat on WhatsApp',
      heroBadge: 'हर ईंट में भरोसा • 20+ Years of Excellence',
      heroTitle: 'We Don’t Just Build Walls,<span class="gradient-text">We Build Your Dreams.</span>',
      heroTagline: 'Strong Foundations. Timeless Design. Handed Over With a Smile.',
      heroLead: 'आपके सपनों का घर, मजबूत निर्माण, समय पर पूरा, बेहतरीन गुणवत्ता के साथ — Every home, building & warehouse crafted with pride under Er. Azhar Attar.',
      heroEstBtn: 'Plan Your Budget',
      heroSvcBtn: 'Our Craft',
      heroWaBtn: 'WhatsApp Us',
      trustEng: 'Er. Azhar Attar',
      trustLoc: 'Sangli, Maharashtra',
      trustQuality: 'On-Time & Quality Assured',
      waCardStatus: 'Er. Azhar Attar • Instant WhatsApp Desk',
      waHeroMsg1: 'Namaste! 🙏 Welcome to <strong>Capital Construction</strong>. Building a home, commercial building, or warehouse?',
      waHeroMsg2: "Hi! I'd like a cost estimate & free site inspection.",
      waHeroMsg3: 'Tap a topic below to open WhatsApp directly with our team:',
      waOpenChat: 'Open Live WhatsApp Chat',
      qf1Title: 'Years Experience',
      statSolutions: 'Complete Solutions',
      qf2Title: 'On-Time & Quality',
      qf4Sub: '76-9293-9293 Desk',
      whyInsetTitle: 'Er. Azhar Attar',
      whyInsetSub: 'Lead Civil Engineer',
      whyExpLabel: 'वर्षों का अनुभव<br/>Years Excellence',
      whyEyebrow: 'हमारी विशेषताएं • Our Promise',
      whyTitle: 'Built Strong Today, <span class="highlight">Cherished for Generations</span>',
      whyLead: 'Led by <strong>Er. Azhar Attar</strong>, Capital Construction turns empty plots into warm homes, thriving commercial landmarks, and durable industrial spaces — with over <strong>20 years</strong> of honest craftsmanship.',
      whyQuote: '“A strong home holds generations of laughter — we build every beam, wall, and corner as if it were our very own.”',
      whyLead2: 'आपकी सफलता हमारा लक्ष्य..! — Transparent pricing, branded materials, daily site supervision, and regular photo updates right on your WhatsApp.',
      why1Title: '20+ Years Experience',
      why1Desc: '20 वर्षों का अनुभव',
      why2Title: 'High Quality & On-Time',
      why2Desc: 'उच्च गुणवत्ता एवं समयबद्ध कार्य',
      why3Title: 'Led by Er. Azhar Attar',
      why3Desc: 'अनुभवी इंजीनियरों की टीम',
      why4Title: 'Competitive Rates',
      why4Desc: 'प्रतिस्पर्धी दरों में उत्तम सेवा',
      whyWaBtn: 'Talk to Er. Azhar Attar',
      whyPortfolioBtn: 'View Projects',
      servicesEyebrow: 'हमारी सेवाएं • What We Build',
      servicesTitle: 'Crafted From <span class="highlight-orange">Blueprint to Keys</span>',
      servicesSubtitle: 'Whether it’s your family’s dream bungalow, a proud commercial complex, or a heavy-duty warehouse — we shape every dream with solid engineering.',
      learnMore: 'Get Quote',
      srv1Title: 'Residential & Commercial Building',
      srv1Desc: 'Strong, modern duplex villas, bungalows, apartments, offices, and commercial complexes engineered with certified materials and fine finishing.',
      srv2Title: 'Warehouse & Industrial Shed',
      srv2Desc: 'Heavy-duty PEB steel structures, industrial godowns, factory sheds, and wide-span logistics warehouses with rapid erection and durability.',
      srv3Title: 'Renovation & Extension',
      srv3Desc: 'Modernize existing homes and offices with structural extensions, additional floors, facade upgrades, flooring, and smart interior remodeling.',
      srv4Title: 'Architectural Design & Planning',
      srv4Desc: 'Thoughtful 2D floor plans, 3D front elevations, Vastu-aligned layouts, structural drawings, and accurate BOQ material planning.',
      srv5Title: 'Turnkey Construction Solution',
      srv5Desc: 'Stress-free single-window execution — from excavation and foundation to plumbing, electrical, painting, and final key handover.',
      srvCtaTitle: 'Planning a Custom Project?',
      srvCtaDesc: 'Send your plot size or drawing photo directly to Er. Azhar Attar on WhatsApp for honest engineering advice and competitive rates.',
      srvCtaWa: 'Send Plot Details',
      projEyebrow: 'Our Craftsmanship',
      projTitle: 'Spaces Filled With <span class="highlight-orange">Strength &amp; Grace</span>',
      projSubtitle: 'Every angle designed for beauty, every pillar engineered to last — click any image to admire it up close or ask for a similar design on WhatsApp.',
      estEyebrow: 'Smart Budget Planner',
      estTitle: 'Plan Your Dream <span class="highlight-cyan">Budget in Seconds</span>',
      estSubtitle: 'Pick your plot size & finish — send a neat quote request straight to Er. Azhar Attar on WhatsApp (76-9293-9293).',
      estTypeLabel: '1. Project Type',
      estAreaLabel: '2. Built-Up Area (sq. ft.)',
      estTierLabel: '3. Finish Package',
      estNameLabel: 'Your Name',
      estCityLabel: 'Plot Location / City',
      estBudgetLabel: 'Indicative Budget Range',
      estSendBtn: 'Send Estimate on WhatsApp',
      estCopyBtn: 'Copy Message Text',
      estDisclaimer: '* Indicative rough estimate only. Exact BOQ & final quotation are shared after a free site inspection and drawing review.',
      procEyebrow: 'Simple & Heartfelt',
      procTitle: 'From First Handshake <span class="highlight-orange">to Your Front Door</span>',
      procSubtitle: 'Building shouldn’t feel stressful — enjoy a clear 4-step journey with live site photos sent right to your WhatsApp.',
      p1Title: 'WhatsApp / Call Consultation',
      p1Desc: 'Message Er. Azhar Attar on 76-9293-9293 with your plot size, location, and goals for a free discussion.',
      p2Title: 'Site Visit & 3D Planning',
      p2Desc: 'Our engineers inspect the site, prepare 2D/3D designs, and share a clear itemized BOQ quotation.',
      p3Title: 'Quality Construction',
      p3Desc: 'Execution by skilled teams under daily supervision, with milestone photos sent directly on WhatsApp.',
      p4Title: 'On-Time Key Handover',
      p4Desc: 'Final quality checklist walkthrough and timely handover so you step into your dream space with pride.',
      bannerTitle: 'Your Plot. Our Promise. <span class="gradient-text">Built for Generations.</span>',
      bannerDesc: 'Let’s turn your empty land into a landmark of pride — call 76-9293-9293 or say hello to Er. Azhar Attar on WhatsApp for free advice & site inspection.',
      bannerCallBtn: 'Get Free Consultation',
      bannerWaBtn: 'Chat on WhatsApp',
      contactEyebrow: 'Say Hello',
      contactTitle: 'Let’s Lay the <span class="highlight-orange">First Brick Together</span>',
      contactSubtitle: 'Every great building starts with a simple conversation — message Er. Azhar Attar directly on WhatsApp.',
      cEngLabel: 'Lead Engineer',
      cEngName: 'Er. Azhar Attar',
      cLocLabel: 'Location',
      cPhoneLabel: 'Call Us',
      cWaLabel: 'WhatsApp',
      cHoursLabel: 'Open Hours',
      shareWaBtn: 'Share on WhatsApp',
      formTitle: 'Send Inquiry via WhatsApp',
      formSub: 'Opens WhatsApp with your details neatly filled — no waiting for email replies.',
      fSubmit: 'Send Message on WhatsApp',
      footerEng: 'Er. Azhar Attar (Lead Engineer)',
      footerTagline: 'Every beam aligned with care, every home handed over with a smile. — आपके सपनों का घर, मजबूत निर्माण।',
      waTooltip: 'Need a quote? Chat with us!',
      waWidgetStatus: 'Er. Azhar Attar • Replies in minutes'
    },
    hi: {
      navHome: 'होम',
      navWhy: 'हमारे बारे में',
      navServices: 'सेवाएं',
      navProjects: 'प्रोजेक्ट्स',
      navEstimator: 'अनुमान',
      navProcess: 'प्रक्रिया',
      navContact: 'संपर्क करें',
      btnChatWa: 'WhatsApp पर चैट करें',
      heroBadge: 'हर ईंट में भरोसा • 20 वर्षों का अनुभव',
      heroTitle: 'हम सिर्फ़ दीवारें नहीं,<span class="gradient-text">आपके सपनों का घर बनाते हैं।</span>',
      heroTagline: 'मज़बूत नींव। खूबसूरत डिज़ाइन। मुस्कान के साथ समय पर चाबी।',
      heroLead: 'आपके सपनों का घर, मजबूत निर्माण, समय पर पूरा, बेहतरीन गुणवत्ता के साथ — इंजी. अज़हर अत्तार के नेतृत्व में विश्वास भरा निर्माण।',
      heroEstBtn: 'बजट प्लान करें',
      heroSvcBtn: 'हमारी कला',
      heroWaBtn: 'WhatsApp करें',
      trustEng: 'इंजी. अज़हर अत्तार',
      trustLoc: 'सांगली, महाराष्ट्र',
      trustQuality: 'समय पर एवं उच्च गुणवत्ता',
      waCardStatus: 'इंजी. अज़हर अत्तार • तुरंत WhatsApp सहायता',
      waHeroMsg1: 'नमस्ते! 🙏 <strong>Capital Construction</strong> में आपका स्वागत है। घर, कमर्शियल भवन या वेयरहाउस बनवाना चाहते हैं?',
      waHeroMsg2: 'नमस्ते! मुझे निर्माण लागत अनुमान और फ्री साइट विज़िट चाहिए।',
      waHeroMsg3: 'हमारी टीम से सीधे WhatsApp पर जुड़ने के लिए चुनें:',
      waOpenChat: 'लाइव WhatsApp चैट खोलें',
      qf1Title: 'वर्षों का अनुभव',
      statSolutions: 'संपूर्ण निर्माण सेवा',
      qf2Title: 'उच्च गुणवत्ता',
      qf4Sub: '76-9293-9293 सीधी सेवा',
      whyInsetTitle: 'इंजी. अज़हर अत्तार',
      whyInsetSub: 'प्रमुख सिविल इंजीनियर',
      whyExpLabel: 'वर्षों का अनुभव<br/>उत्कृष्ट निर्माण',
      whyEyebrow: 'हमारी विशेषताएं • हमारा वादा',
      whyTitle: 'आज मज़बूत निर्माण, <span class="highlight">पीढ़ियों तक अटूट भरोसा</span>',
      whyLead: '<strong>इंजी. अज़हर अत्तार</strong> के नेतृत्व में हम खाली प्लॉट को खुशहाल घर, शानदार कमर्शियल भवन और टिकाऊ इंडस्ट्रियल वेयरहाउस में बदलते हैं — <strong>20 से अधिक वर्षों</strong> के अनुभव के साथ।',
      whyQuote: '“एक मज़बूत घर पीढ़ियों की खुशियाँ संजोता है — हम हर दीवार, हर छत और हर कोना अपने घर की तरह बनाते हैं।”',
      whyLead2: 'आपकी सफलता हमारा लक्ष्य..! — पारदर्शी दरें, ब्रांडेड सामग्री, दैनिक निगरानी और नियमित WhatsApp फोटो अपडेट।',
      why1Title: '20 वर्षों का अनुभव',
      why1Desc: 'विश्वसनीय निर्माण कार्य',
      why2Title: 'उच्च गुणवत्ता एवं समयबद्ध',
      why2Desc: 'समय पर डिलीवरी',
      why3Title: 'इंजी. अज़हर अत्तार के नेतृत्व में',
      why3Desc: 'अनुभवी इंजीनियरों की टीम',
      why4Title: 'प्रतिस्पर्धी दरों में उत्तम सेवा',
      why4Desc: 'साफ और पारदर्शी कोटेशन',
      whyWaBtn: 'इंजी. अज़हर अत्तार से बात करें',
      whyPortfolioBtn: 'प्रोजेक्ट्स देखें',
      servicesEyebrow: 'हमारी सेवाएं • हम क्या बनाते हैं',
      servicesTitle: 'नक्शे से लेकर <span class="highlight-orange">चाबी सौंपने तक</span>',
      servicesSubtitle: 'चाहे परिवार का प्यारा बंगला हो, कमर्शियल कॉम्प्लेक्स हो या बड़ा वेयरहाउस — हर सपने को मज़बूत आकार।',
      learnMore: 'कोटेशन लें',
      srv1Title: 'आवासीय एवं कमर्शियल भवन निर्माण',
      srv1Desc: 'मजबूत और आधुनिक डुप्लेक्स विला, बंगले, अपार्टमेंट, ऑफिस और कमर्शियल कॉम्प्लेक्स — बेहतरीन फिनिशिंग के साथ।',
      srv2Title: 'वेयरहाउस एवं इंडस्ट्रियल शेड',
      srv2Desc: 'मजबूत PEB स्टील स्ट्रक्चर, गोदाम, फैक्ट्री शेड और वेयरहाउस का तेज़ और टिकाऊ निर्माण।',
      srv3Title: 'रेनोवेशन एवं एक्सटेंशन',
      srv3Desc: 'पुराने घर या ऑफिस का आधुनिकीकरण, अतिरिक्त मंजिल, एलिवेशन अपग्रेड और इंटीरियर रीमॉडलिंग।',
      srv4Title: 'आर्किटेक्चरल डिज़ाइन एवं प्लानिंग',
      srv4Desc: '2D फ्लोर प्लान, 3D फ्रंट एलिवेशन, वास्तु-अनुकूल लेआउट, स्ट्रक्चरल ड्राइंग और सटीक BOQ प्लानिंग।',
      srv5Title: 'टर्नकी कंस्ट्रक्शन सॉल्यूशन',
      srv5Desc: 'नींव की खुदाई से लेकर प्लंबिंग, इलेक्ट्रिकल, पेंटिंग और फाइनल चाबी सौंपने तक संपूर्ण एकल समाधान।',
      srvCtaTitle: 'विशेष प्रोजेक्ट शुरू करना है?',
      srvCtaDesc: 'अपने प्लॉट का साइज या नक्शे की फोटो सीधे इंजी. अज़हर अत्तार को WhatsApp पर भेजें।',
      srvCtaWa: 'प्लॉट डिटेल भेजें',
      projEyebrow: 'हमारी कारीगरी',
      projTitle: 'मज़बूती और <span class="highlight-orange">खूबसूरती का संगम</span>',
      projSubtitle: 'हर कोना सुंदर, हर पिलर मज़बूत — किसी भी फोटो पर क्लिक कर बड़ा देखें या वैसा ही डिज़ाइन WhatsApp पर पूछें।',
      estEyebrow: 'स्मार्ट बजट प्लानर',
      estTitle: 'कुछ सेकंड में <span class="highlight-cyan">अपने सपनों का बजट</span> जानें',
      estSubtitle: 'प्लॉट साइज और फिनिश चुनें — सीधे इंजी. अज़हर अत्तार (76-9293-9293) को WhatsApp मैसेज भेजें।',
      estTypeLabel: '1. प्रोजेक्ट का प्रकार',
      estAreaLabel: '2. निर्माण क्षेत्र (वर्ग फुट)',
      estTierLabel: '3. फिनिशिंग पैकेज',
      estNameLabel: 'आपका नाम',
      estCityLabel: 'प्लॉट का स्थान / शहर',
      estBudgetLabel: 'अनुमानित बजट रेंज',
      estSendBtn: 'WhatsApp पर अनुमान भेजें',
      estCopyBtn: 'मैसेज कॉपी करें',
      estDisclaimer: '* यह केवल प्रारंभिक अनुमान है। फ्री साइट विज़िट और नक्शे की जांच के बाद सटीक कोटेशन दिया जाता है।',
      procEyebrow: 'सरल और आत्मीय प्रक्रिया',
      procTitle: 'पहली मुलाक़ात से <span class="highlight-orange">आपके घर की चौखट तक</span>',
      procSubtitle: 'निर्माण तनाव नहीं, खुशी का सफर हो — हर चरण की फोटो सीधे आपके WhatsApp पर।',
      p1Title: 'WhatsApp / कॉल परामर्श',
      p1Desc: '76-9293-9293 पर इंजी. अज़हर अत्तार से प्लॉट साइज और जरूरत साझा करें।',
      p2Title: 'साइट विज़िट और 3D नक्शा',
      p2Desc: 'इंजीनियर साइट जांच कर 2D/3D प्लान और साफ BOQ कोटेशन तैयार करते हैं।',
      p3Title: 'गुणवत्तापूर्ण निर्माण',
      p3Desc: 'दैनिक निगरानी में निर्माण और समय-समय पर WhatsApp पर कार्य अपडेट।',
      p4Title: 'समय पर चाबी सौंपना',
      p4Desc: 'पूरी जांच के बाद तय समय पर आपके सपनों के भवन की हैंडओवर।',
      bannerTitle: 'आपका प्लॉट। हमारा वादा। <span class="gradient-text">पीढ़ियों तक मज़बूत।</span>',
      bannerDesc: 'आइए आपकी खाली ज़मीन को गौरव की पहचान बनाएं — 76-9293-9293 पर कॉल करें या इंजी. अज़हर अत्तार को WhatsApp पर नमस्ते कहें।',
      bannerCallBtn: 'मुफ्त परामर्श लें',
      bannerWaBtn: 'WhatsApp चैट करें',
      contactEyebrow: 'आइए बात करें',
      contactTitle: 'पहली ईंट <span class="highlight-orange">साथ मिलकर रखें</span>',
      contactSubtitle: 'हर शानदार इमारत की शुरुआत एक प्यारी सी बातचीत से होती है — सीधे इंजी. अज़हर अत्तार को WhatsApp करें।',
      cEngLabel: 'प्रमुख इंजीनियर',
      cEngName: 'इंजी. अज़हर अत्तार (Er. Azhar Attar)',
      cLocLabel: 'स्थान',
      cPhoneLabel: 'सीधा कॉल करें',
      cWaLabel: 'WhatsApp',
      cHoursLabel: 'कार्य समय',
      shareWaBtn: 'WhatsApp पर शेयर करें',
      formTitle: 'WhatsApp द्वारा संदेश भेजें',
      formSub: 'आपकी जानकारी अपने-आप WhatsApp मैसेज में तैयार हो जाएगी।',
      fSubmit: 'WhatsApp पर संदेश भेजें',
      footerEng: 'इंजी. अज़हर अत्तार (प्रमुख इंजीनियर)',
      footerTagline: 'हर बीम पूरी लगन से, हर घर की चाबी मुस्कान के साथ। — Build Your Dream... With Us',
      waTooltip: 'कोटेशन चाहिए? चैट करें!',
      waWidgetStatus: 'इंजी. अज़हर अत्तार • तुरंत जवाब'
    }
  };

  const applyLang = (lang) => {
    const dict = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key]) el.innerHTML = dict[key];
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
  };

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });

  /* --------------------------------------------------------------------------
     Smart Construction Cost Estimator + Live WhatsApp Preview
     -------------------------------------------------------------------------- */
  const areaRange = document.getElementById('areaRange');
  const areaBadge = document.getElementById('areaBadge');
  const estName = document.getElementById('estName');
  const estCity = document.getElementById('estCity');
  const estimateRange = document.getElementById('estimateRange');
  const estimateRate = document.getElementById('estimateRate');
  const waPreviewText = document.getElementById('waPreviewText');
  const sendEstimateWa = document.getElementById('sendEstimateWa');
  const copyEstimateBtn = document.getElementById('copyEstimateBtn');

  let state = {
    type: 'Residential Building',
    minRate: 1550,
    maxRate: 2450,
    area: 1500,
    tier: 'Premium',
    mult: 1.05
  };

  const updateEstimator = () => {
    if (!areaRange) return;
    const pct = ((state.area - 500) / (10000 - 500)) * 100;
    areaRange.style.setProperty('--fill', `${pct}%`);
    areaBadge.textContent = `${state.area.toLocaleString('en-IN')} sq. ft.`;

    const lowRate = Math.round(state.minRate * state.mult);
    const highRate = Math.round(state.maxRate * state.mult);
    const lowTotal = lowRate * state.area;
    const highTotal = highRate * state.area;

    estimateRange.textContent = `${formatLakhs(lowTotal)} – ${formatLakhs(highTotal)}`;
    estimateRate.textContent = `~₹${lowRate.toLocaleString('en-IN')}–₹${highRate.toLocaleString('en-IN')}`;

    const nameLine = estName.value.trim() ? `Name: ${estName.value.trim()}\n` : '';
    const cityLine = estCity.value.trim() ? `Location: ${estCity.value.trim()}\n` : '';

    const message =
      `Hello Er. Azhar Attar (Capital Construction)! 🏗️\n` +
      `I would like a quote for my project:\n\n` +
      `${nameLine}` +
      `${cityLine}` +
      `• Project Type: ${state.type}\n` +
      `• Built-up Area: ${state.area.toLocaleString('en-IN')} sq. ft.\n` +
      `• Finish Package: ${state.tier}\n` +
      `• Website Est.: ${formatLakhs(lowTotal)} – ${formatLakhs(highTotal)}\n\n` +
      `Please share your best rate & free site visit availability.`;

    waPreviewText.textContent = message;
    sendEstimateWa.href = buildWaUrl(message);
  };

  document.querySelectorAll('#projectTypeOpts .calc-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#projectTypeOpts .calc-opt').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.type = btn.dataset.type;
      state.minRate = Number(btn.dataset.min);
      state.maxRate = Number(btn.dataset.max);
      updateEstimator();
    });
  });

  document.querySelectorAll('#tierOpts .calc-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#tierOpts .calc-opt').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.tier = btn.dataset.tier;
      state.mult = Number(btn.dataset.mult);
      updateEstimator();
    });
  });

  areaRange?.addEventListener('input', (e) => {
    state.area = Number(e.target.value);
    updateEstimator();
  });
  estName?.addEventListener('input', updateEstimator);
  estCity?.addEventListener('input', updateEstimator);

  copyEstimateBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(waPreviewText.textContent);
      showToast('Quote message copied!');
    } catch {
      showToast('Could not copy automatically.');
    }
  });

  updateEstimator();

  /* --------------------------------------------------------------------------
     Portfolio Filter & Lightbox
     -------------------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('#portfolioGrid .media-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.cat === filter;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxWaBtn = document.getElementById('lightboxWaBtn');
  const lightboxClose = document.getElementById('lightboxClose');

  const closeLightbox = () => {
    lightbox?.classList.remove('open');
    lightbox?.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('[data-lightbox]').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const title = thumb.dataset.title;
      lightboxImg.src = thumb.dataset.lightbox;
      lightboxImg.alt = title;
      lightboxTitle.textContent = title;
      lightboxDesc.textContent = thumb.dataset.desc;
      lightboxWaBtn.href = buildWaUrl(
        `Hello Er. Azhar Attar (Capital Construction)! I liked "${title}" on your website. Please share details and rates.`
      );
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      toggleWaWidget(false);
      toggleDrawer(false);
    }
  });

  /* --------------------------------------------------------------------------
     Awesome Interactive WhatsApp Business Chat Widget
     -------------------------------------------------------------------------- */
  const waWidget = document.getElementById('waWidget');
  const waFabBtn = document.getElementById('waFabBtn');
  const waWidgetClose = document.getElementById('waWidgetClose');
  const waTooltip = document.getElementById('waTooltip');
  const closeTipBtn = document.getElementById('closeTipBtn');
  const waUnread = document.getElementById('waUnread');
  const waMessages = document.getElementById('waMessages');
  const waComposer = document.getElementById('waComposer');
  const waInput = document.getElementById('waInput');

  let waOpen = false;
  const toggleWaWidget = (open) => {
    waOpen = open;
    waWidget?.classList.toggle('open', open);
    waWidget?.setAttribute('aria-hidden', String(!open));
    if (open) {
      if (waUnread) waUnread.style.display = 'none';
      if (waTooltip) waTooltip.style.display = 'none';
      setTimeout(() => waInput?.focus(), 220);
    }
  };

  waFabBtn?.addEventListener('click', () => toggleWaWidget(!waOpen));
  waTooltip?.addEventListener('click', (e) => {
    if (e.target !== closeTipBtn) toggleWaWidget(true);
  });
  closeTipBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (waTooltip) waTooltip.style.display = 'none';
  });
  waWidgetClose?.addEventListener('click', () => toggleWaWidget(false));
  document.querySelectorAll('[data-open-wa-widget]').forEach((btn) =>
    btn.addEventListener('click', () => toggleWaWidget(true))
  );

  const appendBubble = (text, kind = 'in', ctaLabel = '', ctaUrl = '') => {
    const bubble = document.createElement('div');
    bubble.className = `wa-bubble wa-bubble-${kind}`;
    const body = document.createElement('div');
    body.textContent = text;
    bubble.appendChild(body);

    if (ctaLabel && ctaUrl) {
      const link = document.createElement('a');
      link.className = 'wa-msg-cta';
      link.href = ctaUrl;
      link.target = '_blank';
      link.rel = 'noopener';
      link.innerHTML = `<i class="fab fa-whatsapp"></i> ${ctaLabel}`;
      bubble.appendChild(link);
    }

    const time = document.createElement('span');
    time.className = 'wa-bubble-time';
    time.innerHTML = kind === 'out' ? `${formatTime()} <span class="wa-ticks">✓✓</span>` : formatTime();
    bubble.appendChild(time);

    waMessages.appendChild(bubble);
    waMessages.scrollTop = waMessages.scrollHeight;
  };

  const botReplies = {
    estimate: {
      user: 'I want a Free Estimate',
      reply: 'Sure! Tap below to send your plot size & requirements directly to Er. Azhar Attar on WhatsApp for a free estimate:',
      waText: 'Hello Er. Azhar Attar (Capital Construction)! I would like a free construction cost estimate.'
    },
    visit: {
      user: 'Book a Free Site Visit',
      reply: 'Great choice! Share your plot location & preferred time on WhatsApp and Er. Azhar Attar will schedule a visit.',
      waText: 'Hello Er. Azhar Attar (Capital Construction)! Please book a free site visit for my plot.'
    },
    home: {
      user: 'House / Villa Construction',
      reply: 'We build strong, modern Residential & Turnkey Homes with 20+ years of experience — delivered on time!',
      waText: 'Hello Er. Azhar Attar (Capital Construction)! I want to construct a residential house / villa.'
    },
    warehouse: {
      user: 'Warehouse & Industrial Shed',
      reply: 'We deliver heavy-duty PEB steel warehouses, godowns, and industrial sheds. Tap below for rates!',
      waText: 'Hello Er. Azhar Attar (Capital Construction)! I need a quotation for a Warehouse / Industrial Shed.'
    },
    renovation: {
      user: 'Renovation & Extension',
      reply: 'From extra floors to modern interiors and facade upgrades, we handle complete renovations cleanly and on schedule.',
      waText: 'Hello Er. Azhar Attar (Capital Construction)! I want to discuss Renovation & Extension work.'
    }
  };

  document.querySelectorAll('#waReplies .wa-reply-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      const data = botReplies[pill.dataset.topic];
      if (!data) return;
      appendBubble(data.user, 'out');

      const typing = document.createElement('div');
      typing.className = 'wa-typing';
      typing.innerHTML = '<span></span><span></span><span></span>';
      waMessages.appendChild(typing);
      waMessages.scrollTop = waMessages.scrollHeight;

      setTimeout(() => {
        typing.remove();
        appendBubble(data.reply, 'in', 'Continue on WhatsApp', buildWaUrl(data.waText));
      }, 600);
    });
  });

  waComposer?.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = waInput.value.trim();
    if (!msg) return;
    appendBubble(msg, 'out');
    waInput.value = '';
    const url = buildWaUrl(`Hello Er. Azhar Attar (Capital Construction)! ${msg}`);
    setTimeout(() => {
      appendBubble(
        'Ready! Tap below to send this message directly on WhatsApp:',
        'in',
        `Send to ${DISPLAY_PHONE}`,
        url
      );
      window.open(url, '_blank', 'noopener');
    }, 300);
  });

  /* --------------------------------------------------------------------------
     Contact Form -> Structured WhatsApp Message
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cName').value.trim();
    const phone = document.getElementById('cPhone').value.trim();
    const service = document.getElementById('cService').value;
    const area = document.getElementById('cArea').value.trim();
    const message = document.getElementById('cMessage').value.trim();

    const text =
      `Hello Er. Azhar Attar (Capital Construction)! 🏗️\n` +
      `New website inquiry:\n\n` +
      `• Name: ${name}\n` +
      `• Phone: ${phone}\n` +
      `• Service: ${service}\n` +
      (area ? `• Area: ${area}\n` : '') +
      (message ? `• Details: ${message}\n` : '') +
      `\nPlease call or reply on WhatsApp.`;

    window.open(buildWaUrl(text), '_blank', 'noopener');
    showToast('Opening WhatsApp with your inquiry...');
  });

  /* --------------------------------------------------------------------------
     Copy Phone Button
     -------------------------------------------------------------------------- */
  document.getElementById('copyPhoneBtn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(DISPLAY_PHONE);
      showToast(`Copied ${DISPLAY_PHONE}`);
    } catch {
      showToast(`Call / WhatsApp: ${DISPLAY_PHONE}`);
    }
  });
})();
