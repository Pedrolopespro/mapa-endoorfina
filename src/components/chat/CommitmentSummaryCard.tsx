// Resumo do compromisso, montado a partir das respostas do chat, mostrado
// logo antes do gesto de segurar para confirmar (seção 6, Etapa 7).

import type { JourneyData } from '../../types'

export function CommitmentSummaryCard({ j }: { j: JourneyData }) {
  const rows: [string, string][] = [
    ['O que', j.action ?? '—'],
    ['Quando', `${j.moment ?? '—'} · ${j.duration ?? '—'}`],
    ['Dias', j.days.length > 0 ? j.days.join(', ') : '—'],
    ['Lembrete', j.reminder ?? '—'],
    ['Recompensa', j.rewardName ?? '—'],
  ]
  return (
    <div className="strategy-card">
      <div className="strategy-card-declaration">{j.declaration}</div>
      <div className="strategy-card-rows">
        {rows.map(([label, value]) => (
          <div className="strategy-card-row" key={label}>
            <span className="strategy-card-row-label">{label}</span>
            <span className="strategy-card-row-value">{value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
