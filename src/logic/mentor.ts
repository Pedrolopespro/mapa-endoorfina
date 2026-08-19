import type { JourneyData } from '../types'

/** "Como a falta de exercícios está afetando..." — frase adaptada ao
 * hábito escolhido (seção 6, Etapa 3). */
const IMPACT_PHRASES: Record<string, string> = {
  'Fazer exercícios': 'a falta de exercícios',
  'Começar a correr': 'a falta de corrida',
  'Ler mais': 'a falta de leitura',
  'Meditar': 'a falta de meditação',
  'Reduzir o álcool': 'o consumo de álcool',
  'Parar de fumar': 'o cigarro',
}

export function impactPhrase(habit: string | null): string {
  if (!habit) return 'isso'
  return IMPACT_PHRASES[habit] ?? `${habit.toLowerCase()}`
}

/** Chips de "ação" adaptados ao hábito (seção 6, Etapa 5). */
const ACTION_CHIPS: Record<string, string[]> = {
  'Fazer exercícios': ['Caminhar', 'Correr', 'Treinar em casa', 'Ir à academia', 'Pedalar'],
  'Começar a correr': ['Caminhar', 'Correr', 'Alongar antes', 'Pedalar'],
  'Ler mais': ['Ler 5 páginas', 'Ler um capítulo', 'Ouvir audiobook', 'Ler notícias'],
  'Meditar': ['Respirar fundo', 'Meditação guiada', 'Alongar em silêncio'],
  'Reduzir o álcool': ['Fazer uma pausa', 'Beber água', 'Sair para caminhar', 'Ligar para alguém'],
  'Parar de fumar': ['Fazer uma pausa', 'Beber água', 'Sair para caminhar', 'Ligar para alguém'],
}

export function actionChipsFor(habit: string | null): string[] {
  if (habit && ACTION_CHIPS[habit]) return [...ACTION_CHIPS[habit], 'Criar outra ação']
  return ['Fazer um pouco', 'Tentar por alguns minutos', 'Criar outra ação']
}

/** "Moeda da Confiança" — o nome nasce da emoção escolhida (seção 6, Etapa 7). */
const EMOTION_TO_NOUN: Record<string, string> = {
  Orgulhoso: 'do Orgulho',
  Livre: 'da Liberdade',
  Confiante: 'da Confiança',
  'No controle': 'do Controle',
  Corajoso: 'da Coragem',
  'Com energia': 'da Energia',
}

export function rewardNameFor(emotion: string | null): string {
  if (!emotion) return 'Moeda da Confiança'
  const noun = EMOTION_TO_NOUN[emotion]
  return noun ? `Moeda ${noun}` : `Moeda de ${emotion}`
}

/** Declaração de fé em si mesmo (Etapa 8) — montada a partir das
 * respostas do chat, no mesmo espírito da declaração sugerida na seção
 * "Etapa 8" da especificação: reconhecer o ponto de partida sem deixar
 * que ele defina a pessoa, afirmar capacidade de mudar e reforçar o
 * compromisso dos 45 dias. Fica editável antes de ser lida/gravada. */
export function buildDeclaration(j: JourneyData): string {
  const habito = (j.habit || 'mudar esse hábito').toLowerCase()
  const partes: string[] = [
    'Eu reconheço como cheguei até aqui, mas essa situação não define quem eu sou.',
    'Eu sou capaz de mudar.',
    `Escolho ${habito} e cumprir o compromisso que assumi comigo.`,
  ]
  if (j.goal) partes.push(`Meu objetivo é ${j.goal.toLowerCase()}.`)
  partes.push('Durante os próximos 45 dias, seguirei um passo de cada vez, mesmo quando não for fácil.')
  partes.push('Eu posso construir uma nova rotina e vou provar isso a mim mesmo começando hoje.')
  return partes.join(' ')
}

/** Versão curta da declaração — usada no card compacto do dashboard e no
 * início da abertura diária, onde o texto completo ocuparia espaço
 * demais (seção "Versão compacta no dashboard"). */
export function declarationExcerpt(declaration: string | null): string {
  if (!declaration) return ''
  const frases = declaration.split(/(?<=\.)\s+/)
  return frases.slice(0, 2).join(' ')
}

/** Ciclo 1 = dias 1-15, Ciclo 2 = dias 16-30, Ciclo 3 = dias 31-45. */
export function cicloAtual(dia: number): 1 | 2 | 3 {
  if (dia <= 15) return 1
  if (dia <= 30) return 2
  return 3
}

export const CICLO_LABEL: Record<1 | 2 | 3, string> = {
  1: 'Construindo o começo',
  2: 'Fortalecendo o hábito',
  3: 'Consolidando a mudança',
}

export function diasAteProximaRevisao(dia: number): number {
  const ciclo = cicloAtual(dia)
  const proximaRevisao = ciclo * 15
  return Math.max(proximaRevisao - dia, 0)
}

export function saudacao(): string {
  const hora = new Date().getHours()
  if (hora < 12) return 'Bom dia'
  if (hora < 18) return 'Boa tarde'
  return 'Boa noite'
}
