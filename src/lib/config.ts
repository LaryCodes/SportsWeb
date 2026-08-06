// Central configuration for C Ronaldo Sports
// All contact info, links, and branch data

export const BRAND = {
  name: "C Ronaldo Sports",
  tagline: "All Sports Variety Available",
  slogan: "Gear Up. Stand Out. Play Better.",
  established: "2010",
  description: "Karachi's premier sports retailer with over a decade of excellence.",
};

export const FACEBOOK_URL = "https://www.facebook.com/CRonaldoSportsKarachi";

export const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello C Ronaldo Sports,\nI am interested in your products."
);

export const BRANCHES = [
  {
    id: "lighthouse",
    name: "Lighthouse Branch",
    address: "Shop #7, Light House, Water Course Road, Near Rehmania Restaurant, Karachi",
    phone: "0300-2920974",
    phoneRaw: "+923002920974",
    whatsapp: "923002920974",
    hours: "10 AM – 9 PM",
    color: "#D62828",
  },
  {
    id: "dha",
    name: "DHA Branch",
    address: "Shop #2, 25-C Badar Commercial Street #2, Phase V DHA, Karachi",
    phone: "0332-2737911",
    phoneRaw: "+923322737911",
    whatsapp: "923322737911",
    hours: "10 AM – 9 PM",
    color: "#D62828",
  },
  {
    id: "gulshan",
    name: "Gulshan Branch",
    address: "Plot #217, Main KDA Market, Near Aura Education System, Block III Gulshan-e-Iqbal, Karachi",
    phone: "021-34822110",
    phoneRaw: "+922134822110",
    whatsapp: "923322737911", // DHA number for WhatsApp as Gulshan is landline
    hours: "10 AM – 9 PM",
    color: "#D62828",
  },
];

export const STATS = [
  { value: 51000, suffix: "+", label: "Facebook Followers" },
  { value: 3, suffix: "", label: "Karachi Branches" },
  { value: 15, suffix: "+", label: "Years in Business" },
  { value: 838, suffix: "+", label: "Products Showcased" },
];

export const CATEGORIES = [
  {
    id: "football-shoes",
    name: "Football Shoes",
    description: "Professional-grade cleats for every surface",
    emoji: "👟",
    icon: "⚽",
    gradient: "from-red-900 to-red-700",
  },
  {
    id: "jerseys",
    name: "Jerseys",
    description: "Authentic club & national team jerseys",
    emoji: "👕",
    icon: "🏆",
    gradient: "from-gray-900 to-gray-700",
  },
  {
    id: "sports-kits",
    name: "Sports Kits",
    description: "Complete kits for teams and individuals",
    emoji: "🎽",
    icon: "🎯",
    gradient: "from-red-900 to-red-800",
  },
  {
    id: "sportswear",
    name: "Sports Wear",
    description: "High-performance training apparel",
    emoji: "🩱",
    icon: "💪",
    gradient: "from-gray-800 to-gray-900",
  },
  {
    id: "gloves",
    name: "Gloves",
    description: "Goalkeeper & training gloves",
    emoji: "🧤",
    icon: "🛡️",
    gradient: "from-red-800 to-red-900",
  },
  {
    id: "accessories",
    name: "Accessories",
    description: "Balls, bags, socks & more",
    emoji: "⚽",
    icon: "🎒",
    gradient: "from-gray-900 to-red-900",
  },
];

export const CHATBOT_QA = [
  {
    id: "shoes",
    question: "Do you have football shoes?",
    answer:
      "Yes! We offer football shoes in multiple styles and sizes — from studs to flats. Contact us on WhatsApp for current availability and pricing. 🥿⚽",
  },
  {
    id: "delivery",
    question: "Do you deliver?",
    answer:
      "Yes! We deliver across all of Pakistan. 🚚 Contact us on WhatsApp to place an order and confirm delivery details.",
  },
  {
    id: "timings",
    question: "What are your timings?",
    answer:
      "All our stores are open daily from 10 AM to 9 PM. 🕙 Visit us any day of the week!",
  },
  {
    id: "branches",
    question: "Where are your branches?",
    answer:
      "We have 3 branches in Karachi: 📍 Lighthouse, 📍 DHA (Phase V), and 📍 Gulshan-e-Iqbal. See the Branches section for full addresses.",
  },
  {
    id: "order",
    question: "How can I order?",
    answer:
      "Simply contact us on WhatsApp! 💬 Our team will help you choose the right product and arrange delivery or pickup.",
  },
];

export const AI_FEATURES = [
  {
    icon: "🤖",
    title: "AI Sales Assistant",
    description: "24/7 intelligent assistant that understands customer queries in Urdu & English",
    status: "Coming Soon",
  },
  {
    icon: "🎯",
    title: "Smart Product Recommendations",
    description: "AI-powered suggestions based on customer preferences and purchase history",
    status: "Coming Soon",
  },
  {
    icon: "💬",
    title: "WhatsApp Automation",
    description: "Automated order tracking, confirmations, and follow-ups via WhatsApp",
    status: "Coming Soon",
  },
  {
    icon: "📊",
    title: "Lead Generation AI",
    description: "Intelligent lead capture and nurturing to convert visitors into customers",
    status: "Coming Soon",
  },
  {
    icon: "🎧",
    title: "Customer Support Bot",
    description: "Instant responses to common queries — reducing response time to seconds",
    status: "Coming Soon",
  },
  {
    icon: "🌐",
    title: "Urdu + English Support",
    description: "Full bilingual AI support for Pakistan's diverse customer base",
    status: "Coming Soon",
  },
];

export const WHY_US = [
  {
    icon: "✅",
    title: "Trusted Since 2010",
    description: "Over a decade of serving Karachi's sports community with quality products.",
  },
  {
    icon: "🏪",
    title: "3 Prime Locations",
    description: "Conveniently located in Lighthouse, DHA, and Gulshan-e-Iqbal.",
  },
  {
    icon: "🚚",
    title: "All Pakistan Delivery",
    description: "We ship to every corner of Pakistan. Order from anywhere.",
  },
  {
    icon: "💯",
    title: "Authentic Products",
    description: "100% genuine sportswear from top international brands.",
  },
  {
    icon: "💬",
    title: "WhatsApp Support",
    description: "Instant customer service via WhatsApp — 7 days a week.",
  },
  {
    icon: "🏆",
    title: "51K+ Community",
    description: "Trusted by over 51,000 followers and thousands of happy customers.",
  },
];
