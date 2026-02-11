"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import type { Feature } from "@/config/content"

interface IntegrationCardProps {
  integration: Feature
  index: number
  onMouseEnter: () => void
  isActive?: boolean
}

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: i * 0.08,
      duration: 0.5,
      ease: "easeOut",
    },
  }),
}

export default function IntegrationCard({ integration, index, onMouseEnter, isActive = false }: IntegrationCardProps) {
  return (
    <motion.div
      className={`bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-slate-200 hover:border-blue-500 transform hover:-translate-y-3 flex flex-col items-center justify-center min-h-[140px] ${
        isActive ? "bg-blue-50 border-blue-500" : "hover:bg-gradient-to-br hover:from-blue-50 hover:to-white"
      }`}
      variants={cardVariants}
      custom={index}
      onMouseEnter={onMouseEnter}
      whileHover={{ scale: 1.05 }}
    >
      <div className="flex-shrink-0 w-full flex items-center justify-center h-16">
        <Image
          src={(integration.icon as string) || "/placeholder.svg"}
          alt={integration.name}
          width={240}
          height={64}
          className="w-auto object-contain"
          style={{ maxWidth: "100%", height: "64px", width: "auto" }}
          unoptimized={true}
        />
      </div>
    </motion.div>
  )
}
