import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import { getSettings } from "@/lib/services/settings.service";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const settings = await getSettings();

  return (
    <>
      <Navbar settings={settings} />

      {children}

      <Footer />
    </>
  );
}