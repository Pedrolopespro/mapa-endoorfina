import type { AppState } from '../types'

export const initialState: AppState = {
  objetivo: null,
  categoria: 'criar',
  sensivel: false,
  avisoSegurancaVisto: false,

  reflexao: { situacao: '', impacto: '', causaPercebida: '', riscoNaoMudar: '' },

  metaFinal: '',
  motivoMeta: '',

  declaracaoTexto: '',
  declaracaoConfirmada: false,

  pontoPartidaRespostas: {},
  pontoPartidaResumo: '',

  ciclo: null,
  novaRotina: null,
  preparacao: null,

  journeyStarted: false,
  diaAtual: 1,
  checkins: [],
  todayChecked: false,
  journeyComplete: false,
}
