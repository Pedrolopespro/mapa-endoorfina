// Bottom sheet de check-in diário (seção 9 do mockup). Linguagem
// deliberadamente sem punição: "parcial" e "não consegui" também levam a
// uma resposta positiva do Mentor, e o progresso nunca reseta — ver
// especificação anterior (endoorfina-45-especificacao-ux.md), princípio
// mantido aqui mesmo com a interface nova.

import type { CheckInResultado } from '../../types'

const OPTIONS: { value: CheckInResultado; label: string; hint: string }[] = [
  { value: 'consegui', label: 'Consegui', hint: 'Mandou bem hoje.' },
  { value: 'parcial', label: 'Fiz uma parte', hint: 'Já é mais do que ontem.' },
  { value: 'nao_consegui', label: 'Não consegui hoje', hint: 'Amanhã é um novo dia — a jornada continua.' },
]

export function DailyCheckinSheet({
  onSelect,
  onClose,
}: {
  onSelect: (resultado: CheckInResultado) => void
  onClose: () => void
}) {
  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div className="sheet-title">Como foi hoje?</div>
        <div className="checkin-options">
          {OPTIONS.map((opt) => (
            <button key={opt.value} type="button" className="checkin-btn" onClick={() => onSelect(opt.value)}>
              <span className="checkin-btn-label">{opt.label}</span>
              <span className="checkin-btn-hint">{opt.hint}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
