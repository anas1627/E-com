export const categoriesData = [
  {
    name: 'Electronics',
    slug: 'electronics',
    description: 'Cutting-edge gadgets, laptops, smartphones, and smart devices.',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Audio & Sound',
    slug: 'audio-sound',
    description: 'Premium headphones, studio monitors, wireless earbuds, and soundbars.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Fashion & Apparel',
    slug: 'fashion-apparel',
    description: 'Modern urban clothing, premium jackets, streetwear, and essential styles.',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Footwear',
    slug: 'footwear',
    description: 'High-performance running shoes, sneakers, and lifestyle footwear.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Home & Living',
    slug: 'home-living',
    description: 'Smart home appliances, ergonomic decor, and kitchen essentials.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Smart Accessories',
    slug: 'smart-accessories',
    description: 'Everyday carry items, leather backpacks, minimalist wallets, and sunglasses.',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&auto=format&fit=crop&q=80'
  }
];

export const brandsData = [
  { name: 'Apple', slug: 'apple', logo: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=300&auto=format&fit=crop&q=80' },
  { name: 'Sony', slug: 'sony', logo: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=300&auto=format&fit=crop&q=80' },
  { name: 'Samsung', slug: 'samsung', logo: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=300&auto=format&fit=crop&q=80' },
  { name: 'Nike', slug: 'nike', logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&auto=format&fit=crop&q=80' },
  { name: 'Adidas', slug: 'adidas', logo: 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=300&auto=format&fit=crop&q=80' },
  { name: 'Bose', slug: 'bose', logo: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=300&auto=format&fit=crop&q=80' },
  { name: 'Philips', slug: 'philips', logo: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300&auto=format&fit=crop&q=80' },
  { name: 'Puma', slug: 'puma', logo: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=300&auto=format&fit=crop&q=80' },
  { name: 'Dyson', slug: 'dyson', logo: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=300&auto=format&fit=crop&q=80' },
  { name: 'Logitech', slug: 'logitech', logo: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=300&auto=format&fit=crop&q=80' },
  { name: 'Nespresso', slug: 'nespresso', logo: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=300&auto=format&fit=crop&q=80' },
  { name: 'Canon', slug: 'canon', logo: 'https://images.unsplash.com/photo-1519638399535-1b036603ac77?w=300&auto=format&fit=crop&q=80' },
  { name: "Levi's", slug: 'levis', logo: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300&auto=format&fit=crop&q=80' }
];

export const productsData = [
  {
    name: 'Apple MacBook Pro 16" M3 Max',
    slug: 'apple-macbook-pro-16-m3-max',
    categorySlug: 'electronics',
    brandSlug: 'apple',
    price: 209916,
    compare_price: 235116,
    stock: 15,
    featured: 1,
    rating: 4.9,
    reviews_count: 48,
    description: 'The ultimate pro laptop. Turbocharged by the M3 Max chip with 16-core CPU, 40-core GPU, up to 128GB unified memory, and Liquid Retina XDR display with up to 22 hours of battery life.',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Processor: 'Apple M3 Max 16-Core',
      RAM: '36GB Unified Memory',
      Storage: '1TB Superfast SSD',
      Display: '16.2-inch Liquid Retina XDR (3456 x 2234)',
      Battery: 'Up to 22 hours Apple TV app playback',
      Weight: '2.14 kg',
      Warranty: '1 Year Limited Apple Warranty'
    }
  },
  {
    name: 'Sony WH-1000XM5 Wireless Noise Canceling Headphones',
    slug: 'sony-wh-1000xm5-wireless-headphones',
    categorySlug: 'audio-sound',
    brandSlug: 'sony',
    price: 33432,
    compare_price: 37716,
    stock: 28,
    featured: 1,
    rating: 4.8,
    reviews_count: 120,
    description: 'Industry-leading noise cancellation optimized to your environment. Features 8 microphones, Auto NC Optimizer, crystal clear hands-free calling with 4 beamforming mics, and 30-hour battery life.',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Type: 'Over-ear Wireless',
      BatteryLife: '30 hours with ANC on',
      FastCharge: '3 min charge gives 3 hours playback',
      Bluetooth: 'Version 5.2 (LDAC, AAC, SBC)',
      Weight: '250 grams',
      Color: 'Silver / Midnight Black'
    }
  },
  {
    name: 'Nike Air Max 270 React Athletic Sneakers',
    slug: 'nike-air-max-270-react',
    categorySlug: 'footwear',
    brandSlug: 'nike',
    price: 13356,
    compare_price: 15120,
    stock: 42,
    featured: 1,
    rating: 4.7,
    reviews_count: 85,
    description: 'Nike Air Max 270 brings you unrivaled comfort with Nike React foam technology and a large Max Air 270 unit in the heel. Modern aesthetic layered materials create a chic, athletic statement.',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Material: 'Breathable Knit Mesh & Synthetic Overlays',
      Cushioning: 'Max Air Unit + React Foam',
      Closure: 'Lace-Up',
      Sole: 'Durable Waffle Rubber Outsole',
      Gender: 'Unisex'
    }
  },
  {
    name: 'Apple iPhone 15 Pro Titanium 256GB',
    slug: 'apple-iphone-15-pro-titanium',
    categorySlug: 'electronics',
    brandSlug: 'apple',
    price: 92316,
    compare_price: 100716,
    stock: 22,
    featured: 1,
    rating: 4.9,
    reviews_count: 94,
    description: 'Forged in titanium and featuring the groundbreaking A17 Pro chip, customizable Action button, 48MP main camera with 3x optical zoom, and super-fast USB-C connectivity.',
    images: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Display: '6.1-inch Super Retina XDR with ProMotion',
      Chip: 'A17 Pro chip with 6-core GPU',
      Camera: 'Pro 48MP Main | Ultra Wide | Telephoto',
      Finish: 'Natural Titanium',
      WaterResistance: 'IP68 rated (6 meters up to 30 mins)'
    }
  },
  {
    name: 'Bose QuietComfort Ultra Soundbar',
    slug: 'bose-quietcomfort-ultra-soundbar',
    categorySlug: 'audio-sound',
    brandSlug: 'bose',
    price: 67116,
    compare_price: 75516,
    stock: 12,
    featured: 0,
    rating: 4.6,
    reviews_count: 34,
    description: 'Immerse your living space in cinematic Dolby Atmos spatial audio. Equipped with 9 speakers including two upward-firing dipole transducers for true overhead immersion.',
    images: [
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Audio: 'Dolby Atmos, Bose TrueSpace technology',
      Connectivity: 'HDMI eARC, Wi-Fi, Bluetooth 5.3, AirPlay 2',
      VoiceAssistant: 'Built-in Amazon Alexa and Works with Google Assistant',
      Dimensions: '41.14" W x 2.29" H x 4.21" D'
    }
  },
  {
    name: 'Samsung Galaxy Watch 6 Classic LTE',
    slug: 'samsung-galaxy-watch-6-classic',
    categorySlug: 'electronics',
    brandSlug: 'samsung',
    price: 29316,
    compare_price: 33516,
    stock: 19,
    featured: 0,
    rating: 4.6,
    reviews_count: 52,
    description: 'Timeless styling with the signature physical rotating bezel. Advanced sleep tracking, body composition sensor, heart rate ECG monitoring, and scratch-resistant sapphire crystal screen.',
    images: [
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      CaseSize: '47mm Stainless Steel',
      Display: 'Super AMOLED 1.5" Sapphire Crystal',
      Connectivity: 'LTE 4G + Bluetooth 5.3 + GPS',
      Durability: '5ATM + IP68 / MIL-STD-810H'
    }
  },
  {
    name: 'Adidas Originals Trefoil Premium Hoodie',
    slug: 'adidas-originals-trefoil-hoodie',
    categorySlug: 'fashion-apparel',
    brandSlug: 'adidas',
    price: 6300,
    compare_price: 7560,
    stock: 60,
    featured: 0,
    rating: 4.8,
    reviews_count: 73,
    description: 'A cozy streetwear staple cut from heavy organic French terry cotton. Features kangaroo pocket, ribbed cuffs and hem, and iconic embroidered Trefoil logo on chest.',
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Material: '100% Organic French Terry Cotton',
      Fit: 'Relaxed Regular Fit',
      Care: 'Machine wash cold, tumble dry low'
    }
  },
  {
    name: 'Philips Hue Smart Ambient Light Kit',
    slug: 'philips-hue-smart-ambient-light-kit',
    categorySlug: 'home-living',
    brandSlug: 'philips',
    price: 16716,
    compare_price: 19236,
    stock: 35,
    featured: 0,
    rating: 4.7,
    reviews_count: 67,
    description: 'Transform your home lighting with 16 million colors and tunable white light. Includes Hue Bridge, 3 color smart bulbs, and wireless smart dimmer switch with Siri/Alexa sync.',
    images: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      BulbType: 'E26 / A19 Color & White Ambiance',
      Brightness: '1100 Lumens (75W equivalent)',
      Protocol: 'Zigbee & Bluetooth Mesh',
      Compatibility: 'Apple Home, Alexa, Google Home'
    }
  },
  {
    name: 'Puma RS-X Reinvention Chunky Sneakers',
    slug: 'puma-rs-x-reinvention-sneakers',
    categorySlug: 'footwear',
    brandSlug: 'puma',
    price: 9240,
    compare_price: 10920,
    stock: 25,
    featured: 0,
    rating: 4.5,
    reviews_count: 41,
    description: 'Bold silhouette inspired by 80s Running System tech. Chunky multi-layered design with breathable textile upper, suede overlays, and lightweight polyurethane midsole.',
    images: [
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Upper: 'Mesh with synthetic and suede overlays',
      Midsole: 'Lightweight PU cushioning',
      Outsole: 'Full rubber grip',
      Style: 'Retro Streetwear'
    }
  },
  {
    name: 'Minimalist Water-Resistant Commuter Backpack',
    slug: 'minimalist-water-resistant-commuter-backpack',
    categorySlug: 'smart-accessories',
    brandSlug: 'apple',
    price: 7476,
    compare_price: 9996,
    stock: 50,
    featured: 1,
    rating: 4.8,
    reviews_count: 112,
    description: 'Sleek urban commuter pack with dedicated 16-inch padded laptop sleeve, hidden anti-theft passport pocket, external USB pass-through port, and waterproof ballistic nylon construction.',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Capacity: '22 Liters',
      LaptopSleeve: 'Fits up to 16-inch MacBook / Laptop',
      Fabric: '900D Water-Repellent Recycled Polyester',
      Zippers: 'YKK Weather-Proof Zippers'
    }
  },
  {
    name: 'Sony Alpha A7 IV Full-Frame Mirrorless Camera',
    slug: 'sony-alpha-a7-iv-mirrorless-camera',
    categorySlug: 'electronics',
    brandSlug: 'sony',
    price: 201516,
    compare_price: 209916,
    stock: 8,
    featured: 1,
    rating: 4.9,
    reviews_count: 57,
    description: '33MP full-frame Exmor R back-illuminated CMOS sensor with BIONZ XR processing engine. 4K 60p 10-bit 4:2:2 recording, real-time eye autofocus for humans, animals, and birds.',
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Sensor: '33MP Full-Frame Exmor R CMOS',
      Video: '4K 60p, 10-Bit 4:2:2, S-Cinetone',
      Stabilization: '5-Axis In-Body SteadyShot (5.5 stops)',
      Viewfinder: '3.68m-dot OLED Quad-VGA'
    }
  },
  {
    name: 'Smart Italian Leather RFID Bi-Fold Wallet',
    slug: 'smart-italian-leather-rfid-wallet',
    categorySlug: 'smart-accessories',
    brandSlug: 'nike',
    price: 4116,
    compare_price: 5460,
    stock: 75,
    featured: 0,
    rating: 4.7,
    reviews_count: 89,
    description: 'Crafted from full-grain vegetable-tanned Tuscan leather. Features integrated RFID shielding to protect credit cards, quick-access card ejection slot, and Apple AirTag pocket.',
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Leather: 'Full-Grain Tuscan Cowhide',
      CardCapacity: 'Holds up to 10 cards + folded bills',
      Security: '13.56 MHz RFID Shielding',
      AirTagSlot: 'Custom molded precision pocket'
    }
  },
  {
    name: 'Dyson V15 Detect Cordless Vacuum Cleaner',
    slug: 'dyson-v15-detect-cordless-vacuum',
    categorySlug: 'home-living',
    brandSlug: 'dyson',
    price: 54516,
    compare_price: 62916,
    stock: 18,
    featured: 1,
    rating: 4.8,
    reviews_count: 64,
    description: 'Most powerful, intelligent cordless vacuum. Laser reveals invisible dust on hard floors, piezo sensor measures dust particles, and digital motor spins up to 125,000rpm.',
    images: [
      'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      SuctionPower: '230 AW',
      RunTime: 'Up to 60 minutes',
      Filtration: 'Whole-machine HEPA filtration',
      Weight: '3.1 kg'
    }
  },
  {
    name: 'Logitech MX Master 3S Wireless Performance Mouse',
    slug: 'logitech-mx-master-3s-mouse',
    categorySlug: 'electronics',
    brandSlug: 'logitech',
    price: 8316,
    compare_price: 9996,
    stock: 40,
    featured: 0,
    rating: 4.9,
    reviews_count: 145,
    description: 'An icon remastered. With Quiet Clicks and 8,000 DPI track-on-glass sensor. MagSpeed electromagnetic scrolling wheel scrolls 1,000 lines per second in near silence.',
    images: [
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Sensor: 'Darkfield 8000 DPI (tracks on glass)',
      Battery: 'USB-C Rechargeable up to 70 days',
      Connectivity: 'Bluetooth Low Energy + Logi Bolt USB'
    }
  },
  {
    name: 'Apple iPad Air 11" M2 Liquid Retina 128GB',
    slug: 'apple-ipad-air-11-m2',
    categorySlug: 'electronics',
    brandSlug: 'apple',
    price: 50316,
    compare_price: 54516,
    stock: 26,
    featured: 1,
    rating: 4.8,
    reviews_count: 53,
    description: 'Redesigned iPad Air turbocharged by the blazing-fast Apple M2 chip. Features gorgeous Liquid Retina display, landscape 12MP front camera with Center Stage, and superfast Wi-Fi 6E.',
    images: [
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Display: '11-inch Liquid Retina with True Tone & P3 Wide Color',
      Chip: 'Apple M2 8-core CPU, 10-core GPU',
      Storage: '128GB SSD',
      Compatibility: 'Apple Pencil Pro & Magic Keyboard'
    }
  },
  {
    name: 'Sony PlayStation 5 Slim Gaming Console 1TB',
    slug: 'sony-playstation-5-slim-console',
    categorySlug: 'electronics',
    brandSlug: 'sony',
    price: 41916,
    compare_price: 46116,
    stock: 14,
    featured: 1,
    rating: 4.9,
    reviews_count: 180,
    description: 'Experience lightning-fast loading with an ultra-high speed SSD, deeper immersion with haptic feedback, adaptive triggers, 3D Audio, and an all-new generation of incredible PlayStation games.',
    images: [
      'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Storage: '1TB Custom Superfast NVMe SSD',
      Output: '4K 120Hz TVs, 8K TVs, VRR support',
      Audio: 'Tempest 3D AudioTech',
      Controller: 'DualSense Wireless Controller with Haptics'
    }
  },
  {
    name: 'Nespresso VertuoPlus Coffee & Espresso Machine',
    slug: 'nespresso-vertuoplus-coffee-machine',
    categorySlug: 'home-living',
    brandSlug: 'nespresso',
    price: 14196,
    compare_price: 16716,
    stock: 22,
    featured: 0,
    rating: 4.7,
    reviews_count: 46,
    description: 'Brew 5 cup sizes at the touch of a button with Centrifusion extraction technology. Spins up to 7,000 rotations per minute to gently extract every drop of rich crema and flavor.',
    images: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Sizes: '5 cup sizes (1.35 oz to 14 oz)',
      HeatUp: 'Fast 20-25 seconds heat-up time',
      WaterTank: 'Moveable 40 oz water reservoir'
    }
  },
  {
    name: 'Bose QuietComfort Wireless Noise-Cancelling Earbuds II',
    slug: 'bose-quietcomfort-wireless-earbuds-ii',
    categorySlug: 'audio-sound',
    brandSlug: 'bose',
    price: 23436,
    compare_price: 25116,
    stock: 30,
    featured: 1,
    rating: 4.8,
    reviews_count: 92,
    description: 'Personalized noise cancellation and sound performance with CustomTune technology. Breakthrough acoustic shape, IPX4 sweat resistance, and all-day comfort with the Bose Fit Kit.',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Battery: 'Up to 6 hours per charge (24 hours total with case)',
      Bluetooth: 'Version 5.3',
      WaterResistance: 'IPX4 sweat and weather resistant'
    }
  },
  {
    name: 'Nike Dri-FIT Tech Fleece Full-Zip Urban Hoodie',
    slug: 'nike-dri-fit-tech-fleece-hoodie',
    categorySlug: 'fashion-apparel',
    brandSlug: 'nike',
    price: 10920,
    compare_price: 12180,
    stock: 45,
    featured: 0,
    rating: 4.7,
    reviews_count: 68,
    description: 'Smooth on both sides, Tech Fleece offers lightweight warmth without extra bulk. Zippered arm pocket provides quick storage for keys and cards with reflective pull cords.',
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Fabric: '66% Cotton, 34% Polyester Tech Fleece',
      Fit: 'Standard athletic fit',
      Pockets: 'Zippered sleeve pocket + dual hand pockets'
    }
  },
  {
    name: 'Adidas Ultraboost Light Performance Running Shoes',
    slug: 'adidas-ultraboost-light-running-shoes',
    categorySlug: 'footwear',
    brandSlug: 'adidas',
    price: 15960,
    compare_price: 17640,
    stock: 38,
    featured: 1,
    rating: 4.9,
    reviews_count: 110,
    description: 'Experience epic energy return with our lightest BOOST foam ever. Continental Better Rubber outsole delivers extraordinary traction across wet and dry conditions.',
    images: [
      'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Midsole: 'Light BOOST 30% lighter material',
      Upper: 'PRIMEKNIT+ textile snug fit',
      Outsole: 'Continental Natural Performance Rubber'
    }
  },
  {
    name: "Levi's Original 501 Straight Fit Denim Jeans",
    slug: 'levis-original-501-straight-jeans',
    categorySlug: 'fashion-apparel',
    brandSlug: 'levis',
    price: 6678,
    compare_price: 8232,
    stock: 55,
    featured: 0,
    rating: 4.8,
    reviews_count: 82,
    description: 'Since 1873, the quintessential straight fit with signature button fly. Cut from authentic heavyweight 100% cotton denim built to fade beautifully over years of wear.',
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1542272604-780c96856592?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Material: '100% Non-Stretch Cotton Denim',
      Rise: 'Mid rise, sits at waist',
      Closure: 'Classic Signature Button Fly'
    }
  },
  {
    name: 'Apple Watch Ultra 2 Titanium GPS + Cellular',
    slug: 'apple-watch-ultra-2-titanium',
    categorySlug: 'smart-accessories',
    brandSlug: 'apple',
    price: 67116,
    compare_price: 71316,
    stock: 12,
    featured: 1,
    rating: 4.9,
    reviews_count: 76,
    description: 'The ultimate sports and adventure watch. 49mm corrosion-resistant aerospace-grade titanium case, precision dual-frequency GPS, and up to 36 hours of battery life.',
    images: [
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Case: '49mm Aerospace-Grade Titanium',
      Display: 'Always-On Retina display up to 3000 nits',
      WaterResistance: '100m water resistance / recreational dive to 40m'
    }
  },
  {
    name: 'Canon EOS R50 4K Content Creator Mirrorless Camera',
    slug: 'canon-eos-r50-mirrorless-camera',
    categorySlug: 'electronics',
    brandSlug: 'canon',
    price: 67116,
    compare_price: 75516,
    stock: 16,
    featured: 0,
    rating: 4.7,
    reviews_count: 39,
    description: 'Compact lightweight RF-mount camera designed for modern video creators and photographers. 24.2 Megapixel CMOS sensor with 6K oversampled uncropped 4K 30p video.',
    images: [
      'https://images.unsplash.com/photo-1519638399535-1b036603ac77?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Sensor: '24.2 MP APS-C CMOS Sensor',
      Video: '4K 30p oversampled, Full HD 120p',
      Autofocus: 'Dual Pixel CMOS AF II with Subject Detection'
    }
  },
  {
    name: 'Philips Sonicare DiamondClean Smart Electric Toothbrush',
    slug: 'philips-sonicare-diamondclean-smart',
    categorySlug: 'home-living',
    brandSlug: 'philips',
    price: 18396,
    compare_price: 22596,
    stock: 28,
    featured: 0,
    rating: 4.8,
    reviews_count: 51,
    description: 'Complete oral care with smart sensor technology and personalized coaching via the Sonicare app. Removes up to 10x more plaque than a manual toothbrush with glass charging tumbler.',
    images: [
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Speed: 'Up to 62,000 brush movements/min',
      Modes: '5 modes (Clean, White+, Gum Health, Deep Clean+, TongueCare)',
      Battery: 'Up to 14 days charge with USB travel case'
    }
  },
  {
    name: 'Nike Air Jordan 1 Retro High OG Chicago',
    slug: 'nike-air-jordan-1-retro-high-og',
    categorySlug: 'footwear',
    brandSlug: 'nike',
    price: 15120,
    compare_price: 17640,
    stock: 20,
    featured: 1,
    rating: 4.9,
    reviews_count: 142,
    description: 'The sneaker that started it all. Premium genuine leather upper, encapsulated Air-Sole cushioning in heel, and legendary Wings logo on ankle.',
    images: [
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Upper: 'Full-Grain Leather',
      Cushioning: 'Encapsulated Nike Air Unit',
      Outsole: 'Solid Rubber with deep flex grooves'
    }
  },
  {
    name: 'Anker 737 Power Bank 24,000mAh 140W Ultra-Fast Charger',
    slug: 'anker-737-power-bank-140w',
    categorySlug: 'electronics',
    brandSlug: 'apple',
    price: 12599,
    compare_price: 15119,
    stock: 35,
    featured: 0,
    rating: 4.8,
    reviews_count: 88,
    description: 'Equipped with Power Delivery 3.1 and bi-directional technology to fast charge a MacBook Pro 16" to 50% in just 40 minutes. Smart digital display shows real-time output and input power.',
    images: [
      'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Capacity: '24,000 mAh',
      MaxOutput: '140W Fast Charging',
      Ports: '2x USB-C, 1x USB-A'
    }
  },
  {
    name: 'Philips Hue Gradient Smart Ambiance Lightstrip 2M',
    slug: 'philips-hue-gradient-lightstrip-2m',
    categorySlug: 'home-living',
    brandSlug: 'philips',
    price: 15036,
    compare_price: 16716,
    stock: 25,
    featured: 0,
    rating: 4.7,
    reviews_count: 42,
    description: 'Seamlessly blend multiple colors of light simultaneously in a single LED strip. Colors flow naturally together, casting a gradient of light against your wall for dynamic entertainment sync.',
    images: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Length: '2 Meters (Extendable up to 10M)',
      ColorOutput: '16 Million Gradient Colors',
      Protocol: 'Zigbee & Bluetooth Smart Mesh'
    }
  },
  {
    name: 'Sony WH-CH720N Lightweight Wireless Noise Canceling Headphones',
    slug: 'sony-wh-ch720n-wireless-headphones',
    categorySlug: 'audio-sound',
    brandSlug: 'sony',
    price: 12432,
    compare_price: 15036,
    stock: 42,
    featured: 0,
    rating: 4.6,
    reviews_count: 95,
    description: 'Sony lightest wireless noise-canceling headband ever (only 192g). Dual Noise Sensor technology and Integrated Processor V1 let you tailor sound exactly how you like it with 35-hour battery.',
    images: [
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Weight: '192 grams ultra-lightweight',
      Battery: '35 hours with ANC enabled',
      Multipoint: 'Connects to two Bluetooth devices simultaneously'
    }
  },
  {
    name: 'Bellroy Transit Backpack 28L Water-Resistant Laptop Pack',
    slug: 'bellroy-transit-backpack-28l',
    categorySlug: 'smart-accessories',
    brandSlug: 'nike',
    price: 20076,
    compare_price: 22596,
    stock: 19,
    featured: 0,
    rating: 4.8,
    reviews_count: 61,
    description: 'A spacious everyday carry pack that handles the office, weekend getaways, and air travel. Separate 16-inch laptop compartment with external access and quick-stow passport pocket.',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Volume: '28 Liters',
      Material: 'Durable water-resistant woven fabric made from recycled bottles',
      LaptopSize: 'Holds up to 16-inch MacBook Pro'
    }
  },
  {
    name: 'Nike Club Fleece Sportswear Urban Joggers Pant',
    slug: 'nike-club-fleece-joggers',
    categorySlug: 'fashion-apparel',
    brandSlug: 'nike',
    price: 5460,
    compare_price: 6300,
    stock: 60,
    featured: 0,
    rating: 4.7,
    reviews_count: 104,
    description: 'A wardrobe staple, the Nike Club Fleece Joggers combine classic style with the soft comfort of brushed-back fleece for an elevated everyday street look.',
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Fabric: '80% Cotton, 20% Polyester Brushed Fleece',
      Cuffs: 'Ribbed ankle cuffs let you show off your sneakers',
      Fit: 'Standard taper fit'
    }
  },
  {
    name: 'Samsung Galaxy S24 Ultra 5G Titanium 256GB',
    slug: 'samsung-galaxy-s24-ultra-5g',
    categorySlug: 'electronics',
    brandSlug: 'samsung',
    price: 109999,
    compare_price: 129999,
    stock: 20,
    featured: 1,
    rating: 4.9,
    reviews_count: 134,
    description: 'Galaxy AI is here. Epic titanium exterior, built-in S Pen, 200MP pro-grade camera with Nightography zoom, and Snapdragon 8 Gen 3 performance.',
    images: [
      'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Display: '6.8-inch Dynamic AMOLED 2X 120Hz',
      Camera: '200MP Wide + 50MP Periscope Telephoto',
      Battery: '5000 mAh with 45W Fast Charging'
    }
  },
  {
    name: 'Apple AirPods Pro (2nd Gen) USB-C MagSafe',
    slug: 'apple-airpods-pro-2nd-gen-usbc',
    categorySlug: 'audio-sound',
    brandSlug: 'apple',
    price: 21900,
    compare_price: 24900,
    stock: 48,
    featured: 1,
    rating: 4.9,
    reviews_count: 215,
    description: 'Up to 2x more Active Noise Cancellation powered by the Apple H2 chip, Adaptive Transparency, Personalized Spatial Audio, and MagSafe Charging Case with USB-C.',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Chip: 'Apple H2 Headphone Chip',
      Battery: 'Up to 6 hrs listening (30 hrs with case)',
      WaterResistance: 'IP54 dust, sweat, and water resistant'
    }
  },
  {
    name: 'Logitech G Pro X Superlight 2 Wireless Gaming Mouse',
    slug: 'logitech-g-pro-x-superlight-2',
    categorySlug: 'electronics',
    brandSlug: 'logitech',
    price: 13495,
    compare_price: 15995,
    stock: 30,
    featured: 0,
    rating: 4.8,
    reviews_count: 79,
    description: '60g ultra-lightweight esports gaming mouse with LIGHTFORCE hybrid optical-mechanical switches, HERO 2 32K sensor, and up to 95 hours of battery life.',
    images: [
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Weight: '60 grams',
      Sensor: 'HERO 2 up to 32,000 DPI',
      PollingRate: 'Up to 4000 Hz LIGHTSPEED Wireless'
    }
  },
  {
    name: "Levi's Classic Trucker Denim Jacket",
    slug: 'levis-classic-trucker-denim-jacket',
    categorySlug: 'fashion-apparel',
    brandSlug: 'levis',
    price: 5499,
    compare_price: 6999,
    stock: 40,
    featured: 0,
    rating: 4.7,
    reviews_count: 63,
    description: 'The original jean jacket since 1967. Built with durable 100% cotton denim, classic point collar, and signature metal shank buttons that age with character.',
    images: [
      'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Material: '100% Cotton Non-Stretch Denim',
      Fit: 'Standard Classic Fit',
      Pockets: '2 buttoned chest pockets, 2 welt hand pockets'
    }
  },
  {
    name: 'Puma Velocity Nitro 3 Running Shoes',
    slug: 'puma-velocity-nitro-3-running-shoes',
    categorySlug: 'footwear',
    brandSlug: 'puma',
    price: 8999,
    compare_price: 10999,
    stock: 34,
    featured: 0,
    rating: 4.7,
    reviews_count: 58,
    description: 'Engineered with NITRO foam for effortless responsiveness and PUMAGRIP outsole for multi-surface traction on daily road runs.',
    images: [
      'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Midsole: 'NITRO Advanced Nitrogen-Infused Foam',
      Outsole: 'PUMAGRIP High-Traction Rubber',
      Drop: '10mm heel-to-toe'
    }
  },
  {
    name: 'Dyson Purifier Cool Formaldehyde Air Purifier',
    slug: 'dyson-purifier-cool-formaldehyde',
    categorySlug: 'home-living',
    brandSlug: 'dyson',
    price: 49900,
    compare_price: 56900,
    stock: 10,
    featured: 1,
    rating: 4.8,
    reviews_count: 44,
    description: 'Automatically senses, captures, and traps 99.95% of ultrafine particles and allergens with HEPA H13 filtration while projecting purified cooling airflow.',
    images: [
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Filtration: '360° Sealed HEPA H13 + Activated Carbon',
      Oscillation: '350° adjustable oscillation',
      SmartControl: 'MyDyson App, Alexa & Siri compatible'
    }
  },
  {
    name: 'Nespresso Aeroccino 4 Milk Frother & Espresso Bundle',
    slug: 'nespresso-aeroccino-4-bundle',
    categorySlug: 'home-living',
    brandSlug: 'nespresso',
    price: 8490,
    compare_price: 9990,
    stock: 25,
    featured: 0,
    rating: 4.8,
    reviews_count: 37,
    description: 'Create cafe-style cappuccinos and lattes at home with four effortless froth styles—cold foam, warm milk, airy foam, and dense microfoam.',
    images: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Modes: '4 one-touch milk preparation modes',
      Capacity: '120 ml milk foam / 240 ml hot milk',
      Care: 'Dishwasher safe stainless steel jug'
    }
  },
  {
    name: 'Canon PIXMA MegaTank Wireless All-in-One Printer',
    slug: 'canon-pixma-megatank-wireless',
    categorySlug: 'electronics',
    brandSlug: 'canon',
    price: 16499,
    compare_price: 19499,
    stock: 18,
    featured: 0,
    rating: 4.6,
    reviews_count: 49,
    description: 'Ultra-low-cost high-volume wireless printing, scanning, and copying with refillable ink tanks delivering up to 6,000 black and 7,700 color pages.',
    images: [
      'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1519638399535-1b036603ac77?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Functions: 'Print, Scan, Copy (Wi-Fi & AirPrint)',
      Yield: 'Up to 6,000 Black / 7,700 Color pages',
      Display: '1.35-inch Square LCD'
    }
  },
  {
    name: 'Adidas Essentials 3-Stripes Track Jacket',
    slug: 'adidas-essentials-3-stripes-track-jacket',
    categorySlug: 'fashion-apparel',
    brandSlug: 'adidas',
    price: 4299,
    compare_price: 5499,
    stock: 52,
    featured: 0,
    rating: 4.7,
    reviews_count: 66,
    description: 'Sporty everyday track jacket featuring iconic 3-Stripes down the sleeves, stand-up collar, and 100% recycled tricot fabric for breathable comfort.',
    images: [
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Material: '100% Recycled Polyester Tricot',
      Closure: 'Full zip with ribbed stand-up collar',
      Pockets: 'Side zip pockets'
    }
  },
  {
    name: 'Samsung T7 Shield 2TB Rugged Portable SSD',
    slug: 'samsung-t7-shield-2tb-ssd',
    categorySlug: 'smart-accessories',
    brandSlug: 'samsung',
    price: 15999,
    compare_price: 18999,
    stock: 30,
    featured: 0,
    rating: 4.9,
    reviews_count: 118,
    description: 'IP65 water and dust resistant portable SSD with 3-meter drop protection and blazing 1,050 MB/s read speeds over USB 3.2 Gen 2.',
    images: [
      'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&auto=format&fit=crop&q=80'
    ],
    specifications: {
      Capacity: '2TB NVMe SSD',
      Speed: 'Up to 1,050 MB/s Read / 1,000 MB/s Write',
      Durability: 'IP65 Water & Dust Resistant'
    }
  }
];

export const couponsData = [
  { code: 'WELCOME20', discount_type: 'percentage', discount_value: 20, min_purchase: 4200 },
  { code: 'FLASHSALE', discount_type: 'percentage', discount_value: 15, min_purchase: 8400 },
  { code: 'SAVE10', discount_type: 'fixed', discount_value: 840, min_purchase: 3360 },
  { code: 'SUPER50', discount_type: 'fixed', discount_value: 4200, min_purchase: 21000 }
];
