import { useState } from 'react'
import TopBar from '../components/TopBar'
import Modal from '../components/Modal'
import { modules } from '../data/mockData'

export default function Settings({ language, onLanguageChange, theme, onToggleTheme }) {
  const [activeModule, setActiveModule] = useState(null)

  return (
    <section className="space-y-10">
      <TopBar
        title="Configuración"
        subtitle="Módulos y límites"
        language={language}
        onLanguageChange={onLanguageChange}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />

      <div className="grid gap-6 md:grid-cols-2">
        {modules.map((module) => (
          <div key={module.id} className="neon-card p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-lg font-semibold text-white">{module.name}</p>
                <p className="mt-1 text-xs text-slate-400">{module.description}</p>
                <p className="mt-2 text-xs text-slate-500">v{module.version}</p>
              </div>
              <span
                className={`rounded-full border px-3 py-1 text-xs ${
                  module.status === 'enabled'
                    ? 'border-neon-cyan/60 text-neon-cyan'
                    : 'border-slate-600 text-slate-400'
                }`}
              >
                {module.status === 'enabled' ? 'Activo' : 'Inactivo'}
              </span>
            </div>
            <div className="mt-6 flex gap-3">
              <button className="flat-button">{module.status === 'enabled' ? 'Desactivar' : 'Activar'}</button>
              <button className="flat-button flat-button-magenta" onClick={() => setActiveModule(module)}>
                Editar config
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={Boolean(activeModule)}
        onClose={() => setActiveModule(null)}
        title={activeModule ? `Configurar ${activeModule.name}` : 'Configurar módulo'}
      >
        <div className="space-y-4">
          <div>
            <label className="text-xs uppercase text-slate-400">Modelo</label>
            <select className="mt-2 w-full rounded-xl border border-neon-magenta/40 bg-ink-900/80 px-3 py-2 text-sm text-white">
              <option>gpt-4o-mini</option>
              <option>gpt-4o</option>
              <option>gpt-3.5-turbo</option>
            </select>
          </div>
          <div>
            <label className="text-xs uppercase text-slate-400">Temperatura</label>
            <input
              type="range"
              min="0"
              max="2"
              step="0.1"
              defaultValue="0.7"
              className="mt-2 w-full"
            />
          </div>
          <div>
            <label className="text-xs uppercase text-slate-400">Max tokens</label>
            <input
              type="number"
              defaultValue="2000"
              className="mt-2 w-full rounded-xl border border-neon-magenta/40 bg-ink-900/80 px-3 py-2 text-sm text-white"
            />
          </div>
          <button className="flat-button flat-button-magenta w-full">Guardar cambios</button>
        </div>
      </Modal>
    </section>
  )
}
