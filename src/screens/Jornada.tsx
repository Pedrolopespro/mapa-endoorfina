// Aba "Jornada" da navegação inferior — visão dos 3 ciclos de 15 dias e
// dos marcos alcançados. Reaproveita o nome do arquivo da versão anterior,
// mas o conteúdo foi totalmente refeito para o modelo de dados do mockup
// Mentor + Dashboard.

import { useAppState } from '../state/AppStateContext'
import { BottomNavigation } from '../components/dashboard/DashboardUI'
import { CompactDeclarationCard } from '../components/dashboard/DeclarationRitual'
import { cicloAtual, CICLO_LABEL } from '../logic/mentor'

const MILESTONES = [
  { day: 7, label: '1 semana' },
  { day: 15, label: 'Fim do Ciclo 1' },
  { day: 30, label: 'Fim do Ciclo 2' },
  { day: 45, label: 'Jornada completa' },
]

export function Jornada() {
  const { state } = useAppState()
  const cicloDaVez = cicloAtual(state.currentDay)

  return (
    <div className="dashboard-screen">
      <div className="jornada-title">Sua jornada</div>
      <div className="jornada-subtitle">Dia {state.currentDay} de {state.totalDays}</div>

      <div className="ciclos-row">
        {[1, 2, 3].map((ciclo) => (
          <div
            key={ciclo}
            className={`ciclo-chip ${ciclo < cicloDaVez ? 'ciclo-chip-feito' : ''} ${ciclo === cicloDaVez ? 'ciclo-chip-atual' : ''}`}
          >
            <div className="ciclo-chip-num">Ciclo {ciclo}</div>
            <div>{CICLO_LABEL[ciclo as 1 | 2 | 3]}</div>
          </div>
        ))}
      </div>

      <div className="milestones">
        {MILESTONES.map((m) => (
          <span key={m.day} className={`milestone ${state.currentDay >= m.day ? 'milestone-achieved' : ''}`}>
            {m.label}
          </span>
        ))}
      </div>

      <div className="jornada-history-title">Check-ins recentes</div>
      <div className="jornada-history">
        {state.checkins.length === 0 && <div className="hint">Nenhum check-in ainda.</div>}
        {[...state.checkins].reverse().slice(0, 10).map((c) => (
          <div key={c.dia} className="jornada-history-row">
            <span>Dia {c.dia}</span>
            <span className={`checkin-tag checkin-tag-${c.resultado}`}>
              {c.resultado === 'consegui' ? 'Consegui' : c.resultado === 'parcial' ? 'Parcial' : 'Não consegui'}
            </span>
          </div>
        ))}
      </div>

      <CompactDeclarationCard journey={state.journey} />

      <BottomNavigation />
    </div>
  )
}
