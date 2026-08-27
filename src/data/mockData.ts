import { CategoryItem, Product, Reel, Review } from '../types';

export const PAKISTAN_CITIES = [
  "Khushab",
  "Jauharabad",
  "Lahore",
  "Karachi",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
  "Peshawar",
  "Quetta",
  "Sialkot",
  "Gujranwala",
  "Sargodha",
  "Bahawalpur",
  "Sahiwal",
  "Gujrat",
  "Mianwali",
  "Bhakkar",
  "Sheikhupura",
  "Rahim Yar Khan",
  "Jhang",
  "Kasur",
  "Dera Ghazi Khan",
  "Abbottabad",
  "Mirpur (AJK)",
  "Muzaffarabad",
  "Sukkur",
  "Hyderabad",
  "Larkana",
  "Mardan",
  "Swat",
  "Other City"
];

export const CATEGORIES: CategoryItem[] = [
  {
    id: "mics",
    name: "Microphones",
    slug: "microphones",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=600&q=80",
    itemCount: 24,
    featuredBrands: ["Boya", "Maono", "K8/K9 Wireless", "Hollyland", "Rode Clone"],
    subcategories: ["Wireless Collar Mics", "USB Podcast Microphones", "Shotgun Mics", "Type-C / iPhone Mics"]
  },
  {
    id: "tripods",
    name: "Tripods & Gimbals",
    slug: "tripods-gimbals",
    image: "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&w=600&q=80",
    itemCount: 32,
    featuredBrands: ["Jmary", "Yunteng", "Zhiyun", "Apexel", "Hohem"],
    subcategories: ["Professional Aluminum Tripods", "Mobile Vlog Tripods", "3-Axis Gimbal Stabilizers", "Monopods"]
  },
  {
    id: "lighting",
    name: "Studio & Ring Lights",
    slug: "lighting",
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=600&q=80",
    itemCount: 18,
    featuredBrands: ["Godox", "Ulanzi", "Simpex", "Yidoblo", "RGB Pro"],
    subcategories: ["10/12/18-inch Ring Lights", "RGB Pocket Video Lights", "Softbox Studio Kits", "Key Lights"]
  },
  {
    id: "cables",
    name: "Cables & Fast Chargers",
    slug: "cables-chargers",
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80",
    itemCount: 45,
    featuredBrands: ["Ronin", "Anker", "Baseus", "LDNIO", "Joyroom"],
    subcategories: ["65W/100W PD Fast Cables", "GaN Turbo Wall Chargers", "OTG Converters", "Braided Long Wire"]
  },
  {
    id: "holders",
    name: "Car & Desk Holders",
    slug: "holders-mounts",
    image: "https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=600&q=80",
    itemCount: 29,
    featuredBrands: ["Baseus", "Joyroom", "Yesido", "Hoco"],
    subcategories: ["Magnetic MagSafe Mounts", "Auto-Clamping Car Mounts", "Overhead Desktop Arm", "Bicycle Holders"]
  },
  {
    id: "gadgets",
    name: "Smart Gadgets & Audio",
    slug: "smart-gadgets",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    itemCount: 38,
    featuredBrands: ["Ronin", "Audionic", "Soundpeats", "Lenovo", "Haylou"],
    subcategories: ["ANC Wireless Earbuds", "Smart Watches", "Bluetooth Speakers", "Selfie Sticks with Remote"]
  }
];

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    title: "Boya BY-V20 Dual Wireless Microphone Type-C & iPhone Noise Reduction Mic",
    brand: "Boya",
    category: "Microphones",
    subcategory: "Wireless Collar Mics",
    price: 3499,
    originalPrice: 4999,
    discountPercentage: 30,
    rating: 5,
    reviewsCount: 142,
    images: [
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=800&q=80"
    ],
    inStock: true,
    stockCount: 23,
    badge: "20% OFF",
    isBestSeller: true,
    description: "Original Boya BY-V20 2-Person Wireless Microphone system with crystal-clear 48kHz audio clarity, AI active noise cancellation, and plug-and-play seamless recording for TikTok, YouTube, Reels and Interviews.",
    features: [
      "Ultra-compact & lightweight (9g per transmitter)",
      "Dual transmitter set with 1 Type-C receiver & Lightning adapter",
      "One-click Noise Cancellation button with LED indicator",
      "Up to 9 hours continuous operation with fast charging port",
      "50m stable obstacle-free transmission range"
    ],
    specs: {
      "Transmission Type": "2.4GHz Digital Frequency",
      "Polar Pattern": "Omnidirectional",
      "Frequency Response": "20Hz-16kHz",
      "Battery Life": "Approx 9 Hours",
      "Compatibility": "Android Type-C, iPhone 15/16, Tablets, PC"
    }
  },
  {
    id: "prod-2",
    title: "Jmary KP-2264 Heavy Duty Professional Camera & Mobile Tripod Stand (6ft)",
    brand: "Jmary",
    category: "Tripods & Gimbals",
    subcategory: "Professional Aluminum Tripods",
    price: 3850,
    originalPrice: 5500,
    discountPercentage: 30,
    rating: 5,
    reviewsCount: 218,
    images: [
      "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80"
    ],
    inStock: true,
    stockCount: 17,
    badge: "30% OFF",
    isBestSeller: true,
    description: "The most popular heavy-duty tripod in Pakistan! Built with durable aviation-grade aluminum alloy, 3-way fluid pan head for smooth 360 degree panoramic video shooting, and quick release plate with mobile holder included.",
    features: [
      "Maximum Height: 176.5cm (5.8 Feet / ~6ft)",
      "Supports DSLRs, Ring Lights, Smart Phones & Projectors up to 4kg",
      "Smooth 3-Way Fluid Head with quick leveling bubble",
      "Comes with padded carrying bag + premium 360 mobile clip",
      "Flip lock leg system for rapid setup"
    ],
    specs: {
      "Material": "Reinforced Aluminum Alloy",
      "Max Load Capacity": "4.0 KG",
      "Folded Length": "57 cm",
      "Weight": "1.35 KG",
      "Head Type": "3-Way Pan Head with Bubble Level"
    }
  },
  {
    id: "prod-3",
    title: "Maono AU-PM421 Professional USB Studio Cardioid Condenser Podcasting Mic",
    brand: "Maono",
    category: "Microphones",
    subcategory: "USB Podcast Microphones",
    price: 6800,
    originalPrice: 8999,
    discountPercentage: 24,
    rating: 5,
    reviewsCount: 95,
    images: [
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=800&q=80"
    ],
    inStock: true,
    stockCount: 8,
    badge: "24% OFF",
    isBestSeller: true,
    description: "Professional Studio Grade 192kHz/24bit sampling rate condenser mic with one-touch capacitive mute button and touch gain knob. Perfect for streaming, podcasting, gaming, voiceover and studio vocal recording.",
    features: [
      "Touch-key Mute with dual-color LED status indicator",
      "High resolution 192kHz/24bit professional sound chipset",
      "16mm large electret condenser transducer",
      "Heavy duty boom scissor arm, pop filter & shock mount included",
      "Plug & Play for Windows, Mac, PS4/PS5"
    ],
    specs: {
      "Sampling Rate": "192kHz / 24bit",
      "Capsule": "16mm Condenser",
      "Polar Pattern": "Cardioid",
      "Connection": "USB-A to USB-B 2.5m Cable",
      "Mute": "Touch Mute Key"
    }
  },
  {
    id: "prod-4",
    title: "18-inch RGB Professional Ring Light Kit with 7ft Stand & 3 Mobile Holders",
    brand: "RGB Pro",
    category: "Lighting",
    subcategory: "10/12/18-inch Ring Lights",
    price: 4950,
    originalPrice: 6999,
    discountPercentage: 29,
    rating: 5,
    reviewsCount: 167,
    images: [
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80"
    ],
    inStock: true,
    stockCount: 15,
    badge: "29% OFF",
    isBestSeller: true,
    description: "Giant 18-inch multi-color RGB ring light designed for makeup artists, beauty salons, TikTokers, YouTubers and professional studio creators. Features 26 dynamic RGB modes + warm/natural/white daylight temperatures with dual wireless remotes.",
    features: [
      "18-inch Outer Diameter with 480 high CRI LED beads",
      "Full spectrum RGB color modes + 3000K-6500K color temperatures",
      "Includes 3 flexible 360-degree phone holders for multi-device streaming",
      "USB charging port on back to charge your phone while streaming",
      "Heavy duty 2.1m (7 feet) metal light stand included"
    ],
    specs: {
      "Diameter": "18 Inch / 45cm",
      "Power Output": "65W",
      "Color Temp": "3000K - 6500K + Full RGB spectrum",
      "Stand Height": "7 Feet Metal Extendable Stand",
      "Control": "Infrared Remote & On-board Touch Dials"
    }
  },
  {
    id: "prod-5",
    title: "Ronin R-740 65W GaN Super Fast Charger with Dual Type-C & USB-A Ports",
    brand: "Ronin",
    category: "Cables & Fast Chargers",
    subcategory: "GaN Turbo Wall Chargers",
    price: 3200,
    originalPrice: 4200,
    discountPercentage: 24,
    rating: 5,
    reviewsCount: 184,
    images: [
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
    ],
    inStock: true,
    stockCount: 30,
    badge: "24% OFF",
    isBestSeller: true,
    description: "Next-generation Gallium Nitride (GaN) 65W ultra-compact supercharger. Charges MacBook Pro, iPhone 15/16, Samsung Galaxy S24 Ultra, Xiaomi and laptops at full maximum PD speed with smart safety temperature sensors.",
    features: [
      "65W Power Delivery 3.0 & Quick Charge 4+ fast charging",
      "GaN III Tech: 50% smaller size with less heat generation",
      "3 Ports: 2x Type-C (65W) + 1x USB-A (30W)",
      "Charges iPhone 15 to 60% in just 25 minutes",
      "Over-voltage, surge & short circuit protection"
    ],
    specs: {
      "Total Wattage": "65W Max",
      "Technology": "GaN Fast Power IC",
      "Input": "AC 100-240V, 50/60Hz",
      "Output Type-C 1/2": "5V/3A, 9V/3A, 12V/3A, 15V/3A, 20V/3.25A",
      "Warranty": "1 Year Official Ronin Warranty"
    }
  },
  {
    id: "prod-6",
    title: "Baseus MagSafe 15W Wireless Magnetic Car Mount Holder & Air Vent Clip",
    brand: "Baseus",
    category: "Car & Desk Holders",
    subcategory: "Magnetic MagSafe Mounts",
    price: 2750,
    originalPrice: 3800,
    discountPercentage: 28,
    rating: 5,
    reviewsCount: 112,
    images: [
      "https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&w=800&q=80"
    ],
    inStock: true,
    stockCount: 22,
    badge: "28% OFF",
    isBestSeller: true,
    description: "Premium aircraft aluminum magnetic car holder with Qi 15W fast wireless charging for iPhone 12/13/14/15/16 and MagSafe-compatible cases. Built with 16 strong N52 neodymium magnets for zero vibrations on Pakistani roads.",
    features: [
      "16 Super-strong N52 Magnets with 1.8kg holding force",
      "15W Qi Fast Wireless inductive charging coil with LED ring",
      "Upgraded steel hook air-vent clamp that never slips",
      "360-degree ball joint for landscape GPS or portrait calls",
      "Includes magnetic ring sticker for non-MagSafe phones"
    ],
    specs: {
      "Material": "Anodized Aluminum + Tempered Glass",
      "Wireless Output": "5W / 7.5W / 10W / 15W Max",
      "Mounting Type": "Upgraded Spiral Air Vent Hook",
      "Compatibility": "All Smartphones with Qi / MagSafe",
      "Weight": "118g"
    }
  },
  {
    id: "prod-7",
    title: "Hohem iSteady Mobile+ 3-Axis Handheld Smartphone Gimbal Stabilizer",
    brand: "Hohem",
    category: "Tripods & Gimbals",
    subcategory: "3-Axis Gimbal Stabilizers",
    price: 13500,
    originalPrice: 17500,
    discountPercentage: 23,
    rating: 5,
    reviewsCount: 78,
    images: [
      "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80"
    ],
    inStock: true,
    stockCount: 6,
    badge: "23% OFF",
    isBestSeller: true,
    description: "Cinematic anti-shake 3-axis gimbal stabilizer. Create ultra-smooth cinematic footage, Inception 600-degree auto rotation, AI Face/Object tracking, and timelapse videos directly from your iPhone or Android phone.",
    features: [
      "iSteady 7.0 Anti-shake Stabilization Algorithm",
      "600° Pan Inception Mode for breathtaking barrel roll shots",
      "13 Hours Long Battery Life with reverse phone charging capability",
      "Sport Mode & Quick Switch between Horizontal / Vertical portrait video",
      "Hohem Joy App with one-click cinematic video templates"
    ],
    specs: {
      "Payload": "280g (supports iPhone Pro Max & Galaxy Ultra)",
      "Battery": "3600mAh (Up to 13 Hours Runtime)",
      "Pan Rotation": "600°",
      "Roll Rotation": "320°",
      "Tilt Rotation": "320°"
    }
  },
  {
    id: "prod-8",
    title: "Ronin R-520 True Wireless ANC Earbuds with 40H Playtime & Low Latency Gaming",
    brand: "Ronin",
    category: "Smart Gadgets & Audio",
    subcategory: "ANC Wireless Earbuds",
    price: 4450,
    originalPrice: 5999,
    discountPercentage: 26,
    rating: 5,
    reviewsCount: 139,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&w=800&q=80"
    ],
    inStock: true,
    stockCount: 19,
    badge: "26% OFF",
    isBestSeller: true,
    description: "Active Noise Cancelling (ANC) True Wireless Earbuds tuned with 13mm heavy bass drivers, 4-Mic ENC for crystal-clear call quality in outdoor traffic, and 45ms ultra-low latency dedicated gaming mode.",
    features: [
      "-32dB Active Noise Cancellation + Transparency Mode",
      "Quad-Mic ENC (Environmental Noise Cancellation) for clean calls",
      "Total 40 Hours Playback time with digital battery display case",
      "Bluetooth 5.3 instant connection with touch gestures",
      "IPX5 Sweat and splash waterproof for gym & rain"
    ],
    specs: {
      "Bluetooth Version": "V5.3",
      "Driver Size": "13mm Dynamic Titanium Diaphragm",
      "Battery Playtime": "8 Hours (Earbuds) + 32 Hours (Charging Case)",
      "Charging Port": "Type-C Fast Charging",
      "Water Resistance": "IPX5"
    }
  }
];

export const REELS: Reel[] = [
  {
    id: "reel-1",
    title: "Boya BY-V20 Outdoor Sound Test in Traffic! 🎤 Best Budget Mic in Pakistan",
    views: "184.2K",
    likes: "14.8K",
    duration: "0:45",
    thumbnail: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=600&q=80",
    productTitle: "Boya BY-V20 Wireless Mic",
    productPrice: 3499,
    productId: "prod-1"
  },
  {
    id: "reel-2",
    title: "Jmary KP-2264 6ft Tripod Stress Test! 📱 Heavy Aluminum Quality",
    views: "96.5K",
    likes: "8.2K",
    duration: "0:38",
    thumbnail: "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&w=600&q=80",
    productTitle: "Jmary KP-2264 6ft Tripod",
    productPrice: 3850,
    productId: "prod-2"
  },
  {
    id: "reel-3",
    title: "18-inch RGB Ring Light 26 Color Modes Unboxing & Studio Setup 💡",
    views: "210.4K",
    likes: "21.6K",
    duration: "0:52",
    thumbnail: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=600&q=80",
    productTitle: "18-inch RGB Ring Light Kit",
    productPrice: 4950,
    productId: "prod-4"
  },
  {
    id: "reel-4",
    title: "Ronin 65W GaN Charger 0 to 80% Speed Test in 25 Minutes ⚡",
    views: "142.1K",
    likes: "11.4K",
    duration: "0:40",
    thumbnail: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80",
    productTitle: "Ronin 65W GaN Charger",
    productPrice: 3200,
    productId: "prod-5"
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    author: "Muhammad Hamza",
    city: "Lahore",
    rating: 5,
    date: "2 days ago",
    verifiedPurchase: true,
    comment: "Boya mic ki sound quality kamaal hai! CM Shop se 2nd time order kiya hai. Delivery bht fast thi Lahore mein next day mil gaya. Advance 500 dia tha baqi COD.",
    commentUrdu: "ماشاءاللہ بہت زبردست پروڈکٹ ہے۔ اصل مال ہے اور پیکنگ بہترین تھی!",
    productName: "Boya BY-V20 Dual Wireless Microphone",
    productImage: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "rev-2",
    author: "Usman Tariq",
    city: "District Khushab",
    rating: 5,
    date: "4 days ago",
    verifiedPurchase: true,
    comment: "I did self-pickup directly from Khushab branch. Jmary 2264 tripod is 100% original, heavy duty metal. Staff was very cooperative. Highly recommended!",
    commentUrdu: "خوشاب میں اتنی معیاری دکان ہونا خوش آئند ہے۔ جے میری ٹرائی پوڈ انتہائی مضبوط ہے۔",
    productName: "Jmary KP-2264 Heavy Duty Tripod (6ft)",
    productImage: "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "rev-3",
    author: "Ayesha Malik",
    city: "Islamabad",
    rating: 5,
    date: "1 week ago",
    verifiedPurchase: true,
    comment: "Ordered 18 inch RGB Ring Light for my salon makeup videos. The brightness is super powerful and wireless remote makes it so easy. Best price in Pakistan compared to Daraz.",
    commentUrdu: "رنگ لائٹ بہت شاندار ہے، میک اپ ویڈیوز کے لیے پرفیکٹ رزلٹ ہے!",
    productName: "18-inch RGB Professional Ring Light Kit",
    productImage: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "rev-4",
    author: "Kamran Shah",
    city: "Karachi",
    rating: 5,
    date: "1 week ago",
    verifiedPurchase: true,
    comment: "Ronin 65W GaN charger charges my MacBook Air and iPhone 15 Pro together at lightning fast speed without any heating. Genuine product with official warranty.",
    commentUrdu: "کراچی میں 3 دن میں پارسل مل گیا۔ کوالٹی A1 ہے۔",
    productName: "Ronin R-740 65W GaN Super Fast Charger",
    productImage: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=200&q=80"
  }
];

export const HERO_SLIDES = [
  {
    id: 1,
    badge: "🔥 TOP SELLING IN PAKISTAN",
    title: "Pro Content Creator & Vlogging Gear",
    subtitle: "Upgrade your TikTok & YouTube audio with Boya & Maono wireless microphones at guaranteed lowest wholesale rates.",
    cta: "Shop Now",
    categoryFilter: "Microphones",
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=80",
    bgGradient: "from-zinc-900 via-neutral-900 to-black",
    highlightText: "Wireless Mics from Rs. 2,499"
  },
  {
    id: 2,
    badge: "📸 100% ORIGINAL JMARY",
    title: "Heavy Duty Tripods & 3-Axis Gimbals",
    subtitle: "Aviation-grade 6ft stands and fluid video heads for mobile creators, DSLR cameras & studio ring lights.",
    cta: "Explore Tripods",
    categoryFilter: "Tripods & Gimbals",
    image: "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&w=1200&q=80",
    bgGradient: "from-neutral-950 via-zinc-900 to-black",
    highlightText: "Heavy Stands with Carry Bag"
  },
  {
    id: 3,
    badge: "⚡ FAST CHARGING & AUDIO",
    title: "Ronin & Baseus Smart Accessories",
    subtitle: "65W GaN Fast Chargers, 40H ANC Earbuds & Ultra-Durable Braided Cables with Official Warranty.",
    cta: "View Collection",
    categoryFilter: "Cables & Fast Chargers",
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=1200&q=80",
    bgGradient: "from-stone-950 via-neutral-900 to-black",
    highlightText: "Same Day Dispatch Across Pakistan"
  }
];
