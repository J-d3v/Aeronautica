import { useState, useRef, useCallback } from 'react'
import blueprintSrc from '../assets/c54-blueprint.jpeg'
import { stations, severityConfig } from '../data'
import DamageMarker from './DamageMarker'

const LEGEND = [
  { level: 1, label: 'Menor' },
  { level: 2, label: 'Moderada' },
  { level: 3, label: 'Mayor' },
]

export default function DamageMap({ selectedStation, onSelectStation }) {
  const [calibrating, setCalibrating] = useState(false)
  const [cursor, setCursor] = useState(null)
  const [pinned, setPinned] = useState(null)
  const imgRef = useRef(null)

  const toPercent = useCallback((e) => {
    const rect = imgRef.current.getBoundingClientRect()
    const x = (((e.clientX - rect.left) / rect.width) * 100).toFixed(1)
    const y = (((e.clientY - rect.top) / rect.height) * 100).toFixed(1)
    return { x, y }
  }, [])

  const handleMouseMove = useCallback((e) => {
    if (!calibrating) return
    setCursor(toPercent(e))
  }, [calibrating, toPercent])

  const handleClick = useCallback((e) => {
    if (!calibrating) return
    e.stopPropagation()
    const pos = toPercent(e)
    setPinned(pos)
    console.info(`[Calibración] x: ${pos.x}, y: ${pos.y}  → pega esto en data.js`)
  }, [calibrating, toPercent])

  return (
    <section className="px-4 md:px-8 py-6">
      {/* Section header */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-1 h-6 bg-amber-400" />
          <h2 className="text-sm font-mono font-bold tracking-widest text-amber-400 uppercase">
            Mapa de Daños — Repair Mapping
          </h2>
        </div>

        {/* Calibration toggle */}
        <button
          onClick={() => { setCalibrating(c => !c); setPinned(null) }}
          className={`
            text-[10px] font-mono px-2 py-1 rounded border transition-all
            ${calibrating
              ? 'bg-amber-400 border-amber-400 text-slate-950 font-bold'
              : 'border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-300'}
          `}
        >
          {calibrating ? '✕ Salir calibración' : '⊕ Calibrar marcadores'}
        </button>
      </div>

      {calibrating && (
        <div className="mb-3 px-3 py-2 border border-amber-400/30 rounded bg-amber-400/5 text-[11px] font-mono text-amber-300">
          Modo calibración activo — mueve el cursor sobre el avión para ver coordenadas.
          Haz <strong>clic</strong> en la zona exacta del daño para fijar el punto (se imprime en consola).
          Luego pega <code className="bg-slate-800 px-1 rounded">x</code> / <code className="bg-slate-800 px-1 rounded">y</code> en <code className="bg-slate-800 px-1 rounded">src/data.js</code>.
        </div>
      )}

      {/* Map container */}
      <div className="relative border border-slate-700 rounded-sm overflow-hidden bg-slate-950">
        <div
          className={`relative w-full ${calibrating ? 'cursor-crosshair' : ''}`}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => calibrating && setCursor(null)}
          onClick={handleClick}
        >
          <img
            ref={imgRef}
            src={blueprintSrc}
            alt="Douglas C-54 Skymaster"
            className="w-full block select-none"
            draggable={false}
          />

          {/* Semi-dark tint */}
          <div className="absolute inset-0 bg-slate-950/30 pointer-events-none" />

          {/* Dashed station reference lines */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {stations.map((st) => (
              <line
                key={st.id}
                x1={st.position.x} y1="38"
                x2={st.position.x} y2="72"
                stroke={severityConfig[st.severityLevel].glow}
                strokeWidth="0.15"
                strokeDasharray="0.6,0.6"
                opacity="0.5"
              />
            ))}
          </svg>

          {/* Damage markers — hidden while calibrating so they don't block clicks */}
          {!calibrating && stations.map((st) => (
            <DamageMarker
              key={st.id}
              station={st}
              isSelected={selectedStation?.id === st.id}
              onClick={onSelectStation}
            />
          ))}

          {/* STA# text labels */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {stations.map((st) => (
              <text
                key={st.id}
                x={st.position.x}
                y={st.position.y + 7}
                textAnchor="middle"
                fontSize="1.8"
                fontFamily="monospace"
                fill={severityConfig[st.severityLevel].glow}
                opacity="0.75"
              >
                STA#{st.number}
              </text>
            ))}
          </svg>

          {/* ── Calibration overlay ── */}
          {calibrating && (
            <>
              {/* Live crosshair following cursor */}
              {cursor && (
                <>
                  <div
                    className="absolute top-0 bottom-0 w-px bg-amber-400/50 pointer-events-none"
                    style={{ left: `${cursor.x}%` }}
                  />
                  <div
                    className="absolute left-0 right-0 h-px bg-amber-400/50 pointer-events-none"
                    style={{ top: `${cursor.y}%` }}
                  />
                  <div
                    className="absolute bg-slate-950/90 border border-amber-400 text-amber-300 font-mono text-[10px] px-1.5 py-0.5 rounded pointer-events-none whitespace-nowrap"
                    style={{ left: `${cursor.x}%`, top: `${cursor.y}%`, transform: 'translate(6px, 6px)' }}
                  >
                    x: {cursor.x} · y: {cursor.y}
                  </div>
                </>
              )}

              {/* Pinned point after click */}
              {pinned && (
                <>
                  <div
                    className="absolute w-4 h-4 rounded-full border-2 border-amber-400 bg-amber-400/20 pointer-events-none -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${pinned.x}%`, top: `${pinned.y}%` }}
                  />
                  <div
                    className="absolute bg-amber-400 text-slate-950 font-mono text-[10px] font-bold px-1.5 py-0.5 rounded pointer-events-none whitespace-nowrap"
                    style={{ left: `${pinned.x}%`, top: `${pinned.y}%`, transform: 'translate(10px, -18px)' }}
                  >
                    ✓ x:{pinned.x} y:{pinned.y}
                  </div>
                </>
              )}

              {/* Current station positions overlay for reference */}
              {stations.map((st) => {
                const cfg = severityConfig[st.severityLevel]
                return (
                  <div
                    key={st.id}
                    className={`absolute pointer-events-none -translate-x-1/2 -translate-y-1/2`}
                    style={{ left: `${st.position.x}%`, top: `${st.position.y}%` }}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 opacity-60 ${cfg.ring}`}
                         style={{ borderColor: cfg.glow }} />
                    <span
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-1 text-[9px] font-mono whitespace-nowrap"
                      style={{ color: cfg.glow }}
                    >
                      #{st.number}
                    </span>
                  </div>
                )
              })}
            </>
          )}
        </div>
      </div>

      {/* Legend + station chips */}
      <div className="mt-4 flex flex-wrap gap-6 items-start">
        <div className="flex items-center gap-4">
          {LEGEND.map(({ level, label }) => {
            const cfg = severityConfig[level]
            return (
              <div key={level} className="flex items-center gap-1.5">
                <span className={`w-3 h-3 rounded-full ${cfg.color}`} />
                <span className="text-xs font-mono text-slate-400">{label}</span>
              </div>
            )
          })}
          <span className="text-xs font-mono text-slate-600">— Clic en marcador para ver detalle</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {stations.map((st) => {
            const cfg = severityConfig[st.severityLevel]
            const isActive = selectedStation?.id === st.id
            return (
              <button
                key={st.id}
                onClick={() => !calibrating && onSelectStation(isActive ? null : st)}
                className={`
                  px-2 py-1 rounded border font-mono text-xs transition-all duration-150
                  ${isActive
                    ? `${cfg.color} border-transparent text-slate-950 font-bold`
                    : `bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500`
                  }
                `}
              >
                <span className={`${isActive ? '' : cfg.text}`}>●</span>{' '}
                #{st.number} {st.zone}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
