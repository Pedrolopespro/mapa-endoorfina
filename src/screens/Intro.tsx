import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { StepDots } from '../components/StepDots'

/**
 * "Regras do jogo" — resolve a confusão de o usuário nunca saber, antes de
 * configurar nada, que existem 45 dias / 3 etapas / medalhas / coins.
 * Curto e pulável de propósito: o objetivo é criar expectativa, não
 * ensinar — não é onde a decisão de uso deveria travar.
 */
const CARDS = [
  {
    title: '45 dias, 3 etapas',
    body: 'Você vai construir um novo hábito aos poucos, em 3 etapas de 15 dias cada.',
  },
  {
    title: 'Medalhas e coins',
    body: 'A cada etapa concluída, você ganha uma medalha e Endoorfina Coins.',
  },
  {
    title: 'Um universo te espera',
    body: 'No dia 45, tem uma medalha final e um gostinho do que vem depois no Mundo Endoorfina.',
  },
]

export function Intro() {
  const [step, setStep] = useState(0)
  const navigate = useNavigate()
  const isLast = step === CARDS.length - 1

  return (
    <div className="screen">
      <div className="intro-skip">
        <button type="button" className="link-button" onClick={() => navigate('/onboarding')}>
          Pular
        </button>
      </div>

      <StepDots total={CARDS.length} current={step} />

      <div className="kicker">Endoorfina 45</div>
      <h1>{CARDS[step].title}</h1>
      <p className="lead">{CARDS[step].body}</p>

      <div className="actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => (isLast ? navigate('/onboarding') : setStep((s) => s + 1))}
        >
          {isLast ? 'Vamos começar' : 'Próximo'}
        </button>
      </div>
    </div>
  )
}
