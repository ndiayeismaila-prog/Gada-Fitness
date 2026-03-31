import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import listPlugin from '@fullcalendar/list'
import frLocale from '@fullcalendar/core/locales/fr'
import { ChevronDown, Check } from 'lucide-react'

import SEO from '../components/SEO'
import MarqueeBar from '../components/MarqueeBar'
import FadeImage from '../components/FadeImage'
import { fadeUp, fadeIn, staggerContainer, slideInLeft, slideInRight, viewportConfig } from '../utils/animations'
import { PLANNING_EVENTS } from '../data/planning'
import { COURS } from '../data/cours'

// ─── CountUp ────────────────────────────────────────────────────────────────
function CountUp({ end, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 })
  const hasRun = useRef(false)

  useEffect(() => {
    if (!inView || hasRun.current) return
    hasRun.current = true
    const startTime = performance.now()
    const step = (timestamp) => {
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(ease * end))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, end, duration])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

// ─── Planning responsive ──────────────────────────────────────────────────────
function PlanningSection() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
  return (
    <section className="bg-charbon py-16 px-4 md:py-24 md:px-6" id="planning">
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="text-center mb-10"
        >
          <span className="label-tag mb-3">Cette semaine</span>
          <h2 className="display-title text-blanc font-bold text-5xl md:text-7xl">
            LE PLANNING.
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
              right: isMobile ? '' : 'timeGridWeek,listWeek',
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
  )
}

// ─── Home ────────────────────────────────────────────────────────────────────
export default function Home() {
  // Preload hero image
  useEffect(() => {
    const img = new Image()
    img.src = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&q=85&fit=crop'
  }, [])

  const aperçuCours = [
    COURS.find((c) => c.id === 1), // Zumba
    COURS.find((c) => c.id === 2), // Cardio Combat
    COURS.find((c) => c.id === 7), // Pilates
    COURS.find((c) => c.id === 8), // Abdos-Fessiers
    COURS.find((c) => c.id === 12), // Yoga
    COURS.find((c) => c.id === 14), // Danse Jazz
  ]

  return (
    <>
      <SEO />

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="hero-full relative flex items-center justify-center overflow-hidden bg-charbon">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&q=85&fit=crop)',
          }}
        />
        <div className="absolute inset-0 bg-charbon/70" />

        <div className="relative z-10 text-center px-4 md:px-6 max-w-5xl mx-auto">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="label-tag mb-6 justify-center flex"
          >
            Salle de sport · Paris 18ème · Montmartre
          </motion.span>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.1 }}
            className="display-title text-blanc font-bold leading-none mb-6 text-[52px] sm:text-[70px] md:text-[100px] lg:text-[130px]"
          >
            LE SPORT
            <br />
            <span className="text-energie">SANS</span>
            <br />
            CHICHIS.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="font-body italic text-blanc/65 text-lg md:text-xl text-center mb-8 max-w-xl mx-auto"
          >
            Gada Fitness c&apos;est l&apos;ambiance familiale, les coachs diplômés, et Kaïs qui vous guide avec bienveillance.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}
            className="flex gap-3 md:gap-4 justify-center flex-wrap"
          >
            <Link to="/contact" className="btn-energie">
              Commencer maintenant
            </Link>
            <Link to="/cours" className="btn-outline-light">
              Voir les cours
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-blanc/40 animate-bounce"
        >
          <ChevronDown size={28} />
        </motion.div>
      </section>

      {/* ── MARQUEE ──────────────────────────────────────────────────── */}
      <MarqueeBar />

      {/* ── STATS ────────────────────────────────────────────────────── */}
      <section className="bg-charbon py-16 px-4 md:px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center"
        >
          {[
            { value: 350, suffix: 'm²', label: 'Surface' },
            { value: 35, suffix: '+', label: 'Cours / semaine' },
            { value: 20, suffix: '', label: 'Pers. max / cours' },
            { value: 100, suffix: '%', label: 'Coachs diplômés' },
          ].map(({ value, suffix, label }) => (
            <motion.div key={label} variants={fadeUp}>
              <p className="font-display text-5xl md:text-6xl font-bold text-energie leading-none">
                <CountUp end={value} suffix={suffix} />
              </p>
              <p className="font-sans text-xs text-texte-clair uppercase tracking-wider mt-3">
                {label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── CONCEPT ──────────────────────────────────────────────────── */}
      <section className="bg-blanc py-16 px-4 md:py-24 md:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Texte */}
          <motion.div variants={slideInLeft} initial="hidden" whileInView="visible" viewport={viewportConfig}>
            <span className="label-tag mb-4">Notre philosophie</span>
            <h2 className="display-title text-charbon font-bold text-[48px] md:text-[60px] lg:text-[80px] leading-none mb-6">
              PAS UNE
              <br />
              <span className="text-energie">CHAÎNE.</span>
              <br />
              UN CLUB.
            </h2>
            <p className="font-sans text-texte-moyen leading-relaxed mb-4">
              Chez Gada Fitness, vous ne serez jamais un numéro. Kaïs, notre gérant, vous accueille personnellement, explique chaque machine et chaque cours. Les groupes sont limités à 20 personnes maximum pour que chaque coach puisse vous corriger et vous guider.
            </p>
            <p className="font-sans text-texte-moyen leading-relaxed mb-8">
              À la différence des grandes chaînes, ici pas de file d&apos;attente pour les machines, pas besoin de réserver pour avoir sa place, et une ambiance bienveillante où chacun vient à son rythme, sans être jugé.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {['Club indépendant', 'Sans engagement', 'Pour tous niveaux'].map((badge) => (
                <div
                  key={badge}
                  className="bg-gris-clair px-4 py-3 flex items-center gap-2"
                >
                  <Check size={14} className="text-energie flex-shrink-0" />
                  <span className="font-sans text-sm font-semibold text-charbon">{badge}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Images */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid grid-cols-1 md:grid-cols-2 gap-3"
          >
            <FadeImage
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&q=85&fit=crop"
              alt="Coach guidant un membre"
              className="h-56 md:h-72 w-full object-cover"
            />
            <FadeImage
              src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=500&q=85&fit=crop"
              alt="Salle de sport"
              className="h-40 md:h-48 w-full object-cover md:mt-8"
            />
            <FadeImage
              src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=900&q=85&fit=crop"
              alt="Cours collectif"
              className="h-40 w-full object-cover col-span-1 md:col-span-2"
            />
          </motion.div>
        </div>
      </section>

      {/* ── KAÏS ─────────────────────────────────────────────────────── */}
      <section className="bg-charbon py-16 px-4 md:py-24 md:px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Image */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="border-l-4 border-energie"
          >
            <FadeImage
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=85&fit=crop"
              alt="Kaïs, gérant de Gada Fitness"
              className="h-64 md:h-96 w-full object-cover object-top"
            />
          </motion.div>

          {/* Texte */}
          <motion.div variants={slideInRight} initial="hidden" whileInView="visible" viewport={viewportConfig}>
            <span className="label-tag mb-4">Le gérant</span>
            <h2 className="display-title text-blanc font-bold text-[44px] md:text-[60px] lg:text-[80px] leading-none mb-6">
              KAÏS,
              <br />
              VOTRE
              <br />
              <span className="text-energie">COACH.</span>
            </h2>
            <blockquote className="border-l-4 border-energie pl-6 mb-6">
              <p className="font-body italic text-blanc/70 text-xl leading-relaxed">
                &ldquo;Quand je me promenais dans le quartier, le responsable m&apos;y a amené lui-même en expliquant tous les cours. Les profs corrigent et pratiquent une approche quasi-individuelle.&rdquo;
              </p>
              <span className="font-sans text-xs text-energie/70 uppercase tracking-wider mt-3 block">
                — Avis client Google ★★★★★
              </span>
            </blockquote>
            <p className="font-sans text-blanc/60 leading-relaxed">
              Kaïs n&apos;est pas juste un gérant — c&apos;est un coach qui connaît chacun de ses membres par son prénom et qui s&apos;assure que vous progressez vraiment, à votre rythme.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── ACTIVITÉS APERÇU ─────────────────────────────────────────── */}
      <section className="bg-blanc py-16 px-4 md:py-24 md:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-end mb-8 md:mb-12">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="display-title text-charbon font-bold text-6xl md:text-8xl leading-none"
            >
              NOS COURS.
            </motion.h2>
            <Link to="/cours" className="font-sans text-sm text-texte-clair hover:text-energie transition-colors duration-200">
              Voir tout →
            </Link>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {aperçuCours.map((cours) => (
              <motion.div
                key={cours.id}
                variants={fadeUp}
                className="bg-anthracite border border-blanc/5 p-6 hover:border-energie/40 transition-all duration-300 cursor-pointer group"
              >
                <span className="text-3xl mb-3 block">{cours.icone}</span>
                <h3 className="font-display font-bold text-lg text-blanc uppercase mb-1">
                  {cours.nom}
                </h3>
                <p className="font-sans text-xs text-blanc/50 mb-3 leading-relaxed">
                  {cours.description}
                </p>
                <div className="flex gap-2 flex-wrap">
                  <span className="bg-energie/20 text-energie text-xs font-sans px-2 py-1">
                    {cours.duree}
                  </span>
                  <span className="text-blanc/40 text-xs font-sans py-1">
                    {cours.niveau}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-10">
            <Link to="/cours" className="btn-energie">
              Voir tous les cours
            </Link>
          </div>
        </div>
      </section>

      {/* ── PLANNING ─────────────────────────────────────────────────── */}
      <PlanningSection />

      {/* ── ÉQUIPEMENTS ──────────────────────────────────────────────── */}
      <section className="bg-blanc py-16 px-4 md:py-20 md:px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportConfig}>
            <span className="label-tag mb-4">Nos installations</span>
            <h2 className="display-title text-charbon font-bold text-5xl mb-12">
              ÉQUIPEMENTS.
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                title: 'Cardio & Muscu',
                items: [
                  'Machines TechnoGym dernière génération',
                  'Ergomètres Concept2',
                  'Haltères & poids libres',
                  'Tapis, vélos, elliptiques',
                ],
              },
              {
                title: '2 Espaces Cours',
                items: [
                  '2 salles dédiées aux cours collectifs',
                  'Matériel fitness complet',
                  'Climatisation totale',
                  'Voûtes en pierres apparentes',
                  'Groupes limités 10-20 personnes',
                ],
              },
              {
                title: 'Confort & Services',
                items: [
                  'Vestiaires sécurisés',
                  'Douches disponibles',
                  'Casiers individuels',
                  'Climatisation intégrale',
                  '350m² d\'espace',
                ],
              },
            ].map(({ title, items }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                className="bg-gris-clair p-8 text-left border-t-4 border-energie"
              >
                <h3 className="font-display font-bold text-2xl text-charbon uppercase mb-4">
                  {title}
                </h3>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-2 font-sans text-sm text-texte-moyen">
                      <Check size={14} className="text-energie mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── AVIS ─────────────────────────────────────────────────────── */}
      <section className="bg-charbon py-16 px-4 md:py-20 md:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-end mb-8 md:mb-12">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="display-title text-blanc font-bold text-5xl"
            >
              ILS TÉMOIGNENT.
            </motion.h2>
            <span className="font-sans text-texte-clair text-xs">Google Maps · Avis vérifiés</span>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                text: 'Quel bonheur d\'avoir enfin trouvé une salle à taille humaine ! Kaïs est aux petits soins, à l\'écoute et toujours de bons conseils. Il m\'a réconciliée avec le sport.',
                name: 'Sabrina',
                initial: 'S',
              },
              {
                text: 'Les profs corrigent et pratiquent une approche quasi-individuelle. Les cours de pilates sont excellents, tout est climatisé, vestiaires safe. Je n\'irai nulle part ailleurs.',
                name: 'Cliente Google',
                initial: 'C',
              },
              {
                text: 'Inscrite depuis plus d\'un an, très satisfaite. Équipe sympa, nombreuses machines et cours pour tous les goûts. Salle propre et ambiance top !',
                name: 'Avis Google',
                initial: 'A',
              },
            ].map(({ text, name, initial }) => (
              <motion.div
                key={name}
                variants={fadeUp}
                className="bg-anthracite border border-blanc/5 p-7"
              >
                <p className="text-energie text-lg mb-3">★★★★★</p>
                <p className="font-sans text-blanc/70 leading-relaxed text-sm mb-5 italic">
                  &ldquo;{text}&rdquo;
                </p>
                <footer className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-energie/20 flex items-center justify-center flex-shrink-0">
                    <span className="font-display font-bold text-energie text-sm">{initial}</span>
                  </div>
                  <span className="font-sans text-xs text-texte-clair">{name}</span>
                </footer>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA FINAL ────────────────────────────────────────────────── */}
      <section className="bg-energie py-16 px-4 md:py-20 md:px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="display-title text-blanc font-bold text-5xl md:text-7xl mb-4">
            PRÊT À COMMENCER ?
          </h2>
          <p className="font-body italic text-blanc/80 text-xl mb-8">
            Venez essayer gratuitement. Kaïs vous attend.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/contact"
              className="bg-blanc text-energie font-sans font-semibold text-sm tracking-wider uppercase px-8 py-4 hover:bg-gris-clair transition-colors duration-200 inline-block"
            >
              Essai gratuit
            </Link>
            <Link to="/tarifs" className="btn-outline-light">
              Voir les tarifs
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  )
}
