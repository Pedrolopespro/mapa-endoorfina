import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { computeCheckIn, getProgressStats, suggestAjuste, OBSTACULO_LABELS } from '../logic/journey'
import { track } from '../logic/events'
import type { CheckInResultado, ObstaculoTipo } from '../types'

type Fase = 'pergunta' | 'humor' | 'parcial_detalhe' | 'obstaculo' | 'feedback'

/**
 * Check-in diário (seção 6). Nunca usa "sequência quebrada" nem tela
 * vermelha — mesmo em "Não consegui" a pergunta é sobre o que dificultou,
 * não uma cobrança.
 */
export function CheckIn() {
  const { state, patch } = useAppState()
  const navigate = useNavigate()

  const [fase, setFase] = useState<Fase>('pergunta')
  const [resultado, setResultado] = useState<CheckInResultado | null>(null)
  const [humor, setHumor] = useState('')
  const [detalheParcial, setDetalheParcial] = useState('')
  const [obstaculo, setObstaculo] = useState<ObstaculoTipo | null>(null)
  const [mensagemFinal, setMensagemFinal] = useState('')

  if (!state.novaRotina) return null

  if (state.todayChecked && fase === 'pergunta') {
    return (
      <div className="screen">
        <h1>Você já fez o check-in de hoje.</h1>
        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={() => navigate('/hoje')}>
            Voltar para Hoje
          </button>
        </div>
      </div>
    )
  }

  function registrar(res: CheckInResultado, extra?: { obstaculo?: ObstaculoTipo; observacao?: string }) {
    const patchState = computeCheckIn(state, res, extra)
    patch(patchState)
    track('daily_checkin_completed', { resultado: res })
    return { ...state, ...patchState }
  }

  function escolher(res: CheckInResultado) {
    setResultado(res)
    if (res === 'cumpri') {
      setFase('humor')
    } else if (res === 'parcial') {
      setFase('parcial_detalhe')
    } else {
      setFase('obstaculo')
    }
  }

  function confirmarCumpri() {
    const novoState = registrar('cumpri')
    const stats = getProgressStats(novoState)
    setMensagemFinal(
      stats.ultimos7.total > 1
        ? `Você cumpriu ${stats.ultimos7.cumpridos} dos últimos ${stats.ultimos7.total} compromissos.`
        : 'Primeiro passo registrado.'
    )
    setFase('feedback')
  }

  function confirmarParcial() {
    registrar('parcial', { observacao: detalheParcial })
    setMensagemFinal('Um resultado parcial ainda mostra avanço. Amanhã, vamos manter ou ajustar o compromisso?')
    setFase('feedback')
  }

  function confirmarObstaculo(o: ObstaculoTipo) {
    setObstaculo(o)
    registrar('nao', { obstaculo: o })
    setMensagemFinal(suggestAjuste(o))
    setFase('feedback')
  }

  return (
    <div className="screen">
      {fase === 'pergunta' && (
        <>
          <div className="kicker">Check-in do dia {state.diaAtual}</div>
          <h1>Como foi seu compromisso hoje?</h1>
          <div className="checkin-options">
            <button type="button" className="checkin-btn checkin-btn-yes" onClick={() => escolher('cumpri')}>
              Cumpri
            </button>
            <button type="button" className="checkin-btn" onClick={() => escolher('parcial')}>
              Cumpri parcialmente
            </button>
            <button type="button" className="checkin-btn" onClick={() => escolher('nao')}>
              Não consegui
            </button>
          </div>
        </>
      )}

      {fase === 'humor' && (
        <>
          <h1>Como você se sente agora?</h1>
          <textarea className="free-text free-text-large" rows={3} value={humor} onChange={(e) => setHumor(e.target.value)} />
          <div className="actions">
            <button type="button" className="btn btn-primary" onClick={confirmarCumpri}>
              Continuar
            </button>
            <button type="button" className="link-button" onClick={confirmarCumpri}>
              Pular
            </button>
          </div>
        </>
      )}

      {fase === 'parcial_detalhe' && (
        <>
          <h1>O que você conseguiu fazer?</h1>
          <textarea
            className="free-text free-text-large"
            rows={3}
            value={detalheParcial}
            onChange={(e) => setDetalheParcial(e.target.value)}
            autoFocus
          />
          <div className="actions">
            <button type="button" className="btn btn-primary" onClick={confirmarParcial}>
              Continuar
            </button>
          </div>
        </>
      )}

      {fase === 'obstaculo' && (
        <>
          <h1>O que dificultou seu compromisso hoje?</h1>
          <div className="chip-row">
            {(Object.keys(OBSTACULO_LABELS) as ObstaculoTipo[]).map((key) => (
              <button
                key={key}
                type="button"
                className={'chip' + (obstaculo === key ? ' chip-selected' : '')}
                onClick={() => confirmarObstaculo(key)}
              >
                {OBSTACULO_LABELS[key]}
              </button>
            ))}
          </div>
        </>
      )}

      {fase === 'feedback' && (
        <>
          <h1>{mensagemFinal}</h1>
          {resultado === 'parcial' && (
            <div className="actions actions-split">
              <button type="button" className="btn btn-ghost" onClick={() => navigate('/hoje')}>
                Manter o plano
              </button>
              <button type="button" className="btn btn-primary" onClick={() => navigate('/nova-rotina')}>
                Ajustar o plano
              </button>
            </div>
          )}
          {resultado !== 'parcial' && (
            <div className="actions">
              <button type="button" className="btn btn-primary" onClick={() => navigate('/hoje')}>
                Voltar para Hoje
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
