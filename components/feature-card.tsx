"use client"

import { motion } from "framer-motion"
import type { Feature } from "@/config/content"

interface FeatureCardProps {
  feature: Feature
  index: number
  onMouseEnter: () => void
  isActive?: boolean
}

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.5,
      ease: "easeOut",
    },
  }),
}

export default function FeatureCard({ feature, index, onMouseEnter, isActive = false }: FeatureCardProps) {
  return (
    <motion.div
      className={`bg-white rounded-xl p-4 text-center shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200 hover:border-blue-500 transform hover:-translate-y-2 flex flex-col items-center justify-between min-h-[126px] ${
        isActive ? "bg-blue-100 border-blue-500" : "hover:bg-blue-100"
      }`}
      variants={cardVariants}
      custom={index}
      onMouseEnter={onMouseEnter}
    >
      <div className="mb-2 flex-shrink-0">
        {typeof feature.icon === "string" ? (
          <div className="text-3xl">{feature.icon}</div>
        ) : (
          <div className="text-blue-600 text-7xl">{feature.icon}</div>
        )}
      </div>
      <div className="text-sm font-semibold text-slate-800 leading-tight flex-grow flex items-center justify-center">
        {feature.name}
      </div>
    </motion.div>
  )
}
