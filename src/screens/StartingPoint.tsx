import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { StepDots } from '../components/StepDots'
import { track } from '../logic/events'

/** Tela 5 — Ponto de partida. As perguntas mudam conforme criar ou reduzir
 * um comportamento (ver especificação, Tela 5). */
const QUESTOES_CRIAR = [
  { key: 'freq', text: 'Quantas vezes por semana você já faz isso?' },
  { key: 'horario', text: 'Em qual horário seria mais fácil começar?' },
  { key: 'tempo', text: 'Quanto tempo você consegue dedicar?' },
  { key: 'impeditivo', text: 'O que costuma impedir você?' },
]

const QUESTOES_REDUZIR = [
  { key: 'freq', text: 'Com que frequência isso acontece?' },
  { key: 'quantidade', text: 'Qual é a quantidade ou duração média?' },
  { key: 'horario', text: 'Em qual horário costuma acontecer?' },
  { key: 'ondeComQuem', text: 'Onde e com quem normalmente acontece?' },
]

export function StartingPoint() {
  const { state, patch } = useAppState()
  const navigate = useNavigate()
  const questoes = state.categoria === 'reduzir' ? QUESTOES_REDUZIR : QUESTOES_CRIAR

  const [step, setStep] = useState(0)
  const [respostas, setRespostas] = useState<Record<string, string>>(state.pontoPartidaRespostas)
  const isResumo = step === questoes.length

  const resumoSugerido = useMemo(() => {
    if (state.categoria === 'reduzir') {
      return `Seu ponto de partida: isso acontece ${respostas.freq || '—'}, geralmente ${respostas.horario || '—'}.`
    }
    return `Seu ponto de partida: você realiza essa atividade ${respostas.freq || '—'}, geralmente ${respostas.horario || '—'}.`
  }, [respostas, state.categoria])

  const [resumo, setResumo] = useState(state.pontoPartidaResumo || resumoSugerido)

  const q = !isResumo ? questoes[step] : null
  const canContinue = !q || (respostas[q.key] ?? '').trim().length > 0

  function advance() {
    if (isResumo) {
      patch({ pontoPartidaRespostas: respostas, pontoPartidaResumo: resumo })
      navigate('/ciclo')
      return
    }
    if (step === questoes.length - 1) {
      setResumo(resumoSugerido)
    }
    setStep((s) => s + 1)
  }

  return (
    <div className="screen">
      <StepDots total={questoes.length + 1} current={step} />
      <div className="kicker">Passo 5</div>

      {!isResumo && q && (
        <>
          <h1>Como é sua rotina hoje?</h1>
          <div className="field-question">{q.text}</div>
          <textarea
            className="free-text free-text-large"
            rows={3}
            value={respostas[q.key] ?? ''}
            onChange={(e) => setRespostas((r) => ({ ...r, [q.key]: e.target.value }))}
            autoFocus
          />
        </>
      )}

      {isResumo && (
        <>
          <h1>Confirma seu ponto de partida?</h1>
          <textarea
            className="free-text free-text-large"
            rows={3}
            value={resumo}
            onChange={(e) => setResumo(e.target.value)}
          />
          <p className="hint">Pode editar como quiser antes de confirmar.</p>
        </>
      )}

      <div className="actions">
        <button type="button" className="btn btn-primary" disabled={!canContinue} onClick={advance}>
          {isResumo ? 'Confirmar ponto de partida' : 'Continuar'}
        </button>
      </div>
    </div>
  )
}
