"use client"

import { motion } from "framer-motion"
import {
  RefreshCw,
  Globe,
  ShieldCheck,
  FileText,
  Receipt,
  Camera,
  BarChart3,
  Monitor,
  Smartphone,
} from "lucide-react"

const flyerFeatures = [
  {
    icon: RefreshCw,
    title: "Bestandsverwaltung",
    description:
      "VIN-Abfrage, AUTO1-Import & algorithmische Marktpreise",
  },
  {
    icon: Globe,
    title: "Inserate",
    description:
      "Willhaben, AutoScout24 & Mobile.de automatisch synchronisiert",
  },
  {
    icon: ShieldCheck,
    title: "NoVA & Finanzsperre",
    description:
      "Automatisch berechnet, geprüft & laufend überwacht",
  },
  {
    icon: FileText,
    title: "Rechnungen",
    description:
      "USt & NoVA automatisch, CO\u2082-Werte amtlich gegengeprüft",
  },
  {
    icon: Receipt,
    title: "Ausgaben",
    description:
      "KI liest Belege, verteilt Kosten & zeigt echte Margen",
  },
  {
    icon: Camera,
    title: "KI-Showroom",
    description:
      "Studiofotos ohne Studio, Ihr Logo integriert, in Sekunden fertig",
  },
  {
    icon: BarChart3,
    title: "Berichte",
    description:
      "Monatspaket & NoVA-1 vorausgefüllt für den Steuerberater",
  },
  {
    icon: Monitor,
    title: "RKSV-Kassa",
    description:
      "Integriert, ohne extra Hardware, Belege automatisch verknüpft",
  },
  {
    icon: Smartphone,
    title: "Noch mehr",
    description:
      "Mobile App, Kunden, Reservierungen, Probefahrten & Teamverwaltung",
  },
]

export default function WhyAutoblickerSection() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Pain Point Headline */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 text-balance">
            Wie viel Zeit verliert Ihr Autohandel an Verwaltung?
          </h2>
          <p className="text-lg md:text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
            Excel für den Bestand, drei Plattformen einzeln pflegen, NoVA manuell berechnen,
            Finanzsperre extra abfragen, Belege im Ordner sammeln und am Monatsende alles
            zusammensuchen für den Steuerberater.
          </p>
        </motion.div>

        {/* Autoblicker replaces all */}
        <motion.div
          className="bg-slate-50 rounded-2xl p-6 md:p-8 mb-14 border border-slate-200"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
            Autoblicker ersetzt das alles. In einem System.
          </h3>
          <p className="text-slate-600 text-lg">
            Daten einmal erfassen, überall nutzen. Vom Ankauf bis zur Übergabe.
          </p>
        </motion.div>

        {/* 3x3 Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {flyerFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="flex items-start gap-4 p-5 rounded-xl bg-white border border-slate-100 hover:border-blue-200 hover:shadow-md transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-blue-50 flex items-center justify-center">
                <feature.icon className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-1">
                  {feature.title}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Austria-specific callout */}
        <motion.div
          className="bg-gradient-to-r from-blue-50 to-blue-100/50 rounded-2xl p-6 md:p-8 border border-blue-200"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-slate-800 text-base md:text-lg leading-relaxed">
            <span className="font-bold">Speziell für Österreich entwickelt:</span>{" "}
            NoVA-Automatik, amtliche CO&#8322;-Prüfung, Finanzsperre-Tracking und RKSV-Kasse.
            Kein adaptiertes Fremdsystem, sondern von Grund auf für den österreichischen
            Autohandel gebaut.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
