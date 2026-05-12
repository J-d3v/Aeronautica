import { severityConfig } from '../data'

export default function DamageMarker({ station, isSelected, onClick }) {
  const cfg = severityConfig[station.severityLevel]

  return (
    <button
      onClick={() => onClick(station)}
      className="absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none"
      style={{ left: `${station.position.x}%`, top: `${station.position.y}%` }}
      title={`Estación #${station.number} — ${station.zone}`}
    >
      {/* Pulse ring */}
      <span
        className={`absolute inset-0 rounded-full animate-ping opacity-60 ${cfg.color}`}
        style={{ animationDuration: '2s' }}
      />

      {/* Outer ring */}
      <span
        className={`
          relative flex items-center justify-center w-8 h-8 rounded-full
          ring-2 ${cfg.ring}
          ${cfg.color} bg-opacity-20 backdrop-blur-sm
          transition-transform duration-150
          ${isSelected ? 'scale-125 ring-4' : 'group-hover:scale-110'}
        `}
        style={{ backgroundColor: cfg.glow + '33' }}
      >
        <span
          className={`w-3 h-3 rounded-full ${cfg.color} ${isSelected ? 'scale-125' : ''}`}
        />
      </span>

      {/* Label below marker */}
      <span
        className={`
          absolute top-full left-1/2 -translate-x-1/2 mt-1
          text-[10px] font-mono font-bold whitespace-nowrap
          bg-slate-950/90 border px-1 rounded
          ${cfg.text} border-current
          opacity-0 group-hover:opacity-100 transition-opacity duration-150
        `}
      >
        #{station.number}
      </span>
    </button>
  )
}
