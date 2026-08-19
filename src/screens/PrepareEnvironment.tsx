import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppState } from '../state/AppStateContext'
import { track } from '../logic/events'

function gerarPreparacao(categoria: 'criar' | 'reduzir', euVou: string): string {
  if (categoria === 'reduzir') {
    return 'Retire do ambiente a quantidade que você decidiu não consumir amanhã.'
  }
  return `Separe o que você precisa para "${euVou || 'sua nova rotina'}" antes de dormir.`
}

const DIAS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']

/** Tela 8 — Prepare o ambiente. */
export function PrepareEnvironment() {
  const { state, patch } = useAppState()
  const navigate = useNavigate()

  const sugestao = useMemo(
    () => gerarPreparacao(state.categoria, state.novaRotina?.euVou || ''),
    [state.categoria, state.novaRotina]
  )
  const [acao, setAcao] = useState(sugestao)
  const [mostrarLembrete, setMostrarLembrete] = useState(false)
  const [horario, setHorario] = useState('20:00')
  const [dias, setDias] = useState<string[]>(DIAS)
  const [pedirPermissao, setPedirPermissao] = useState(false)

  function toggleDia(d: string) {
    setDias((cur) => (cur.includes(d) ? cur.filter((x) => x !== d) : [...cur, d]))
  }

  function fazerAgora() {
    patch({ preparacao: { acao, status: 'feito', lembreteHorario: null, notificacoesAtivas: false } })
    navigate('/compromisso')
  }

  function irParaCompromisso() {
    navigate('/compromisso')
  }

  async function autorizarNotificacoes() {
    let concedida = false
    try {
      if ('Notification' in window) {
        const resultado = await Notification.requestPermission()
        concedida = resultado === 'granted'
      }
    } catch {
      concedida = false
    }
    patch({
      preparacao: {
        acao,
        status: 'lembrar_depois',
        lembreteHorario: horario,
        notificacoesAtivas: concedida,
      },
    })
    track('notification_enabled', { concedida })
    irParaCompromisso()
  }

  return (
    <div className="screen">
      <div className="kicker">Passo 8</div>
      <h1>O que precisa estar pronto?</h1>

      <textarea
        className="free-text free-text-large"
        rows={2}
        value={acao}
        onChange={(e) => setAcao(e.target.value)}
      />

      {!mostrarLembrete && !pedirPermissao && (
        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={fazerAgora}>
            Fazer agora
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => setMostrarLembrete(true)}>
            Lembrar mais tarde
          </button>
          <button type="button" className="link-button" onClick={() => setAcao('')}>
            Trocar preparação
          </button>
        </div>
      )}

      {mostrarLembrete && !pedirPermissao && (
        <>
          <div className="field">
            <div className="field-label">Horário</div>
            <input
              type="time"
              className="free-text"
              value={horario}
              onChange={(e) => setHorario(e.target.value)}
            />
          </div>
          <div className="field">
            <div className="field-label">Dias</div>
            <div className="chip-row">
              {DIAS.map((d) => (
                <button
                  key={d}
                  type="button"
                  className={'chip' + (dias.includes(d) ? ' chip-selected' : '')}
                  onClick={() => toggleDia(d)}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
          <div className="actions">
            <button type="button" className="btn btn-primary" onClick={() => setPedirPermissao(true)}>
              Continuar
            </button>
          </div>
        </>
      )}

      {pedirPermissao && (
        <div className="safety-banner">
          <p style={{ marginTop: 0 }}>Podemos lembrar você no momento em que a preparação precisa acontecer.</p>
          <div className="actions">
            <button type="button" className="btn btn-primary" onClick={autorizarNotificacoes}>
              Permitir notificações
            </button>
            <button type="button" className="link-button" onClick={irParaCompromisso}>
              Agora não
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
