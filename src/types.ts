// Modelo de dados do protótipo — baseado na seção 13 (Modelo de dados
// conceitual) de endoorfina-45-especificacao-ux.md. Mantido como um único
// AppState "achatado" (não normalizado em entidades separadas) de
// propósito: é mais rápido de evoluir num protótipo de lógica/UX do que
// uma modelagem relacional completa. Os nomes dos campos seguem a
// especificação para facilitar a leitura cruzada com o documento.

export type CategoriaObjetivo = 'criar' | 'reduzir'

export type CheckInResultado = 'cumpri' | 'parcial' | 'nao' | 'sem_registro'

export type ObstaculoTipo =
  | 'esqueci'
  | 'faltou_tempo'
  | 'gatilho_forte'
  | 'plano_dificil'
  | 'ambiente_atrapalhou'
  | 'imprevisto'
  | 'outro'

export interface ReflexaoInicial {
  situacao: string // obrigatória
  impacto: string // pulável
  causaPercebida: string // pulável
  riscoNaoMudar: string // pulável
}

export interface CicloHabito {
  gatilho: string
  rotinaAtual: string
  recompensaAtual: string
}

export interface NovaRotina {
  quando: string // = gatilho, repetido aqui pra a Tela 7 poder editar isolado
  euVou: string
  durante: string
  paraSentir: string
}

export interface Preparacao {
  acao: string
  status: 'pendente' | 'feito' | 'lembrar_depois'
  lembreteHorario: string | null
  notificacoesAtivas: boolean
}

export interface CheckInRecord {
  dia: number
  resultado: CheckInResultado
  obstaculo?: ObstaculoTipo
  observacao?: string
}

export interface AppState {
  // Tela 1 — Crie sua mudança
  objetivo: string | null
  categoria: CategoriaObjetivo
  sensivel: boolean
  avisoSegurancaVisto: boolean

  // Tela 2 — Reconheça sua situação
  reflexao: ReflexaoInicial

  // Tela 3 — Defina o que você quer
  metaFinal: string
  motivoMeta: string

  // Tela 4 — Declaração de compromisso
  declaracaoTexto: string
  declaracaoConfirmada: boolean

  // Tela 5 — Ponto de partida
  pontoPartidaRespostas: Record<string, string>
  pontoPartidaResumo: string

  // Tela 6 — Descubra seu ciclo atual
  ciclo: CicloHabito | null

  // Tela 7 — Construa a nova rotina
  novaRotina: NovaRotina | null

  // Tela 8 — Prepare o ambiente
  preparacao: Preparacao | null

  // Jornada (pós-onboarding)
  journeyStarted: boolean
  diaAtual: number // 1-45
  checkins: CheckInRecord[]
  todayChecked: boolean
  journeyComplete: boolean
}
