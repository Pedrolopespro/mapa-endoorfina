// Aba "Conquistas" — vitrine de Endoorfinas e um teaser do Mundo Endoorfina.
// Propositalmente simples: o objetivo aqui é gerar antecipação para o
// upsell, não construir a loja/comunidade em si (ver avaliação de
// viabilidade feita antes desta etapa).

import { useAppState } from '../state/AppStateContext'
import { BottomNavigation } from '../components/dashboard/DashboardUI'

export function Conquistas() {
  const { state } = useAppState()

  return (
    <div className="dashboard-screen">
      <div className="jornada-title">Conquistas</div>
      <div className="jornada-subtitle">{state.coins} {state.journey.rewardName ?? 'Endoorfinas'} acumuladas</div>

      <div className="reward-coin-card">
        <div className="reward-coin-icon">●</div>
        <div>
          <div className="reward-coin-title">{state.coins} Endoorfinas</div>
          <div className="reward-coin-sub">
            Guarde suas Endoorfinas. Quando os 45 dias terminarem, elas abrem sua entrada no Mundo Endoorfina.
          </div>
        </div>
      </div>

      <div className="upsell-teaser">
        <div className="upsell-teaser-title">O que vem depois dos 45 dias</div>
        <div className="upsell-teaser-body">
          Trilhas guiadas, comunidade e acompanhamento contínuo — feito para quem já provou que consegue manter um
          hábito. Em breve.
        </div>
      </div>

      <BottomNavigation />
    </div>
  )
}
