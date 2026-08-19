import type { CategoriaObjetivo } from '../types'

// Tela 1 — Crie sua mudança
export interface ChangeSuggestion {
  label: string
  categoria: CategoriaObjetivo
}

export const CHANGE_SUGGESTIONS: ChangeSuggestion[] = [
  { label: 'Fazer exercícios', categoria: 'criar' },
  { label: 'Ler diariamente', categoria: 'criar' },
  { label: 'Meditar', categoria: 'criar' },
  { label: 'Correr', categoria: 'criar' },
  { label: 'Pedalar', categoria: 'criar' },
  { label: 'Parar de fumar', categoria: 'reduzir' },
  { label: 'Reduzir o álcool', categoria: 'reduzir' },
]

const REDUCE_HINTS = ['reduzir', 'parar', 'diminuir', 'largar', 'deixar de']

/** Pra texto livre (fora das sugestões prontas), inferimos a categoria por
 * palavras-chave — evita ter que perguntar isso como uma tela à parte,
 * seguindo o princípio "uma pergunta por tela" (a categoria não é uma
 * pergunta nova, é inferida da própria resposta). */
export function inferCategoria(texto: string): CategoriaObjetivo {
  const known = CHANGE_SUGGESTIONS.find((s) => s.label.toLowerCase() === texto.trim().toLowerCase())
  if (known) return known.categoria
  const t = texto.toLowerCase()
  return REDUCE_HINTS.some((h) => t.includes(h)) ? 'reduzir' : 'criar'
}

// Tela 6.1 — Gatilho: a especificação lista categorias (não frases prontas).
// Cada categoria tem uma frase de exemplo pra preencher o campo — o
// usuário sempre pode editar depois.
export const GATILHO_CATEGORIAS: { label: string; exemplo: string }[] = [
  { label: 'Horário', exemplo: 'No fim do dia' },
  { label: 'Lugar', exemplo: 'Quando chego em casa' },
  { label: 'Emoção', exemplo: 'Quando fico estressado(a)' },
  { label: 'Pessoa', exemplo: 'Quando estou com certas pessoas' },
  { label: 'Objeto', exemplo: 'Quando vejo algo que me lembra disso' },
  { label: 'Acontecimento', exemplo: 'Depois de uma reunião difícil' },
]

// Tela 6.3 — Recompensa atual
export const RECOMPENSA_ATUAL_CHIPS = [
  'Alívio',
  'Prazer',
  'Descanso',
  'Distração',
  'Energia',
  'Aceitação',
  'Controle',
]
