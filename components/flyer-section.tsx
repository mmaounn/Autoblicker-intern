"use client"

import { useState } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight, Download } from "lucide-react"

const flyerPages = [
  { src: "/flyer-p1.jpeg", alt: "Autoblicker Flyer - Seite 1" },
  { src: "/flyer-p2.jpeg", alt: "Autoblicker Flyer - Seite 2" },
]

export default function FlyerSection() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  const openLightbox = (index: number) => {
    setActiveIndex(index)
    setLightboxOpen(true)
  }

  const navigate = (direction: number) => {
    setActiveIndex((prev) => (prev + direction + flyerPages.length) % flyerPages.length)
  }

  return (
    <>
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Unser Flyer
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Alle Vorteile von Autoblicker auf einen Blick.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {flyerPages.map((page, index) => (
              <button
                key={page.src}
                type="button"
                onClick={() => openLightbox(index)}
                className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 bg-white border border-slate-200 hover:border-blue-300 cursor-pointer"
              >
                <div className="relative aspect-[210/297]">
                  <Image
                    src={page.src || "/placeholder.svg"}
                    alt={page.alt}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 transition-colors duration-300 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg">
                    Vergr&ouml;&szlig;ern
                  </span>
                </div>
                <div className="p-3 text-center border-t border-slate-100">
                  <span className="text-sm text-slate-500 font-medium">
                    Seite {index + 1} von {flyerPages.length}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="text-center mt-8">
            <a
              href="/flyer-p1.jpeg"
              download="Autoblicker-Flyer.jpeg"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm"
            >
              <Download className="w-4 h-4" />
              Flyer herunterladen
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={() => setLightboxOpen(false)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setLightboxOpen(false)
            if (e.key === "ArrowLeft") navigate(-1)
            if (e.key === "ArrowRight") navigate(1)
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Flyer Vorschau"
          tabIndex={0}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Schliessen"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation - Left */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              navigate(-1)
            }}
            className="absolute left-4 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Vorherige Seite"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Image */}
          <div
            className="relative w-full max-w-3xl mx-8 aspect-[210/297]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={flyerPages[activeIndex].src || "/placeholder.svg"}
              alt={flyerPages[activeIndex].alt}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          </div>

          {/* Navigation - Right */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              navigate(1)
            }}
            className="absolute right-4 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Nächste Seite"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Page indicator */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {flyerPages.map((_, index) => (
              <button
                key={flyerPages[index].src}
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setActiveIndex(index)
                }}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === activeIndex ? "bg-white" : "bg-white/40"
                }`}
                aria-label={`Seite ${index + 1}`}
              />
            ))}
          </div>
        </div>
      )}
    </>
  )
}
