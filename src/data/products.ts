export interface ProductSpec {
  processor?: string;
  ram?: string;
  storage?: string;
  gpu?: string;
  display?: string;
  battery?: string;
  weight?: string;
  os?: string;
  motherboard?: string;
  cooling?: string;
  psu?: string;
  case?: string;
  readSpeed?: string;
  writeSpeed?: string;
  interface?: string;
  sensor?: string;
  switches?: string;
  refresh?: string;
  response?: string;
  ports?: string;
  [key: string]: string | undefined;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'laptops' | 'desktops' | 'components' | 'monitors' | 'peripherals' | 'networking' | 'storage' | 'pre-owned';
  subCategory: string;
  regularPrice: number;
  cashPrice: number;
  badge?: string;
  badgeType?: 'hot' | 'sale' | 'new' | 'certified' | 'soldout';
  inStock: boolean;
  stockCount: number;
  condition: string;
  warranty: string;
  rating: number;
  reviewCount: number;
  specs: ProductSpec;
  images: string[];
  colors: string[];
  options?: {
    ram?: string[];
    storage?: string[];
    capacity?: string[];
    switches?: string[];
  };
  shortDesc: string;
  isFeatured?: boolean;
  isNew?: boolean;
  isDeal?: boolean;
}

export interface BuilderPart {
  id: string;
  name: string;
  price: number;
  brand: string;
  wattage?: number;
  socket?: string;
  type?: string;
  form?: string;
}

export interface StoreReview {
  id: number;
  author: string;
  city: string;
  rating: number;
  date: string;
  product: string;
  content: string;
  verified: boolean;
}

export interface RepairService {
  id: string;
  title: string;
  icon: string;
  price: string;
  turnaround: string;
  desc: string;
}

export const STORE_INFO = {
  name: 'Brixo Computers',
  tagline: 'Power Your Performance.',
  address: 'No. 142/B, Galle Road, Colombo 03, Sri Lanka',
  phone: '+94 11 258 9900',
  whatsapp: '+94 76 260 5645',
  whatsappNumber: '94762605645',
  email: 'sales@brixo.lk',
  hours: 'Mon - Sat: 9:00 AM - 7:00 PM | Sun: 10:00 AM - 4:00 PM',
  freeShippingThreshold: 50000,
  socials: {
    facebook: 'https://www.facebook.com/brixocomputers?mibextid=ZbWKwL',
    instagram: 'https://www.instagram.com/brixocomputers?gwpx=eG90M2FzZ2J2Y3Zi',
    youtube: 'https://youtube.com/@brixocomputers?si=2kKQRI8-lkxQO0_o',
    tiktok:
      'https://www.tiktok.com/@brixocomputer?_r=1&_d=e19h3gl6ef0c3j&sec_uid=MS4wLjABAAAA68cch0dbbaTbgVWjGxA7NlH0G0ytBzUP6R7aGtXtvR3Dcc8bynqICT6rosx498_9&share_author_id=7605959170046903304&sharer_language=en&source=h5_m&u_code=dglcl0a82m57m2&timestamp=1796786614&user_id=6923650678594683909&sec_user_id=MS4wLjABAAAAYqSZt9d9wp50jODEX8Mxyoa9Rcmc28jhUtQMALUb35-dl1ldKBSlr_OVjDWL4Pti&item_author_type=2&utm_source=copy&utm_campaign=client_share&utm_medium=android&share_iid=7643952300637669128&share_link_id=d2fa781e-5293-4ffd-a216-233e0ec2c6d3&share_app_id=1233&ugbiz_name=ACCOUNT&ug_btm=b6880%2Cb5836&social_share_type=5&share_enter_from=others_homepage&item_author_type=2&enable_checksum=1',
    whatsapp: 'https://wa.me/94762605645',
  },
};

export const CATEGORIES = [
  { id: 'laptops', name: 'Laptops', count: 48, icon: 'Laptop', image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80' },
  { id: 'desktops', name: 'Desktops & Gaming PCs', count: 32, icon: 'Cpu', image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=600&q=80' },
  { id: 'components', name: 'PC Components', count: 120, icon: 'CircuitBoard', image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=600&q=80' },
  { id: 'monitors', name: 'Gaming Monitors', count: 26, icon: 'Monitor', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80' },
  { id: 'peripherals', name: 'Peripherals', count: 64, icon: 'Keyboard', image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80' },
  { id: 'networking', name: 'Networking', count: 18, icon: 'Wifi', image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80' },
  { id: 'storage', name: 'Storage & SSDs', count: 35, icon: 'HardDrive', image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80' },
  { id: 'pre-owned', name: 'Pre-Owned Certified', count: 22, icon: 'ShieldCheck', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80' }
];

export const BRANDS = [
  'ASUS ROG',
  'Apple',
  'MSI',
  'Lenovo',
  'Dell Alienware',
  'HP Omen',
  'NVIDIA',
  'AMD',
  'Intel',
  'Corsair',
  'Logitech G',
  'Razer',
  'Samsung',
  'Lian Li',
  'NZXT',
  'Kingston'
];

export const PRODUCTS: Product[] = [
  {
    id: 'BX-LPT-001',
    name: 'ASUS ROG Zephyrus G16 (2024) OLED Gaming Laptop',
    brand: 'ASUS ROG',
    category: 'laptops',
    subCategory: 'Gaming',
    regularPrice: 845000,
    cashPrice: 819990,
    badge: 'Bestseller',
    badgeType: 'hot',
    inStock: true,
    stockCount: 4,
    condition: 'Brand New',
    warranty: '2 Years Official ASUS Global Warranty',
    rating: 4.9,
    reviewCount: 38,
    specs: {
      processor: 'Intel Core Ultra 9 185H (16 Cores, up to 5.1GHz)',
      ram: '32GB LPDDR5X 7467MHz Dual Channel',
      storage: '1TB PCIe 4.0 NVMe M.2 SSD',
      gpu: 'NVIDIA GeForce RTX 4080 12GB GDDR6',
      display: '16.0" 2.5K (2560 x 1600) OLED 240Hz 0.2ms 100% DCI-P3 G-Sync',
      battery: '90WHrs 4-cell Li-ion (Up to 10 hrs)',
      weight: '1.85 kg CNC Aluminum Chassis',
      os: 'Windows 11 Home Genuine'
    },
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=900&q=80'
    ],
    colors: ['Eclipse Gray', 'Platinum White'],
    options: {
      ram: ['32GB LPDDR5X', '64GB LPDDR5X (+ LKR 48,000)'],
      storage: ['1TB NVMe Gen4', '2TB NVMe Gen4 (+ LKR 36,000)', '4TB NVMe Gen4 (+ LKR 88,000)']
    },
    shortDesc: 'Ultra-slim CNC unibody with 240Hz OLED ROG Nebula display and powered by Intel Core Ultra 9 with RTX 4080 graphics.',
    isFeatured: true,
    isNew: true,
    isDeal: false
  },
  {
    id: 'BX-LPT-002',
    name: 'Apple MacBook Pro 16" M3 Max (Space Black)',
    brand: 'Apple',
    category: 'laptops',
    subCategory: 'MacBooks',
    regularPrice: 1090000,
    cashPrice: 1049990,
    badge: 'Official Apple',
    badgeType: 'sale',
    inStock: true,
    stockCount: 3,
    condition: 'Brand New',
    warranty: '1 Year Apple Care + Brixo Direct Support',
    rating: 5.0,
    reviewCount: 42,
    specs: {
      processor: 'Apple M3 Max (14-Core CPU, 30-Core GPU)',
      ram: '36GB Unified Memory',
      storage: '1TB Superfast SSD Storage',
      gpu: 'Integrated 30-Core GPU with Hardware Ray Tracing',
      display: '16.2" Liquid Retina XDR (3456 x 2234) 1600 nits ProMotion 120Hz',
      battery: '100Wh battery (Up to 22 hours playback)',
      weight: '2.14 kg Space Black',
      os: 'macOS Sonoma'
    },
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=900&q=80'
    ],
    colors: ['Space Black', 'Silver'],
    options: {
      ram: ['36GB Unified', '48GB Unified (+ LKR 75,000)', '96GB Unified (+ LKR 180,000)'],
      storage: ['1TB SSD', '2TB SSD (+ LKR 95,000)']
    },
    shortDesc: 'Mind-blowing performance for extreme creative workloads, 3D artists and machine learning engineering with M3 Max.',
    isFeatured: true,
    isNew: false,
    isDeal: false
  },
  {
    id: 'BX-LPT-003',
    name: 'Lenovo Legion Pro 7i Gen 9 (16" WQXGA 240Hz)',
    brand: 'Lenovo',
    category: 'laptops',
    subCategory: 'Gaming',
    regularPrice: 760000,
    cashPrice: 729990,
    badge: 'Sale',
    badgeType: 'sale',
    inStock: true,
    stockCount: 6,
    condition: 'Brand New',
    warranty: '2 Years Lenovo Legion Ultimate Support',
    rating: 4.8,
    reviewCount: 29,
    specs: {
      processor: 'Intel Core i9-14900HX (24 Cores, 32 Threads)',
      ram: '32GB DDR5 5600MHz (2x16GB)',
      storage: '1TB M.2 PCIe Gen4 NVMe SSD',
      gpu: 'NVIDIA GeForce RTX 4080 12GB GDDR6 (175W TGP)',
      display: '16.0" WQXGA (2560x1600) IPS 500nits 240Hz DisplayHDR 400',
      battery: '99.99Wh with Super Rapid Charge Pro',
      weight: '2.62 kg',
      os: 'Windows 11 Home'
    },
    images: [
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=900&q=80'
    ],
    colors: ['Onyx Grey'],
    options: {
      ram: ['32GB DDR5', '64GB DDR5 (+ LKR 39,000)'],
      storage: ['1TB NVMe', '2TB NVMe (+ LKR 32,000)']
    },
    shortDesc: 'Engineered for tournament esports dominance with Coldfront Vapor vapor-chamber cooling and AI-tuned performance.',
    isFeatured: true,
    isNew: true,
    isDeal: true
  },
  {
    id: 'BX-LPT-004',
    name: 'Dell XPS 16 9640 (4K+ OLED InfinityEdge)',
    brand: 'Dell Alienware',
    category: 'laptops',
    subCategory: 'Ultrabooks',
    regularPrice: 685000,
    cashPrice: 659990,
    badge: 'Executive Pick',
    badgeType: 'hot',
    inStock: true,
    stockCount: 2,
    condition: 'Brand New',
    warranty: '2 Years Dell Premier On-Site Warranty',
    rating: 4.7,
    reviewCount: 19,
    specs: {
      processor: 'Intel Core Ultra 7 155H (16 Cores, 22 Threads)',
      ram: '32GB LPDDR5X 7467MHz Dual Channel',
      storage: '1TB M.2 PCIe NVMe SSD',
      gpu: 'NVIDIA GeForce RTX 4060 8GB GDDR6',
      display: '16.3" 4K+ (3840 x 2400) OLED Touch Display 100% DCI-P3',
      battery: '99.5Wh battery',
      weight: '2.13 kg CNC Machined Platinum',
      os: 'Windows 11 Pro'
    },
    images: [
      'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=80'
    ],
    colors: ['Platinum Silver', 'Graphite'],
    options: {
      ram: ['32GB LPDDR5X', '64GB LPDDR5X (+ LKR 45,000)'],
      storage: ['1TB SSD', '2TB SSD (+ LKR 35,000)']
    },
    shortDesc: 'Sculpted CNC aluminum body with capacitive touch row, seamless glass touchpad, and 4K+ OLED InfinityEdge screen.',
    isFeatured: false,
    isNew: false,
    isDeal: false
  },
  {
    id: 'BX-LPT-005',
    name: 'MSI Raider GE78 HX 14V (i9-14900HX / RTX 4090)',
    brand: 'MSI',
    category: 'laptops',
    subCategory: 'Gaming',
    regularPrice: 1250000,
    cashPrice: 1199990,
    badge: 'Flagship Titan',
    badgeType: 'hot',
    inStock: true,
    stockCount: 2,
    condition: 'Brand New',
    warranty: '2 Years MSI International Warranty',
    rating: 4.9,
    reviewCount: 14,
    specs: {
      processor: 'Intel Core i9-14900HX (up to 5.8 GHz)',
      ram: '64GB DDR5 5600MHz (2x32GB)',
      storage: '2TB PCIe Gen5 NVMe M.2 SSD',
      gpu: 'NVIDIA GeForce RTX 4090 16GB GDDR6 (175W TGP)',
      display: '17.0" QHD+ (2560x1600) 240Hz 100% DCI-P3 IPS-Level',
      battery: '99.9Wh 4-Cell Battery',
      weight: '3.1 kg Matrix Lightbar Rig',
      os: 'Windows 11 Home'
    },
    images: [
      'https://images.unsplash.com/photo-1544652478-6653e09f18a2?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80'
    ],
    colors: ['Core Black with RGB Matrix'],
    options: {
      ram: ['64GB DDR5'],
      storage: ['2TB Gen5 SSD', '4TB Gen5 SSD (+ LKR 72,000)']
    },
    shortDesc: 'Uncompromising desktop replacement with RTX 4090 laptop GPU and full Mystic Light matrix bar illumination.',
    isFeatured: true,
    isNew: true,
    isDeal: false
  },
  {
    id: 'BX-PC-001',
    name: 'Brixo Apex Titan Custom Gaming Rig (Ryzen 9 7950X3D / RTX 4090)',
    brand: 'Brixo Computers',
    category: 'desktops',
    subCategory: 'Custom Builds',
    regularPrice: 1450000,
    cashPrice: 1399990,
    badge: 'Ultimate Rig',
    badgeType: 'hot',
    inStock: true,
    stockCount: 3,
    condition: 'Brand New (Handcrafted & Benchmarked)',
    warranty: '3 Years Brixo Comprehensive On-Site Warranty + Lifetime Support',
    rating: 5.0,
    reviewCount: 27,
    specs: {
      processor: 'AMD Ryzen 9 7950X3D (16C/32T 3D V-Cache)',
      motherboard: 'ASUS ROG Crosshair X670E Hero WiFi 6E',
      ram: '64GB (2x32GB) Corsair Dominator Titanium DDR5-6000MHz CL30',
      gpu: 'ASUS ROG Strix GeForce RTX 4090 24GB White Edition OC',
      storage: '2TB Samsung 990 Pro Gen4 NVMe (7450MB/s) + 4TB Crucial T700',
      cooling: 'Lian Li Galahad II LCD 360mm ARGB Liquid Cooler',
      psu: 'Seasonic Prime TX-1300W 80+ Titanium ATX 3.0',
      case: 'Lian Li O11 Dynamic EVO RGB Snow White'
    },
    images: [
      'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80'
    ],
    colors: ['Snow White Edition', 'Stealth Obsidian Black'],
    options: {
      ram: ['64GB DDR5-6000', '128GB DDR5-6000 (+ LKR 82,000)'],
      storage: ['2TB + 4TB Gen4', 'Dual 4TB Gen5 Raid-0 (+ LKR 95,000)']
    },
    shortDesc: 'Zero compromise 4K 144FPS+ gaming, AI training & Maya 3D rendering desktop with custom sleeved cabling.',
    isFeatured: true,
    isNew: true,
    isDeal: false
  },
  {
    id: 'BX-PC-002',
    name: 'Brixo Phantom V2 Esports Edition (i7-14700K / RTX 4070 Ti Super)',
    brand: 'Brixo Computers',
    category: 'desktops',
    subCategory: 'Gaming PCs',
    regularPrice: 790000,
    cashPrice: 759990,
    badge: 'Best Value Gaming',
    badgeType: 'sale',
    inStock: true,
    stockCount: 5,
    condition: 'Brand New',
    warranty: '3 Years Brixo Warranty with Stress-Test Certification',
    rating: 4.9,
    reviewCount: 31,
    specs: {
      processor: 'Intel Core i7-14700K (20 Cores, 28 Threads up to 5.6GHz)',
      motherboard: 'MSI MAG Z790 Tomahawk Max WiFi',
      ram: '32GB (2x16GB) Kingston Fury Renegade RGB DDR5 6400MHz',
      gpu: 'Gigabyte GeForce RTX 4070 Ti SUPER Gaming OC 16GB',
      storage: '1TB Kingston KC3000 PCIe 4.0 NVMe SSD (7000MB/s)',
      cooling: 'DeepCool LT720 360mm High-Performance AIO',
      psu: 'Corsair RM850e 850W 80+ Gold Fully Modular',
      case: 'NZXT H6 Flow Dual-Chamber Tempered Glass'
    },
    images: [
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=900&q=80'
    ],
    colors: ['Matte Black RGB'],
    options: {
      ram: ['32GB DDR5', '64GB DDR5 (+ LKR 35,000)'],
      storage: ['1TB NVMe', '2TB NVMe (+ LKR 28,000)']
    },
    shortDesc: 'Engineered specifically for 1440p high-refresh gaming, streaming and YouTube video editing with RTX 4070 Ti Super.',
    isFeatured: true,
    isNew: false,
    isDeal: true
  },
  {
    id: 'BX-GPU-001',
    name: 'ASUS ROG Strix GeForce RTX 4090 24GB GDDR6X OC Edition',
    brand: 'ASUS ROG',
    category: 'components',
    subCategory: 'Graphics Cards',
    regularPrice: 695000,
    cashPrice: 669990,
    badge: 'Top Tier GPU',
    badgeType: 'hot',
    inStock: true,
    stockCount: 4,
    condition: 'Brand New',
    warranty: '3 Years ASUS Official Warranty',
    rating: 5.0,
    reviewCount: 19,
    specs: {
      processor: 'NVIDIA Ada Lovelace Architecture (16,384 CUDA Cores)',
      ram: '24GB GDDR6X 384-Bit Memory',
      storage: 'Boost Clock: 2640 MHz (OC Mode)',
      gpu: 'PCIe 4.0 x16, 2x HDMI 2.1a, 3x DisplayPort 1.4a',
      psu: '1000W Recommended (16-pin 12VHPWR)',
      cooling: '3.5-Slot Axial-Tech Fans with Vented Exoskeleton'
    },
    images: [
      'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=900&q=80'
    ],
    colors: ['Strix Black'],
    options: {},
    shortDesc: 'The reigning king of graphics performance with die-cast shroud, frame, and backplate for extreme heat dissipation.',
    isFeatured: true,
    isNew: true,
    isDeal: false
  },
  {
    id: 'BX-CPU-001',
    name: 'AMD Ryzen 7 7800X3D Desktop Processor (8C/16T, 104MB Cache)',
    brand: 'AMD',
    category: 'components',
    subCategory: 'Processors',
    regularPrice: 165000,
    cashPrice: 154990,
    badge: 'Gamer #1 Pick',
    badgeType: 'sale',
    inStock: true,
    stockCount: 12,
    condition: 'Brand New Sealed',
    warranty: '3 Years AMD Official Warranty',
    rating: 4.9,
    reviewCount: 48,
    specs: {
      processor: '8 Cores / 16 Threads Zen 4 Architecture',
      ram: 'DDR5 Support with AMD EXPO Technology',
      storage: 'Socket AM5 Platform Ready',
      gpu: 'AMD Radeon Graphics Integrated',
      ports: '104MB Combined Cache (96MB 3D V-Cache)'
    },
    images: [
      'https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=900&q=80'
    ],
    colors: [],
    options: {},
    shortDesc: 'The world’s best pure gaming processor with 3D V-Cache technology delivering unmatched FPS in competitive titles.',
    isFeatured: true,
    isNew: false,
    isDeal: true
  },
  {
    id: 'BX-MON-001',
    name: 'ASUS ROG Swift OLED PG32UCDM 32" 4K 240Hz Gaming Monitor',
    brand: 'ASUS ROG',
    category: 'monitors',
    subCategory: 'Monitors',
    regularPrice: 460000,
    cashPrice: 439990,
    badge: '4K 240Hz QD-OLED',
    badgeType: 'hot',
    inStock: true,
    stockCount: 3,
    condition: 'Brand New',
    warranty: '3 Years ASUS Official Warranty (including OLED Burn-in)',
    rating: 5.0,
    reviewCount: 16,
    specs: {
      display: '31.5-inch 4K UHD (3840 x 2160) QD-OLED Panel',
      refresh: '240Hz Ultra-Fast Refresh Rate',
      response: '0.03ms (GTG) Response Time',
      ports: 'DisplayPort 1.4 DSC, 2x HDMI 2.1, USB-C 90W Power Delivery',
      cooling: 'Custom Graphene Film Heatsink'
    },
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=900&q=80'
    ],
    colors: ['Titanium Gray'],
    options: {},
    shortDesc: 'Gen 3 QD-OLED panel featuring 4K pixel clarity, stunning color vibrancy, and instant 0.03ms pixel response.',
    isFeatured: true,
    isNew: true,
    isDeal: false
  },
  {
    id: 'BX-SSD-001',
    name: 'Samsung 990 PRO 2TB PCIe 4.0 NVMe M.2 Internal SSD',
    brand: 'Samsung',
    category: 'storage',
    subCategory: 'SSD/HDD',
    regularPrice: 79000,
    cashPrice: 74990,
    badge: 'Speed King',
    badgeType: 'sale',
    inStock: true,
    stockCount: 15,
    condition: 'Brand New',
    warranty: '5 Years Samsung Official Warranty',
    rating: 4.9,
    reviewCount: 35,
    specs: {
      readSpeed: 'Sequential Read speeds up to 7,450 MB/s',
      writeSpeed: 'Sequential Write speeds up to 6,900 MB/s',
      interface: 'PCIe Gen 4.0 x4, NVMe 2.0',
      ports: 'M.2 2280 Heatsink-Ready'
    },
    images: [
      'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=900&q=80'
    ],
    colors: [],
    options: {
      capacity: ['1TB (LKR 46,990)', '2TB (LKR 74,990)', '4TB (LKR 145,000)']
    },
    shortDesc: 'Reaches near-theoretical max speeds of PCIe 4.0. Ideal for heavy 4K/8K video workloads and fast PS5 expansion.',
    isFeatured: false,
    isNew: false,
    isDeal: true
  },
  {
    id: 'BX-PER-001',
    name: 'Logitech G PRO X SUPERLIGHT 2 Wireless Gaming Mouse',
    brand: 'Logitech G',
    category: 'peripherals',
    subCategory: 'Mice',
    regularPrice: 48000,
    cashPrice: 44990,
    badge: 'Esports Standard',
    badgeType: 'hot',
    inStock: true,
    stockCount: 8,
    condition: 'Brand New',
    warranty: '2 Years Official Logitech Warranty',
    rating: 4.8,
    reviewCount: 52,
    specs: {
      weight: '60 grams Ultra-Lightweight',
      sensor: 'HERO 2 Sensor (up to 32,000 DPI, 500+ IPS)',
      switches: 'LIGHTFORCE Hybrid Optical-Mechanical',
      battery: 'Up to 95 Hours of Continuous Motion'
    },
    images: [
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=900&q=80'
    ],
    colors: ['Black', 'White', 'Magenta'],
    options: {},
    shortDesc: 'The next evolution of the mouse trusted by world-championship CS2 and Valorant pros worldwide.',
    isFeatured: true,
    isNew: false,
    isDeal: false
  },
  {
    id: 'BX-PER-002',
    name: 'Razer BlackWidow V4 Pro Mechanical Gaming Keyboard',
    brand: 'Razer',
    category: 'peripherals',
    subCategory: 'Keyboards',
    regularPrice: 75000,
    cashPrice: 69990,
    badge: 'Sale',
    badgeType: 'sale',
    inStock: true,
    stockCount: 5,
    condition: 'Brand New',
    warranty: '2 Years Official Razer Warranty',
    rating: 4.7,
    reviewCount: 23,
    specs: {
      switches: 'Razer Green Clicky or Yellow Linear Switches',
      ports: 'Per-key Razer Chroma RGB with 3-Side Underglow',
      battery: 'True 8000Hz HyperPolling Rate'
    },
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=900&q=80'
    ],
    colors: ['Matte Black'],
    options: {
      switches: ['Green Clicky', 'Yellow Linear Silent']
    },
    shortDesc: 'Full battlestation immersion with dedicated command dial, media controls, and multi-zone ambient lighting.',
    isFeatured: false,
    isNew: false,
    isDeal: false
  },
  {
    id: 'BX-PRE-001',
    name: 'Certified Pre-Owned Apple MacBook Pro 14" M1 Pro (Space Gray)',
    brand: 'Apple',
    category: 'pre-owned',
    subCategory: 'Laptops',
    regularPrice: 385000,
    cashPrice: 355000,
    badge: 'Grade A+ Pristine',
    badgeType: 'certified',
    inStock: true,
    stockCount: 2,
    condition: 'Grade A+ Pristine (96% Battery Health / 48 Cycle Count)',
    warranty: '6 Months Comprehensive Brixo Store Warranty + 1 Month Replacement',
    rating: 4.9,
    reviewCount: 18,
    specs: {
      processor: 'Apple M1 Pro (8-Core CPU, 14-Core GPU)',
      ram: '16GB Unified RAM',
      storage: '512GB High Speed SSD',
      display: '14.2" Liquid Retina XDR 120Hz ProMotion',
      battery: '96% Original Battery Health, 48 Cycles only'
    },
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=900&q=80'
    ],
    colors: ['Space Gray'],
    options: {},
    shortDesc: 'Strictly inspected through 42-point Brixo hardware diagnostic. Zero scratches, pristine chassis condition.',
    isFeatured: true,
    isNew: false,
    isDeal: true
  },
  {
    id: 'BX-PRE-002',
    name: 'Pre-Owned ASUS ROG Strix G15 Gaming Laptop (Ryzen 7 / RTX 3070)',
    brand: 'ASUS ROG',
    category: 'pre-owned',
    subCategory: 'Laptops',
    regularPrice: 335000,
    cashPrice: 299990,
    badge: 'Sold Out',
    badgeType: 'soldout',
    inStock: false,
    stockCount: 0,
    condition: 'Grade A (Minor cosmetic scuff on bottom, 91% Battery)',
    warranty: '6 Months Brixo Store Warranty',
    rating: 4.6,
    reviewCount: 11,
    specs: {
      processor: 'AMD Ryzen 7 5800H (8C/16T)',
      ram: '16GB DDR4 3200MHz',
      storage: '1TB M.2 NVMe SSD',
      gpu: 'NVIDIA GeForce RTX 3070 8GB GDDR6 (130W)',
      display: '15.6" FHD 300Hz 3ms IPS Display'
    },
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80'
    ],
    colors: ['Eclipse Gray'],
    options: {},
    shortDesc: 'Tested thermals with freshly repasted Noctua NT-H2 thermal paste. Outstanding 1080p high-FPS performance.',
    isFeatured: false,
    isNew: false,
    isDeal: false
  }
];

export const PC_BUILDER_PARTS: Record<string, BuilderPart[]> = {
  cpu: [
    { id: 'cpu-1', name: 'AMD Ryzen 7 7800X3D (8C/16T, 104MB Cache)', price: 154990, socket: 'AM5', wattage: 120, brand: 'AMD' },
    { id: 'cpu-2', name: 'AMD Ryzen 9 7950X3D (16C/32T 3D V-Cache)', price: 235000, socket: 'AM5', wattage: 120, brand: 'AMD' },
    { id: 'cpu-3', name: 'Intel Core i7-14700K (20 Cores, up to 5.6GHz)', price: 159990, socket: 'LGA1700', wattage: 253, brand: 'Intel' },
    { id: 'cpu-4', name: 'Intel Core i9-14900K (24 Cores, up to 6.0GHz)', price: 198990, socket: 'LGA1700', wattage: 253, brand: 'Intel' },
    { id: 'cpu-5', name: 'AMD Ryzen 5 7600X (6C/12T, up to 5.3GHz)', price: 82000, socket: 'AM5', wattage: 105, brand: 'AMD' }
  ],
  motherboard: [
    { id: 'mb-1', name: 'ASUS ROG Strix X670E-E Gaming WiFi (DDR5, PCIe 5.0)', price: 168000, socket: 'AM5', form: 'ATX', brand: 'ASUS' },
    { id: 'mb-2', name: 'MSI MAG B650 Tomahawk WiFi (AM5, DDR5)', price: 89000, socket: 'AM5', form: 'ATX', brand: 'MSI' },
    { id: 'mb-3', name: 'ASUS ROG Maximus Z790 Dark Hero (LGA1700, DDR5)', price: 245000, socket: 'LGA1700', form: 'ATX', brand: 'ASUS' },
    { id: 'mb-4', name: 'MSI MAG Z790 Tomahawk Max WiFi (LGA1700)', price: 108000, socket: 'LGA1700', form: 'ATX', brand: 'MSI' }
  ],
  ram: [
    { id: 'ram-1', name: 'Corsair Dominator Titanium RGB 32GB (2x16GB) DDR5 6000MHz CL30', price: 62990, type: 'DDR5', brand: 'Corsair' },
    { id: 'ram-2', name: 'G.Skill Trident Z5 Neo RGB 64GB (2x32GB) DDR5 6000MHz', price: 89990, type: 'DDR5', brand: 'G.Skill' },
    { id: 'ram-3', name: 'Kingston Fury Beast 32GB (2x16GB) DDR5 5600MHz Black', price: 44000, type: 'DDR5', brand: 'Kingston' }
  ],
  gpu: [
    { id: 'gpu-1', name: 'ASUS ROG Strix GeForce RTX 4090 24GB White OC', price: 669990, wattage: 450, brand: 'ASUS' },
    { id: 'gpu-2', name: 'Gigabyte GeForce RTX 4080 Super Gaming OC 16GB', price: 410000, wattage: 320, brand: 'Gigabyte' },
    { id: 'gpu-3', name: 'MSI GeForce RTX 4070 Ti SUPER 16GB Ventus 3X', price: 325000, wattage: 285, brand: 'MSI' },
    { id: 'gpu-4', name: 'Sapphire Nitro+ AMD Radeon RX 7900 XTX 24GB Vapor-X', price: 395000, wattage: 355, brand: 'Sapphire' },
    { id: 'gpu-5', name: 'ZOTAC Gaming GeForce RTX 4070 Super Twin Edge 12GB', price: 245000, wattage: 220, brand: 'Zotac' }
  ],
  storage: [
    { id: 'ssd-1', name: 'Samsung 990 Pro 2TB PCIe 4.0 NVMe M.2 (7450MB/s)', price: 74990, brand: 'Samsung' },
    { id: 'ssd-2', name: 'Crucial T700 2TB PCIe 5.0 NVMe (12,400MB/s Gen5)', price: 118000, brand: 'Crucial' },
    { id: 'ssd-3', name: 'Kingston KC3000 1TB PCIe 4.0 NVMe (7000MB/s)', price: 34990, brand: 'Kingston' }
  ],
  psu: [
    { id: 'psu-1', name: 'Seasonic Prime TX-1000W 80+ Titanium ATX 3.0', price: 108000, wattage: 1000, brand: 'Seasonic' },
    { id: 'psu-2', name: 'Corsair RM850x 850W 80+ Gold Fully Modular', price: 58000, wattage: 850, brand: 'Corsair' },
    { id: 'psu-3', name: 'MSI MAG A750GL 750W 80+ Gold PCIe 5.0 ATX 3.0', price: 42000, wattage: 750, brand: 'MSI' }
  ],
  case: [
    { id: 'case-1', name: 'Lian Li O11 Dynamic EVO RGB Dual-Chamber (White/Black)', price: 59990, form: 'ATX', brand: 'Lian Li' },
    { id: 'case-2', name: 'NZXT H9 Flow Dual-Chamber Tempered Glass Panoramic', price: 56000, form: 'ATX', brand: 'NZXT' },
    { id: 'case-3', name: 'Fractal Design North Charcoal Black (Walnut Real Wood)', price: 54000, form: 'ATX', brand: 'Fractal' }
  ],
  cooling: [
    { id: 'cool-1', name: 'Lian Li Galahad II LCD 360mm ARGB AIO Liquid Cooler', price: 96000, type: 'AIO Liquid 360', brand: 'Lian Li' },
    { id: 'cool-2', name: 'NZXT Kraken Elite 360 RGB 360mm AIO with LCD Display', price: 92000, type: 'AIO Liquid 360', brand: 'NZXT' },
    { id: 'cool-3', name: 'DeepCool LT720 360mm High-Performance Liquid Cooler', price: 48000, type: 'AIO Liquid 360', brand: 'DeepCool' }
  ]
};

export const REVIEWS: StoreReview[] = [
  {
    id: 1,
    author: 'Sachintha Fernando',
    city: 'Colombo 05',
    rating: 5,
    date: '2 days ago',
    product: 'ASUS ROG Zephyrus G16',
    content: 'Hands down the best laptop buying experience in Sri Lanka! Paid cash discount price and got official global warranty registered right in front of me at their Colombo showroom. Island-wide courier delivered in less than 24 hours.',
    verified: true
  },
  {
    id: 2,
    author: 'Nadeeka Bandara',
    city: 'Kandy',
    rating: 5,
    date: '1 week ago',
    product: 'Brixo Apex Titan Rig',
    content: 'Built a custom dream workstation with RTX 4090 for 3D animation. The cable management is pure art, thermals are below 65C under full Blender render. Brixo is genuinely Sri Lanka’s premier PC builder!',
    verified: true
  },
  {
    id: 3,
    author: 'Dr. Ruwan Gunawardena',
    city: 'Rajagiriya',
    rating: 5,
    date: '2 weeks ago',
    product: 'Apple MacBook Pro 16" M3 Max',
    content: 'Used Koko 3-month installment with zero interest fees. Super smooth transaction, authentic sealed box, and top-tier customer service on WhatsApp when I had migration questions.',
    verified: true
  },
  {
    id: 4,
    author: 'Kavindu Senanayake',
    city: 'Galle',
    rating: 5,
    date: '3 weeks ago',
    product: 'Pre-Owned MacBook Pro 14"',
    content: 'Was skeptical about pre-owned laptops in LK, but Brixo’s Grade A+ certification is real. 96% battery health, zero marks, original charger included, and 6 months written store warranty. Super impressed!',
    verified: true
  }
];

export const SERVICES: RepairService[] = [
  {
    id: 'srv-1',
    title: 'Motherboard Chip-Level Repair',
    icon: 'Cpu',
    price: 'From LKR 8,500',
    turnaround: '24-48 Hours',
    desc: 'Expert micro-soldering, power IC replacement, short-circuit diagnostics, and GPU reballing using German Hakko stations.'
  },
  {
    id: 'srv-2',
    title: 'High-Performance Upgrades',
    icon: 'Zap',
    price: 'From LKR 3,500',
    turnaround: 'Same-Day (2 Hours)',
    desc: 'Blazing fast Gen4 NVMe SSD expansions, dual-channel DDR5 RAM upgrades, and OS cloning without losing any data.'
  },
  {
    id: 'srv-3',
    title: 'Deep Thermal Clean & Repaste',
    icon: 'Flame',
    price: 'From LKR 5,000',
    turnaround: 'Same-Day (3 Hours)',
    desc: 'Full disassembly, heatsink ultrasonic cleaning, and repasting with Thermal Grizzly Kryonaut Extreme or PTM7950 phase-change pads.'
  },
  {
    id: 'srv-4',
    title: 'Custom PC Assembly & Cable Sleeving',
    icon: 'Wrench',
    price: 'FREE with Full Rig / LKR 7,500',
    turnaround: '24 Hours',
    desc: 'Showpiece custom cable routing, BIOS flashing, XMP/EXPO memory tuning, 24-hour AIDA64 stress-testing & benchmark certificate.'
  },
  {
    id: 'srv-5',
    title: 'Display & Glass Replacement',
    icon: 'Monitor',
    price: 'From LKR 18,500',
    turnaround: '24 Hours',
    desc: 'Genuine replacement for cracked laptop screens, OLED panels, MacBooks and gaming high-refresh displays with color calibration.'
  },
  {
    id: 'srv-6',
    title: 'Data Recovery & Disaster Backup',
    icon: 'HardDrive',
    price: 'From LKR 12,000',
    turnaround: '1-3 Business Days',
    desc: 'Recovery from failing SSDs, dead hard drives, corrupted partitions, and formatted storage in clean-room environment.'
  }
];

export function formatLKR(amount: number): string {
  return 'LKR ' + Math.round(amount).toLocaleString('en-US');
}

export function calculateKokoInstallment(price: number): number {
  return Math.round(price / 3);
}

/**
 * Builds a WhatsApp Click-to-Chat URL targeting Brixo Computers' official WhatsApp Business number.
 */
export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${STORE_INFO.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * Formats a pre-filled WhatsApp order message for a single product.
 */
export function buildProductWhatsAppMessage(
  product: Product,
  quantity = 1,
  options?: { color?: string; ram?: string; storage?: string }
): string {
  const selectedOptions = [options?.color, options?.ram, options?.storage].filter(Boolean);
  const lines = [
    'Hi Brixo Computers! I would like to buy this item:',
    '',
    `*Product:* ${product.name}`,
    `*SKU:* ${product.id}`,
    `*Quantity:* ${quantity}`,
    `*Cash Price:* ${formatLKR(product.cashPrice)}`,
  ];

  if (quantity > 1) {
    lines.push(`*Total:* ${formatLKR(product.cashPrice * quantity)}`);
  }

  if (selectedOptions.length > 0) {
    lines.push(`*Options:* ${selectedOptions.join(' / ')}`);
  }

  return lines.join('\n');
}

export interface WhatsAppCartLineItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedRam?: string;
  selectedStorage?: string;
}

/**
 * Formats a pre-filled WhatsApp order message for multiple cart items.
 */
export function buildCartWhatsAppMessage(
  items: WhatsAppCartLineItem[],
  total: number,
  header = 'Hi Brixo Computers! I would like to order the following items:'
): string {
  const lines = [header, ''];

  items.forEach((item, index) => {
    const opts = [item.selectedColor, item.selectedRam, item.selectedStorage].filter(Boolean);
    const optLabel = opts.length > 0 ? ` [${opts.join(' / ')}]` : '';
    lines.push(
      `${index + 1}. *${item.product.name}* (${item.product.id})${optLabel} x${item.quantity} — ${formatLKR(
        item.product.cashPrice * item.quantity
      )}`
    );
  });

  lines.push('', `*Total Cash Price:* ${formatLKR(total)}`);
  return lines.join('\n');
}
