# Endoorfina 45 — protótipo de fluxo (lógica & UX)

Este repositório contém um **protótipo funcional só de lógica e navegação**, construído a partir de `endoorfina-45-especificacao-ux.md`. Não há design system, marca ou estilo — os componentes usam CSS mínimo apenas para ficarem clicáveis e legíveis. O objetivo é testar a viabilidade do fluxo descrito na especificação antes de qualquer trabalho visual.

## Rodando localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

## O que está implementado (itens 1-4 da "Ordem recomendada de construção", seção 16)

- **Onboarding completo, Telas 0 a 9** — boas-vindas, criar a mudança (com sugestões e categoria inferida automaticamente), aviso de segurança para objetivos sensíveis, reconhecer a situação (4 perguntas, só a primeira obrigatória), definir o objetivo, declaração de compromisso (confirmada segurando o botão por 2s, com leitura em voz via Web Speech API), ponto de partida (perguntas diferentes para criar vs. reduzir um comportamento), descobrir o ciclo atual (gatilho, rotina atual, recompensa atual — com a explicação de cada conceito no momento do preenchimento, sem tutorial separado), construir a nova rotina (sugestão automática, sempre editável), preparar o ambiente (tarefa + lembrete opt-in, com a mensagem de contexto antes de pedir permissão de notificação) e o cartão de primeiro compromisso.
- **Tela Hoje** — ação do dia, preparação, check-in, mensagem de retorno quando há dias seguidos "sem registro".
- **Check-in diário** — Cumpri / Cumpri parcialmente / Não consegui, com pergunta de humor opcional, pergunta de obstáculo (sem linguagem de derrota) e sugestão de ajuste do sistema.
- **Jornada** — progresso de 45 dias por ciclo (1: dias 1-15, 2: 16-30, 3: 31-45), contagem de cumpridos/parciais/não cumpridos/sem registro, marcos pessoais (sem ranking, sem pontuação competitiva) e, para caber no MVP, "Meu ciclo" e "Reflexões" agrupados na mesma tela (permitido pela seção 4 do documento).
- **Segurança** — heurística de palavra-chave pra detectar objetivos sensíveis (álcool, fumo, substâncias, alimentação) e mostrar o aviso da seção 11 antes de criar o plano.
- **Eventos de métrica** (seção 14) — registrados no console via `logic/events.ts`, prontos pra virar chamadas de SDK de analytics real.

Nenhuma falha "zera" o progresso — não existe streak, coin ou penalidade neste protótipo, conforme a seção 8 ("o que evitar").

Um bloco de **"ferramentas de teste"** na tela Hoje permite simular um dia sem check-in, pra dar pra ver o estado "sem registro" e a mensagem de retorno sem esperar dias reais.

## O que ainda falta (itens 5-10 da ordem de construção)

- Configuração de notificações (tela Perfil).
- Revisões estruturadas dos dias 15, 30 e 45 (hoje, o dia 45 só sinaliza o fim da jornada).
- Estados de edição de objetivo / nova jornada.
- Persistência real entre sessões (hoje tudo é só em memória — recarregar a página reinicia o estado).

## Sobre o protótipo anterior

Uma versão anterior deste repositório explorava um modelo com "etapas de 15 dias", medalhas e Endoorfina Coins. A especificação atual não usa esse modelo no MVP (coins ficam para "versões posteriores", seção 12) — o modelo de dados e as telas foram reconstruídos do zero para seguir a especificação à risca. Os arquivos antigos (`Intro.tsx`, `HabitPicker.tsx`, `LoopSetup.tsx` etc.) foram esvaziados em vez de apagados, porque este ambiente não permite excluir arquivos — não são mais importados por `App.tsx`.
