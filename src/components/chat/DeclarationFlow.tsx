// Etapa 8 do chat — "Declaração de fé em si mesmo" (seção nova da
// especificação, v1.1). Conduz a pessoa por: 1) revisar/editar o texto
// que o Mentor montou, 2) escolher entre gravar a leitura (simulada) ou
// apenas confirmar que leu em voz alta, 3) uma confirmação do Mentor
// antes de seguir para o resumo final do compromisso.
//
// Simplificação assumida: a "gravação" é só uma encenação visual
// (cronômetro, onda sonora, player) — não grava áudio de verdade. Falar
// em voz alta é o que importa aqui; capturar isso tecnicamente fica para
// uma versão futura.

import { useEffect, useRef, useState } from 'react'
import type { JourneyData } from '../../types'

type Stage = 'card' | 'invite' | 'recording' | 'player' | 'reading'

function speak(text: string) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'pt-BR'
  utterance.rate = 0.95
  window.speechSynthesis.speak(utterance)
}

export function DeclarationFlow({
  journey,
  onComplete,
}: {
  journey: JourneyData
  onComplete: (declaration: string, mode: NonNullable<JourneyData['declarationMode']>) => void
}) {
  const [stage, setStage] = useState<Stage>('card')
  const [text, setText] = useState(journey.declaration ?? '')
  const [editing, setEditing] = useState(false)

  return (
    <div className="declaration-flow">
      {stage === 'card' && (
        <FaithDeclarationCard
          text={text}
          editing={editing}
          onChangeText={setText}
          onToggleEdit={() => setEditing((v) => !v)}
          onListen={() => speak(text)}
          onContinue={() => {
            setEditing(false)
            setStage('invite')
          }}
        />
      )}

      {stage === 'invite' && (
        <div className="declaration-invite">
          <div className="bubble bubble-mentor">
            Agora, leia sua declaração em voz alta. Ouvir a própria voz torna esse compromisso mais presente.
          </div>
          <div className="declaration-invite-actions">
            <button type="button" className="btn btn-primary" onClick={() => setStage('recording')}>
              Gravar minha declaração
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => setStage('reading')}>
              Vou ler em voz alta sem gravar
            </button>
          </div>
        </div>
      )}

      {stage === 'recording' && <DeclarationRecorderMock text={text} onCancel={() => setStage('invite')} onDone={() => setStage('player')} />}

      {stage === 'player' && (
        <DeclarationPlayer
          onListenAgain={() => speak(text)}
          onRecordAgain={() => setStage('recording')}
          onUse={() => onComplete(text, 'recorded_voice_mock')}
        />
      )}

      {stage === 'reading' && (
        <ReadAloudScreen text={text} onDone={() => onComplete(text, 'read_aloud')} />
      )}
    </div>
  )
}

function FaithDeclarationCard({
  text,
  editing,
  onChangeText,
  onToggleEdit,
  onListen,
  onContinue,
}: {
  text: string
  editing: boolean
  onChangeText: (v: string) => void
  onToggleEdit: () => void
  onListen: () => void
  onContinue: () => void
}) {
  return (
    <div className="strategy-card faith-declaration-card">
      {editing ? (
        <textarea
          className="declaration-textarea"
          value={text}
          onChange={(e) => onChangeText(e.target.value)}
          rows={6}
        />
      ) : (
        <div className="strategy-card-declaration">{text}</div>
      )}
      <div className="faith-declaration-actions">
        <button type="button" className="btn btn-ghost btn-small" onClick={onToggleEdit}>
          {editing ? 'Salvar edição' : 'Editar minha declaração'}
        </button>
        <button type="button" className="btn btn-ghost btn-small" onClick={onListen}>
          Ouvir com voz do aplicativo
        </button>
      </div>
      <button type="button" className="btn btn-primary quick-replies-confirm" onClick={onContinue} disabled={!text.trim()}>
        Continuar
      </button>
    </div>
  )
}

function DeclarationRecorderMock({ text, onCancel, onDone }: { text: string; onCancel: () => void; onDone: () => void }) {
  const [seconds, setSeconds] = useState(0)
  const [paused, setPaused] = useState(false)
  const words = useRef(text.split(' '))
  const activeWordIndex = Math.min(words.current.length - 1, Math.floor(seconds * 2.2))

  useEffect(() => {
    if (paused) return
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => window.clearInterval(id)
  }, [paused])

  return (
    <div className="strategy-card recorder-card">
      <div className="recorder-teleprompter">
        {words.current.map((w, i) => (
          <span key={i} className={i <= activeWordIndex ? 'teleprompter-word-read' : 'teleprompter-word'}>
            {w}{' '}
          </span>
        ))}
      </div>

      <div className="recorder-status">
        <span className="recorder-mic" />
        <span className="recorder-waveform">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="recorder-bar" style={{ animationDelay: `${i * 0.08}s` }} />
          ))}
        </span>
        <span className="recorder-timer">{String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}</span>
      </div>

      <div className="recorder-actions">
        <button type="button" className="btn btn-ghost btn-small" onClick={onCancel}>
          Cancelar
        </button>
        <button type="button" className="btn btn-ghost btn-small" onClick={() => setPaused((p) => !p)}>
          {paused ? 'Retomar' : 'Pausar'}
        </button>
        <button type="button" className="btn btn-primary btn-small" onClick={onDone}>
          Concluir
        </button>
      </div>
    </div>
  )
}

function DeclarationPlayer({
  onListenAgain,
  onRecordAgain,
  onUse,
}: {
  onListenAgain: () => void
  onRecordAgain: () => void
  onUse: () => void
}) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="strategy-card player-card">
      <div className="player-row">
        <button
          type="button"
          className="player-toggle"
          onClick={() => {
            setPlaying((p) => !p)
            onListenAgain()
          }}
          aria-label={playing ? 'Pausar' : 'Ouvir'}
        >
          {playing ? '❚❚' : '▶'}
        </button>
        <div className="player-track">
          <div className={`player-track-fill ${playing ? 'player-track-fill-active' : ''}`} />
        </div>
      </div>
      <div className="declaration-invite-actions">
        <button type="button" className="btn btn-ghost btn-small" onClick={onRecordAgain}>
          Gravar novamente
        </button>
        <button type="button" className="btn btn-primary" onClick={onUse}>
          Usar esta declaração
        </button>
      </div>
    </div>
  )
}

function ReadAloudScreen({ text, onDone }: { text: string; onDone: () => void }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 2500)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <div className="strategy-card reading-card">
      <div className="strategy-card-declaration reading-card-text">{text}</div>
      <button type="button" className="btn btn-primary quick-replies-confirm" disabled={!ready} onClick={onDone}>
        {ready ? 'Li minha declaração em voz alta' : 'Leia em voz alta...'}
      </button>
    </div>
  )
}
