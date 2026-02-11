"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import IntegrationCard from "./integration-card"
import SideDescriptionPanel from "./side-description-panel"
import type { Feature } from "@/config/content"

interface IntegrationsSectionProps {
  integrations: Feature[]
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.3,
    },
  },
}

export default function IntegrationsSection({ integrations }: IntegrationsSectionProps) {
  const [activeId, setActiveId] = useState<string | null>(null)

  // Auto-select the first integration when the component mounts
  useEffect(() => {
    if (integrations.length > 0) {
      setActiveId(integrations[0].id)
    }
  }, [integrations])

  const activeIntegration = integrations.find((i) => i.id === activeId)

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-slate-50 to-blue-50/30 w-full">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.h2
            className="text-4xl font-bold text-blue-600 mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Integrationen
          </motion.h2>
          <motion.p
            className="text-lg text-slate-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Nahtlose Verbindung zu führenden Plattformen und Dienstleistern der Automobilbranche
          </motion.p>
        </div>

        {/* Integrations Grid with Side Panel */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column: Integration Grid */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full lg:w-3/5"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {integrations.map((integration, index) => (
              <IntegrationCard
                key={integration.id}
                integration={integration}
                index={index}
                onMouseEnter={() => setActiveId(integration.id)}
                isActive={activeId === integration.id}
              />
            ))}
          </motion.div>

          {/* Right Column: Description Panel */}
          <div
            className="w-full lg:w-2/5"
            onMouseLeave={() => integrations.length > 0 && setActiveId(integrations[0].id)}
          >
            <SideDescriptionPanel feature={activeIntegration} />
          </div>
        </div>
      </div>
    </section>
  )
}
