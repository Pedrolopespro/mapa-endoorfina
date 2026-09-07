// Placeholder de vídeo reaproveitado em mais de uma tela (Apresentação e
// Dashboard). Basta trocar por um <video> de verdade (ou embed do
// YouTube/Vimeo) quando o vídeo estiver pronto — nenhuma outra tela
// precisa mudar, já que todas importam este componente.

export function VideoPlaceholder({ label, compact }: { label: string; compact?: boolean }) {
  return (
    <div className={`video-placeholder ${compact ? 'video-placeholder-compact' : ''}`}>
      <div className="video-placeholder-play">▶</div>
      <div className="video-placeholder-label">{label}</div>
      <div className="video-placeholder-hint">(vídeo em breve)</div>
    </div>
  )
}
