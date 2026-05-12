import { useState } from 'react'
import { aircraftInfo } from './data'
import DamageMap from './components/DamageMap'
import DamageModal from './components/DamageModal'
import MaintenanceReport from './components/MaintenanceReport'

function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur-sm sticky top-0 z-40">
      <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
        {/* Logo mark */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-8 h-8 border border-amber-400/50 flex items-center justify-center rounded-sm">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 9 L9 2 L16 9" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M2 9 L9 16 L16 9" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
              <circle cx="9" cy="9" r="2" fill="#f59e0b" />
            </svg>
          </div>
          <div>
            <p className="text-[10px] font-mono text-slate-500 tracking-widest uppercase leading-tight">OMA · Structural</p>
            <p className="text-xs font-mono font-bold text-slate-200 leading-tight">Repair Mapping Dashboard</p>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden sm:block w-px h-8 bg-slate-700" />

        {/* Aircraft info pills */}
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {[
            ['Aeronave', aircraftInfo.aircraft],
            ['Matrícula', aircraftInfo.registration],
            ['OT', aircraftInfo.workOrder],
            ['Inspección', aircraftInfo.inspectionDate],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center gap-1.5">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">{label}:</span>
              <span className="text-[10px] font-mono text-slate-300 font-bold">{value}</span>
            </div>
          ))}
        </div>

        {/* Status badge */}
        <div className="sm:ml-auto flex items-center gap-2 shrink-0">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-mono text-emerald-400 font-bold tracking-widest uppercase">
            Aeronavegable
          </span>
        </div>
      </div>
    </header>
  )
}

export default function App() {
  const [selectedStation, setSelectedStation] = useState(null)

  const handleSelectStation = (station) => {
    setSelectedStation((prev) => (prev?.id === station?.id ? null : station))
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300">
      <Header />

      <main className="max-w-screen-xl mx-auto">
        <DamageMap
          selectedStation={selectedStation}
          onSelectStation={handleSelectStation}
        />
        <MaintenanceReport />
      </main>

      {selectedStation && (
        <DamageModal
          station={selectedStation}
          onClose={() => setSelectedStation(null)}
        />
      )}

      {/* Subtle scanline overlay for industrial feel */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.025]"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 4px)',
        }}
      />
    </div>
  )
}
