// Roteiro da conversa com o Mentor — 13 perguntas agrupadas em 7 etapas,
// seguindo a seção 5/6 de endoorfina-45-mockup-chat-dashboard.md.
// Cada MentorStep sabe: o que perguntar (linhas, podendo variar com as
// respostas já dadas), como coletar a resposta (chips ou texto livre) e
// como gravar o valor em JourneyData.

import type { JourneyData } from '../types'
import { actionChipsFor, impactPhrase, rewardNameFor } from '../logic/mentor'

export type StepInput =
  | { kind: 'single'; options: string[]; allowOther?: boolean }
  | { kind: 'multi'; options: string[]; allowOther?: boolean; minSelected?: number }
  | { kind: 'text'; placeholder: string }
  | { kind: 'declaration' }
  | { kind: 'commit' }

export interface MentorStep {
  id: string
  etapa: number // 1 a 7 — usado pelo ConversationProgress
  lines: (j: JourneyData) => string[]
  input: StepInput | ((j: JourneyData) => StepInput)
  apply: (j: JourneyData, value: string | string[]) => Partial<JourneyData>
}

const HABIT_OPTIONS = [
  'Fazer exercícios',
  'Começar a correr',
  'Ler mais',
  'Meditar',
  'Reduzir o álcool',
  'Parar de fumar',
]

const IMPACT_OPTIONS = ['Energia no dia a dia', 'Autoestima', 'Saúde', 'Sono', 'Humor', 'Relacionamentos']

const CAUSE_OPTIONS = ['Falta de tempo', 'Falta de motivação', 'Cansaço', 'Não sei por onde começar', 'Vida bagunçada']

const MOMENT_OPTIONS = ['Manhã', 'Depois do almoço', 'Fim de tarde', 'Noite']

const DURATION_OPTIONS = ['5 minutos', '10 minutos', '15 minutos', '20 minutos ou mais']

const DAYS_OPTIONS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']

const PREPARATION_OPTIONS = [
  'Deixar tudo separado na noite anterior',
  'Colocar um lembrete visível',
  'Preparar o material com antecedência',
  'Avisar alguém que topou junto',
]

const REMINDER_OPTIONS = ['Assim que eu acordar', 'Antes do almoço', 'No fim da tarde', 'Antes de dormir']

const EMOTION_OPTIONS = ['Orgulhoso', 'Livre', 'Confiante', 'No controle', 'Corajoso', 'Com energia']

export const MENTOR_STEPS: MentorStep[] = [
  {
    id: 'habit',
    etapa: 1,
    lines: (j) => [`Oi, ${j.name}. Eu sou o Mentor — vou te ajudar a montar os próximos 45 dias.`, 'Pra começar: o que você quer mudar?'],
    input: { kind: 'single', options: HABIT_OPTIONS, allowOther: true },
    apply: (_j, v) => ({ habit: v as string }),
  },
  {
    id: 'impact',
    etapa: 1,
    lines: (j) => [`Entendi. E ${impactPhrase(j.habit)} — onde isso mais pesa hoje?`],
    input: { kind: 'multi', options: IMPACT_OPTIONS, allowOther: true, minSelected: 1 },
    apply: (_j, v) => ({ impact: v as string[] }),
  },
  {
    id: 'cause',
    etapa: 2,
    lines: () => ['O que mais tem dificultado isso até agora?'],
    input: { kind: 'single', options: CAUSE_OPTIONS, allowOther: true },
    apply: (_j, v) => ({ cause: v as string }),
  },
  {
    id: 'concern',
    etapa: 2,
    lines: () => ['Se nada mudar nos próximos meses, o que te preocupa?'],
    input: { kind: 'text', placeholder: 'Escreva com suas palavras...' },
    apply: (_j, v) => ({ concern: v as string }),
  },
  {
    id: 'goal',
    etapa: 3,
    lines: () => ['E o que você quer sentir ou alcançar daqui a 45 dias?'],
    input: { kind: 'text', placeholder: 'Escreva com suas palavras...' },
    apply: (_j, v) => ({ goal: v as string }),
  },
  {
    id: 'moment',
    etapa: 4,
    lines: () => ['Vamos montar sua rotina. Qual período do dia funciona melhor pra você?'],
    input: { kind: 'single', options: MOMENT_OPTIONS },
    apply: (_j, v) => ({ moment: v as string }),
  },
  {
    id: 'action',
    etapa: 4,
    lines: (j) => [`${j.moment ?? 'Nesse horário'}, o que você vai fazer, na prática?`],
    input: (j) => ({ kind: 'single', options: actionChipsFor(j.habit) }),
    apply: (_j, v) => ({ action: v as string }),
  },
  {
    id: 'duration',
    etapa: 4,
    lines: () => ['Quanto tempo isso vai levar?'],
    input: { kind: 'single', options: DURATION_OPTIONS },
    apply: (_j, v) => ({ duration: v as string }),
  },
  {
    id: 'days',
    etapa: 4,
    lines: () => ['Em quais dias da semana?'],
    input: { kind: 'multi', options: DAYS_OPTIONS, minSelected: 1 },
    apply: (_j, v) => ({ days: v as string[] }),
  },
  {
    id: 'preparation',
    etapa: 5,
    lines: () => ['Uma coisa que ajuda muito: o que você pode preparar com antecedência pra facilitar isso?'],
    input: { kind: 'single', options: PREPARATION_OPTIONS, allowOther: true },
    apply: (_j, v) => ({ preparation: v as string }),
  },
  {
    id: 'reminder',
    etapa: 5,
    lines: () => ['Quando você quer que eu te lembre?'],
    input: { kind: 'single', options: REMINDER_OPTIONS },
    apply: (_j, v) => ({ reminder: v as string }),
  },
  {
    id: 'emotion',
    etapa: 6,
    lines: () => ['Última pergunta: depois de fazer isso, como você quer se sentir?'],
    input: { kind: 'single', options: EMOTION_OPTIONS },
    apply: (_j, v) => ({ emotion: v as string, rewardName: rewardNameFor(v as string) }),
  },
  {
    id: 'declaration',
    etapa: 7,
    lines: () => [
      'Antes de começar, quero transformar tudo o que você declarou em palavras que possam acompanhar sua jornada.',
      'Esta será a sua declaração de fé em você mesmo.',
    ],
    input: { kind: 'declaration' },
    apply: () => ({}),
  },
  {
    id: 'commit',
    etapa: 8,
    lines: () => ['Perfeito. Aqui está o seu compromisso:'],
    input: { kind: 'commit' },
    apply: () => ({}),
  },
]

export const TOTAL_ETAPAS = 8
