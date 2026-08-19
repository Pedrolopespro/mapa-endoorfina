import type { AppState, CheckInStatus } from '../types'

const DIAS_POR_ETAPA = 15
const JORNADA_TOTAL = 45

/** Bônus dado na tela de "Primeira conquista", logo após confirmar o loop —
 * garante uma sensação de ganho em menos de 1 minuto de uso. */
export const WELCOME_BONUS_COINS = 20

/** Recompensa variável: numa fração dos check-ins "sim", o app dá um bônus
 * extra e imprevisível. É o mesmo princípio por trás de apps que viram
 * hábito (Duolingo etc.) — reforça o retorno diário sem virar rotina óbvia. */
const BONUS_CHANCE = 0.2
const BONUS_COINS = 15

export interface CheckInResult {
  patch: Partial<AppState>
  flags: {
    /** número da etapa concluída nesta ação, se houver (1, 2 ou 3) */
    stageCompleted: number | null
    /** true se a jornada inteira (dia 45) foi concluída nesta ação */
    journeyComplete: boolean
    /** true se essa ação disparou a regra das 3 recaídas seguidas */
    stageResetByRelapse: boolean
    /** coins extras de recompensa variável, 0 se não houve bônus */
    bonusCoins: number
  }
}

/**
 * Regra de negócio central do app — ver README para o resumo em português.
 * Função pura: recebe o estado atual + a resposta do dia, devolve o patch
 * a aplicar e "flags" para a tela decidir que feedback mostrar.
 */
export function computeCheckIn(state: AppState, status: CheckInStatus): CheckInResult {
  let { coins, streak, consecutiveRelapses, dayInEtapa, etapaAtual, badges } = state
  badges = [...badges]

  let stageCompleted: number | null = null
  let stageResetByRelapse = false
  let bonusCoins = 0

  if (status === 'sim') {
    coins += 10
    streak += 1
    consecutiveRelapses = 0
    dayInEtapa += 1
    if (Math.random() < BONUS_CHANCE) {
      bonusCoins = BONUS_COINS
      coins += bonusCoins
    }
  } else if (status === 'parcial') {
    coins += 5
    // Parcial não conta como recaída, mas também não constrói streak —
    // é um "meio-termo" que ainda avança o dia dentro da etapa.
    consecutiveRelapses = 0
    dayInEtapa += 1
  } else {
    // 'nao'
    streak = 0
    consecutiveRelapses += 1
    dayInEtapa += 1 // o calendário sempre avança; só a etapa pode reiniciar

    if (consecutiveRelapses >= 3) {
      // Regra do mapa original: 3 recaídas seguidas = volta ao hábito
      // antigo. Na prática isso reinicia o CONTADOR de dias da etapa
      // atual — não a jornada inteira, e os coins e medalhas já
      // conquistados nunca são perdidos. Tratamos isso como um
      // "recomeço", não uma punição — é assim que a tela de check-in
      // deve comunicar (ver CheckIn.tsx).
      dayInEtapa = 0
      consecutiveRelapses = 0
      stageResetByRelapse = true
    }
  }

  // Etapa concluída?
  if (dayInEtapa >= DIAS_POR_ETAPA && !badges.includes(etapaAtual)) {
    badges.push(etapaAtual)
    coins += 100
    stageCompleted = etapaAtual
    if (etapaAtual < 3) {
      etapaAtual += 1
      dayInEtapa = 0
    }
  }

  const currentDay = Math.min(state.currentDay + 1, JORNADA_TOTAL)
  const journeyComplete = etapaAtual === 3 && dayInEtapa >= DIAS_POR_ETAPA

  if (journeyComplete && !badges.includes(45)) {
    badges.push(45)
    coins += 500
  }

  const checkins = [...state.checkins, { day: state.currentDay, status }]

  return {
    patch: {
      coins,
      streak,
      consecutiveRelapses,
      dayInEtapa,
      etapaAtual,
      currentDay,
      badges,
      checkins,
      todayChecked: true,
    },
    flags: { stageCompleted, journeyComplete, stageResetByRelapse, bonusCoins },
  }
}

export interface StageStatus {
  stage: number
  done: number
  total: number
  label: 'concluída' | 'em andamento' | 'bloqueada'
}

/** Usado pela Home e pela tela de Celebração para desenhar a trilha de progresso. */
export function getStageStatus(state: AppState): StageStatus[] {
  return [1, 2, 3].map((stage) => {
    if (state.badges.includes(stage)) {
      return { stage, done: DIAS_POR_ETAPA, total: DIAS_POR_ETAPA, label: 'concluída' }
    }
    if (stage === state.etapaAtual) {
      return { stage, done: state.dayInEtapa, total: DIAS_POR_ETAPA, label: 'em andamento' }
    }
    return { stage, done: 0, total: DIAS_POR_ETAPA, label: 'bloqueada' }
  })
}
