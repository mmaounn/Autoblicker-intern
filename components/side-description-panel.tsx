"use client"

import { motion, AnimatePresence } from "framer-motion"
import type { Feature } from "@/config/content"
import { Info, ArrowUpRight, ChevronRight } from "lucide-react"

interface SideDescriptionPanelProps {
  feature: Feature | undefined
}

const panelVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
  exit: { opacity: 0, x: -20, transition: { duration: 0.2, ease: "easeIn" } },
}

export default function SideDescriptionPanel({ feature }: SideDescriptionPanelProps) {
  return (
    <div className="sticky top-12 w-full bg-slate-50 rounded-xl shadow-inner border border-slate-200 p-6 lg:p-8 min-h-[500px] flex flex-col">
      <AnimatePresence mode="wait">
        {feature ? (
          <motion.div
            key={feature.id}
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold text-blue-600">{feature.name}</h3>
            <div className="text-slate-600 leading-relaxed space-y-2">
              {feature.description?.split("\n").map((line, index) => {
                const startsWithArrow = line.trim().startsWith("→")
                return (
                  <p
                    key={index}
                    className="flex items-start"
                    style={startsWithArrow ? { marginLeft: "10mm" } : undefined}
                  >
                    {line.startsWith("•") ? (
                      <>
                        <span className="text-blue-600 mr-2 flex-shrink-0">•</span>
                        <span>{line.substring(1).trim()}</span>
                      </>
                    ) : startsWithArrow ? (
                      <>
                        <ChevronRight className="text-blue-600 mr-2 flex-shrink-0 h-5 w-5 mt-0.5" />
                        <span>{line.substring(1).trim()}</span>
                      </>
                    ) : (
                      <span>{line}</span>
                    )}
                  </p>
                )
              })}
            </div>
            {(feature.youtubeId || feature.id === "photo-bg") && (
              <a
                href={
                  feature.id === "photo-bg"
                    ? "https://www.autoblicker.com/showrooms"
                    : `https://www.youtube.com/watch?v=${feature.youtubeId}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center mt-4 px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Weitere Info
                <ArrowUpRight className="inline-block h-4 w-4 ml-2" />
              </a>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="placeholder"
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="text-center text-slate-500 space-y-4 m-auto"
          >
            <Info className="mx-auto h-12 w-12 text-slate-400" />
            <h3 className="text-xl font-semibold">Entdecken Sie unsere Features</h3>
            <p>Fahren Sie mit der Maus über ein Feature auf der linken Seite, um mehr zu erfahren.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
