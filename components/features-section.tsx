"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import FeatureCard from "./feature-card"
import SideDescriptionPanel from "./side-description-panel"
import type { Feature } from "@/config/content"

interface FeaturesSectionProps {
  features: Feature[]
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.3,
    },
  },
}

export default function FeaturesSection({ features }: FeaturesSectionProps) {
  const [activeId, setActiveId] = useState<string | null>(null)

  // Auto-select the first feature when the component mounts
  useEffect(() => {
    if (features.length > 0) {
      setActiveId(features[0].id)
    }
  }, [features])

  const activeFeature = features.find((f) => f.id === activeId)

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
            Funktionen & Features
          </motion.h2>
          <motion.p
            className="text-lg text-slate-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Umfassende Tools für effizientes Autohausmanagement
          </motion.p>
        </div>

        {/* Features Grid with Side Panel */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column: Feature Grid */}
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4 w-full lg:w-3/5"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.id}
                feature={feature}
                index={index}
                onMouseEnter={() => setActiveId(feature.id)}
                isActive={activeId === feature.id}
              />
            ))}
          </motion.div>

          {/* Right Column: Description Panel */}
          <div className="w-full lg:w-2/5" onMouseLeave={() => features.length > 0 && setActiveId(features[0].id)}>
            <SideDescriptionPanel feature={activeFeature} />
          </div>
        </div>
      </div>
    </section>
  )
}
