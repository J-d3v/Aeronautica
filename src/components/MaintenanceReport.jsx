import { stations, ndtMethods, materialsUsed, conclusions, aircraftInfo, severityConfig } from '../data'

function TableHeader({ cols }) {
  return (
    <thead>
      <tr className="border-b border-slate-600 bg-slate-800/50">
        {cols.map((col) => (
          <th
            key={col}
            className="px-3 py-2 text-left text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase whitespace-nowrap"
          >
            {col}
          </th>
        ))}
      </tr>
    </thead>
  )
}

function SectionHeader({ label }) {
  return (
    <div className="flex items-center gap-3 mb-3 mt-8 first:mt-0">
      <div className="w-1 h-5 bg-amber-400" />
      <h3 className="text-xs font-mono font-bold tracking-widest text-amber-400 uppercase">{label}</h3>
    </div>
  )
}

const totalHours = stations
  .filter((s) => s.laborHours != null)
  .reduce((sum, s) => sum + s.laborHours, 0)

export default function MaintenanceReport() {
  return (
    <section className="px-4 md:px-8 py-8 border-t border-slate-800">

      {/* Report title block */}
      <div className="border border-slate-700 rounded-sm p-4 mb-8 bg-slate-900/40 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-10">
        <div>
          <p className="text-[10px] font-mono text-slate-500 tracking-widest uppercase mb-1">Reporte técnico final</p>
          <p className="text-lg font-mono font-bold text-slate-100">REPAIR MAPPING / STRUCTURAL DAMAGE REPORT</p>
          <p className="text-xs font-mono text-slate-400 mt-0.5">{aircraftInfo.aircraft}</p>
        </div>
        <div className="sm:ml-auto grid grid-cols-2 gap-x-8 gap-y-1 text-xs font-mono">
          <span className="text-slate-500">Matrícula</span>   <span className="text-slate-200">{aircraftInfo.registration}</span>
          <span className="text-slate-500">MSN</span>         <span className="text-slate-200">{aircraftInfo.msn}</span>
          <span className="text-slate-500">OT</span>          <span className="text-slate-200">{aircraftInfo.workOrder}</span>
          <span className="text-slate-500">Inspección</span>  <span className="text-slate-200">{aircraftInfo.inspectionDate}</span>
          <span className="text-slate-500">Documento</span>   <span className="text-slate-200">{aircraftInfo.document}</span>
          <span className="text-slate-500">Cliente</span>     <span className="text-slate-200">{aircraftInfo.client}</span>
        </div>
      </div>

      {/* 1. Damage summary table */}
      <SectionHeader label="Mapa general de daños" />
      <div className="overflow-x-auto rounded-sm border border-slate-700">
        <table className="w-full border-collapse text-xs font-mono">
          <TableHeader cols={['Estación', 'Zona estructural', 'Tipo de daño', 'Severidad', 'H/H']} />
          <tbody>
            {stations.map((st) => {
              const cfg = severityConfig[st.severityLevel]
              return (
                <tr key={st.id} className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                  <td className="px-3 py-2 text-slate-200 font-bold">#{st.number}</td>
                  <td className="px-3 py-2 text-slate-300">{st.zone}</td>
                  <td className="px-3 py-2 text-slate-300">{st.damageType}</td>
                  <td className="px-3 py-2">
                    <span className={`inline-flex items-center gap-1.5 ${cfg.text}`}>
                      <span className={`w-2 h-2 rounded-full ${cfg.color}`} />
                      {st.severity}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-slate-400">
                    {st.laborHours != null ? `${st.laborHours} HH` : '—'}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* 2. Labor hours summary */}
      <SectionHeader label="Resumen de horas de mantenimiento" />
      <div className="overflow-x-auto rounded-sm border border-slate-700">
        <table className="w-full border-collapse text-xs font-mono">
          <TableHeader cols={['Item / Estación', 'Descripción', 'Horas hombre']} />
          <tbody>
            {stations
              .filter((s) => s.laborHours != null)
              .map((st) => (
                <tr key={st.id} className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                  <td className="px-3 py-2 text-slate-200 font-bold">{st.item ?? `ST-${String(st.number).padStart(3,'0')}`}</td>
                  <td className="px-3 py-2 text-slate-300">Estación #{st.number} — {st.zone}</td>
                  <td className="px-3 py-2 text-slate-200 font-bold tabular-nums">{st.laborHours.toFixed(1)}</td>
                </tr>
              ))}
            <tr className="bg-amber-400/5 border-t-2 border-amber-400/40">
              <td className="px-3 py-2 text-amber-400 font-bold" colSpan={2}>TOTAL</td>
              <td className="px-3 py-2 text-amber-400 font-bold tabular-nums">{totalHours.toFixed(1)} HH</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 3. NDT methods */}
      <SectionHeader label="Inspecciones no destructivas (NDT)" />
      <div className="overflow-x-auto rounded-sm border border-slate-700">
        <table className="w-full border-collapse text-xs font-mono">
          <TableHeader cols={['Método NDT', 'Aplicación']} />
          <tbody>
            {ndtMethods.map((row, i) => (
              <tr key={i} className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                <td className="px-3 py-2 text-slate-300">{row.method}</td>
                <td className="px-3 py-2 text-slate-400">{row.application}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 4. Materials */}
      <SectionHeader label="Materiales utilizados" />
      <div className="overflow-x-auto rounded-sm border border-slate-700">
        <table className="w-full border-collapse text-xs font-mono">
          <TableHeader cols={['Material', 'Especificación / P/N']} />
          <tbody>
            {materialsUsed.map((row, i) => (
              <tr key={i} className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors">
                <td className="px-3 py-2 text-slate-300">{row.material}</td>
                <td className="px-3 py-2 font-bold text-slate-200">{row.specification}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 5. Conclusions */}
      <SectionHeader label="Conclusiones de aeronavegabilidad" />
      <div className="border border-slate-700 rounded-sm p-4 bg-slate-900/40">
        <p className="text-xs font-mono text-slate-300 leading-relaxed">{conclusions}</p>
        <div className="mt-4 flex flex-wrap gap-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[10px] font-mono text-emerald-400 font-bold tracking-wider uppercase">
              Aeronave aeronavegable
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-400" />
            <span className="text-[10px] font-mono text-blue-400 font-bold tracking-wider uppercase">
              Todas las reparaciones aprobadas
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="text-[10px] font-mono text-amber-400 font-bold tracking-wider uppercase">
              Manual: {aircraftInfo.referenceManual}
            </span>
          </div>
        </div>
      </div>

      {/* Footer signature block */}
      <div className="mt-8 pt-4 border-t border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-6">
        {['Elaboró', 'Revisó', 'Aprobó', 'Firma / Sello OMA'].map((label) => (
          <div key={label} className="flex flex-col gap-6">
            <div className="h-8 border-b border-slate-700" />
            <p className="text-[10px] font-mono text-slate-500 text-center tracking-widest uppercase">{label}</p>
          </div>
        ))}
      </div>

      <p className="mt-6 text-center text-[10px] font-mono text-slate-700">
        OMAC-N 701 · OT 002-19 · {aircraftInfo.aircraft} · XC-OMA-001 · CONFIDENCIAL — USO INTERNO OMA
      </p>
    </section>
  )
}
