# Endoorfina 45 — mockup visual (Mentor em chat + Dashboard)

Este repositório contém um **mockup de interface**, construído a partir de `docs/endoorfina-45-mockup-chat-dashboard-v1.1.md` (a v1.0, `docs/endoorfina-45-mockup-chat-dashboard.md`, continua no repo só como histórico). Ele substitui o onboarding por formulário das versões anteriores por uma conversa com o "Mentor" em formato de chat, seguida de um dashboard diário — com a paleta escura/verde e as animações descritas na especificação.

## Rodando localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

## O que está implementado

- **Apresentação** (`/apresentacao`, `screens/Apresentacao.tsx`) — primeira tela antes do chat: vídeo de boas-vindas (placeholder por enquanto — troque por um `<video>` ou embed real quando o vídeo estiver pronto) e um resumo rápido do método (Deixa → Rotina → Recompensa). Botão "Não quero ver isso de novo" grava a preferência no `localStorage` do navegador (`lib/introPreference.ts`) — é a única coisa que este protótipo guarda entre sessões, o resto do estado continua só em memória. Quem já confirmou um compromisso vai direto pro dashboard; quem já viu a apresentação vai direto pro chat.
- **Chat do Mentor em formato de story** (`/mentor`) — 13 perguntas em 8 etapas (hábito, impacto, causa, preocupação, objetivo, período/ação/duração/dias, preparação, lembrete, emoção-recompensa, declaração de fé em si mesmo, compromisso). Cada pergunta ocupa a tela inteira, com o conteúdo centralizado verticalmente e uma barra de progresso fina por pergunta no topo (estilo stories). Os botões **← voltar** e **↺ recomeçar** (com confirmação) ficam sempre visíveis no cabeçalho — voltar desfaz a última resposta e recua uma pergunta, recomeçar zera a conversa sem sair da tela. Chips de resposta rápida (única ou múltipla escolha, sempre com opção "Outro") e campo de texto livre nas perguntas abertas ficam centralizados e com alvo de toque maior (min. 44px), pensando em uso com uma mão só em aparelhos menores.
- **Declaração de fé em si mesmo** (Etapa 8, `components/chat/DeclarationFlow.tsx`) — o Mentor monta um texto de afirmação a partir das respostas (`logic/mentor.ts: buildDeclaration`), editável num card. Depois convida a pessoa a **falar em voz alta**: gravar (simulação com teleprompter, cronômetro e onda sonora, seguida de um player) ou apenas confirmar a leitura em voz alta (botão liberado após alguns segundos, evitando confirmação acidental).
- **Compromisso final** — resumo gerado a partir das respostas, confirmado com o gesto de **segurar por ~900ms** (preenchimento verde, vibração leve, ícone de check), seguido de uma transição de tela cheia antes de abrir o dashboard.
- **Dashboard** (`/dashboard`) — saudação por horário, contador de moedas, progresso dos 45 dias por ciclo (1: dias 1-15, 2: 16-30, 3: 31-45), card da ação do dia com check-in, card de recompensa/moedas, estatísticas rápidas e o card compacto "Meu compromisso comigo" com a declaração.
- **Ritual diário da declaração** (`components/dashboard/DeclarationRitual.tsx`) — no primeiro acesso do dia simulado, um modal mostra a declaração antes da tarefa (ouvir com voz do app ou ler em voz alta), com "Começar meu dia" pra liberar o dashboard. Não repete ao trocar de aba no mesmo dia; fica sempre acessível depois no card compacto (dashboard e Jornada).
- **Check-in diário** — bottom sheet com 3 opções (Consegui / Fiz uma parte / Não consegui hoje), sempre com linguagem sem punição, e recompensa variável em moedas (nunca zero, maior quando o dia é cumprido).
- **Navegação inferior** com 4 abas: Hoje (`/dashboard`), Jornada (`/jornada`), Conquistas (`/conquistas`) e Perfil (`/perfil`).
- **Jornada** — os 3 ciclos de 15 dias, marcos (1 semana, fim de cada ciclo, jornada completa), histórico de check-ins e a declaração completa.
- **Conquistas** — vitrine de moedas e teaser do "Mundo Endoorfina" (upsell), sem construir loja ou comunidade de fato.
- **Perfil** — resumo do compromisso atual, "Ver apresentação de novo" (limpa a preferência salva e reabre a tela de boas-vindas, útil pra testar), "Simular novo dia" (avança o dia e libera o ritual da declaração de novo) e "Reiniciar tudo" (jornada, dashboard e moedas — recomeça pela Apresentação).

## Simplificações assumidas (é um mockup de interface, não produção)

- O vídeo da Apresentação é um placeholder visual — sem arquivo real ainda.
- A "gravação" da declaração é só uma encenação visual (cronômetro, onda sonora, player) — não captura áudio de verdade. "Ouvir com voz do aplicativo" usa a Web Speech API do navegador.
- Sem "editar resposta anterior" por long-press nas perguntas do chat — use o botão "← voltar" no topo pra corrigir a última resposta, ou "↺ recomeçar" pra zerar a conversa toda.
- Voltar/recomeçar são só pelos botões — não implementamos toque nas bordas da tela (como em stories de verdade), pra não conflitar com o toque nos chips.
- Sem persistência entre sessões, com uma exceção: a preferência "não ver mais" da Apresentação fica salva no `localStorage`. O resto do estado (respostas, progresso, moedas) recarrega do zero ao atualizar a página.
- Recompensa variável em moedas usa uma faixa aleatória simples, não uma curva de probabilidade desenhada.

## Sobre as versões anteriores

Este repositório já passou por três reconstruções completas do modelo de dados: uma primeira versão ad-hoc com moedas/medalhas, depois uma reconstrução seguindo `docs/endoorfina-45-especificacao-ux.md` (sem moedas, sem reset de progresso), e depois o mockup Mentor + Dashboard (que reintroduz moedas como parte da experiência visual). Esta versão atual mantém o mesmo modelo de dados do mockup, só muda a apresentação do chat (story em vez de conversa rolável) e adiciona a tela de Apresentação. Os arquivos das versões anteriores (`Welcome.tsx`, `CreateChange.tsx`, `logic/journey.ts` etc.) foram esvaziados em vez de apagados, porque este ambiente não permite excluir arquivos — não são mais importados por `App.tsx`. `docs/endoorfina-45-especificacao-ux.md` continua no repositório como referência da lógica de check-in sem punição, que este mockup mantém.

## Sobre esta entrega (branch, não a `main`)

Pra não arriscar a versão já publicada em produção (`mapa-endoorfina.vercel.app`), esta leva de mudanças foi preparada pra ir numa **branch nova** em vez da `main`. A Vercel gera automaticamente uma URL de preview pra qualquer branch enviada ao GitHub (algo como `mapa-endoorfina-git-<nome-da-branch>-pedrolopespro.vercel.app`), sem tocar no domínio de produção. Só depois de revisar o preview e aprovar é que a branch deve ser mesclada na `main` — aí sim a produção atualiza sozinha.
