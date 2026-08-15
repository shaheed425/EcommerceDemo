export const STORE_SETTINGS = {
  storeName: "Vogue & Co.",
  tagline: "Curated Luxury Fashion & Direct WhatsApp Ordering",
  whatsappNumber: "918590315711",
  whatsappDisplayNumber: "+91 8590315711",
  currencySymbol: "₹",
  freeShippingMinAmount: 999,
  contactEmail: "support@vogueandco.com",
  instagram: "@vogue.and.co",
};

export const CATEGORIES = [
  {
    id: "all",
    name: "All Items",
    icon: "LayoutGrid",
    description: "Browse our entire boutique collection"
  },
  {
    id: "clothing",
    name: "Clothing",
    icon: "Shirt",
    description: "Premium outerwear, tailored coats & streetwear",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "bags",
    name: "Bags & Leather",
    icon: "ShoppingBag",
    description: "Handcrafted leather handbags, totes & backpacks",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "accessories",
    name: "Watches & Accessories",
    icon: "Watch",
    description: "Designer watches, sunglasses, and wallets",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "footwear",
    name: "Footwear",
    icon: "Footprints",
    description: "Luxury sneakers, leather boots, and loafers",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80"
  }
];

export const PRODUCTS = [
  {
    id: "prod-101",
    name: "Classic Double-Breasted Trench Coat",
    slug: "classic-double-breasted-trench-coat",
    brand: "Vogue Atelier",
    category: "clothing",
    price: 3499,
    originalPrice: 4999,
    rating: 4.9,
    reviewCount: 38,
    isBestSeller: true,
    isNewArrival: false,
    codEnabled: true,
    inStock: true,
    stockCount: 14,
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Beige", "Black", "Camel"],
    description: "A signature double-breasted trench coat constructed from heavy water-resistant gabardine cotton. Features storm flaps, waist buckle belt, and silk-blend interior lining.",
    specifications: {
      Material: "100% Water-Resistant Cotton Gabardine",
      Lining: "Viscose Silk Blend",
      Closure: "Horn Buttons & Waist Belt",
      Care: "Dry Clean Only"
    }
  },
  {
    id: "prod-102",
    name: "Handcrafted Designer Leather Handbag",
    slug: "handcrafted-designer-leather-handbag",
    brand: "Luxe Craft",
    category: "bags",
    price: 4299,
    originalPrice: 6500,
    rating: 4.95,
    reviewCount: 52,
    isBestSeller: true,
    isNewArrival: true,
    codEnabled: true,
    inStock: true,
    stockCount: 8,
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["Standard"],
    colors: ["Tan Leather", "Noir Black", "Burgundy"],
    description: "Handmade full-grain Italian leather shoulder bag finished with brushed gold hardware. Features dual interior compartments, zippered central pocket, and adjustable shoulder strap.",
    specifications: {
      Material: "Full-Grain Italian Calfskin Leather",
      Hardware: "Brushed Solid Brass",
      Dimensions: "30 cm x 22 cm x 12 cm",
      Origin: "Handcrafted in Florence"
    }
  },
  {
    id: "prod-103",
    name: "Ultra-Thin Minimalist Sapphire Gold Watch",
    slug: "ultra-thin-minimalist-sapphire-gold-watch",
    brand: "Chrono Elegance",
    category: "accessories",
    price: 2899,
    originalPrice: 3999,
    rating: 4.85,
    reviewCount: 29,
    isBestSeller: false,
    isNewArrival: true,
    codEnabled: true,
    inStock: true,
    stockCount: 22,
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["40mm", "36mm"],
    colors: ["Rose Gold", "Yellow Gold", "Silver Mesh"],
    description: "Ultra-thin 6mm case watch housing a precision Japanese quartz movement. Protected by anti-reflective scratchproof sapphire crystal glass and quick-release stainless steel mesh band.",
    specifications: {
      Movement: "Japanese Quartz Movement",
      Case: "316L Stainless Steel PVD Gold",
      Glass: "Anti-Scratch Sapphire Crystal",
      WaterResistance: "3 ATM (30 meters)"
    }
  },
  {
    id: "prod-104",
    name: "Modern Urban Leather Sneakers",
    slug: "modern-urban-leather-sneakers",
    brand: "Aero Footwear",
    category: "footwear",
    price: 2499,
    originalPrice: 3499,
    rating: 4.78,
    reviewCount: 41,
    isBestSeller: true,
    isNewArrival: false,
    codEnabled: true,
    inStock: true,
    stockCount: 19,
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["7 UK", "8 UK", "9 UK", "10 UK"],
    colors: ["Crisp White", "Monochrome Grey", "Midnight Black"],
    description: "Clean aesthetic low-top sneakers crafted from soft Napa leather with cushioned memory foam insoles and lightweight shock-absorbing vulcanized rubber soles.",
    specifications: {
      Upper: "Genuine Napa Calfskin",
      Insole: "Dual-Density Memory Foam",
      Sole: "Vulcanized Non-Slip Rubber",
      Style: "Minimalist Low-Top"
    }
  },
  {
    id: "prod-105",
    name: "Polarized Titanium Frame Sunglasses",
    slug: "polarized-titanium-frame-sunglasses",
    brand: "Optics Studio",
    category: "accessories",
    price: 1899,
    originalPrice: 2699,
    rating: 4.9,
    reviewCount: 18,
    isBestSeller: false,
    isNewArrival: true,
    codEnabled: true,
    inStock: true,
    stockCount: 15,
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["One Size"],
    colors: ["Matte Black", "Gunmetal Gray", "Gold Frame"],
    description: "Featherlight titanium alloy square sunglasses equipped with UV400 TAC polarized lenses, hydrophobic coating, and spring-loaded hinges.",
    specifications: {
      Frame: "Ultra-Light Aerospace Titanium",
      Lenses: "TAC HD Polarized UV400",
      Weight: "18 grams",
      Includes: "Hard Leather Case & Microfiber Cloth"
    }
  },
  {
    id: "prod-106",
    name: "Over-Sized Heavyweight Hoodie",
    slug: "oversized-heavyweight-hoodie",
    brand: "Vogue Streetwear",
    category: "clothing",
    price: 1999,
    originalPrice: 2899,
    rating: 4.8,
    reviewCount: 63,
    isBestSeller: true,
    isNewArrival: false,
    codEnabled: true,
    inStock: true,
    stockCount: 25,
    images: [
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Oatmeal Beige", "Charcoal", "Sage Green"],
    description: "450 GSM French terry cotton fleece hoodie with drop-shoulder silhouette, double-lined deep hood, and seamless kangaroo pocket.",
    specifications: {
      Fabric: "100% Organic Heavyweight Cotton (450 GSM)",
      Fit: "Relaxed Boxy Fit",
      Details: "Ribbed Cuffs & Hem",
      Care: "Machine Wash Cold"
    }
  },
  {
    id: "prod-107",
    name: "Executive Bifold RFID Leather Wallet",
    slug: "executive-bifold-rfid-leather-wallet",
    brand: "Luxe Craft",
    category: "accessories",
    price: 1299,
    originalPrice: 1999,
    rating: 4.92,
    reviewCount: 34,
    isBestSeller: false,
    isNewArrival: false,
    codEnabled: true,
    inStock: true,
    stockCount: 30,
    images: [
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["Slim Compact"],
    colors: ["Espresso Brown", "Midnight Black", "Navy Blue"],
    description: "Slim genuine leather wallet engineered with military-grade RFID blocking technology to safeguard your cards. Features 8 card slots, quick-access ID window, and dual bill compartments.",
    specifications: {
      Material: "Top-Grain Cowhide Leather",
      Security: "13.56 MHz RFID Blocking Foil",
      Capacity: "8 Cards + Cash + ID Slot",
      Dimensions: "11 cm x 8.5 cm x 1.5 cm"
    }
  },
  {
    id: "prod-108",
    name: "Vintage Chelsea Leather Boots",
    slug: "vintage-chelsea-leather-boots",
    brand: "Aero Footwear",
    category: "footwear",
    price: 3899,
    originalPrice: 5299,
    rating: 4.88,
    reviewCount: 27,
    isBestSeller: false,
    isNewArrival: true,
    codEnabled: true,
    inStock: true,
    stockCount: 11,
    images: [
      "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=800&q=80"
    ],
    sizes: ["7 UK", "8 UK", "9 UK", "10 UK"],
    colors: ["Cognac Brown", "Deep Mahogany", "Onyx Black"],
    description: "Timeless Chelsea ankle boots with hand-burnished leather finish, elastic side goring, back pull tab, and durable Goodyear welted leather soles.",
    specifications: {
      Upper: "Hand-Burnished Bovine Leather",
      Construction: "Goodyear Welted",
      Sole: "Stacked Leather Heel with Rubber Grip",
      Lining: "Breathable Leather"
    }
  }
];
