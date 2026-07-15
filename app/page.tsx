import { incrementerEtObtenirVisites } from "@/lib/visites";
import { HomePageClient } from "@/components/home/HomePageClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const totalVisites = await incrementerEtObtenirVisites();

  return <HomePageClient totalVisites={totalVisites} />;
}