import { Mail, Phone, MapPin, Youtube } from "lucide-react"

export default function Footer() {
  return (
    <footer className="w-full py-10 bg-slate-900 text-slate-300">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="font-bold text-white text-lg mb-3">Autoblicker GmbH</h3>
            <div className="flex items-start gap-2 text-sm mb-2">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-slate-400" />
              <span>
                Biberhaufenweg 19A
                <br />
                1220 Wien, Österreich
              </span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-white text-lg mb-3">Kontakt</h3>
            <a
              href="tel:+436641554011"
              className="flex items-center gap-2 text-sm mb-2 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-slate-400" />
              <span>+43 664 155 4011</span>
            </a>
            <a
              href="mailto:info@autoblicker.com"
              className="flex items-center gap-2 text-sm mb-2 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-slate-400" />
              <span>info@autoblicker.com</span>
            </a>
            <a
              href="https://youtube.com/@Autoblicker"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm hover:text-white transition-colors"
            >
              <Youtube className="w-4 h-4 text-slate-400" />
              <span>youtube.com/@Autoblicker</span>
            </a>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-bold text-white text-lg mb-3">Links</h3>
            <a
              href="https://autoblicker.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-sm mb-2 hover:text-white transition-colors"
            >
              autoblicker.com
            </a>
            <a href="#" className="block text-sm mb-2 hover:text-white transition-colors">
              Datenschutz
            </a>
            <a href="#" className="block text-sm hover:text-white transition-colors">
              Nutzungsbedingungen
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-700 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Autoblicker GmbH. Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  )
}
