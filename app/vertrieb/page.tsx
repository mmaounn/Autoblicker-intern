"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  BookOpen,
  MessageSquare,
  Mail,
  ClipboardList,
  Calculator,
  ChevronLeft,
  Phone,
  FileText,
  Users,
  Target,
  Zap,
  CheckCircle2,
  ArrowRight,
} from "lucide-react"

const navItems = [
  { id: "faq", label: "FAQ", icon: MessageSquare },
  { id: "playbook", label: "Demo-Playbook", icon: BookOpen },
  { id: "emails", label: "E-Mail Vorlagen", icon: Mail },
  { id: "onboarding", label: "Onboarding", icon: ClipboardList },
  { id: "preise", label: "Preiskalkulator", icon: Calculator },
]

export default function VertriebPage() {
  const [activeSection, setActiveSection] = useState("faq")

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Top Bar */}
      <header className="bg-slate-900 text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm">
              <ChevronLeft className="w-4 h-4" />
              Zur Website
            </Link>
            <div className="h-5 w-px bg-slate-700" />
            <div className="flex items-center gap-2">
              <Image src="/autoblicker-logo.svg" alt="Autoblicker" width={28} height={28} />
              <span className="font-bold text-lg">Vertrieb</span>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <Phone className="w-4 h-4" />
            <span>+43 664 155 4011</span>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto flex">
        {/* Sidebar Navigation */}
        <nav className="w-64 flex-shrink-0 bg-white border-r border-slate-200 min-h-[calc(100vh-52px)] sticky top-[52px] hidden md:block">
          <div className="p-4">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-3">Materialien</p>
            <div className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      activeSection === item.id
                        ? "bg-blue-50 text-blue-700 shadow-sm"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${activeSection === item.id ? "text-blue-600" : "text-slate-400"}`} />
                    {item.label}
                  </button>
                )
              })}
            </div>
          </div>
        </nav>

        {/* Mobile Navigation */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-40">
          <div className="flex justify-around py-2">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`flex flex-col items-center gap-1 px-2 py-1 text-xs ${
                    activeSection === item.id ? "text-blue-600" : "text-slate-500"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label.split("-")[0]}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Main Content */}
        <main className="flex-1 p-6 md:p-10 pb-24 md:pb-10">
          {activeSection === "faq" && <FAQSection />}
          {activeSection === "playbook" && <PlaybookSection />}
          {activeSection === "emails" && <EmailTemplatesSection />}
          {activeSection === "onboarding" && <OnboardingSection />}
          {activeSection === "preise" && <PricingCalculatorSection />}
        </main>
      </div>
    </div>
  )
}

/* ======================== FAQ SECTION ======================== */
function FAQSection() {
  const faqs = [
    {
      q: "Was passiert im Demo-Termin und wie lange dauert er?",
      a: "Im 30-minutigen Demo-Termin zeigen wir Ihnen, wie Autoblicker funktioniert und wie die Plattform Ihre spezifischen Herausforderungen lost.",
    },
    {
      q: "Wie lange dauert die Einrichtung?",
      a: "1-2 Tage. Wir importieren Ihre bestehenden Inserate von AutoScout24, Willhaben und Mobile.de. Ihre Live-Inserate bleiben dabei erhalten. Die genaue Dauer hangt von den Plattformen ab -- AutoScout24 benotigt beispielsweise 2 Tage fur die Datenfreigabe.",
    },
    {
      q: "Muss ich technisch versiert sein?",
      a: "Nein. Die Oberflache ist modern und intuitiv -- vergleichbar mit Web-Apps, die Sie bereits kennen. Der Unterschied: Alle Werkzeuge sind in einer Plattform integriert und arbeiten zusammen.",
    },
    {
      q: "Was kostet Autoblicker?",
      a: "Monatlicher Festpreis abhangig von Ihrer Fahrzeuganzahl -- etwa 3 EUR pro Fahrzeug. 2 EUR pro Eurotax-VIN-Abfrage. Keine Einrichtungsgebuhren.",
    },
    {
      q: "Was unterscheidet Autoblicker von anderer Software?",
      a: "Autoblicker ist ein All-in-One-System, in dem alles miteinander verbunden ist. Die Plattform denkt mit: Sie erledigen Ihre taglichen Aufgaben, Autoblicker automatisiert den Rest. Das spart Zeit und verhindert teure Fehler.",
    },
    {
      q: "Gibt es eine Vertragsbindung?",
      a: "Monatlich kundbar. Keine Mindestlaufzeit, keine Kundigungsfristen.",
    },
    {
      q: "Was passiert mit meinen bestehenden Kundendaten?",
      a: "Ihre Kundendaten und Fahrzeughistorie konnen wir ubernehmen. Im Demo-Termin besprechen wir, welche Daten Sie haben und wie wir sie importieren.",
    },
    {
      q: "Konnen mehrere Mitarbeiter gleichzeitig arbeiten?",
      a: "Ja. Jeder Mitarbeiter bekommt einen eigenen Zugang. Sie bestimmen, wer was sehen und bearbeiten darf.",
    },
    {
      q: "Wie sicher sind meine Daten?",
      a: "Ihre Daten liegen verschlusselt auf EU-Servern in Osterreich und Deutschland und erfullen alle EU-Datenschutzanforderungen. Zugangsdaten zu Drittplattformen wie AUTO1 sind zusatzlich verschlusselt.",
    },
  ]

  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Haufig gestellte Fragen</h1>
        <p className="text-slate-600">Antworten auf die wichtigsten Kundenfragen fur Demos und Gesprache.</p>
      </div>
      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <div key={i} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors"
            >
              <span className="font-semibold text-slate-900 pr-4">{faq.q}</span>
              <ChevronLeft className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform ${openIndex === i ? "-rotate-90" : ""}`} />
            </button>
            {openIndex === i && (
              <div className="px-5 pb-5 text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ======================== PLAYBOOK SECTION ======================== */
function PlaybookSection() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Demo-Playbook</h1>
        <p className="text-slate-600">Standardisierter Ablauf fur alle Handler-Demos.</p>
      </div>

      {/* Core Features */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-blue-600" />
          Kernfunktionen (Demo-relevant)
        </h2>
        <div className="grid md:grid-cols-2 gap-3">
          {[
            { title: "Bestandsverwaltung", desc: "Zentrale Fahrzeugdatenbank mit allen Infos" },
            { title: "Synchronisierte Inserate", desc: "Ein Klick -> willhaben, AutoScout24, mobile.de" },
            { title: "NoVA-Berechnung", desc: "Automatische Berechnung und Finanzsperre Beobachtung" },
            { title: "AUTO1-Import", desc: "Daten & Rechnungen automatisch importieren" },
            { title: "Ausgaben/Beleg-Scan", desc: "Fotos von Belegen -> automatische Erfassung" },
            { title: "Margenberechnung", desc: "Echtzeit-Gewinn pro Fahrzeug inkl. aller Kosten" },
            { title: "Mobile App", desc: "Fotos direkt hochladen, von uberall arbeiten" },
            { title: "Virtueller Showroom", desc: "Professionelle Online-Prasentation" },
          ].map((f, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
              <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-slate-900 text-sm">{f.title}</p>
                <p className="text-slate-600 text-sm">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Demo Structure */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-blue-600" />
          Demo-Struktur (45-60 Minuten)
        </h2>
        <div className="space-y-2">
          {[
            { phase: "1", duration: "2-3 Min", content: "Begrussung & Vorstellung Autoblicker" },
            { phase: "2", duration: "5 Min", content: "Bedarfsanalyse: Fragen zum aktuellen Workflow" },
            { phase: "3", duration: "15 Min", content: "Live-Demo der relevanten Funktionen" },
            { phase: "4", duration: "5 Min", content: "Fragen beantworten" },
            { phase: "5", duration: "3 Min", content: "Testphase-Angebot: 3 Monate kostenlos gegen Feedback" },
            { phase: "6", duration: "10-15 Min", content: "Sofortige Registrierung (wenn Interesse)" },
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors">
              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm flex-shrink-0">
                {step.phase}
              </div>
              <div className="flex-1">
                <p className="text-slate-900 text-sm font-medium">{step.content}</p>
              </div>
              <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-full whitespace-nowrap">
                {step.duration}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Needs Analysis Questions */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-blue-600" />
          Bedarfsanalyse-Fragebogen (MUSS gestellt werden)
        </h2>
        {[
          {
            title: "A) Fahrzeug-Einkauf",
            questions: [
              "Woher beziehen Sie Ihre Fahrzeuge hauptsachlich? (AUTO1.com? Andere Plattformen? Privatankauf?)",
              "Wie viele Fahrzeuge kaufen Sie monatlich ein?",
              "Importieren Sie Fahrzeuge aus dem Ausland? (NoVA relevant!)",
              "Exportieren Sie Fahrzeuge ins Ausland? (NoVA relevant!)",
            ],
          },
          {
            title: "B) Aktuelle Software",
            questions: [
              "Welche Software/Tools verwenden Sie aktuell? (Excel? DMS? Buchhaltungssoftware?)",
              "Was gefallt Ihnen nicht an Ihrer aktuellen Losung?",
              "Wie viel Zeit verbringen Sie taglich mit Verwaltung?",
            ],
          },
          {
            title: "C) Inserate & Verkauf",
            questions: [
              "Auf welchen Plattformen inserieren Sie? (Willhaben, AutoScout24, mobile.de, Eigene Website?)",
              "Wie pflegen Sie aktuell die Inserate? (Manuell auf jeder Plattform?)",
              "Wie viele Fahrzeuge haben Sie durchschnittlich auf Lager?",
            ],
          },
          {
            title: "D) Nummerierung & Buchhaltung",
            questions: [
              "Wie nummerieren Sie aktuell Ihre Rechnungen? (Fortlaufend oder jahrlich?)",
              "Was ist die letzte verwendete Rechnungsnummer?",
              "Haben Sie bestimmte Vorgaben vom Steuerberater?",
            ],
          },
        ].map((section, i) => (
          <div key={i} className="mb-5 last:mb-0">
            <h3 className="font-semibold text-slate-800 mb-2 text-sm">{section.title}</h3>
            <ul className="space-y-1.5">
              {section.questions.map((q, j) => (
                <li key={j} className="flex items-start gap-2 text-sm text-slate-600">
                  <ArrowRight className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                  {q}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Demo Flow */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4">Demo-Flow: Was zeigen und wann</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-2 pr-4 font-semibold text-slate-700">Wenn der Handler...</th>
                <th className="text-left py-2 pr-4 font-semibold text-slate-700">Dann zeige...</th>
                <th className="text-left py-2 font-semibold text-slate-700">Zeit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                ["AUTO1 nutzt", "AUTO1-Import", "3-4 Min"],
                ["Ausland importiert", "NoVA-Berechnung", "3-4 Min"],
                ["Mehrere Plattformen", "Synchronisierte Inserierung", "4-5 Min"],
                ["Excel/manuell arbeitet", "Bestandsverwaltung + Dashboard", "4-5 Min"],
                ["Viele Ausgaben hat", "Beleg-Scan + Ausgabenverfolgung", "3 Min"],
                ["Gewinn nicht kennt", "Margenberechnung", "2-3 Min"],
                ["Mobile arbeiten will", "Mobile App Demo", "2 Min"],
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50">
                  <td className="py-2.5 pr-4 text-slate-600">{row[0]}</td>
                  <td className="py-2.5 pr-4 font-medium text-blue-700">{row[1]}</td>
                  <td className="py-2.5 text-slate-500">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Killer Arguments */}
      <div className="bg-blue-600 rounded-xl p-6 text-white mb-6">
        <h2 className="text-lg font-bold mb-1">DAS Kernargument</h2>
        <p className="text-blue-100 text-sm mb-4">Bei jeder Demo als erstes betonen!</p>
        <blockquote className="bg-blue-700/50 rounded-lg p-4 text-sm leading-relaxed italic border-l-4 border-blue-300">
          {'"Was Autoblicker von anderen Systemen unterscheidet: Die meisten DMS-Losungen sind eine Sammlung von verschiedenen Tools, die nicht miteinander sprechen. Autoblicker ist eine durchgangig vernetzte Plattform -- Sie geben Daten einmal ein, und alles aktualisiert sich automatisch. Das spart Zeit und verhindert Fehler."'}
        </blockquote>
      </div>

      {/* Comparison Table */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4">Typische DMS vs. Autoblicker</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-2 pr-4 font-semibold text-slate-700">Aspekt</th>
                <th className="text-left py-2 pr-4 font-semibold text-red-600">Typische DMS</th>
                <th className="text-left py-2 font-semibold text-blue-600">Autoblicker</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                ["Architektur", "Separate Tools zusammengestuckelt", "Ein durchgangiges System"],
                ["Daten eingeben", "Mehrfach auf verschiedenen Plattformen", "Einmal eingeben -> uberall verfugbar"],
                ["Marge berechnen", "Manuell aus verschiedenen Quellen", "Automatisch in Echtzeit"],
                ["Fehlerpravention", "Keine - Fehler fallen erst spat auf", "Regelbasiert, systemweit"],
                ["Updates", "Jedes Tool separat updaten", "Ein System, immer aktuell"],
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50">
                  <td className="py-2.5 pr-4 font-medium text-slate-900">{row[0]}</td>
                  <td className="py-2.5 pr-4 text-slate-500">{row[1]}</td>
                  <td className="py-2.5 text-blue-700 font-medium">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Killer Arguments List */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4">Killer-Argumente</h2>
        <div className="space-y-3">
          {[
            { problem: "Viele verschiedene Tools", solution: "EINE Plattform - alles vernetzt, alles kommuniziert" },
            { problem: "NoVA-Berechnung ist komplex", solution: "Automatisch berechnet" },
            { problem: "Inserate manuell pflegen", solution: "Einmal eingeben -> automatisch auf allen Plattformen" },
            { problem: "Keine Ubersicht uber Gewinn", solution: "Echtzeit-Margenberechnung inkl. aller Kosten" },
            { problem: "Daten uberall verstreut", solution: "Alles in einem System, vom Ankauf bis Verkauf" },
            { problem: "AUTO1 Daten manuell eingeben", solution: "Automatischer Import aller Daten und Rechnungen" },
            { problem: "Belege gehen verloren", solution: "Foto machen -> automatisch erfasst" },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
              <div className="w-1 h-full min-h-[40px] bg-blue-600 rounded-full flex-shrink-0" />
              <div>
                <p className="text-sm text-slate-500 line-through">{item.problem}</p>
                <p className="text-sm font-semibold text-slate-900">{item.solution}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ======================== EMAIL TEMPLATES SECTION ======================== */
function EmailTemplatesSection() {
  const [activeTemplate, setActiveTemplate] = useState<"detailed" | "short">("detailed")

  const detailedEmail = `Betreff: Autoblicker: Weniger Aufwand, mehr Uberblick

Guten Tag,

kurz und knapp: Autoblicker nimmt Ihnen die nervige Verwaltungsarbeit ab, damit Sie sich aufs Verkaufen konzentrieren konnen. Ein System, das mitdenkt.

Ein paar Highlights:

- Einmal eingeben, uberall synchron: Fahrzeugdaten fliessen automatisch zu Willhaben, AutoScout24 und Mobile.de. Preis andern? Passiert uberall gleichzeitig. Fahrzeug reserviert? Inserate verschwinden von selbst.

- Marktpreis immer im Blick: Bevor Sie einen Verkaufspreis festlegen, zeigt Autoblicker Ihnen den aktuellen Marktpreis vergleichbarer Fahrzeuge. So wissen Sie genau, wo Sie stehen.

- Intelligente Rechnungsstellung: Ob Fahrzeugverkauf oder Dienstleistung, das System erkennt automatisch, wann NoVA oder MwSt. berechnet werden muss und wann nicht. Es pruft den Kundentyp, das Zulassungsland des Fahrzeugs und den Finanzsperrestatus.

- Fotos direkt vom Handy auf die Plattformen: Kein lastiges Ubertragen mehr auf den PC. Mit unserer Mobile App wahlen Sie das Fahrzeug aus, fotografieren es, und die Bilder sind sofort auf allen Plattformen online.

- NoVA4 in Sekunden fertig: Das komplette Paket furs Finanzamt wird automatisch generiert: ausgefulltes NoVA4-Formular, Ihre Verkaufsrechnung, Einkaufsrechnung, Datenauszug und die genaue NoVA-Berechnung.

- Intelligente Dokumentenerkennung: Beleg fotografieren oder hochladen, unsere KI erkennt automatisch, was es ist, und ordnet es dem richtigen Fahrzeug zu.

- Buchhaltungsberichte auf Knopfdruck: Alle Ausgaben, Verkaufsrechnungen, NoVA- und MwSt.-Betrage sofort als Paket fur den Steuerberater.

- AUTO1-Import automatisch: Wenn Sie Fahrzeuge uber Auto1.com kaufen, werden alle Daten und Einkaufsrechnungen automatisch importiert.

- Virtual Showroom inklusive: Parkplatzfoto rein, Studiofoto raus. Professionelle Bilder ohne Extrakosten.

- Teamverwaltung: Rollen und Zugriffsrechte fur Mitarbeiter definieren, Aufgaben zuweisen und verfolgen.

- RKSV-Registrierkasse integriert: Gesetzeskonforme Kassabelege direkt aus dem System, kein separates Gerat notig.

Bei Fragen einfach melden! Mehr Infos: autoblicker.com

Mit freundlichen Grussen,
Amir Klein
Vertrieb
(+43) 664 155 4011
a.klein@autoblicker.com
www.autoblicker.com`

  const shortEmail = `Betreff: Autoblicker: Weniger Aufwand, mehr Uberblick

Guten Tag,

Autoblicker ist eine komplette Handlerverwaltung in einem Dashboard. Alles integriert, keine getrennten Tools mehr. Ein System, das mitdenkt. Hier die wichtigsten Vorteile:

- Einmal eingeben, uberall online: Fahrzeugdaten synchronisieren automatisch zu Willhaben, AutoScout24 und Mobile.de.
- Marktpreis immer im Blick: Sehen Sie sofort, was vergleichbare Fahrzeuge kosten.
- Intelligente Rechnungen: NoVA und MwSt. werden automatisch richtig berechnet.
- Intelligente Dokumentenerkennung: Belege hochladen oder fotografieren, unsere KI erkennt den Dokumenttyp.
- NoVA1 & NoVA4 in Sekunden: Formulare fur FinanzOnline werden automatisch erstellt.
- RKSV-Registrierkasse integriert: Gesetzeskonforme Kassabelege direkt aus dem System.
- Mobile App: Fotos machen und Belege scannen direkt vom Handy.
- AUTO1-Import: Fahrzeuge und Rechnungen werden automatisch importiert.
- Virtual Showroom: Professionelle Fahrzeugbilder ohne Extrakosten.
- Buchhaltungsberichte: Alles fertig fur den Steuerberater auf Knopfdruck.
- Teamarbeit: Rollen und Zugriffsrechte definieren, Aufgaben zuweisen und verfolgen.

Keine Sorgen beim Umstieg: Wir unterstutzen Sie 100% bei der Migration und Einrichtung.

Fragen? Einfach melden! Mehr Infos: autoblicker.com

Mit freundlichen Grussen,
Amir Klein
Vertrieb
(+43) 664 155 4011
a.klein@autoblicker.com
www.autoblicker.com`

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">E-Mail Vorlagen</h1>
        <p className="text-slate-600">Fertige E-Mail-Texte zum Kopieren und Versenden.</p>
      </div>

      {/* Template Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTemplate("detailed")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTemplate === "detailed" ? "bg-blue-600 text-white" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
          }`}
        >
          Ausfuhrliche Version
        </button>
        <button
          onClick={() => setActiveTemplate("short")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeTemplate === "short" ? "bg-blue-600 text-white" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
          }`}
        >
          Kurze Version
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-900">
            {activeTemplate === "detailed" ? "Ausfuhrliche E-Mail" : "Kurze E-Mail"}
          </h3>
          <button
            onClick={() => copyToClipboard(activeTemplate === "detailed" ? detailedEmail : shortEmail)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Text kopieren
          </button>
        </div>
        <pre className="whitespace-pre-wrap text-sm text-slate-700 leading-relaxed font-sans bg-slate-50 rounded-lg p-4 max-h-[600px] overflow-y-auto">
          {activeTemplate === "detailed" ? detailedEmail : shortEmail}
        </pre>
      </div>
    </div>
  )
}

/* ======================== ONBOARDING SECTION ======================== */
function OnboardingSection() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Onboarding-Prozess</h1>
        <p className="text-slate-600">Standardisierter Ablauf fur jeden neuen Kunden.</p>
      </div>

      {/* Process Overview */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-blue-600" />
          Prozess-Ubersicht
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { phase: "1", title: "Demo & Signup", who: "Amir", what: "Demo durchfuhren, bei Interesse sofort registrieren", duration: "45-60 Min" },
            { phase: "2", title: "Technisches Onboarding", who: "Programmierer", what: "AUTO1 importieren, Plattformen verknupfen, testen", duration: "3-5 Tage" },
            { phase: "3", title: "Go-Live Call", who: "Amir", what: "Alles funktioniert? Fragen beantworten", duration: "15-20 Min" },
          ].map((p, i) => (
            <div key={i} className="bg-slate-50 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">{p.phase}</div>
                <h3 className="font-bold text-slate-900">{p.title}</h3>
              </div>
              <p className="text-sm text-slate-500 mb-1">Wer: {p.who}</p>
              <p className="text-sm text-slate-700">{p.what}</p>
              <p className="text-xs text-blue-600 font-semibold mt-2">{p.duration}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scripts */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            Wenn der Handler JA sagt
          </h3>
          <blockquote className="bg-green-50 border-l-4 border-green-500 p-4 text-sm text-slate-700 italic leading-relaxed rounded-r-lg">
            {'"Perfekt! Lassen Sie uns gleich Ihr Konto einrichten - dauert nur 10 Minuten. In 3-5 Tagen ist dann alles verknupft und ich melde mich fur einen kurzen Go-Live Check."'}
          </blockquote>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-amber-600" />
            {'"Ich muss nachdenken"'}
          </h3>
          <blockquote className="bg-amber-50 border-l-4 border-amber-500 p-4 text-sm text-slate-700 italic leading-relaxed rounded-r-lg">
            {'"Kein Problem! Ich melde mich in einer Woche bei Ihnen. Falls Sie vorher Fragen haben oder loslegen mochten, einfach anrufen oder E-Mail schreiben."'}
          </blockquote>
          <p className="text-xs text-slate-500 mt-3">Follow-up in 5-7 Tagen.</p>
        </div>
      </div>

      {/* Onboarding Checklist */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <ClipboardList className="w-5 h-5 text-blue-600" />
          Onboarding-Checkliste
        </h2>
        <p className="text-sm text-slate-500 mb-4">Diese Checkliste bei JEDEM Signup ausfullen und an Programmierer weiterleiten.</p>

        {/* Basis-Informationen */}
        <div className="mb-6">
          <h3 className="font-semibold text-slate-800 mb-3 text-sm">4.1 Basis-Informationen</h3>
          <div className="grid md:grid-cols-2 gap-3">
            {["Datum des Signups", "Firmenname", "Ansprechpartner", "E-Mail", "Telefon", "Adresse", "UID-Nummer"].map((field, i) => (
              <div key={i} className="flex items-center gap-2 p-2 bg-slate-50 rounded-lg">
                <FileText className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <span className="text-sm text-slate-700">{field}</span>
              </div>
            ))}
          </div>
        </div>

        {/* AUTO1 Integration */}
        <div className="mb-6">
          <h3 className="font-semibold text-slate-800 mb-3 text-sm">4.2 AUTO1 Integration</h3>
          <div className="space-y-2">
            {["Nutzt AUTO1.com? (Ja/Nein)", "AUTO1 E-Mail/Benutzername", "Import ab Wann (Datum)", "AUTO1 Passwort", "Ca. Fahrzeuge uber AUTO1/Monat"].map((q, i) => (
              <div key={i} className="flex items-center gap-2 p-2 bg-slate-50 rounded-lg">
                <ArrowRight className="w-4 h-4 text-blue-500 flex-shrink-0" />
                <span className="text-sm text-slate-700">{q}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Plattform-Verknupfungen */}
        <div className="mb-6">
          <h3 className="font-semibold text-slate-800 mb-3 text-sm">4.3 Plattform-Verknupfungen</h3>
          <div className="space-y-2">
            {["willhaben.at", "AutoScout24.at", "mobile.de", "Andere"].map((platform, i) => (
              <div key={i} className="flex items-center gap-2 p-2 bg-slate-50 rounded-lg">
                <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" readOnly />
                <span className="text-sm text-slate-700">{platform}</span>
              </div>
            ))}
            <p className="text-xs text-amber-600 font-medium mt-2">Hinweis: AutoScout24 benotigt 48 Stunden zur Verknupfung!</p>
          </div>
        </div>

        {/* Handoff */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold text-blue-800 mb-2 text-sm">4.7 Handoff an Programmierer</h3>
          <div className="space-y-2">
            {["Checkliste vollstandig ausgefullt", "Checkliste an Programmierer gesendet", "Go-Live Call Termin vereinbart (in ca. 5 Tagen)"].map((item, i) => (
              <label key={i} className="flex items-center gap-2 text-sm text-blue-800 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" />
                {item}
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Go-Live Call Script */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Phone className="w-5 h-5 text-blue-600" />
          Go-Live Call Script (15-20 Minuten)
        </h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-slate-800 mb-2 text-sm">Verifizierung (5-7 Min)</h3>
            <ul className="space-y-1.5">
              {[
                '"Konnen Sie sich bitte in Autoblicker einloggen?"',
                '"Sehen Sie Ihre Fahrzeuge im Bestand? Stimmt die Anzahl ungefahr?"',
                '"Sind Ihre Inserate von [willhaben/AutoScout24/etc.] verknupft?"',
                '"Gibt es etwas, das nicht richtig aussieht?"',
              ].map((q, i) => (
                <li key={i} className="text-sm text-slate-600 italic pl-4 border-l-2 border-blue-200">{q}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 mb-2 text-sm">Feature-Erinnerung (5 Min)</h3>
            <ul className="space-y-1.5">
              {[
                "Dashboard: Statistiken auf einen Blick",
                "Bestand: Alle Fahrzeuge verwalten",
                "Mobile App: Fotos direkt hochladen",
                "Hilfe: Hilfezentrum unter help.autoblicker.com",
              ].map((q, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-blue-500 flex-shrink-0" />
                  {q}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-slate-50 rounded-lg p-4">
            <h3 className="font-semibold text-slate-800 mb-2 text-sm">Nach dem Call</h3>
            <div className="space-y-1.5">
              {[
                "Notizen uber Probleme/Fragen dokumentieren",
                "Falls Probleme: An Programmierer weiterleiten",
                "2-Wochen Check-in im Kalender eintragen",
                "Kunde als \"Go-Live abgeschlossen\" markieren",
              ].map((item, i) => (
                <label key={i} className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" />
                  {item}
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Team Roles */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4">Rollenverteilung</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-2 pr-4 font-semibold text-slate-700">Aufgabe</th>
                <th className="text-center py-2 pr-4 font-semibold text-slate-700">Amir</th>
                <th className="text-center py-2 pr-4 font-semibold text-slate-700">Programmierer</th>
                <th className="text-center py-2 font-semibold text-slate-700">Mohammad</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                ["Demo durchfuhren", true, false, "Backup"],
                ["Signup unterstutzen", true, false, false],
                ["Checkliste ausfullen", true, false, false],
                ["Handoff an Programmierer", true, false, false],
                ["AUTO1 Import", false, true, false],
                ["Plattform-Verknupfung", false, true, false],
                ["Troubleshooting", false, true, "Eskalation"],
                ["Go-Live Call", true, false, false],
                ["2-Wochen Check-in", true, false, false],
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50">
                  <td className="py-2.5 pr-4 font-medium text-slate-900">{row[0] as string}</td>
                  <td className="py-2.5 pr-4 text-center">{row[1] === true ? <CheckCircle2 className="w-4 h-4 text-blue-600 inline" /> : typeof row[1] === "string" ? <span className="text-xs text-slate-500">{row[1]}</span> : ""}</td>
                  <td className="py-2.5 pr-4 text-center">{row[2] === true ? <CheckCircle2 className="w-4 h-4 text-blue-600 inline" /> : typeof row[2] === "string" ? <span className="text-xs text-slate-500">{row[2]}</span> : ""}</td>
                  <td className="py-2.5 text-center">{row[3] === true ? <CheckCircle2 className="w-4 h-4 text-blue-600 inline" /> : typeof row[3] === "string" ? <span className="text-xs text-slate-500">{row[3]}</span> : ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

/* ======================== PRICING CALCULATOR SECTION ======================== */
function PricingCalculatorSection() {
  const [vehicles, setVehicles] = useState(30)
  const [users, setUsers] = useState(1)
  const [finQueries, setFinQueries] = useState(10)
  const [selectedAddons, setSelectedAddons] = useState<Set<string>>(new Set())
  const [customerName, setCustomerName] = useState("")
  const [customerCompany, setCustomerCompany] = useState("")

  const addonFeatures = [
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

  const basePrice = 99
  const extraVehiclePrice = Math.max(0, vehicles - 30) * 2
  const extraUserPrice = Math.max(0, users - 1) * 9
  const extraFinPrice = Math.max(0, finQueries - 10) * 2

  let addonsTotal = 0
  for (const addon of addonFeatures) {
    if (selectedAddons.has(addon.id)) {
      addonsTotal += addon.price
    }
  }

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

  const generateOfferText = () => {
    const date = new Date().toLocaleDateString("de-AT")
    let text = `ANGEBOT - Autoblicker\n`
    text += `Datum: ${date}\n`
    if (customerCompany) text += `Firma: ${customerCompany}\n`
    if (customerName) text += `Ansprechpartner: ${customerName}\n`
    text += `\n--- Preiskalkulation ---\n\n`
    text += `Basisplan (30 Fahrzeuge, 1 Benutzer, 10 FIN-Abfragen): EUR ${basePrice}/Monat\n`
    if (extraVehiclePrice > 0) text += `+ ${vehicles - 30} zusatzliche Fahrzeuge: EUR ${extraVehiclePrice}/Monat\n`
    if (extraUserPrice > 0) text += `+ ${users - 1} zusatzliche Benutzer: EUR ${extraUserPrice}/Monat\n`
    if (extraFinPrice > 0) text += `+ ${finQueries - 10} zusatzliche FIN-Abfragen: EUR ${extraFinPrice}/Monat\n`
    if (selectedAddons.size > 0) {
      text += `\nZusatzfunktionen:\n`
      for (const addon of addonFeatures) {
        if (selectedAddons.has(addon.id)) {
          text += `  - ${addon.name}: EUR ${addon.price}/Monat${addon.unit ? ` (${addon.unit})` : ""}\n`
        }
      }
    }
    text += `\n---------------------------------\n`
    text += `GESAMT: EUR ${totalPrice}/Monat (zzgl. MwSt.)\n`
    text += `\n30 Tage gratis testen. Monatlich kundbar.\n`
    text += `\nAutoblicker GmbH\nBiberhaufenweg 19A\n1220 Wien, Osterreich\n+43 664 155 4011\ninfo@autoblicker.com`
    return text
  }

  const [showOfferPreview, setShowOfferPreview] = useState(false)
  const [copied, setCopied] = useState(false)

  const copyOfferHTML = () => {
    const el = document.getElementById("offer-preview-content")
    if (!el) return
    const range = document.createRange()
    range.selectNodeContents(el)
    const selection = window.getSelection()
    selection?.removeAllRanges()
    selection?.addRange(range)
    document.execCommand("copy")
    selection?.removeAllRanges()
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Preiskalkulator</h1>
        <p className="text-slate-600">Berechnen Sie den Preis fur den Kunden und generieren Sie ein Angebot.</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Calculator */}
        <div className="lg:col-span-3 space-y-6">
          {/* Customer Info */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="font-bold text-slate-900 mb-4">Kundendaten</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Firmenname</label>
                <input
                  type="text"
                  value={customerCompany}
                  onChange={(e) => setCustomerCompany(e.target.value)}
                  placeholder="z.B. ST Automobile GmbH"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Ansprechpartner</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="z.B. Selcuk Tepecik"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Sliders */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
            <h3 className="font-bold text-slate-900">Konfiguration</h3>

            {/* Vehicles */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">Fahrzeuge</span>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={vehicles}
                    onChange={(e) => setVehicles(Math.max(1, Math.min(500, Number(e.target.value))))}
                    className="w-16 px-2 py-1 border border-slate-300 rounded text-sm text-center font-bold text-blue-600"
                  />
                  {extraVehiclePrice > 0 && <span className="text-xs text-slate-500">(+EUR {extraVehiclePrice})</span>}
                </div>
              </div>
              <input
                type="range"
                min="1"
                max="500"
                value={vehicles}
                onChange={(e) => setVehicles(Number(e.target.value))}
                className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <p className="text-xs text-slate-500 mt-1">30 inklusive. Jedes weitere: EUR 2/Monat</p>
            </div>

            {/* Users */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">Benutzer</span>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={users}
                    onChange={(e) => setUsers(Math.max(1, Math.min(50, Number(e.target.value))))}
                    className="w-16 px-2 py-1 border border-slate-300 rounded text-sm text-center font-bold text-blue-600"
                  />
                  {extraUserPrice > 0 && <span className="text-xs text-slate-500">(+EUR {extraUserPrice})</span>}
                </div>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                value={users}
                onChange={(e) => setUsers(Number(e.target.value))}
                className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <p className="text-xs text-slate-500 mt-1">1 inklusive. Jeder weitere: EUR 9/Monat</p>
            </div>

            {/* FIN Queries */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">FIN-Abfragen</span>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={finQueries}
                    onChange={(e) => setFinQueries(Math.max(0, Math.min(200, Number(e.target.value))))}
                    className="w-16 px-2 py-1 border border-slate-300 rounded text-sm text-center font-bold text-blue-600"
                  />
                  {extraFinPrice > 0 && <span className="text-xs text-slate-500">(+EUR {extraFinPrice})</span>}
                </div>
              </div>
              <input
                type="range"
                min="0"
                max="200"
                value={finQueries}
                onChange={(e) => setFinQueries(Number(e.target.value))}
                className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <p className="text-xs text-slate-500 mt-1">10 inklusive. Jede weitere: EUR 2/Abfrage</p>
            </div>
          </div>

          {/* Addons */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="font-bold text-slate-900 mb-4">Zusatzfunktionen</h3>
            <div className="space-y-2">
              {addonFeatures.map((addon) => (
                <label
                  key={addon.id}
                  className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors border ${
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
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <span className="text-sm text-slate-700">{addon.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-slate-900 whitespace-nowrap">
                    EUR {addon.price}/Mo
                    {addon.unit && <span className="text-xs text-slate-500 font-normal ml-1">({addon.unit})</span>}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Offer Summary (Sticky) */}
        <div className="lg:col-span-2 lg:sticky lg:top-[68px] space-y-4 self-start">
          <div className="bg-slate-900 text-white rounded-xl p-6">
            <h3 className="font-bold text-lg mb-4">Angebotsubersicht</h3>
            {(customerCompany || customerName) && (
              <div className="mb-4 pb-4 border-b border-slate-700">
                {customerCompany && <p className="font-semibold">{customerCompany}</p>}
                {customerName && <p className="text-slate-400 text-sm">{customerName}</p>}
              </div>
            )}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Basisplan</span>
                <span>EUR {basePrice}</span>
              </div>
              {extraVehiclePrice > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-400">+ {vehicles - 30} Fahrzeuge</span>
                  <span>EUR {extraVehiclePrice}</span>
                </div>
              )}
              {extraUserPrice > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-400">+ {users - 1} Benutzer</span>
                  <span>EUR {extraUserPrice}</span>
                </div>
              )}
              {extraFinPrice > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-400">+ {finQueries - 10} FIN-Abfragen</span>
                  <span>EUR {extraFinPrice}</span>
                </div>
              )}
              {selectedAddons.size > 0 && (
                <>
                  <div className="pt-2 mt-2 border-t border-slate-700">
                    <span className="text-xs uppercase tracking-wider text-slate-500">Zusatzfunktionen</span>
                  </div>
                  {addonFeatures
                    .filter((addon) => selectedAddons.has(addon.id))
                    .map((addon) => (
                      <div key={addon.id} className="flex justify-between">
                        <span className="text-slate-400">{addon.name}</span>
                        <span>EUR {addon.price}/Mo</span>
                      </div>
                    ))}
                </>
              )}
              <div className="flex justify-between text-xl font-bold pt-3 mt-3 border-t border-slate-700">
                <span>Gesamt</span>
                <span>EUR {totalPrice}/Mo</span>
              </div>
              <p className="text-xs text-slate-500">zzgl. MwSt.</p>
            </div>
          </div>

          <button
            onClick={() => setShowOfferPreview(true)}
            className="w-full px-4 py-3 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors"
          >
            Angebot Vorschau
          </button>

          {/* Quick Reference */}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h4 className="font-semibold text-slate-900 text-sm mb-3">Schnellreferenz</h4>
            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Basis (30 FZG, 1 User, 10 FIN)</span>
                <span className="font-semibold text-slate-900">EUR 99</span>
              </div>
              <div className="flex justify-between">
                <span>Je zusatzliches Fahrzeug</span>
                <span className="font-semibold text-slate-900">EUR 2</span>
              </div>
              <div className="flex justify-between">
                <span>Je zusatzlicher Benutzer</span>
                <span className="font-semibold text-slate-900">EUR 9</span>
              </div>
              <div className="flex justify-between">
                <span>Je zusatzliche FIN-Abfrage</span>
                <span className="font-semibold text-slate-900">EUR 2</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Offer Preview Modal */}
      {showOfferPreview && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowOfferPreview(false)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-[720px] w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            {/* Modal Header Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 sticky top-0 bg-white/95 backdrop-blur-sm rounded-t-2xl z-10">
              <h3 className="font-bold text-slate-900">Angebotsvorschau</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={copyOfferHTML}
                  className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {copied ? "Kopiert!" : "In Zwischenablage kopieren"}
                </button>
                <button onClick={() => setShowOfferPreview(false)} className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            </div>

            {/* Offer Content */}
            <div id="offer-preview-content" style={{ padding: "48px 48px 40px", fontFamily: "'Segoe UI', Arial, Helvetica, sans-serif", fontSize: "14px", color: "#1e293b", lineHeight: "1.7", background: "#ffffff" }}>

              {/* ── Logo + Offer Meta ── */}
              <table style={{ width: "100%", marginBottom: "40px" }}>
                <tbody>
                  <tr>
                    <td style={{ verticalAlign: "top" }}>
                      <div style={{ fontSize: "28px", fontWeight: "800", color: "#2563eb", letterSpacing: "-0.5px" }}>autoblicker</div>
                      <div style={{ fontSize: "12px", color: "#94a3b8", marginTop: "6px", letterSpacing: "0.02em" }}>All-in-one Software fur den Autohandel</div>
                    </td>
                    <td style={{ verticalAlign: "top", textAlign: "right" }}>
                      <div style={{ fontSize: "20px", fontWeight: "700", color: "#1e293b", letterSpacing: "0.08em", marginBottom: "8px" }}>ANGEBOT</div>
                      <div style={{ fontSize: "13px", color: "#64748b", lineHeight: "1.8" }}>
                        <div>Datum: {new Date().toLocaleDateString("de-AT", { day: "2-digit", month: "long", year: "numeric" })}</div>
                        <div>Nr.: AB-{new Date().getFullYear()}-{String(Math.floor(Math.random() * 9000) + 1000)}</div>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* ── Blue accent line ── */}
              <div style={{ height: "3px", background: "linear-gradient(to right, #2563eb, #93c5fd, transparent)", marginBottom: "40px", borderRadius: "2px" }} />

              {/* ── Customer block ── */}
              {(customerCompany || customerName) && (
                <div style={{ marginBottom: "40px", paddingLeft: "16px", borderLeft: "3px solid #2563eb" }}>
                  <div style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.1em", color: "#94a3b8", marginBottom: "8px", fontWeight: "600" }}>Angebot an</div>
                  {customerCompany && <div style={{ fontWeight: "700", fontSize: "18px", color: "#0f172a", marginBottom: "2px" }}>{customerCompany}</div>}
                  {customerName && <div style={{ fontSize: "14px", color: "#64748b" }}>z. Hd. {customerName}</div>}
                </div>
              )}

              {/* ── Greeting ── */}
              <p style={{ marginBottom: "36px", color: "#475569", fontSize: "14px" }}>
                {customerName ? `Sehr geehrte(r) ${customerName},` : "Sehr geehrte Damen und Herren,"}
              </p>
              <p style={{ marginBottom: "40px", color: "#475569", fontSize: "14px" }}>
                vielen Dank fur Ihr Interesse an Autoblicker. Gerne unterbreiten wir Ihnen folgendes individuelles Angebot:
              </p>

              {/* ── Pricing Table ── */}
              <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "16px" }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: "left", padding: "14px 12px", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#ffffff", fontWeight: "600", background: "#1e293b", borderRadius: "0" }}>Position</th>
                    <th style={{ textAlign: "left", padding: "14px 12px", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#ffffff", fontWeight: "600", background: "#1e293b" }}>Details</th>
                    <th style={{ textAlign: "right", padding: "14px 12px", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#ffffff", fontWeight: "600", background: "#1e293b" }}>EUR / Monat</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ background: "#f8fafc" }}>
                    <td style={{ padding: "16px 12px", fontWeight: "600", fontSize: "14px", borderBottom: "1px solid #e2e8f0" }}>Basisplan</td>
                    <td style={{ padding: "16px 12px", color: "#64748b", fontSize: "13px", borderBottom: "1px solid #e2e8f0" }}>30 Fahrzeuge, 1 Benutzer, 10 FIN-Abfragen</td>
                    <td style={{ padding: "16px 12px", textAlign: "right", fontWeight: "700", fontSize: "14px", borderBottom: "1px solid #e2e8f0" }}>{basePrice},00</td>
                  </tr>
                  {extraVehiclePrice > 0 && (
                    <tr>
                      <td style={{ padding: "14px 12px", fontSize: "14px", borderBottom: "1px solid #f1f5f9" }}>Zusatzliche Fahrzeuge</td>
                      <td style={{ padding: "14px 12px", color: "#64748b", fontSize: "13px", borderBottom: "1px solid #f1f5f9" }}>+{vehicles - 30} Fahrzeuge x EUR 2,00</td>
                      <td style={{ padding: "14px 12px", textAlign: "right", fontSize: "14px", borderBottom: "1px solid #f1f5f9" }}>{extraVehiclePrice},00</td>
                    </tr>
                  )}
                  {extraUserPrice > 0 && (
                    <tr style={{ background: extraVehiclePrice > 0 ? "#f8fafc" : undefined }}>
                      <td style={{ padding: "14px 12px", fontSize: "14px", borderBottom: "1px solid #f1f5f9" }}>Zusatzliche Benutzer</td>
                      <td style={{ padding: "14px 12px", color: "#64748b", fontSize: "13px", borderBottom: "1px solid #f1f5f9" }}>+{users - 1} Benutzer x EUR 9,00</td>
                      <td style={{ padding: "14px 12px", textAlign: "right", fontSize: "14px", borderBottom: "1px solid #f1f5f9" }}>{extraUserPrice},00</td>
                    </tr>
                  )}
                  {extraFinPrice > 0 && (
                    <tr>
                      <td style={{ padding: "14px 12px", fontSize: "14px", borderBottom: "1px solid #f1f5f9" }}>Zusatzliche FIN-Abfragen</td>
                      <td style={{ padding: "14px 12px", color: "#64748b", fontSize: "13px", borderBottom: "1px solid #f1f5f9" }}>+{finQueries - 10} Abfragen x EUR 2,00</td>
                      <td style={{ padding: "14px 12px", textAlign: "right", fontSize: "14px", borderBottom: "1px solid #f1f5f9" }}>{extraFinPrice},00</td>
                    </tr>
                  )}
                  {addonFeatures.filter((a) => selectedAddons.has(a.id)).length > 0 && (
                    <tr>
                      <td colSpan={3} style={{ padding: "12px 12px 4px", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#94a3b8", fontWeight: "600", borderBottom: "1px solid #e2e8f0" }}>Zusatzfunktionen</td>
                    </tr>
                  )}
                  {addonFeatures
                    .filter((addon) => selectedAddons.has(addon.id))
                    .map((addon, i) => (
                      <tr key={addon.id} style={{ background: i % 2 === 0 ? "#f8fafc" : undefined }}>
                        <td style={{ padding: "14px 12px", fontSize: "14px", borderBottom: "1px solid #f1f5f9" }}>{addon.name}</td>
                        <td style={{ padding: "14px 12px", color: "#64748b", fontSize: "13px", borderBottom: "1px solid #f1f5f9" }}>Monatliches Abonnement</td>
                        <td style={{ padding: "14px 12px", textAlign: "right", fontSize: "14px", borderBottom: "1px solid #f1f5f9" }}>{addon.price},00</td>
                      </tr>
                    ))
                  }
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={2} style={{ padding: "18px 12px", fontWeight: "800", fontSize: "15px", background: "#1e293b", color: "#ffffff" }}>Monatlicher Gesamtbetrag (netto)</td>
                    <td style={{ padding: "18px 12px", textAlign: "right", fontWeight: "800", fontSize: "16px", background: "#1e293b", color: "#ffffff" }}>EUR {totalPrice},00</td>
                  </tr>
                </tfoot>
              </table>

              <p style={{ fontSize: "12px", color: "#94a3b8", marginBottom: "48px", fontStyle: "italic" }}>Alle Preise verstehen sich in EUR und zzgl. der gesetzlichen MwSt. von 20 %.</p>

              {/* ── Conditions ── */}
              <div style={{ marginBottom: "48px" }}>
                <div style={{ fontWeight: "700", marginBottom: "16px", fontSize: "14px", color: "#0f172a" }}>Konditionen</div>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <tbody>
                    {[
                      ["Testphase", "30 Tage kostenlos und unverbindlich"],
                      ["Laufzeit", "Monatlich kundbar, keine Mindestvertragslaufzeit"],
                      ["Einrichtung", "Kostenlose Einrichtung und personliches Onboarding"],
                      ["Support", "Telefonischer Support und E-Mail-Support inklusive"],
                      ["Gultigkeit", "Dieses Angebot ist 30 Tage ab Ausstellungsdatum gultig"],
                    ].map(([label, value], i) => (
                      <tr key={label} style={{ background: i % 2 === 0 ? "#f8fafc" : undefined }}>
                        <td style={{ padding: "12px 12px", fontWeight: "600", fontSize: "13px", color: "#1e293b", width: "140px", borderBottom: "1px solid #f1f5f9", verticalAlign: "top" }}>{label}</td>
                        <td style={{ padding: "12px 12px", fontSize: "13px", color: "#64748b", borderBottom: "1px solid #f1f5f9" }}>{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* ── Closing ── */}
              <p style={{ marginBottom: "8px", color: "#475569", fontSize: "14px" }}>
                Wir freuen uns auf eine erfolgreiche Zusammenarbeit.
              </p>
              <p style={{ marginBottom: "48px", color: "#475569", fontSize: "14px" }}>
                Mit freundlichen Grussen
              </p>
              <p style={{ fontWeight: "700", color: "#0f172a", fontSize: "14px", marginBottom: "48px" }}>Ihr Autoblicker Team</p>

              {/* ── Footer divider ── */}
              <div style={{ height: "2px", background: "linear-gradient(to right, #2563eb, #93c5fd, transparent)", marginBottom: "28px", borderRadius: "2px" }} />

              {/* ── Footer ── */}
              <table style={{ width: "100%", fontSize: "11px", color: "#94a3b8", lineHeight: "1.8" }}>
                <tbody>
                  <tr>
                    <td style={{ verticalAlign: "top", width: "33%" }}>
                      <div style={{ fontWeight: "700", color: "#1e293b", fontSize: "12px", marginBottom: "6px" }}>Autoblicker GmbH</div>
                      <div>Biberhaufenweg 19A</div>
                      <div>1220 Wien, Osterreich</div>
                    </td>
                    <td style={{ verticalAlign: "top", textAlign: "center", width: "34%" }}>
                      <div style={{ marginBottom: "6px", fontWeight: "600", color: "#64748b", fontSize: "11px" }}>Kontakt</div>
                      <div>+43 664 155 4011</div>
                      <div>info@autoblicker.com</div>
                      <div>www.autoblicker.com</div>
                    </td>
                    <td style={{ verticalAlign: "top", textAlign: "right", width: "33%" }}>
                      <div style={{ marginBottom: "6px", fontWeight: "600", color: "#64748b", fontSize: "11px" }}>Firmendaten</div>
                      <div>FN: XXXXXX</div>
                      <div>UID: ATU XXXXXXXX</div>
                      <div>Handelsgericht Wien</div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Slider Styling */}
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
    </div>
  )
}
