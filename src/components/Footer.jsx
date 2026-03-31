import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail } from 'lucide-react'
import { HORAIRES_DISPLAY } from '../data/horaires'

export default function Footer() {
  return (
    <footer className="bg-charbon border-t border-blanc/8">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Col 1 — Brand */}
          <div className="col-span-2 md:col-span-1">
            <p className="font-display text-2xl font-bold uppercase tracking-widest text-blanc mb-2">
              GADA <span className="text-energie">FITNESS</span>
            </p>
            <p className="font-body italic text-blanc/40 text-sm mb-4">
              Sport · Bien-être · Montmartre
            </p>
            <div className="w-10 h-0.5 bg-energie mb-4" />
            <div className="font-sans text-sm text-blanc/40 space-y-1">
              <p>45 rue de Clignancourt</p>
              <p>75018 Paris</p>
              <p>Métro Château Rouge (L4)</p>
            </div>
            <div className="flex gap-3 mt-5">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="text-texte-clair hover:text-energie transition-colors duration-200"
                aria-label="Instagram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="text-texte-clair hover:text-energie transition-colors duration-200"
                aria-label="Facebook"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2 — Navigation */}
          <div>
            <h3 className="font-sans text-xs tracking-[0.25em] uppercase text-energie mb-5">
              Navigation
            </h3>
            <ul className="space-y-3">
              {[['/', 'Accueil'], ['/cours', 'Cours'], ['/tarifs', 'Tarifs'], ['/contact', 'Contact']].map(
                ([to, label]) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="font-sans text-sm text-blanc/50 hover:text-blanc transition-colors duration-200"
                    >
                      {label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Col 3 — Horaires */}
          <div>
            <h3 className="font-sans text-xs tracking-[0.25em] uppercase text-energie mb-5">
              Horaires
            </h3>
            <ul className="space-y-2">
              {HORAIRES_DISPLAY.map(({ label, value }) => (
                <li key={label} className="font-sans text-sm">
                  <span className="text-blanc/50">{label}</span>
                  <br />
                  <span className="text-blanc/80">{value}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Cours */}
          <div>
            <h3 className="font-sans text-xs tracking-[0.25em] uppercase text-energie mb-5">
              Nos Cours
            </h3>
            <ul className="space-y-2">
              {['Pilates', 'Yoga', 'Zumba', 'Boxe Training', 'Krav-Maga', 'Stretching', 'Danse Africaine', 'Tai-chi'].map(
                (cours) => (
                  <li key={cours}>
                    <Link
                      to="/cours"
                      className="font-sans text-sm text-blanc/50 hover:text-blanc transition-colors duration-200"
                    >
                      {cours}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-blanc/8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="font-sans text-xs text-blanc/20">
            © {new Date().getFullYear()} Gada Fitness · Paris 18ème
          </p>
          <p className="font-sans text-xs text-blanc/20">
            Réalisé avec ♥ pour le quartier de Montmartre
          </p>
        </div>
      </div>
    </footer>
  )
}
