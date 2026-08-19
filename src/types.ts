// Tipos centrais do protótipo. Mantidos simples de propósito — o objetivo
// aqui é validar a LÓGICA e o FLUXO, não modelar um backend real.

export type CheckInStatus = 'sim' | 'parcial' | 'nao'

export interface HabitLoop {
  deixa: string
  rotinaAtual: string
  novaRotina: string
  recompensa: string
}

export interface MapaFields {
  erros: string
  fe: string
  objetivo: string
  planoAcao: string
}

export interface DayRecord {
  day: number // 1-45 (dia corrido da jornada)
  status: CheckInStatus
}

export interface AppState {
  // Onboarding
  habit: string | null

  // Configuração do loop (confirmada)
  loop: HabitLoop | null

  // Menu à parte — Mapa de Mudança de Hábitos
  mapa: MapaFields

  // Jornada
  currentDay: number // 1-45
  etapaAtual: number // 1, 2 ou 3
  dayInEtapa: number // 0-15, progresso dentro da etapa atual
  checkins: DayRecord[]
  streak: number
  todayChecked: boolean

  // Gamificação / moeda
  coins: number
  consecutiveRelapses: number
  badges: number[] // contém 1, 2 e/ou 3 (etapas concluídas) e 45 (jornada completa)

  // true depois que o bônus de boas-vindas (tela "Primeira conquista") já
  // foi aplicado — evita dar o bônus de novo se o usuário navegar pra trás.
  welcomeBonusGiven: boolean
}
