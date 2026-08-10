import { useT } from "@/i18n";

type Copy = { kicker: string; title: string; sub?: string };

/** Page-level copy in English / Marathi / Hindi, keyed by route slug. */
export const PAGE_COPY: Record<string, { en: Copy; mr: Copy; hi: Copy }> = {
  snan: {
    en: { kicker: "Snan Calendar & Muhurat", title: "Auspicious bathing dates", sub: "Three Shahi Snans anchor the 2027 Simhastha. Plan your visit around the muhurat window for the fullest blessing and lowest crowd." },
    mr: { kicker: "स्नान दिनदर्शिका व मुहूर्त", title: "पवित्र स्नानाच्या तिथी", sub: "२०२७ च्या सिंहस्थाचे केंद्रस्थान तीन शाही स्नान आहेत. सर्वाधिक पुण्य व कमी गर्दीसाठी मुहूर्ताच्या वेळेनुसार नियोजन करा." },
    hi: { kicker: "स्नान कैलेंडर व मुहूर्त", title: "पवित्र स्नान तिथियाँ", sub: "2027 सिंहस्थ का केंद्र तीन शाही स्नान हैं। सर्वाधिक पुण्य और कम भीड़ के लिए मुहूर्त के अनुसार योजना बनाएँ।" },
  },
  alerts: {
    en: { kicker: "Alerts & Advisories", title: "Stay a step ahead." },
    mr: { kicker: "सूचना व सल्ले", title: "एक पाऊल पुढे रहा." },
    hi: { kicker: "अलर्ट व परामर्श", title: "एक कदम आगे रहें।" },
  },
  routes: {
    en: { kicker: "Route & Parking Guidance", title: "Move through Nashik with ease." },
    mr: { kicker: "मार्ग व पार्किंग मार्गदर्शन", title: "नाशिकमध्ये सहज प्रवास करा." },
    hi: { kicker: "मार्ग व पार्किंग मार्गदर्शन", title: "नासिक में आसानी से आवागमन करें।" },
  },
  lostfound: {
    en: { kicker: "Lost & Found", title: "Reunions in real time." },
    mr: { kicker: "हरवले-सापडले", title: "क्षणात पुन्हा भेट." },
    hi: { kicker: "खोया-पाया", title: "पल भर में पुनर्मिलन।" },
  },
  media: {
    en: { kicker: "News & Media Gallery", title: "In the news." },
    mr: { kicker: "बातम्या व माध्यम दालन", title: "बातम्यांमध्ये." },
    hi: { kicker: "समाचार व मीडिया गैलरी", title: "समाचारों में।" },
  },
  departments: {
    en: { kicker: "Departments & Notices", title: "Every hand on deck." },
    mr: { kicker: "विभाग व सूचना", title: "प्रत्येक हात सेवेसाठी." },
    hi: { kicker: "विभाग व सूचनाएँ", title: "हर हाथ सेवा में।" },
  },
  faq: {
    en: { kicker: "FAQ + Feedback", title: "Ask. Share. Improve." },
    mr: { kicker: "प्रश्नोत्तरे + अभिप्राय", title: "विचारा. सांगा. सुधारा." },
    hi: { kicker: "सामान्य प्रश्न + प्रतिक्रिया", title: "पूछें. साझा करें. सुधारें." },
  },
  search: {
    en: { kicker: "Global Search", title: "Find anything." },
    mr: { kicker: "सर्वसमावेशक शोध", title: "काहीही शोधा." },
    hi: { kicker: "वैश्विक खोज", title: "कुछ भी खोजें।" },
  },
  booking: {
    en: { kicker: "Booking & Secure Redirect", title: "Only verified partners.", sub: "All payments happen on official Government of Maharashtra portals. You will see a secure confirmation banner before leaving this site." },
    mr: { kicker: "आरक्षण व सुरक्षित पुनर्निर्देश", title: "केवळ अधिकृत भागीदार.", sub: "सर्व व्यवहार महाराष्ट्र शासनाच्या अधिकृत पोर्टलवर होतात. ही साइट सोडण्यापूर्वी तुम्हाला सुरक्षिततेची सूचना दिसेल." },
    hi: { kicker: "बुकिंग व सुरक्षित रीडायरेक्ट", title: "केवल सत्यापित साझेदार।", sub: "सभी भुगतान महाराष्ट्र सरकार के आधिकारिक पोर्टल पर होते हैं। साइट छोड़ने से पहले सुरक्षा सूचना दिखेगी।" },
  },
  notices: {
    en: { kicker: "Documents & Notices · CMS", title: "Official departmental updates" },
    mr: { kicker: "दस्तऐवज व सूचना · CMS", title: "अधिकृत विभागीय अद्यतने" },
    hi: { kicker: "दस्तावेज़ व सूचनाएँ · CMS", title: "आधिकारिक विभागीय अपडेट" },
  },
};

export function PageHead({ id, sub }: { id: keyof typeof PAGE_COPY; sub?: string }) {
  const { lang } = useT();
  const c = PAGE_COPY[id][lang];
  const deva = lang !== "en";
  return (
    <header className="mb-8">
      <div className="text-xs uppercase tracking-widest text-accent">{c.kicker}</div>
      <h1 className={`mt-2 font-display text-4xl sm:text-5xl ${deva ? "font-deva" : ""}`}>{c.title}</h1>
      {(c.sub ?? sub) && <p className="mt-3 max-w-2xl text-muted-foreground">{c.sub ?? sub}</p>}
    </header>
  );
}
