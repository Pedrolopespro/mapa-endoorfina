// Botão de "segurar para confirmar" (seção 6, Etapa 7). ~900ms de
// pressão, preenchimento verde, vibração leve no meio do caminho e ícone
// de check ao concluir — como pedido na especificação do mockup.

import { useRef, useState } from 'react'

const HOLD_MS = 900

export function HoldToConfirmButton({ label, onConfirm }: { label: string; onConfirm: () => void }) {
  const [active, setActive] = useState(false)
  const [done, setDone] = useState(false)
  const timerRef = useRef<number | null>(null)
  const vibrateRef = useRef<number | null>(null)

  function start() {
    if (done) return
    setActive(true)
    vibrateRef.current = window.setTimeout(() => {
      if ('vibrate' in navigator) navigator.vibrate?.(15)
    }, HOLD_MS / 2)
    timerRef.current = window.setTimeout(() => {
      setDone(true)
      setActive(false)
      if ('vibrate' in navigator) navigator.vibrate?.(30)
      onConfirm()
    }, HOLD_MS)
  }

  function cancel() {
    if (done) return
    setActive(false)
    if (timerRef.current) window.clearTimeout(timerRef.current)
    if (vibrateRef.current) window.clearTimeout(vibrateRef.current)
  }

  return (
    <button
      type="button"
      className={`hold-confirm ${active ? 'hold-confirm-active' : ''} ${done ? 'hold-confirm-done' : ''}`}
      onPointerDown={start}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      style={{ ['--hold-ms' as string]: `${HOLD_MS}ms` }}
    >
      <span className="hold-confirm-fill" />
      <span className="hold-confirm-label">{done ? '✓ Compromisso assumido' : label}</span>
    </button>
  )
}
