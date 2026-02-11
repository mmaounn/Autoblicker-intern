import {
  FileText,
  ClipboardList,
  Calendar,
  FileCheck,
  Car,
  TrendingUp,
  Bell,
  Link,
  Box,
  Receipt,
  DollarSign,
  Users,
  Wrench,
  ArrowUpRight,
  Globe,
  BarChart3,
  Calculator,
  Folder,
  CreditCard,
  Layers,
} from "lucide-react"

export const invoicingFeatures = [
  {
    icon: FileText,
    title: "Mühelose Rechnungsstellung",
    description: "Erstellen Sie in Sekundenschnelle professionelle Rechnungen für Autoverkäufe und Dienstleistungen.",
  },
  {
    icon: ClipboardList,
    title: "Organisierte Reservierungen",
    description:
      "Sichern Sie Geschäfte durch Reservierung von Fahrzeugen für bestimmte Kunden, einschließlich Anzahlungsverfolgung.",
  },
  {
    icon: Calendar,
    title: "Probefahrtmanagement",
    description:
      "Behalten Sie den Überblick über Probefahrten und sorgen Sie mit integrierter Terminplanung für ein reibungsloses Kundenerlebnis.",
  },
  {
    icon: FileCheck,
    title: "Digitale Dokumentenverwaltung",
    description:
      "Generieren, drucken oder verwalten Sie alle Verkaufsdokumente digital mit integrierten Kundendaten im gesamten System.",
  },
]

export const inventoryFeatures = [
  {
    icon: Car,
    title: "Vollständige Bestandstransparenz",
    description: "Verfolgen Sie jedes Fahrzeugdetail und behalten Sie Ihren gesamten Bestand mühelos im Blick.",
    videoUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/edit-car-IlzJSeNA8ZYQ0OttNGm7iXLfF2EWNb.mp4",
  },
  {
    icon: TrendingUp,
    title: "Datengestützte Einkaufsentscheidungen",
    description:
      "Nutzen Sie Echtzeitanalysen, um Ihre Bestandsverteilung zu verstehen und intelligentere Kaufentscheidungen zu treffen.",
  },
  {
    icon: Bell,
    title: "Automatisierte Aufmerksamkeitsalarme",
    description:
      "Identifizieren Sie sofort Fahrzeuge, die Aufmerksamkeit benötigen, von fehlenden Preisen bis zu abgelaufenen Inspektionen.",
    videoUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dashboard-Pocd7GGLbPAZZwR8028wAy1PyWlVUO.mp4",
  },
  {
    icon: Link,
    title: "Nahtlose Auto1-Integration",
    description:
      "Importieren Sie gekaufte Fahrzeuge automatisch aus Ihrem Auto1-Konto mit erweiterten Auktionseinblicken und Lieferverfolgung.",
  },
  {
    icon: Box,
    title: "3D Virtuelle Ausstellungsräume",
    description:
      "Präsentieren Sie Ihre Fahrzeuge in einem ansprechenden digitalen Ausstellungsraum, der zu minimalen Kosten an Ihre Marke angepasst ist.",
    videoUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/showroom-fCf6BtkS1bktoj2tweFe1GOzvczdDt.mp4",
  },
]

export const expenseFeatures = [
  {
    icon: Receipt,
    title: "KI-gesteuertes Ausgabenmanagement",
    description:
      "Sparen Sie Stunden mit automatischer Datenextraktion aus hochgeladenen Belegen und generieren Sie automatisch monatliche Buchhaltungsberichte.",
  },
  {
    icon: DollarSign,
    title: "Konforme Registrierkasse",
    description:
      "Vereinfachen Sie Transaktionen mit einer vollständig integrierten, österreichisch-konformen Registrierkasse (RKSV) und automatischer Belegenerstellung.",
  },
  {
    icon: Users,
    title: "Teamzusammenarbeit",
    description:
      "Weisen Sie Teammitgliedern Aufgaben zu und verfolgen Sie diese, wobei Mehrbenutzterkonten eine effiziente Teamarbeit in Ihrem Autohaus ermöglichen.",
  },
  {
    icon: Wrench,
    title: "Automatisierte Garantien",
    description:
      "Senden Sie Garantieanfragen direkt aus dem System an Ihren Anbieter und optimieren Sie Ihren Verwaltungsablauf.",
  },
]

export const salesFeatures = [
  {
    icon: ArrowUpRight,
    title: "Intelligenter & schneller Verkauf",
    description:
      "Verfolgen Sie Verkaufserfolge, analysieren Sie Trends und optimieren Sie Ihre Preisstrategie für maximale Rentabilität.",
  },
  {
    icon: Globe,
    title: "Ein-Klick-Multi-Plattform-Inserate",
    description:
      "Listen Sie Ihre Fahrzeuge sofort auf AutoScout24, Willhaben und Mobile.de und halten Sie Ihre Online-Inserate perfekt synchronisiert.",
  },
  {
    icon: BarChart3,
    title: "Wettbewerbsorientierte Marktanalyse",
    description:
      "Vergleichen Sie Ihre Fahrzeuge sofort mit ähnlichen Inseraten auf führenden Plattformen und stellen Sie wettbewerbsfähige Preise sicher.",
  },
  {
    icon: DollarSign,
    title: "Gewinnpotenzialeinblicke",
    description: "Schätzen Sie die Gewinnmargen für jedes Fahrzeug genau ein, bevor Sie es überhaupt inserieren.",
  },
]

export const novaFeatures = [
  {
    icon: Calculator,
    title: "Automatisierte NoVA-Berechnung",
    description:
      "Beseitigen Sie NoVA-Kopfschmerzen mit automatischen Berechnungen, die vollständig in das System integriert sind – keine manuelle Aktion erforderlich.",
  },
  {
    icon: Folder,
    title: "NoVA-Dokumentgenerierung",
    description:
      "Generiert automatisch NoVA4 (pro Fahrzeugrechnung) und NoVA1 (monatliche Zusammenfassung) Dokumente für eine reibungslose Compliance.",
  },
  {
    icon: CreditCard,
    title: "Finanzierungsverfolgung",
    description:
      "Verwalten Sie finanzierte Fahrzeuge, verfolgen Sie Zahlungen und bleiben Sie über anstehende Verpflichtungen mit Santander-Integration informiert.",
  },
  {
    icon: Layers,
    title: "Finanzsperstatus",
    description:
      "Bleiben Sie über den BMF Finanzsperstatus jedes Fahrzeugs und die für die Übereinstimmung erforderlichen Maßnahmen informiert.",
  },
]

interface FeatureDetail {
  id: string
  title: string
  description: string
  benefits: string[]
  videoUrl?: string
  imageSrc?: string
}

export const featureDetails: FeatureDetail[] = [
  {
    id: "platform-import",
    title: "Einfache Migration & Einrichtung",
    description:
      "Wechseln Sie mühelos von jeder anderen Software zu Autoblicker. Wir unterstützen Sie bei der vollständigen Migration Ihrer Fahrzeugdaten, Kundendaten und Dokumente.",
    benefits: [
      "Vollständige Datenmigration von jeder Software",
      "Persönliche Support-Begleitung während des gesamten Prozesses",
      "Automatischer Import von Auto1, Willhaben, AutoScout24 und Mobile.de",
      "Alle Fahrzeugbilder und Details werden automatisch übernommen",
      "KI-gestützte Extraktion von Einkaufsdaten aus Rechnungen",
    ],
    videoUrl: "https://www.youtube.com/embed/pqm31MFc_j4",
  },
  {
    id: "nova-calc",
    title: "NoVA Rechner über FIN",
    description:
      "Sofortige NoVA-Berechnung durch einfache Eingabe der FIN-Nummer. Alle Fahrzeugdaten werden automatisch abgerufen.",
    benefits: [
      "Automatischer Abruf aller Fahrzeugdaten über FIN",
      "Präzise NoVA-Steuer-Berechnung in Sekunden",
      "Keine manuelle Dateneingabe erforderlich",
      "Integrierte CO₂-Wert-Ermittlung",
      "Sofortige Ergebnisse für schnelle Entscheidungen",
    ],
  },
  {
    id: "nova-erstellung",
    title: "NoVA1 & NoVA4 Erstellung",
    description:
      "Automatisierte NoVA-Verwaltung mit Echtzeit-Berechnung, Finanzsperren-Tracking und automatischer Dokumentenerstellung.",
    benefits: [
      "Dynamische NoVA-Berechnung in Echtzeit",
      "Automatisches Finanzsperren-Tracking aus österreichischer Datenbank",
      "NoVA4-Dokumente mit einem Klick generieren",
      "Automatische NoVA1-Zusammenfassung am Monatsende",
      "Verschiedene Szenarien: Inlandsverkauf, Export, Rückforderung",
      "Fehlerfreie Compliance durch vollständige Automatisierung",
    ],
    videoUrl: "https://www.youtube.com/embed/CbnGadDJyn4?start=343",
  },
  {
    id: "car-management",
    title: "Fahrzeugverwaltung",
    description: "Behalten Sie den kompletten Überblick über Ihren Fahrzeugbestand mit intelligenter KI-Unterstützung.",
    benefits: [
      "Vollständige Bestandsübersicht auf einen Blick",
      "KI-gestützte Effizienzsteigerung",
      "Automatische Warnungen bei fehlenden Daten",
      "Detaillierte Fahrzeughistorie",
      "Schnelle Such- und Filterfunktionen",
    ],
  },
  {
    id: "invoice-management",
    title: "Rechnungsverwaltung",
    description: "Digitale Verwaltung aller Rechnungen mit automatischer Zuordnung und intelligenter Organisation.",
    benefits: [
      "Zentrale Ablage aller Rechnungen und Belege",
      "Automatische Zuordnung zu Fahrzeugen",
      "Automatische Zuordnung zu Kunden",
      "Schneller Zugriff auf historische Dokumente",
      "Revisionssichere Archivierung",
    ],
  },
  {
    id: "kundenverwaltung",
    title: "Kundenverwaltung",
    description: "Zentrale Verwaltung aller Kundendaten mit umfassender Kaufhistorie.",
    benefits: [
      "Vollständige Kundendatenbank",
      "Detaillierte Kaufhistorie pro Kunde",
      "Personalisierte Angebotserstellung",
      "Kommunikationsverlauf dokumentiert",
      "Erinnerungen für Follow-ups",
    ],
  },
  {
    id: "reservation-management",
    title: "Reservierung",
    description: "Professionelle Fahrzeugreservierung mit automatischer Terminverwaltung.",
    benefits: [
      "Einfache Online-Reservierung",
      "Automatische Benachrichtigungen",
      "Integrierte Terminverwaltung",
      "Reservierungsstatus in Echtzeit",
      "Automatische Erinnerungen",
    ],
  },
  {
    id: "aufgabenverwaltung",
    title: "Aufgabenverwaltung",
    description: "Digitale To-Do-Listen für alle Geschäftsprozesse mit Erinnerungen und Fortschrittsverfolgung.",
    benefits: [
      "Zentrale Aufgabenverwaltung",
      "Automatische Erinnerungen",
      "Fortschrittsverfolgung in Echtzeit",
      "Team-Aufgaben zuweisen",
      "Priorisierung und Kategorisierung",
    ],
  },
  {
    id: "ai-scan",
    title: "Eingangsrechnung KI-Scan & Verwaltung",
    description: "KI-basierte Rechnungserkennung mit automatischer Datenerfassung und Kategorisierung.",
    benefits: [
      "Automatische Texterkennung (OCR)",
      "KI-gestützte Datenextraktion",
      "Automatische Kategorisierung",
      "Validierung gegen Stammdaten",
      "Direkte Zuordnung zu Fahrzeugen",
    ],
  },
  {
    id: "accounting",
    title: "Buchhaltung",
    description: "Integrierte Buchhaltung mit automatischer Kategorisierung und Steuerberechnung.",
    benefits: [
      "Automatische Buchungskategorisierung",
      "Integrierte Steuerberechnung",
      "Umsatzsteuer-Voranmeldung vorbereitet",
      "Export für Steuerberater",
      "Gewinn- und Verlustrechnung",
    ],
  },
  {
    id: "probefahrten",
    title: "Probefahrten",
    description: "Digitale Probefahrtenverwaltung mit Terminbuchung und Führerscheinkontrolle.",
    benefits: [
      "Online-Terminbuchung",
      "Digitale Führerscheinkontrolle",
      "Automatische Bestätigungen",
      "Fahrtenbuch-Integration",
      "Versicherungsnachweis-Prüfung",
    ],
  },
  {
    id: "charts",
    title: "Intelligent Charts & Statistics",
    description:
      "Umfassende Dashboard-Analysen mit interaktiven Diagrammen für fundierte Geschäftsentscheidungen in Echtzeit.",
    benefits: [
      "Verkaufsanalyse nach Marke, Modell und Karosserietyp",
      "Kraftstoffart-Verteilung und Fahrzeugalter-Statistiken",
      "Bestandsüberwachung mit Lagerdauer-Tracking",
      "Durchschnittliche Verkaufstage und Lagerrotation",
      "Rentabilitätsanalyse mit Gesamtgewinn nach Preiskategorie",
      "Monatliche Margen- und NoVA-Übersicht",
      "Interaktive Balken- und Kreisdiagramme",
      "Echtzeit-Aktualisierung aller Statistiken",
    ],
  },
  {
    id: "rollen-zugriff",
    title: "Rollen & Zugriffsrechte",
    description:
      "Flexible Benutzerverwaltung mit rollenbasierten Zugriffsrechten für maximale Sicherheit und Effizienz in Ihrem Team.",
    benefits: [
      "Rollenbasierte Zugriffskontrolle für jeden Mitarbeiter",
      "Buchhalter sehen nur buchhaltungsrelevante Daten",
      "Mechaniker haben ausschließlich Zugriff auf Fahrzeuglistungen",
      "Verkäufer verwalten Kundenbeziehungen und Verkaufsprozesse",
      "Flexible Neudefinition von Zugriffsrechten jederzeit möglich",
      "Einführung neuer, individueller Rollen nach Bedarf",
      "Granulare Kontrolle über Datenzugriff und Funktionen",
      "Audit-Log für alle Benutzeraktionen",
    ],
  },
  {
    id: "photo-bg",
    title: "Fotos mit 3D Schauraum",
    description: "Professionelle Fahrzeugpräsentation in hochwertigen virtuellen 3D-Ausstellungsräumen.",
    benefits: [
      "Virtuelle 3D-Schauraum-Umgebungen",
      "Professionelle Fahrzeugpräsentation",
      "Automatische Hintergrundentfernung",
      "Verschiedene Schauraum-Designs",
      "Optimierte Bilder für Online-Inserate",
    ],
  },
  {
    id: "auto1-extension",
    title: "Auto1 Browser Erweiterung",
    description:
      "Intelligente Live-Analyse direkt auf AUTO1: Marktpreis, NoVA-Berechnung und Gewinnprognose in Echtzeit während der Auktion.",
    benefits: [
      "KI-gestützte Marktpreisschätzung für jedes Fahrzeug auf AUTO1",
      "Automatischer Vergleich mit ähnlichen Inseraten auf AutoScout24, Willhaben und Mobile.de",
      "Automatische NoVA-Berechnung (Österreich) ohne manuelle Eingabe",
      "Echtzeit-Gewinnschätzung unter Berücksichtigung aller Kosten",
      "Kalkulieren Sie Gewinnmarge bereits vor dem Kauf",
      "Berücksichtigt Einkaufspreis, NoVA, Ausgaben und Marktpreis",
      "Fundierte Kaufentscheidungen direkt im Browser",
      "Installation in Sekunden – sofort einsatzbereit",
    ],
    videoUrl: "https://www.youtube.com/embed/pqm31MFc_j4",
    imageSrc: "/auto1-extension-screenshot.png",
  },
]
