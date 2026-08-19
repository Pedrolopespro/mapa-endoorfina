# Endoorfina 45 — mockup visual (Mentor em chat + Dashboard)

Este repositório contém um **mockup de interface**, construído a partir de `docs/endoorfina-45-mockup-chat-dashboard.md`. Ele substitui o onboarding por formulário das versões anteriores por uma conversa com o "Mentor" em formato de chat, seguida de um dashboard diário — com a paleta escura/verde e as animações descritas na especificação.

## Rodando localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

## O que está implementado

- **Chat com o Mentor** (`/mentor`) — 13 perguntas em 7 etapas (hábito, impacto, causa, preocupação, objetivo, período/ação/duração/dias, preparação, lembrete, emoção-recompensa, compromisso), com indicador de digitação, bolhas de mentor/usuário, chips de resposta rápida (única ou múltipla escolha, sempre com opção "Outro") e campo de texto livre nas perguntas abertas.
- **Compromisso final** — resumo gerado a partir das respostas (`logic/mentor.ts: buildDeclaration`), confirmado com o gesto de **segurar por ~900ms** (preenchimento verde, vibração leve, ícone de check), seguido de uma transição de tela cheia antes de abrir o dashboard.
- **Dashboard** (`/dashboard`) — saudação por horário, contador de moedas, progresso dos 45 dias por ciclo (1: dias 1-15, 2: 16-30, 3: 31-45), card da ação do dia com check-in, card de recompensa/moedas, estatísticas rápidas e card recolhível com a declaração ("Por que eu comecei").
- **Check-in diário** — bottom sheet com 3 opções (Consegui / Fiz uma parte / Não consegui hoje), sempre com linguagem sem punição, e recompensa variável em moedas (nunca zero, maior quando o dia é cumprido).
- **Navegação inferior** com 4 abas: Hoje (`/dashboard`), Jornada (`/jornada`), Conquistas (`/conquistas`) e Perfil (`/perfil`).
- **Jornada** — os 3 ciclos de 15 dias, marcos (1 semana, fim de cada ciclo, jornada completa) e histórico de check-ins.
- **Conquistas** — vitrine de moedas e teaser do "Mundo Endoorfina" (upsell), sem construir loja ou comunidade de fato.
- **Perfil** — resumo do compromisso atual e botão de "reiniciar jornada" para facilitar testes repetidos do fluxo do Mentor.

## Simplificações assumidas (é um mockup de interface, não produção)

- Sem gravação de áudio real — a especificação prevê um modo de resposta por voz; aqui não foi implementado.
- Sem "editar resposta anterior" por long-press — para recomeçar, use "Reiniciar jornada" em Perfil.
- Sem persistência entre sessões — recarregar a página reinicia o estado (mesma limitação das versões anteriores).
- Recompensa variável em moedas usa uma faixa aleatória simples, não uma curva de probabilidade desenhada.

## Sobre as versões anteriores

Este repositório já passou por duas reconstruções completas do modelo de dados: uma primeira versão ad-hoc com moedas/medalhas, depois uma reconstrução seguindo `docs/endoorfina-45-especificacao-ux.md` (sem moedas, sem reset de progresso). Esta versão (mockup Mentor + Dashboard) é a terceira, e reintroduz moedas — agora como parte da experiência visual pedida na nova especificação. Os arquivos das duas versões anteriores (`Welcome.tsx`, `CreateChange.tsx`, `logic/journey.ts` etc.) foram esvaziados em vez de apagados, porque este ambiente não permite excluir arquivos — não são mais importados por `App.tsx`. `docs/endoorfina-45-especificacao-ux.md` continua no repositório como referência da lógica de check-in sem punição, que este mockup mantém.
