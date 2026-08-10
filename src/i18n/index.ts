import { useEffect, useState, useSyncExternalStore } from "react";

export type Lang = "en" | "mr" | "hi";

const dict = {
  en: {
    brand: "Nashik Mahakumbh",
    tagline: "Sacred Waters. Living Heritage.",
    nav_home: "Home",
    nav_heritage: "Heritage",
    nav_snan: "Snan Calendar",
    nav_facilities: "Facilities",
    nav_routes: "Routes & Parking",
    nav_darshan: "Virtual Darshan",
    nav_booking: "Booking",
    nav_lostfound: "Lost & Found",
    nav_alerts: "Alerts",
    nav_sos: "Emergency",
    nav_media: "Media",
    nav_notices: "Notices",
    nav_departments: "Departments",
    nav_faq: "FAQ",
    nav_search: "Search",
    nav_kumbhdoot: "KumbhDoot AI",
    nav_admin: "Admin",
    nav_mobile: "Mobile App",
    hero_kicker: "Simhastha Kumbh Mela · Nashik–Trimbakeshwar 2027",
    hero_title: "Where a river becomes a prayer.",
    hero_sub: "The official citizen portal for pilgrims, families and volunteers. Snan dates, live crowd advisories, facilities, transport, and KumbhDoot — your AI guide in your language.",
    hero_cta_primary: "Plan your Snan",
    hero_cta_secondary: "Ask KumbhDoot",
    footer_rights: "Government of Maharashtra · Nashik Municipal Corporation",
    ask_kumbhdoot: "Ask KumbhDoot anything",
    switch_language: "Language",
    accessibility: "Accessibility",
    sos: "Emergency SOS",
    live_now: "Live now",
    view_all: "View all",
    // Facilities & GIS map
    fac_kicker: "Facilities & GIS Map",
    fac_title: "Find everything you need.",
    fac_sub: "Search ghats, medical camps, parking, Anna Kshetras, help desks and sanitation blocks. KumbhDoot can open any of them here directly.",
    fac_search: "Search landmark, ghat, parking…",
    fac_all: "All",
    fac_results: "facilities",
    fac_none: "No facilities match your search.",
    fac_focused: "Opened from KumbhDoot",
    fac_directions: "Directions",
    fac_clear: "Clear",
    type_ghat: "Ghat",
    type_medical: "Medical",
    type_parking: "Parking",
    type_toilet: "Sanitation",
    type_food: "Anna Kshetra",
    type_info: "Help Desk",
    type_temple: "Temple",
    type_lostfound: "Lost & Found",
    // Virtual darshan
    dar_kicker: "Virtual Darshan",
    dar_title: "Attend the aarti, from anywhere.",
    dar_sub: "Live-streamed with permission from temple trusts. Switch sources instantly and follow today's darshan schedule.",
    dar_sources: "Darshan sources",
    dar_schedule: "Today's darshan schedule",
    dar_live: "LIVE",
    dar_watching: "watching",
    dar_upcoming: "Upcoming",
    dar_notify: "Notify me",
    dar_switch: "Switch camera",
    dar_placeholder: "Stream placeholder — official feed connects here",

  },
  mr: {
    brand: "नाशिक महाकुंभ",
    tagline: "पवित्र जल. जिवंत वारसा.",
    nav_home: "मुख्यपृष्ठ",
    nav_heritage: "वारसा",
    nav_snan: "स्नान दिनदर्शिका",
    nav_facilities: "सुविधा",
    nav_routes: "मार्ग व पार्किंग",
    nav_darshan: "आभासी दर्शन",
    nav_booking: "आरक्षण",
    nav_lostfound: "हरवले-सापडले",
    nav_alerts: "सूचना",
    nav_sos: "आपत्कालीन",
    nav_media: "प्रसारमाध्यमे",
    nav_notices: "सूचना",
    nav_departments: "विभाग",
    nav_faq: "प्रश्नोत्तरे",
    nav_search: "शोध",
    nav_kumbhdoot: "कुंभदूत AI",
    nav_admin: "प्रशासन",
    nav_mobile: "मोबाइल अ‍ॅप",
    hero_kicker: "सिंहस्थ कुंभमेळा · नाशिक–त्र्यंबकेश्वर २०२७",
    hero_title: "जिथे नदी प्रार्थना बनते.",
    hero_sub: "भाविक, कुटुंबे आणि स्वयंसेवकांसाठी अधिकृत नागरिक पोर्टल. स्नान तिथी, थेट सूचना, सुविधा, वाहतूक आणि तुमच्या भाषेतील कुंभदूत AI मार्गदर्शक.",
    hero_cta_primary: "स्नानाची योजना करा",
    hero_cta_secondary: "कुंभदूताला विचारा",
    footer_rights: "महाराष्ट्र शासन · नाशिक महानगरपालिका",
    ask_kumbhdoot: "कुंभदूताला काहीही विचारा",
    switch_language: "भाषा",
    accessibility: "सुलभता",
    sos: "आपत्कालीन SOS",
    live_now: "थेट",
    view_all: "सर्व पहा",
  },
  hi: {
    brand: "नासिक महाकुंभ",
    tagline: "पवित्र जल. जीवंत विरासत.",
    nav_home: "मुख्य पृष्ठ",
    nav_heritage: "विरासत",
    nav_snan: "स्नान कैलेंडर",
    nav_facilities: "सुविधाएँ",
    nav_routes: "मार्ग व पार्किंग",
    nav_darshan: "वर्चुअल दर्शन",
    nav_booking: "बुकिंग",
    nav_lostfound: "खोया-पाया",
    nav_alerts: "सूचनाएँ",
    nav_sos: "आपातकाल",
    nav_media: "मीडिया",
    nav_notices: "सूचनाएँ",
    nav_departments: "विभाग",
    nav_faq: "सामान्य प्रश्न",
    nav_search: "खोज",
    nav_kumbhdoot: "कुंभदूत AI",
    nav_admin: "प्रशासन",
    nav_mobile: "मोबाइल ऐप",
    hero_kicker: "सिंहस्थ कुंभ मेला · नासिक–त्र्यंबकेश्वर २०२७",
    hero_title: "जहाँ नदी प्रार्थना बन जाती है।",
    hero_sub: "श्रद्धालुओं, परिवारों और स्वयंसेवकों के लिए आधिकारिक नागरिक पोर्टल। स्नान तिथियाँ, लाइव अलर्ट, सुविधाएँ, परिवहन और आपकी भाषा में कुंभदूत AI गाइड।",
    hero_cta_primary: "स्नान की योजना बनाएँ",
    hero_cta_secondary: "कुंभदूत से पूछें",
    footer_rights: "महाराष्ट्र सरकार · नासिक नगर निगम",
    ask_kumbhdoot: "कुंभदूत से कुछ भी पूछें",
    switch_language: "भाषा",
    accessibility: "सुलभता",
    sos: "आपात SOS",
    live_now: "लाइव",
    view_all: "सभी देखें",
  },
} as const;

export type DictKey = keyof (typeof dict)["en"];

const listeners = new Set<() => void>();
let current: Lang = "en";

function read(): Lang {
  if (typeof window === "undefined") return "en";
  const v = window.localStorage.getItem("kumbh.lang");
  return (v === "mr" || v === "hi" || v === "en") ? v : "en";
}

export function setLang(l: Lang) {
  current = l;
  if (typeof window !== "undefined") {
    window.localStorage.setItem("kumbh.lang", l);
    document.documentElement.lang = l;
  }
  listeners.forEach((fn) => fn());
}

export function useLang(): Lang {
  return useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => { listeners.delete(cb); }; },
    () => current,
    () => "en",
  );
}

export function useT() {
  const lang = useLang();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const stored = read();
    current = stored;
    document.documentElement.lang = stored;
    listeners.forEach((fn) => fn());
    setReady(true);
  }, []);
  const l = ready ? lang : "en";
  return {
    t: (k: DictKey) => dict[l][k] ?? dict.en[k],
    lang: l,
    setLang,
  };
}
