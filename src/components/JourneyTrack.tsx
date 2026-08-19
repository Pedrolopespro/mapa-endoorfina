import type { AppState } from '../types'
import { getCicloAtual, getProgressStats } from '../logic/journey'

interface Props {
  state: AppState
  /** Versão de uma linha só — usada no topo da tela Hoje ("Dia 7 de 45 ·
   * Ciclo 1"), conforme a estrutura sugerida da seção 6. */
  compact?: boolean
}

const CICLO_LABEL: Record<1 | 2 | 3, string> = {
  1: 'Consciência e início',
  2: 'Substituição e consistência',
  3: 'Consolidação e continuidade',
}

export function JourneyTrack({ state, compact = false }: Props) {
  const stats = getProgressStats(state)
  const ciclo = getCicloAtual(stats.diaAtual)

  if (compact) {
    return (
      <div className="journey-compact-label-solo">
        Dia {stats.diaAtual} de 45 · Ciclo {ciclo}
      </div>
    )
  }

  return (
    <div className="journey">
      <div className="journey-header">
        <span>Dia {stats.diaAtual} de 45</span>
        <span>{stats.percentual}%</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${stats.percentual}%` }} />
      </div>

      <div className="ciclos-row">
        {[1, 2, 3].map((c) => (
          <div
            key={c}
            className={
              'ciclo-chip' +
              (c === ciclo ? ' ciclo-chip-atual' : c < ciclo ? ' ciclo-chip-feito' : '')
            }
          >
            <div className="ciclo-chip-num">Ciclo {c}</div>
            <div className="ciclo-chip-label">{CICLO_LABEL[c as 1 | 2 | 3]}</div>
          </div>
        ))}
      </div>

      <div className="stat-row stat-row-small">
        <div className="stat">
          <div className="stat-value">{stats.cumpridos}</div>
          <div className="stat-label">cumpridos</div>
        </div>
        <div className="stat">
          <div className="stat-value">{stats.parciais}</div>
          <div className="stat-label">parciais</div>
        </div>
        <div className="stat">
          <div className="stat-value">{stats.naoCumpridos}</div>
          <div className="stat-label">não cumpridos</div>
        </div>
        <div className="stat">
          <div className="stat-value">{stats.semRegistro}</div>
          <div className="stat-label">sem registro</div>
        </div>
      </div>
    </div>
  )
}
