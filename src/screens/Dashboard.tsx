// Tela "Hoje" do dashboard (seções 7-10 do mockup) — o que a pessoa vê
// todo dia depois de terminar a conversa com o Mentor.

import { useState } from 'react'
import { useAppState } from '../state/AppStateContext'
import {
  BottomNavigation,
  DashboardHeader,
  JourneyProgressCard,
  JourneyStats,
  RewardCoinCard,
  TodayActionCard,
} from '../components/dashboard/DashboardUI'
import { DailyCheckinSheet } from '../components/dashboard/DailyCheckinSheet'
import { CompactDeclarationCard, DailyDeclarationModal } from '../components/dashboard/DeclarationRitual'
import { VideoPlaceholder } from '../components/shared/VideoPlaceholder'
import type { CheckInResultado } from '../types'

// Recompensa variável (seção 10): entre 5 e 15 Endoorfinas por check-in,
// sempre um pouco mais quando o dia é 100% cumprido — reforço não
// previsível, mas nunca vazio, mesmo em "parcial" ou "não consegui".
function coinsFor(resultado: CheckInResultado): number {
  const base = resultado === 'consegui' ? 10 : resultado === 'parcial' ? 6 : 3
  return base + Math.floor(Math.random() * 5)
}

export function Dashboard() {
  const { state, patch } = useAppState()
  const [sheetOpen, setSheetOpen] = useState(false)
  const j = state.journey

  function handleCheckin(resultado: CheckInResultado) {
    const ganhos = coinsFor(resultado)
    patch({
      checkins: [...state.checkins, { dia: state.currentDay, resultado }],
      coins: state.coins + ganhos,
      todayStatus: 'concluido',
    })
    setSheetOpen(false)
  }

  return (
    <div className="dashboard-screen">
      {!state.dailyDeclarationCompleted && j.declaration && (
        <DailyDeclarationModal
          journey={j}
          currentDay={state.currentDay}
          onDismiss={() => patch({ dailyDeclarationCompleted: true })}
        />
      )}

      <DashboardHeader name={j.name} coins={state.coins} />

      <div className="dashboard-founder-card">
        <VideoPlaceholder label="Mensagem do fundador" compact />
      </div>

      <JourneyProgressCard currentDay={state.currentDay} totalDays={state.totalDays} />

      <TodayActionCard
        action={j.action}
        moment={j.moment}
        duration={j.duration}
        status={state.todayStatus}
        onCheckin={() => setSheetOpen(true)}
      />

      <RewardCoinCard coins={state.coins} rewardName={j.rewardName} />

      <JourneyStats state={state} />

      <CompactDeclarationCard journey={j} />

      {sheetOpen && <DailyCheckinSheet onSelect={handleCheckin} onClose={() => setSheetOpen(false)} />}

      <BottomNavigation />
    </div>
  )
}
