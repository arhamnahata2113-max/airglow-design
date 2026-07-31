export type Brand = { slug: string; name: string; tagline: string; color: string };
export const brands: Brand[] = [
  { slug: "mitsubishi-electric", name: "Mitsubishi Electric", tagline: "Japanese precision cooling", color: "#E60012" },
  { slug: "daikin", name: "Daikin", tagline: "World's #1 AC brand", color: "#0086C9" },
  { slug: "lg", name: "LG", tagline: "Dual Inverter innovation", color: "#A50034" },
  { slug: "voltas", name: "Voltas", tagline: "India's most trusted", color: "#004B8D" },
  { slug: "blue-star", name: "Blue Star", tagline: "Built for tropical climates", color: "#005EB8" },
  { slug: "carrier", name: "Carrier", tagline: "The father of air conditioning", color: "#003C71" },
  { slug: "hitachi", name: "Hitachi", tagline: "Inspire the next", color: "#E60027" },
  { slug: "panasonic", name: "Panasonic", tagline: "A better life, a better world", color: "#0F4C9C" },
  { slug: "samsung", name: "Samsung", tagline: "WindFree cooling technology", color: "#1428A0" },
];

export type Product = {
  id: string;
  name: string;
  brand: string;
  brandSlug: string;
  type: "Split" | "Window" | "Cassette" | "Tower" | "VRF";
  tonnage: 1 | 1.5 | 2 | 3;
  stars: 3 | 4 | 5;
  inverter: boolean;
  price: number;
  mrp: number;
  features: string[];
  details?: { label: string; value: string }[];
};

export const products: Product[] = [
  { id: "p1", name: "MSY-JW18VF 5-Star Inverter", brand: "Mitsubishi Electric", brandSlug: "mitsubishi-electric", type: "Split", tonnage: 1.5, stars: 5, inverter: true, price: 62990, mrp: 74990, features: ["Econo Cool", "Anti-Allergy Filter", "Silent Operation 21dB"] },
  { id: "p2", name: "FTKF50 Daikin Inverter", brand: "Daikin", brandSlug: "daikin", type: "Split", tonnage: 1.5, stars: 5, inverter: true, price: 54990, mrp: 65990, features: ["PM 2.5 Filter", "Coanda Airflow", "Copper Condenser"], details: [
    { label: "Capacity", value: "1.5 Ton" },
    { label: "Energy Rating", value: "5-Star (ISEER: up to 5.8 to 6.2 depending on the exact sub-model)" },
    { label: "Compressor", value: "Neo Swing Inverter Compressor (reduces friction, vibration, and refrigerant gas leaks)" },
    { label: "Refrigerant", value: "R-32 (Eco-friendly with zero Ozone Depletion Potential)" },
    { label: "Condenser Coil", value: "100% Copper with anti-corrosion coating" },
  ] },
  { id: "p3", name: "LG AI Dual Inverter 1.5T", brand: "LG", brandSlug: "lg", type: "Split", tonnage: 1.5, stars: 5, inverter: true, price: 49990, mrp: 62990, features: ["AI Convertible 6-in-1", "HD Filter with Anti-Virus", "Ocean Black Protection"] },
  { id: "p4", name: "Voltas 185V Vectra Elegant", brand: "Voltas", brandSlug: "voltas", type: "Split", tonnage: 1.5, stars: 5, inverter: true, price: 42990, mrp: 55990, features: ["Adjustable 4-in-1", "Turbo Mode", "Anti-Dust Filter"] },
  { id: "p5", name: "Blue Star 5CNHW18PAFU", brand: "Blue Star", brandSlug: "blue-star", type: "Split", tonnage: 1.5, stars: 5, inverter: true, price: 46990, mrp: 58990, features: ["iFeel Technology", "Precision Cooling", "Nano BluProtect"] },
  { id: "p6", name: "Carrier Ester Neo Xtreme", brand: "Carrier", brandSlug: "carrier", type: "Split", tonnage: 1.5, stars: 5, inverter: true, price: 44990, mrp: 57990, features: ["Flexicool Inverter", "Cold Plasma Filter", "Insta Cool"] },
  { id: "p7", name: "Hitachi Kashikoi 5400X", brand: "Hitachi", brandSlug: "hitachi", type: "Split", tonnage: 1.5, stars: 5, inverter: true, price: 58990, mrp: 71990, features: ["Xpandable+ Inverter", "iSense Air", "FrostWash"] },
  { id: "p8", name: "Panasonic Wi-Fi Twin Cool", brand: "Panasonic", brandSlug: "panasonic", type: "Split", tonnage: 1.5, stars: 4, inverter: true, price: 41990, mrp: 52990, features: ["Miraie Wi-Fi", "PM 0.1 Filter", "Shield Blu Anti-Corrosion"] },
  { id: "p9", name: "Samsung WindFree Elite", brand: "Samsung", brandSlug: "samsung", type: "Split", tonnage: 1.5, stars: 5, inverter: true, price: 51990, mrp: 64990, features: ["WindFree Cooling", "AI Auto Cooling", "Easy Filter Plus"] },
  { id: "p10", name: "Daikin JTKM50U Window", brand: "Daikin", brandSlug: "daikin", type: "Window", tonnage: 1.5, stars: 3, inverter: false, price: 32990, mrp: 39990, features: ["Neo Swing Compressor", "Copper Coil", "Anti-Dust Filter"] },
  { id: "p11", name: "Voltas Verdant Cassette 3T", brand: "Voltas", brandSlug: "voltas", type: "Cassette", tonnage: 3, stars: 5, inverter: true, price: 89990, mrp: 109990, features: ["360° Airflow", "Auto Restart", "R32 Refrigerant"] },
  { id: "p12", name: "Blue Star VRF Outdoor 8HP", brand: "Blue Star", brandSlug: "blue-star", type: "VRF", tonnage: 3, stars: 5, inverter: true, price: 289990, mrp: 349990, features: ["8HP VRF System", "Long Piping 165m", "Multi-Zone Control"] },
];

export type Service = { slug: string; title: string; desc: string; icon: string };
export const services: Service[] = [
  { slug: "installation", title: "AC Installation", desc: "Certified technicians, factory-standard installation with 6-month workmanship warranty.", icon: "Wrench" },
  { slug: "amc", title: "AMC Plans", desc: "Comprehensive & preventive AMC with priority response and free service visits.", icon: "ShieldCheck" },
  { slug: "repair", title: "Repair & Gas Refill", desc: "Same-day diagnosis, genuine spares, R32/R410A gas top-ups with pressure test.", icon: "Cog" },
  { slug: "commercial", title: "Commercial HVAC", desc: "VRF/VRV, chillers, ducted systems, and cooling audits for offices, retail, and hotels.", icon: "Building2" },
  { slug: "cleaning", title: "Deep Cleaning", desc: "Jet-pump indoor + outdoor deep clean, PM 2.5 filter service and antibacterial spray.", icon: "SprayCan" },
  { slug: "relocation", title: "Uninstall & Relocate", desc: "Safe uninstallation, gas recovery, and reinstallation at your new address.", icon: "Truck" },
];

export type AMCPlan = { name: string; price: number; period: string; features: string[]; highlight?: boolean };
export const amcPlans: AMCPlan[] = [
  { name: "Basic Care", price: 1999, period: "per AC / year", features: ["3 Preventive Visits", "Filter Cleaning", "Performance Check", "48-hour Response"] },
  { name: "Comprehensive", price: 3499, period: "per AC / year", highlight: true, features: ["4 Preventive Visits", "Gas Top-up (once)", "Free Spare Parts (up to ₹1500)", "24-hour Priority Response", "Deep Cleaning Included"] },
  { name: "Elite Cover", price: 5499, period: "per AC / year", features: ["6 Preventive Visits", "Unlimited Gas Top-up", "All Spare Parts Covered", "Same-day Response", "2 Deep Cleans / year", "PCB Replacement Covered"] },
];

export type Project = { title: string; client: string; category: string; scope: string };
export const projects: Project[] = [
  { title: "Marriott Hotels — 240 Room HVAC", client: "Marriott Group", category: "Hospitality", scope: "Daikin VRV IV, 480 indoor units, BMS integration" },
  { title: "Infosys Bangalore Tower 4", client: "Infosys", category: "IT / Corporate", scope: "Blue Star chiller retrofit, 900 TR cooling load" },
  { title: "Phoenix Mall — Retail Zone", client: "Phoenix Group", category: "Retail", scope: "Mitsubishi VRF, precision cooling for 62 stores" },
  { title: "Apollo Hospitals — ICU Wing", client: "Apollo", category: "Healthcare", scope: "HEPA-grade ducted AHU with humidity control" },
  { title: "DLF Cyber Hub Restaurants", client: "DLF", category: "F&B", scope: "Carrier cassette + kitchen exhaust for 14 outlets" },
  { title: "Reliance Fresh — Cold Chain", client: "Reliance Retail", category: "Logistics", scope: "Hitachi walk-in cold rooms, -18°C storage" },
];

export type Testimonial = { name: string; role: string; city: string; quote: string; rating: number };
export const testimonials: Testimonial[] = [
  { name: "Rajesh Malhotra", role: "Homeowner", city: "Gurgaon", rating: 5, quote: "Installed 3 Daikin ACs across our villa. The team was punctual, clean, and the copper piping work was gallery-worthy. Best price in NCR." },
  { name: "Priya Sharma", role: "Interior Designer", city: "Mumbai", rating: 5, quote: "My go-to HVAC partner for premium client projects. Their concealed installations and cassette work are truly world-class." },
  { name: "Ankit Verma", role: "Facilities Head", city: "Bangalore", rating: 5, quote: "We manage 14 corporate floors — their AMC response time is under 2 hours, every single time. Reliability is unmatched." },
  { name: "Meera Iyer", role: "Restaurant Owner", city: "Chennai", rating: 5, quote: "Retrofitted our 40-cover restaurant with Mitsubishi cassettes. Silent, cold, and beautiful. Guests actually notice." },
  { name: "Vikram Singh", role: "Homeowner", city: "Delhi", rating: 5, quote: "The EMI calculator + Get Best Price flow saved me ₹18,000 vs the brand showroom. Honest pricing, real experts." },
  { name: "Sneha Kapoor", role: "Architect", city: "Pune", rating: 5, quote: "They understand load calculations, ducting, and aesthetics. Rare combination. My studio recommends them exclusively now." },
];

export type FAQ = { q: string; a: string };
export const faqs: FAQ[] = [
  { q: "Which AC brand is best for Indian summers?", a: "For heavy usage in cities above 45°C, we recommend inverter models from Daikin, Mitsubishi Electric, or Hitachi with tropical (T3) compressor ratings. For value, LG and Voltas 5-star inverters offer excellent ROI." },
  { q: "How much does professional AC installation cost?", a: "Standard split AC installation starts at ₹1,499 including copper piping up to 3 metres, drainage, and stabilizer wiring. Concealed or high-rise installations are quoted after a site visit." },
  { q: "What does your AMC plan cover?", a: "Our Comprehensive AMC covers 4 preventive visits, one gas top-up, spare parts up to ₹1,500, deep cleaning, and 24-hour priority response for one year, per AC unit." },
  { q: "Do you offer EMI or no-cost financing?", a: "Yes — we offer 6/9/12/18-month EMI through Bajaj Finserv, HDFC, ICICI, and all major credit cards. Use our EMI calculator on any product page." },
  { q: "How fast can you install after I order?", a: "Metro cities: same-day or next-day installation for in-stock models. Tier-2 cities: within 48 hours. Commercial VRF/VRV projects follow a scheduled site plan." },
  { q: "Do you provide warranty on installation?", a: "Yes — 6 months workmanship warranty on all installations, in addition to the manufacturer's 1-year comprehensive + 10-year compressor warranty on inverter models." },
  { q: "Can I trade in my old AC?", a: "Absolutely. We offer exchange bonuses of ₹1,500–₹5,000 depending on condition, brand, and tonnage of your old unit. WhatsApp us a photo for an instant quote." },
  { q: "Do you handle commercial VRF/chiller projects?", a: "Yes — from a 5-ton office to 900+ TR chiller plants. Our commercial team handles load calc, BOQ, BMS integration, and post-commissioning AMC." },
];

export type BlogPost = { slug: string; title: string; excerpt: string; date: string; readTime: string; category: string };
export const blogPosts: BlogPost[] = [
  { slug: "inverter-vs-non-inverter", title: "Inverter vs Non-Inverter AC: The Real 5-Year Cost", excerpt: "We ran the numbers on electricity, maintenance, and lifespan across 12 real Indian households. Here's when inverters pay off — and when they don't.", date: "Mar 12, 2026", readTime: "6 min", category: "Buying Guide" },
  { slug: "ac-tonnage-guide", title: "How to Pick the Right AC Tonnage for Your Room", excerpt: "Room size, ceiling height, sun exposure, and occupancy — the four variables that decide whether your AC will actually cool.", date: "Feb 28, 2026", readTime: "5 min", category: "Buying Guide" },
  { slug: "amc-worth-it", title: "Is an AMC Actually Worth It? A Cost-Benefit Analysis", excerpt: "Averaged across 400 of our customers over 3 years — the honest answer, and when to skip the AMC.", date: "Feb 14, 2026", readTime: "7 min", category: "Maintenance" },
  { slug: "reduce-ac-electricity-bill", title: "9 Ways to Cut Your AC Electricity Bill by 30%", excerpt: "Temperature setpoint, filter cleaning, and a few tricks HVAC engineers use in their own homes.", date: "Jan 30, 2026", readTime: "4 min", category: "Tips" },
  { slug: "vrf-vs-ducted", title: "VRF vs Ducted vs Cassette: The Commercial Cooling Decision", excerpt: "Which system for which building — with real project cost benchmarks from our commercial portfolio.", date: "Jan 12, 2026", readTime: "9 min", category: "Commercial" },
  { slug: "gas-refill-truth", title: "The Truth About AC Gas Refills (You're Probably Being Overcharged)", excerpt: "Modern ACs shouldn't need gas top-ups every year. Here's how to tell if you're being scammed.", date: "Dec 22, 2025", readTime: "5 min", category: "Maintenance" },
];
