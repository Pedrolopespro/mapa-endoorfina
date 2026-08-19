// Seção 14 — Eventos para métricas de produto. Neste protótipo não há
// backend de analytics, então só registramos no console — o objetivo é
// deixar claro ONDE cada evento dispara, pra a instrumentação real (Mixpanel,
// Amplitude etc.) ser um `track()` -> chamada de SDK depois, sem precisar
// caçar os pontos de disparo pelo código.

export type MetricEvent =
  | 'onboarding_started'
  | 'goal_created'
  | 'recognition_completed'
  | 'declaration_confirmed'
  | 'habit_loop_completed'
  | 'first_commitment_created'
  | 'notification_enabled'
  | 'daily_checkin_completed'
  | 'daily_checkin_missed'
  | 'cycle_review_completed'
  | 'journey_completed'
  | 'next_journey_started'

export function track(event: MetricEvent, payload: Record<string, unknown> = {}) {
  // eslint-disable-next-line no-console
  console.log(`[metric] ${event}`, payload)
}
