// Peças de interface do chat com o Mentor (seções 2-6 do mockup).
// Reunidas em um único arquivo por serem pequenas e sempre usadas juntas
// dentro de screens/Mentor.tsx — mantém o protótipo fácil de navegar.

import { useState } from 'react'

export function MentorHeader({ etapaAtual, totalEtapas }: { etapaAtual: number; totalEtapas: number }) {
  return (
    <div className="mentor-header">
      <div className="mentor-avatar">M</div>
      <div className="mentor-header-text">
        <div className="mentor-header-name">Mentor</div>
        <div className="mentor-header-status">Etapa {etapaAtual} de {totalEtapas}</div>
      </div>
    </div>
  )
}

export function ConversationProgress({ etapaAtual, totalEtapas }: { etapaAtual: number; totalEtapas: number }) {
  return (
    <div className="conversation-progress">
      {Array.from({ length: totalEtapas }, (_, i) => i + 1).map((n) => (
        <div key={n} className={`progress-segment ${n <= etapaAtual ? 'progress-segment-done' : ''}`} />
      ))}
    </div>
  )
}

export function MentorBubble({ text }: { text: string }) {
  return (
    <div className="bubble-row bubble-row-mentor">
      <div className="bubble bubble-mentor">{text}</div>
    </div>
  )
}

export function UserBubble({ text }: { text: string }) {
  return (
    <div className="bubble-row bubble-row-user">
      <div className="bubble bubble-user">{text}</div>
    </div>
  )
}

export function TypingIndicator() {
  return (
    <div className="bubble-row bubble-row-mentor">
      <div className="bubble bubble-mentor bubble-typing">
        <span className="typing-dot" />
        <span className="typing-dot" />
        <span className="typing-dot" />
      </div>
    </div>
  )
}

export function QuickReplyChips({
  options,
  multi,
  allowOther,
  onSubmit,
}: {
  options: string[]
  multi?: boolean
  allowOther?: boolean
  onSubmit: (value: string | string[]) => void
}) {
  const [selected, setSelected] = useState<string[]>([])
  const [otherOpen, setOtherOpen] = useState(false)
  const [otherText, setOtherText] = useState('')

  function toggle(opt: string) {
    if (!multi) {
      onSubmit(opt)
      return
    }
    setSelected((prev) => (prev.includes(opt) ? prev.filter((o) => o !== opt) : [...prev, opt]))
  }

  function confirmOther() {
    if (!otherText.trim()) return
    if (multi) {
      onSubmit([...selected, otherText.trim()])
    } else {
      onSubmit(otherText.trim())
    }
  }

  return (
    <div className="quick-replies">
      <div className="chip-row">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            className={`chip ${multi && selected.includes(opt) ? 'chip-selected' : ''}`}
            onClick={() => toggle(opt)}
          >
            {opt}
          </button>
        ))}
        {allowOther && (
          <button type="button" className="chip chip-outline" onClick={() => setOtherOpen(true)}>
            Outro
          </button>
        )}
      </div>

      {otherOpen && (
        <div className="other-input-row">
          <input
            className="other-input"
            autoFocus
            placeholder="Escreva sua resposta..."
            value={otherText}
            onChange={(e) => setOtherText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && confirmOther()}
          />
          <button type="button" className="btn btn-primary btn-small" onClick={confirmOther} disabled={!otherText.trim()}>
            Enviar
          </button>
        </div>
      )}

      {multi && (
        <button
          type="button"
          className="btn btn-primary quick-replies-confirm"
          disabled={selected.length === 0}
          onClick={() => onSubmit(selected)}
        >
          Confirmar
        </button>
      )}
    </div>
  )
}

export function ChatComposer({ placeholder, onSubmit }: { placeholder: string; onSubmit: (value: string) => void }) {
  const [text, setText] = useState('')

  function send() {
    if (!text.trim()) return
    onSubmit(text.trim())
    setText('')
  }

  return (
    <div className="chat-composer">
      <textarea
        className="chat-composer-input"
        placeholder={placeholder}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            send()
          }
        }}
        rows={1}
      />
      <button type="button" className="chat-composer-send" onClick={send} disabled={!text.trim()} aria-label="Enviar">
        →
      </button>
    </div>
  )
}
