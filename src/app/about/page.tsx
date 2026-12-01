import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";

import AboutHero from "@/components/about/Hero";
import StorySection from "@/components/about/Story";
import TeamSection from "@/components/about/Team";
import CareersSection from "@/components/about/Career";
import ImpactSection from "@/components/about/Impact";

export default function AboutPage() {
    return (
        <>
            <Navbar />

            <main className="about-page">
                <AboutHero />
                <StorySection />
                <TeamSection />
                <CareersSection />
                <ImpactSection />
            </main>

            <Footer />
        </>
    );
}