/**
 * Actual uploaded photographs served directly from public/photos/.
 * Works seamlessly across Vercel, Lovable, and local environments without proxy dependencies.
 */
export const photos = {
  newborn: "/photos/IMG-20260827-WA0023.jpg", // Diwali newborn
  flag: "/photos/IMG-20260827-WA0017.jpg", // Independence day
  summer: "/photos/IMG-20260827-WA0024.jpg", // 06 months of summer love
  chef: "/photos/IMG-20260827-WA0019.jpg", // little chef
  spa: "/photos/IMG-20260827-WA0021.jpg", // spa day
  sunglasses: "/photos/IMG-20260827-WA0020.jpg", // sunglasses smile
  jeep: "/photos/IMG-20260827-WA0022.jpg", // 11 month jeep
  celebration: "/photos/IMG-20260827-WA0025.jpg", // welcome baby with grandparents
  parents: "/photos/IMG-20260828-WA0000.jpg", // amma, nanna & baby
  toys: "/photos/IMG-20260827-WA0015.jpg", // 2 months - toys & flowers
  christmas: "/photos/IMG-20260827-WA0016.jpg", // 3 months - christmas
  akshaya: "/photos/IMG-20260827-WA0018.jpg", // 7 months - akshaya tritiya
  fiveMonths: "/photos/IMG-20260222-WA0000.jpg", // 5 months - floral setup
  familyPortrait: "/photos/IMG-20260830-WA0008.jpg", // amma, nanna & mokshasri portrait
};

export type PhotoKey = keyof typeof photos;
