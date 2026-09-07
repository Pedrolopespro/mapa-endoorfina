// Peças de interface do Dashboard (seções 7-10 do mockup). Reunidas em um
// único arquivo por serem pequenas e usadas apenas dentro de
// screens/Dashboard.tsx.

import { NavLink } from 'react-router-dom'
import { cicloAtual, CICLO_LABEL, diasAteProximaRevisao, saudacao } from '../../logic/mentor'
import type { AppState } from '../../types'

export function DashboardHeader({ name, coins }: { name: string; coins: number }) {
  return (
    <div className="dashboard-header">
      <div>
        <div className="dashboard-greeting">{saudacao()}, {name}</div>
        <div className="dashboard-subgreeting">Dia a dia constrói a mudança.</div>
      </div>
      <div className="coin-badge" title="Endoorfinas">
        <span className="coin-badge-icon">●</span>
        {coins}
      </div>
    </div>
  )
}

export function JourneyProgressCard({ currentDay, totalDays }: { currentDay: number; totalDays: number }) {
  const ciclo = cicloAtual(currentDay)
  const pct = Math.min(100, Math.round((currentDay / totalDays) * 100))
  const faltam = diasAteProximaRevisao(currentDay)
  return (
    <div className="journey-progress-card">
      <div className="journey-progress-top">
        <span className="journey-progress-day">Dia {currentDay} de {totalDays}</span>
        <span className="journey-progress-ciclo">Ciclo {ciclo} · {CICLO_LABEL[ciclo]}</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="journey-progress-note">
        {faltam > 0 ? `Faltam ${faltam} dias para a próxima revisão de ciclo.` : 'Revisão de ciclo hoje.'}
      </div>
    </div>
  )
}

export function TodayActionCard({
  action,
  moment,
  duration,
  status,
  onCheckin,
}: {
  action: string | null
  moment: string | null
  duration: string | null
  status: AppState['todayStatus']
  onCheckin: () => void
}) {
  const done = status === 'concluido'
  return (
    <div className={`today-action-card ${done ? 'today-action-card-done' : ''}`}>
      <div className="today-action-label">Ação de hoje</div>
      <div className="today-action-text">{action ?? 'Sem ação definida'}</div>
      <div className="today-action-meta">{moment} · {duration}</div>
      {done ? (
        <div className="today-action-done-badge">✓ Feito hoje</div>
      ) : (
        <button type="button" className="btn btn-primary today-action-btn" onClick={onCheckin}>
          Fazer check-in
        </button>
      )}
    </div>
  )
}

export function RewardCoinCard({ coins, rewardName }: { coins: number; rewardName: string | null }) {
  return (
    <div className="reward-coin-card">
      <div className="reward-coin-icon">●</div>
      <div>
        <div className="reward-coin-title">{coins} {rewardName ?? 'Endoorfinas'}</div>
        <div className="reward-coin-sub">Suas Endoorfinas abrem o Mundo Endoorfina quando os 45 dias terminam.</div>
      </div>
    </div>
  )
}

export function JourneyStats({ state }: { state: AppState }) {
  const concluidos = state.checkins.filter((c) => c.resultado !== 'nao_consegui').length
  const sequenciaAtual = (() => {
    let streak = 0
    for (let i = state.checkins.length - 1; i >= 0; i--) {
      if (state.checkins[i].resultado === 'nao_consegui') break
      streak++
    }
    return streak
  })()
  return (
    <div className="stat-row">
      <div className="stat">
        <div className="stat-value">{concluidos}</div>
        <div className="stat-label">Dias concluídos</div>
      </div>
      <div className="stat">
        <div className="stat-value">{sequenciaAtual}</div>
        <div className="stat-label">Sequência atual</div>
      </div>
      <div className="stat">
        <div className="stat-value">{state.totalDays - state.currentDay}</div>
        <div className="stat-label">Dias restantes</div>
      </div>
    </div>
  )
}

const TABS = [
  { to: '/dashboard', label: 'Hoje', icon: '●' },
  { to: '/jornada', label: 'Jornada', icon: '◆' },
  { to: '/conquistas', label: 'Conquistas', icon: '★' },
  { to: '/perfil', label: 'Perfil', icon: '○' },
]

export function BottomNavigation() {
  return (
    <nav className="bottom-nav">
      {TABS.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          className={({ isActive }) => `bottom-nav-item ${isActive ? 'bottom-nav-item-active' : ''}`}
        >
          <span className="bottom-nav-icon">{tab.icon}</span>
          <span className="bottom-nav-label">{tab.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
