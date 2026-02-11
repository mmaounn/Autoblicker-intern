"use client"

import { motion } from "framer-motion"
import CompactFeatureSection from "./compact-feature-section"
import FeaturesSection from "./features-section"
import IntegrationsSection from "./integrations-section"
import PricingSection from "./pricing-section"
import { features, integrations } from "@/config/content"
import {
  invoicingFeatures,
  inventoryFeatures,
  expenseFeatures,
  salesFeatures,
  novaFeatures,
} from "@/config/feature-details"

const sections = [
  {
    id: "overview",
    title: "Alle Features im Überblick",
    subtitle: "Entdecken Sie unsere umfassende Suite von Tools für modernes Autohaus-Management",
    features: [],
    demoImage: undefined,
  },
  {
    id: "features-main",
    title: "Funktionen & Features",
    subtitle: "Umfassende Tools für effizientes Autohausmanagement",
    features: [],
    demoImage: undefined,
  },
  {
    id: "integrations",
    title: "Integrationen",
    subtitle: "Nahtlose Verbindung zu führenden Plattformen und Dienstleistern der Automobilbranche",
    features: [],
    demoImage: undefined,
  },
  {
    id: "invoicing",
    title: "Rechnungsstellung, Reservierungen & Probefahrten",
    subtitle: "Verwalten Sie die gesamte Kundenreise in einem integrierten System",
    features: invoicingFeatures,
    demoImage: undefined,
  },
  {
    id: "inventory",
    title: "Bestandsverwaltung & Fahrzeugmanagement",
    subtitle: "Vollständige Kontrolle über Ihren Fahrzeugbestand mit KI-Unterstützung",
    features: inventoryFeatures,
    demoImage: undefined,
  },
  {
    id: "expenses",
    title: "Ausgabenverfolgung & Geschäftsführung",
    subtitle: "KI-gesteuertes Ausgabenmanagement und Teamzusammenarbeit",
    features: expenseFeatures,
    demoImage: undefined,
  },
  {
    id: "sales",
    title: "Verkauf & Multi-Plattform-Inserate",
    subtitle: "Optimieren Sie Verkäufe auf allen führenden Plattformen",
    features: salesFeatures,
    demoImage: undefined,
  },
  {
    id: "nova",
    title: "Finanzierung & NoVA-Übereinstimmung",
    subtitle: "Automatische NoVA-Abwicklung und Finanzierungsverfolgung",
    features: novaFeatures,
    demoImage: undefined,
  },
]

const navigationItems = [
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
]

interface FeaturesOverviewSectionProps {
  activeSection: string
  onSectionChange: (sectionId: string) => void
}

export default function FeaturesOverviewSection({ activeSection, onSectionChange }: FeaturesOverviewSectionProps) {
  const activeSectionData = sections.find((s) => s.id === activeSection)

  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50/30 min-h-screen">
      {/* Overview Section */}
      {activeSection === "overview" && (
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Alle Features im Überblick</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Entdecken Sie unsere umfassende Suite von Tools für modernes Autohaus-Management
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {navigationItems
                .find((item) => item.id === "features")
                ?.subItems?.map((section, index) => {
                  const sectionData = sections.find((s) => s.id === section.id)
                  return (
                    <motion.button
                      key={section.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => onSectionChange(section.id)}
                      className="group p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 text-left border border-slate-100 hover:border-blue-200 hover:-translate-y-2"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-md">
                          <span className="text-2xl text-white font-bold">{index + 1}</span>
                        </div>
                        <svg
                          className="w-6 h-6 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {section.label}
                      </h3>
                      <p className="text-sm text-slate-600">{sectionData?.subtitle}</p>

                      {/* Visual indicator */}
                      {section.id !== "features-main" && section.id !== "integrations" && (
                        <div className="mt-4 pt-4 border-t border-slate-100">
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                              />
                            </svg>
                            <span>Mit Video-Demo</span>
                          </div>
                        </div>
                      )}
                    </motion.button>
                  )
                })}
            </div>
          </div>
        </section>
      )}

      {/* Features Main Section */}
      {activeSection === "features-main" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <FeaturesSection features={features} />
        </motion.div>
      )}

      {/* Integrations Section */}
      {activeSection === "integrations" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <IntegrationsSection integrations={integrations} />
        </motion.div>
      )}

      {/* Price Section */}
      {activeSection === "price" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <PricingSection />
        </motion.div>
      )}

      {/* Detailed Feature Sections */}
      {activeSection !== "overview" &&
        activeSection !== "features-main" &&
        activeSection !== "integrations" &&
        activeSection !== "price" && (
          <>
            {activeSectionData && (
              <CompactFeatureSection
                id={activeSectionData.id}
                title={activeSectionData.title}
                subtitle={activeSectionData.subtitle}
                features={activeSectionData.features}
                isActive={true}
                demoImage={activeSectionData.demoImage}
              />
            )}
          </>
        )}
    </div>
  )
}
