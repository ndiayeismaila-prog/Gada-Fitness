export const HORAIRES_DISPLAY = [
  { label: 'Lundi — Vendredi', value: '7h — 21h30' },
  { label: 'Samedi', value: '8h30 — 19h' },
  { label: 'Dimanche', value: '8h30 — 18h' },
]

// { dayOfWeek (0=dim): { open: 'H:MM', close: 'H:MM' } }
const SCHEDULE = {
  0: { open: '8:30', close: '18:00' },
  1: { open: '7:00', close: '21:30' },
  2: { open: '7:00', close: '21:30' },
  3: { open: '7:00', close: '21:30' },
  4: { open: '7:00', close: '21:30' },
  5: { open: '7:00', close: '21:30' },
  6: { open: '8:30', close: '19:00' },
}

function toMinutes(timeStr) {
  const [h, m] = timeStr.split(':').map(Number)
  return h * 60 + (m || 0)
}

export function getOpenStatus() {
  const now = new Date()
  const day = now.getDay()
  const currentMinutes = now.getHours() * 60 + now.getMinutes()

  const schedule = SCHEDULE[day]
  if (!schedule) return { isOpen: false, label: 'Fermé' }

  const openMin = toMinutes(schedule.open)
  const closeMin = toMinutes(schedule.close)

  if (currentMinutes >= openMin && currentMinutes < closeMin) {
    const [h, m] = schedule.close.split(':')
    const label = m && m !== '00' ? `Ouvert jusqu'à ${h}h${m}` : `Ouvert jusqu'à ${h}h`
    return { isOpen: true, label }
  }

  return { isOpen: false, label: 'Fermé' }
}
