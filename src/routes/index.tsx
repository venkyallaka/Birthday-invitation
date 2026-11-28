import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { LanguageProvider, useLang } from "@/lib/i18n";
import { InvitationPopup } from "@/components/site/InvitationPopup";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { FamilySection } from "@/components/site/FamilySection";
import { MonthTimeline } from "@/components/site/MonthTimeline";
import { MemoryGallery } from "@/components/site/MemoryGallery";
import { MusicController } from "@/components/site/MusicController";
import {
  BirthdayBanner,
  BirthdayDetails,
  Countdown,
  Footer,
  FromOurHearts,
  InvitationSection,
} from "@/components/site/Sections";

const TITLE = "Mokshasri's 1st Birthday | 20 September 2026";
const DESCRIPTION =
  "Join us in celebrating Mokshasri's first birthday on 20 September 2026 at Bandarulanka.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Page() {
  const [inviteOpen, setInviteOpen] = useState(true);
  const { lang } = useLang();

  return (
    <div lang={lang} className={`lang-${lang} relative min-h-screen`}>
      <InvitationPopup open={inviteOpen} onClose={() => setInviteOpen(false)} />
      <Navbar onOpenInvitation={() => setInviteOpen(true)} />
      <main>
        <Hero />
        <FamilySection />
        <MonthTimeline />
        <MemoryGallery />
        <FromOurHearts />
        <Countdown />
        <BirthdayDetails />
        <BirthdayBanner />
        <InvitationSection />
      </main>
      <Footer />
      <MusicController />
    </div>
  );
}

function Index() {
  return (
    <LanguageProvider>
      <Page />
    </LanguageProvider>
  );
}
