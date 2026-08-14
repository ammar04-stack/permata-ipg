import ContactHero from "@/components/contact/ContactHero";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactMap from "@/components/contact/ContactMap";

import { getSettings } from "@/lib/services/settings.service";

export default async function ContactPage() {
  const settings = await getSettings();

  return (
    <main className="bg-slate-950">

      {/* Ruang untuk navbar fixed */}
      <div
        className="h-20"
        aria-hidden="true"
      />

      <ContactHero />

      <ContactInfo
        settings={settings}
      />

      <ContactMap
        settings={settings}
      />

    </main>
  );
}