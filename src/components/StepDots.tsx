export function StepDots({ total, current }: { total: number; current: number }) {
  return (
    <div className="step-dots" role="img" aria-label={`Tela ${current + 1} de ${total}`}>
      {Array.from({ length: total }).map((_, i) => (
        <span key={i} className={'step-dot' + (i === current ? ' step-dot-active' : '')} />
      ))}
    </div>
  )
}
