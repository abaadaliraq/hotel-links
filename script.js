(() => {
  "use strict";

  const translations = {
    en: {
      language: "Language", skip: "Skip to concierge", intro: "Your gateway to an exceptional stay.",
      service: "At Your Service", whatsapp: "WhatsApp Concierge", website: "Visit Our Website",
      conferenceContact: "Contact & Conference Bookings",
      maps: "Find Us on Google Maps",
      tours: "Explore Virtual Tours", experiences: "Virtual Experiences", experiencesTitle: "A Closer Look",
      experiencesIntro: "Discover Al Yarmouk International Hotel through immersive 360° experiences, wherever you are.",
      tourLabel: "360° Virtual Experience", openTour: "Explore in 360°",
      previousTour: "Previous tour", nextTour: "Next tour", gallery: "Hotel Gallery",
      pauseGallery: "Pause gallery", playGallery: "Play gallery",
      shareLink: "Share link", copyLink: "Copy link", share: "Share",
      linkCopied: "Link copied.", copyManually: "Select and copy the link below.",
      social: "Follow Our World", instagram: "Instagram", facebook: "Facebook", whatsappBrand: "WhatsApp",
      email: "Email",
      tiktok: "TikTok", youtube: "YouTube",
      concierge: "Digital Concierge",
      description: "The digital concierge for Al Yarmouk International Hotel in Baghdad, Iraq. WhatsApp concierge and immersive 360° hotel tours."
    },
    ar: {
      language: "اللغة", skip: "انتقل إلى خدمات الضيوف", intro: "بوابتك إلى إقامة استثنائية.",
      service: "في خدمتكم", whatsapp: "تواصل معنا عبر واتساب", website: "زيارة موقعنا الإلكتروني",
      conferenceContact: "التواصل وحجز المؤتمرات",
      maps: "موقع الفندق على الخريطة",
      tours: "استكشف الجولات الافتراضية", experiences: "الجولات الافتراضية", experiencesTitle: "نظرة عن قرب",
      experiencesIntro: "اكتشف فندق اليرموك الدولي من خلال جولات افتراضية غامرة بتقنية 360°، أينما كنت.",
      tourLabel: "جولة افتراضية بتقنية 360°", openTour: "استكشف بتقنية 360°",
      previousTour: "الجولة السابقة", nextTour: "الجولة التالية", gallery: "صور الفندق",
      pauseGallery: "إيقاف حركة الصور مؤقتًا", playGallery: "استئناف حركة الصور",
      shareLink: "مشاركة الرابط", copyLink: "نسخ الرابط", share: "مشاركة",
      linkCopied: "تم نسخ الرابط.", copyManually: "حدّد الرابط أدناه وانسخه.",
      social: "تابع عالمنا", instagram: "إنستغرام", facebook: "فيسبوك", whatsappBrand: "واتساب",
      email: "البريد",
      tiktok: "تيك توك", youtube: "يوتيوب",
      description: "خدمات الضيوف الرقمية لفندق اليرموك الدولي في بغداد، العراق. تواصل عبر واتساب وجولات افتراضية بتقنية 360°."
    },
    ckb: {
      language: "زمان", skip: "بڕۆ بۆ خزمەتگوزارییەکانی میوانان", intro: "دەروازەیەک بۆ مانەوەیەکی ناوازە.",
      service: "لە خزمەتتداین", whatsapp: "پەیوەندیمان پێوە بکە لە واتسئاپ", website: "سەردانی ماڵپەڕەکەمان بکە",
      conferenceContact: "پەیوەندی و حجزکردنی کۆنفرانس",
      maps: "شوێنی هۆتێل لەسەر نەخشە",
      tours: "گەشتە مەجازییەکان ببینە", experiences: "گەشتە مەجازییەکان", experiencesTitle: "لە نزیکەوە ببینە",
      experiencesIntro: "لە هەر شوێنێک بیت، بە گەشتە مەجازییەکانی ٣٦٠ پلە هۆتێلی نێودەوڵەتیی یەرمووک بناسە.",
      tourLabel: "گەشتی مەجازیی ٣٦٠ پلە", openTour: "بە ٣٦٠ پلە بیبینە",
      previousTour: "گەشتی پێشوو", nextTour: "گەشتی دواتر", gallery: "وێنەکانی هۆتێل",
      pauseGallery: "وێنەکان ڕابگرە", playGallery: "جووڵەی وێنەکان دەست پێ بکەرەوە",
      shareLink: "بەستەرەکە هاوبەش بکە", copyLink: "بەستەرەکە کۆپی بکە", share: "هاوبەشکردن",
      linkCopied: "بەستەرەکە کۆپی کرا.", copyManually: "بەستەری خوارەوە دیاری بکە و کۆپی بکە.",
      social: "جیهانەکەمان بەدواداچوون بکە", instagram: "ئینستاگرام", facebook: "فەیسبووک", whatsappBrand: "واتسئاپ",
      email: "ئیمەیڵ",
      tiktok: "تیکتۆک", youtube: "یوتیوب",
      description: "خزمەتگوزاریی دیجیتاڵی میوانانی هۆتێلی نێودەوڵەتیی یەرمووک لە بەغدا، عێراق. پەیوەندی لە واتسئاپ و گەشتە مەجازییەکانی ٣٦٠ پلە."
    }
  };

  const config = window.HOTEL_CONFIG;
  const brand = config.hotel.en;
  document.title = brand.fullName + " | " + translations.en.concierge;
  document.querySelectorAll("[data-brand]").forEach(el => {
    el.textContent = brand[el.dataset.brand];
  });
  const storageKey = "alyarmouk-concierge-language";
  const toursSection = document.getElementById("virtual-tours");
  const cardTemplate = document.getElementById("tour-card");
  const cards = toursSection.querySelector(".cards");
  const tourControls = toursSection.querySelector(".tour-controls");
  const tourCount = document.getElementById("tour-count");
  const tourAnnouncement = document.getElementById("tour-announcement");
  let activeTour = 0;

  function webUrl(value) {
    try {
      const url = new URL(value);
      return ["https:", "http:"].includes(url.protocol) ? url.href : "";
    } catch {
      return "";
    }
  }

  const currentPage = new URL(window.location.href);
  currentPage.hash = "";
  currentPage.search = "";
  const isLocal = ["localhost", "127.0.0.1", "[::1]"].includes(currentPage.hostname);
  const shareUrl = webUrl(config.shareUrl) || (!isLocal && webUrl(currentPage.href)) || webUrl(config.websiteUrl);
  const shareMenu = document.querySelector(".share-menu");
  const shareTrigger = shareMenu.querySelector("summary");
  const shareStatus = shareMenu.querySelector(".share-status");
  const shareAddress = shareMenu.querySelector(".share-address");
  let shareMessage = "";
  shareMenu.hidden = !shareUrl;
  shareAddress.value = shareUrl;

  function setShareMessage(message) {
    shareMessage = message;
    const copy = translations[document.documentElement.lang];
    shareStatus.textContent = copy[message] || "";
  }

  async function copyShareLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      shareAddress.hidden = true;
      setShareMessage("linkCopied");
    } catch {
      shareAddress.hidden = false;
      shareAddress.focus();
      shareAddress.select();
      setShareMessage("copyManually");
    }
  }

  shareMenu.querySelector('[data-share="copy"]').addEventListener("click", copyShareLink);
  shareMenu.querySelector('[data-share="native"]').addEventListener("click", async () => {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: brand.fullName, url: shareUrl });
        shareMenu.open = false;
        shareTrigger.focus();
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }
    await copyShareLink();
  });
  shareMenu.addEventListener("toggle", () => {
    if (shareMenu.open) return;
    shareAddress.hidden = true;
    setShareMessage("");
  });
  shareMenu.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !shareMenu.open) return;
    shareMenu.open = false;
    shareTrigger.focus();
  });
  document.addEventListener("click", event => {
    if (shareMenu.open && !shareMenu.contains(event.target)) shareMenu.open = false;
  });

  function setImage(image, path) {
    image.addEventListener("error", () => { image.hidden = true; }, { once: true });
    if (!path) image.hidden = true;
    else if (image.getAttribute("src") !== path) image.src = path;
  }

  const tourCards = [];
  for (const tour of config.tours) {
    const href = webUrl(tour.url);
    if (!href || !tour.title?.en) continue;

    const card = cardTemplate.content.firstElementChild.cloneNode(true);
    const link = card.querySelector(".tour");
    link.href = href;
    setImage(card.querySelector(".card-photo"), tour.image);
    card.setAttribute("aria-hidden", "true");
    cards.append(card);
    tourCards.push({
      tour, card, link, title: card.querySelector("h3"), description: card.querySelector(".card-description")
    });
  }
  toursSection.hidden = tourCards.length === 0;
  tourControls.hidden = tourCards.length < 2;

  function selectTour(index) {
    if (!tourCards.length) return;
    const total = tourCards.length;
    activeTour = (index + total) % total;
    tourCards.forEach(({ card }, position) => {
      card.setAttribute("aria-hidden", String(position !== activeTour));
    });
    const number = String(activeTour + 1).padStart(2, "0");
    tourCount.textContent = number + " / " + String(total).padStart(2, "0");
    tourAnnouncement.textContent = tourCards[activeTour].title.textContent;
  }

  tourControls.querySelectorAll("[data-tour-step]").forEach(button => {
    button.addEventListener("click", () => selectTour(activeTour + Number(button.dataset.tourStep)));
  });
  tourControls.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const forward = document.documentElement.dir === "rtl" ? "ArrowLeft" : "ArrowRight";
    selectTour(activeTour + (event.key === forward ? 1 : -1));
  });

  const gallery = document.querySelector(".gallery");
  const galleryViewport = gallery.querySelector(".gallery-viewport");
  const gallerySet = gallery.querySelector(".gallery-set");
  const galleryRepeat = gallery.querySelector(".gallery-repeat");
  const galleryToggle = gallery.querySelector(".gallery-toggle");
  const galleryImages = [];
  for (const photo of config.gallery) {
    const item = document.createElement("li");
    const image = document.createElement("img");
    image.loading = "lazy";
    image.decoding = "async";
    image.alt = "";
    image.src = photo.image;
    item.append(image);
    gallerySet.append(item);
    galleryRepeat.append(item.cloneNode(true));
    galleryImages.push({ image, alt: photo.alt });
  }
  gallery.hidden = galleryImages.length === 0;
  if (galleryImages.length) {
    gallery.style.setProperty("--gallery-duration", galleryImages.length * 6 + "s");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      galleryViewport.tabIndex = motion.matches ? 0 : -1;
    };
    syncMotion();
    motion.addEventListener?.("change", syncMotion);
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(([entry]) => {
        gallery.toggleAttribute("data-in-view", entry.isIntersecting);
      });
      observer.observe(galleryViewport);
    } else {
      gallery.setAttribute("data-in-view", "");
    }
    galleryToggle.addEventListener("click", () => {
      const paused = gallery.toggleAttribute("data-paused");
      galleryToggle.dataset.label = paused ? "playGallery" : "pauseGallery";
      galleryToggle.setAttribute("aria-label", translations[document.documentElement.lang][galleryToggle.dataset.label]);
    });
  }

  const whatsappNumber = config.whatsappNumber.replace(/[\s().-]/g, "");
  const whatsappFromNumber = /^\+[1-9]\d{6,14}$/.test(whatsappNumber)
    ? "https://wa.me/" + whatsappNumber.slice(1)
    : "";
  const destinations = {
    whatsapp: webUrl(config.whatsappUrl) || whatsappFromNumber,
    email: /^[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}$/.test(config.email) ? "mailto:" + config.email : "",
    website: webUrl(config.websiteUrl),
    maps: webUrl(config.googleMapsUrl),
    tours: tourCards.length ? "#virtual-tours" : "",
    instagram: webUrl(config.socialUrls.instagram),
    facebook: webUrl(config.socialUrls.facebook),
    tiktok: webUrl(config.socialUrls.tiktok),
    youtube: webUrl(config.socialUrls.youtube)
  };

  for (const link of document.querySelectorAll("[data-action]")) {
    const href = destinations[link.dataset.action];
    if (!href) continue;
    link.href = href;
    link.closest("li").hidden = false;
  }
  const conference = document.querySelector(".conference-contact");
  const conferencePhones = conference.querySelector(".conference-phones");
  const phoneTemplate = document.getElementById("conference-phone");
  for (const number of config.conferencePhones) {
    if (!/^\+?\d{7,15}$/.test(number)) continue;
    const item = phoneTemplate.content.firstElementChild.cloneNode(true);
    const link = item.querySelector("a");
    link.href = "tel:" + number;
    link.querySelector("span").textContent = number;
    conferencePhones.append(item);
  }
  conference.hidden = !conferencePhones.childElementCount;
  document.querySelectorAll(".service, .socials").forEach(section => {
    section.hidden = !section.querySelector("a[href]");
  });
  const credit = webUrl(config.creditUrl);
  if (credit) document.querySelector("[data-credit]").href = credit;

  function renderLanguage(language) {
    const copy = translations[language];
    const hotel = config.hotel[language];
    document.documentElement.lang = language;
    document.documentElement.dir = language === "en" ? "ltr" : "rtl";
    document.querySelector('meta[name="description"]').content = copy.description;
    document.querySelectorAll("[data-hotel]").forEach(el => {
      el.textContent = hotel[el.dataset.hotel];
    });
    document.querySelectorAll("[data-t]").forEach(el => {
      el.textContent = copy[el.dataset.t];
    });
    document.querySelectorAll("[data-label]").forEach(el => {
      el.setAttribute("aria-label", copy[el.dataset.label]);
    });
    shareStatus.textContent = copy[shareMessage] || "";
    document.querySelectorAll("[data-lang]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === language));
    });

    for (const { tour, link, title, description } of tourCards) {
      title.textContent = tour.title[language] || tour.title.en;
      description.textContent = tour.description?.[language] || tour.description?.en || "";
      description.hidden = !description.textContent;
      link.setAttribute("aria-label", copy.openTour + " — " + title.textContent);
    }
    selectTour(activeTour);
    galleryImages.forEach(({ image, alt }) => { image.alt = alt[language] || alt.en; });
  }

  document.querySelectorAll("[data-image]").forEach(image => {
    setImage(image, config.assets[image.dataset.image]);
  });
  const year = document.getElementById("year");
  year.textContent = new Date().getFullYear();
  year.dateTime = year.textContent;

  let storedLanguage;
  try { storedLanguage = localStorage.getItem(storageKey); } catch { /* Storage can be blocked in in-app browsers. */ }
  renderLanguage(Object.hasOwn(translations, storedLanguage) ? storedLanguage : "en");
  document.querySelectorAll("[data-lang]").forEach(button => {
    button.addEventListener("click", () => {
      const language = button.dataset.lang;
      renderLanguage(language);
      try { localStorage.setItem(storageKey, language); } catch { /* The current selection still applies. */ }
    });
  });
})();
