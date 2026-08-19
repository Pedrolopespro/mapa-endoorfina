# Endoorfina 45 — protótipo de fluxo (lógica & UX)

Este repositório contém um **protótipo funcional só de lógica e navegação**, para validar o fluxo de uso do app antes de qualquer trabalho visual. Não há design system, marca ou estilo — os componentes usam CSS mínimo apenas para ficarem clicáveis e legíveis.

O objetivo é permitir clicar nas telas reais, testar as regras de negócio (recaída, etapas, moedas) e só then decidir a aparência.

## Rodando localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

## O que está implementado

- **Intro (regras do jogo)** — 3 cartões puláveis explicando os 45 dias, as 3 etapas, medalhas e coins, antes de pedir qualquer decisão.
- **Escolha rápida de hábito** — templates prontos (hábito + nova rotina + deixa + recompensa já preenchidos). Sem perguntar "rotina atual" de cara. Quem quiser, pode "montar do zero" pelo fluxo completo em `/loop`.
- **Primeira conquista** — logo depois de confirmar o loop, uma tela de "hábito criado" com bônus de boas-vindas em coins. Tempo até a primeira sensação de ganho: menos de 1 minuto.
- **Home** — uma ação dominante (o check-in de hoje), com streak, coins e jornada reduzidos a informação secundária. A jornada completa das 3 etapas vive em `/jornada`, não compete mais com a ação do dia.
- **Check-in diário** — Sim / Parcial / Não. 3 recaídas seguidas reiniciam a etapa atual (não a jornada), mas a mensagem foi suavizada para "recomeçar" em vez de "reiniciar" — coins e medalhas nunca são perdidos. Há também uma chance de bônus surpresa (recompensa variável) em check-ins "sim".
- **Mapa de Mudança de Hábitos** — menu à parte, com "rotina atual" (agora aqui, não mais obrigatória no início) e os campos reflexivos do método original (reconheça seus erros, declaração de fé, objetivo, plano de ação), acessível a qualquer momento, sem bloquear o uso diário.
- **Celebração do dia 45** — medalha final, saldo total de coins e um teaser (ainda sem catálogo real) do próximo produto do Mundo Endoorfina — a ideia de "produto de entrada" para receita recorrente.

Um bloco de **"ferramentas de teste"** na Home permite avançar o dia manualmente — só existe para dar pra testar os 45 dias sem esperar 45 dias reais. Não faz parte do produto final.

### Por que essas mudanças (auditoria de UX)

O fluxo original pedia 6 decisões (hábito, deixa, rotina atual, nova rotina, recompensa, resumo) antes de qualquer sensação de conquista — alta carga cognitiva bem no momento em que o usuário ainda não confia no app. A versão atual corta isso para 1-2 telas no caminho rápido, empurra "rotina atual" (pergunta diagnóstica, não uma ação) para o menu opcional, explica as regras do jogo antes de pedir qualquer coisa, e dá a primeira recompensa em menos de um minuto.

## Regras de negócio implementadas (`src/logic/checkIn.ts`)

- Check-in "Sim": +10 coins, +1 no streak, avança a etapa.
- Check-in "Parcial": +5 coins, mantém a etapa, não conta como recaída nem constrói streak.
- Check-in "Não": zera o streak, soma 1 recaída. Na 3ª recaída seguida, a etapa atual reinicia (volta pro dia 1 daquela etapa) e o contador de recaídas zera.
- Etapa concluída (15 dias): +100 coins e badge.
- Dia 45 concluído: +500 coins, badge final e tela de celebração.

## Próximos passos sugeridos

- Validar esse fluxo clicando nas telas.
- Só depois disso, aplicar identidade visual (ver `Endoorfina45_Planejamento_App.pptx` no planejamento).
- Decidir com o time técnico se este protótipo evolui para React Native/Expo (recomendado para produção) ou se o web app é mantido como PWA leve.
