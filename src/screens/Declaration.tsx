import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { track } from '../logic/events'

const HOLD_MS = 2000

/** Tela 4 — Declaração de compromisso. Confirmação seguraando o botão por
 * 2 segundos (em vez de um simples toque) — o pequeno esforço físico
 * reforça o peso emocional da decisão, sem exigir texto extra. */
export function Declaration() {
  const { state, patch } = useAppState()
  const navigate = useNavigate()

  const gerada = useMemo(() => {
    const situacao = state.reflexao.situacao || 'minha situação atual';
    const impacto = state.reflexao.impacto || 'minha rotina e meu bem-estar';
    const objetivo = state.metaFinal || state.objetivo || 'essa mudança';
    return `Eu reconheço que ${situacao}. Isso tem afetado ${impacto}. Essa situação não define quem eu sou. Sou capaz de mudar e assumo o compromisso de ${objetivo} nos próximos 45 dias.`
  }, [state.reflexao, state.metaFinal, state.objetivo])

  const [texto, setTexto] = useState(state.declaracaoTexto || gerada)
  const [holding, setHolding] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current)
  }, [])

  function startHold() {
    setHolding(true)
    timerRef.current = window.setTimeout(() => {
      patch({ declaracaoTexto: texto, declaracaoConfirmada: true })
      track('declaration_confirmed')
      navigate('/ponto-de-partida')
    }, HOLD_MS)
  }

  function cancelHold() {
    setHolding(false)
    if (timerRef.current) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }

  function falarDeclaracao() {
    if ('speechSynthesis' in window) {
      const utter = new SpeechSynthesisUtterance(texto)
      utter.lang = 'pt-BR'
      window.speechSynthesis.speak(utter)
    }
  }

  return (
    <div className="screen">
      <div className="kicker">Passo 4</div>
      <h1>Sua declaração de compromisso</h1>

      <textarea
        className="free-text free-text-large declaration-text"
        rows={6}
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      <div className="actions actions-split">
        <button type="button" className="btn btn-ghost btn-small" onClick={falarDeclaracao}>
          Ouvir declaração
        </button>
        <span className="hint" style={{ alignSelf: 'center' }}>
          Gravar com minha voz — em breve
        </span>
      </div>

      <button
        type="button"
        className={'hold-button' + (holding ? ' hold-button-active' : '')}
        onPointerDown={startHold}
        onPointerUp={cancelHold}
        onPointerLeave={cancelHold}
      >
        <span className="hold-button-fill" />
        <span className="hold-button-label">
          {holding ? 'Segure...' : 'Eu assumo este compromisso'}
        </span>
      </button>
      <p className="hint">Segure o botão por 2 segundos pra confirmar.</p>
    </div>
  )
}
