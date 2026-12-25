/* ==========================================================================
   CAPITAL CONSTRUCTION — Interactive Logic & Awesome WhatsApp Experience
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
     Sticky Header Scroll Effect & Active Nav Highlight
     -------------------------------------------------------------------------- */
  const header = document.getElementById('siteHeader');
  const navLinks = [...document.querySelectorAll('.nav-links a')];
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 18);

    const scrollPos = window.scrollY + 160;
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

  /* --------------------------------------------------------------------------
     Mobile Navigation Drawer
     -------------------------------------------------------------------------- */
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  const toggleDrawer = (open) => {
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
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
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealItems.forEach((el) => io.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }

  /* --------------------------------------------------------------------------
     Bilingual Toggle (English / हिंदी)
     -------------------------------------------------------------------------- */
  const translations = {
    en: {
      topMotto: 'आपकी सफलता हमारा लक्ष्य..! — Together Towards a Better Future',
      topExp: '20+ Years Experience',
      topWaLive: 'WhatsApp Online',
      navHome: 'Home',
      navServices: 'Services',
      navWhy: 'Why Us',
      navEstimator: 'Cost Estimator',
      navProjects: 'Projects',
      navProcess: 'Process',
      navContact: 'Contact',
      btnWaShort: 'WhatsApp',
      btnChatWa: 'Chat on WhatsApp',
      heroBadge: 'आपकी कार्य कुशलता..!',
      heroTitle: 'CAPITAL <span class="accent">CONSTRUCTION</span>',
      heroTagline: 'Build Your Dream... With Us',
      heroLead: 'आपके सपनों का घर, मजबूत निर्माण, समय पर पूरा, बेहतरीन गुणवत्ता के साथ...',
      heroWaBtn: 'WhatsApp for Free Quote',
      heroEstBtn: 'Estimate Cost',
      statYears: 'Years Experience',
      statSolutions: 'Complete Solutions',
      statQuality: 'Quality & On-Time',
      waCardStatus: 'Er. Azhar Attar • Instant WhatsApp Desk',
      waHeroMsg1: 'Namaste! 🙏 Welcome to <strong>Capital Construction</strong>. Building a home, commercial building, or warehouse?',
      waHeroMsg2: "Hi! I'd like a cost estimate & free site inspection.",
      waHeroMsg3: 'Tap a topic below to open WhatsApp directly with our engineers:',
      waOpenChat: 'Open Live WhatsApp Chat',
      qf1Title: '20+ Years Experience',
      qf1Sub: '20 वर्षों का अनुभव',
      qf2Title: 'On-Time & High Quality',
      qf2Sub: 'उच्च गुणवत्ता एवं समयबद्ध कार्य',
      qf3Title: 'Expert Engineer Team',
      qf3Sub: 'अनुभवी इंजीनियरों की टीम',
      qf4Title: 'Instant WhatsApp Help',
      qf4Sub: '76-9293-9293 • Direct Desk',
      servicesEyebrow: 'हमारी सेवाएं • Our Services',
      servicesTitle: 'End-to-End Construction Solutions',
      servicesSubtitle: 'From architectural planning to final turnkey handover, we deliver durable, modern spaces tailored to your budget and timeline.',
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
      inquireWa: 'Inquire on WhatsApp',
      srvCtaTitle: 'Planning a Custom Project?',
      srvCtaDesc: 'Share your plot size or drawing photo directly on WhatsApp and get an honest consultation from our experienced engineers.',
      srvCtaWa: 'Send Plot Details on WhatsApp',
      whyEyebrow: 'हमारी विशेषताएं • Why Choose Us',
      whyTitle: 'Built for Strength, Delivered on Time',
      whyLead: 'Every structure we build carries the Capital Construction promise — transparent pricing, skilled supervision, and finishes designed to last generations.',
      whyInsetTitle: 'Er. Azhar Attar',
      whyInsetSub: 'Lead Civil Engineer • Quality-checked',
      whyExpLabel: 'वर्षों का अनुभव',
      why1Title: '20+ Years of Experience',
      why1Desc: '20 वर्षों का अनुभव — Proven expertise across residential, commercial, and industrial builds.',
      why2Title: 'High Quality & Timely Work',
      why2Desc: 'उच्च गुणवत्ता एवं समयबद्ध कार्य — Strict milestone schedules with branded materials.',
      why3Title: 'Led by Er. Azhar Attar',
      why3Desc: 'अनुभवी इंजीनियरों की टीम — Led by Er. Azhar Attar for structural precision & supervision.',
      why4Title: 'Best Service, Competitive Rates',
      why4Desc: 'प्रतिस्पर्धी दरों में उत्तम सेवा — Clear BOQ quotes with zero hidden surprises.',
      whyWaBtn: 'Talk to Er. Azhar Attar',
      whyPortfolioBtn: 'View Project Showcase',
      estEyebrow: 'Smart WhatsApp Quote Builder',
      estTitle: 'Instant Estimate & Send on WhatsApp',
      estSubtitle: 'Choose your project details below to preview a formatted WhatsApp quote request — send it directly to 76-9293-9293 in one tap.',
      estTypeLabel: '1. Project Type',
      estAreaLabel: '2. Built-Up Area (sq. ft.)',
      estTierLabel: '3. Finish Package',
      estNameLabel: 'Your Name',
      estCityLabel: 'Plot Location / City',
      estBudgetLabel: 'Indicative Budget Range',
      estSendBtn: 'Send Estimate on WhatsApp',
      estCopyBtn: 'Copy Message Text',
      estDisclaimer: '* Indicative rough estimate only. Exact BOQ & final quotation are shared after a free site inspection and drawing review.',
      projEyebrow: 'Project Showcase',
      projTitle: 'Crafted Structures Across Every Category',
      projSubtitle: 'Explore representative architectural styles we build — click any image to inspect closely or ask about a similar design on WhatsApp.',
      procEyebrow: 'Simple & Transparent',
      procTitle: 'How We Build With You',
      procSubtitle: 'A clear 4-step workflow with regular WhatsApp progress photos and updates from foundation to keys.',
      p1Title: 'WhatsApp / Call Consultation',
      p1Desc: 'Message us on 76-9293-9293 with your plot size, location, and goals for a free initial discussion.',
      p2Title: 'Site Visit & 3D Planning',
      p2Desc: 'Our engineers inspect the site, prepare 2D/3D designs, and share a clear itemized BOQ quotation.',
      p3Title: 'Quality Construction',
      p3Desc: 'Execution by skilled teams under daily supervision, with milestone photos sent directly on WhatsApp.',
      p4Title: 'On-Time Key Handover',
      p4Desc: 'Final quality checklist walkthrough and timely handover so you step into your dream space with pride.',
      bannerTitle: 'Ready to Build Your Dream Project?',
      bannerDesc: 'Call us directly or start a WhatsApp chat right now for free architectural advice, competitive rates, and fast site inspection.',
      bannerWaBtn: 'Chat on WhatsApp Now',
      bannerCallBtn: 'Call Now',
      contactEyebrow: 'Get In Touch',
      contactTitle: 'Let’s Discuss Your Construction Plan',
      contactSubtitle: 'Fill in this quick form to send a clean structured inquiry directly to Capital Construction on WhatsApp.',
      cEngLabel: 'Lead Engineer',
      cEngName: 'Er. Azhar Attar',
      cPhoneLabel: 'Call Directly',
      cWaLabel: 'WhatsApp Business Desk',
      cHoursLabel: 'Working Hours',
      shareWaBtn: 'Share Card on WhatsApp',
      footerEng: '👷 Er. Azhar Attar (Engineer)',
      waWidgetStatus: 'Er. Azhar Attar • Replies in minutes',
      formTitle: 'Send Inquiry via WhatsApp',
      formSub: 'Opens WhatsApp with your details neatly filled — no waiting for email replies.',
      fName: 'Full Name *',
      fPhone: 'Phone / WhatsApp Number *',
      fService: 'Service Needed',
      fArea: 'Approx. Plot / Built-up Area',
      fMsg: 'Project Details / Message',
      fSubmit: 'Send Message on WhatsApp',
      waTooltip: 'Need a quote? Chat with us!'
    },
    hi: {
      topMotto: 'आपकी सफलता हमारा लक्ष्य..! — बेहतर भविष्य की ओर साथ मिलकर',
      topExp: '20 वर्षों का अनुभव',
      topWaLive: 'WhatsApp ऑनलाइन',
      navHome: 'होम',
      navServices: 'सेवाएं',
      navWhy: 'विशेषताएं',
      navEstimator: 'लागत अनुमान',
      navProjects: 'प्रोजेक्ट्स',
      navProcess: 'कार्य प्रक्रिया',
      navContact: 'संपर्क',
      btnWaShort: 'WhatsApp',
      btnChatWa: 'WhatsApp पर चैट करें',
      heroBadge: 'आपकी कार्य कुशलता..!',
      heroTitle: 'कैपिटल <span class="accent">कंस्ट्रक्शन</span>',
      heroTagline: 'अपने सपने साकार करें... हमारे साथ',
      heroLead: 'आपके सपनों का घर, मजबूत निर्माण, समय पर पूरा, बेहतरीन गुणवत्ता के साथ...',
      heroWaBtn: 'मुफ्त कोटेशन — WhatsApp करें',
      heroEstBtn: 'लागत जानें',
      statYears: 'वर्षों का अनुभव',
      statSolutions: 'संपूर्ण निर्माण सेवा',
      statQuality: 'उच्च गुणवत्ता',
      waCardStatus: 'इंजी. अज़हर अत्तार • तुरंत WhatsApp सहायता',
      waHeroMsg1: 'नमस्ते! 🙏 <strong>Capital Construction</strong> में आपका स्वागत है। घर, कमर्शियल भवन या वेयरहाउस बनवाना चाहते हैं?',
      waHeroMsg2: 'नमस्ते! मुझे निर्माण लागत अनुमान और फ्री साइट विज़िट चाहिए।',
      waHeroMsg3: 'हमारे इंजीनियरों से सीधे WhatsApp पर जुड़ने के लिए चुनें:',
      waOpenChat: 'लाइव WhatsApp चैट खोलें',
      qf1Title: '20 वर्षों का अनुभव',
      qf1Sub: 'विश्वसनीय निर्माण कार्य',
      qf2Title: 'उच्च गुणवत्ता एवं समयबद्ध',
      qf2Sub: 'समय पर डिलीवरी की गारंटी',
      qf3Title: 'अनुभवी इंजीनियरों की टीम',
      qf3Sub: 'हर स्तर पर गुणवत्ता जांच',
      qf4Title: 'तुरंत WhatsApp सपोर्ट',
      qf4Sub: '76-9293-9293 • सीधा संपर्क',
      servicesEyebrow: 'हमारी सेवाएं',
      servicesTitle: 'आपकी हर निर्माण आवश्यकता का संपूर्ण समाधान',
      servicesSubtitle: 'नक्शे और प्लानिंग से लेकर मजबूत निर्माण और चाबी सौंपने तक — हर काम बेहतरीन गुणवत्ता के साथ।',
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
      inquireWa: 'WhatsApp पर जानकारी लें',
      srvCtaTitle: 'अपना विशेष प्रोजेक्ट शुरू करना है?',
      srvCtaDesc: 'अपने प्लॉट का साइज या नक्शे की फोटो सीधे WhatsApp पर भेजें और अनुभवी इंजीनियरों से मुफ्त सलाह पाएं।',
      srvCtaWa: 'प्लॉट डिटेल WhatsApp करें',
      whyEyebrow: 'हमारी विशेषताएं',
      whyTitle: 'मजबूत निर्माण, बेहतरीन गुणवत्ता और समय पर पूरा',
      whyLead: 'हर प्रोजेक्ट में पारदर्शी दरें, ब्रांडेड सामग्री और अनुभवी टीम की निगरानी — ताकि आपका सपना पीढ़ियों तक मजबूत रहे।',
      whyInsetTitle: 'इंजी. अज़हर अत्तार',
      whyInsetSub: 'प्रमुख सिविल इंजीनियर • हर चरण जांच',
      whyExpLabel: 'वर्षों का अनुभव',
      why1Title: '20 वर्षों का अनुभव',
      why1Desc: 'आवासीय, कमर्शियल और इंडस्ट्रियल निर्माण का गहरा अनुभव।',
      why2Title: 'उच्च गुणवत्ता एवं समयबद्ध कार्य',
      why2Desc: 'तय समय-सीमा और उच्च श्रेणी के निर्माण मैटेरियल के साथ कार्य।',
      why3Title: 'इंजी. अज़हर अत्तार के नेतृत्व में',
      why3Desc: 'अनुभवी इंजीनियरों की टीम — दक्ष निगरानी में मजबूत और सटीक निर्माण।',
      why4Title: 'प्रतिस्पर्धी दरों में उत्तम सेवा',
      why4Desc: 'साफ और पारदर्शी कोटेशन — बिना किसी छुपे शुल्क के।',
      whyWaBtn: 'इंजी. अज़हर अत्तार से बात करें',
      whyPortfolioBtn: 'प्रोजेक्ट्स देखें',
      estEyebrow: 'स्मार्ट WhatsApp कोट बिल्डर',
      estTitle: 'अनुमानित लागत जानें और WhatsApp पर भेजें',
      estSubtitle: 'अपने प्रोजेक्ट की जानकारी चुनें और एक क्लिक में तैयार कोटेशन मैसेज 76-9293-9293 पर भेजें।',
      estTypeLabel: '1. प्रोजेक्ट का प्रकार',
      estAreaLabel: '2. निर्माण क्षेत्र (वर्ग फुट)',
      estTierLabel: '3. फिनिशिंग पैकेज',
      estNameLabel: 'आपका नाम',
      estCityLabel: 'प्लॉट का स्थान / शहर',
      estBudgetLabel: 'अनुमानित बजट रेंज',
      estSendBtn: 'WhatsApp पर अनुमान भेजें',
      estCopyBtn: 'मैसेज कॉपी करें',
      estDisclaimer: '* यह केवल प्रारंभिक अनुमान है। फ्री साइट विज़िट और नक्शे की जांच के बाद सटीक कोटेशन दिया जाता है।',
      projEyebrow: 'प्रोजेक्ट झलकियां',
      projTitle: 'आवासीय, कमर्शियल और इंडस्ट्रियल कार्य',
      projSubtitle: 'किसी भी फोटो पर क्लिक करके बड़ा देखें या वैसा ही डिज़ाइन बनाने के लिए WhatsApp पर पूछें।',
      procEyebrow: 'सरल और पारदर्शी प्रक्रिया',
      procTitle: 'हमारे साथ काम करने के 4 सरल चरण',
      procSubtitle: 'नींव से लेकर चाबी सौंपने तक हर प्रगति की फोटो सीधे आपके WhatsApp पर।',
      p1Title: 'WhatsApp / कॉल परामर्श',
      p1Desc: '76-9293-9293 पर प्लॉट साइज और जरूरत साझा करके मुफ्त शुरुआती सलाह लें।',
      p2Title: 'साइट विज़िट और 3D नक्शा',
      p2Desc: 'इंजीनियर साइट जांच कर 2D/3D प्लान और साफ BOQ कोटेशन तैयार करते हैं।',
      p3Title: 'गुणवत्तापूर्ण निर्माण',
      p3Desc: 'दैनिक निगरानी में निर्माण और समय-समय पर WhatsApp पर कार्य अपडेट।',
      p4Title: 'समय पर चाबी सौंपना',
      p4Desc: 'पूरी जांच के बाद तय समय पर आपके सपनों के भवन की हैंडओवर।',
      bannerTitle: 'क्या आप अपना सपना साकार करने के लिए तैयार हैं?',
      bannerDesc: 'मुफ्त सलाह, उचित दरें और फ्री साइट विज़िट के लिए अभी कॉल या WhatsApp करें।',
      bannerWaBtn: 'अभी WhatsApp चैट करें',
      bannerCallBtn: 'अभी कॉल करें',
      contactEyebrow: 'संपर्क करें',
      contactTitle: 'अपने निर्माण प्रोजेक्ट पर चर्चा करें',
      contactSubtitle: 'नीचे दी गई जानकारी भरें और सीधे WhatsApp पर कैपिटल कंस्ट्रक्शन को संदेश भेजें।',
      cEngLabel: 'प्रमुख इंजीनियर',
      cEngName: 'इंजी. अज़हर अत्तार (Er. Azhar Attar)',
      cPhoneLabel: 'सीधा कॉल करें',
      cWaLabel: 'WhatsApp बिजनेस डेस्क',
      cHoursLabel: 'कार्य समय',
      shareWaBtn: 'कार्ड WhatsApp पर शेयर करें',
      footerEng: '👷 इंजी. अज़हर अत्तार (इंजीनियर)',
      waWidgetStatus: 'इंजी. अज़हर अत्तार • तुरंत जवाब',
      formTitle: 'WhatsApp द्वारा संदेश भेजें',
      formSub: 'आपकी जानकारी अपने-आप WhatsApp मैसेज में तैयार हो जाएगी।',
      fName: 'पूरा नाम *',
      fPhone: 'मोबाइल / WhatsApp नंबर *',
      fService: 'आवश्यक सेवा',
      fArea: 'अनुमानित प्लॉट / एरिया',
      fMsg: 'प्रोजेक्ट विवरण / संदेश',
      fSubmit: 'WhatsApp पर संदेश भेजें',
      waTooltip: 'कोटेशन चाहिए? चैट करें!'
    }
  };

  let currentLang = 'en';
  const applyLang = (lang) => {
    currentLang = lang;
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
      `Hello Capital Construction! 🏗️\n` +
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
  const projectCards = document.querySelectorAll('.project-card');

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
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('[data-lightbox]').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const title = thumb.dataset.title;
      lightboxImg.src = thumb.dataset.lightbox;
      lightboxImg.alt = title;
      lightboxTitle.textContent = title;
      lightboxDesc.textContent = thumb.dataset.desc;
      lightboxWaBtn.href = buildWaUrl(
        `Hello Capital Construction! I liked "${title}" on your website. Please share details and similar project rates.`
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
    waWidget.classList.toggle('open', open);
    waWidget.setAttribute('aria-hidden', String(!open));
    if (open) {
      waUnread.style.display = 'none';
      waTooltip.style.display = 'none';
      setTimeout(() => waInput?.focus(), 220);
    }
  };

  waFabBtn?.addEventListener('click', () => toggleWaWidget(!waOpen));
  waTooltip?.addEventListener('click', (e) => {
    if (e.target !== closeTipBtn) toggleWaWidget(true);
  });
  closeTipBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    waTooltip.style.display = 'none';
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
      link.innerHTML = `<svg width="15" height="15"><use href="#icon-wa"/></svg> ${ctaLabel}`;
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
      reply:
        'Sure! Our competitive rates are tailored to your plot size, design, and finish package. Tap below to send your requirement directly to our engineers on WhatsApp:',
      waText: 'Hello Capital Construction! I would like a free construction cost estimate.'
    },
    visit: {
      user: 'Book a Free Site Visit',
      reply:
        'Great choice! Share your plot location & preferred time on WhatsApp and our civil engineer team will schedule a visit.',
      waText: 'Hello Capital Construction! Please book a free site visit for my plot.'
    },
    home: {
      user: 'House / Villa Construction',
      reply:
        'We specialize in strong, modern Residential & Turnkey Homes with 20+ years of experience — built on time with top quality!',
      waText: 'Hello Capital Construction! I want to construct a residential house / villa.'
    },
    warehouse: {
      user: 'Warehouse & Industrial Shed',
      reply:
        'We deliver durable PEB steel warehouses, godowns, and industrial sheds with rapid erection. Tap below to get a custom quote!',
      waText: 'Hello Capital Construction! I need a quotation for a Warehouse / Industrial Shed.'
    },
    renovation: {
      user: 'Renovation & Extension',
      reply:
        'From extra floors to modern interiors and facade upgrades, our team handles complete renovations cleanly and on schedule.',
      waText: 'Hello Capital Construction! I want to discuss Renovation & Extension work.'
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
      }, 650);
    });
  });

  waComposer?.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = waInput.value.trim();
    if (!msg) return;
    appendBubble(msg, 'out');
    waInput.value = '';
    const url = buildWaUrl(`Hello Capital Construction! ${msg}`);
    setTimeout(() => {
      appendBubble(
        'Opening WhatsApp with your message ready! Or tap the green button below:',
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
      `Hello Capital Construction! 🏗️\n` +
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
