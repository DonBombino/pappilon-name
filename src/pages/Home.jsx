import React from "react";
import HeroSection from "@/components/home/HeroSection";
import ServicesPreview from "@/components/home/ServicesPreview";
import Testimonials from "@/components/home/Testimonials";
import CTASection from "@/components/home/CTASection";
import TrustBanner from "@/components/shared/TrustBanner";
import FAQSection from "@/components/home/FAQSection.jsx";

export default function Home() {
  return (
    <div>
      {/* H1 SEO optimisé */}
      <h1 className="sr-only">
        Atelier Detailing Mobile King Kong Wash — Nettoyage auto premium & préparation esthétique véhicules à domicile — Amboise, Tours, Blois — Indre-et-Loire (37) et Loir-et-Cher (41)
      </h1>
      
      <HeroSection />
      <ServicesPreview />
      <Testimonials />
      <TrustBanner />
      <CTASection />
    </div>
  );
}