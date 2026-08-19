import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { HABIT_TEMPLATES } from '../data/habitTemplates'

/**
 * Substitui o antigo onboarding de 6 telas. Escolher um card aqui já
 * preenche deixa, nova rotina e recompensa (smart defaults) — o usuário
 * chega na primeira conquista em menos de um minuto. "Rotina atual" nem é
 * perguntada: vira sugestão silenciosa, editável depois no Mapa de Mudança
 * de Hábitos.
 */
export function HabitPicker() {
  const { patch } = useAppState()
  const navigate = useNavigate()

  function pickTemplate(templateId: string) {
    const template = HABIT_TEMPLATES.find((t) => t.id === templateId)
    if (!template) return
    patch({
      habit: template.habito,
      loop: {
        deixa: template.deixa,
        rotinaAtual: template.rotinaAtualSugestao,
        novaRotina: template.novaRotina,
        recompensa: template.recompensa,
      },
    })
    navigate('/conquista')
  }

  return (
    <div className="screen">
      <div className="kicker">Endoorfina 45</div>
      <h1>Qual hábito você quer construir primeiro?</h1>
      <p className="lead">Escolha um ponto de partida — dá pra ajustar tudo depois.</p>

      <div className="template-list">
        {HABIT_TEMPLATES.map((t) => (
          <button
            key={t.id}
            type="button"
            className="template-card"
            onClick={() => pickTemplate(t.id)}
          >
            <div className="template-card-habit">{t.habito}</div>
            <div className="template-card-arrow">vira</div>
            <div className="template-card-routine">{t.novaRotina}</div>
          </button>
        ))}
      </div>

      <div className="actions">
        <button type="button" className="link-button" onClick={() => navigate('/loop')}>
          Prefiro montar do zero
        </button>
      </div>
    </div>
  )
}
