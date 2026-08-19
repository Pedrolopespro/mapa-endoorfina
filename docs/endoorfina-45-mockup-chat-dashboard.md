# Endoorfina 45 — Mockup do Mentor em Chat + Dashboard

**Versão:** 1.0  
**Finalidade:** especificação visual e de interação para construção de um protótipo front-end.  
**Escopo:** somente interface, animações e navegação simulada. Não implementar backend, autenticação, banco de dados ou integrações reais.

---

## 1. Objetivo do protótipo

Criar um mockup mobile-first do Endoorfina 45 em duas experiências:

1. **Conversa guiada com o Mentor Endoorfina:** coleta as informações e monta o novo hábito em uma única tela de mensagens.
2. **Dashboard da jornada:** aparece imediatamente depois que o usuário mantém pressionado por 2 segundos o botão final de compromisso.

O chat deve terminar definitivamente nesse momento. O dashboard substitui a conversa; não mostrar novas mensagens depois da confirmação.

```mermaid
flowchart LR
    A["Chat com o Mentor"] --> B["Resumo do plano"]
    B --> C["Pressionar por 2 segundos"]
    C --> D["Compromisso confirmado"]
    D --> E["Dashboard · Dia 1"]
```

---

## 2. Direção visual

### Personalidade

- Premium, humana e motivadora.
- Esportiva sem parecer uma academia genérica.
- Tecnológica sem excesso de elementos futuristas.
- Calma, segura e sem tom infantil.

### Paleta sugerida

| Uso | Cor |
|---|---|
| Fundo principal | `#080A09` |
| Superfície/cartões | `#121612` |
| Superfície elevada | `#1A201B` |
| Verde principal | `#A7FF3F` |
| Verde escuro | `#4E7D1D` |
| Texto principal | `#F4F7F2` |
| Texto secundário | `#A7B0A5` |
| Bordas | `#283027` |
| Alerta suave | `#F3C969` |

### Tipografia

- Fonte sem serifa contemporânea.
- Títulos com peso 650–750.
- Texto de conversa entre 15 e 17 px.
- Altura de linha confortável, entre 1.4 e 1.55.
- Botões e chips nunca menores que 44 px de altura.

### Estilo dos componentes

- Cantos arredondados entre 16 e 24 px.
- Sombras discretas.
- Ícones simples e lineares.
- Verde usado para ação e progresso, não em todos os elementos.
- Evitar confete, excesso de medalhas e efeitos infantis.

---

## 3. Estrutura geral do protótipo

Criar duas rotas ou dois estados de tela:

- `/mentor` — conversa de configuração.
- `/dashboard` — jornada iniciada.

Para o mockup, salvar respostas apenas no estado local da aplicação. Atualizar os cards com os valores escolhidos pelo usuário. Ao recarregar, pode reiniciar o protótipo.

### Dispositivo prioritário

- Projetar primeiro para largura de 390 px.
- Deve funcionar entre 360 e 430 px.
- No desktop, centralizar o aplicativo em uma moldura de no máximo 430 px, com fundo externo escuro.

---

## 4. Tela única do Mentor

### Cabeçalho fixo

**Esquerda:** avatar abstrato do Mentor usando o símbolo da Endoorfina.  
**Centro:**

> Mentor Endoorfina  
> Preparando sua jornada

**Direita:** botão de menu com três pontos.

O subtítulo pode mudar conforme o progresso:

- Conhecendo sua mudança
- Entendendo seu momento
- Montando sua estratégia
- Preparando seu compromisso

### Barra de progresso

Abaixo do cabeçalho, mostrar uma linha fina sem números ou quantidade de perguntas. Usar quatro estágios conceituais:

> Escolher → Entender → Preparar → Assumir

No mobile, exibir apenas o nome do estágio atual e uma barra visual.

### Área de mensagens

- Rolagem vertical.
- Mensagens do Mentor alinhadas à esquerda.
- Respostas do usuário alinhadas à direita.
- O chat deve rolar suavemente para a nova mensagem.
- Mostrar o Mentor “digitando” por 500 a 900 ms antes das mensagens principais.
- Não atrasar todas as mensagens; o efeito deve ser usado apenas nas transições.

### Compositor inferior

Fixo na parte inferior:

- campo `Escreva sua resposta…`;
- botão de microfone;
- botão enviar;
- chips de resposta rápida acima do campo;
- respeitar a área segura do celular.

Quando houver uma escolha objetiva, os chips são a ação principal. O campo de texto continua disponível com a opção `Responder com minhas palavras`.

---

## 5. Regras da conversa

### Princípios

- Uma pergunta por vez.
- Mensagens curtas, com no máximo três linhas sempre que possível.
- Respostas rápidas antes do campo livre.
- Áudio e texto disponíveis nas perguntas abertas.
- O Mentor confirma o entendimento sem repetir toda a resposta.
- O usuário pode editar a última resposta.
- O usuário pode voltar uma etapa pelo menu do cabeçalho.
- Não usar os termos técnicos “gatilho”, “rotina negativa” ou “diagnóstico”.
- A metodologia funciona por trás da conversa.

### Controles em cada resposta do usuário

Ao tocar e segurar uma mensagem enviada, abrir um menu inferior:

- Editar resposta
- Responder novamente
- Cancelar

Ao editar, remover do chat as respostas posteriores relacionadas e retomar o fluxo a partir daquele ponto.

---

## 6. Fluxo completo da conversa

### Etapa 1 — Abertura

**Mentor:**

> Olá, Pedro. Eu vou ajudar você a transformar uma mudança importante em um compromisso possível para os próximos 45 dias.

Após breve pausa:

> Não precisamos resolver tudo agora. Vamos cuidar apenas do próximo passo.

**Chips:**

- Quero começar
- Como funciona?

#### Se tocar em “Como funciona?”

**Mentor:**

> Você me conta o que deseja mudar. Depois, montamos juntos um plano simples que caiba na sua rotina.

> Você pode responder tocando nas opções, escrevendo ou enviando um áudio.

**Chip:**

- Começar minha mudança

---

### Etapa 2 — Escolha da mudança

**Mentor:**

> O que você quer começar, retomar, reduzir ou deixar para trás?

**Chips:**

- Fazer exercícios
- Ler mais
- Meditar
- Começar a correr
- Reduzir o álcool
- Parar de fumar
- Outra mudança

**Campo livre:** disponível.

#### Exemplo de resposta

**Usuário:**

> Quero começar a fazer exercícios.

**Mentor:**

> Entendi. Vamos construir o hábito de fazer exercícios.

**Chips:**

- É isso mesmo
- Quero editar

---

### Etapa 3 — Entender o momento

#### Pergunta 1

**Mentor:**

> Antes de montar seu plano, quero entender um pouco do seu momento.

> Como a falta de exercícios está afetando sua vida hoje?

**Chips com seleção múltipla:**

- Minha saúde
- Minha autoestima
- Minha energia
- Minha família
- Meu trabalho
- Minha vida financeira
- Quero explicar

Depois que selecionar um ou mais chips, mostrar:

- Confirmar resposta
- Escrever mais
- Enviar áudio

**Mentor após confirmar:**

> Entendi. Obrigado por responder com sinceridade.

#### Pergunta 2

**Mentor:**

> O que mais contribuiu para você chegar até aqui?

**Chips:**

- Falta de tempo
- Estresse
- Ansiedade
- Minha rotina
- Falta de constância
- Influência de outras pessoas
- Ainda não sei
- Quero explicar

**Mentor após confirmar:**

> Reconhecer isso já faz parte da mudança.

#### Pergunta 3

**Mentor:**

> Se nada mudar, o que mais preocupa você?

**Chips:**

- Minha saúde piorar
- Continuar me sentindo assim
- Prejudicar minha família
- Perder oportunidades
- Não alcançar meus objetivos
- Quero explicar

**Mentor após confirmar:**

> Essa resposta vai ajudar você a lembrar por que começou.

---

### Etapa 4 — Objetivo dos 45 dias

**Mentor:**

> Ao final dos 45 dias, o que você quer ter conquistado?

Para o exemplo de exercícios, mostrar:

- Treinar três vezes por semana
- Ter mais disposição
- Criar constância
- Conseguir caminhar ou correr melhor
- Definir com minhas palavras

**Exemplo do usuário:**

> Quero fazer exercícios três vezes por semana e ter mais disposição.

**Mentor:**

> Ótimo. Agora temos um destino claro.

---

### Etapa 5 — Montagem da estratégia

**Mentor:**

> Vamos encontrar um espaço real para essa mudança na sua vida.

#### Momento

**Mentor:**

> Em qual momento seria mais fácil começar?

**Chips:**

- Ao acordar
- Depois do almoço
- Ao chegar em casa
- No começo da noite
- Aos finais de semana
- Escolher outro momento

#### Ação

**Mentor:**

> E o que você realmente consegue fazer nesse momento, mesmo em um dia mais difícil?

**Chips adaptados ao hábito:**

- Caminhar
- Correr
- Treinar em casa
- Ir à academia
- Pedalar
- Criar outra ação

#### Duração

**Mentor:**

> Por quanto tempo você consegue começar?

**Chips:**

- 5 minutos
- 10 minutos
- 15 minutos
- 20 minutos
- Outro tempo

#### Frequência

**Mentor:**

> Em quais dias isso cabe melhor na sua rotina?

Mostrar seletor compacto dos dias:

`D  S  T  Q  Q  S  S`

Usar rótulos acessíveis completos ao tocar ou selecionar.

#### Card da estratégia

**Mentor:**

> Seu primeiro passo ficou assim:

**Card:**

> Quando eu chegar em casa, vou caminhar por 15 minutos às segundas, quartas e sextas.

**Ações:**

- Está possível para mim
- Ajustar estratégia

---

### Etapa 6 — Preparação

**Mentor:**

> O que pode deixar esse passo mais fácil?

**Chips:**

- Separar a roupa antes
- Deixar o tênis visível
- Organizar meu horário
- Convidar alguém
- Criar outra preparação

Após a escolha:

**Mentor:**

> Quer que eu lembre você no momento certo?

**Chips:**

- Sim, escolher horário
- Agora não

Para o mockup, abrir um seletor visual de horário. Não implementar notificações reais.

---

### Etapa 7 — Recompensa emocional

**Mentor:**

> Falta uma última coisa: dar significado a cada pequena vitória.

> Como você quer se sentir quando cumprir seu compromisso?

**Chips:**

- Orgulhoso
- Livre
- Confiante
- No controle
- Corajoso
- Com energia
- Outra emoção

Depois da escolha:

**Mentor:**

> Então, cada compromisso concluído dará a você uma **Moeda da Confiança**.

> Ela será o símbolo de mais um dia em que você cumpriu o que combinou consigo.

Mostrar uma moeda verde em animação curta, com o nome escolhido.

---

## 7. Resumo final dentro do chat

O Mentor envia o último card da conversa.

**Mentor:**

> Sua jornada está pronta. Confira antes de assumir o compromisso.

### Card “Minha jornada de 45 dias”

| Campo | Exemplo |
|---|---|
| Mudança | Fazer exercícios |
| Objetivo | Exercitar-me três vezes por semana |
| Momento | Ao chegar em casa |
| Ação | Caminhar por 15 minutos |
| Dias | Segunda, quarta e sexta |
| Preparação | Deixar o tênis visível |
| Recompensa | Moeda da Confiança |

**Ações secundárias no card:**

- Editar estratégia
- Editar respostas

**Mentor:**

> Você não precisa vencer os 45 dias agora. Precisa apenas decidir começar.

---

## 8. Botão final pressionável por 2 segundos

### Texto acima do botão

> Quando estiver pronto, mantenha o botão pressionado por 2 segundos para assumir seu compromisso.

### Botão

> **SEGURE PARA COMEÇAR**

### Comportamento obrigatório

1. O botão começa no estado normal.
2. Ao pressionar, um preenchimento verde avança da esquerda para a direita durante exatamente 2 segundos.
3. Exibir texto de apoio durante o gesto: `Continue segurando…`.
4. Aplicar vibração leve em dispositivos compatíveis ao completar.
5. Se o usuário soltar antes de 2 segundos, o preenchimento retorna suavemente ao início e nada acontece.
6. Ao completar 2 segundos, bloquear o botão e exibir um check.
7. Mostrar a confirmação por aproximadamente 900 ms.
8. Encerrar o chat e navegar automaticamente para o dashboard.

### Confirmação de transição

Mostrar sobre o chat, em tela cheia:

> Compromisso assumido.

> Seu Dia 1 começa agora.

Usar o símbolo da Endoorfina com uma animação suave de pulso. Depois, fazer transição por fade/slide para o dashboard.

### Regra definitiva

Depois da confirmação:

- não enviar nova mensagem do Mentor;
- não manter o campo de mensagem visível;
- não retornar automaticamente para o chat;
- abrir o dashboard já preenchido com os dados escolhidos;
- considerar o setup encerrado.

---

## 9. Dashboard após a confirmação

### Cabeçalho

**Saudação:**

> Boa tarde, Pedro.

**Texto secundário:**

> Sua jornada começou.

**Ações:** avatar e notificações.

### Progresso principal

Card grande:

> **Dia 1 de 45**  
> Ciclo 1 · Construindo o começo

Barra circular ou horizontal com `1/45`.

Evitar mostrar 2% em tamanho grande, pois pode transmitir que falta muito. Destacar “Dia 1”.

### Card “Seu passo de hoje”

> Quando chegar em casa, caminhe por 15 minutos.

Informações menores:

- Hoje · 18h30
- Preparação: deixar o tênis visível

**Botão principal:**

> Começar meu compromisso

**Ação secundária:**

> Lembrar mais tarde

### Card da recompensa

Exibir a moeda bloqueada:

> **Moeda da Confiança**  
> Conclua o compromisso de hoje para conquistar sua primeira moeda.

### Resumo da jornada

Três indicadores simples:

- `1` dia iniciado
- `0` moedas conquistadas
- `15` dias até a primeira revisão

### Declaração

Card recolhível:

> **Por que eu comecei**

Ao abrir, mostrar a declaração montada durante o chat.

### Navegação inferior

- Hoje
- Jornada
- Conquistas
- Perfil

Deixar **Hoje** selecionado.

---

## 10. Estados visuais do dashboard

### Antes da atividade

- Botão: `Começar meu compromisso`.
- Moeda bloqueada.
- Preparação disponível para marcar.

### Atividade iniciada

- Mostrar cronômetro ilustrativo ou estado em andamento.
- Botão: `Concluir`.
- Ação secundária: `Pausar`.

### Check-in simulado

Ao tocar em concluir, abrir bottom sheet:

> Como foi seu compromisso hoje?

- Consegui
- Fiz uma parte
- Hoje não consegui

### Ao selecionar “Consegui”

- Desbloquear a moeda.
- Animar a moeda entrando no card de conquistas.
- Atualizar o contador de 0 para 1.
- Mostrar: `Moeda da Confiança conquistada`.

Para o mockup, todas essas mudanças podem existir somente no estado local.

---

## 11. Áudio no protótipo

O botão de microfone deve existir visualmente em todas as perguntas abertas.

### Interação simulada

1. Tocar no microfone.
2. Mostrar barra de gravação, contador e animação de onda.
3. Oferecer `Cancelar` e `Concluir`.
4. Após concluir, mostrar um balão de áudio enviado.
5. Em seguida, apresentar uma transcrição simulada editável.

**Texto:**

> Entendi isto do seu áudio:

> “Estou cansado quando chego do trabalho e acabo adiando os exercícios.”

**Ações:**

- Está certo
- Editar transcrição
- Gravar novamente

Não é necessário transcrever ou armazenar áudio de verdade neste mockup.

---

## 12. Componentes necessários

- `MentorHeader`
- `ConversationProgress`
- `MentorBubble`
- `UserBubble`
- `TypingIndicator`
- `QuickReplyChips`
- `ChatComposer`
- `AudioRecorderMock`
- `EditableTranscript`
- `StrategyCard`
- `CommitmentSummaryCard`
- `HoldToConfirmButton`
- `CommitmentTransition`
- `DashboardHeader`
- `JourneyProgressCard`
- `TodayActionCard`
- `RewardCoinCard`
- `JourneyStats`
- `BottomNavigation`
- `DailyCheckinSheet`

---

## 13. Dados de demonstração

Usar estes dados como padrão quando o protótipo for aberto:

```json
{
  "name": "Pedro",
  "habit": "Fazer exercícios",
  "impact": ["Minha saúde", "Minha autoestima", "Minha energia"],
  "cause": "Minha rotina e falta de constância",
  "concern": "Continuar me sentindo assim",
  "goal": "Fazer exercícios três vezes por semana e ter mais disposição",
  "moment": "Ao chegar em casa",
  "action": "Caminhar",
  "duration": "15 minutos",
  "days": ["Segunda", "Quarta", "Sexta"],
  "preparation": "Deixar o tênis visível",
  "reminder": "18:30",
  "emotion": "Confiança",
  "reward": "Moeda da Confiança",
  "currentDay": 1,
  "totalDays": 45,
  "coins": 0
}
```

---

## 14. Critérios de aceite do mockup

- Toda a configuração acontece em uma única tela de conversa.
- O usuário consegue responder usando chips, texto ou áudio simulado.
- O chat mostra uma pergunta por vez.
- O usuário consegue editar respostas antes da confirmação final.
- O Mentor monta e apresenta a estratégia completa.
- O resumo final contém hábito, objetivo, momento, ação, frequência, preparação e recompensa.
- O botão final exige pressão contínua por 2 segundos.
- Soltar antes do tempo cancela a confirmação.
- Completar o gesto encerra o chat.
- Depois da confirmação, o dashboard aparece automaticamente.
- O dashboard utiliza as respostas da conversa.
- Não existe mensagem do Mentor depois que o compromisso é assumido.
- O dashboard apresenta Dia 1, ação de hoje, preparação, recompensa e progresso.
- O protótipo funciona bem em telas móveis de 360 a 430 px.
- Nenhuma funcionalidade depende de backend.

---

## 15. Resumo para implementação

Construir um mockup mobile-first com estética preta e verde da Endoorfina. A primeira experiência é uma conversa guiada com o Mentor Endoorfina. O usuário responde por chips, texto ou áudio simulado. O Mentor conduz a escolha do hábito, as três perguntas de reconhecimento, o objetivo, a estratégia, a preparação e a recompensa emocional.

Ao final, o chat apresenta um resumo. O usuário mantém pressionado o botão **SEGURE PARA COMEÇAR** durante 2 segundos. O preenchimento do botão mostra o progresso do gesto. Se ele soltar antes, a ação é cancelada. Se completar, aparece “Compromisso assumido. Seu Dia 1 começa agora.”, o chat termina e o dashboard é exibido automaticamente.

O dashboard começa no Dia 1 de 45 e mostra o compromisso do dia, preparação, Moeda da Confiança, progresso da jornada e navegação inferior. Todo o comportamento deve ser simulado no front-end, sem backend.
