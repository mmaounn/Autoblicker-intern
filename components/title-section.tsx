"use client"

import { motion } from "framer-motion"
import type { TitleWord } from "@/config/content"

interface TitleSectionProps {
  words: TitleWord[]
}

const wordVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Stagger for individual words
    },
  },
}

export default function TitleSection({ words }: TitleSectionProps) {
  const firstLineWords = words.filter((word) => word.line === 1)
  const secondLineWords = words.filter((word) => word.line === 2)

  return (
    <div className="bg-blue-600 text-white p-8 rounded-t-3xl shadow-2xl text-center w-[70%] max-w-6xl mx-auto min-h-[140px] flex flex-col items-center justify-center">
      {/* First Line - Autoblicker */}
      <motion.div className="mb-2" initial="hidden" animate="visible" variants={containerVariants}>
        {firstLineWords.map((word, index) => (
          <motion.span key={index} className="text-4xl font-bold inline-block mr-4" variants={wordVariants}>
            {word.text}
          </motion.span>
        ))}
      </motion.div>

      {/* Second Line - Rest of title */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        transition={{ delayChildren: 0.5 }} // Delay the second line's animation start
      >
        {secondLineWords.map((word, index) => (
          <motion.span
            key={index}
            className="text-lg font-bold inline-block mr-4" // Increased font size from text-sm to text-lg
            variants={wordVariants}
          >
            {word.text}
          </motion.span>
        ))}
      </motion.div>
    </div>
  )
}
