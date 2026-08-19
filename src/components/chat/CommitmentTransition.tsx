// Overlay de tela cheia mostrado por ~1.5s logo após o gesto de segurar
// para confirmar, antes de navegar para o Dashboard (seção 6, fim da
// Etapa 7).

export function CommitmentTransition({ name }: { name: string }) {
  return (
    <div className="commitment-transition">
      <div className="commitment-transition-check">✓</div>
      <div className="commitment-transition-title">Sua jornada de 45 dias começou, {name}.</div>
      <div className="commitment-transition-sub">Preparando seu painel...</div>
    </div>
  )
}
