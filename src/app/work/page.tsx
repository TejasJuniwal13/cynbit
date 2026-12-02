
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";

import WorkHero from "@/components/work/WorkHero";
import CaseStudiesSection from "@/components/work/case-studies/CaseStudiesSection";
import ProductsShowcase from "@/components/work/products/ProductsShowcase";
import EngineeringImpact from "@/components/work/EngineeringImpact";
import WorkCTA from "@/components/work/WorkCTA";

import "@/components/work/work.css";

export default function WorkPage() {
  return (
    <>
      <Navbar />

      <main className="work-page">
        <WorkHero />

        <CaseStudiesSection />

        <ProductsShowcase />

        <EngineeringImpact />

        <WorkCTA />
      </main>

      <Footer />
    </>
  );
}
