import { useEffect } from 'react'
import { severityConfig } from '../data'

function Row({ label, value }) {
  return (
    <tr className="border-b border-slate-800">
      <td className="py-1.5 pr-4 text-slate-500 text-xs font-mono whitespace-nowrap w-44">{label}</td>
      <td className="py-1.5 text-slate-200 text-xs font-mono">{value}</td>
    </tr>
  )
}

function Section({ title, children }) {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-0.5 h-4 bg-amber-400/60" />
        <h4 className="text-[10px] font-mono font-bold tracking-widest text-amber-400/80 uppercase">{title}</h4>
      </div>
      {children}
    </div>
  )
}

export default function DamageModal({ station, onClose }) {
  const cfg = severityConfig[station.severityLevel]

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  const idFields = station.identification

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-start justify-end bg-slate-950/70 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      {/* Panel */}
      <div className="relative h-full w-full max-w-xl bg-slate-900 border-l border-slate-700 overflow-y-auto shadow-2xl flex flex-col">

        {/* Header */}
        <div className={`flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-800 sticky top-0 bg-slate-900 z-10`}>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`inline-block w-2.5 h-2.5 rounded-full animate-pulse ${cfg.color}`} />
              <span className={`text-[10px] font-mono font-bold tracking-widest uppercase ${cfg.text}`}>
                Severidad {cfg.label}
              </span>
            </div>
            <h3 className="text-base font-mono font-bold text-slate-100">
              Estación #{station.number} — {station.zone}
            </h3>
            {station.item && (
              <p className="text-xs font-mono text-slate-500 mt-0.5">{station.item}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="shrink-0 mt-1 text-slate-500 hover:text-slate-200 transition-colors text-xl leading-none font-mono"
            title="Cerrar"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 flex-1">

          {/* Identification */}
          <Section title="Identificación del daño">
            <table className="w-full">
              <tbody>
                <Row label="Zona" value={idFields.zone} />
                {idFields.frame !== '—' && <Row label="Frame" value={idFields.frame} />}
                {idFields.stringer !== '—' && <Row label="Stringer" value={idFields.stringer} />}
                <Row label="Componente" value={idFields.component} />
                <Row label="Tipo de daño" value={idFields.damageType} />
                {idFields.dimensions !== '—' && <Row label="Dimensiones" value={idFields.dimensions} />}
                {idFields.maxDepth && idFields.maxDepth !== '—' && (
                  <Row label="Profundidad máx." value={idFields.maxDepth} />
                )}
                {idFields.material && idFields.material !== '—' && (
                  <Row label="Material" value={idFields.material} />
                )}
              </tbody>
            </table>
          </Section>

          {/* Structural evaluation */}
          <Section title="Evaluación estructural">
            <p className="text-xs font-mono text-slate-300 leading-relaxed border-l-2 border-slate-700 pl-3">
              {station.structuralEval}
            </p>
          </Section>

          {/* SRM Reference */}
          <Section title="Referencia SRM">
            <ul className="space-y-1">
              {station.srmRef.map((ref, i) => (
                <li key={i} className="flex items-start gap-2 text-xs font-mono text-slate-300">
                  <span className="text-amber-400/60 shrink-0">›</span>
                  {ref}
                </li>
              ))}
            </ul>
          </Section>

          {/* Corrective action */}
          <Section title="Acción correctiva">
            <ol className="space-y-1.5">
              {station.correctiveAction.map((action, i) => (
                <li key={i} className="flex items-start gap-2 text-xs font-mono text-slate-300">
                  <span className={`shrink-0 font-bold ${cfg.text}`}>{String(i + 1).padStart(2, '0')}.</span>
                  {action}
                </li>
              ))}
            </ol>
          </Section>

          {/* Final status */}
          <Section title="Estado final">
            <table className="w-full">
              <tbody>
                <Row label="Condición estructural" value={station.finalStatus.structuralCondition} />
                <Row label="Tipo de reparación" value={station.finalStatus.repair} />
                <Row label="Inspección final" value={station.finalStatus.finalInspection} />
                {station.laborHours && (
                  <Row label="Horas hombre" value={`${station.laborHours} HH`} />
                )}
              </tbody>
            </table>
          </Section>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-950/50">
          <p className="text-[10px] font-mono text-slate-600">
            OT {'{'}002-19{'}'} · OMAC-N 701 · Inspección: 09/12/2019
          </p>
        </div>
      </div>
    </div>
  )
}
