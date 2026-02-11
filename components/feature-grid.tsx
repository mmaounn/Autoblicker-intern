"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { platformLogos, type Feature } from "@/config/content"

interface FeatureGridProps {
  features: Feature[]
}

const featureVariants = {
  hidden: { opacity: 0, x: "100%" },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Stagger for individual features
      delayChildren: 1.5, // Delay before features start appearing after title
    },
  },
}

export default function FeatureGrid({ features }: FeatureGridProps) {
  const [currentPlatformLogoIndex, setCurrentPlatformLogoIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPlatformLogoIndex((prevIndex) => (prevIndex + 1) % platformLogos.length)
    }, 1000) // 1-second interval for logo rotation
    return () => clearInterval(interval)
  }, [])

  const handleFeatureClick = (featureId: string) => {
    if (featureId === "auto1-integration") {
      window.open("https://www.auto1.com", "_blank")
    } else {
      window.open("https://www.autoblicker.com", "_blank")
    }
  }

  return (
    <motion.div
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-0 min-h-[500px]"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {features.map((feature, index) => (
        <motion.div
          key={feature.id}
          className={`bg-white border-slate-200 py-0.5 px-1 text-center shadow-md cursor-pointer transition-all duration-300 hover:shadow-xl hover:border-blue-700 hover:scale-[1.02] w-full h-24 flex flex-col justify-between
            ${index % 6 !== 5 ? "border-r" : ""}
            ${Math.floor(index / 6) !== Math.floor((features.length - 1) / 6) ? "border-b" : ""}
          `}
          variants={featureVariants}
          onClick={() => handleFeatureClick(feature.id)}
        >
          {/* Feature Icon/Image */}
          <div className="mx-auto flex items-center justify-center text-xl">
            {feature.id === "auto1-integration" ? (
              <img
                src={(feature.icon as string) || "/placeholder.svg"}
                alt="Auto1"
                className="h-5 w-auto max-w-full object-contain"
              />
            ) : (
              feature.icon
            )}
          </div>

          {/* Feature Text */}
          <div className="text-xs font-semibold text-slate-800 leading-tight flex-1 flex items-center justify-center px-1">
            {feature.name}
          </div>

          {/* Platform Logos for Special Feature */}
          {feature.special && (
            <div className="flex justify-center gap-0 items-center rounded-lg overflow-hidden">
              <motion.img
                key={currentPlatformLogoIndex} // Key change forces re-render and animation
                src={platformLogos[currentPlatformLogoIndex].src}
                alt={platformLogos[currentPlatformLogoIndex].alt}
                className="h-6 w-auto max-w-full object-contain"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
              />
            </div>
          )}
        </motion.div>
      ))}
    </motion.div>
  )
}
