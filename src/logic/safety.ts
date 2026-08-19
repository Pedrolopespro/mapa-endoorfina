// Seção 11 do documento — Segurança e responsabilidade. Heurística simples
// de palavra-chave pra decidir se a mudança escolhida é "sensível" (álcool,
// fumo, substâncias, alimentação) e precisa do aviso antes de criar o
// plano. Um MVP real provavelmente quer uma lista curada por profissionais
// de saúde — isto é só o suficiente pra testar o FLUXO do aviso.

const SENSITIVE_KEYWORDS = [
  'álcool',
  'alcool',
  'beber',
  'bebida',
  'cigarro',
  'fumar',
  'fumo',
  'tabaco',
  'droga',
  'substância',
  'substancia',
  'medicamento',
  'remédio',
  'remedio',
  'comida',
  'comer',
  'alimentação',
  'alimentacao',
  'compulsão',
  'compulsao',
]

export function isSensitiveGoal(text: string): boolean {
  const t = text.toLowerCase()
  return SENSITIVE_KEYWORDS.some((k) => t.includes(k))
}

export const SAFETY_NOTICE =
  'O Endoorfina 45 ajuda a organizar e acompanhar seus compromissos, mas não substitui avaliação médica ou psicológica. Interromper algumas substâncias de forma repentina pode ser perigoso.'

export const SAFETY_GUIDANCE =
  'Se você sente sintomas de abstinência, risco imediato ou já tem um histórico clínico relacionado a isso, procure um profissional de saúde antes de continuar. O Endoorfina 45 não define metas de redução para essas situações.'
