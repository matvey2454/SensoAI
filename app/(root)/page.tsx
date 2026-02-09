import { LandingPage } from "@/components/landing-page";
import { translations } from "@/data/translations";

export default function HomePage() {
  return <LandingPage locale="en" t={translations.en} />;
}

