import a0017 from "@/assets/IMG-20260827-WA0017.jpg.asset.json";
import a0019 from "@/assets/IMG-20260827-WA0019.jpg.asset.json";
import a0020 from "@/assets/IMG-20260827-WA0020.jpg.asset.json";
import a0021 from "@/assets/IMG-20260827-WA0021.jpg.asset.json";
import a0022 from "@/assets/IMG-20260827-WA0022.jpg.asset.json";
import a0023 from "@/assets/IMG-20260827-WA0023.jpg.asset.json";
import a0024 from "@/assets/IMG-20260827-WA0024.jpg.asset.json";
import a0025 from "@/assets/IMG-20260827-WA0025.jpg.asset.json";
import a0000 from "@/assets/IMG-20260828-WA0000.jpg.asset.json";
import a0015 from "@/assets/IMG-20260827-WA0015.jpg.asset.json";
import a0016 from "@/assets/IMG-20260827-WA0016.jpg.asset.json";
import a0018 from "@/assets/IMG-20260827-WA0018.jpg.asset.json";
import a0008 from "@/assets/IMG-20260830-WA0008.jpg.asset.json";
import a5m from "@/assets/IMG-20260222-WA0000.jpg.asset.json";

/** Actual uploaded photographs. Replace a URL here to swap a photo everywhere. */
export const photos = {
  newborn: a0023.url, // Diwali newborn
  flag: a0017.url, // Independence day
  summer: a0024.url, // 06 months of summer love
  chef: a0019.url, // little chef
  spa: a0021.url, // spa day
  sunglasses: a0020.url, // sunglasses smile
  jeep: a0022.url, // 11 month jeep
  celebration: a0025.url, // welcome baby with grandparents
  parents: a0000.url, // amma, nanna & baby
  toys: a0015.url, // 2 months - toys & flowers
  christmas: a0016.url, // 3 months - christmas
  akshaya: a0018.url, // 7 months - akshaya tritiya
  fiveMonths: a5m.url, // 5 months - floral setup
  familyPortrait: a0008.url, // amma, nanna & mokshasri portrait
};

export type PhotoKey = keyof typeof photos;
