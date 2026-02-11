"use client"

import { motion } from "framer-motion"
import { Mail, Phone } from "lucide-react"

export default function CTASection() {
  return (
    <section className="relative py-20 px-4 bg-gradient-to-br from-blue-600 to-blue-800 text-white overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.h2
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Einmal eingeben.
          <br />
          Überall synchron.
        </motion.h2>

        <motion.p
          className="text-xl md:text-2xl mb-10 opacity-90 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Ein Autohandelssystem, das mitdenkt.
        </motion.p>

        {/* Contact Info */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center text-sm opacity-80"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a
            href="mailto:info@autoblicker.com"
            className="flex items-center gap-2 hover:opacity-100 transition-opacity"
          >
            <Mail className="w-4 h-4" />
            <span>info@autoblicker.com</span>
          </a>
          <a href="tel:+436641554011" className="flex items-center gap-2 hover:opacity-100 transition-opacity">
            <Phone className="w-4 h-4" />
            <span>+43 664 155 4011</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
