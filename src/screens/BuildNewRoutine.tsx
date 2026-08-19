import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { track } from '../logic/events'
import type { NovaRotina } from '../types'

function limparObjetivo(objetivo: string): string {
  return objetivo
    .replace(/^reduzir o /i, '')
    .replace(/^reduzir /i, '')
    .replace(/^parar de /i, '')
    .trim()
}

/** Sugestão automática — o usuário sempre confirma ou edita (princípio 6). */
function gerarSugestao(state: {
  categoria: 'criar' | 'reduzir'
  objetivo: string | null
  ciclo: { gatilho: string; recompensaAtual: string } | null
}): NovaRotina {
  const quando = state.ciclo?.gatilho || ''
  if (state.categoria === 'reduzir') {
    return {
      quando,
      euVou: `fazer uma pausa de 5 minutos antes de decidir se vou ${limparObjetivo(state.objetivo || 'continuar')}`,
      durante: '5 minutos',
      paraSentir: state.ciclo?.recompensaAtual
        ? `mais ${state.ciclo.recompensaAtual.toLowerCase()}, de um jeito mais saudável`
        : 'mais controle',
    }
  }
  return {
    quando,
    euVou: state.objetivo || 'fazer minha nova rotina',
    durante: '10 minutos',
    paraSentir: state.ciclo?.recompensaAtual || 'satisfação',
  }
}

/** Tela 7 — Construa a nova rotina. */
export function BuildNewRoutine() {
  const { state, patch } = useAppState()
  const navigate = useNavigate()

  const sugestao = useMemo(() => gerarSugestao(state), [state])
  const [draft, setDraft] = useState<NovaRotina>(state.novaRotina ?? sugestao)

  const canContinue = draft.euVou.trim().length > 0

  function confirmar() {
    patch({ novaRotina: draft })
    navigate('/preparar')
  }

  return (
    <div className="screen">
      <div className="kicker">Passo 7</div>
      <h1>O que você fará quando o gatilho aparecer?</h1>

      <div className="field">
        <div className="field-label">Quando</div>
        <textarea
          className="free-text"
          rows={2}
          value={draft.quando}
          onChange={(e) => setDraft((d) => ({ ...d, quando: e.target.value }))}
        />
      </div>
      <div className="field">
        <div className="field-label">Eu vou</div>
        <textarea
          className="free-text"
          rows={2}
          value={draft.euVou}
          onChange={(e) => setDraft((d) => ({ ...d, euVou: e.target.value }))}
        />
      </div>
      <div className="field">
        <div className="field-label">Durante</div>
        <textarea
          className="free-text"
          rows={1}
          value={draft.durante}
          onChange={(e) => setDraft((d) => ({ ...d, durante: e.target.value }))}
        />
      </div>
      <div className="field">
        <div className="field-label">Para sentir / conquistar</div>
        <textarea
          className="free-text"
          rows={1}
          value={draft.paraSentir}
          onChange={(e) => setDraft((d) => ({ ...d, paraSentir: e.target.value }))}
        />
      </div>

      <div className="summary-card">
        Quando {draft.quando || '—'}, vou {draft.euVou || '—'} durante {draft.durante || '—'}, para
        sentir {draft.paraSentir || '—'}.
      </div>

      <div className="actions">
        <button type="button" className="btn btn-primary" disabled={!canContinue} onClick={confirmar}>
          Aceitar sugestão
        </button>
        <button
          type="button"
          className="link-button"
          onClick={() => setDraft({ quando: state.ciclo?.gatilho || '', euVou: '', durante: '', paraSentir: '' })}
        >
          Criar outra ação
        </button>
      </div>
    </div>
  )
}
