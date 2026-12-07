// Leave unconfirmed destinations empty. Use full https:// URLs and international phone numbers.
window.HOTEL_CONFIG = {
  hotel: {
    en: { name: "AL YARMOUK", descriptor: "INTERNATIONAL HOTEL", fullName: "Al Yarmouk International Hotel", location: "BAGHDAD · IRAQ", footerLocation: "Baghdad, Iraq" },
    ar: { name: "اليرموك", descriptor: "الفندق الدولي", fullName: "فندق اليرموك الدولي", location: "بغداد · العراق", footerLocation: "بغداد، العراق" },
    ckb: { name: "یەرمووک", descriptor: "هۆتێلی نێودەوڵەتی", fullName: "هۆتێلی نێودەوڵەتیی یەرمووک", location: "بەغدا · عێراق", footerLocation: "بەغدا، عێراق" }
  },
  assets: {
    logo: "./assets/images/hotel-logo.png",
    heroImage: "./assets/images/hero.jpg"
  },
  reservationPhones: [],
  additionalContactNumbers: [],
  conferencePhones: ["07781093128", "0784446444"],
  whatsappNumber: "+9647834000009",
  whatsappUrl: "https://wa.me/9647834000009",
  websiteUrl: "https://www.alyarmoukhotel.com/",
  shareUrl: "", // Optional public concierge URL. Local previews fall back to websiteUrl.
  bookingUrl: "",
  googleMapsUrl: "https://maps.app.goo.gl/yjBcXWi7sBNWDFCf7",
  email: "info@alyarmoukhotel.com",
  // Each photo can be replaced independently with another local path.
  tours: [
    {
      url: "https://my.matterport.com/show/?m=RchQ7bJAARW",
      image: "./assets/images/hotel-tour.jpg",
      title: { en: "Lobby & Reception", ar: "البهو والاستقبال", ckb: "هۆڵی سەرەکی و پێشوازی" },
      description: {
        en: "Step into the hotel through its grand lobby and reception.",
        ar: "ابدأ جولتك في الفندق من البهو الفسيح ومنطقة الاستقبال.",
        ckb: "گەشتەکەت بە هۆتێلدا لە هۆڵی فراوان و بەشی پێشوازییەوە دەست پێ بکە."
      }
    },
    {
      url: "https://my.matterport.com/show/?m=NLeWcVvaBfg",
      image: "./assets/images/junior-suite.jpg",
      title: { en: "Junior Suite", ar: "جناح جونيور", ckb: "سوویتی جوونیەر" },
      description: {
        en: "Explore the suite’s bedroom and inviting seating area.",
        ar: "تجوّل في غرفة نوم الجناح وركن الجلوس المريح.",
        ckb: "ژووری نووستن و شوێنی دانیشتنی سوویتەکە ببینە."
      }
    },
    {
      url: "https://my.matterport.com/show/?m=9HgEBD1xswc",
      image: "./assets/images/junior-suite-02.jpg",
      title: { en: "Junior Suite 02", ar: "جناح جونيور ٠٢", ckb: "سوویتی جوونیەر ٠٢" },
      description: {
        en: "See the second Junior Suite layout and its warm wood finishes.",
        ar: "تعرّف على التصميم الثاني لجناح جونيور ولمساته الخشبية الدافئة.",
        ckb: "دیزاینی دووەمی سوویتی جوونیەر و وردەکارییە دارینەکانی ببینە."
      }
    },
    {
      url: "https://my.matterport.com/show/?m=X8RycQCwGcB",
      image: "./assets/images/room-tour-X8RycQCwGcB.jpg",
      title: { en: "Exquisite Room", ar: "الغرفة الفاخرة", ckb: "ژووری نایاب" },
      description: {
        en: "Take a 360° look around the Exquisite Room.",
        ar: "تجوّل داخل الغرفة الفاخرة بتقنية 360°.",
        ckb: "بە ٣٦٠ پلە ناو ژوورە نایابەکە ببینە."
      }
    }
  ],
  gallery: [
    { image: "./assets/images/hotel-outside.jpg", alt: { en: "Exterior of Al Yarmouk International Hotel", ar: "واجهة فندق اليرموك الدولي", ckb: "دیمەنی دەرەوەی هۆتێلی نێودەوڵەتیی یەرمووک" } },
    { image: "./assets/images/hotel-tour.jpg", alt: { en: "Hotel lobby and reception", ar: "بهو الفندق والاستقبال", ckb: "هۆڵی سەرەکی و پێشوازیی هۆتێل" } },
    { image: "./assets/images/hotel-lounge.jpg", alt: { en: "Hotel lounge with sunlit seating", ar: "جلسات صالة الفندق في ضوء النهار", ckb: "شوێنی دانیشتنی هۆتێل لە ڕووناکیی ڕۆژدا" } },
    { image: "./assets/images/junior-suite.jpg", alt: { en: "Junior Suite at Al Yarmouk", ar: "جناح جونيور في فندق اليرموك", ckb: "سوویتی جوونیەر لە هۆتێلی یەرمووک" } },
    { image: "./assets/images/la-pizza.jpg", alt: { en: "Dining room at La Pizza restaurant", ar: "صالة الطعام في مطعم لا بيتزا", ckb: "هۆڵی خواردن لە چێشتخانەی لا پیتزا" } },
    { image: "./assets/images/outdoor-pool.jpg", alt: { en: "Poolside ladder at the outdoor swimming pool", ar: "سلّم المسبح الخارجي", ckb: "پلەکانی مەڵەوانگەی دەرەوە" } },
    { image: "./assets/images/indoor-pool.jpg", alt: { en: "Indoor swimming pool at the hotel", ar: "المسبح الداخلي في الفندق", ckb: "مەڵەوانگەی ناوەوەی هۆتێل" } },
    { image: "./assets/images/weddings.jpg", alt: { en: "Wedding hall with round banquet tables", ar: "قاعة الزفاف بطاولات ضيافة مستديرة", ckb: "هۆڵی زەماوەند بە مێزی بازنەیی" } }
  ],
  socialUrls: {
    instagram: "https://www.instagram.com/alyarmouk.hotel/",
    facebook: "https://web.facebook.com/alyarmouk.intl.hotel",
    tiktok: "https://www.tiktok.com/@alyarmouk.hotel?_r=1&_t=ZS-9C2Cri1ptSu",
    youtube: ""
  },
  creditUrl: "https://abaad-aliraq.com/"
};
