/* ============================================================
   AUREX MOTORS — Interactions, Data, i18n
   ============================================================ */
(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Vehicle data ---------- */
  const vehicles = [
    {
      id: 1,
      make: "Porsche",
      model: "911 Carrera",
      year: 2023,
      category: "sports",
      mileage: 8200,
      fuel: "Petrol",
      transmission: "Automatic",
      price: 128500,
      badge: "featured",
      image: "https://images.pexels.com/photos/30968112/pexels-photo-30968112.jpeg?auto=compress&cs=tinysrgb&w=900",
      alt: "Porsche 911 on Tokyo streets at night with colorful lights.",
      desc:
        "An icon of performance engineering. The 911 Carrera pairs a rear-mounted flat-six with razor-sharp handling, delivering a driving experience that has defined the sports car for generations.",
    },
    {
      id: 2,
      make: "Mercedes-Benz",
      model: "S-Class",
      year: 2022,
      category: "luxury",
      mileage: 15400,
      fuel: "Petrol",
      transmission: "Automatic",
      price: 112900,
      badge: "certified",
      image: "https://images.pexels.com/photos/18369291/pexels-photo-18369291.jpeg?auto=compress&cs=tinysrgb&w=900",
      alt: "Elegant black Mercedes-Benz S-Class in a modern studio setting.",
      desc:
        "The benchmark of the luxury sedan. Hand-stitched Nappa leather, a silent cabin, and technology that anticipates the road ahead make every journey effortless.",
    },
    {
      id: 3,
      make: "BMW",
      model: "M4 Competition",
      year: 2023,
      category: "sports",
      mileage: 6100,
      fuel: "Petrol",
      transmission: "Automatic",
      price: 96800,
      badge: "featured",
      image: "https://images.pexels.com/photos/19959632/pexels-photo-19959632.jpeg?auto=compress&cs=tinysrgb&w=900",
      alt: "Green BMW M4 parked on a rainy city street.",
      desc:
        "Track-bred aggression meets everyday usability. The M4 Competition's twin-turbo inline-six produces 503 horsepower, channeled through a precision-tuned all-wheel-drive system.",
    },
    {
      id: 4,
      make: "Range Rover",
      model: "Sport",
      year: 2022,
      category: "suv",
      mileage: 19800,
      fuel: "Diesel",
      transmission: "Automatic",
      price: 89400,
      badge: "certified",
      image: "https://images.pexels.com/photos/4639907/pexels-photo-4639907.jpeg?auto=compress&cs=tinysrgb&w=900",
      alt: "Bright red Range Rover SUV parked on a sunny autumn day.",
      desc:
        "Refined capability, on road and off. The Range Rover Sport combines commanding presence with a composed ride and a cabin trimmed in the finest materials.",
    },
    {
      id: 5,
      make: "Audi",
      model: "RS7 Sportback",
      year: 2023,
      category: "sports",
      mileage: 7300,
      fuel: "Petrol",
      transmission: "Automatic",
      price: 134200,
      badge: "featured",
      image: "https://images.pexels.com/photos/8376593/pexels-photo-8376593.jpeg?auto=compress&cs=tinysrgb&w=900",
      alt: "Two luxury Audi RS models parked on a scenic mountain road at sunset.",
      desc:
        "A grand tourer with a supercar heart. The RS7's 4.0-liter V8 and sleek sportback silhouette deliver effortless speed wrapped in understated elegance.",
    },
    {
      id: 6,
      make: "Porsche",
      model: "Cayenne",
      year: 2022,
      category: "suv",
      mileage: 12600,
      fuel: "Petrol",
      transmission: "Automatic",
      price: 92700,
      badge: "certified",
      image: "https://images.pexels.com/photos/28949436/pexels-photo-28949436.jpeg?auto=compress&cs=tinysrgb&w=900",
      alt: "White luxury SUV on an airport runway.",
      desc:
        "The sports car among SUVs. The Cayenne offers Porsche driving dynamics with the space and versatility of a premium utility vehicle.",
    },
  ];

  /* ---------- Testimonials ---------- */
  const testimonials = [
    { name: "Adrian Mercer", role: "Marketing Director", quote: "From the first viewing to the handover, the experience was effortless. The team understood exactly what I wanted and matched me with the perfect car." },
    { name: "Sofia Nakamura", role: "Architect", quote: "I expected a hard sell. Instead, I got thoughtful guidance and honest information. The Range Rover I found through AUREX has been everything I hoped for." },
    { name: "Bilal Rahman", role: "Founder, Studio Nine", quote: "Genuinely premium service. No pressure, no noise — just a curated selection and people who clearly care about getting it right." },
  ];

  /* ---------- Translations ---------- */
  const I18N = {
    en: {
      skipLink: "Skip to content",
      brandSub: "MOTORS",
      "nav.home": "Home", "nav.inventory": "Inventory", "nav.about": "About", "nav.services": "Services", "nav.contact": "Contact",
      "nav.cta": "Explore Collection",
      "lang.en": "English", "lang.ur": "Urdu", "lang.es": "Spanish",
      "hero.eyebrow": "The AUREX Collection", "hero.title": "Find Your Kind of Extraordinary.",
      "hero.copy": "Discover exceptional vehicles, carefully selected for those who expect more from every drive.",
      "hero.primaryCta": "Explore Inventory", "hero.secondaryCta": "Discover Our Story",
      "hero.scroll": "Scroll", "hero.editorialLabel": "Curated Automotive Excellence",
      "scroll.aria": "Scroll down",
      "search.title": "Find your vehicle", "search.make": "Make", "search.type": "Type",
      "search.minPrice": "Min price", "search.maxPrice": "Max price",
      "search.anyMake": "Any make", "search.anyType": "Any type",
      "search.noMin": "No minimum", "search.noMax": "No maximum",
      "search.find": "Find My Car", "search.reset": "Reset",
      "search.makeAria": "Filter by make", "search.typeAria": "Filter by type",
      "search.minPriceAria": "Minimum price", "search.maxPriceAria": "Maximum price",
      "inventory.eyebrow": "Featured Collection", "inventory.title": "Exceptional Cars. Exceptional Standards.",
      "inventory.copy": "Explore a carefully curated selection of vehicles chosen for their design, performance, comfort, and condition.",
      "inventory.filter.all": "All", "inventory.filter.sports": "Sports", "inventory.filter.luxury": "Luxury", "inventory.filter.suv": "SUVs",
      "inventory.emptyTitle": "No vehicles match your search",
      "inventory.emptyCopy": "Try adjusting your filters or resetting the search to see the full collection.",
      "inventory.viewAll": "View All Vehicles",
      "inventory.viewLess": "Show Fewer",
      "card.viewDetails": "View Details",
      "card.year": "Year", "card.mileage": "Mileage", "card.fuel": "Fuel", "card.transmission": "Transmission",
      "badge.featured": "Featured", "badge.certified": "Certified",
      "fav.add": "Add to favorites", "fav.remove": "Remove from favorites",
      "story.eyebrow": "Our Story", "story.title": "More Than a Car. A Better Way to Drive.",
      "story.copy": "At AUREX Motors, we believe choosing a car should feel as rewarding as driving it. Our curated collection brings together exceptional design, thoughtful selection, and a more personal approach to finding your next vehicle.",
      "story.p1.title": "Carefully Selected", "story.p1.copy": "Every vehicle is chosen with intention, not chance.",
      "story.p2.title": "Quality Focused", "story.p2.copy": "Condition and craftsmanship matter as much as the badge.",
      "story.p3.title": "Customer First", "story.p3.copy": "A personal, unhurried experience from first visit to first drive.",
      "why.eyebrow": "Why AUREX", "why.title": "A Smarter Way to Find Your Next Car",
      "why.b1.title": "Carefully Curated Inventory", "why.b1.copy": "We hand-pick each vehicle for design, performance, and condition — so you only browse worth-your-time options.",
      "why.b2.title": "Transparent Vehicle Information", "why.b2.copy": "Clear specifications, honest condition notes, and straightforward pricing on every listing.",
      "why.b3.title": "Personalized Assistance", "why.b3.copy": "Real guidance from people who listen — matching vehicles to your taste, needs, and budget.",
      "why.b4.title": "A Premium Buying Experience", "why.b4.copy": "From first viewing to final paperwork, an unhurried, refined process built around you.",
      "promo.eyebrow": "Premium Experience", "promo.title": "Your Next Chapter Starts Here.",
      "promo.copy": "Find the vehicle that fits your ambition, your lifestyle, and the way you want to move through the world.",
      "promo.cta1": "Explore the Collection", "promo.cta2": "Contact Our Team",
      "testi.eyebrow": "Client Voices", "testi.title": "What Our Clients Say",
      "testi.note": "Illustrative demo content — not real verified reviews.",
      "testi.prevAria": "Previous testimonial", "testi.nextAria": "Next testimonial",
      "contact.eyebrow": "Get in Touch", "contact.title": "Let's Find Your Next Car.",
      "contact.copy": "Tell us what you're looking for and our team will help you find the right vehicle from our collection.",
      "contact.email": "Email", "contact.phone": "Phone", "contact.showroom": "Showroom",
      "contact.showroomValue": "1200 Grand Boulevard, Metro City",
      "contact.form.name": "Full name", "contact.form.email": "Email address",
      "contact.form.phone": "Phone number", "contact.form.optional": "(optional)",
      "contact.form.vehicle": "Vehicle of interest", "contact.form.message": "Message",
      "contact.form.submit": "Submit Inquiry",
      "contact.form.nameAria": "Enter your full name", "contact.form.emailAria": "Enter your email address",
      "contact.form.phoneAria": "Enter your phone number (optional)", "contact.form.vehicleAria": "Enter the vehicle you are interested in",
      "contact.form.messageAria": "Enter your message",
      "contact.form.nameErr": "Please enter your full name.", "contact.form.emailErr": "Please enter a valid email address.",
      "contact.form.messageErr": "Please enter a message.",
      "contact.form.confirm": "Thank you — this is a frontend demonstration, so no message was actually sent. Your inquiry was not stored.",
      "footer.statement": "Driven by Distinction. A curated collection of premium and performance vehicles for those who expect more.",
      "footer.navTitle": "Navigation", "footer.invTitle": "Inventory", "footer.invAll": "View all vehicles",
      "footer.contactTitle": "Contact", "footer.rights": "All rights reserved.", "footer.demo": "Fictional demo brand.",
      "footer.socialIg": "Instagram (demo link)", "footer.socialX": "X / Twitter (demo link)", "footer.socialYt": "YouTube (demo link)", "footer.socialLi": "LinkedIn (demo link)",
      "backTop.aria": "Back to top",
      "modal.specs": "Specifications", "modal.inquire": "Inquire About This Vehicle", "modal.favorite": "Add to Favorites", "modal.favoriteActive": "Remove from Favorites",
      "modal.closeAria": "Close dialog",
      "spec.year": "Year", "spec.mileage": "Mileage", "spec.fuel": "Fuel Type", "spec.transmission": "Transmission", "spec.category": "Category", "spec.price": "Price",
      "cat.sports": "Sports", "cat.luxury": "Luxury", "cat.suv": "SUV",
      "mileageUnit": " mi",
      "currency": "$",
    },
    ur: {
      skipLink: "مواد پر جائیں",
      brandSub: "موٹرز",
      "nav.home": "صفحہ اول", "nav.inventory": "انوینٹری", "nav.about": "تعارف", "nav.services": "خدمات", "nav.contact": "رابطہ",
      "nav.cta": "کلیکشن دیکھیں",
      "lang.en": "انگریزی", "lang.ur": "اردو", "lang.es": "ہسپانوی",
      "hero.eyebrow": "اوریکس کلیکشن", "hero.title": "اپنی نوعیت کی منفردت کی تلاش کریں۔",
      "hero.copy": "غیر معمولی گاڑیاں دریافت کریں، جنہیں ان لوگوں کے لیے منتخب کیا گیا ہے جو ہر سفر میں بہترین کے متوقع ہیں۔",
      "hero.primaryCta": "انوینٹری دیکھیں", "hero.secondaryCta": "ہماری کہانی جانیں",
      "hero.scroll": "سکرول کریں", "hero.editorialLabel": "منتخب کردہ کار کمال",
      "scroll.aria": "نیچے سکرول کریں",
      "search.title": "اپنی گاڑی تلاش کریں", "search.make": "برانڈ", "search.type": "قسم",
      "search.minPrice": "کم ترین قیمت", "search.maxPrice": "زیادہ ترین قیمت",
      "search.anyMake": "کوئی بھی برانڈ", "search.anyType": "کوئی بھی قسم",
      "search.noMin": "کوئی کم ترین حد نہیں", "search.noMax": "کوئی زیادہ ترین حد نہیں",
      "search.find": "میری گاڑی تلاش کریں", "search.reset": "ری سیٹ",
      "search.makeAria": "برانڈ سے فلٹر کریں", "search.typeAria": "قسم سے فلٹر کریں",
      "search.minPriceAria": "کم ترین قیمت", "search.maxPriceAria": "زیادہ ترین قیمت",
      "inventory.eyebrow": "نمایاں کلیکشن", "inventory.title": "بہترین گاڑیاں۔ بہترین معیار۔",
      "inventory.copy": "اپنے ڈیزائن، کارکردگی، آرام اور حالت کے لیے منتخب کردہ گاڑیوں کا اینفंٹ انتقاء دیکھیں۔",
      "inventory.filter.all": "تمام", "inventory.filter.sports": "اسپورٹس", "inventory.filter.luxury": "پرتعیش", "inventory.filter.suv": "ایس یو وی",
      "inventory.emptyTitle": "آپ کی تلاش سے کوئی گاڑی مطابقت نہیں رکھتی",
      "inventory.emptyCopy": "اپنے فلٹرز تبدیل کریں یا تلاش ری سیٹ کر کے مکمل کلیکشن دیکھیں۔",
      "inventory.viewAll": "تمام گاڑیاں دیکھیں",
      "inventory.viewLess": "کم دکھائیں",
      "card.viewDetails": "تفصیلات دیکھیں",
      "card.year": "سال", "card.mileage": "فاصلہ", "card.fuel": "ایندھن", "card.transmission": "ٹرانسمیشن",
      "badge.featured": "نمایاں", "badge.certified": "تصدیق شدہ",
      "fav.add": "پسندیدہ میں شامل کریں", "fav.remove": "پسندیدہ سے ہٹائیں",
      "story.eyebrow": "ہماری کہانی", "story.title": "ایک گاڑی سے زیادہ۔ بہتر ڈرائیونگ کا طریقہ۔",
      "story.copy": "اوریکس موٹرز میں، ہمارا ماننا ہے کہ گاڑی کا انتخاب اتنی ہی اطمینان بخش ہونا چاہیے جتنی ڈرائیونگ۔ ہماری منتخب کلیکشن بہترین ڈیزائن، سوچی سمجھی انتخاب اور اپنی اگلی گاڑی تلاش کرنے کے مزید ذاتی طریقے کو یکجا کرتی ہے۔",
      "story.p1.title": "احتیاط سے منتخب", "story.p1.copy": "ہر گاڑی کو ارادے سے چنا جاتا ہے، اتفاق سے نہیں۔",
      "story.p2.title": "معیار پر توجہ", "story.p2.copy": "حالت اور ہنر اسی لوہے کی طرح اہم ہے جتنا لوگو۔",
      "story.p3.title": "گاہک سب سے پہلے", "story.p3.copy": "پہلے دورے سے پہلی ڈرائیونگ تک ایک ذاتی، بے جلد تجربہ۔",
      "why.eyebrow": "اوریکس کیوں", "why.title": "اپنی اگلی گاڑی تلاش کرنے کا بہتر طریقہ",
      "why.b1.title": "احتیاط سے منتخب انوینٹری", "why.b1.copy": "ہم ہر گاڑی کو ڈیزائن، کارکردگی اور حالت کے لیے منتخب کرتے ہیں — تاکہ آپ صرف قابلِ توجہ варианты دیکھیں۔",
      "why.b2.title": "شفاف گاڑی کی معلومات", "why.b2.copy": "ہر فہرست میں واضح تفصیلات، ایماندارانہ حالت کے نوٹس اور سیدھی قیمت۔",
      "why.b3.title": "ذاتی معاونت", "why.b3.copy": "سننے والے لوگوں سے حقیقی رہنمائی — آپ کے ذوق، ضروریات اور بجٹ کے مطابق گاڑیاں۔",
      "why.b4.title": "پرتعیش خریداری تجربہ", "why.b4.copy": "پہلے مشاہدے سے حتمی کاغذات تک، آپ کے گرد ایک بے جلد، بہتر عمل۔",
      "promo.eyebrow": "پرتعیش تجربہ", "promo.title": "آپ کا اگلا باب یہاں شروع ہوتا ہے۔",
      "promo.copy": "وہ گاڑی تلاش کریں جو آپ کے عزائم، طرزِ زندگی اور دنیا میں آگے بڑھنے کے طریقے کے مطابق ہو۔",
      "promo.cta1": "کلیکشن دیکھیں", "promo.cta2": "ہماری ٹیم سے رابطہ کریں",
      "testi.eyebrow": "گاہکوں کی آوازیں", "testi.title": "ہمارے گاہک کیا کہتے ہیں",
      "testi.note": "نمائشی ڈیمو مواد — حقیقی تصدیق شدہ جائزے نہیں۔",
      "testi.prevAria": "پچھلا جائزہ", "testi.nextAria": "اگلا جائزہ",
      "contact.eyebrow": "رابطہ کریں", "contact.title": "آئیے آپ کی اگلی گاڑی تلاش کریں۔",
      "contact.copy": "ہمیں بتائیں آپ کیا تلاش کر رہے ہیں اور ہماری ٹیم ہماری کلیکشن سے مناسب گاڑی تلاش کرنے میں مدد کرے گی۔",
      "contact.email": "ای میل", "contact.phone": "فون", "contact.showroom": "شو روم",
      "contact.showroomValue": "1200 گرینڈ بلیوارڈ، میٹرو سٹی",
      "contact.form.name": "پورا نام", "contact.form.email": "ای میل ایڈریس",
      "contact.form.phone": "فون نمبر", "contact.form.optional": "(اختیاری)",
      "contact.form.vehicle": "دلچسپی کی گاڑی", "contact.form.message": "پیغام",
      "contact.form.submit": "استفسار بھیجیں",
      "contact.form.nameAria": "اپنا پورا نام درج کریں", "contact.form.emailAria": "اپنا ای میل ایڈریس درج کریں",
      "contact.form.phoneAria": "اپنا فون نمبر درج کریں (اختیاری)", "contact.form.vehicleAria": "جس گاڑی میں دلچسپی ہے درج کریں",
      "contact.form.messageAria": "اپنا پیغام درج کریں",
      "contact.form.nameErr": "براہ کرم اپنا پورا نام درج کریں۔", "contact.form.emailErr": "براہ کرم درست ای میل ایڈریس درج کریں۔",
      "contact.form.messageErr": "براہ کرم پیغام درج کریں۔",
      "contact.form.confirm": "شکریہ — یہ ایک فرنٹ اینڈ ڈیمونسٹریشن ہے، اس لیے کوئی پیغام実際 میں نہیں بھیجا گیا۔ آپ کا استفسار محفوظ نہیں کیا گیا۔",
      "footer.statement": "امتیاز سے چلنا۔ ان لوگوں کے لیے پریمیم اور پرفارمنس گاڑیوں کی منتخب کلیکشن جو بہتر کے متوقع ہیں۔",
      "footer.navTitle": "نیویگیشن", "footer.invTitle": "انوینٹری", "footer.invAll": "تمام گاڑیاں دیکھیں",
      "footer.contactTitle": "رابطہ", "footer.rights": "جملہ حقوق محفوظ ہیں۔", "footer.demo": "فرضی ڈیمو برانڈ۔",
      "footer.socialIg": "انسٹاگرام (ڈیمو لنک)", "footer.socialX": "ایکس / ٹویٹر (ڈیمو لنک)", "footer.socialYt": "یوٹیوب (ڈیمو لنک)", "footer.socialLi": "لنکڈ ان (ڈیمو لنک)",
      "backTop.aria": "اوپر جائیں",
      "modal.specs": "تفصیلات", "modal.inquire": "اس گاڑی کے بارے میں استفسار", "modal.favorite": "پسندیدہ میں شامل کریں", "modal.favoriteActive": "پسندیدہ سے ہٹائیں",
      "modal.closeAria": "ڈائیلاگ بند کریں",
      "spec.year": "سال", "spec.mileage": "فاصلہ", "spec.fuel": "ایندھن کی قسم", "spec.transmission": "ٹرانسمیشن", "spec.category": "قسم", "spec.price": "قیمت",
      "cat.sports": "اسپورٹس", "cat.luxury": "پرتعیش", "cat.suv": "ایس یو وی",
      "mileageUnit": " میل",
      "currency": "₨",
    },
    es: {
      skipLink: "Saltar al contenido",
      brandSub: "MOTORS",
      "nav.home": "Inicio", "nav.inventory": "Inventario", "nav.about": "Nosotros", "nav.services": "Servicios", "nav.contact": "Contacto",
      "nav.cta": "Ver Colección",
      "lang.en": "Inglés", "lang.ur": "Urdu", "lang.es": "Español",
      "hero.eyebrow": "La Colección AUREX", "hero.title": "Encuentra Tu Tipo de Extraordinario.",
      "hero.copy": "Descubre vehículos excepcionales, cuidadosamente seleccionados para quienes esperan más de cada conducción.",
      "hero.primaryCta": "Ver Inventario", "hero.secondaryCta": "Nuestra Historia",
      "hero.scroll": "Desplázate", "hero.editorialLabel": "Excelencia Automotriz Curada",
      "scroll.aria": "Desplázate hacia abajo",
      "search.title": "Encuentra tu vehículo", "search.make": "Marca", "search.type": "Tipo",
      "search.minPrice": "Precio mín.", "search.maxPrice": "Precio máx.",
      "search.anyMake": "Cualquier marca", "search.anyType": "Cualquier tipo",
      "search.noMin": "Sin mínimo", "search.noMax": "Sin máximo",
      "search.find": "Buscar Mi Auto", "search.reset": "Reiniciar",
      "search.makeAria": "Filtrar por marca", "search.typeAria": "Filtrar por tipo",
      "search.minPriceAria": "Precio mínimo", "search.maxPriceAria": "Precio máximo",
      "inventory.eyebrow": "Colección Destacada", "inventory.title": "Coches Excepcionales. Estándares Excepcionales.",
      "inventory.copy": "Explora una selección cuidadosamente curada de vehículos elegidos por su diseño, rendimiento, confort y estado.",
      "inventory.filter.all": "Todos", "inventory.filter.sports": "Deportivos", "inventory.filter.luxury": "Lujo", "inventory.filter.suv": "SUVs",
      "inventory.emptyTitle": "Ningún vehículo coincide con tu búsqueda",
      "inventory.emptyCopy": "Ajusta los filtros o reinicia la búsqueda para ver la colección completa.",
      "inventory.viewAll": "Ver Todos los Vehículos",
      "inventory.viewLess": "Mostrar Menos",
      "card.viewDetails": "Ver Detalles",
      "card.year": "Año", "card.mileage": "Kilometraje", "card.fuel": "Combustible", "card.transmission": "Transmisión",
      "badge.featured": "Destacado", "badge.certified": "Certificado",
      "fav.add": "Añadir a favoritos", "fav.remove": "Quitar de favoritos",
      "story.eyebrow": "Nuestra Historia", "story.title": "Más Que un Coche. Una Mejor Forma de Conducir.",
      "story.copy": "En AUREX Motors, creemos que elegir un coche debería ser tan gratificante como conducirlo. Nuestra colección curada reúne diseño excepcional, selección reflexiva y un enfoque más personal para encontrar tu próximo vehículo.",
      "story.p1.title": "Cuidadosamente Seleccionado", "story.p1.copy": "Cada vehículo se elige con intención, no por casualidad.",
      "story.p2.title": "Enfoque en Calidad", "story.p2.copy": "El estado y la artesanía importan tanto como la marca.",
      "story.p3.title": "El Cliente Primero", "story.p3.copy": "Una experiencia personal y sin prisas, desde la primera visita hasta el primer viaje.",
      "why.eyebrow": "Por qué AUREX", "why.title": "Una Forma Más Inteligente de Encontrar Tu Próximo Coche",
      "why.b1.title": "Inventario Cuidadosamente Curado", "why.b1.copy": "Seleccionamos cada vehículo por diseño, rendimiento y estado — para que solo veas opciones que valen la pena.",
      "why.b2.title": "Información Transparente del Vehículo", "why.b2.copy": "Especificaciones claras, notas honestas de estado y precios directos en cada anuncio.",
      "why.b3.title": "Asistencia Personalizada", "why.b3.copy": "Guía real de personas que escuchan — conectando vehículos con tu gusto, necesidades y presupuesto.",
      "why.b4.title": "Una Experiencia de Compra Premium", "why.b4.copy": "Desde la primera visita hasta el papeleo final, un proceso refinado y sin prisas centrado en ti.",
      "promo.eyebrow": "Experiencia Premium", "promo.title": "Tu Próximo Capítulo Comienza Aquí.",
      "promo.copy": "Encuentra el vehículo que se ajusta a tu ambición, tu estilo de vida y a cómo quieres moverte por el mundo.",
      "promo.cta1": "Ver la Colección", "promo.cta2": "Contactar al Equipo",
      "testi.eyebrow": "Voces de Clientes", "testi.title": "Lo Que Dicen Nuestros Clientes",
      "testi.note": "Contenido demostrativo ilustrativo — no son reseñas reales verificadas.",
      "testi.prevAria": "Testimonio anterior", "testi.nextAria": "Testimonio siguiente",
      "contact.eyebrow": "Contáctanos", "contact.title": "Encontremos Tu Próximo Coche.",
      "contact.copy": "Cuéntanos qué buscas y nuestro equipo te ayudará a encontrar el vehículo adecuado de nuestra colección.",
      "contact.email": "Correo", "contact.phone": "Teléfono", "contact.showroom": "Showroom",
      "contact.showroomValue": "1200 Grand Boulevard, Metro City",
      "contact.form.name": "Nombre completo", "contact.form.email": "Correo electrónico",
      "contact.form.phone": "Número de teléfono", "contact.form.optional": "(opcional)",
      "contact.form.vehicle": "Vehículo de interés", "contact.form.message": "Mensaje",
      "contact.form.submit": "Enviar Consulta",
      "contact.form.nameAria": "Ingresa tu nombre completo", "contact.form.emailAria": "Ingresa tu correo electrónico",
      "contact.form.phoneAria": "Ingresa tu número de teléfono (opcional)", "contact.form.vehicleAria": "Ingresa el vehículo que te interesa",
      "contact.form.messageAria": "Ingresa tu mensaje",
      "contact.form.nameErr": "Por favor ingresa tu nombre completo.", "contact.form.emailErr": "Por favor ingresa un correo electrónico válido.",
      "contact.form.messageErr": "Por favor ingresa un mensaje.",
      "contact.form.confirm": "Gracias — esta es una demostración de frontend, por lo que no se envió ningún mensaje. Tu consulta no fue almacenada.",
      "footer.statement": "Impulsados por la Distinción. Una colección curada de vehículos premium y de rendimiento para quienes esperan más.",
      "footer.navTitle": "Navegación", "footer.invTitle": "Inventario", "footer.invAll": "Ver todos los vehículos",
      "footer.contactTitle": "Contacto", "footer.rights": "Todos los derechos reservados.", "footer.demo": "Marca ficticia de demostración.",
      "footer.socialIg": "Instagram (enlace demo)", "footer.socialX": "X / Twitter (enlace demo)", "footer.socialYt": "YouTube (enlace demo)", "footer.socialLi": "LinkedIn (enlace demo)",
      "backTop.aria": "Volver arriba",
      "modal.specs": "Especificaciones", "modal.inquire": "Consultar Sobre Este Vehículo", "modal.favorite": "Añadir a Favoritos", "modal.favoriteActive": "Quitar de Favoritos",
      "modal.closeAria": "Cerrar diálogo",
      "spec.year": "Año", "spec.mileage": "Kilometraje", "spec.fuel": "Combustible", "spec.transmission": "Transmisión", "spec.category": "Categoría", "spec.price": "Precio",
      "cat.sports": "Deportivos", "cat.luxury": "Lujo", "cat.suv": "SUV",
      "mileageUnit": " km",
      "currency": "$",
    },
  };

  /* ---------- State ---------- */
  let currentLang = "en";
  let activeFilter = "all";
  let searchState = { make: "", type: "", minPrice: 0, maxPrice: 999999 };
  let favorites = new Set();
  let viewAll = false;
  const INITIAL_COUNT = 3;
  let lastFocusedBeforeModal = null;
  let carouselIndex = 0;

  /* ---------- Helpers ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  const formatPrice = (n) => t("currency") + n.toLocaleString("en-US");
  const formatMileage = (n) => n.toLocaleString("en-US") + t("mileageUnit");

  /* ---------- Apply translations ---------- */
  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ur" ? "rtl" : "ltr";

    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      el.textContent = val;
    });
    $$("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", t(key));
    });

    // Lang button display
    const langCurrent = $("#langCurrent");
    if (langCurrent) langCurrent.textContent = currentLang.toUpperCase();

    // Lang menu active states
    $$(".lang-select__item").forEach((item) => {
      const isActive = item.dataset.lang === currentLang;
      item.setAttribute("aria-selected", String(isActive));
      item.classList.toggle("is-active", isActive);
    });
    $$(".mobile-menu__lang-btn, .footer__lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === currentLang);
    });

    // Re-render dynamic content
    populateSearchOptions();
    renderInventory();
    renderTestimonials();
    populateVehicleDatalist();
    updateContactConfirm();
  }

  function updateContactConfirm() {
    const el = $("#contactConfirm .contact__confirm-text");
    if (el) el.textContent = t("contact.form.confirm");
  }

  /* ---------- Search options ---------- */
  function populateSearchOptions() {
    const makes = Array.from(new Set(vehicles.map((v) => v.make))).sort();
    const types = [
      { value: "sports", label: t("cat.sports") },
      { value: "luxury", label: t("cat.luxury") },
      { value: "suv", label: t("cat.suv") },
    ];

    const makeSel = $("#searchMake");
    const typeSel = $("#searchType");
    const minSel = $("#searchMinPrice");
    const maxSel = $("#searchMaxPrice");

    // Preserve selected values
    const prevMake = makeSel.value, prevType = typeSel.value, prevMin = minSel.value, prevMax = maxSel.value;

    makeSel.innerHTML = `<option value="">${t("search.anyMake")}</option>` +
      makes.map((m) => `<option value="${m}">${m}</option>`).join("");
    typeSel.innerHTML = `<option value="">${t("search.anyType")}</option>` +
      types.map((tp) => `<option value="${tp.value}">${tp.label}</option>`).join("");

    // Price tiers
    const tiers = [20000, 50000, 80000, 100000, 150000];
    minSel.innerHTML = `<option value="0">${t("search.noMin")}</option>` +
      tiers.map((p) => `<option value="${p}">${formatPrice(p)}</option>`).join("");
    maxSel.innerHTML = `<option value="999999">${t("search.noMax")}</option>` +
      tiers.map((p) => `<option value="${p}">${formatPrice(p)}</option>`).join("");

    makeSel.value = prevMake; typeSel.value = prevType; minSel.value = prevMin; maxSel.value = prevMax;
  }

  function populateVehicleDatalist() {
    const dl = $("#vehicleList");
    if (!dl) return;
    dl.innerHTML = vehicles.map((v) => `<option value="${v.make} ${v.model}"></option>`).join("");
  }

  /* ---------- Inventory rendering ---------- */
  function getFilteredVehicles() {
    return vehicles.filter((v) => {
      if (searchState.make && v.make !== searchState.make) return false;
      if (searchState.type && v.category !== searchState.type) return false;
      if (v.price < searchState.minPrice) return false;
      if (v.price > searchState.maxPrice) return false;
      if (activeFilter !== "all" && v.category !== activeFilter) return false;
      return true;
    });
  }

  function renderInventory() {
    const grid = $("#inventoryGrid");
    const empty = $("#inventoryEmpty");
    if (!grid) return;

    let list = getFilteredVehicles();

    // If no active search filter and viewAll is false, show limited
    const hasSearch = searchState.make || searchState.type || searchState.minPrice > 0 || searchState.maxPrice < 999999;
    if (!viewAll && !hasSearch) {
      list = list.slice(0, INITIAL_COUNT);
    }

    grid.setAttribute("aria-busy", "true");

    if (list.length === 0) {
      grid.innerHTML = "";
      empty.hidden = false;
    } else {
      empty.hidden = true;
      grid.innerHTML = list.map((v) => cardHTML(v)).join("");
    }

    grid.setAttribute("aria-busy", "false");

    // Update view all button label & visibility
    const btn = $("#viewAllBtn");
    const fullCount = getFilteredVehicles().length;
    if (btn) {
      if (viewAll || hasSearch || fullCount <= INITIAL_COUNT) {
        btn.textContent = t("inventory.viewLess");
        btn.style.display = fullCount <= INITIAL_COUNT && !hasSearch ? "none" : "";
      } else {
        btn.textContent = t("inventory.viewAll");
        btn.style.display = "";
      }
    }
  }

  function cardHTML(v) {
    const isFav = favorites.has(v.id);
    const badge = v.badge ? `<span class="card__badge">${t("badge." + v.badge)}</span>` : "";
    return `
      <article class="card" data-id="${v.id}">
        <div class="card__media">
          ${badge}
          <button class="card__fav ${isFav ? "is-fav" : ""}" data-fav="${v.id}" aria-label="${isFav ? t("fav.remove") : t("fav.add")}" aria-pressed="${isFav}">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path class="heart-outline" d="M12 21s-7.5-4.7-10-9.3C0.4 8 2.4 4 6 4c2 0 3.4 1 4 2.2C10.6 5 12 4 14 4c3.6 0 5.6 4 4 7.7C19.5 16.3 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.6"/>
              <path class="heart-fill" d="M12 21s-7.5-4.7-10-9.3C0.4 8 2.4 4 6 4c2 0 3.4 1 4 2.2C10.6 5 12 4 14 4c3.6 0 5.6 4 4 7.7C19.5 16.3 12 21 12 21z" fill="currentColor"/>
            </svg>
          </button>
          <img class="card__img" src="${v.image}" alt="${v.alt}" loading="lazy" />
        </div>
        <div class="card__body">
          <span class="card__make">${v.make}</span>
          <h3 class="card__title">${v.model}</h3>
          <div class="card__specs">
            <div class="card__spec"><span class="card__spec-label">${t("card.year")}</span><span class="card__spec-value">${v.year}</span></div>
            <div class="card__spec"><span class="card__spec-label">${t("card.mileage")}</span><span class="card__spec-value">${formatMileage(v.mileage)}</span></div>
            <div class="card__spec"><span class="card__spec-label">${t("card.fuel")}</span><span class="card__spec-value">${v.fuel}</span></div>
            <div class="card__spec"><span class="card__spec-label">${t("card.transmission")}</span><span class="card__spec-value">${v.transmission}</span></div>
          </div>
          <div class="card__footer">
            <span class="card__price">${formatPrice(v.price)}</span>
            <button class="card__details" data-details="${v.id}">${t("card.viewDetails")}</button>
          </div>
        </div>
      </article>`;
  }

  /* ---------- Inventory interactions (delegation) ---------- */
  function initInventoryDelegation() {
    const grid = $("#inventoryGrid");
    if (!grid) return;
    grid.addEventListener("click", (e) => {
      const favBtn = e.target.closest("[data-fav]");
      if (favBtn) {
        e.preventDefault();
        const id = Number(favBtn.dataset.fav);
        toggleFavorite(id, favBtn);
        return;
      }
      const detailBtn = e.target.closest("[data-details]");
      if (detailBtn) {
        const id = Number(detailBtn.dataset.details);
        openModal(id, detailBtn);
        return;
      }
    });
  }

  function toggleFavorite(id, btn) {
    if (favorites.has(id)) {
      favorites.delete(id);
      btn.classList.remove("is-fav");
      btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("aria-label", t("fav.add"));
    } else {
      favorites.add(id);
      btn.classList.add("is-fav");
      btn.setAttribute("aria-pressed", "true");
      btn.setAttribute("aria-label", t("fav.remove"));
    }
  }

  /* ---------- Category filters ---------- */
  function initFilters() {
    $$(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        $$(".filter-pill").forEach((p) => p.classList.remove("is-active"));
        pill.classList.add("is-active");
        activeFilter = pill.dataset.filter;
        viewAll = false;
        renderInventory();
      });
    });
  }

  /* ---------- Search ---------- */
  function initSearch() {
    const form = $("#searchForm");
    const reset = $("#searchReset");
    const emptyReset = $("#emptyReset");

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        searchState.make = $("#searchMake").value;
        searchState.type = $("#searchType").value;
        searchState.minPrice = Number($("#searchMinPrice").value) || 0;
        searchState.maxPrice = Number($("#searchMaxPrice").value) || 999999;
        activeFilter = "all";
        $$(".filter-pill").forEach((p) => p.classList.toggle("is-active", p.dataset.filter === "all"));
        viewAll = false;
        renderInventory();
        scrollToInventory();
      });
    }

    const doReset = () => {
      searchState = { make: "", type: "", minPrice: 0, maxPrice: 999999 };
      activeFilter = "all";
      viewAll = false;
      $("#searchMake").value = "";
      $("#searchType").value = "";
      $("#searchMinPrice").value = "0";
      $("#searchMaxPrice").value = "999999";
      $$(".filter-pill").forEach((p) => p.classList.toggle("is-active", p.dataset.filter === "all"));
      renderInventory();
    };
    if (reset) reset.addEventListener("click", doReset);
    if (emptyReset) emptyReset.addEventListener("click", doReset);
  }

  function scrollToInventory() {
    const target = $("#inventory");
    if (target) smoothScrollTo(target);
  }

  /* ---------- View all ---------- */
  function initViewAll() {
    const btn = $("#viewAllBtn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const hasSearch = searchState.make || searchState.type || searchState.minPrice > 0 || searchState.maxPrice < 999999;
      if (hasSearch) {
        // Reset search to reveal all
        searchState = { make: "", type: "", minPrice: 0, maxPrice: 999999 };
        $("#searchMake").value = "";
        $("#searchType").value = "";
        $("#searchMinPrice").value = "0";
        $("#searchMaxPrice").value = "999999";
        viewAll = true;
      } else {
        viewAll = !viewAll;
      }
      renderInventory();
      if (viewAll) {
        const grid = $("#inventoryGrid");
        if (grid) {
          const last = grid.lastElementChild;
          if (last) {
            setTimeout(() => last.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" }), 100);
          }
        }
      }
    });
  }

  /* ---------- Modal ---------- */
  function openModal(id, trigger) {
    const v = vehicles.find((x) => x.id === id);
    if (!v) return;
    const modal = $("#vehicleModal");
    lastFocusedBeforeModal = trigger;

    $("#modalImg").src = v.image;
    $("#modalImg").alt = v.alt;
    const badge = $("#modalBadge");
    if (v.badge) { badge.hidden = false; badge.textContent = t("badge." + v.badge); }
    else { badge.hidden = true; }

    $("#modalMake").textContent = v.make;
    $("#modalTitle").textContent = `${v.model}`;
    $("#modalPrice").textContent = formatPrice(v.price);
    $("#modalDesc").textContent = v.desc;

    const specs = [
      ["spec.year", v.year],
      ["spec.mileage", formatMileage(v.mileage)],
      ["spec.fuel", v.fuel],
      ["spec.transmission", v.transmission],
      ["spec.category", t("cat." + v.category)],
      ["spec.price", formatPrice(v.price)],
    ];
    $("#modalSpecs").innerHTML = specs.map(([k, val]) =>
      `<li><span class="modal__spec-label">${t(k)}</span><span class="modal__spec-value">${val}</span></li>`
    ).join("");

    // Favorite button state
    const favBtn = $("#modalFav");
    const isFav = favorites.has(v.id);
    favBtn.textContent = isFav ? t("modal.favoriteActive") : t("modal.favorite");
    favBtn.dataset.fav = String(v.id);
    favBtn.classList.toggle("is-active", isFav);

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("#modalClose").focus();
  }

  function closeModal() {
    const modal = $("#vehicleModal");
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedBeforeModal) lastFocusedBeforeModal.focus();
  }

  function initModal() {
    const modal = $("#vehicleModal");
    if (!modal) return;
    $("#modalClose").addEventListener("click", closeModal);
    $("#modalBackdrop").addEventListener("click", closeModal);

    const favBtn = $("#modalFav");
    favBtn.addEventListener("click", () => {
      const id = Number(favBtn.dataset.fav);
      const isFav = favorites.has(id);
      if (isFav) {
        favorites.delete(id);
        favBtn.textContent = t("modal.favorite");
        favBtn.classList.remove("is-active");
      } else {
        favorites.add(id);
        favBtn.textContent = t("modal.favoriteActive");
        favBtn.classList.add("is-active");
      }
      // Sync card button
      const cardBtn = document.querySelector(`.card__fav[data-fav="${id}"]`);
      if (cardBtn) {
        cardBtn.classList.toggle("is-fav", favorites.has(id));
        cardBtn.setAttribute("aria-pressed", String(favorites.has(id)));
        cardBtn.setAttribute("aria-label", favorites.has(id) ? t("fav.remove") : t("fav.add"));
      }
    });

    $("#modalInquire").addEventListener("click", () => {
      closeModal();
      const contact = $("#contact");
      if (contact) {
        setTimeout(() => smoothScrollTo(contact), 100);
        const vehicleInput = $("#cf-vehicle");
        const v = vehicles.find((x) => x.id === Number(favBtn.dataset.fav));
        if (vehicleInput && v) vehicleInput.value = `${v.make} ${v.model}`;
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    });
  }

  /* ---------- Testimonials carousel ---------- */
  function renderTestimonials() {
    const track = $("#carouselTrack");
    if (!track) return;
    track.innerHTML = testimonials.map((tm) => {
      const initials = tm.name.split(" ").map((w) => w[0]).join("").slice(0, 2);
      return `
        <li class="testi-slide" role="group" aria-roledescription="slide">
          <p class="testi-quote">"${tm.quote}"</p>
          <div class="testi-author">
            <span class="testi-avatar" aria-hidden="true">${initials}</span>
            <div class="testi-meta">
              <div class="testi-name">${tm.name}</div>
              <div class="testi-role">${tm.role}</div>
            </div>
          </div>
        </li>`;
    }).join("");

    // Dots
    const dots = $("#carouselDots");
    if (dots) {
      dots.innerHTML = testimonials.map((_, i) =>
        `<button class="carousel__dot ${i === 0 ? "is-active" : ""}" data-dot="${i}" role="tab" aria-label="${t("testi.prevAria").includes("prev") ? "Slide" : "Slide"} ${i + 1}" aria-selected="${i === 0}"></button>`
      ).join("");
    }
    carouselIndex = 0;
    updateCarousel();
  }

  function updateCarousel() {
    const track = $("#carouselTrack");
    if (!track) return;
    const pct = -(carouselIndex * 100);
    track.style.transform = `translateX(${pct}%)`;
    $$(".carousel__dot").forEach((d, i) => {
      d.classList.toggle("is-active", i === carouselIndex);
      d.setAttribute("aria-selected", String(i === carouselIndex));
    });
  }

  function initCarousel() {
    const prev = $("#carouselPrev"), next = $("#carouselNext");
    if (prev) prev.addEventListener("click", () => { carouselIndex = (carouselIndex - 1 + testimonials.length) % testimonials.length; updateCarousel(); });
    if (next) next.addEventListener("click", () => { carouselIndex = (carouselIndex + 1) % testimonials.length; updateCarousel(); });

    const dotsContainer = $("#carouselDots");
    if (dotsContainer) {
      dotsContainer.addEventListener("click", (e) => {
        const dot = e.target.closest("[data-dot]");
        if (dot) { carouselIndex = Number(dot.dataset.dot); updateCarousel(); }
      });
    }

    // Touch
    const viewport = $("#carouselViewport");
    if (viewport) {
      let startX = 0;
      viewport.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
      viewport.addEventListener("touchend", (e) => {
        const diff = e.changedTouches[0].clientX - startX;
        if (Math.abs(diff) > 50) {
          carouselIndex = diff > 0 ? (carouselIndex - 1 + testimonials.length) % testimonials.length : (carouselIndex + 1) % testimonials.length;
          updateCarousel();
        }
      }, { passive: true });
    }

    // Keyboard
    const carousel = $("#carousel");
    if (carousel) {
      carousel.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") { carouselIndex = (carouselIndex - 1 + testimonials.length) % testimonials.length; updateCarousel(); }
        if (e.key === "ArrowRight") { carouselIndex = (carouselIndex + 1) % testimonials.length; updateCarousel(); }
      });
    }
  }

  /* ---------- Contact form ---------- */
  function initContactForm() {
    const form = $("#contactForm");
    if (!form) return;
    const confirm = $("#contactConfirm");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#cf-name");
      const email = $("#cf-email");
      const message = $("#cf-message");
      let valid = true;

      clearError(name, "err-name");
      clearError(email, "err-email");
      clearError(message, "err-message");

      if (!name.value.trim()) { showError(name, "err-name", "contact.form.nameErr"); valid = false; }
      if (!isValidEmail(email.value.trim())) { showError(email, "err-email", "contact.form.emailErr"); valid = false; }
      if (!message.value.trim()) { showError(message, "err-message", "contact.form.messageErr"); valid = false; }

      if (valid) {
        confirm.classList.add("is-visible");
        confirm.hidden = false;
        form.reset();
        setTimeout(() => {
          confirm.classList.remove("is-visible");
          confirm.hidden = true;
        }, 8000);
      }
    });

    // Live-clear errors on input
    form.addEventListener("input", (e) => {
      if (e.target.classList.contains("is-invalid")) {
        const errId = "err-" + e.target.name;
        clearError(e.target, errId);
      }
    });
  }

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }
  function showError(input, errId, i18nKey) {
    input.classList.add("is-invalid");
    input.setAttribute("aria-invalid", "true");
    const err = document.getElementById(errId);
    if (err) { err.textContent = t(i18nKey); err.hidden = false; input.setAttribute("aria-describedby", errId); }
  }
  function clearError(input, errId) {
    input.classList.remove("is-invalid");
    input.removeAttribute("aria-invalid");
    const err = document.getElementById(errId);
    if (err) { err.hidden = true; err.textContent = ""; }
  }

  /* ---------- Navigation ---------- */
  function initNav() {
    const nav = $("#nav");
    const toggle = $("#navToggle");
    const menu = $("#mobileMenu");
    const overlay = $("#mobileMenuOverlay");
    const closeBtn = $("#mobileMenuClose");

    // Scroll state
    const onScroll = () => {
      if (window.scrollY > 40) nav.classList.add("is-scrolled");
      else nav.classList.remove("is-scrolled");
      // Back to top
      const bt = $("#backTop");
      if (bt) bt.classList.toggle("is-visible", window.scrollY > 500);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Mobile menu
    const openMenu = () => {
      menu.classList.add("is-open");
      overlay.classList.add("is-open");
      menu.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", t("nav.home") ? "Close menu" : "Close menu");
      document.body.style.overflow = "hidden";
      const firstLink = menu.querySelector(".mobile-menu__link");
      if (firstLink) firstLink.focus();
    };
    const closeMenu = () => {
      menu.classList.remove("is-open");
      overlay.classList.remove("is-open");
      menu.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      document.body.style.overflow = "";
    };

    if (toggle) toggle.addEventListener("click", () => {
      const isOpen = menu.classList.contains("is-open");
      isOpen ? closeMenu() : openMenu();
    });
    if (closeBtn) closeBtn.addEventListener("click", closeMenu);
    if (overlay) overlay.addEventListener("click", closeMenu);
    $$(".mobile-menu__link, .mobile-menu__cta").forEach((l) => l.addEventListener("click", closeMenu));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) closeMenu();
    });

    // Smooth scroll for in-page links
    $$('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");
        if (href && href.length > 1) {
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            smoothScrollTo(target);
          }
        }
      });
    });

    // Active section highlighting
    initActiveSection();
  }

  function smoothScrollTo(target) {
    const navH = 64;
    const top = target.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top, behavior: prefersReducedMotion ? "auto" : "smooth" });
  }

  function initActiveSection() {
    const sections = ["home", "inventory", "about", "services", "contact"];
    const navLinks = $$(".nav__link");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((l) => {
            l.classList.toggle("is-active", l.getAttribute("href") === "#" + id);
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  /* ---------- Back to top ---------- */
  function initBackTop() {
    const bt = $("#backTop");
    if (!bt) return;
    bt.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- Language selector ---------- */
  function initLangSelector() {
    const btn = $("#langBtn");
    const menu = $("#langMenu");

    if (btn) {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = menu.classList.contains("is-open");
        menu.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(!isOpen));
      });
    }

    if (menu) {
      menu.addEventListener("click", (e) => {
        const item = e.target.closest(".lang-select__item");
        if (item) {
          setLanguage(item.dataset.lang);
          menu.classList.remove("is-open");
          btn.setAttribute("aria-expanded", "false");
        }
      });
    }

    document.addEventListener("click", (e) => {
      if (menu && menu.classList.contains("is-open") && !e.target.closest(".lang-select")) {
        menu.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
      }
    });

    // Mobile + footer lang buttons
    $$(".mobile-menu__lang-btn, .footer__lang-btn").forEach((b) => {
      b.addEventListener("click", () => setLanguage(b.dataset.lang));
    });
  }

  function setLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    try { localStorage.setItem("aurex-lang", lang); } catch (e) { /* ignore */ }
    applyTranslations();
  }

  function restoreLanguage() {
    let saved = null;
    try { saved = localStorage.getItem("aurex-lang"); } catch (e) { /* ignore */ }
    if (saved && I18N[saved]) currentLang = saved;
  }

  /* ---------- Reveal animations ---------- */
  function initReveal() {
    if (prefersReducedMotion) {
      $$("[data-reveal]").forEach((el) => el.classList.add("is-revealed"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    $$("[data-reveal]").forEach((el) => observer.observe(el));
  }

  /* ---------- Copyright year ---------- */
  function initYear() {
    const el = $("#copyYear");
    if (el) el.textContent = new Date().getFullYear();
  }

  /* ---------- Init ---------- */
  function init() {
    restoreLanguage();
    initNav();
    initLangSelector();
    initFilters();
    initSearch();
    initInventoryDelegation();
    initViewAll();
    initModal();
    initCarousel();
    initContactForm();
    initBackTop();
    initYear();
    applyTranslations();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
