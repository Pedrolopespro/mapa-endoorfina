// Templates prontos — o coração do "fluxo rápido" da auditoria de UX.
// Escolher um template já preenche deixa, nova rotina e recompensa com
// valores sensatos (smart defaults). "Rotina atual" some do caminho
// obrigatório: vira só uma sugestão pré-preenchida, editável depois no
// Mapa de Mudança de Hábitos.

export interface HabitTemplate {
  id: string
  habito: string
  deixa: string
  novaRotina: string
  recompensa: string
  rotinaAtualSugestao: string
}

export const HABIT_TEMPLATES: HabitTemplate[] = [
  {
    id: 'caminhada',
    habito: 'Ficar no sofá quando chego cansado(a)',
    deixa: 'Cheguei estressado(a) do trabalho',
    novaRotina: 'Caminhar 20 minutos',
    recompensa: 'Sensação de dever cumprido',
    rotinaAtualSugestao: 'Sento no sofá e fico no celular',
  },
  {
    id: 'agua',
    habito: 'Comer fora de hora por ansiedade',
    deixa: 'Fico ansioso(a) à noite',
    novaRotina: 'Beber um copo de água e esperar 10 minutos',
    recompensa: 'Mais controle e energia',
    rotinaAtualSugestao: 'Como qualquer coisa sem pensar',
  },
  {
    id: 'flexoes',
    habito: 'Pular o treino que planejei',
    deixa: 'Bateu preguiça na hora do treino',
    novaRotina: 'Fazer 10 flexões agora mesmo',
    recompensa: 'Orgulho de mim mesmo(a)',
    rotinaAtualSugestao: 'Adio o treino para "depois"',
  },
  {
    id: 'alongamento',
    habito: 'Dormir tarde demais',
    deixa: 'Antes de dormir',
    novaRotina: 'Alongar por 10 minutos antes de deitar',
    recompensa: 'Sono melhor à noite',
    rotinaAtualSugestao: 'Fico no celular até tarde',
  },
  {
    id: 'gratidao',
    habito: 'Ficar preso(a) no celular',
    deixa: 'Fico entediado(a)',
    novaRotina: 'Anotar 3 coisas boas do dia',
    recompensa: 'Mais presença e menos ansiedade',
    rotinaAtualSugestao: 'Fico rolando redes sociais',
  },
]
