# 🎂 Mokshasri's 1st Birthday Invitation & Memory Celebration

A modern, responsive, and bilingual digital invitation web application built to celebrate **Mokshasri's 1st Birthday** on **20 September 2026** in **Bandarulanka**.

Designed with rich cultural aesthetics, golden shimmer accents, floating floral petals, interactive photo galleries, and festive background music.

---

## ✨ Features

- 💌 **Grand Invitation Modal / Popup**: Interactive invitation greeting guests with warm traditional blessings from grandparents (**Venkat Rao & Suryavathi**) and parents (**Madhu & Sreedivya**).
- 🌐 **Bilingual Support (Telugu & English)**: Seamless language switcher supporting native Telugu (`తెలుగు`) and English (`EN`) with culturally tuned typography and wording.
- 👶 **11-Month Milestone Timeline**: An interactive chronological journey tracing Mokshasri's growth month by month with themed photographs and memories.
- 📸 **Curated Memory Gallery**: High-resolution photo showcase capturing joyful moments, baby smiles, and family celebrations.
- ⏳ **Live Countdown Timer**: Dynamic real-time countdown to the celebration day (20 September 2026).
- 📍 **Venue & Celebration Details**: Dedicated information section with ceremony dates, location in Bandarulanka, and directions.
- 🎵 **Festive Background Music Player**: Floating audio controller featuring a gentle traditional Telugu lullaby / festive track (`Yaalalo Yaalalo`).
- 🌸 **Luxury Visual Atmosphere**: Smooth animations powered by Motion (Framer Motion), floating gold particles, falling petals, and soft gradients.

---

## 🛠️ Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/start) (Fullstack React framework with file-based routing)
- **UI Library**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animation**: [Motion](https://motion.dev/) (Framer Motion)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)

---

## 📂 Project Structure

```text
├── media-originals/          # Preserved high-resolution photos and original music
├── public/                   # Static assets (favicons, robots.txt)
├── src/
│   ├── assets/               # Media pointers and asset descriptors
│   ├── components/
│   │   ├── site/             # Invitation & celebration components
│   │   │   ├── Decor.tsx           # Floating petals, dividers, and decorative items
│   │   │   ├── FamilySection.tsx   # Family cards & parents portrait section
│   │   │   ├── Hero.tsx            # Hero section with gold shimmer banner
│   │   │   ├── InvitationPopup.tsx # Opening welcome invitation modal
│   │   │   ├── MemoryGallery.tsx   # Photo memory gallery & lightbox
│   │   │   ├── MonthTimeline.tsx   # 0 to 11 months milestone timeline
│   │   │   ├── MusicController.tsx # Floating background audio player
│   │   │   ├── Navbar.tsx          # Navigation bar with language switch
│   │   │   └── Sections.tsx        # Countdown, details, banner, & footer
│   │   └── ui/               # Reusable UI primitives (dialogs, buttons, cards)
│   ├── hooks/                # Custom React hooks (e.g. use-mobile)
│   ├── lib/
│   │   ├── i18n.tsx          # Bilingual translations (Telugu & English)
│   │   ├── months.ts         # Milestone data for 1-11 months
│   │   ├── photos.ts         # Centralized photo mapping
│   │   └── utils.ts          # Class merging and formatting utilities
│   ├── routes/
│   │   ├── __root.tsx        # Root HTML layout and providers
│   │   └── index.tsx         # Primary invitation landing page
│   ├── router.tsx            # TanStack Router configuration
│   └── styles.css            # Custom CSS animations and design tokens
├── package.json              # Project dependencies and npm scripts
├── tsconfig.json             # TypeScript configuration
└── vite.config.ts            # Vite configuration
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18 or newer) installed.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/venkyallaka/Birthday-invitation.git
   cd Birthday-invitation
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Development Server

Start the local Vite development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or the port indicated in terminal) in your browser.

### Production Build

Create an optimized production build:
```bash
npm run build
```

Preview the production build locally:
```bash
npm run preview
```

---

## 💖 Special Dedication

Celebrating **Mokshasri's** 1st Birthday with boundless love and blessings from grandparents **Venkat Rao & Suryavathi**, parents **Madhu & Sreedivya**, family, and friends!
