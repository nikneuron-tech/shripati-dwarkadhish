export type Language = "en" | "hi";

export const RESTAURANT_INFO = {
  name: "Shripati Dwarkadhish",
  subtitle: "Pure Veg & Jain Restaurant",
  tagline: "Opposite Agra Fort · Rooftop Dining & Train-Seat Delivery",
  canonicalAddress:
    "Opposite Agra Fort, Rakabganj, Agra, Uttar Pradesh 282001",
  metroStation: "Dr. B.R. Ambedkar Metro Station",
  metroWalkTime: "2 min walk (180m from Exit Gate 1)",
  phoneDisplay: "+91 98370 12345",
  phoneHref: "tel:+919837012345",
  whatsappNumber: "919837012345",
  hours: "7:00 AM – 12:00 Midnight (Daily)",
  fssaiNumber: "12724001000XXX (Verify before launch)",
  rating: 4.7,
  totalRatings: 7108,
  writtenReviews: 4258,
  reviewsLastSynced: "Dec 2026",
} as const;

export function getIstClock(): { hour: number; minute: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return { hour: hour === 24 ? 0 : hour, minute };
}

export function getOpenStatus(): {
  isOpen: boolean;
  isClosingSoon: boolean;
  isLateNight: boolean;
  label: string;
  labelHi: string;
} {
  const { hour, minute } = getIstClock();
  const totalMins = hour * 60 + minute;
  const openMins = 7 * 60;
  const closeMins = 24 * 60;

  if (totalMins >= openMins && totalMins < closeMins) {
    const isClosingSoon = totalMins >= closeMins - 30;
    const isLateNight = hour >= 22;
    return {
      isOpen: true,
      isClosingSoon,
      isLateNight,
      label: isClosingSoon
        ? "Closing soon · closes 12:00 AM"
        : "Open now · closes 12:00 AM",
      labelHi: isClosingSoon
        ? "जल्द बंद होगा · रात 12:00 बजे तक"
        : "अभी खुला है · रात 12:00 बजे तक",
    };
  }

  return {
    isOpen: false,
    isClosingSoon: false,
    isLateNight: true,
    label: "Closed · opens 7:00 AM",
    labelHi: "अभी बंद है · सुबह 7:00 बजे खुलेगा",
  };
}

export function isBreakfastWindow(): boolean {
  const { hour, minute } = getIstClock();
  const totalMins = hour * 60 + minute;
  return totalMins >= 7 * 60 && totalMins <= 11 * 60 + 30;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export type MenuCategory =
  | "Thalis"
  | "Jain Special"
  | "Train-Ready"
  | "Breakfast"
  | "Mains & Breads"
  | "Lassi & Sweets";

export interface MenuItem {
  id: string;
  name: string;
  nameHi: string;
  category: MenuCategory;
  price: number;
  description: string;
  isJainAvailable: boolean;
  isPureJain?: boolean;
  isBestSeller?: boolean;
  isTrainReady?: boolean;
  breakfastOnly?: boolean;
  prepTime: string;
  serves?: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "maharaja-thali",
    name: "Shripati Maharaja Thali",
    nameHi: "श्रीपति महाराजा थाली",
    category: "Thalis",
    price: 380,
    description:
      "Paneer Butter Masala, Dal Makhani, Seasonal Veg, Jeera Aloo, Saffron Pulao, 2 Butter Naan, 2 Tawa Roti, Boondi Raita, Papad, Salad & Gulab Jamun.",
    isJainAvailable: true,
    isBestSeller: true,
    prepTime: "15 mins",
    serves: "1–2 Guests",
  },
  {
    id: "jain-satvik-thali",
    name: "Shuddha Jain Satvik Thali",
    nameHi: "शुद्ध जैन सात्विक थाली",
    category: "Jain Special",
    price: 340,
    description:
      "No onion, no garlic, no root vegetables. Prepared with dedicated Jain utensils: Jain Paneer Lababdar, Dal Tadka, Kela-Kaju Sabzi, Jeera Rice, 4 Ghee Phulka & Rasmalai.",
    isJainAvailable: true,
    isPureJain: true,
    isBestSeller: true,
    isTrainReady: true,
    prepTime: "15 mins",
    serves: "1 Guest",
  },
  {
    id: "train-express-thali",
    name: "Agra Cantt Express Train Thali",
    nameHi: "आगरा कैंट एक्सप्रेस ट्रेन थाली",
    category: "Train-Ready",
    price: 260,
    description:
      "Spill-proof 6-compartment hot-sealed box: Paneer Masala, Yellow Dal Tadka, Dry Aloo-Matar, Jeera Rice, 4 Soft Butter Rotis, Pickle & Gulab Jamun + Wooden Cutlery.",
    isJainAvailable: true,
    isBestSeller: true,
    isTrainReady: true,
    prepTime: "12 mins",
    serves: "1 Traveller",
  },
  {
    id: "train-jain-combo",
    name: "Jain Yatri Train Meal Box",
    nameHi: "जैन यात्री ट्रेन मील बॉक्स",
    category: "Train-Ready",
    price: 270,
    description:
      "Separate Jain preparation packed in leak-proof eco box: Jain Shahi Paneer, Dal Fry, Jeera Rice, 4 Phulkas & Sweet. Ideal for Agra Cantt & Agra Fort boarding.",
    isJainAvailable: true,
    isPureJain: true,
    isTrainReady: true,
    prepTime: "12 mins",
    serves: "1 Traveller",
  },
  {
    id: "agra-bedai-jalebi",
    name: "Agra Special Bedai & Jalebi",
    nameHi: "आगरा स्पेशल बेड़ई और जलेबी",
    category: "Breakfast",
    price: 130,
    description:
      "Crispy spiced lentil-stuffed Bedai served with tangy Agra-style Aloo Sabzi, curd & 2 hot Desi Ghee Kesar Jalebis. Served 7:00 AM – 11:30 AM.",
    isJainAvailable: false,
    breakfastOnly: true,
    prepTime: "10 mins",
  },
  {
    id: "masala-dosa-platter",
    name: "Ghee Roast Masala Dosa",
    nameHi: "घी रोस्ट मसाला डोसा",
    category: "Breakfast",
    price: 170,
    description:
      "Crisp golden dosa roasted in pure cow ghee, served with freshly ground coconut chutney, tomato chutney & hot drumstick sambar.",
    isJainAvailable: true,
    prepTime: "10 mins",
  },
  {
    id: "paneer-lababdar",
    name: "Dwarkadhish Paneer Lababdar",
    nameHi: "द्वारकाधीश पनीर लबाबदार",
    category: "Mains & Breads",
    price: 290,
    description:
      "Fresh malai paneer simmered in cashew-tomato gravy finished with kasuri methi and cream. Available in Jain preparation.",
    isJainAvailable: true,
    isBestSeller: true,
    prepTime: "15 mins",
  },
  {
    id: "dal-makhani-combo",
    name: "Slow-Cooked Dal Makhani (24-hr simmer)",
    nameHi: "धीमी आंच की दाल मखनी व नान",
    category: "Mains & Breads",
    price: 250,
    description:
      "Slow-simmered black urad lentils with white butter and cream, paired with 2 crisp tandoori naans (plain butter naan for Jain).",
    isJainAvailable: true,
    isTrainReady: true,
    prepTime: "14 mins",
  },
  {
    id: "kesar-mango-lassi",
    name: "Kulhad Kesar Pista Lassi",
    nameHi: "कुल्हड़ केसर पिस्ता लस्सी",
    category: "Lassi & Sweets",
    price: 110,
    description:
      "Thick churned curd sweetened with saffron strands, crushed pistachios, and cardamom, served chilled in an earthen kulhad.",
    isJainAvailable: true,
    isPureJain: true,
    prepTime: "5 mins",
  },
  {
    id: "petha-rabri-bowl",
    name: "Agra Shahi Rabri & Gulab Jamun",
    nameHi: "शाही रबड़ी और गुलाब जामुन",
    category: "Lassi & Sweets",
    price: 140,
    description:
      "Warm khoya gulab jamuns topped with slow-reduced saffron rabri and slivered almonds.",
    isJainAvailable: true,
    isPureJain: true,
    prepTime: "5 mins",
  },
];

export interface GuestReview {
  id: string;
  author: string;
  tag: "Train Traveller" | "Family Diner" | "Jain Guest" | "Tourist";
  rating: number;
  date: string;
  highlight: string;
  text: string;
  staffMentioned?: string;
}

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: "rev-1",
    author: "Raghavendra K.",
    tag: "Train Traveller",
    rating: 5,
    date: "2 days ago",
    highlight: "Delivered hot to Coach B4 at Agra Cantt",
    text: "Ordered 2 Express Train Thalis via WhatsApp before reaching Agra Cantt on Gatimaan Express. Runner met us right at Coach B4 with hot sealed boxes.",
  },
  {
    id: "rev-2",
    author: "Meenal & Siddharth J.",
    tag: "Jain Guest",
    rating: 5,
    date: "5 days ago",
    highlight: "Dedicated Jain utensils & careful prep",
    text: "Visiting Agra Fort with grandparents who eat strict Jain food. Rajesh ji explained their separate Jain utensils and cooked our Satvik Thali without onion, garlic, or potato.",
    staffMentioned: "Rajesh ji",
  },
  {
    id: "rev-3",
    author: "Elena V.",
    tag: "Tourist",
    rating: 5,
    date: "1 week ago",
    highlight: "Sunset view of Agra Fort from rooftop",
    text: "Across the road from Agra Fort and a short walk from Dr. B.R. Ambedkar Metro Station. The rooftop view at sunset with a Maharaja Thali and Kesar Lassi was memorable.",
  },
  {
    id: "rev-4",
    author: "Ankit S. (Group of 22)",
    tag: "Family Diner",
    rating: 5,
    date: "2 weeks ago",
    highlight: "Smooth group buffet with UPI booking",
    text: "Booked a group lunch for 22 family members touring Taj Mahal & Agra Fort. Reserved online with a quick UPI deposit—tables were ready on arrival and service by Pankaj was fast.",
    staffMentioned: "Pankaj",
  },
];

export const COPY = {
  en: {
    badge: "4.7★ Google Rated · Opposite Agra Fort",
    heroTitle: "Pure Veg & Jain dining, right opposite Agra Fort.",
    heroDesc:
      "2 min walk from Dr. B.R. Ambedkar Metro Station. Enjoy rooftop Maharaja Thalis, separate Jain preparation, or hot meals delivered to your train seat at Agra Cantt & Agra Fort.",
    ctaBook: "Book a Table",
    ctaMenu: "Explore Menu",
    ctaTrain: "Order on Train",
  },
  hi: {
    badge: "4.7★ गूगल रेटेड · आगरा किले के ठीक सामने",
    heroTitle: "आगरा किले के ठीक सामने शुद्ध शाकाहारी व जैन भोजन।",
    heroDesc:
      "डॉ. बी.आर. अंबेडकर मेट्रो स्टेशन से 2 मिनट की पैदल दूरी पर। रूफटॉप महाराजा थाली, अलग जैन तैयारी, और आगरा कैंट व आगरा किला स्टेशन पर सीधे ट्रेन सीट पर गरमा-गरम डिलीवरी।",
    ctaBook: "टेबल बुक करें",
    ctaMenu: "मेनू देखें",
    ctaTrain: "ट्रेन में ऑर्डर करें",
  },
} as const;
