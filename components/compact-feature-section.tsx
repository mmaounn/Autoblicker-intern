"use client"

import { motion, AnimatePresence } from "framer-motion"
import type { LucideIcon } from "lucide-react"
import { useState } from "react"
import VideoModal from "./video-modal"

interface FeatureDetail {
  icon: LucideIcon
  title: string
  description: string
  videoUrl?: string
}

interface CompactFeatureSectionProps {
  id: string
  title: string
  subtitle: string
  features: FeatureDetail[]
  isActive: boolean
  demoImage?: string
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
}

export default function CompactFeatureSection({
  id,
  title,
  subtitle,
  features,
  isActive,
  demoImage,
}: CompactFeatureSectionProps) {
  const [selectedFeature, setSelectedFeature] = useState<FeatureDetail | null>(null)

  if (!isActive) return null

  const handleFeatureClick = (feature: FeatureDetail) => {
    if (feature.videoUrl) {
      setSelectedFeature(feature)
    }
  }

  return (
    <AnimatePresence mode="wait">
      <motion.section
        key={id}
        initial="hidden"
        animate="visible"
        exit="exit"
        variants={containerVariants}
        className="py-12 px-4"
      >
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">{title}</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">{subtitle}</p>
          </motion.div>

          {/* Demo Image/GIF Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-10"
          >
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-gradient-to-br from-slate-100 to-slate-200">
              {demoImage ? (
                <img
                  src={demoImage || "/placeholder.svg"}
                  alt={`${title} Demo`}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400">
                  <svg className="w-20 h-20 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  <p className="text-lg font-semibold">Demo Video wird hier angezeigt</p>
                  <p className="text-sm mt-2">Klicken Sie auf ein Feature mit Video, um die Demo zu sehen</p>
                </div>
              )}
              {/* Play overlay for visual indication */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* Features Grid - Compact 3-column layout */}
          <motion.div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" variants={containerVariants}>
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                onClick={() => handleFeatureClick(feature)}
                className={`group relative bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-blue-200 ${
                  feature.videoUrl ? "cursor-pointer" : ""
                }`}
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md">
                    <feature.icon className="w-6 h-6 text-white" strokeWidth={2.5} />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>

                  {/* Video indicator */}
                  {feature.videoUrl && (
                    <div className="mt-4 flex items-center gap-2 text-xs text-blue-600 font-medium">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span>Klicken für Video-Demo</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Video Modal */}
        <VideoModal
          isOpen={selectedFeature !== null}
          onClose={() => setSelectedFeature(null)}
          videoUrl={selectedFeature?.videoUrl || ""}
          title={selectedFeature?.title || ""}
        />
      </motion.section>
    </AnimatePresence>
  )
}
