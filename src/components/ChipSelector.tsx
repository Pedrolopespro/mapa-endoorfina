import { useState } from 'react'

interface Props {
  label: string
  question?: string
  options: string[]
  value: string
  onChange: (value: string) => void
}

/**
 * Padrão de campo usado em todo o app: reconhecer (tocar num chip) é mais
 * fácil do que lembrar/criar (escrever do zero). "Outro" abre um campo de
 * texto livre para os casos que os chips não cobrem — o texto livre nunca é
 * removido, só deixa de ser a opção padrão.
 */
export function ChipSelector({ label, question, options, value, onChange }: Props) {
  const isCustomValue = value !== '' && !options.includes(value)
  const [showCustom, setShowCustom] = useState(isCustomValue)

  return (
    <div className="field">
      <div className="field-label">{label}</div>
      {question && <div className="field-question">{question}</div>}
      <div className="chip-row">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            className={'chip' + (value === opt ? ' chip-selected' : '')}
            onClick={() => {
              onChange(opt)
              setShowCustom(false)
            }}
          >
            {opt}
          </button>
        ))}
        <button
          type="button"
          className={'chip chip-outline' + (showCustom ? ' chip-selected' : '')}
          onClick={() => {
            setShowCustom(true)
            if (!isCustomValue) onChange('')
          }}
        >
          Outro…
        </button>
      </div>
      {showCustom && (
        <textarea
          className="free-text"
          placeholder="Escreva com suas palavras…"
          rows={2}
          value={isCustomValue ? value : ''}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  )
}
