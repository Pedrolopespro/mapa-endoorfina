import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { ChipSelector } from '../components/ChipSelector'
import { HABITO_CHIPS } from '../data/chips'

export function Onboarding() {
  const { state, patch } = useAppState()
  const navigate = useNavigate()

  const canContinue = (state.habit ?? '').trim().length > 0

  return (
    <div className="screen">
      <div className="kicker">Bem-vindo(a) ao Endoorfina 45</div>
      <h1>Qual hábito você quer mudar?</h1>
      <p className="lead">
        Nos próximos 45 dias você vai trocar um comportamento por outro, em
        etapas de 15 dias. Comece escolhendo o que mais pesa hoje.
      </p>

      <ChipSelector
        label=""
        options={HABITO_CHIPS}
        value={state.habit ?? ''}
        onChange={(v) => patch({ habit: v })}
      />

      <div className="actions">
        <button
          type="button"
          className="btn btn-primary"
          disabled={!canContinue}
          onClick={() => navigate('/loop')}
        >
          Continuar
        </button>
      </div>
    </div>
  )
}
