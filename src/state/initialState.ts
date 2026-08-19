import type { AppState } from '../types'

export const initialState: AppState = {
  habit: null,
  loop: null,
  mapa: { erros: '', fe: '', objetivo: '', planoAcao: '' },
  currentDay: 1,
  etapaAtual: 1,
  dayInEtapa: 0,
  checkins: [],
  streak: 0,
  todayChecked: false,
  coins: 0,
  consecutiveRelapses: 0,
  badges: [],
  welcomeBonusGiven: false,
}
