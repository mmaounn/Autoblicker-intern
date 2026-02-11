"use client"

import NavigationHeader from "@/components/navigation-header"
import HeroSection from "@/components/hero-section"
import WhyAutoblickerSection from "@/components/why-autoblicker-section"
import FeaturesOverviewSection from "@/components/features-overview-section"
import CTASection from "@/components/cta-section"
import FlyerSection from "@/components/flyer-section"
import Footer from "@/components/footer"
import { titleWords } from "@/config/content"
import { useState } from "react"

export default function AutoblickerLandingPage() {
  const [activeSection, setActiveSection] = useState("overview")

  return (
    <div className="min-h-screen bg-white font-inter text-slate-800">
      {/* Fixed Navigation Header at the very top */}
      <NavigationHeader
        items={[
          {
            id: "overview",
            label: "Übersicht",
          },
          {
            id: "features",
            label: "Funktionen",
            subItems: [
              { id: "features-main", label: "Funktionen & Features" },
              { id: "integrations", label: "Integrationen" },
              { id: "invoicing", label: "Rechnungen & Reservierungen" },
              { id: "inventory", label: "Bestandsverwaltung" },
              { id: "expenses", label: "Ausgaben & Geschäftsführung" },
              { id: "sales", label: "Verkauf & Inserate" },
              { id: "nova", label: "NoVA & Finanzierung" },
            ],
          },
          {
            id: "price",
            label: "Preise",
          },
        ]}
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />

      {/* Hero Section - now with padding-top to account for fixed header */}
      <HeroSection words={titleWords} />

      {/* Why Autoblicker - Pain Point Section */}
      <WhyAutoblickerSection />

      {/* Features Overview with Navigation - Includes ALL sections */}
      <FeaturesOverviewSection activeSection={activeSection} onSectionChange={setActiveSection} />

      {/* Flyer Preview Section */}
      <FlyerSection />

      {/* CTA Section */}
      <CTASection />

      {/* Footer */}
      <Footer />
    </div>
  )
}
