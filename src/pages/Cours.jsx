import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import listPlugin from '@fullcalendar/list'
import frLocale from '@fullcalendar/core/locales/fr'

import SEO from '../components/SEO'
import { fadeUp, fadeIn, staggerContainer, viewportConfig } from '../utils/animations'
import { COURS, CATEGORIES } from '../data/cours'
import { PLANNING_EVENTS } from '../data/planning'

function CoursCard({ cours }) {
  return (
    <motion.div
      variants={fadeUp}
      className="bg-blanc border border-gris-moyen overflow-hidden group hover:border-energie transition-colors duration-300"
    >
      {/* Bande couleur selon catégorie */}
      <div
        className={`h-1 ${
          cours.categorie === 'cardio'
            ? 'bg-energie'
            : cours.categorie === 'renforcement'
            ? 'bg-acier'
            : 'bg-acier-clair'
        }`}
      />
      <div className="p-6">
        <div className="flex items-start gap-4 mb-4">
          <span className="text-4xl">{cours.icone}</span>
          <div>
            <h3 className="font-display font-bold text-xl text-charbon uppercase leading-none">
              {cours.nom}
            </h3>
            <p className="font-sans text-xs text-texte-clair mt-1 uppercase tracking-wider">
              {cours.categorie === 'cardio'
                ? 'Cardio & Combat'
                : cours.categorie === 'renforcement'
                ? 'Renforcement'
                : 'Bien-être & Danse'}
            </p>
          </div>
        </div>
        <p className="font-sans text-sm text-texte-moyen leading-relaxed mb-4">
          {cours.description}
        </p>
        <div className="flex gap-2 flex-wrap">
          <span
            className={`text-xs font-sans px-2 py-1 ${
              cours.categorie === 'cardio'
                ? 'bg-energie/10 text-energie'
                : 'bg-acier/10 text-acier'
            }`}
          >
            {cours.duree}
          </span>
          <span className="bg-gris-clair text-texte-clair text-xs font-sans px-2 py-1">
            {cours.niveau}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export default function Cours() {
  const [activeCategory, setActiveCategory] = useState('tous')
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

  const filtered =
    activeCategory === 'tous'
      ? COURS
      : COURS.filter((c) => c.categorie === activeCategory)

  return (
    <>
      <SEO
        title="Nos Cours · Pilates Yoga Zumba Boxe"
        description="+35 cours collectifs par semaine à Paris 18ème : Zumba, Pilates, Yoga, Boxe, Krav-Maga, Danse... Coachs diplômés d'État. Groupes de 10 à 20 personnes max."
      />

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section
        className="relative flex items-end bg-charbon overflow-hidden"
        style={{ minHeight: '55vh' }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1600&q=85&fit=crop)',
          }}
        />
        <div className="absolute inset-0 bg-charbon/75" />
        <div className="relative z-10 px-4 md:px-16 pb-12 md:pb-16 pt-28 md:pt-32">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="label-tag mb-3"
          >
            Activités
          </motion.span>
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.1 }}
            className="display-title text-blanc font-bold leading-none text-[60px] md:text-[100px] lg:text-[120px]"
          >
            NOS COURS.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="font-body italic text-blanc/50 text-lg md:text-xl mt-3"
          >
            +35 cours par semaine · Tous niveaux
          </motion.p>
        </div>
      </section>

      {/* ── FILTRES ──────────────────────────────────────────────────── */}
      <div className="sticky top-16 z-30 bg-blanc border-b border-gris-moyen">
        <div className="max-w-6xl mx-auto px-4 md:px-6 flex gap-0 overflow-x-auto pb-px" style={{ WebkitOverflowScrolling: 'touch' }}>
          {CATEGORIES.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setActiveCategory(id)}
              className={`font-sans font-medium text-sm py-4 px-6 whitespace-nowrap transition-colors duration-200 border-b-2 ${
                activeCategory === id
                  ? 'border-energie text-energie'
                  : 'border-transparent text-texte-moyen hover:text-energie'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ── GRILLE COURS ─────────────────────────────────────────────── */}
      <section className="bg-gris-clair py-10 px-4 md:py-12 md:px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filtered.map((cours) => (
                  <CoursCard key={cours.id} cours={cours} />
                ))}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── PLANNING ─────────────────────────────────────────────────── */}
      <section className="bg-charbon py-16 px-4 md:py-24 md:px-6" id="planning">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="text-center mb-10"
          >
            <span className="label-tag mb-3">Semaine en cours</span>
            <h2 className="display-title text-blanc font-bold text-5xl md:text-7xl">
              PLANNING COMPLET.
            </h2>
          </motion.div>

          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="bg-anthracite p-4 md:p-6"
          >
            <FullCalendar
              plugins={[dayGridPlugin, timeGridPlugin, listPlugin]}
              initialView={isMobile ? 'timeGridDay' : 'timeGridWeek'}
              locale={frLocale}
              events={PLANNING_EVENTS}
              headerToolbar={{
                left: 'prev,next today',
                center: 'title',
                right: isMobile ? '' : 'timeGridWeek,timeGridDay,listWeek',
              }}
              slotMinTime="07:00:00"
              slotMaxTime="22:00:00"
              height="auto"
              allDaySlot={false}
              nowIndicator
            />
          </motion.div>

          <p className="font-sans text-xs text-blanc/30 text-center mt-4">
            Planning indicatif — contactez-nous pour les horaires exacts
          </p>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section className="bg-energie py-16 px-6 text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <h2 className="display-title text-blanc font-bold text-4xl md:text-6xl mb-4">
            VOTRE PREMIER COURS OFFERT.
          </h2>
          <p className="font-body italic text-blanc/80 text-lg mb-6">
            Venez tester n&apos;importe quel cours gratuitement, sans engagement.
          </p>
          <a href="/contact" className="bg-blanc text-energie font-sans font-semibold text-sm tracking-wider uppercase px-8 py-4 hover:bg-gris-clair transition-colors duration-200 inline-block">
            Réserver mon cours d&apos;essai
          </a>
        </motion.div>
      </section>
    </>
  )
}
