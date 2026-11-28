import { photos } from "./photos";

export type MonthEntry = {
  month: number;
  captionTe: string;
  captionEn: string;
  memoryTe: string;
  memoryEn: string;
  icon: string;
  image?: string;
};

export const months: MonthEntry[] = [
  {
    month: 1,
    captionTe: "మా జీవితంలోకి వచ్చిన తొలి చిరునవ్వు.",
    captionEn: "The first smile that entered our lives.",
    memoryTe: "మొదటి దీపావళి — మా ఇంటి కొత్త వెలుగు.",
    memoryEn: "Her first Diwali — the new light of our home.",
    icon: "✦",
    image: photos.newborn,
  },
  {
    month: 2,
    captionTe: "చిన్న చూపుల్లో పెద్ద ప్రపంచం.",
    captionEn: "A whole world in her tiny gaze.",
    memoryTe: "కళ్ళతోనే మాట్లాడటం నేర్చుకుంది.",
    memoryEn: "She learned to talk with her eyes.",
    icon: "❀",
    image: photos.toys,
  },
  {
    month: 3,
    captionTe: "మా రోజులను నవ్వులతో నింపిన చిన్నారి.",
    captionEn: "She filled our days with laughter.",
    memoryTe: "మొదటి క్రిస్మస్ — మా చిన్ని దేవత.",
    memoryEn: "Her first Christmas — our little angel.",
    icon: "♡",
    image: photos.christmas,
  },
  {
    month: 4,
    captionTe: "ప్రతి రోజూ ఒక కొత్త ముచ్చట.",
    captionEn: "Every day, a brand new delight.",
    memoryTe: "మొదటి స్వాతంత్ర్య దినోత్సవం.",
    memoryEn: "Her first Independence Day.",
    icon: "★",
    image: photos.flag,
  },
  {
    month: 5,
    captionTe: "చిన్న అడుగులకు ముందే పెద్ద కలలు.",
    captionEn: "Big dreams, long before little steps.",
    memoryTe: "బోర్లా పడటం మొదలైంది!",
    memoryEn: "She started rolling over!",
    icon: "✦",
    image: photos.fiveMonths,
  },
  {
    month: 6,
    captionTe: "ఆరు నెలలు… ఆరు రెట్లు ప్రేమ.",
    captionEn: "Six months… six times the love.",
    memoryTe: "06 Months of Summer Love ☀",
    memoryEn: "06 Months of Summer Love ☀",
    icon: "☀",
    image: photos.summer,
  },
  {
    month: 7,
    captionTe: "మా ఇంటి సందడికి కారణం.",
    captionEn: "The reason our home is never quiet.",
    memoryTe: "కూర్చోవడం నేర్చుకుంది.",
    memoryEn: "She learned to sit up on her own.",
    icon: "❀",
    image: photos.akshaya,
  },
  {
    month: 8,
    captionTe: "చిలిపి చూపులు… ముద్దైన అల్లరి.",
    captionEn: "Cheeky looks and sweetest mischief.",
    memoryTe: "మా ఇంటి చిన్ని చెఫ్ 👩‍🍳",
    memoryEn: "Our home's tiniest chef 👩‍🍳",
    icon: "♡",
    image: photos.chef,
  },
  {
    month: 9,
    captionTe: "ప్రతి క్షణం ఒక జ్ఞాపకం.",
    captionEn: "Every moment became a memory.",
    memoryTe: "స్నానం అంటే పండగే!",
    memoryEn: "Bath time became party time!",
    icon: "✦",
    image: photos.spa,
  },
  {
    month: 10,
    captionTe: "మా చిన్నారి ప్రపంచాన్ని జయిస్తోంది.",
    captionEn: "Our little one is conquering the world.",
    memoryTe: "స్టైల్‌లో ఎవరూ సాటిరారు 😎",
    memoryEn: "Nobody does style quite like her 😎",
    icon: "★",
    image: photos.sunglasses,
  },
  {
    month: 11,
    captionTe: "మొదటి పుట్టినరోజుకు అడుగు ముందుకు.",
    captionEn: "One step closer to her first birthday.",
    memoryTe: "డ్రైవింగ్ సీట్ ఇప్పుడు తనదే!",
    memoryEn: "The driver's seat is officially hers!",
    icon: "❀",
    image: photos.jeep,
  },
  {
    month: 12,
    captionTe: "ఇక మన చిన్నారి మొదటి పుట్టినరోజు!",
    captionEn: "And now… her very first birthday!",
    memoryTe: "20 సెప్టెంబర్ 2026 • బండారులంక",
    memoryEn: "20 September 2026 • Bandarulanka",
    icon: "♛",
    image: photos.celebration,
  },
];

export const galleryItems = [
  { image: photos.jeep, te: "11 నెలల చిరునవ్వు", en: "Eleven months of smiles", span: "tall" },
  { image: photos.summer, te: "ఆరు నెలల ఎండాకాలం", en: "Six months of summer love", span: "tall" },
  { image: photos.sunglasses, te: "చిలిపి స్టైల్", en: "Cheeky little style", span: "normal" },
  { image: photos.chef, te: "ఇంటి చిన్ని చెఫ్", en: "Our tiny chef", span: "wide" },
  { image: photos.spa, te: "స్నానం సందడి", en: "Spa day sparkle", span: "normal" },
  { image: photos.newborn, te: "మొదటి దీపావళి", en: "Her first Diwali", span: "wide" },
  { image: photos.flag, te: "మొదటి స్వాతంత్ర్య దినోత్సవం", en: "First Independence Day", span: "normal" },
  { image: photos.parents, te: "అమ్మ, నాన్న & చిన్నారి", en: "Amma, Nanna & baby", span: "tall" },
  { image: photos.celebration, te: "మా కుటుంబ ఆనందం", en: "Our family's joy", span: "wide" },
  { image: photos.toys, te: "రెండు నెలల ముచ్చట", en: "Two months of wonder", span: "normal" },
  { image: photos.christmas, te: "మొదటి క్రిస్మస్", en: "Her first Christmas", span: "wide" },
  { image: photos.akshaya, te: "అక్షయ తృతీయ", en: "Akshaya Tritiya", span: "normal" },
  { image: photos.fiveMonths, te: "ఐదు నెలల పూల సందడి", en: "Five months among flowers", span: "wide" },
  { image: photos.familyPortrait, te: "అమ్మ, నాన్న & మోక్షశ్రీ", en: "Amma, Nanna & Mokshasri", span: "tall" },
] as const;
