# Endoorfina 45 — Especificação de Produto e UX

**Versão:** 1.0  
**Objetivo:** orientar o design e o desenvolvimento do MVP do aplicativo de construção, redução ou substituição de hábitos em 45 dias.

---

## 1. Visão do produto

O Endoorfina 45 é uma jornada guiada de mudança comportamental. O usuário escolhe uma mudança, entende o ciclo que sustenta seu comportamento, assume um compromisso pessoal e executa pequenas ações diariamente durante 45 dias.

O aplicativo não deve parecer apenas um rastreador de hábitos. A proposta é acompanhar a pessoa desde a tomada de consciência até a construção de uma nova rotina.

### Proposta de valor

> Entenda o que mantém você preso, assuma um compromisso e transforme sua rotina em 45 dias — um dia de cada vez.

### Promessa de experiência

- Onboarding acolhedor, sem julgamento.
- Plano inicial personalizado e possível de executar.
- Check-in diário em menos de 1 minuto.
- Revisões guiadas a cada 15 dias.
- Progresso visível sem punição por falhas.
- Linguagem simples, humana e motivadora.

---

## 2. Princípios de UX

1. **Ação antes da teoria:** os conceitos são explicados quando aparecem, não em um tutorial longo.
2. **Uma pergunta por tela:** reduz cansaço e aumenta a sensação de avanço.
3. **Sem culpa:** reconhecer responsabilidade não significa humilhar ou punir o usuário.
4. **Pequenos compromissos:** o plano precisa caber na rotina real da pessoa.
5. **Progresso, não perfeição:** falhar gera aprendizado e ajuste, não perda total da jornada.
6. **Personalização com confirmação:** o sistema sugere; o usuário decide e edita.
7. **Uso diário rápido:** o aplicativo deve funcionar mesmo nos dias de baixa motivação.
8. **Segurança:** hábitos relacionados a substâncias, alimentação ou saúde exigem avisos e limites apropriados.

---

## 3. Estrutura dos 45 dias

| Ciclo | Período | Objetivo |
|---|---:|---|
| Consciência e início | Dias 1–15 | Entender o ciclo atual e cumprir o primeiro compromisso possível |
| Substituição e consistência | Dias 16–30 | Ajustar gatilhos, fortalecer a nova rotina e reduzir obstáculos |
| Consolidação e continuidade | Dias 31–45 | Tornar a mudança sustentável e preparar o plano pós-desafio |

Cada ciclo termina com uma revisão. O plano seguinte é criado a partir do comportamento real do usuário, e não apenas da intenção registrada no início.

```mermaid
flowchart LR
    A["Dias 1–15<br/>Consciência"] --> B["Revisão 1"]
    B --> C["Dias 16–30<br/>Substituição"]
    C --> D["Revisão 2"]
    D --> E["Dias 31–45<br/>Consolidação"]
    E --> F["Plano de continuidade"]
```

---

## 4. Arquitetura da experiência

```mermaid
flowchart TD
    A["Entrada"] --> B["Escolher a mudança"]
    B --> C["Reconhecer a situação"]
    C --> D["Definir o objetivo"]
    D --> E["Criar a declaração"]
    E --> F["Diagnosticar o ciclo atual"]
    F --> G["Criar o primeiro compromisso"]
    G --> H["Experiência diária"]
    H --> I["Revisão a cada 15 dias"]
    I --> J["Conclusão no dia 45"]
```

### Navegação principal após o onboarding

| Área | Função |
|---|---|
| Hoje | Exibir a ação atual, o preparo necessário e o check-in |
| Jornada | Mostrar os 45 dias, ciclos, marcos e evolução |
| Meu ciclo | Exibir gatilho, rotina atual, nova rotina e recompensa |
| Reflexões | Guardar declaração, motivos, registros e aprendizados |
| Perfil | Ajustar lembretes, acessibilidade, privacidade e conta |

Para o MVP, a navegação inferior pode ter apenas **Hoje**, **Jornada** e **Perfil**. “Meu ciclo” e “Reflexões” podem aparecer dentro de Jornada.

---

## 5. Fluxo de entrada e onboarding

### Tela 0 — Boas-vindas

**Objetivo:** comunicar rapidamente o valor do produto.

**Título:** Sua mudança começa com um compromisso.

**Texto:** Em 45 dias, você vai entender sua rotina, criar um plano possível e acompanhar sua evolução diariamente.

**Ação principal:** Começar minha jornada

**Ação secundária:** Já tenho uma jornada

---

### Tela 1 — Crie sua mudança

Esta tela reaproveita o conceito original do protótipo.

**Título:** O que você quer mudar em 45 dias?

**Campo com exemplo digitado e opaco:**

> Ex.: fazer exercícios, ler diariamente ou reduzir o álcool…

**Sugestões rápidas:**

- Fazer exercícios
- Ler diariamente
- Meditar
- Correr
- Pedalar
- Parar de fumar
- Reduzir o álcool
- Criar outro hábito

**Regra:** o usuário pode escolher uma sugestão e editar o texto.

**Ação:** Continuar

**Validação:** entre 3 e 120 caracteres.

**Observação de linguagem:** usar “mudança” no título permite contemplar tanto a criação quanto a redução ou abandono de um hábito.

---

### Tela 2 — Reconheça sua situação

**Objetivo:** promover consciência sem provocar culpa.

Mostrar uma pergunta por vez:

1. O que está acontecendo hoje?
2. Como isso tem afetado sua vida?
3. Por que você acredita que chegou a essa situação?
4. O que poderá acontecer se nada mudar?

**Tipo de resposta:** texto livre, com opção de áudio transcrito em versão futura.

**Ação:** Continuar

**Alternativa:** Prefiro responder depois

**Regra:** a primeira resposta deve ser obrigatória; as demais podem ser puladas para reduzir abandono.

---

### Tela 3 — Defina o que você quer

**Título:** Onde você quer chegar?

**Pergunta:** Ao final dos 45 dias, qual mudança você quer perceber na sua vida?

**Exemplo:**

> Quero reduzir o consumo de álcool e recuperar o controle da minha rotina.

**Pergunta complementar:** Por que isso é importante para você?

**Ação:** Esse é o meu objetivo

---

### Tela 4 — Declaração de compromisso

**Objetivo:** transformar respostas em um compromisso emocional.

O sistema gera uma declaração editável:

> Eu reconheço que [situação atual]. Isso tem afetado [impacto]. Essa situação não define quem eu sou. Sou capaz de mudar e assumo o compromisso de [objetivo] nos próximos 45 dias.

**Ações disponíveis:**

- Editar declaração
- Ouvir declaração
- Gravar com minha voz — pós-MVP
- Confirmar segurando o botão por 2 segundos

**Botão:** Eu assumo este compromisso

Após confirmar, usar uma animação breve e sóbria. Evitar confete infantilizado.

---

### Tela 5 — Ponto de partida

**Título:** Como é sua rotina hoje?

As perguntas mudam conforme o objetivo. Exemplos:

#### Para criar um hábito

- Quantas vezes por semana você já faz isso?
- Em qual horário seria mais fácil começar?
- Quanto tempo você consegue dedicar?
- O que costuma impedir você?

#### Para reduzir um comportamento

- Com que frequência isso acontece?
- Qual é a quantidade ou duração média?
- Em qual horário costuma acontecer?
- Onde e com quem normalmente acontece?

**Saída visual:**

> Seu ponto de partida: você realiza essa atividade 1 vez por semana, geralmente à noite.

O usuário deve confirmar ou editar o resumo.

---

### Tela 6 — Descubra seu ciclo atual

Não apresentar um tutorial separado antes desta etapa. Cada conceito recebe uma explicação curta no momento do preenchimento.

#### 6.1 Gatilho

**Texto de apoio:** Gatilho é o que inicia a vontade ou lembra você de agir.

**Pergunta:** O que costuma acontecer antes desse comportamento?

**Sugestões:** horário, lugar, emoção, pessoa, objeto ou acontecimento.

#### 6.2 Rotina atual

**Texto de apoio:** Rotina é o que você faz quando o gatilho aparece.

**Pergunta:** O que você normalmente faz em seguida?

#### 6.3 Recompensa atual

**Texto de apoio:** Recompensa é o que você sente ou consegue logo depois.

**Pergunta:** O que você procura sentir ou obter?

**Sugestões:** alívio, prazer, descanso, distração, energia, aceitação ou controle.

#### Resumo do ciclo

```mermaid
flowchart LR
    A["Gatilho"] --> B["Rotina atual"]
    B --> C["Recompensa percebida"]
```

**Ação:** Este é o meu ciclo

---

### Tela 7 — Construa a nova rotina

Esta tela substitui e amplia a antiga “Como alcançar seu novo hábito”.

**Título:** O que você fará quando o gatilho aparecer?

O sistema sugere uma nova rotina com base nas respostas, mas o usuário precisa confirmar.

Estrutura:

- **Quando:** gatilho identificado.
- **Eu vou:** nova ação específica.
- **Durante:** duração ou quantidade.
- **Para sentir/conquistar:** recompensa saudável ou benefício desejado.

Exemplo:

> Quando eu chegar em casa estressado, vou caminhar por 10 minutos antes de decidir se vou beber, para relaxar e recuperar o controle.

**Ações:**

- Aceitar sugestão
- Editar ação
- Criar outra ação

---

### Tela 8 — Prepare o ambiente

**Título:** O que precisa estar pronto?

O aplicativo sugere uma tarefa de preparação:

> Separe a roupa de exercício antes de dormir.

ou

> Retire do ambiente a quantidade que você decidiu não consumir amanhã.

**Opções:**

- Fazer agora
- Lembrar mais tarde
- Trocar preparação

Se escolher lembrete:

- Selecionar horário
- Selecionar dias
- Autorizar notificações somente depois de explicar o benefício

**Mensagem antes da permissão:**

> Podemos lembrar você no momento em que a preparação precisa acontecer.

---

### Tela 9 — Primeiro compromisso

**Título:** Seu primeiro compromisso está pronto

Mostrar um cartão resumido:

- Objetivo de 45 dias
- Compromisso dos primeiros 15 dias
- Gatilho principal
- Nova rotina
- Horário do lembrete
- Primeira revisão

**Ação principal:** Começar o Dia 1

**Ação secundária:** Ajustar meu plano

---

## 6. Experiência diária

### Tela inicial — Hoje

Deve responder imediatamente a três perguntas:

1. O que preciso fazer hoje?
2. Quando devo fazer?
3. Como registro meu resultado?

#### Estrutura sugerida

**Topo:** Dia 7 de 45 · Ciclo 1

**Mensagem curta:**

> Hoje você não precisa vencer os 45 dias. Só precisa cumprir o compromisso de hoje.

**Cartão principal:**

- Ação do dia
- Horário
- Duração ou quantidade
- Botão “Começar agora”

**Cartão de preparação:**

- Tarefa necessária
- Botão “Já preparei”

**Check-in:** disponível no horário definido ou após iniciar a atividade.

---

### Check-in diário

**Pergunta principal:** Como foi seu compromisso hoje?

**Respostas:**

- Cumpri
- Cumpri parcialmente
- Não consegui

#### Se cumpriu

Perguntar opcionalmente:

> Como você se sente agora?

Mostrar progresso e reforço curto:

> Você cumpriu 6 dos últimos 7 compromissos.

#### Se cumpriu parcialmente

Perguntar:

> O que você conseguiu fazer?

Depois:

> Um resultado parcial ainda mostra avanço. Amanhã, vamos manter ou ajustar o compromisso?

#### Se não conseguiu

Não usar “você perdeu”, “sequência quebrada” ou tela vermelha.

Perguntar:

> O que dificultou seu compromisso hoje?

Opções:

- Esqueci
- Faltou tempo
- O gatilho foi muito forte
- Meu plano estava difícil
- Meu ambiente atrapalhou
- Aconteceu um imprevisto
- Outro motivo

Em seguida:

> O que pode facilitar amanhã?

O sistema sugere reduzir, reagendar, preparar o ambiente ou manter o plano.

---

## 7. Revisões dos dias 15, 30 e 45

### Revisão do dia 15

**Objetivo:** avaliar o plano inicial e iniciar a substituição consciente.

Perguntas:

- O que melhorou desde o primeiro dia?
- Qual gatilho apareceu com mais frequência?
- O que mais dificultou sua mudança?
- Qual nova rotina funcionou melhor?
- O compromisso estava fácil, possível ou difícil demais?

**Saída:** manter, aumentar, reduzir ou substituir a ação.

### Revisão do dia 30

**Objetivo:** fortalecer consistência e autonomia.

Perguntas:

- Em quais situações você já consegue escolher diferente?
- Qual recompensa positiva começou a perceber?
- O que ainda depende de esforço excessivo?
- Que mudança no ambiente pode ajudar no ciclo final?

**Saída:** plano dos últimos 15 dias.

### Revisão do dia 45

**Objetivo:** celebrar evidências reais e criar continuidade.

Mostrar:

- Ponto de partida
- Situação atual
- Dias cumpridos e parciais
- Gatilhos mais frequentes
- Rotinas que mais funcionaram
- Declaração inicial
- Aprendizados registrados

**Pergunta final:** Como você quer continuar a partir de amanhã?

Opções:

- Manter este hábito
- Avançar para um novo nível
- Começar outra mudança
- Fazer uma pausa planejada

---

## 8. Progresso e recompensa

### Indicadores recomendados

- Dia atual de 45
- Percentual da jornada concluída
- Compromissos cumpridos, parciais e não cumpridos
- Evolução da frequência, quantidade ou duração
- Ciclos concluídos
- Marcos pessoais registrados

### O que evitar

- Sequência que volta a zero após uma falha
- Ranking entre usuários no MVP
- Linguagem de derrota
- Excesso de pontos, medalhas e animações
- Comparações que possam gerar vergonha

### Recompensas adequadas

- Mensagens ligadas ao progresso real
- Desbloqueio da revisão do ciclo
- Resumo visual de evolução
- Marcos como “primeira semana”, “primeiro gatilho superado” e “primeiro ciclo concluído”
- Endoorfina Coins em fase futura, vinculadas a ações verificáveis e sem promessas financeiras

---

## 9. Notificações

As notificações devem estar ligadas a ações, não a frases motivacionais genéricas.

| Momento | Exemplo |
|---|---|
| Preparação | Separe agora o que você precisa para cumprir o compromisso de amanhã. |
| Início | Seu compromisso de hoje começa em 10 minutos. |
| Check-in | Como foi sua mudança hoje? Leva menos de um minuto. |
| Retorno | Ontem foi difícil. Hoje você pode recomeçar com uma ação menor. |
| Revisão | Você chegou ao Dia 15. Vamos ajustar o próximo ciclo com base no que funcionou. |

### Regras

- No máximo três notificações por dia e, idealmente, uma ou duas.
- Respeitar fuso horário e período de silêncio.
- Permitir configurar cada categoria.
- Não exibir detalhes sensíveis na tela bloqueada sem consentimento.

---

## 10. Estados importantes

### Usuário abandona o onboarding

- Salvar cada resposta automaticamente.
- Retomar exatamente na última pergunta.
- Exibir “Continuar minha jornada”, nunca “Recomeçar cadastro”.

### Usuário fica dias sem entrar

**Mensagem:**

> Sua jornada não acabou. Vamos entender o que aconteceu e criar um retorno possível.

Opções:

- Retomar o compromisso
- Tornar o compromisso mais simples
- Alterar horário
- Revisar meu objetivo

Não avançar dias automaticamente sem explicar. Registrar dias sem check-in como “sem registro”, e não como falha.

### Usuário quer alterar o objetivo

- Permitir pequenos ajustes dentro da mesma jornada.
- Mudança completa de objetivo cria uma nova jornada.
- Preservar o histórico anterior.

### Usuário conclui antes do prazo

- Manter o acompanhamento até o Dia 45 com foco em consolidação.
- Não incentivar aumento automático e potencialmente inseguro da meta.

---

## 11. Segurança e responsabilidade

O aplicativo não deve prescrever tratamento, diagnosticar dependência nem definir sozinho reduções de álcool, nicotina, medicamentos ou outras substâncias.

Para objetivos sensíveis:

- Exibir aviso antes da criação do plano.
- Orientar busca de profissional de saúde quando houver consumo elevado, sintomas de abstinência, risco imediato ou histórico clínico relevante.
- Não gerar metas automáticas de redução sem critérios clínicos validados.
- Oferecer acesso fácil a ajuda emergencial e contatos definidos para o país do usuário.
- Separar claramente orientação comportamental de recomendação médica.

**Texto sugerido:**

> O Endoorfina 45 ajuda a organizar e acompanhar seus compromissos, mas não substitui avaliação médica ou psicológica. Interromper algumas substâncias de forma repentina pode ser perigoso.

---

## 12. Escopo recomendado do MVP

### Incluir

- Cadastro e autenticação
- Criação de uma jornada ativa
- Onboarding guiado
- Objetivo e declaração editáveis
- Registro de gatilho, rotina e recompensa
- Compromisso dos primeiros 15 dias
- Tarefa de preparação
- Lembretes locais ou push
- Check-in diário com três respostas
- Registro de obstáculos
- Progresso de 45 dias
- Revisões nos dias 15, 30 e 45
- Histórico básico da jornada
- Avisos de segurança

### Deixar para versões posteriores

- Inteligência artificial conversacional completa
- Gravação da declaração por voz
- Comunidade e grupos
- Ranking
- Endoorfina Coins
- Integração com smartwatch
- GPS e corrida virtual
- Marketplace de recompensas
- Planos criados por profissionais
- Múltiplas jornadas simultâneas

---

## 13. Modelo de dados conceitual

| Entidade | Campos principais |
|---|---|
| Usuário | id, nome, e-mail, fuso, preferências de notificação |
| Jornada | id, usuário, objetivo, categoria, início, dia atual, status |
| Reflexão inicial | situação, impacto, causa percebida, risco de não mudar |
| Declaração | texto, data de confirmação, versão |
| Ciclo do hábito | gatilho, rotina atual, recompensa atual, nova rotina, nova recompensa |
| Compromisso | ciclo, ação, frequência, horário, duração/quantidade, dificuldade |
| Preparação | ação, horário, status |
| Check-in | data, resultado, quantidade/duração, humor, obstáculo, observação |
| Revisão | dia 15/30/45, respostas, decisão, novo compromisso |
| Notificação | tipo, horário, dias, ativa, conteúdo sensível permitido |

---

## 14. Eventos para métricas de produto

| Evento | Finalidade |
|---|---|
| onboarding_started | Medir início da jornada |
| goal_created | Medir escolha do objetivo |
| recognition_completed | Medir conclusão da reflexão |
| declaration_confirmed | Medir compromisso emocional |
| habit_loop_completed | Medir diagnóstico concluído |
| first_commitment_created | Medir ativação real |
| notification_enabled | Medir adesão aos lembretes |
| daily_checkin_completed | Medir uso diário |
| daily_checkin_missed | Identificar risco de abandono |
| cycle_review_completed | Medir retenção nos dias 15 e 30 |
| journey_completed | Medir conclusão do desafio |
| next_journey_started | Medir continuidade e valor recorrente |

### Métrica principal do MVP

**Percentual de usuários que completam pelo menos 10 check-ins nos primeiros 15 dias.**

Essa métrica avalia se o aplicativo realmente entrou na rotina, antes de medir apenas downloads ou cadastros.

---

## 15. Critérios de aceitação essenciais

- O usuário consegue iniciar uma jornada sem precisar conhecer os termos do método.
- O progresso do onboarding é salvo automaticamente.
- O usuário consegue editar qualquer sugestão antes de confirmar.
- O check-in diário pode ser concluído em menos de 60 segundos.
- Uma falha não apaga o progresso anterior.
- Dias sem acesso aparecem como “sem registro”.
- O plano é revisto obrigatoriamente nos dias 15 e 30.
- A jornada termina com uma comparação entre ponto de partida e situação atual.
- Objetivos sensíveis recebem tratamento e avisos apropriados.
- O usuário controla notificações e a exibição de conteúdo sensível.

---

## 16. Ordem recomendada de construção

1. Estrutura da jornada e modelo de dados.
2. Onboarding das telas 0 a 9.
3. Tela Hoje e check-in diário.
4. Progresso e histórico.
5. Notificações.
6. Revisão do Dia 15.
7. Revisões dos dias 30 e 45.
8. Estados de abandono, retorno e edição.
9. Métricas de produto.
10. Testes de usabilidade e segurança.

---

## 17. Resumo executivo para o time

O MVP começa com uma única jornada ativa de 45 dias. O usuário escolhe o que quer mudar, reconhece sua situação, define o objetivo, confirma uma declaração pessoal, identifica gatilho, rotina e recompensa e cria um primeiro compromisso de 15 dias.

Depois do onboarding, a tela **Hoje** se torna o centro do produto. Ela apresenta uma ação, uma preparação e um check-in rápido. Nos dias 15 e 30, o aplicativo usa os registros reais para ajustar o ciclo seguinte. No Dia 45, mostra a evolução e oferece continuidade.

O sucesso da experiência depende menos da quantidade de funcionalidades e mais de três pontos: compromisso inicial significativo, uso diário simples e revisão inteligente do plano.
