import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, Info } from 'lucide-react'

import SEO from '../components/SEO'
import FadeImage from '../components/FadeImage'
import { fadeUp, staggerContainer, slideInLeft, slideInRight, viewportConfig } from '../utils/animations'

const PLANS = [
  {
    id: 'decouverte',
    name: 'PASS DÉCOUVERTE',
    tagline: 'Idéal pour essayer',
    price: '29',
    period: '/ 5 séances',
    featured: false,
    features: [
      'Accès salle + cours collectifs',
      'Valable 3 mois',
      'Sans engagement',
      'Tous cours inclus',
    ],
    cta: 'Commencer',
  },
  {
    id: 'mensuel',
    name: 'ABONNEMENT MENSUEL',
    tagline: 'Le plus flexible',
    price: '49',
    period: '/ mois',
    featured: true,
    features: [
      'Accès illimité salle + cours',
      'Sans engagement de durée',
      'Tous cours collectifs inclus',
      'Coaching personnalisé inclus',
      'Vestiaires & douches inclus',
    ],
    cta: 'Choisir ce forfait',
  },
  {
    id: 'annuel',
    name: 'ABONNEMENT ANNUEL',
    tagline: 'Le meilleur tarif',
    price: '39',
    period: '/ mois — facturé annuellement',
    featured: false,
    features: [
      'Tous avantages mensuel',
      'Meilleur tarif garanti',
      'Économisez jusqu\'à -50%',
      'Offres Saint-Valentin / Soldes',
    ],
    cta: 'Économiser maintenant',
  },
]

export default function Tarifs() {
  return (
    <>
      <SEO
        title="Tarifs & Abonnements"
        description="Abonnements salle de sport Paris 18ème sans engagement. Pass découverte, mensuel, annuel. Cours collectifs illimités inclus. Premier cours offert."
      />

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section
        className="relative flex items-end bg-charbon overflow-hidden"
        style={{ minHeight: '45vh' }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&q=85&fit=crop)',
          }}
        />
        <div className="absolute inset-0 bg-charbon/80" />
        <div className="relative z-10 px-4 md:px-16 pb-12 md:pb-16 pt-28 md:pt-32">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="label-tag mb-3"
          >
            Abonnements
          </motion.span>
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.1 }}
            className="display-title text-blanc font-bold leading-none text-[60px] md:text-[100px] lg:text-[120px]"
          >
            TARIFS.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="font-body italic text-blanc/50 text-xl mt-3"
          >
            Sans engagement · Accès illimité
          </motion.p>
        </div>
      </section>

      {/* ── CARTES TARIFS ────────────────────────────────────────────── */}
      <section className="bg-blanc py-16 px-4 md:py-24 md:px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="text-center mb-12"
          >
            <span className="label-tag mb-4">Nos formules</span>
            <h2 className="display-title text-charbon font-bold text-5xl md:text-7xl leading-none mb-4">
              CHOISISSEZ
              <br />
              VOTRE FORMULE.
            </h2>
            <p className="font-sans text-texte-clair">
              Tous les abonnements incluent accès machines + cours collectifs illimités
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start"
          >
            {PLANS.map((plan) => (
              <motion.div
                key={plan.id}
                variants={fadeUp}
                className={`relative p-8 ${
                  plan.featured
                    ? 'bg-charbon ring-2 ring-energie scale-105 shadow-xl shadow-energie/20'
                    : 'bg-gris-clair'
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-energie text-blanc font-sans text-xs uppercase tracking-wider px-4 py-1 whitespace-nowrap">
                    Le plus populaire
                  </div>
                )}

                <h3
                  className={`font-display font-bold text-xl uppercase mb-2 ${
                    plan.featured ? 'text-blanc' : 'text-charbon'
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`font-sans text-sm mb-6 ${
                    plan.featured ? 'text-blanc/50' : 'text-texte-clair'
                  }`}
                >
                  {plan.tagline}
                </p>

                <div className="mb-6">
                  <span
                    className={`font-display font-bold text-5xl leading-none ${
                      plan.featured ? 'text-energie' : 'text-charbon'
                    }`}
                  >
                    À partir de {plan.price}€
                  </span>
                  <span
                    className={`font-sans text-xs ml-1 block mt-1 ${
                      plan.featured ? 'text-blanc/40' : 'text-texte-clair'
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>

                <ul className="space-y-2 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check
                        size={14}
                        className={`mt-0.5 flex-shrink-0 ${
                          plan.featured ? 'text-energie' : 'text-energie'
                        }`}
                      />
                      <span
                        className={`font-sans text-sm ${
                          plan.featured ? 'text-blanc/70' : 'text-texte-moyen'
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className={`w-full text-center block font-sans text-sm font-semibold tracking-wider uppercase py-3.5 transition-all duration-200 ${
                    plan.featured
                      ? 'bg-energie text-blanc hover:bg-energie-dark'
                      : 'border-2 border-energie text-energie hover:bg-energie hover:text-blanc'
                  }`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Note importante */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="mt-10 bg-energie/10 border border-energie/30 p-5 flex items-start gap-3"
          >
            <Info size={18} className="text-energie mt-0.5 flex-shrink-0" />
            <p className="font-sans text-sm text-texte-moyen">
              <strong className="text-charbon">Les tarifs exacts sont communiqués directement par Kaïs</strong> lors de votre visite ou par téléphone — les offres spéciales changent régulièrement ! Venez nous rendre visite ou appelez-nous pour connaître les tarifs en cours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── POINTS FORTS ─────────────────────────────────────────────── */}
      <section className="bg-charbon py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
          >
            {[
              { icon: '✓', label: 'Club indépendant unique' },
              { icon: '✓', label: 'Cours 10-20 pers. max' },
              { icon: '✓', label: 'Coachs diplômés d\'État' },
              { icon: '✓', label: 'Ambiance bienveillante' },
            ].map(({ icon, label }) => (
              <motion.div key={label} variants={fadeUp}>
                <span className="font-display text-3xl text-energie block mb-2">{icon}</span>
                <p className="font-sans text-sm text-blanc/60">{label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── ESSAI GRATUIT ────────────────────────────────────────────── */}
      <section className="bg-energie" id="essai">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2">
          {/* Image */}
          <div className="hidden md:block">
            <FadeImage
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=85&fit=crop"
              alt="Salle de sport Gada Fitness"
              className="w-full h-full object-cover min-h-64"
            />
          </div>

          {/* Texte */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="p-12 flex flex-col justify-center"
          >
            <h2 className="display-title text-blanc font-bold text-5xl leading-none mb-4">
              VOTRE 1ER COURS
              <br />
              <span className="text-blanc">OFFERT.</span>
            </h2>
            <p className="font-body italic text-blanc/80 text-xl mb-8">
              Venez essayer Gada Fitness sans engagement. Kaïs vous accueille personnellement.
            </p>
            <Link
              to="/contact"
              className="bg-blanc text-energie font-sans font-semibold text-sm tracking-wider uppercase px-8 py-4 hover:bg-gris-clair transition-colors duration-200 inline-block self-start"
            >
              Réserver mon essai gratuit
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
