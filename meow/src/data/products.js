// Mock Products Data for MEOW TECH
// รูปสินค้าอยู่ที่ src/assets/products/
// ตั้งชื่อไฟล์ตาม id เช่น 1.png, 2.png, ... หรือชื่ออื่นที่ต้องการ

export const products = [
  // Laptops
  {
    id: 1,
    name: "ROG Strix SCAR 18",
    category: "laptops",
    subcategory: "gaming",
    price: 89900,
    originalPrice: 99900,
    image: "/src/assets/products/1.png",
    badge: "NEW",
    rating: 4.9,
    reviews: 156,
    specs: {
      processor: "Intel Core i9-14900HX",
      graphics: "NVIDIA RTX 4090",
      ram: "32GB DDR5",
      storage: "2TB NVMe SSD",
      display: "18\" QHD+ 240Hz"
    },
    description: "แล็ปท็อปเกมมิ่งระดับสูงสุด พร้อม ROG Nebula HDR Display และระบบระบายความร้อนขั้นเทพ",
    stock: 15
  },
  {
    id: 2,
    name: "ProArt Studiobook 16 OLED",
    category: "laptops",
    subcategory: "creator",
    price: 79900,
    originalPrice: 89900,
    image: "/src/assets/products/2.png",
    badge: "BEST SELLER",
    rating: 4.8,
    reviews: 89,
    specs: {
      processor: "Intel Core i9-13980HX",
      graphics: "NVIDIA RTX 4070",
      ram: "64GB DDR5",
      storage: "2TB NVMe SSD",
      display: "16\" 4K OLED"
    },
    description: "สร้างสรรค์ผลงานระดับมืออาชีพด้วยหน้าจอ OLED 4K และประสิทธิภาพสูงสุด",
    stock: 8
  },
  {
    id: 3,
    name: "ZenBook 14 OLED",
    category: "laptops",
    subcategory: "ultrabook",
    price: 42900,
    originalPrice: 49900,
    image: "/src/assets/products/3.png",
    badge: "HOT",
    rating: 4.7,
    reviews: 234,
    specs: {
      processor: "Intel Core Ultra 7",
      graphics: "Intel Arc Graphics",
      ram: "16GB LPDDR5X",
      storage: "1TB NVMe SSD",
      display: "14\" 2.8K OLED"
    },
    description: "บางเบาสุดพรีเมียม น้ำหนักเพียง 1.2kg พร้อมหน้าจอ OLED สวยคมชัด",
    stock: 25
  },
  {
    id: 4,
    name: "TUF Gaming A15",
    category: "laptops",
    subcategory: "gaming",
    price: 34900,
    originalPrice: 39900,
    image: "/src/assets/products/4.png",
    rating: 4.6,
    reviews: 456,
    specs: {
      processor: "AMD Ryzen 7 7735HS",
      graphics: "NVIDIA RTX 4060",
      ram: "16GB DDR5",
      storage: "512GB NVMe SSD",
      display: "15.6\" FHD 144Hz"
    },
    description: "เกมมิ่งแล็ปท็อปทนทานระดับทหาร ราคาคุ้มค่า",
    stock: 30
  },
  // Smartphones
  {
    id: 5,
    name: "ROG Phone 8 Pro",
    category: "smartphones",
    subcategory: "gaming",
    price: 39900,
    originalPrice: 44900,
    image: "/src/assets/products/5.png",
    badge: "NEW",
    rating: 4.9,
    reviews: 78,
    specs: {
      processor: "Snapdragon 8 Gen 3",
      ram: "16GB",
      storage: "512GB",
      display: "6.78\" AMOLED 165Hz",
      battery: "5500mAh"
    },
    description: "สมาร์ทโฟนเกมมิ่งที่ดีที่สุดในโลก พร้อมระบบระบายความร้อน AeroActive Cooler X",
    stock: 20
  },
  {
    id: 6,
    name: "Zenfone 11 Ultra",
    category: "smartphones",
    subcategory: "flagship",
    price: 29900,
    originalPrice: 34900,
    image: "/src/assets/products/6.png",
    badge: "HOT",
    rating: 4.7,
    reviews: 123,
    specs: {
      processor: "Snapdragon 8 Gen 3",
      ram: "12GB",
      storage: "256GB",
      display: "6.78\" LTPO AMOLED",
      battery: "5500mAh"
    },
    description: "กล้อง Gimbal 3.0 ถ่ายวิดีโอนิ่งสุดๆ พร้อม AI ที่ฉลาดขึ้น",
    stock: 35
  },
  // Components
  {
    id: 7,
    name: "ROG Strix RTX 4090 OC",
    category: "components",
    subcategory: "graphics-cards",
    price: 79900,
    originalPrice: 89900,
    image: "/src/assets/products/7.png",
    badge: "LIMITED",
    rating: 5.0,
    reviews: 67,
    specs: {
      memory: "24GB GDDR6X",
      boost: "2640 MHz",
      cooling: "3.5 Slot Design",
      power: "450W TDP"
    },
    description: "การ์ดจอที่แรงที่สุด พร้อมระบบระบายความร้อนขนาดใหญ่ 3.5 สล็อต",
    stock: 5
  },
  {
    id: 8,
    name: "ROG Maximus Z790 Hero",
    category: "components",
    subcategory: "motherboards",
    price: 29900,
    originalPrice: 34900,
    image: "/src/assets/products/8.png",
    badge: "BEST",
    rating: 4.9,
    reviews: 89,
    specs: {
      socket: "LGA 1700",
      chipset: "Intel Z790",
      memory: "DDR5 7800MHz+",
      pcie: "PCIe 5.0 x16"
    },
    description: "เมนบอร์ด Intel Gen 14 ระดับไฮเอนด์ สำหรับเกมเมอร์ตัวจริง",
    stock: 12
  },
  {
    id: 9,
    name: "ROG Thor 1200W Platinum II",
    category: "components",
    subcategory: "power-supply",
    price: 14900,
    originalPrice: 17900,
    image: "/src/assets/products/9.png",
    rating: 4.8,
    reviews: 156,
    specs: {
      wattage: "1200W",
      efficiency: "80+ Platinum",
      modular: "Full Modular",
      display: "OLED Power Display"
    },
    description: "พาวเวอร์ซัพพลายพร้อมหน้าจอ OLED แสดงการใช้พลังงานแบบเรียลไทม์",
    stock: 18
  },
  // Monitors
  {
    id: 10,
    name: "ROG Swift OLED PG49WCD",
    category: "monitors",
    subcategory: "gaming",
    price: 59900,
    originalPrice: 69900,
    image: "/src/assets/products/10.png",
    badge: "NEW",
    rating: 4.9,
    reviews: 34,
    specs: {
      size: "49\" Curved",
      resolution: "5120x1440 (32:9)",
      refresh: "240Hz",
      panel: "QD-OLED"
    },
    description: "จอ Ultrawide OLED สำหรับเกมมิ่งและทำงาน มุมโค้ง 1800R",
    stock: 7
  },
  {
    id: 11,
    name: "ProArt Display PA32UCG-K",
    category: "monitors",
    subcategory: "professional",
    price: 89900,
    originalPrice: 99900,
    image: "/src/assets/products/11.png",
    badge: "PRO",
    rating: 5.0,
    reviews: 23,
    specs: {
      size: "32\"",
      resolution: "4K UHD",
      refresh: "120Hz",
      panel: "Mini LED"
    },
    description: "จอมอนิเตอร์ระดับมืออาชีพ Calman Verified, HDR 1600",
    stock: 4
  },
  // Peripherals
  {
    id: 12,
    name: "ROG Azoth",
    category: "peripherals",
    subcategory: "keyboards",
    price: 8990,
    originalPrice: 9990,
    image: "/src/assets/products/12.png",
    badge: "HOT",
    rating: 4.8,
    reviews: 289,
    specs: {
      layout: "75% Wireless",
      switch: "ROG NX Red",
      connection: "Tri-mode",
      battery: "2000 Hours"
    },
    description: "คีย์บอร์ดเกมมิ่งไร้สายพร้อมหน้าจอ OLED และ Gasket Mount",
    stock: 40
  },
  {
    id: 13,
    name: "ROG Harpe Ace Aim Lab Edition",
    category: "peripherals",
    subcategory: "mice",
    price: 4990,
    originalPrice: 5990,
    image: "/src/assets/products/13.png",
    rating: 4.9,
    reviews: 178,
    specs: {
      sensor: "ROG AimPoint Pro 36K",
      weight: "54g",
      connection: "Tri-mode",
      battery: "90 Hours"
    },
    description: "เมาส์เกมมิ่งน้ำหนักเบาพัฒนาร่วมกับ Aim Lab สำหรับ FPS",
    stock: 55
  },
  {
    id: 14,
    name: "ROG Delta S",
    category: "peripherals",
    subcategory: "headsets",
    price: 6990,
    originalPrice: 7990,
    image: "/src/assets/products/14.png",
    rating: 4.7,
    reviews: 145,
    specs: {
      driver: "50mm ASUS Essence",
      audio: "Hi-Res Audio",
      connection: "USB-C / 3.5mm",
      weight: "310g"
    },
    description: "หูฟังเกมมิ่ง Hi-Res Audio พร้อม AI Noise Canceling Mic",
    stock: 28
  },
  // Networking
  {
    id: 15,
    name: "ROG Rapture GT-BE98",
    category: "networking",
    subcategory: "routers",
    price: 34900,
    originalPrice: 39900,
    image: "/src/assets/products/15.png",
    badge: "WiFi 7",
    rating: 4.9,
    reviews: 56,
    specs: {
      wifi: "WiFi 7 (BE)",
      speed: "25000 Mbps",
      ports: "10G + 2.5G",
      coverage: "6000 sq.ft"
    },
    description: "เราเตอร์ WiFi 7 เกมมิ่ง ความเร็วสูงสุด 25Gbps",
    stock: 10
  },
  {
    id: 16,
    name: "ZenWiFi BQ16 Pro",
    category: "networking",
    subcategory: "mesh",
    price: 29900,
    originalPrice: 34900,
    image: "/src/assets/products/16.png",
    rating: 4.8,
    reviews: 78,
    specs: {
      wifi: "WiFi 7 (BE)",
      speed: "30000 Mbps",
      units: "2-Pack",
      coverage: "10000 sq.ft"
    },
    description: "ระบบ Mesh WiFi 7 ครอบคลุมทั้งบ้าน การเชื่อมต่อไร้รอยต่อ",
    stock: 12
  },
  // เพิ่มสินค้าให้ครบ 5 ต่อหมวด
  { id: 17, name: "ExpertBook B9", category: "laptops", subcategory: "business", price: 54900, originalPrice: 59900, image: "/src/assets/products/ExpertBook B9.png", rating: 4.7, reviews: 89, specs: { processor: "Intel Core Ultra 7", graphics: "Intel Iris Xe", ram: "32GB", storage: "1TB SSD", display: "14\" FHD" }, description: "แล็ปท็อปสำหรับนักธุรกิจ น้ำหนักเบาเพียง 880g", stock: 15 },
  { id: 18, name: "ROG Phone 7", category: "smartphones", subcategory: "gaming", price: 29900, originalPrice: 34900, image: "/src/assets/products/ROG Phone 7.png", rating: 4.8, reviews: 145, specs: { processor: "Snapdragon 8 Gen 2", ram: "12GB", storage: "256GB", display: "6.78\" AMOLED 165Hz", battery: "6000mAh" }, description: "เกมมิ่งโฟนรุ่นก่อนหน้า ราคาคุ้มค่า", stock: 25 },
  { id: 19, name: "Zenfone 10", category: "smartphones", subcategory: "flagship", price: 24900, originalPrice: 29900, image: "/src/assets/products/Zenfone 10.png", rating: 4.6, reviews: 234, specs: { processor: "Snapdragon 8 Gen 2", ram: "8GB", storage: "256GB", display: "5.9\" AMOLED 144Hz", battery: "4300mAh" }, description: "สมาร์ทโฟนขนาดกะทัดรัด สเปคเรือธง", stock: 30 },
  { id: 20, name: "Zenfone Max Pro", category: "smartphones", subcategory: "mid-range", price: 9900, originalPrice: 12900, image: "/src/assets/products/Zenfone Max Pro.png", badge: "VALUE", rating: 4.4, reviews: 567, specs: { processor: "Snapdragon 680", ram: "6GB", storage: "128GB", display: "6.5\" IPS", battery: "5000mAh" }, description: "สมาร์ทโฟนแบตอึด ราคาประหยัด", stock: 50 },
  { id: 21, name: "ROG Ryujin III 360", category: "components", subcategory: "cooling", price: 12900, originalPrice: 14900, image: "/src/assets/products/ROG Ryujin III 360.png", badge: "NEW", rating: 4.9, reviews: 78, specs: { type: "AIO Liquid Cooler", size: "360mm", fans: "3x 120mm", display: "3.5\" LCD" }, description: "ระบบระบายความร้อนด้วยน้ำพร้อมหน้าจอ LCD", stock: 20 },
  { id: 22, name: "TUF Gaming RTX 4070 Super", category: "components", subcategory: "graphics-cards", price: 24900, originalPrice: 27900, image: "/src/assets/products/TUF Gaming RTX 4070 Super.png", rating: 4.8, reviews: 123, specs: { memory: "12GB GDDR6X", boost: "2550 MHz", cooling: "Dual Fan", power: "220W" }, description: "การ์ดจอสำหรับเกม 1440p ราคาคุ้มค่า", stock: 25 },
  { id: 23, name: "ROG Strix XG27AQ", category: "monitors", subcategory: "gaming", price: 18900, originalPrice: 21900, image: "/src/assets/products/ROG Strix XG27AQ.png", rating: 4.7, reviews: 189, specs: { size: "27\"", resolution: "2560x1440", refresh: "170Hz", panel: "IPS" }, description: "จอเกมมิ่ง 1440p 170Hz สำหรับ Competitive Gaming", stock: 30 },
  { id: 24, name: "ZenScreen MB16ACV", category: "monitors", subcategory: "portable", price: 12900, originalPrice: 14900, image: "/src/assets/products/ZenScreen MB16ACV.png", badge: "PORTABLE", rating: 4.6, reviews: 145, specs: { size: "15.6\"", resolution: "1920x1080", type: "USB-C", weight: "0.7kg" }, description: "จอพกพา USB-C ใช้งานได้ทุกที่", stock: 35 },
  { id: 25, name: "ProArt Display PA278QV", category: "monitors", subcategory: "professional", price: 14900, originalPrice: 17900, image: "/src/assets/products/ProArt Display PA278QV.png", rating: 4.8, reviews: 98, specs: { size: "27\"", resolution: "2560x1440", color: "sRGB 100%", panel: "IPS" }, description: "จอสำหรับงานกราฟิกและตัดต่อ", stock: 20 },
  { id: 26, name: "ROG Falchion Ace", category: "peripherals", subcategory: "keyboards", price: 5990, originalPrice: 6990, image: "/src/assets/products/ROG Falchion Ace.png", rating: 4.7, reviews: 234, specs: { layout: "65%", switch: "ROG NX Red", connection: "Wired", features: "Touch Panel" }, description: "คีย์บอร์ด 65% พร้อม Touch Panel ควบคุม", stock: 40 },
  { id: 27, name: "ROG Gladius III", category: "peripherals", subcategory: "mice", price: 2990, originalPrice: 3490, image: "/src/assets/products/ROG Gladius III.png", rating: 4.6, reviews: 312, specs: { sensor: "19000 DPI", weight: "89g", connection: "Wired", buttons: "6" }, description: "เมาส์เกมมิ่งสำหรับ FPS เซ็นเซอร์แม่นยำ", stock: 55 },
  { id: 28, name: "RT-AX86U Pro", category: "networking", subcategory: "routers", price: 8990, originalPrice: 9990, image: "/src/assets/products/RT-AX86U Pro.png", rating: 4.7, reviews: 234, specs: { wifi: "WiFi 6", speed: "5700 Mbps", ports: "2.5G", coverage: "3000 sq.ft" }, description: "เราเตอร์ WiFi 6 สำหรับบ้านขนาดกลาง", stock: 25 },
  { id: 29, name: "USB-AX56", category: "networking", subcategory: "adapters", price: 1990, originalPrice: 2490, image: "/src/assets/products/USB-AX56.png", rating: 4.5, reviews: 178, specs: { wifi: "WiFi 6", speed: "1800 Mbps", type: "USB 3.0", antenna: "External" }, description: "USB WiFi 6 Adapter อัพเกรด WiFi ให้คอมเก่า", stock: 60 },
  { id: 30, name: "ZenWiFi AX Mini", category: "networking", subcategory: "mesh", price: 6990, originalPrice: 7990, image: "/src/assets/products/ZenWiFi AX Mini.png", badge: "COMPACT", rating: 4.6, reviews: 145, specs: { wifi: "WiFi 6", speed: "5400 Mbps", units: "2-Pack", coverage: "5000 sq.ft" }, description: "Mesh WiFi 6 ขนาดกะทัดรัด", stock: 30 },
  // RAM Products
  { id: 31, name: "G.SKILL Trident Z5 RGB DDR5 16GB", category: "components", subcategory: "ram", price: 2490, originalPrice: 2990, image: "/src/assets/products/ram-16gb.png", badge: "POPULAR", rating: 4.8, reviews: 567, specs: { capacity: "16GB (2x8GB)", type: "DDR5", speed: "6400MHz", latency: "CL32" }, description: "RAM DDR5 Kit ยอดนิยม สำหรับเกมมิ่งและทำงาน", stock: 80 },
  { id: 32, name: "G.SKILL Trident Z5 RGB DDR5 32GB", category: "components", subcategory: "ram", price: 4990, originalPrice: 5990, image: "/src/assets/products/ram-32gb.png", badge: "HOT", rating: 4.9, reviews: 345, specs: { capacity: "32GB (2x16GB)", type: "DDR5", speed: "6400MHz", latency: "CL32" }, description: "RAM DDR5 Kit สำหรับ Content Creator และ Heavy Multitasking", stock: 50 },
  { id: 33, name: "G.SKILL Trident Z5 RGB DDR5 64GB", category: "components", subcategory: "ram", price: 9990, originalPrice: 11990, image: "/src/assets/products/ram-64gb.png", badge: "PRO", rating: 5.0, reviews: 123, specs: { capacity: "64GB (2x32GB)", type: "DDR5", speed: "6000MHz", latency: "CL30" }, description: "RAM DDR5 Kit ระดับมืออาชีพ สำหรับ Workstation และ Rendering", stock: 25 }
];

export const categories = [
  { id: "laptops", name: "แล็ปท็อป", icon: "💻", subcategories: ["gaming", "creator", "ultrabook", "business"] },
  { id: "smartphones", name: "สมาร์ทโฟน", icon: "📱", subcategories: ["gaming", "flagship", "mid-range"] },
  { id: "components", name: "อะไหล่คอม", icon: "🔧", subcategories: ["graphics-cards", "motherboards", "ram", "power-supply", "cooling"] },
  { id: "monitors", name: "จอมอนิเตอร์", icon: "🖥️", subcategories: ["gaming", "professional", "portable"] },
  { id: "peripherals", name: "อุปกรณ์เสริม", icon: "🎮", subcategories: ["keyboards", "mice", "headsets", "controllers"] },
  { id: "networking", name: "เครือข่าย", icon: "📡", subcategories: ["routers", "mesh", "adapters"] }
];

export const subcategoryNames = {
  "gaming": "Gaming",
  "creator": "Creator",
  "ultrabook": "Ultrabook",
  "business": "Business",
  "flagship": "Flagship",
  "mid-range": "Mid-Range",
  "graphics-cards": "Graphics Cards",
  "motherboards": "Motherboards",
  "power-supply": "Power Supply",
  "cooling": "Cooling",
  "professional": "Professional",
  "portable": "Portable",
  "keyboards": "Keyboards",
  "mice": "Mice",
  "headsets": "Headsets",
  "controllers": "Controllers",
  "routers": "Routers",
  "mesh": "Mesh WiFi",
  "adapters": "Adapters",
  "ram": "RAM Memory"
};
