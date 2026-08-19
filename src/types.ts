// Modelo de dados do mockup Mentor + Dashboard — baseado na seção 13 de
// endoorfina-45-mockup-chat-dashboard.md. Achatado de propósito (protótipo
// de interface, não uma modelagem de produção).

export type CheckInResultado = 'consegui' | 'parcial' | 'nao_consegui'

export interface CheckInRecord {
  dia: number
  resultado: CheckInResultado
}

export interface JourneyData {
  name: string
  habit: string | null
  impact: string[]
  cause: string | null
  concern: string | null
  goal: string | null
  moment: string | null
  action: string | null
  duration: string | null
  days: string[]
  preparation: string | null
  reminder: string | null
  emotion: string | null
  rewardName: string | null
  declaration: string | null
}

export type TodayStatus = 'pendente' | 'em_andamento' | 'concluido'

export interface AppState {
  journey: JourneyData
  committed: boolean // true depois do gesto de 2s — chat encerrado, dashboard liberado
  currentDay: number
  totalDays: number
  coins: number
  checkins: CheckInRecord[]
  todayStatus: TodayStatus
}
