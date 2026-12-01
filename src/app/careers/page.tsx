
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";

import CareersHero from "@/components/careers/Hero";
import AdvantageSection from "@/components/careers/Advantage";
import WorkMethodology from "@/components/careers/WorkMethod";
import OpeningsSection from "@/components/careers/openings/OpeningSection";
import OpenApplication from "@/components/careers/OpenApplication";
import CareersCTA from "@/components/careers/CTA";



export default function CareersPage() {
  return (
    <>
      <Navbar />

      <main className="careers-page">
        <CareersHero />
        <AdvantageSection />
        <WorkMethodology />
        <OpeningsSection />
        <OpenApplication />
        <CareersCTA />
      </main>

      <Footer />
    </>
  );
}
