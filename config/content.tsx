import type React from "react"
import { Car, FileText, Calendar, Clipboard, DollarSign, Scan, TrendingUp, Calculator, Cable as Cube, Puzzle, ListTodo, Users, FerrisWheel as SteeringWheel, Contact, Download } from "lucide-react"

export interface Feature {
  id: string
  name: string
  icon: string | React.ReactNode
  special?: boolean
  description?: string
  youtubeId?: string
  url?: string
}

export interface TitleWord {
  text: string
  line: number
}

export const titleWords: TitleWord[] = [
  { text: "Autoblicker:", line: 1 },
  { text: "all-in-one", line: 2 },
  { text: "Software", line: 2 },
  { text: "für", line: 2 },
  { text: "Autohändler", line: 2 },
]

// Integration Partners
export const integrations: Feature[] = [
  {
    id: "auto1-integration",
    name: "Auto1",
    icon: "/auto1-logo.png",
    description:
      "• Automatischer Import gekaufter Fahrzeuge aus Ihrem Auto1-Konto\n• Erweiterte Auktionseinblicke und Lieferverfolgung\n• Vollständige Integration aller Fahrzeugdaten und Rechnungen",
    url: "https://www.auto1.com",
  },

  {
    id: "autorola-integration",
    name: "Autorola Marketplace",
    icon: "/autorola-logo.png",
    description:
      "• Automatischer Import gekaufter Fahrzeuge aus Ihrem Autorola-Konto\n• Vollständige Auktionsdaten werden übertragen\n• Rechnungen werden direkt in Autoblicker importiert",
    url: "https://www.autorola.de/",
  },
  {
    id: "autoscout24-integration",
    name: "AutoScout24",
    icon: "/autoscout24-logo.png",
    description:
      "• Nahtlose Integration mit AutoScout24.at\n• Automatische Inseratveröffentlichung\n• Synchronisierte Fahrzeugverwaltung",
    url: "https://www.autoscout24.at",
  },
  {
    id: "mobile-integration",
    name: "Mobile.de",
    icon: "/mobile-logo.png",
    description:
      "• Direktanbindung an Deutschlands größter Fahrzeugmarkt\n• Automatische Synchronisation Ihrer Angebote\n• Zentrale Verwaltung aller Inserate",
    url: "https://www.mobile.de",
  },
  {
    id: "willhaben-integration",
    name: "Willhaben",
    icon: "/willhaben-logo.png",
    description:
      "• Integration mit Willhaben.at für maximale Reichweite\n• Automatische Inseratverwaltung\n• Optimiert für den österreichischen Markt",
    url: "https://www.willhaben.at",
  },
  {
    id: "haendler-finanzierung",
    name: "Santander Consumer Bank",
    icon: "/santander-logo.png",
    description:
      "• Händlerrahmen-Integration mit automatischem Fahrzeugimport\n• Tracking quartalsweiser Ratenzahlungen\n• Automatische Erinnerungen vor anstehenden Bankzahlungen\n• Vollständige Integration in Autoblicker",
    url: "https://www.santanderconsumer.at/",
  },

]

// Regular Features (without integrations)
export const features: Feature[] = [
  {
    id: "platform-import",
    name: "Einfache Migration & Einrichtung",
    icon: <Download />,
    description:
      "• Müheloser Wechsel von jeder anderen Software zu Autoblicker\n• Vollständige Migration Ihrer Fahrzeugdaten, Kundendaten und Dokumente\n• Persönliche Support-Begleitung während des gesamten Prozesses\n• Automatischer Import von Auto1, Willhaben, AutoScout24 und Mobile.de\n• Alle Bilder und Details werden automatisch übernommen",
    youtubeId: "pqm31MFc_j4",
  },
  {
    id: "nova-calc",
    name: "NoVA Rechner über FIN",
    icon: <Calculator />,
    description:
      "• Sofortige NoVA-Berechnung durch FIN-Nummer-Eingabe\n• Automatischer Abruf aller benötigten Fahrzeugdaten\n• Präzise NoVA-Steuer-Berechnung nach Eingabe des Verkaufspreises\n• Schnell, einfach und zuverlässig",
  },
  {
    id: "nova-erstellung",
    name: "NoVA1 & NoVA4 Erstellung",
    icon: <Clipboard />,
    description:
      "• Dynamische NoVA-Berechnung in Echtzeit\n• Automatisches Finanzsperren-Tracking aus österreichischer Datenbank\n• NoVA4-Dokumente mit einem Klick generieren\n• Automatische NoVA1-Zusammenfassung am Monatsende\n• Verschiedene Szenarien: Inlandsverkauf, Export und Rückforderung\n• Fehlerfreie Compliance durch vollständige Automatisierung",
    youtubeId: "CbnGadDJyn4",
  },
  {
    id: "car-management",
    name: "Fahrzeugverwaltung",
    icon: <Car />,
    description:
      "• Komplette Übersicht über Ihren Fahrzeugbestand\n• KI-unterstützte Effizienz und automatische Warnungen\n\n• Automatischer Import von Auto1.com inkl. Fahrzeugsdaten und Rechnungen\n• Automatisch Prüfung der BMF Finanzsperre gegen den österreichischen Genehmigungsdatenbank\n• Automatische NoVA-Pflicht-Prüfung bei Import\n• Weitere Auktionsplattformen folgen in nächster Version\n\n• 4 flexible Wege, Fahrzeuge hinzuzufügen:\n• Schritt-für-Schritt manuell\n• Nur VIN-Nummer eingeben\n• National Code (Eurotax Code) verwenden\n• Automatischer Import von Auto1\n\n• Intelligente Kostenanalyse:\n• Rechnungen und Belege hochladen\n• KI-Modul scannt und analysiert Dokumente automatisch\n• Relevante Daten werden extrahiert\n• Exakte Gewinnmarge wird berechnet\n• Transparente Profitabilitätsübersicht pro Fahrzeug",
  },
  {
    id: "invoice-management",
    name: "Rechnungsverwaltung",
    icon: <FileText />,
    description:
      "• Digitale Verwaltung aller Rechnungen und Belege\n• Automatische Zuordnung zu Fahrzeugen und Kunden\n• Revisionssichere Archivierung\n\n• Intelligente NoVA-Automatisierung bei Rechnungserstellung:\n• Automatische Erkennung aller Verkaufsszenarien (Inland, Export, Sonderfälle)\n• NoVA-Berechnung erfolgt vollautomatisch und korrekt\n• Sonderfälle werden berücksichtigt (Behinderte, Diplomaten, Befreiungen)\n• NoVA4-Formular wird auf Anfrage automatisch für BMF generiert\n• Komplett automatisiert - keine manuellen NoVA Berechnungen nötig",
  },
  {
    id: "kundenverwaltung",
    name: "Kundenverwaltung",
    icon: <Contact />,
    description:
      "• Zentrale Verwaltung aller Kundendaten\n• Kaufhistorie pro Kunde\n• Personalisierte Angebotserstellung\n• Dokumentierter Kommunikationsverlauf",
  },
  {
    id: "reservation-management",
    name: "Reservierung",
    icon: <Calendar />,
    description:
      "• Einfache Fahrzeugreservierung\n• Automatische Benachrichtigungen\n• Integrierte Terminverwaltung\n• Reservierungsstatus in Echtzeit",
  },
  {
    id: "aufgabenverwaltung",
    name: "Aufgabenverwaltung",
    icon: <ListTodo />,
    description:
      "• Digitale To-Do-Listen für alle Geschäftsprozesse\n• Automatische Erinnerungen\n• Fortschrittsverfolgung in Echtzeit\n• Team-Aufgaben zuweisen",
  },
  {
    id: "ai-scan",
    name: "Eingangsrechnung KI-Scan & Verwaltung",
    icon: <Scan />,
    description:
      "• KI-basierte Erkennung eingehender Rechnungen\n• Automatische Kategorisierung\n• Automatische Datenerfassung\n• Intelligente Zuordnung zu Fahrzeugen",
  },
  {
    id: "accounting",
    name: "Buchhaltung",
    icon: <DollarSign />,
    description:
      "• Integrierte Buchhaltungsfunktionen\n• Automatische Kategorisierung\n• Automatische Steuerberechnung\n• Export für Steuerberater",
  },
  {
    id: "probefahrten",
    name: "Probefahrten",
    icon: <SteeringWheel />,
    description:
      "• Digitale Verwaltung von Probefahrten\n• Online-Terminbuchung\n• Digitale Führerscheinkontrolle\n• Automatische Bestätigungen",
  },
  {
    id: "charts",
    name: "Intelligent Charts & Statistics",
    icon: <TrendingUp />,
    description:
      "• Umfassende Dashboard-Analysen mit interaktiven Diagrammen\n• Verkaufsanalyse nach Marke, Modell, Karosserietyp und Kraftstoffart\n• Bestandsüberwachung mit Lagerdauer und Verkaufstagen\n• Rentabilitätsanalysen mit Gesamtgewinn und Margen\n• Monatliche NoVA-Übersicht\n• Alle Statistiken in Echtzeit mit übersichtlichen Diagrammen",
  },
  {
    id: "rollen-zugriff",
    name: "Rollen & Zugriffsrechte",
    icon: <Users />,
    description:
      "• Rollenbasierte Zugriffsrechte für maximale Sicherheit\n• Buchhalter sehen nur buchhaltungsrelevante Daten\n• Mechaniker haben Zugriff auf Fahrzeuglistungen\n• Verkäufer verwalten Kundenbeziehungen und Verkaufsprozesse\n• Flexible Neudefinition von Zugriffsrechten\n• Einführung individueller Rollen nach Geschäftsanforderungen",
  },
  {
    id: "photo-bg",
    name: "Fotos mit 3D Schauraum",
    icon: <Cube />,
    description:
      "• Mehr Engagement mit einheitlichen hochwertigen Fahrzeugfotos\n• KI-gestützte Umwandlung in beeindruckende virtuelle Showrooms\n• Automatische Entfernung von Reflexionen\n• Anpassung der Beleuchtung\n• Platzierung in einheitlichen 3D-Umgebungen",
    url: "https://www.autoblicker.com/showrooms",
  },
  {
    id: "auto1-extension",
    name: "Auto1 Browser Erweiterung",
    icon: <Puzzle />,
    description:
      "• Live-Analyse direkt auf AUTO1 während der Auktion\n• KI-gestützte Marktpreisschätzung in Echtzeit\n• Automatische NoVA-Berechnung ohne manuelle Eingabe\n• Gewinnprognose unter Berücksichtigung aller Kosten\n• Automatischer Vergleich mit AutoScout24, Willhaben und Mobile.de\n• Fundierte Kaufentscheidungen direkt im Browser",
    youtubeId: "pqm31MFc_j4",
  },
]

export const platformLogos = [
  { src: "/autoscout24-logo.png", alt: "AutoScout24", url: "https://www.autoscout24.at" },
  { src: "/mobile-logo.png", alt: "Mobile.de", url: "https://www.mobile.de" },
  { src: "/willhaben-logo.png", alt: "Willhaben", url: "https://www.willhaben.at" },
]
