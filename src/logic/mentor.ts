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

/** Declaração montada a partir das respostas do chat — mostrada depois no
 * card recolhível "Por que eu comecei" do dashboard. */
export function buildDeclaration(j: JourneyData): string {
  const habito = (j.habit || 'essa mudança').toLowerCase()
  const partes: string[] = [`Eu decidi ${habito}.`]
  if (j.impact.length > 0) partes.push(`Isso afeta ${j.impact.join(', ').toLowerCase()}.`)
  if (j.goal) partes.push(`Meu objetivo é ${j.goal.toLowerCase()}.`)
  if (j.concern) partes.push(`Vou lembrar disso quando a vontade de desistir aparecer: ${j.concern.toLowerCase()}.`)
  return partes.join(' ')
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
