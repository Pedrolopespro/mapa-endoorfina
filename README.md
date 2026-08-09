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

- **Onboarding** — escolha do hábito a mudar, por chips (com opção "Outro" para texto livre).
- **Configuração do loop** — Deixa → Rotina Atual → Nova Rotina → Recompensa, uma pergunta por tela, chips + texto livre, com resumo final antes de confirmar.
- **Home** — jornada visual do dia 1 ao dia 45 (3 etapas de 15 dias), streak, saldo de Endoorfina Coins.
- **Check-in diário** — Sim / Parcial / Não, com a regra: 3 recaídas seguidas reiniciam a etapa atual (não a jornada inteira).
- **Mapa de Mudança de Hábitos** — menu à parte, com os campos reflexivos (reconheça seus erros, declaração de fé, objetivo, plano de ação), acessível a qualquer momento, sem bloquear o uso diário.
- **Celebração do dia 45** — medalha final, saldo total de coins e um teaser (ainda sem catálogo real) do próximo produto do Mundo Endoorfina — a ideia de "produto de entrada" para receita recorrente.

Um bloco de **"ferramentas de teste"** na Home permite avançar o dia manualmente — só existe para dar pra testar os 45 dias sem esperar 45 dias reais. Não faz parte do produto final.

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
