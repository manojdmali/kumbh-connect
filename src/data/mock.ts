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
  meta?: string;
};

export const FACILITIES: Facility[] = [
  { id: "ramkund", name: "Ramkund Ghat", nameMr: "रामकुंड घाट", type: "ghat", x: 42, y: 55, meta: "Main bathing ghat" },
  { id: "trimbakghat", name: "Trimbak Ghat", nameMr: "त्र्यंबक घाट", type: "ghat", x: 20, y: 42 },
  { id: "gangaghat", name: "Gangapur Ghat", nameMr: "गंगापूर घाट", type: "ghat", x: 68, y: 60 },
  { id: "med1", name: "Central Medical Camp", nameMr: "मध्यवर्ती वैद्यकीय शिबिर", type: "medical", x: 46, y: 48, meta: "24×7, ambulance" },
  { id: "med2", name: "Trimbakeshwar Clinic", nameMr: "त्र्यंबकेश्वर दवाखाना", type: "medical", x: 18, y: 38 },
  { id: "park1", name: "Tapovan Parking", nameMr: "तपोवन पार्किंग", type: "parking", x: 55, y: 30, meta: "2,400 cars" },
  { id: "park2", name: "Panchavati Parking", nameMr: "पंचवटी पार्किंग", type: "parking", x: 38, y: 62 },
  { id: "food1", name: "Anna Kshetra", nameMr: "अन्नक्षेत्र", type: "food", x: 48, y: 58, meta: "Free meals 24×7" },
  { id: "info1", name: "Help Desk – Main Gate", nameMr: "मदत केंद्र – मुख्य द्वार", type: "info", x: 50, y: 20 },
  { id: "temple1", name: "Kalaram Temple", nameMr: "काळाराम मंदिर", type: "temple", x: 44, y: 50 },
  { id: "temple2", name: "Trimbakeshwar Temple", nameMr: "त्र्यंबकेश्वर मंदिर", type: "temple", x: 16, y: 40 },
  { id: "toilet1", name: "Sanitation Block A", nameMr: "स्वच्छता विभाग A", type: "toilet", x: 52, y: 65 },
  { id: "lf1", name: "Lost & Found Booth", nameMr: "हरवले-सापडले केंद्र", type: "lostfound", x: 34, y: 45 },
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
