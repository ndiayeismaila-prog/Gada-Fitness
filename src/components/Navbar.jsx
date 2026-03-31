import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import HorairesIndicator from './HorairesIndicator'

const LINKS = [
  { to: '/', label: 'Accueil' },
  { to: '/cours', label: 'Cours' },
  { to: '/tarifs', label: 'Tarifs' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  // Bloquer le scroll du body quand le menu est ouvert
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? 'bg-charbon/97 backdrop-blur-md shadow-lg shadow-noir/30' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="font-display text-xl font-bold uppercase tracking-widest text-blanc"
            onClick={() => setOpen(false)}
          >
            GADA <span className="text-energie">FITNESS</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `font-sans text-sm tracking-wide transition-colors duration-200 ${
                    isActive ? 'text-energie' : 'text-blanc/70 hover:text-blanc'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* Desktop right */}
          <div className="hidden md:flex items-center gap-4">
            <HorairesIndicator />
            <Link
              to="/contact"
              className="bg-energie text-blanc font-sans text-xs font-semibold tracking-wider uppercase px-5 py-2 hover:bg-energie-dark transition-colors duration-200"
            >
              Essai Gratuit
            </Link>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden text-blanc p-1 z-[110] relative"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100]"
          >
            {/* Fond opaque — couvre toute la page */}
            <div className="absolute inset-0 bg-charbon/97 backdrop-blur-md" />

            {/* Accent décoratif haut gauche */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-energie/15 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

            {/* Accent décoratif bas droite */}
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-energie/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

            {/* Contenu au-dessus du fond */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full w-full px-6">

              {/* Bouton fermer */}
              <button
                onClick={() => setOpen(false)}
                className="absolute top-5 right-6 text-blanc/40 hover:text-blanc transition-colors text-4xl leading-none w-10 h-10 flex items-center justify-center"
                aria-label="Fermer le menu"
              >
                ×
              </button>

              {/* Liens navigation */}
              <nav className="flex flex-col items-center gap-6 md:gap-8">
                {LINKS.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ delay: i * 0.06, duration: 0.35, ease: 'easeOut' }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `display-title font-bold text-5xl md:text-7xl block text-center uppercase transition-colors duration-200 ${
                          isActive ? 'text-energie' : 'text-blanc/85 hover:text-energie'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              {/* Infos bas */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="absolute bottom-8 text-center"
              >
                <p className="font-sans text-xs tracking-[0.2em] uppercase text-blanc/25">
                  45 rue de Clignancourt · Paris 18ème
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
