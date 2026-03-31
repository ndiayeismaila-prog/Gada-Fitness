import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Clock, Phone, Mail, Send } from 'lucide-react'

import SEO from '../components/SEO'
import { fadeUp, staggerContainer, slideInLeft, slideInRight, viewportConfig } from '../utils/animations'
import { HORAIRES_DISPLAY } from '../data/horaires'

const OBJECTIFS = [
  'Perdre du poids',
  'Prendre du muscle',
  'Bien-être & Détente',
  'Remise en forme',
  'Danse & Cardio',
  'Autre',
]

export default function Contact() {
  const [formData, setFormData] = useState({
    prenom: '',
    nom: '',
    email: '',
    telephone: '',
    objectif: '',
    message: '',
  })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Demande essai gratuit — Gada Fitness`)
    const body = encodeURIComponent(
      `Prénom : ${formData.prenom}\nNom : ${formData.nom}\nEmail : ${formData.email}\nTéléphone : ${formData.telephone}\nObjectif : ${formData.objectif}\n\nMessage :\n${formData.message}`
    )
    window.location.href = `mailto:contact@gadafitness.fr?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <>
      <SEO
        title="Contact & Essai Gratuit"
        description="Contactez Gada Fitness, salle de sport Paris 18ème. 45 rue de Clignancourt, métro Château Rouge. Premier cours gratuit sans engagement. Kaïs vous accueille."
      />

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section
        className="relative flex items-end bg-charbon overflow-hidden"
        style={{ minHeight: '40vh' }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-charbon via-acier/30 to-charbon" />
        <div className="relative z-10 px-4 md:px-16 pb-12 md:pb-16 pt-28 md:pt-32">
          <motion.span
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="label-tag mb-3"
          >
            Nous contacter
          </motion.span>
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.1 }}
            className="display-title text-blanc font-bold leading-none text-[60px] md:text-[100px] lg:text-[120px]"
          >
            CONTACT.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="font-body italic text-blanc/50 text-lg md:text-xl mt-3"
          >
            On répond toujours
          </motion.p>
        </div>
      </section>

      {/* ── INFOS + FORMULAIRE ───────────────────────────────────────── */}
      <section className="bg-blanc py-16 px-4 md:py-24 md:px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          {/* Colonne gauche — Infos */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <span className="label-tag mb-4">Nous trouver</span>
            <h2 className="display-title text-charbon font-bold text-5xl leading-none mb-8">
              VENEZ NOUS
              <br />
              RENDRE VISITE.
            </h2>

            {/* Cards infos */}
            <div className="bg-gris-clair p-6 space-y-6 mb-8">
              {[
                {
                  icon: <MapPin size={18} className="text-energie" />,
                  title: 'Adresse',
                  content: (
                    <>
                      45 rue de Clignancourt, 75018 Paris
                      <br />
                      <span className="text-texte-clair">Métro Château Rouge (ligne 4)</span>
                    </>
                  ),
                },
                {
                  icon: <Clock size={18} className="text-energie" />,
                  title: 'Horaires',
                  content: (
                    <ul className="space-y-1">
                      {HORAIRES_DISPLAY.map(({ label, value }) => (
                        <li key={label}>
                          <span className="text-texte-clair">{label} : </span>
                          <span className="text-charbon font-medium">{value}</span>
                        </li>
                      ))}
                    </ul>
                  ),
                },
                {
                  icon: <Phone size={18} className="text-energie" />,
                  title: 'Téléphone',
                  content: (
                    <a href="tel:" className="text-charbon hover:text-energie transition-colors">
                      À compléter par Kaïs
                    </a>
                  ),
                },
                {
                  icon: <Mail size={18} className="text-energie" />,
                  title: 'Email',
                  content: (
                    <a
                      href="mailto:contact@gadafitness.fr"
                      className="text-charbon hover:text-energie transition-colors break-all"
                    >
                      contact@gadafitness.fr
                    </a>
                  ),
                },
              ].map(({ icon, title, content }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-energie/10 flex items-center justify-center flex-shrink-0">
                    {icon}
                  </div>
                  <div>
                    <span className="font-sans font-semibold text-sm text-charbon uppercase tracking-wider block mb-1">
                      {title}
                    </span>
                    <p className="font-sans text-sm text-texte-moyen leading-relaxed">{content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Google Maps */}
            <div className="w-full h-64 overflow-hidden">
              <iframe
                title="Gada Fitness — 45 rue de Clignancourt Paris 18"
                src="https://maps.google.com/maps?q=45+rue+de+clignancourt+75018+paris&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Colonne droite — Formulaire */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <div className="bg-gris-clair p-8" id="essai">
              <h3 className="font-display font-bold text-2xl uppercase text-charbon mb-2">
                PREMIER COURS GRATUIT
              </h3>
              <p className="font-sans text-sm text-texte-clair mb-6">
                Remplissez ce formulaire, Kaïs vous contacte rapidement.
              </p>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-energie/10 border border-energie/30 p-6 text-center"
                >
                  <p className="font-display font-bold text-2xl text-energie uppercase mb-2">
                    Message envoyé !
                  </p>
                  <p className="font-sans text-sm text-texte-moyen">
                    Kaïs vous répondra très vite. À bientôt chez Gada Fitness !
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Prénom + Nom */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="font-sans text-xs text-texte-clair uppercase tracking-wider block mb-2">
                        Prénom *
                      </label>
                      <input
                        type="text"
                        name="prenom"
                        required
                        value={formData.prenom}
                        onChange={handleChange}
                        placeholder="Prénom"
                        className="w-full bg-transparent border-b-2 border-gris-moyen font-sans text-charbon py-3 px-0 focus:border-energie outline-none transition-colors duration-200 placeholder:text-texte-clair/40 text-sm"
                      />
                    </div>
                    <div>
                      <label className="font-sans text-xs text-texte-clair uppercase tracking-wider block mb-2">
                        Nom *
                      </label>
                      <input
                        type="text"
                        name="nom"
                        required
                        value={formData.nom}
                        onChange={handleChange}
                        placeholder="Nom"
                        className="w-full bg-transparent border-b-2 border-gris-moyen font-sans text-charbon py-3 px-0 focus:border-energie outline-none transition-colors duration-200 placeholder:text-texte-clair/40 text-sm"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="font-sans text-xs text-texte-clair uppercase tracking-wider block mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="votre@email.com"
                      className="w-full bg-transparent border-b-2 border-gris-moyen font-sans text-charbon py-3 px-0 focus:border-energie outline-none transition-colors duration-200 placeholder:text-texte-clair/40 text-sm"
                    />
                  </div>

                  {/* Téléphone */}
                  <div>
                    <label className="font-sans text-xs text-texte-clair uppercase tracking-wider block mb-2">
                      Téléphone *
                    </label>
                    <input
                      type="tel"
                      name="telephone"
                      required
                      value={formData.telephone}
                      onChange={handleChange}
                      placeholder="06 00 00 00 00"
                      className="w-full bg-transparent border-b-2 border-gris-moyen font-sans text-charbon py-3 px-0 focus:border-energie outline-none transition-colors duration-200 placeholder:text-texte-clair/40 text-sm"
                    />
                  </div>

                  {/* Objectif */}
                  <div>
                    <label className="font-sans text-xs text-texte-clair uppercase tracking-wider block mb-2">
                      Mon objectif
                    </label>
                    <select
                      name="objectif"
                      value={formData.objectif}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b-2 border-gris-moyen font-sans text-charbon py-3 px-0 focus:border-energie outline-none transition-colors duration-200 text-sm"
                    >
                      <option value="">Choisissez votre objectif</option>
                      {OBJECTIFS.map((obj) => (
                        <option key={obj} value={obj}>
                          {obj}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="font-sans text-xs text-texte-clair uppercase tracking-wider block mb-2">
                      Message (optionnel)
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Une question, une disponibilité particulière..."
                      className="w-full bg-transparent border-b-2 border-gris-moyen font-sans text-charbon py-3 px-0 focus:border-energie outline-none transition-colors duration-200 placeholder:text-texte-clair/40 text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-energie text-blanc font-sans text-sm font-semibold tracking-wider uppercase py-4 hover:bg-energie-dark transition-colors duration-200 flex items-center justify-center gap-2"
                  >
                    <Send size={16} />
                    Réserver mon cours d&apos;essai
                  </button>

                  <p className="font-sans text-xs text-texte-clair">
                    Vos données sont utilisées uniquement pour vous contacter. Aucune transmission à des tiers.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA FINAL ────────────────────────────────────────────────── */}
      <section className="bg-charbon py-16 px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="display-title text-blanc font-bold text-4xl md:text-6xl mb-4">
            ON VOUS ATTEND.
          </h2>
          <p className="font-body italic text-blanc/60 text-lg">
            45 rue de Clignancourt, Paris 18ème · Métro Château Rouge
          </p>
        </motion.div>
      </section>
    </>
  )
}
