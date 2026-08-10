// Mock knowledge base for the Nashik Mahakumbh POC.

export type SnanLangDetail = {
  name: string;
  tagline: string;
  significance: string;
  rituals: string[];
  ghats: string;
  advice: string;
};

export type SnanDate = {
  date: string;
  name: string;
  nameMr: string;
  nameHi: string;
  muhurat: string;
  crowd: string;
  crowdMr: string;
  crowdHi: string;
  detail: { en: SnanLangDetail; mr: SnanLangDetail; hi: SnanLangDetail };
  videos: { title: string; titleMr: string; titleHi: string; url: string }[];
};

export const SNAN_DATES: SnanDate[] = [
  {
    date: "2027-08-02",
    name: "Pratham Shahi Snan",
    nameMr: "प्रथम शाही स्नान",
    nameHi: "प्रथम शाही स्नान",
    muhurat: "04:12 – 06:48",
    crowd: "Very High",
    crowdMr: "अत्यधिक गर्दी",
    crowdHi: "अत्यधिक भीड़",
    detail: {
      en: {
        name: "Pratham (First) Shahi Snan",
        tagline: "The royal opening bath that formally begins the Simhastha at Nashik–Trimbakeshwar.",
        significance:
          "Jupiter's entry into Simha rashi makes the Godavari waters ritually equal to the Ganga. The first Shahi Snan is led by the Akhadas in a ceremonial procession; a dip during this window is believed to release the pilgrim from the cycle of karmic debt accumulated over twelve years.",
        rituals: [
          "Akhada procession (Peshwai) from the camps to Ramkund, led by Naga sadhus",
          "Sankalp and tarpan for ancestors on the ghat steps",
          "Three dips facing east during Brahma-muhurat, followed by Surya Arghya",
          "Dana (donation of grain, cloth, or sesame) at the Anna Kshetra",
        ],
        ghats: "Ramkund and Kushavarta Kund (Trimbakeshwar) — akhadas first, public bathing usually opens after 08:00.",
        advice:
          "Reach the holding area by 02:30. Private vehicles are restricted within 3 km of Ramkund; use Tapovan or Pathardi park-and-ride with shuttles S2/S3. Elderly pilgrims should prefer Gangapur Ghat.",
      },
      mr: {
        name: "प्रथम शाही स्नान",
        tagline: "नाशिक–त्र्यंबकेश्वर सिंहस्थाची औपचारिक सुरुवात करणारे राजसी स्नान.",
        significance:
          "गुरु सिंह राशीत प्रवेश करताच गोदावरीचे जल गंगेसमान पवित्र मानले जाते. पहिले शाही स्नान आखाड्यांच्या मिरवणुकीने होते; या मुहूर्तात केलेले स्नान बारा वर्षांतील कर्मबंधनातून मुक्ती देते अशी श्रद्धा आहे.",
        rituals: [
          "छावणीपासून रामकुंडापर्यंत नागा साधूंच्या नेतृत्वाखाली पेशवाई मिरवणूक",
          "घाटावर संकल्प व पितरांसाठी तर्पण",
          "ब्रह्ममुहूर्तावर पूर्वेकडे तोंड करून तीन डुबक्या व सूर्य अर्घ्य",
          "अन्नक्षेत्रात धान्य, वस्त्र किंवा तिळाचे दान",
        ],
        ghats: "रामकुंड व कुशावर्त कुंड (त्र्यंबकेश्वर) — प्रथम आखाडे, सर्वसामान्य भाविकांसाठी साधारण ०८:०० नंतर.",
        advice:
          "पहाटे ०२:३० पर्यंत होल्डिंग एरियात पोहोचा. रामकुंडाच्या ३ कि.मी. परिसरात खाजगी वाहनांना बंदी; तपोवन किंवा पाथर्डी पार्क-अँड-राइड व S2/S3 शटल वापरा. ज्येष्ठांनी गंगापूर घाट निवडावा.",
      },
      hi: {
        name: "प्रथम शाही स्नान",
        tagline: "नासिक–त्र्यंबकेश्वर सिंहस्थ का औपचारिक शुभारंभ करने वाला राजसी स्नान.",
        significance:
          "बृहस्पति के सिंह राशि में प्रवेश से गोदावरी का जल गंगा के समान पवित्र माना जाता है। पहला शाही स्नान अखाड़ों की शोभायात्रा के साथ होता है; इस मुहूर्त में स्नान बारह वर्षों के कर्मबंधन से मुक्ति देता है, ऐसी मान्यता है।",
        rituals: [
          "नागा साधुओं के नेतृत्व में छावनी से रामकुंड तक पेशवाई शोभायात्रा",
          "घाट पर संकल्प एवं पितरों हेतु तर्पण",
          "ब्रह्म मुहूर्त में पूर्वाभिमुख तीन डुबकियाँ और सूर्य अर्घ्य",
          "अन्नक्षेत्र में अन्न, वस्त्र या तिल का दान",
        ],
        ghats: "रामकुंड एवं कुशावर्त कुंड (त्र्यंबकेश्वर) — पहले अखाड़े, आम श्रद्धालुओं के लिए प्रायः ०८:०० के बाद।",
        advice:
          "०२:३० तक होल्डिंग क्षेत्र पहुँचें। रामकुंड के ३ कि.मी. दायरे में निजी वाहन प्रतिबंधित; तपोवन या पाथर्डी पार्क-एंड-राइड और S2/S3 शटल का उपयोग करें। वृद्धजन गंगापुर घाट चुनें।",
      },
    },
    videos: [
      { title: "Shahi Snan procession explained", titleMr: "शाही स्नान मिरवणूक — माहिती", titleHi: "शाही स्नान शोभायात्रा — जानकारी", url: "https://www.youtube.com/results?search_query=nashik+kumbh+shahi+snan+procession" },
      { title: "Ramkund darshan walkthrough", titleMr: "रामकुंड दर्शन फेरफटका", titleHi: "रामकुंड दर्शन वॉकथ्रू", url: "https://www.youtube.com/results?search_query=ramkund+nashik+darshan" },
    ],
  },
  {
    date: "2027-08-26",
    name: "Second Shahi Snan",
    nameMr: "द्वितीय शाही स्नान",
    nameHi: "द्वितीय शाही स्नान",
    muhurat: "03:58 – 06:22",
    crowd: "Very High",
    crowdMr: "अत्यधिक गर्दी",
    crowdHi: "अत्यधिक भीड़",
    detail: {
      en: {
        name: "Dwitiya (Second) Shahi Snan",
        tagline: "The most attended royal bath, with all thirteen akhadas processing in sequence.",
        significance:
          "Held on the planetary alignment considered the peak of the Simhastha, the second Shahi Snan draws the largest single-day gathering. Scriptures describe this dip as granting the merit of a thousand Ashwamedha yajnas.",
        rituals: [
          "Sequenced entry of all thirteen akhadas by traditional precedence",
          "Ganga-puja and deep-daan on the Godavari at first light",
          "Rudrabhishek at Trimbakeshwar Jyotirlinga after the bath",
          "Annadaan and cow-feeding at Panchavati",
        ],
        ghats: "Ramkund, Gangapur Ghat and Kushavarta Kund; one-way corridors are enforced all day.",
        advice:
          "Expect 3–4 hour queues. Carry ORS, cotton clothing and a printed contact card. Families should use the Gangapur Ghat window between 11:00 and 15:00.",
      },
      mr: {
        name: "द्वितीय शाही स्नान",
        tagline: "सर्वाधिक गर्दीचे शाही स्नान — तेराही आखाडे क्रमाने स्नान करतात.",
        significance:
          "सिंहस्थातील सर्वोच्च ग्रहयोगावर होणारे हे स्नान एका दिवसात सर्वाधिक भाविक आकर्षित करते. या स्नानाने सहस्र अश्वमेध यज्ञांचे पुण्य मिळते असे शास्त्र सांगते.",
        rituals: [
          "परंपरागत क्रमानुसार तेराही आखाड्यांचे स्नान",
          "पहाटेच्या प्रकाशात गोदावरीवर गंगापूजन व दीपदान",
          "स्नानानंतर त्र्यंबकेश्वर ज्योतिर्लिंगावर रुद्राभिषेक",
          "पंचवटीत अन्नदान व गोसेवा",
        ],
        ghats: "रामकुंड, गंगापूर घाट व कुशावर्त कुंड; दिवसभर एकेरी मार्ग लागू.",
        advice:
          "३–४ तास रांगेची शक्यता. ORS, सुती कपडे व संपर्क कार्ड सोबत ठेवा. कुटुंबांनी ११:०० ते १५:०० दरम्यान गंगापूर घाट निवडावा.",
      },
      hi: {
        name: "द्वितीय शाही स्नान",
        tagline: "सर्वाधिक भीड़ वाला शाही स्नान — तेरहों अखाड़े क्रमवार स्नान करते हैं।",
        significance:
          "सिंहस्थ के सर्वोच्च ग्रहयोग पर होने वाला यह स्नान एक दिन में सबसे अधिक श्रद्धालु खींचता है। शास्त्रों में इस डुबकी को सहस्र अश्वमेध यज्ञ के पुण्य के समान बताया गया है।",
        rituals: [
          "परंपरागत क्रम से तेरहों अखाड़ों का स्नान",
          "प्रातः गोदावरी पर गंगा-पूजन एवं दीपदान",
          "स्नान के बाद त्र्यंबकेश्वर ज्योतिर्लिंग पर रुद्राभिषेक",
          "पंचवटी में अन्नदान एवं गोसेवा",
        ],
        ghats: "रामकुंड, गंगापुर घाट एवं कुशावर्त कुंड; दिनभर एकतरफा मार्ग लागू।",
        advice:
          "३–४ घंटे की कतार संभव। ORS, सूती वस्त्र और संपर्क कार्ड साथ रखें। परिवार ११:०० से १५:०० के बीच गंगापुर घाट चुनें।",
      },
    },
    videos: [
      { title: "All 13 akhadas: who bathes first?", titleMr: "तेरा आखाडे — स्नानाचा क्रम", titleHi: "तेरह अखाड़े — स्नान क्रम", url: "https://www.youtube.com/results?search_query=13+akhadas+kumbh+shahi+snan+order" },
      { title: "Godavari aarti at Ramkund", titleMr: "रामकुंड गोदावरी आरती", titleHi: "रामकुंड गोदावरी आरती", url: "https://www.youtube.com/results?search_query=godavari+aarti+ramkund+nashik" },
    ],
  },
  {
    date: "2027-09-11",
    name: "Amavasya Snan",
    nameMr: "अमावस्या स्नान",
    nameHi: "अमावस्या स्नान",
    muhurat: "04:20 – 07:04",
    crowd: "High",
    crowdMr: "जास्त गर्दी",
    crowdHi: "अधिक भीड़",
    detail: {
      en: {
        name: "Amavasya Snan",
        tagline: "The new-moon bath dedicated to ancestors and pitru-shanti.",
        significance:
          "Amavasya during Simhastha is the most powerful day for shraddha and tarpan. A dip at Ramkund on this day is believed to bring peace to twenty-one generations of ancestors — Nashik's Ramkund is one of India's principal asthi-visarjan sites.",
        rituals: [
          "Pind-daan and tarpan with a purohit at Ramkund's Asthi Vilay Tirth",
          "Til-tarpan with black sesame and darbha grass",
          "Lighting a ghee lamp on the river at dusk",
          "Feeding crows, cows and mendicants after the ritual",
        ],
        ghats: "Ramkund (Asthi Vilay Tirth) and Kapaleshwar side steps; priests are stationed from 03:30.",
        advice:
          "Book a purohit slot the previous evening. Crowd is heavy but manageable; wheelchair ramps and priority queues operate at Ramkund gate 2.",
      },
      mr: {
        name: "अमावस्या स्नान",
        tagline: "पितरांना समर्पित अमावस्येचे स्नान — पितृशांतीसाठी.",
        significance:
          "सिंहस्थातील अमावस्या श्राद्ध व तर्पणासाठी सर्वाधिक फलदायी मानली जाते. या दिवशी रामकुंडात स्नान केल्याने एकवीस पिढ्यांना शांती मिळते; रामकुंड हे भारतातील प्रमुख अस्थिविसर्जन तीर्थ आहे.",
        rituals: [
          "रामकुंडाच्या अस्थिविलय तीर्थावर पुरोहितांसह पिंडदान व तर्पण",
          "काळे तीळ व दर्भासह तिल-तर्पण",
          "संध्याकाळी नदीवर तुपाचा दिवा लावणे",
          "विधीनंतर काकबली, गोग्रास व दानधर्म",
        ],
        ghats: "रामकुंड (अस्थिविलय तीर्थ) व कपालेश्वर बाजूच्या पायऱ्या; पुरोहित ०३:३० पासून उपलब्ध.",
        advice:
          "आदल्या संध्याकाळी पुरोहिताची वेळ नोंदवा. गर्दी जास्त पण नियंत्रित; रामकुंड गेट २ वर व्हीलचेअर रॅम्प व प्राधान्य रांग.",
      },
      hi: {
        name: "अमावस्या स्नान",
        tagline: "पितरों को समर्पित अमावस्या स्नान — पितृशांति हेतु।",
        significance:
          "सिंहस्थ की अमावस्या श्राद्ध और तर्पण के लिए सर्वाधिक फलदायी मानी जाती है। इस दिन रामकुंड में स्नान से इक्कीस पीढ़ियों को शांति मिलती है; रामकुंड भारत का प्रमुख अस्थि-विसर्जन तीर्थ है।",
        rituals: [
          "रामकुंड के अस्थि विलय तीर्थ पर पुरोहित सहित पिंडदान एवं तर्पण",
          "काले तिल व दर्भ से तिल-तर्पण",
          "संध्या को नदी पर घी का दीप",
          "विधि के बाद काकबलि, गोग्रास एवं दान",
        ],
        ghats: "रामकुंड (अस्थि विलय तीर्थ) एवं कपालेश्वर की सीढ़ियाँ; पुरोहित ०३:३० से उपलब्ध।",
        advice:
          "पिछली शाम पुरोहित का समय बुक करें। भीड़ अधिक पर नियंत्रित; रामकुंड गेट २ पर व्हीलचेयर रैंप एवं प्राथमिकता कतार।",
      },
    },
    videos: [
      { title: "Pind-daan at Ramkund explained", titleMr: "रामकुंड पिंडदान विधी", titleHi: "रामकुंड पिंडदान विधि", url: "https://www.youtube.com/results?search_query=ramkund+nashik+pind+daan+vidhi" },
    ],
  },
  {
    date: "2027-09-25",
    name: "Trutiya Shahi Snan",
    nameMr: "तृतीय शाही स्नान",
    nameHi: "तृतीय शाही स्नान",
    muhurat: "04:02 – 06:40",
    crowd: "Very High",
    crowdMr: "अत्यधिक गर्दी",
    crowdHi: "अत्यधिक भीड़",
    detail: {
      en: {
        name: "Trutiya (Third) Shahi Snan",
        tagline: "The closing royal bath — the akhadas' farewell dip before camps are dismantled.",
        significance:
          "The third Shahi Snan seals the Simhastha vows. Sadhus who took the twelve-year sankalp complete it here, and the akhada dhwaja (flag) is lowered at Trimbakeshwar afterwards.",
        rituals: [
          "Final Peshwai with chariots, elephants and akhada standards",
          "Dhwaja-avarohan (flag lowering) at the akhada camps",
          "Purnahuti havan on the Godavari bank",
          "Blessing distribution (bhabhut and prasad) to pilgrims",
        ],
        ghats: "Kushavarta Kund at Trimbakeshwar takes precedence; Ramkund follows in the afternoon.",
        advice:
          "Trimbakeshwar road capacity is limited — take the Trimbak shuttle from Nashik CBS. Camp dismantling begins the next day, so plan heritage visits before noon.",
      },
      mr: {
        name: "तृतीय शाही स्नान",
        tagline: "समारोपाचे शाही स्नान — छावण्या उठण्यापूर्वीचे आखाड्यांचे निरोप स्नान.",
        significance:
          "तिसरे शाही स्नान सिंहस्थ संकल्पाची सांगता करते. बारा वर्षांचा संकल्प घेतलेले साधू येथे तो पूर्ण करतात आणि नंतर त्र्यंबकेश्वरी आखाडा ध्वज उतरवला जातो.",
        rituals: [
          "रथ, हत्ती व आखाडा निशाणांसह अंतिम पेशवाई",
          "छावण्यांमध्ये ध्वजावरोहण",
          "गोदाकाठी पूर्णाहुती हवन",
          "भाविकांना भभूत व प्रसाद वाटप",
        ],
        ghats: "प्रथम त्र्यंबकेश्वरचे कुशावर्त कुंड; रामकुंड दुपारनंतर.",
        advice:
          "त्र्यंबकेश्वर मार्गाची क्षमता मर्यादित — नाशिक सीबीएसवरून त्र्यंबक शटल घ्या. दुसऱ्या दिवशी छावण्या उठतात, त्यामुळे वारसा स्थळे दुपारपूर्वी पाहा.",
      },
      hi: {
        name: "तृतीय शाही स्नान",
        tagline: "समापन शाही स्नान — छावनियाँ हटने से पूर्व अखाड़ों का विदाई स्नान।",
        significance:
          "तीसरा शाही स्नान सिंहस्थ संकल्प की पूर्णाहुति है। बारह वर्ष का संकल्प लेने वाले साधु इसे यहीं पूर्ण करते हैं और बाद में त्र्यंबकेश्वर में अखाड़ा ध्वज उतारा जाता है।",
        rituals: [
          "रथ, हाथी एवं अखाड़ा निशानों सहित अंतिम पेशवाई",
          "छावनियों में ध्वजावरोहण",
          "गोदावरी तट पर पूर्णाहुति हवन",
          "श्रद्धालुओं को भभूत एवं प्रसाद वितरण",
        ],
        ghats: "पहले त्र्यंबकेश्वर का कुशावर्त कुंड; रामकुंड दोपहर बाद।",
        advice:
          "त्र्यंबकेश्वर मार्ग की क्षमता सीमित — नासिक सीबीएस से त्र्यंबक शटल लें। अगले दिन छावनियाँ हटती हैं, अतः विरासत स्थल दोपहर से पहले देखें।",
      },
    },
    videos: [
      { title: "Kushavarta Kund, Trimbakeshwar", titleMr: "कुशावर्त कुंड, त्र्यंबकेश्वर", titleHi: "कुशावर्त कुंड, त्र्यंबकेश्वर", url: "https://www.youtube.com/results?search_query=kushavarta+kund+trimbakeshwar" },
      { title: "Akhada flag lowering ceremony", titleMr: "आखाडा ध्वजावरोहण सोहळा", titleHi: "अखाड़ा ध्वजावरोहण समारोह", url: "https://www.youtube.com/results?search_query=akhada+dhwaja+ceremony+kumbh" },
    ],
  },
  {
    date: "2027-10-06",
    name: "Purnima Snan",
    nameMr: "पौर्णिमा स्नान",
    nameHi: "पूर्णिमा स्नान",
    muhurat: "05:15 – 07:30",
    crowd: "Moderate",
    crowdMr: "मध्यम गर्दी",
    crowdHi: "मध्यम भीड़",
    detail: {
      en: {
        name: "Purnima Snan",
        tagline: "The calm full-moon bath — the gentlest window for families and elders.",
        significance:
          "The full moon closes the bathing calendar with Satyanarayan puja and lamp offerings. With the akhadas gone, the ghats are open all day and the merit of the dip is said to be shared with everyone you bring along.",
        rituals: [
          "Satyanarayan katha and puja after the bath",
          "Deep-daan: floating lamps on the Godavari at moonrise",
          "Kalaram Temple darshan and Panchavati parikrama",
          "Kheer prasad distribution at the Anna Kshetra",
        ],
        ghats: "All ghats open; Ramkund, Gangapur Ghat and Tapovan ghat see easy access.",
        advice:
          "Best day for senior citizens, children and wheelchair users. Shuttles run at normal frequency and no vehicle restrictions apply after 10:00.",
      },
      mr: {
        name: "पौर्णिमा स्नान",
        tagline: "शांत पौर्णिमेचे स्नान — कुटुंब व ज्येष्ठांसाठी सर्वात सोयीचा दिवस.",
        significance:
          "पौर्णिमा सत्यनारायण पूजा व दीपदानाने स्नान दिनदर्शिकेची सांगता करते. आखाडे परतल्याने घाट दिवसभर खुले असतात आणि सोबत आणलेल्या प्रत्येकाला या स्नानाचे पुण्य मिळते असे मानले जाते.",
        rituals: [
          "स्नानानंतर सत्यनारायण कथा व पूजा",
          "चंद्रोदयी गोदावरीवर दीपदान",
          "काळाराम मंदिर दर्शन व पंचवटी परिक्रमा",
          "अन्नक्षेत्रात खीर प्रसाद वाटप",
        ],
        ghats: "सर्व घाट खुले; रामकुंड, गंगापूर घाट व तपोवन घाटावर सुलभ प्रवेश.",
        advice:
          "ज्येष्ठ नागरिक, लहान मुले व व्हीलचेअर वापरकर्त्यांसाठी सर्वोत्तम दिवस. शटल नेहमीप्रमाणे; १०:०० नंतर वाहन निर्बंध नाहीत.",
      },
      hi: {
        name: "पूर्णिमा स्नान",
        tagline: "शांत पूर्णिमा स्नान — परिवार और वृद्धजनों के लिए सबसे सुगम दिन।",
        significance:
          "पूर्णिमा सत्यनारायण पूजा एवं दीपदान के साथ स्नान कैलेंडर का समापन करती है। अखाड़ों के लौट जाने से घाट दिनभर खुले रहते हैं और साथ लाए हर व्यक्ति को स्नान का पुण्य मिलता है, ऐसी मान्यता है।",
        rituals: [
          "स्नान के बाद सत्यनारायण कथा एवं पूजा",
          "चंद्रोदय पर गोदावरी में दीपदान",
          "कालाराम मंदिर दर्शन एवं पंचवटी परिक्रमा",
          "अन्नक्षेत्र में खीर प्रसाद वितरण",
        ],
        ghats: "सभी घाट खुले; रामकुंड, गंगापुर घाट एवं तपोवन घाट पर सुगम प्रवेश.",
        advice:
          "वरिष्ठ नागरिकों, बच्चों और व्हीलचेयर उपयोगकर्ताओं के लिए सर्वोत्तम दिन। शटल सामान्य आवृत्ति पर; १०:०० के बाद वाहन प्रतिबंध नहीं।",
      },
    },
    videos: [
      { title: "Panchavati parikrama guide", titleMr: "पंचवटी परिक्रमा मार्गदर्शन", titleHi: "पंचवटी परिक्रमा गाइड", url: "https://www.youtube.com/results?search_query=panchavati+parikrama+nashik" },
    ],
  },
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
