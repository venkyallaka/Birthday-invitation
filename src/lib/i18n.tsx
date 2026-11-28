import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type Lang = "te" | "en";

export const translations = {
  te: {
    navHome: "ముఖచిత్రం",
    navFamily: "మా కుటుంబం",
    navMonths: "11 నెలలు",
    navMemories: "జ్ఞాపకాలు",
    navDetails: "వేడుక వివరాలు",
    navInvite: "ఆహ్వానం",

    popupTop: "మా చిన్నారి మోక్షశ్రీ\nమొదటి పుట్టినరోజు వేడుకకు\nమీకు సాదర ఆహ్వానం",
    name: "మోక్షశ్రీ",
    firstBirthday: "1st Birthday",
    date: "20 సెప్టెంబర్ 2026",
    place: "బండారులంక",
    grandparents: "తాతయ్య వెంకట్ రావు\nమరియు\nనానమ్మ సూర్యవతి\nసాదరంగా ఆహ్వానిస్తున్నారు",
    parents: "అమ్మ & నాన్న\nమధు & శ్రీదివ్య",
    openInvite: "ఆహ్వానం చూడండి ♡",
    close: "మూసివేయండి",

    heroSmall: "మా ఇంటి చిన్నారి",
    heroSub: "మొదటి పుట్టినరోజు వేడుక",
    heroCta: "మా జ్ఞాపకాల ప్రయాణం చూడండి ↓",

    familyTitle: "మోక్షశ్రీ ప్రపంచం",
    familySub: "ప్రేమతో నిండిన మా చిన్న ప్రపంచం",
    momCard: "అమ్మ ఒడిలోని ప్రపంచం",
    dadCard: "నాన్న చేతుల్లోని ఆనందం",
    familyCard: "మా కుటుంబానికి చిన్నారి చిరునవ్వు",

    monthsTitle: "మోక్షశ్రీ మొదటి సంవత్సరం",
    monthsSub: "నెల నెలకూ పెరిగిన మా చిన్నారి ప్రయాణం",
    monthLabel: "నెల",
    viewAll: "అన్ని జ్ఞాపకాలు చూడండి",
    photoSoon: "ఈ నెల ఫోటో త్వరలో ♡",

    galleryTitle: "చిన్న చిన్న క్షణాలు",
    gallerySub: "మా జ్ఞాపకాల పేటిక",

    heartsTitle: "మా మనసులోని మాట",
    heartsBody:
      "మా జీవితాల్లోకి మోక్షశ్రీ వచ్చిన రోజు\nమా ప్రపంచమే మారిపోయింది.\n\nఆమె చిరునవ్వు మా ఆనందం,\nఆమె చిన్న చిన్న అల్లరులు మా జ్ఞాపకాలు,\nఆమె ప్రతి అడుగు మా గర్వం.\n\nఇప్పుడు మా చిన్నారి\nమొదటి పుట్టినరోజు జరుపుకుంటోంది.\n\nఈ ఆనందాన్ని మీతో కలిసి\nపంచుకోవాలని కోరుకుంటున్నాము.",

    detailsTitle: "వేడుకకు వివరాలు",
    detailsBaby: "మోక్షశ్రీ\nమొదటి పుట్టినరోజు",
    detailsPlace: "స్థలం: బండారులంక",

    countdownTitle: "మోక్షశ్రీ పుట్టినరోజుకు ఇంకా…",
    days: "రోజులు",
    hours: "గంటలు",
    minutes: "నిమిషాలు",
    seconds: "సెకన్లు",
    today: "ఈ రోజు మా మోక్షశ్రీ పుట్టినరోజు! 🎂",

    bannerSub: "ONE YEAR OF LOVE",
    bannerDate: "20 • 09 • 2026",

    inviteTitle: "మా ఆహ్వానం",
    inviteBody:
      "మా ఆనందంలో మీరు కూడా భాగస్వాములు కావాలి.\n\nమా ముద్దుల చిన్నారి\nమోక్షశ్రీ\nమొదటి పుట్టినరోజు వేడుకకు\nమీ కుటుంబ సమేతంగా విచ్చేసి\nఆమెను ఆశీర్వదించాలని\nమనస్ఫూర్తిగా కోరుకుంటున్నాము.",
    inviteGrand: "తాతయ్య వెంకట్ రావు\n&\nనానమ్మ సూర్యవతి\nసాదరంగా ఆహ్వానిస్తున్నారు",

    footerLine: "మా మోక్షశ్రీ\nమా ప్రపంచానికి వెలుగు ♡",
    footerLove: "With Love,\nMadhu & Shreedivya",
    music: "సంగీతం",
  },
  en: {
    navHome: "Home",
    navFamily: "Family",
    navMonths: "11 Months",
    navMemories: "Memories",
    navDetails: "Details",
    navInvite: "Invitation",

    popupTop:
      "With love, we invite you\nto the first birthday celebration\nof our little one Mokshasri",
    name: "Mokshasri",
    firstBirthday: "1st Birthday",
    date: "20 September 2026",
    place: "Bandarulanka",
    grandparents:
      "Tatayya Venkat Rao\nand\nNanamma Suryavati\ncordially invite you",
    parents: "Amma & Nanna\nMadhu & Shreedivya",
    openInvite: "Open the invitation ♡",
    close: "Close",

    heroSmall: "Our little sunshine",
    heroSub: "First Birthday Celebration",
    heroCta: "See our journey of memories ↓",

    familyTitle: "Mokshasri's World",
    familySub: "Our little world, filled with love",
    momCard: "Her world in Amma's arms",
    dadCard: "Daddy's little happiness",
    familyCard: "The smile that completed our family",

    monthsTitle: "Mokshasri's First Year",
    monthsSub: "Month by month, our little one grew",
    monthLabel: "Month",
    viewAll: "View all memories",
    photoSoon: "Photo coming soon ♡",

    galleryTitle: "Little Moments",
    gallerySub: "Our treasure box of memories",

    heartsTitle: "From Our Hearts",
    heartsBody:
      "The day Mokshasri came into our lives,\nour world became more beautiful.\n\nHer smile became our happiness,\nher little mischief became our memories,\nand every little milestone became our pride.\n\nNow our little sunshine is celebrating\nher very first birthday.\n\nWe would love to share this beautiful moment with you.",

    detailsTitle: "Celebration Details",
    detailsBaby: "Mokshasri\nFirst Birthday",
    detailsPlace: "Place: Bandarulanka",

    countdownTitle: "Counting down to Mokshasri's birthday…",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    today: "Today is our Mokshasri's birthday! 🎂",

    bannerSub: "ONE YEAR OF LOVE",
    bannerDate: "20 • 09 • 2026",

    inviteTitle: "Our Invitation",
    inviteBody:
      "We would love for you to be a part of our joy.\n\nPlease join us with your family\nfor the first birthday celebration\nof our darling little one\nMokshasri\nand bless her with your love.",
    inviteGrand:
      "Tatayya Venkat Rao\n&\nNanamma Suryavati\ncordially invite you",

    footerLine: "Our Mokshasri\nthe light of our world ♡",
    footerLove: "With Love,\nMadhu & Shreedivya",
    music: "Music",
  },
} as const;

export type TranslationKey = keyof (typeof translations)["te"];

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: TranslationKey) => string;
};

const LanguageContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("te");
  const value = useMemo<Ctx>(
    () => ({ lang, setLang, t: (k) => translations[lang][k] }),
    [lang],
  );
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}
