import type { AppState } from '../types'

// Dados de demonstração — seção 13 da especificação.
export const initialState: AppState = {
  journey: {
    name: 'Pedro',
    habit: null,
    impact: [],
    cause: null,
    concern: null,
    goal: null,
    moment: null,
    action: null,
    duration: null,
    days: [],
    preparation: null,
    reminder: null,
    emotion: null,
    rewardName: null,
    declaration: null,
    declarationMode: null,
  },
  committed: false,
  currentDay: 1,
  totalDays: 45,
  coins: 0,
  checkins: [],
  todayStatus: 'pendente',
  dailyDeclarationCompleted: false,
}
