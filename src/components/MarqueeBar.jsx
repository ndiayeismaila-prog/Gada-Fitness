const ITEMS = [
  '+35 COURS PAR SEMAINE', '✦',
  'PILATES · YOGA · ZUMBA', '✦',
  'COACHS DIPLÔMÉS D\'ÉTAT', '✦',
  'SANS ENGAGEMENT', '✦',
  'TOUS NIVEAUX', '✦',
  'PARIS 18ÈME · MONTMARTRE', '✦',
  'ÉQUIPEMENTS TECHNOGYM', '✦',
  'APPROCHE INDIVIDUELLE', '✦',
]

// Dupliquer pour boucle seamless (animation translateX -50%)
const TRACK = [...ITEMS, ...ITEMS]

export default function MarqueeBar() {
  return (
    <div className="bg-energie py-3 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {TRACK.map((item, i) => (
          <span
            key={i}
            className={`font-display text-[10px] md:text-sm tracking-[0.15em] md:tracking-[0.2em] mx-3 md:mx-4 ${
              item === '✦' ? 'text-blanc/40' : 'text-blanc/90'
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
