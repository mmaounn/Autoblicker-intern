import type { AnimationConfig, Platform } from "../types"

const platforms: Platform[] = [
  { name: "AutoScout24.at", url: "https://www.autoscout24.at", delay: 0 },
  { name: "Mobile.de", url: "https://www.mobile.de", delay: 2000 },
  { name: "Willhaben.at", url: "https://www.willhaben.at", delay: 4000 },
]

export const animationConfig: AnimationConfig = {
  titleWords: [
    { text: "Autoblicker:", delay: 0 },
    { text: "all-in-one", delay: 1500 },
    { text: "Software", delay: 3000 },
    { text: "für", delay: 4500 },
    { text: "Autohändler", delay: 6000 },
  ],
  features: [
    { id: "car-management", name: "Car Management", icon: "🚗", delay: 9000 },
    { id: "invoice-management", name: "Invoice Management", icon: "📄", delay: 12000 },
    { id: "reservation-management", name: "Reservation Management", icon: "📅", delay: 15000 },
    // Merged NoVA feature with updated name
    { id: "nova-erstellung", name: "NoVA1 & NoVA4 Erstellung", icon: "📋", delay: 18000 },
    { id: "accounting", name: "Buchhaltung", icon: "💰", delay: 21000 },
    {
      id: "platforms",
      name: "Inserat Platforms",
      icon: "🌐",
      delay: 24000,
      special: true,
      platforms,
    },
    { id: "ai-scan", name: "Eingangsrechnung KI-Scan & Verwaltung", icon: "🤖", delay: 27000 },
    { id: "charts", name: "Intelligent Charts & Statistics", icon: "📈", delay: 30000 },
    { id: "reports", name: "Intelligent Reports", icon: "📑", delay: 33000 },
    { id: "finance-check", name: "Finanzsperre Abfrage", icon: "🔒", delay: 36000 },
    { id: "nova-calc", name: "NoVA Berechnen über FIN", icon: "🔢", delay: 39000 },
    { id: "photo-bg", name: "Photo Hintergrund mit 3D Schauraum Ersetzen", icon: "📸", delay: 42000 },
  ],
  baseDelay: 8000,
  featureSlideDelay: 3000,
}
