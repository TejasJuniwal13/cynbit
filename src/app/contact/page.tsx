import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";

import ContactHero from "@/components/contacts/Hero";
import ProjectInquiry from "@/components/contacts/ProjectInquiry";
import ContactDetails from "@/components/contacts/ContactDetails";
import SpecializedPortals from "@/components/contacts/Portal";
import ContactFAQ from "@/components/contacts/FAQ";
import ContactCTA from "@/components/contacts/CTA";



export default function ContactPage() {
  return (
    <main className="contact-page">
      <Navbar />

      <ContactHero />
      <ProjectInquiry />
      <ContactDetails />
      <SpecializedPortals />
      <ContactFAQ />
      <ContactCTA />

      <Footer />
    </main>
  );
}