import type { AppState, CheckInResultado, ObstaculoTipo } from '../types'

const JORNADA_TOTAL = 45

/**
 * Regras da seção 8 do documento — o que EVITAR:
 * "Sequência que volta a zero após uma falha", "linguagem de derrota",
 * "excesso de pontos, medalhas e animações". Por isso este arquivo não tem
 * nenhum conceito de streak, coin ou reset — só avança o dia e registra o
 * resultado. Uma falha nunca apaga o progresso anterior (critério de
 * aceitação, seção 15).
 */
export function computeCheckIn(
  state: AppState,
  resultado: CheckInResultado,
  extra?: { obstaculo?: ObstaculoTipo; observacao?: string }
): Partial<AppState> {
  const checkins = [
    ...state.checkins,
    { dia: state.diaAtual, resultado, obstaculo: extra?.obstaculo, observacao: extra?.observacao },
  ]
  const diaAtual = Math.min(state.diaAtual + 1, JORNADA_TOTAL)
  const journeyComplete = state.diaAtual >= JORNADA_TOTAL

  return { checkins, diaAtual, todayChecked: true, journeyComplete }
}

/** Ferramenta de teste (não é produto final): simula um dia em que o
 * usuário nem abriu o app, pra dar pra ver o estado "sem registro" e a
 * mensagem de retorno (seção 10) sem esperar dias de verdade. */
export function computeAdvanceWithoutCheckin(state: AppState): Partial<AppState> {
  const checkins = [...state.checkins, { dia: state.diaAtual, resultado: 'sem_registro' as const }]
  const diaAtual = Math.min(state.diaAtual + 1, JORNADA_TOTAL)
  return { checkins, diaAtual, todayChecked: false }
}

/** Ciclo 1 = dias 1-15, Ciclo 2 = dias 16-30, Ciclo 3 = dias 31-45 (seção 3). */
export function getCicloAtual(diaAtual: number): 1 | 2 | 3 {
  if (diaAtual <= 15) return 1
  if (diaAtual <= 30) return 2
  return 3
}

export interface ProgressStats {
  diaAtual: number
  percentual: number
  cumpridos: number
  parciais: number
  naoCumpridos: number
  semRegistro: number
  ultimos7: { cumpridos: number; total: number }
}

export function getProgressStats(state: AppState): ProgressStats {
  const cumpridos = state.checkins.filter((c) => c.resultado === 'cumpri').length
  const parciais = state.checkins.filter((c) => c.resultado === 'parcial').length
  const naoCumpridos = state.checkins.filter((c) => c.resultado === 'nao').length
  const semRegistro = state.checkins.filter((c) => c.resultado === 'sem_registro').length

  const ultimos7Registros = state.checkins.slice(-7)
  const ultimos7Cumpridos = ultimos7Registros.filter((c) => c.resultado === 'cumpri').length

  return {
    diaAtual: Math.min(state.diaAtual, JORNADA_TOTAL),
    percentual: Math.round((Math.min(state.diaAtual, JORNADA_TOTAL) / JORNADA_TOTAL) * 100),
    cumpridos,
    parciais,
    naoCumpridos,
    semRegistro,
    ultimos7: { cumpridos: ultimos7Cumpridos, total: ultimos7Registros.length },
  }
}

/** true quando os 2 últimos registros foram "sem_registro" — dispara a
 * mensagem de retorno da seção 10 em vez do cartão normal do dia. */
export function precisaMensagemDeRetorno(state: AppState): boolean {
  const last2 = state.checkins.slice(-2)
  return last2.length === 2 && last2.every((c) => c.resultado === 'sem_registro')
}

export interface Milestone {
  id: string
  label: string
  achieved: boolean
}

/** "Marcos pessoais" da seção 8 — recompensas adequadas, sem pontuação
 * competitiva nem ranking. */
export function getMilestones(state: AppState): Milestone[] {
  const hasCumpriInFirst7 = state.checkins.some((c) => c.dia <= 7 && c.resultado === 'cumpri')

  let sawSetback = false
  let superouGatilho = false
  for (const c of state.checkins) {
    if (c.resultado === 'nao' || c.resultado === 'parcial') sawSetback = true
    if (sawSetback && c.resultado === 'cumpri') {
      superouGatilho = true
      break
    }
  }

  return [
    { id: 'primeira_semana', label: 'Primeira semana', achieved: hasCumpriInFirst7 },
    { id: 'primeiro_gatilho_superado', label: 'Primeiro gatilho superado', achieved: superouGatilho },
    { id: 'primeiro_ciclo_concluido', label: 'Primeiro ciclo concluído', achieved: state.diaAtual > 15 },
  ]
}

export const OBSTACULO_LABELS: Record<ObstaculoTipo, string> = {
  esqueci: 'Esqueci',
  faltou_tempo: 'Faltou tempo',
  gatilho_forte: 'O gatilho foi muito forte',
  plano_dificil: 'Meu plano estava difícil',
  ambiente_atrapalhou: 'Meu ambiente atrapalhou',
  imprevisto: 'Aconteceu um imprevisto',
  outro: 'Outro motivo',
}

/** Sugestão do sistema após um obstáculo — "reduzir, reagendar, preparar o
 * ambiente ou manter o plano" (Tela de check-in, "se não conseguiu"). */
export function suggestAjuste(obstaculo: ObstaculoTipo): string {
  switch (obstaculo) {
    case 'faltou_tempo':
    case 'plano_dificil':
      return 'Podemos reduzir o compromisso de amanhã pra algo mais fácil de cumprir.'
    case 'gatilho_forte':
      return 'Vale revisar o gatilho e a nova rotina no Meu Ciclo — talvez precisem de ajuste.'
    case 'ambiente_atrapalhou':
      return 'Podemos ajustar a tarefa de preparação do ambiente pra amanhã.'
    case 'esqueci':
      return 'Que tal reagendar o horário do lembrete?'
    case 'imprevisto':
      return 'Sem problema — manter o mesmo plano pra amanhã já é suficiente.'
    default:
      return 'Vamos manter o plano e tentar de novo amanhã.'
  }
}
