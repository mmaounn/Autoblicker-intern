"use client"

import { motion } from "framer-motion"
import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Check, ChevronDown, ChevronUp, Car, Users, Search } from "lucide-react"

interface AddonFeature {
  id: string
  name: string
  price: number
  unit?: string
}

const addonFeatures: AddonFeature[] = [
  { id: "marktanalyse", name: "Marktanalyse", price: 19 },
  { id: "showrooms", name: "3D-Showrooms mit Hintergrundentfernung", price: 3, unit: "je 20 Bilder" },
  { id: "kassensystem", name: "Kassensystem", price: 19 },
  { id: "probefahrten", name: "Probefahrten", price: 9 },
  { id: "aufgaben", name: "Aufgabenverwaltung", price: 9 },
  { id: "email", name: "E-Mail-Vorlagen", price: 9 },
  { id: "newsletter", name: "Newsletter-Versand", price: 9 },
  { id: "dokumentenspeicher", name: "Dokumentenspeicher mit KI-Analyse", price: 19 },
  { id: "finanzierung", name: "Finanzierungs-Zahlungsverfolgung (Bankintegration)", price: 19 },
  { id: "auto1", name: "Auto1-Importe", price: 19 },
  { id: "leads", name: "Lead-Management", price: 19 },
  { id: "website", name: "Eigene Website (kommt bald)", price: 49 },
]

const baseFeatures = [
  "Reservierungen",
  "Rechnungen",
  "Kunden",
  "Belegscan",
  "Inserierung",
  "NoVA-Berechnung",
  "Buchhaltungsberichte",
  "Analysen",
  "Fahrzeug-Datenblaetter",
  "10 FIN-Abfragen",
]

export default function PricingSection() {
  const [vehicles, setVehicles] = useState(30)
  const [users, setUsers] = useState(1)
  const [finQueries, setFinQueries] = useState(10)
  const [selectedAddons, setSelectedAddons] = useState<Set<string>>(new Set())
  const [showAddons, setShowAddons] = useState(false)
  const [showBaseFeatures, setShowBaseFeatures] = useState(false)

  const basePrice = 99
  const extraVehiclePrice = Math.max(0, vehicles - 30) * 2
  const extraUserPrice = Math.max(0, users - 1) * 9
  const extraFinPrice = Math.max(0, finQueries - 10) * 2

  const addonsTotal = useMemo(() => {
    let total = 0
    for (const addon of addonFeatures) {
      if (selectedAddons.has(addon.id)) {
        total += addon.price
      }
    }
    return total
  }, [selectedAddons])

  const totalPrice = basePrice + extraVehiclePrice + extraUserPrice + extraFinPrice + addonsTotal

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-slate-50 to-blue-50/30">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Einfache, transparente Preise</h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Ein flexibler Plan, der mit Ihrem Unternehmen wachst. Zahlen Sie nur, was Sie brauchen.
          </p>
        </motion.div>

        {/* Pricing Grid */}
        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Left: Pricing Calculator Card (3 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 bg-white rounded-3xl shadow-xl p-8 lg:p-10 border border-slate-200"
          >
            {/* Plan Header */}
            <div className="flex items-end justify-between mb-8">
              <div>
                <h3 className="text-3xl font-bold text-slate-900 mb-1">Autoblicker Pro</h3>
                <p className="text-slate-600">Alles, was Sie zur Verwaltung Ihres Autohandels brauchen</p>
              </div>
              <div className="text-right">
                <div className="text-5xl font-bold text-slate-900">
                  {'\u20AC'}{totalPrice}
                  <span className="text-lg font-normal text-slate-600">/Monat</span>
                </div>
                <p className="text-sm text-slate-500 mt-1">zzgl. MwSt.</p>
              </div>
            </div>

            {/* Slider: Vehicles */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Car className="w-5 h-5 text-blue-600" />
                  <span className="font-semibold text-slate-900">Fahrzeuge</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-blue-600">{vehicles}</span>
                  {vehicles > 30 && (
                    <span className="text-sm text-slate-500">(+{'\u20AC'}{extraVehiclePrice})</span>
                  )}
                </div>
              </div>
              <input
                type="range"
                min="1"
                max="200"
                value={vehicles}
                onChange={(e) => setVehicles(Number(e.target.value))}
                className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${(vehicles / 200) * 100}%, #dbeafe ${(vehicles / 200) * 100}%, #dbeafe 100%)`,
                }}
              />
              <p className="text-sm text-slate-500 mt-2">
                30 Fahrzeuge inklusive. Jedes weitere Fahrzeug: {'\u20AC'}2/Monat
              </p>
            </div>

            {/* Slider: Users */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  <span className="font-semibold text-slate-900">Benutzer</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-blue-600">{users}</span>
                  {users > 1 && (
                    <span className="text-sm text-slate-500">(+{'\u20AC'}{extraUserPrice})</span>
                  )}
                </div>
              </div>
              <input
                type="range"
                min="1"
                max="20"
                value={users}
                onChange={(e) => setUsers(Number(e.target.value))}
                className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${(users / 20) * 100}%, #dbeafe ${(users / 20) * 100}%, #dbeafe 100%)`,
                }}
              />
              <p className="text-sm text-slate-500 mt-2">
                1 Benutzer inklusive. Jeder weitere Benutzer: {'\u20AC'}9/Monat
              </p>
            </div>

            {/* Slider: FIN Queries */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Search className="w-5 h-5 text-blue-600" />
                  <span className="font-semibold text-slate-900">FIN-Abfragen</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-blue-600">{finQueries}</span>
                  {finQueries > 10 && (
                    <span className="text-sm text-slate-500">(+{'\u20AC'}{extraFinPrice})</span>
                  )}
                </div>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={finQueries}
                onChange={(e) => setFinQueries(Number(e.target.value))}
                className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${finQueries}%, #dbeafe ${finQueries}%, #dbeafe 100%)`,
                }}
              />
              <p className="text-sm text-slate-500 mt-2">
                10 FIN-Abfragen inklusive. Jede weitere Abfrage: {'\u20AC'}2/Monat
              </p>
            </div>

            {/* Addon Features */}
            <div className="mb-8">
              <button
                onClick={() => setShowAddons(!showAddons)}
                className="flex items-center justify-between w-full py-3 px-4 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-900">Zusatzfunktionen</span>
                  {selectedAddons.size > 0 && (
                    <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                      {selectedAddons.size} aktiv
                    </span>
                  )}
                </div>
                {showAddons ? (
                  <ChevronUp className="w-5 h-5 text-slate-600" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-600" />
                )}
              </button>

              {showAddons && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-3 space-y-2"
                >
                  {addonFeatures.map((addon) => (
                    <label
                      key={addon.id}
                      className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors border ${
                        selectedAddons.has(addon.id)
                          ? "bg-blue-50 border-blue-300"
                          : "bg-slate-50 border-transparent hover:bg-slate-100"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={selectedAddons.has(addon.id)}
                          onChange={() => toggleAddon(addon.id)}
                          className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                        />
                        <span className={`text-sm ${selectedAddons.has(addon.id) ? "font-semibold text-slate-900" : "text-slate-700"}`}>
                          {addon.name}
                        </span>
                      </div>
                      <span className="text-sm font-semibold text-slate-900 whitespace-nowrap">
                        {'\u20AC'}{addon.price}/Mo
                        {addon.unit && <span className="text-xs text-slate-500 font-normal ml-1">({addon.unit})</span>}
                      </span>
                    </label>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Price Breakdown */}
            <div className="border-t border-slate-200 pt-6 mb-6 space-y-3">
              <div className="flex justify-between text-slate-700">
                <span>Basisplan (30 Fahrzeuge, 1 Benutzer, 10 FIN)</span>
                <span className="font-semibold">{'\u20AC'}{basePrice}/Mo</span>
              </div>
              {extraVehiclePrice > 0 && (
                <div className="flex justify-between text-slate-700">
                  <span>+ {vehicles - 30} zusatzliche Fahrzeuge</span>
                  <span className="font-semibold">{'\u20AC'}{extraVehiclePrice}/Mo</span>
                </div>
              )}
              {extraUserPrice > 0 && (
                <div className="flex justify-between text-slate-700">
                  <span>+ {users - 1} zusatzliche Benutzer</span>
                  <span className="font-semibold">{'\u20AC'}{extraUserPrice}/Mo</span>
                </div>
              )}
              {extraFinPrice > 0 && (
                <div className="flex justify-between text-slate-700">
                  <span>+ {finQueries - 10} zusatzliche FIN-Abfragen</span>
                  <span className="font-semibold">{'\u20AC'}{extraFinPrice}/Mo</span>
                </div>
              )}
              {addonsTotal > 0 && (
                <div className="flex justify-between text-slate-700">
                  <span>Zusatzfunktionen ({selectedAddons.size})</span>
                  <span className="font-semibold">{'\u20AC'}{addonsTotal}/Mo</span>
                </div>
              )}
              <div className="flex justify-between text-xl font-bold text-slate-900 pt-3 border-t border-slate-200">
                <span>Gesamt</span>
                <span>{'\u20AC'}{totalPrice}/Monat</span>
              </div>
            </div>

            {/* CTA Button */}
            <Button
              size="lg"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg py-6"
              onClick={() => window.open("https://cal.com/autoblicker", "_blank")}
            >
              30 Tage gratis testen
            </Button>
          </motion.div>

          {/* Right: Benefits Card (2 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6 lg:sticky lg:top-24"
          >
            {/* Base Features */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl shadow-xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-2">Basis ({'\u20AC'}99/Monat)</h3>
              <p className="text-blue-100 mb-6 text-sm">
                30 Fahrzeuge und 1 Benutzer inklusive
              </p>

              <div className="space-y-3">
                {baseFeatures.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-3"
                  >
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" strokeWidth={3} />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Extra Costs Info */}
            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200">
              <h4 className="font-bold text-slate-900 mb-4">Zusatzkosten im Uberblick</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-600">Zusatzliches Fahrzeug</span>
                  <span className="font-semibold text-slate-900">{'\u20AC'}2/Monat</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-600">Zusatzlicher Benutzer</span>
                  <span className="font-semibold text-slate-900">{'\u20AC'}9/Monat</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-600">FIN-Abfrage</span>
                  <span className="font-semibold text-slate-900">{'\u20AC'}2/Abfrage</span>
                </div>
              </div>
            </div>

            {/* Trust Badge */}
            <div className="bg-white rounded-3xl shadow-lg p-6 border border-slate-200">
              <div className="flex items-center gap-3">
                <svg className="w-6 h-6 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <div>
                  <p className="font-semibold text-slate-900">30 Tage gratis testen</p>
                  <p className="text-sm text-slate-500">Jederzeit kundbar. Alle Preise zzgl. MwSt.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Custom slider styling */}
      <style jsx>{`
        input[type="range"]::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          box-shadow: 0 2px 6px rgba(59, 130, 246, 0.4);
        }

        input[type="range"]::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 6px rgba(59, 130, 246, 0.4);
        }
      `}</style>
    </section>
  )
}
