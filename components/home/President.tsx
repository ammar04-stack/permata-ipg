import { getHomepageSettings } from "@/lib/services/homepage.service";
import PresidentContent from "@/components/home/PresidentContent";

export default async function President() {
  const president = await getHomepageSettings();

  if (!president) {
    return null;
  }

  return <PresidentContent president={president} />;
}