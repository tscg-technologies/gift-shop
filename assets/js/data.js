/* ==========================================================================
   Gifts Shop — Fictional Demo Catalog, Occasions, Categories, Testimonials & FAQ
   ========================================================================== */

(function (global) {
  'use strict';

  const OCCASIONS = [
    {
      id: 'birthday',
      name: 'Birthday Gifts',
      subtitle: 'Joyful boxes, mugs & keepsakes',
      image: 'assets/images/birthday-gifts.webp'
    },
    {
      id: 'anniversary',
      name: 'Anniversary Gifts',
      subtitle: 'Romantic frames & couple sets',
      image: 'assets/images/anniversary-gifts.webp'
    },
    {
      id: 'wedding',
      name: 'Wedding Gifts',
      subtitle: 'Heirloom trays & luxury hampers',
      image: 'assets/images/wedding-gifts.webp'
    },
    {
      id: 'valentines',
      name: "Valentine's Day Gifts",
      subtitle: 'Velvet cushions, truffles & tokens',
      image: 'assets/images/valentines-gifts.webp'
    },
    {
      id: 'festival',
      name: 'Festival Gifts',
      subtitle: 'Diwali, Rakhi & festive delights',
      image: 'assets/images/festival-gifts.webp'
    },
    {
      id: 'corporate',
      name: 'Corporate Gifts',
      subtitle: 'Executive desk & welcome kits',
      image: 'assets/images/corporate-gifts.webp'
    }
  ];

  const CATEGORIES = [
    {
      id: 'personalized',
      name: 'Personalized Gifts',
      subtitle: 'Custom names, dates & monograms',
      image: 'assets/images/personalized-gifts.webp'
    },
    {
      id: 'soft-toys',
      name: 'Soft Toys',
      subtitle: 'Ultra-plush keepsake companions',
      image: 'assets/images/soft-toys.webp'
    },
    {
      id: 'gift-hampers',
      name: 'Gift Hampers',
      subtitle: 'Curated celebration baskets',
      image: 'assets/images/gift-hampers.webp'
    },
    {
      id: 'watches',
      name: 'Watches',
      subtitle: 'Classic gold-tone & leather dials',
      image: 'assets/images/watches-gifts.webp'
    },
    {
      id: 'photo-frames',
      name: 'Photo Frames',
      subtitle: 'Engraved brass & teakwood frames',
      image: 'assets/images/photo-frames.webp'
    },
    {
      id: 'home-decor',
      name: 'Home Decor',
      subtitle: 'Artisanal lanterns, diyas & accents',
      image: 'assets/images/home-decor-gifts.webp'
    }
  ];

  const PRODUCTS = [
    {
      id: 'royal-plum-celebration-box',
      name: 'Royal Plum Signature Gift Box',
      category: 'gift-hampers',
      categoryLabel: 'Gift Hampers',
      occasions: ['birthday', 'anniversary', 'wedding'],
      price: 1899,
      mrp: 2299,
      rating: 4.9,
      reviews: 142,
      bestseller: true,
      collection: 'hampers',
      personalizable: true,
      image: 'assets/images/gift-box.webp',
      gallery: ['assets/images/gift-box.webp', 'assets/images/gift-packaging.webp', 'assets/images/premium-gift-set.webp'],
      shortDesc: 'Velvet-lined keepsake box with scented soy candle, artisanal brittle, and wax-sealed greeting card.',
      description: 'Our signature Royal Plum keepsake box is thoughtfully curated for milestone birthdays and anniversaries. Wrapped in champagne satin ribbon and sealed with a metallic crest, it opens to reveal a hand-poured sandalwood candle, roasted almond brittle, and a custom message card.',
      packaging: 'Rigid plum keepsake box with gold-foil ribbon and cushioned insert.',
      dimensions: '28 cm × 22 cm × 11 cm'
    },
    {
      id: 'champagne-gold-photo-frame',
      name: 'Engraved Champagne Brass Frame',
      category: 'photo-frames',
      categoryLabel: 'Photo Frames',
      occasions: ['anniversary', 'wedding', 'valentines'],
      price: 1249,
      mrp: 1499,
      rating: 4.8,
      reviews: 98,
      bestseller: true,
      collection: 'personalized',
      personalizable: true,
      image: 'assets/images/photo-frames.webp',
      gallery: ['assets/images/photo-frames.webp', 'assets/images/anniversary-gifts.webp', 'assets/images/gift-packaging.webp'],
      shortDesc: 'Brushed champagne-gold brass frame with custom laser-engraved names and special date.',
      description: 'Preserve cherished wedding and anniversary portraits in this heirloom-grade brushed brass frame. Includes free custom engraving along the lower bevel and a velvet easel backing for tabletop or wall display.',
      packaging: 'Padded gift sleeve inside a signature Gifts Shop presentation box.',
      dimensions: 'Fits 5×7 inch photo (Frame: 22 cm × 27 cm)'
    },
    {
      id: 'artisan-truffle-chocolate-hamper',
      name: 'Artisan Belgian Truffle Hamper',
      category: 'gift-hampers',
      categoryLabel: 'Gift Hampers',
      occasions: ['birthday', 'valentines', 'festival'],
      price: 1599,
      mrp: 1999,
      rating: 4.9,
      reviews: 176,
      bestseller: true,
      collection: 'hampers',
      personalizable: false,
      image: 'assets/images/chocolate-hamper.webp',
      gallery: ['assets/images/chocolate-hamper.webp', 'assets/images/gift-hampers.webp', 'assets/images/gift-packaging.webp'],
      shortDesc: 'Assorted 18-piece hazelnut praline, rose pistachio, and dark ganache truffle chest.',
      description: 'Handcrafted in small demo batches using single-origin cocoa, roasted Kashmir almonds, and saffron infusions. Presented in a two-tier plum truffle drawer ready for immediate gifting.',
      packaging: 'Insulated gold-foil gift chest with tasting guide card.',
      dimensions: '26 cm × 19 cm × 8 cm'
    },
    {
      id: 'monogram-ceramic-mug',
      name: 'Gold-Rim Customized Ceramic Mug',
      category: 'personalized',
      categoryLabel: 'Personalized Gifts',
      occasions: ['birthday', 'corporate', 'valentines'],
      price: 649,
      mrp: 849,
      rating: 4.7,
      reviews: 215,
      bestseller: true,
      collection: 'personalized',
      personalizable: true,
      image: 'assets/images/personalized-gifts.webp',
      gallery: ['assets/images/personalized-gifts.webp', 'assets/images/birthday-gifts.webp', 'assets/images/gift-packaging.webp'],
      shortDesc: 'Matte plum stoneware mug with custom gold monogram lettering and matching coaster.',
      description: 'Elevate their morning chai or filter coffee ritual. Fired with a satin plum glaze and finished with 24k gold-look rim detailing and personalized script lettering.',
      packaging: 'Die-cut protective gift carton with satin bow.',
      dimensions: '350 ml capacity, 9.5 cm height'
    },
    {
      id: 'imperial-chronograph-watch',
      name: 'Imperial Champagne Dial Watch',
      category: 'watches',
      categoryLabel: 'Watches',
      occasions: ['anniversary', 'corporate', 'birthday'],
      price: 3499,
      mrp: 4299,
      rating: 4.8,
      reviews: 84,
      bestseller: true,
      collection: 'classic',
      personalizable: true,
      image: 'assets/images/watches-gifts.webp',
      gallery: ['assets/images/watches-gifts.webp', 'assets/images/corporate-gifts.webp', 'assets/images/gift-box.webp'],
      shortDesc: 'Minimalist sunray champagne dial watch with plum-stitched vegan leather strap.',
      description: 'A refined dress timepiece pairing a slim champagne-gold alloy bezel with Japanese quartz movement (demo specification) and optional caseback initials engraving.',
      packaging: 'Velvet-lined watch valet case inside outer gift box.',
      dimensions: '40 mm dial, 20 mm strap width'
    },
    {
      id: 'velvet-monogram-cushion',
      name: 'Royal Velvet Personalized Keepsake',
      category: 'personalized',
      categoryLabel: 'Personalized Gifts',
      occasions: ['anniversary', 'valentines', 'wedding'],
      price: 899,
      mrp: 1149,
      rating: 4.8,
      reviews: 119,
      bestseller: false,
      collection: 'personalized',
      personalizable: true,
      image: 'assets/images/valentines-gifts.webp',
      gallery: ['assets/images/valentines-gifts.webp', 'assets/images/personalized-gifts.webp', 'assets/images/anniversary-gifts.webp'],
      shortDesc: 'Plush velvet keepsake presentation with couple initials, satin ribbon, and artisan treats.',
      description: 'Soft velvet keepsake box and customized cushion accents tailored to order for anniversaries, weddings, and housewarmings.',
      packaging: 'Keepsake presentation wrap with royal plum satin ribbon.',
      dimensions: '40 cm × 40 cm (16 × 16 inches)'
    },
    {
      id: 'engraved-brass-pen-keychain',
      name: 'Engraved Desk & Accessory Duo',
      category: 'personalized',
      categoryLabel: 'Personalized Gifts',
      occasions: ['corporate', 'birthday', 'anniversary'],
      price: 1099,
      mrp: 1399,
      rating: 4.7,
      reviews: 91,
      bestseller: false,
      collection: 'personalized',
      personalizable: true,
      image: 'assets/images/corporate-gifts.webp',
      gallery: ['assets/images/corporate-gifts.webp', 'assets/images/personalized-gifts.webp', 'assets/images/gift-box.webp'],
      shortDesc: 'Weighted metallic rollerball pen, plum journal, and accessory kit with custom engraving.',
      description: 'Designed for milestones, graduations, and executive appreciation. Both the brushed brass pen barrel and leatherette journal carry crisp custom engraving.',
      packaging: 'Magnetic flap plum presentation case.',
      dimensions: '18 cm × 12 cm × 4 cm'
    },
    {
      id: 'grand-celebration-hamper',
      name: 'Grand Celebration Festive Hamper',
      category: 'gift-hampers',
      categoryLabel: 'Gift Hampers',
      occasions: ['festival', 'wedding', 'corporate'],
      price: 2999,
      mrp: 3699,
      rating: 4.9,
      reviews: 134,
      bestseller: true,
      collection: 'hampers',
      personalizable: false,
      image: 'assets/images/festival-gifts.webp',
      gallery: ['assets/images/festival-gifts.webp', 'assets/images/gift-hampers.webp', 'assets/images/gift-packaging.webp'],
      shortDesc: 'Festive basket with brass diya pair, spiced nuts, artisanal tea & brocade keepsake box.',
      description: 'Celebrate Diwali, weddings, and joyful gatherings with an abundant hamper blending Indian festive warmth with modern artisanal treats.',
      packaging: 'Brocade plum gift box wrapped in champagne satin ribbon.',
      dimensions: '34 cm × 28 cm × 14 cm'
    },
    {
      id: 'champagne-plush-teddy',
      name: 'Champagne Velvet Plush Teddy',
      category: 'soft-toys',
      categoryLabel: 'Soft Toys',
      occasions: ['birthday', 'valentines'],
      price: 799,
      mrp: 999,
      rating: 4.9,
      reviews: 163,
      bestseller: true,
      collection: 'classic',
      personalizable: true,
      image: 'assets/images/soft-toys.webp',
      gallery: ['assets/images/soft-toys.webp', 'assets/images/birthday-gifts.webp', 'assets/images/valentines-gifts.webp'],
      shortDesc: 'Huggable 35 cm cream-champagne plush bear wearing a satin plum bowtie.',
      description: 'Crafted from hypoallergenic cloud-soft faux fur with embroidered eyes and a Royal Plum satin ribbon bow. Optional custom name tag on the paw.',
      packaging: 'Peek-a-boo ribbon gift bag with tissue paper.',
      dimensions: '35 cm seated height'
    },
    {
      id: 'lotus-brass-tea-light-lantern',
      name: 'Artisanal Brass Lotus Lantern',
      category: 'home-decor',
      categoryLabel: 'Home Decor',
      occasions: ['festival', 'wedding', 'anniversary'],
      price: 1449,
      mrp: 1799,
      rating: 4.8,
      reviews: 77,
      bestseller: false,
      collection: 'classic',
      personalizable: false,
      image: 'assets/images/home-decor-gifts.webp',
      gallery: ['assets/images/home-decor-gifts.webp', 'assets/images/festival-gifts.webp', 'assets/images/wedding-gifts.webp'],
      shortDesc: 'Hand-pierced antique gold lantern casting warm lotus shadow patterns.',
      description: 'Inspired by heritage Rajasthani jaali craftsmanship, this decorative table lantern transforms living spaces and festive altars with warm ambient glow.',
      packaging: 'Foam-cradled kraft & plum gift box.',
      dimensions: '15 cm × 15 cm × 26 cm'
    },
    {
      id: 'premium-gourmet-gift-set',
      name: 'Premium Evening Ritual Gift Set',
      category: 'gift-hampers',
      categoryLabel: 'Gift Hampers',
      occasions: ['anniversary', 'corporate', 'birthday'],
      price: 2399,
      mrp: 2899,
      rating: 4.9,
      reviews: 108,
      bestseller: true,
      collection: 'hampers',
      personalizable: true,
      image: 'assets/images/premium-gift-set.webp',
      gallery: ['assets/images/premium-gift-set.webp', 'assets/images/gift-hampers.webp', 'assets/images/gift-box.webp'],
      shortDesc: 'Curated trio with stainless insulated tumbler, saffron kahwa blend, and linen journal.',
      description: 'A refined unisex gift set suited for executives, newlyweds, and thoughtful hosts. Includes complimentary monogramming on the linen journal cover.',
      packaging: 'Rigid plum drawer box with champagne ribbon.',
      dimensions: '30 cm × 24 cm × 10 cm'
    },
    {
      id: 'teak-memory-collage-frame',
      name: 'Teakwood Trio Memory Frame',
      category: 'photo-frames',
      categoryLabel: 'Photo Frames',
      occasions: ['wedding', 'anniversary', 'birthday'],
      price: 1399,
      mrp: 1699,
      rating: 4.7,
      reviews: 64,
      bestseller: false,
      collection: 'personalized',
      personalizable: true,
      image: 'assets/images/anniversary-gifts.webp',
      gallery: ['assets/images/anniversary-gifts.webp', 'assets/images/photo-frames.webp', 'assets/images/wedding-gifts.webp'],
      shortDesc: 'Brushed champagne and wood memory frame paired with scented keepsake candles.',
      description: 'Tell a story in timeless style—ideal for wedding milestones, baby birthdays, or family portraits. Includes custom brass nameplate engraving.',
      packaging: 'Protective corner-guarded gift box.',
      dimensions: '42 cm × 22 cm'
    },
    {
      id: 'executive-welcome-hamper',
      name: 'Executive Welcome & Desk Hamper',
      category: 'gift-hampers',
      categoryLabel: 'Gift Hampers',
      occasions: ['corporate', 'birthday'],
      price: 2199,
      mrp: 2599,
      rating: 4.8,
      reviews: 59,
      bestseller: false,
      collection: 'hampers',
      personalizable: true,
      image: 'assets/images/gift-hampers.webp',
      gallery: ['assets/images/gift-hampers.webp', 'assets/images/corporate-gifts.webp', 'assets/images/premium-gift-set.webp'],
      shortDesc: 'Artisanal tea tin, gourmet treats, brass jar, and candle wrapped in organza & ribbon.',
      description: 'Crafted for client appreciation, onboarding, and leadership milestones. Custom company or recipient name card available for demo orders.',
      packaging: 'Woven hamper wrapped in ivory organza & champagne ribbon.',
      dimensions: '32 cm × 25 cm × 10 cm'
    },
    {
      id: 'couple-heritage-watch-pair',
      name: 'Heritage Couple Watch Duo',
      category: 'watches',
      categoryLabel: 'Watches',
      occasions: ['wedding', 'anniversary', 'valentines'],
      price: 5499,
      mrp: 6799,
      rating: 4.9,
      reviews: 73,
      bestseller: false,
      collection: 'classic',
      personalizable: true,
      image: 'assets/images/wedding-gifts.webp',
      gallery: ['assets/images/wedding-gifts.webp', 'assets/images/watches-gifts.webp', 'assets/images/gift-box.webp'],
      shortDesc: 'Heirloom wedding presentation paired with matched champagne-gold couple watches.',
      description: 'Symbolize shared time with a harmonious his-and-hers timepiece pair featuring clean Roman numerals and sapphire-coated mineral glass.',
      packaging: 'Double-slot royal plum leatherette watch box.',
      dimensions: '40 mm & 34 mm dials'
    },
    {
      id: 'diwali-serenity-decor-set',
      name: 'Festive Brass Urli & Candle Trio',
      category: 'home-decor',
      categoryLabel: 'Home Decor',
      occasions: ['festival', 'wedding'],
      price: 1699,
      mrp: 2099,
      rating: 4.8,
      reviews: 88,
      bestseller: false,
      collection: 'classic',
      personalizable: false,
      image: 'assets/images/home-decor-gifts.webp',
      gallery: ['assets/images/home-decor-gifts.webp', 'assets/images/festival-gifts.webp', 'assets/images/gift-hampers.webp'],
      shortDesc: 'Hand-pierced antique gold lantern and festive diyas for warm ambient glow.',
      description: 'A timeless Indian festive centerpiece designed for foyers and dining tables. Crafted with a satin-polished antique brass finish.',
      packaging: 'Festive plum & gold drawstring pouch inside rigid box.',
      dimensions: '24 cm height'
    },
    {
      id: 'valentines-velvet-bear-truffles',
      name: 'Velvet Rose Bear & Truffle Duo',
      category: 'soft-toys',
      categoryLabel: 'Soft Toys',
      occasions: ['valentines', 'anniversary', 'birthday'],
      price: 1349,
      mrp: 1649,
      rating: 4.8,
      reviews: 112,
      bestseller: false,
      collection: 'hampers',
      personalizable: true,
      image: 'assets/images/birthday-gifts.webp',
      gallery: ['assets/images/birthday-gifts.webp', 'assets/images/soft-toys.webp', 'assets/images/chocolate-hamper.webp'],
      shortDesc: 'Celebratory plum keepsake box paired with gourmet pralines and custom love note.',
      description: 'Combines two beloved classics—an ultra-soft keepsake presentation and rich artisanal pralines—wrapped in a romantic plum ribbon box.',
      packaging: 'Keepsake box with satin bow.',
      dimensions: '30 cm × 22 cm × 12 cm'
    }
  ];

  const TESTIMONIALS = [
    {
      quote: 'The Royal Plum Signature Gift Box looked like something straight out of a boutique studio. Even the wax-sealed note made my sister tear up on her birthday.',
      name: 'Ananya Sharma',
      city: 'Bengaluru',
      occasion: 'Birthday Gift'
    },
    {
      quote: 'Ordered the Engraved Champagne Brass Frame and couple watch duo for our parents’ 25th anniversary. Crisp engraving and gorgeous packaging.',
      name: 'Rohan & Meera Kulkarni',
      city: 'Pune',
      occasion: 'Anniversary Gift'
    },
    {
      quote: 'We explored Gifts Shop for our Diwali corporate gifting showcase. The Festive Brass Urli and Celebration Hampers feel genuinely thoughtful and elevated.',
      name: 'Vikramaditya Nair',
      city: 'Mumbai',
      occasion: 'Festive & Corporate'
    }
  ];

  const FAQS = [
    {
      category: 'Demo Store',
      question: 'Is Gifts Shop a real online store or a demo website?',
      answer: 'Gifts Shop is a complete front-end e-commerce demonstration website. All products, prices, contact details, cart totals, and checkout confirmations are fictional demo experiences stored locally in your browser.'
    },
    {
      category: 'Personalization',
      question: 'How does gift personalization work on this demo?',
      answer: 'On any product marked Personalizable, you can enter custom names, dates, or a short message on the Product Details page. Your personalization note is saved alongside the item in your shopping cart and demo order summary.'
    },
    {
      category: 'Packaging',
      question: 'What kind of gift packaging is included?',
      answer: 'Every demo order showcases our Royal Plum & Champagne Gold signature presentation—rigid keepsake boxes, satin ribbons, protective inserts, and a complimentary personalized greeting card.'
    },
    {
      category: 'Delivery',
      question: 'What are the demo delivery timelines across India?',
      answer: 'In our demo storefront, standard pan-India delivery is showcased as 3–5 business days, with express 24–48 hour metro delivery options illustrated at checkout.'
    },
    {
      category: 'Payments & Cart',
      question: 'Will my cart and wishlist stay saved if I refresh the page?',
      answer: 'Yes! Your shopping cart, item quantities, personalization notes, promo codes (try PLUM10), and wishlist items are persisted automatically using browser LocalStorage.'
    },
    {
      category: 'Orders',
      question: 'Are real payments processed during checkout?',
      answer: 'No. Checkout Demo validates your form fields and generates a simulated demo order confirmation number without charging any card or connecting to a payment gateway.'
    }
  ];

  global.GiftsShopData = {
    OCCASIONS,
    CATEGORIES,
    PRODUCTS,
    TESTIMONIALS,
    FAQS,
    PROMO_CODES: {
      PLUM10: { code: 'PLUM10', percent: 10, label: '10% Demo Welcome Privilege' },
      FESTIVE15: { code: 'FESTIVE15', percent: 15, label: '15% Festive Demo Privilege' }
    }
  };
})(window);
