import { Helmet } from 'react-helmet-async'

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'SportsClub',
  name: 'Gada Fitness',
  description:
    'Salle de sport indépendante au pied de Montmartre, Paris 18ème. +35 cours collectifs par semaine : Pilates, Yoga, Zumba, Boxe, Krav-Maga, Danse. Équipements TechnoGym haut de gamme. Coachs diplômés d\'État. Ambiance familiale et bienveillante sans engagement.',
  url: 'https://gadafitness.fr',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '45 rue de Clignancourt',
    addressLocality: 'Paris',
    postalCode: '75018',
    addressCountry: 'FR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 48.8865822,
    longitude: 2.3471882,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '07:00',
      closes: '21:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday'],
      opens: '08:30',
      closes: '19:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Sunday'],
      opens: '08:30',
      closes: '18:00',
    },
  ],
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Cours collectifs inclus', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Équipements TechnoGym', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Vestiaires et douches', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Climatisation', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Sans engagement', value: true },
  ],
}

export default function SEO({ title, description }) {
  const siteName = 'Gada Fitness'
  const fullTitle = title
    ? `${title} — ${siteName}`
    : `${siteName} — Salle de Sport Paris 18ème · Montmartre`
  const metaDesc =
    description ||
    'Salle de sport familiale au pied de Montmartre. +35 cours/semaine, coachs diplômés, équipements TechnoGym. Club indépendant, ambiance bienveillante, sans engagement. Paris 18ème.'

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDesc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:type" content="website" />
      <script type="application/ld+json">{JSON.stringify(SCHEMA)}</script>
    </Helmet>
  )
}
