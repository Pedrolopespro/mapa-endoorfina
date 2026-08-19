import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { WELCOME_BONUS_COINS } from '../logic/checkIn'

/**
 * A resposta direta ao ponto mais importante da auditoria: o usuário
 * precisa sentir uma conquista antes de sair do onboarding, não só depois
 * de dias de uso. Esta tela existe só pra isso.
 */
export function FirstWin() {
  const { state, patch } = useAppState()
  const navigate = useNavigate()

  useEffect(() => {
    if (!state.welcomeBonusGiven) {
      patch({ coins: state.coins + WELCOME_BONUS_COINS, welcomeBonusGiven: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!state.loop) return null

  return (
    <div className="screen">
      <div className="kicker">Primeira conquista</div>
      <h1>Pronto. Você já começou.</h1>

      <div className="summary-card">
        Quando <strong>{state.loop.deixa}</strong>, você vai{' '}
        <strong>{state.loop.novaRotina}</strong>.
      </div>

      <div className="celebration-card">
        <div className="celebration-medal">hábito criado</div>
        <div className="celebration-coins">+{WELCOME_BONUS_COINS} Endoorfina Coins de boas-vindas</div>
      </div>

      <div className="actions">
        <button type="button" className="btn btn-primary" onClick={() => navigate('/home')}>
          Ir para minha jornada
        </button>
      </div>
    </div>
  )
}
