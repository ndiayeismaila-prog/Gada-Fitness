import { getOpenStatus } from '../data/horaires'

export default function HorairesIndicator({ className = '' }) {
  const { isOpen, label } = getOpenStatus()

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span
        className={`w-2 h-2 rounded-full flex-shrink-0 ${
          isOpen ? 'bg-green-400 animate-pulse-dot' : 'bg-red-500'
        }`}
      />
      <span className="font-sans text-xs text-blanc/60 tracking-wide">{label}</span>
    </div>
  )
}
