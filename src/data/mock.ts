// Mock knowledge base for the Nashik Mahakumbh POC.

export const SNAN_DATES = [
  { date: "2027-08-02", name: "Pratham Shahi Snan", nameMr: "प्रथम शाही स्नान", muhurat: "04:12 – 06:48", crowd: "Very High" },
  { date: "2027-08-26", name: "Second Shahi Snan", nameMr: "द्वितीय शाही स्नान", muhurat: "03:58 – 06:22", crowd: "Very High" },
  { date: "2027-09-11", name: "Amavasya Snan", nameMr: "अमावस्या स्नान", muhurat: "04:20 – 07:04", crowd: "High" },
  { date: "2027-09-25", name: "Trutiya Shahi Snan", nameMr: "तृतीय शाही स्नान", muhurat: "04:02 – 06:40", crowd: "Very High" },
  { date: "2027-10-06", name: "Purnima Snan", nameMr: "पौर्णिमा स्नान", muhurat: "05:15 – 07:30", crowd: "Moderate" },
];

export type Facility = {
  id: string;
  name: string;
  nameMr: string;
  type: "ghat" | "medical" | "parking" | "toilet" | "food" | "info" | "temple" | "lostfound";
  x: number; // 0-100 SVG coord
  y: number;
  lat: number; // real-world latitude
  lng: number; // real-world longitude
  meta?: string;
};

export const FACILITIES: Facility[] = [
  { id: "ramkund", name: "Ramkund Ghat", nameMr: "रामकुंड घाट", type: "ghat", x: 42, y: 55, meta: "Main bathing ghat", lat: 20.0075, lng: 73.79 },
  { id: "trimbakghat", name: "Trimbak Ghat", nameMr: "त्र्यंबक घाट", type: "ghat", x: 20, y: 42, lat: 19.9333, lng: 73.53 },
  { id: "gangaghat", name: "Gangapur Ghat", nameMr: "गंगापूर घाट", type: "ghat", x: 68, y: 60, lat: 20.0192, lng: 73.748 },
  { id: "med1", name: "Central Medical Camp", nameMr: "मध्यवर्ती वैद्यकीय शिबिर", type: "medical", x: 46, y: 48, meta: "24×7, ambulance", lat: 20.023, lng: 73.805 },
  { id: "med2", name: "Trimbakeshwar Clinic", nameMr: "त्र्यंबकेश्वर दवाखाना", type: "medical", x: 18, y: 38, lat: 19.9345, lng: 73.532 },
  { id: "park1", name: "Tapovan Parking", nameMr: "तपोवन पार्किंग", type: "parking", x: 55, y: 30, meta: "2,400 cars", lat: 20.0265, lng: 73.812 },
  { id: "park2", name: "Panchavati Parking", nameMr: "पंचवटी पार्किंग", type: "parking", x: 38, y: 62, lat: 20.011, lng: 73.7935 },
  { id: "food1", name: "Anna Kshetra", nameMr: "अन्नक्षेत्र", type: "food", x: 48, y: 58, meta: "Free meals 24×7", lat: 20.009, lng: 73.796 },
  { id: "info1", name: "Help Desk – Main Gate", nameMr: "मदत केंद्र – मुख्य द्वार", type: "info", x: 50, y: 20, lat: 20.0055, lng: 73.7885 },
  { id: "temple1", name: "Kalaram Temple", nameMr: "काळाराम मंदिर", type: "temple", x: 44, y: 50, lat: 20.0106, lng: 73.7913 },
  { id: "temple2", name: "Trimbakeshwar Temple", nameMr: "त्र्यंबकेश्वर मंदिर", type: "temple", x: 16, y: 40, lat: 19.9328, lng: 73.5297 },
  { id: "toilet1", name: "Sanitation Block A", nameMr: "स्वच्छता विभाग A", type: "toilet", x: 52, y: 65, lat: 20.007, lng: 73.7975 },
  { id: "lf1", name: "Lost & Found Booth", nameMr: "हरवले-सापडले केंद्र", type: "lostfound", x: 34, y: 45, lat: 20.0083, lng: 73.789 },
];

export const ALERTS = [
  { id: "a1", severity: "high", title: "Heavy crowd at Ramkund", body: "Please use Gangapur Ghat 06:00–09:00.", time: "12 min ago" },
  { id: "a2", severity: "medium", title: "Route diversion NH-3", body: "Heavy vehicles diverted via Sinnar bypass.", time: "38 min ago" },
  { id: "a3", severity: "info", title: "Weather advisory", body: "Light rain expected after 18:00. Carry cover.", time: "1 h ago" },
  { id: "a4", severity: "low", title: "Free shuttle added", body: "Extra shuttles from Nashik Road station.", time: "2 h ago" },
];

export const LOST_FOUND = [
  { id: "L102", type: "Person", desc: "Elderly gentleman, blue kurta", location: "Ramkund", status: "Reunited", time: "10:24" },
  { id: "L118", type: "Bag", desc: "Brown backpack, medical kit inside", location: "Tapovan Parking", status: "Open", time: "11:02" },
  { id: "L131", type: "Child", desc: "Girl age 6, yellow frock", location: "Anna Kshetra", status: "Reunited", time: "11:44" },
  { id: "L156", type: "Phone", desc: "Redmi Note, blue case", location: "Info Booth", status: "Open", time: "12:15" },
];

export const DEPARTMENTS = [
  { id: "police", name: "Nashik Police", head: "IPS Mrunal Deshpande", phone: "100", notice: "Bag inspections at all entry gates." },
  { id: "health", name: "Public Health", head: "Dr. Prashant Salunkhe", phone: "108", notice: "Free health camps at 12 locations." },
  { id: "fire", name: "Fire & Emergency", head: "Chief Officer Anup Kadam", phone: "101", notice: "No open flames in tent zones." },
  { id: "transport", name: "Transport", head: "S. Joshi (RTO)", phone: "1073", notice: "Shuttle every 8 min on Blue Route." },
  { id: "sanitation", name: "Sanitation", head: "Meera Patil", phone: "1800-11-33", notice: "24×7 cleaning drives across ghats." },
  { id: "temple", name: "Devasthan Trust", head: "Trustee Board", phone: "-", notice: "Pooja bookings via approved counters only." },
];

export const NEWS = [
  { id: "n1", title: "1.2 crore pilgrims expected at first Shahi Snan", date: "2027-07-20", tag: "Coverage" },
  { id: "n2", title: "New foot-over-bridge inaugurated at Ramkund", date: "2027-07-18", tag: "Infra" },
  { id: "n3", title: "KumbhDoot AI live in Marathi, Hindi and English", date: "2027-07-15", tag: "Technology" },
  { id: "n4", title: "Green Kumbh: 4,200 volunteers pledged", date: "2027-07-12", tag: "Sustainability" },
  { id: "n5", title: "Sadhu procession route published", date: "2027-07-10", tag: "Culture" },
  { id: "n6", title: "Drone survey covers 92 km² of Kumbh area", date: "2027-07-06", tag: "Security" },
];

export const FAQ = [
  { q: "When are the Shahi Snan dates?", a: "Three Shahi Snans are scheduled: 2 Aug, 26 Aug, and 25 Sept 2027, each with a specific muhurat window." },
  { q: "Is there a fee to attend?", a: "No. Entry to all public ghats, darshan queues and Anna Kshetras is free." },
  { q: "Where should I park?", a: "Use Tapovan or Panchavati designated parking. Private vehicles are restricted within 3 km of Ramkund during Shahi Snan days." },
  { q: "How do I find a lost family member?", a: "Visit the nearest Help Desk or use the Lost & Found section on this portal. KumbhDoot can guide you to the closest booth." },
  { q: "Is KumbhDoot free to use?", a: "Yes, KumbhDoot is a free multilingual AI assistant available in Marathi, Hindi and English by voice or text." },
  { q: "Are the ghats accessible for elderly and disabled visitors?", a: "Yes — ramp access, wheelchairs, and priority queues are available at Ramkund and Gangapur Ghat." },
  { q: "What is the full Kumbh period for 2027?", a: "The Simhastha runs 31 Oct 2026 – 24 Jul 2028, with the major bathing period between 15 June and 30 September 2027." },
  { q: "Which languages does the portal support?", a: "Marathi, Hindi and English at minimum. KumbhDoot understands 20+ Indian languages and 6 UN languages by voice or text." },
  { q: "How do I register as a vendor or volunteer?", a: "Vendor licensing and volunteer shift registration open through the Notices section — every application receives a tracked reference number." },
  { q: "Are Park-&-Ride shuttles free?", a: "Yes. All P1–P5 Park-&-Ride shuttles are free, wheelchair accessible and run every 7–15 minutes on peak days." },
];

// Compact JSON for the KumbhDoot system prompt
export function knowledgeSummary() {
  return {
    event: "Nashik-Trimbakeshwar Simhastha Kumbh Mela 2027",
    snan_dates: SNAN_DATES.map((d) => ({ date: d.date, name: d.name, muhurat: d.muhurat, crowd: d.crowd })),
    facilities: FACILITIES.map((f) => ({ id: f.id, name: f.name, type: f.type, meta: f.meta })),
    emergency: { police: "100", medical: "108", fire: "101", control_room: "1800-233-2422" },
    parking: ["Tapovan Parking (2400 cars)", "Panchavati Parking"],
    routes: ["Blue shuttle: Nashik Road Station → Ramkund every 8 min", "Green shuttle: Trimbakeshwar → Kalaram Temple"],
  };
}

/* ============================================================
   Content sourced from the NTKMA POC brief (menu + content set)
   ============================================================ */

// Live ticker advisories shown across the portal
export const TICKER = [
  { t: "Crowd at Ramkund Ghat", v: "Moderate · 58%", s: "warn" },
  { t: "Traffic", v: "Diversion at Dwarka Circle until 11:00", s: "warn" },
  { t: "Weather · Nashik", v: "27°C, light clouds", s: "info" },
  { t: "Godavari level", v: "Normal", s: "ok" },
  { t: "Next Amrut Snan", v: "31 Aug 2027", s: "info" },
  { t: "Shuttle S2 (P3 → Ramkund)", v: "every 7 min", s: "ok" },
  { t: "Advisory", v: "Carry ID & note your gate number", s: "crit" },
] as const;

// Official mela window
export const MELA_PERIOD = {
  full: "31 Oct 2026 – 24 Jul 2028",
  major: "15 Jun – 30 Sep 2027",
  scale: "12 crore+ pilgrims expected",
};

// Persona-aware quick access
export type TileKey =
  | "reach" | "snan" | "live" | "near" | "emg" | "faq" | "vr" | "admin" | "reg" | "vol";

export const TILE_DEFS: Record<TileKey, { title: string; sub: string; to: string }> = {
  reach: { title: "How to Reach", sub: "Air · Rail · Road", to: "/routes" },
  snan: { title: "Snan Dates & Timings", sub: "Bathing windows", to: "/snan-calendar" },
  live: { title: "Live Updates", sub: "Crowd · traffic", to: "/alerts" },
  near: { title: "Facilities Near Me", sub: "Around you", to: "/facilities" },
  emg: { title: "Emergency Contacts", sub: "One-tap help", to: "/sos" },
  faq: { title: "Notices & FAQs", sub: "Get answers", to: "/faq" },
  vr: { title: "Virtual Darshan", sub: "360° & live", to: "/darshan" },
  admin: { title: "MIS Dashboard", sub: "Operations", to: "/admin/mis" },
  reg: { title: "Vendor Registration", sub: "Apply & manage", to: "/notices" },
  vol: { title: "Volunteer Desk", sub: "Tasks & shifts", to: "/departments" },
};

export const PERSONAS: { id: string; greet: string; sub: string; tiles: TileKey[] }[] = [
  { id: "Pilgrim", greet: "Namaste, Pilgrim", sub: "Your most-used services, surfaced first for your journey.", tiles: ["reach", "snan", "near", "emg", "vr", "faq"] },
  { id: "Tourist", greet: "Welcome, traveller", sub: "Discover, navigate and experience the Kumbh with ease.", tiles: ["reach", "vr", "near", "snan", "faq", "emg"] },
  { id: "Sadhu", greet: "Pranam", sub: "Akhara schedules, ghat access and ritual timings up front.", tiles: ["snan", "vr", "near", "reach", "emg", "faq"] },
  { id: "Volunteer", greet: "Thank you for serving", sub: "Your shifts, tasks and the help desks you support.", tiles: ["vol", "live", "near", "emg", "faq", "reach"] },
  { id: "Official", greet: "Welcome, Officer", sub: "Operational tools and the live command picture, first.", tiles: ["admin", "live", "emg", "near", "faq", "reach"] },
  { id: "Vendor", greet: "Welcome, partner", sub: "Registration, licences and your stall logistics.", tiles: ["reg", "near", "live", "faq", "reach", "emg"] },
];

// Official notices / documents (CMS published)
export type Notice = {
  id: string; d: string; m: string; cat: "Tender" | "GR" | "Press" | "Advisory";
  title: string; dept: string; langs: string; featured: boolean;
};

export const NOTICES: Notice[] = [
  { id: "N-101", d: "12", m: "Jun", cat: "Tender", title: "EoI for sanitation services in Sector 4", dept: "Sanitation Dept", langs: "English / Marathi", featured: true },
  { id: "N-102", d: "10", m: "Jun", cat: "GR", title: "Traffic plan & one-way routes for Amrut Snan days", dept: "Police / Traffic", langs: "Marathi", featured: true },
  { id: "N-103", d: "08", m: "Jun", cat: "Press", title: "NTKMA briefs media on digital ecosystem readiness", dept: "Public Relations Office", langs: "Hindi / English", featured: false },
  { id: "N-104", d: "05", m: "Jun", cat: "Advisory", title: "Health advisory: heat & hydration during major period", dept: "Health Dept", langs: "All languages", featured: false },
  { id: "N-105", d: "02", m: "Jun", cat: "Tender", title: "RFP 04/2026 — Web Portal & Mobile Application", dept: "IT Cell", langs: "English", featured: true },
  { id: "N-106", d: "28", m: "May", cat: "GR", title: "Vendor licensing & rate-list display norms", dept: "Markets Dept", langs: "Marathi", featured: false },
  { id: "N-107", d: "24", m: "May", cat: "Advisory", title: "Akhara procession route & timing notification", dept: "Mela Authority", langs: "Marathi / Hindi", featured: false },
  { id: "N-108", d: "18", m: "May", cat: "Press", title: "Park-&-Ride capacity raised to 42,000 vehicles", dept: "Transport Dept", langs: "English / Marathi", featured: false },
];

// Travel — how to reach
export const TRAVEL_MODES = [
  { mode: "By Air", detail: "Nashik (Ozar) Airport — 24 km. Seasonal Kumbh flights from Mumbai, Delhi, Ahmedabad, Hyderabad. Prepaid taxi and shuttle S5 to Central Camp every 20 min." },
  { mode: "By Rail", detail: "Nashik Road & Devlali stations with 180+ special Kumbh trains. Holding areas, free drinking water and shuttle S1 to Ramkund every 8 min." },
  { mode: "By Road", detail: "NH-160 (Mumbai–Agra) and Samruddhi Expressway. MSRTC runs 1,200 extra buses from Mumbai, Pune, Chh. Sambhajinagar and Shirdi." },
];

export const PARK_RIDE = [
  { id: "P1", name: "Pathardi Parking", bays: 3100, status: "Filling", shuttle: "S3 → Ramkund · 8 min" },
  { id: "P2", name: "Dwarka Circle Lot", bays: 1800, status: "Available", shuttle: "S4 → Kalaram · 10 min" },
  { id: "P3", name: "Tapovan Park-&-Ride", bays: 2400, status: "Available", shuttle: "S2 → Ramkund · 7 min" },
  { id: "P4", name: "Satpur Ground", bays: 3800, status: "Available", shuttle: "S6 → Gangapur Ghat · 12 min" },
  { id: "P5", name: "Trimbak Road Overflow", bays: 5200, status: "Available", shuttle: "S7 → Trimbakeshwar · 15 min" },
];

// Simhastha timeline (Info Hub)
export const TIMELINE = [
  { year: "Ancient", title: "Samudra Manthan", body: "Drops of amrit fall at Nashik, Prayagraj, Haridwar and Ujjain — the four Kumbh cities." },
  { year: "8th c.", title: "Adi Shankaracharya", body: "The akhara tradition is formalised, giving the Simhastha its monastic processions." },
  { year: "1789", title: "First recorded clash & reform", body: "Ghat allocation between Vaishnav and Shaiva akharas is codified at Ramkund and Trimbakeshwar." },
  { year: "2015", title: "Simhastha 2015", body: "Nearly 1 crore pilgrims bathed across the three Shahi Snans with the first digital crowd-monitoring pilot." },
  { year: "2027", title: "Simhastha 2027", body: "A fully digital Kumbh — AI assistance, GIS facilities, real-time MIS and multilingual citizen services." },
];

// Emergency directory
export const EMERGENCY_CONTACTS = [
  { name: "Police Control Room", num: "100" },
  { name: "Medical / Ambulance", num: "108" },
  { name: "Fire & Rescue", num: "101" },
  { name: "Mela Control Room", num: "1800-233-2422" },
  { name: "Women Helpline", num: "1091" },
  { name: "Child Helpline", num: "1098" },
  { name: "Disaster Management", num: "1077" },
  { name: "Tourist Helpline", num: "1363" },
];
