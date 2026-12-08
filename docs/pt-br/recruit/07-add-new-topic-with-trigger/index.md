---
prev:
  text: Crie um agente personalizado usando linguagem natural com IA
  link: /pt-br/recruit/06-create-agent-from-conversation
next:
  text: Aprimore as interações dos usuários em tópicos com Adaptive Cards
  link: /pt-br/recruit/08-add-adaptive-card
short-description: Use tópicos para definir caminhos personalizados de perguntas e respostas
difficulty: 1
codename: OPERAÇÃO MANTER O FOCO
time: 60
harness: standard
tags:
  - topics
  - triggers
products:
    - copilot-studio
    - sharepoint
industries:
  - it
created-date: 2025-08-20
last-edited-date: 2026-08-06
---
# 🚨 Missão 07: adicione um novo tópico com gatilho e nós {#mission-07-add-new-topic-with-trigger-and-nodes}

<mission-meta />

> [!NOTE]
> As capturas de tela e os arquivos de apoio permanecem em inglês. Use os controles conforme os rótulos fornecidos nas instruções.

🎥 **Assista ao passo a passo**

[![Vídeo de passo a passo: adicione um tópico com gatilhos](/recruit/07-add-new-topic-with-trigger/assets/video-thumbnail.jpg)](https://www.youtube.com/watch?v=7iPAZaA8nJs "Assista ao passo a passo no YouTube")

## 🎯 Resumo da missão {#mission-brief}

Boas-vindas de volta, Recruit. Você criou um agente que escuta, aprende e responde a perguntas. Agora, vai ensiná-lo a responder a solicitações específicas com precisão.

Com tópicos e gatilhos, seu agente pode:

> [!IMPORTANT] Esta missão usa a experiência clássica do Copilot Studio
> As capturas de tela desta missão mostram o **harness padrão** do Copilot Studio. Se a interface estiver diferente, confira qual harness o agente usa e consulte o [guia para acessar agentes no harness padrão](https://learn.microsoft.com/pt-br/microsoft-copilot-studio/agents-experience/switch-experiences).

- Reconhecer intenções

- Direcionar conversas com lógica

- Coletar e armazenar variáveis

- Disparar fluxos e executar ações

Você não está apenas criando diálogos: está conectando seu córtex de tomada de decisões. Boas-vindas ao Nexus Neural.

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. O que são tópicos e como criam conversas estruturadas
1. Como gatilhos e nós de conversa definem um tópico
1. Como o Power Fx adiciona lógica dinâmica aos nós de conversa
1. Como criar um tópico personalizado para uma solicitação específica do usuário
1. Como conectar um tópico a dados do SharePoint

## 🤔 O que é um tópico? {#what-is-a-topic}

Um tópico é uma conversa estruturada que ajuda seu agente a responder a perguntas ou tarefas específicas dos usuários. Pense em um tópico como uma miniconversa ou tarefa que seu agente pode atender. Cada tópico é projetado para responder a uma pergunta ou solicitação específica.

### 🌌 Propósito de um tópico {#purpose-of-a-topic}

Existem três propósitos comuns para tópicos, com base nas necessidades dos usuários:

**Informativo** — responde a perguntas como:

- `O que é …?`
- `Quando será …?`
- `Por que …?`
- `Você pode me dizer …?`

**Conclusão de tarefas** — ajuda os usuários a _fazer_ algo:

- `"Quero …"`
- `"Como faço para …?"`
- `"Preciso de …?"`

**Solução de problemas** — resolve problemas:

- `Algo não está funcionando …`
- `Estou recebendo uma mensagem de erro …`
- `Estou vendo algo inesperado …?`

Você também pode criar tópicos para perguntas ambíguas, como `Preciso de ajuda`, que pedem mais detalhes antes de continuar.

## 🐦 Por que os tópicos são úteis? {#why-are-topics-useful}

Os tópicos ajudam você a:

- Organizar o conhecimento do agente.

- Tornar as conversas naturais.

- Resolver os problemas dos usuários de forma eficaz.

## 🪺 Tipos de tópicos {#types-of-topics}

1. **Tópicos do sistema** — são nativos e lidam com eventos comuns, como:
    - Iniciar uma conversa
    - Encerrar uma conversa
    - Tratar erros
    - Pedir que os usuários entrem na conta
    - Encaminhar para um atendente humano

1. **Tópicos personalizados** — você os cria para lidar com tarefas ou perguntas específicas, como:
    - Solicitação de licença de funcionário
    - Solicitação de dispositivo novo ou substituto

![Tipos de tópicos](/recruit/07-add-new-topic-with-trigger/assets/7.0_01_Topics.png)

## 🧬 Anatomia de um tópico {#anatomy-of-a-topic}

Cada tópico geralmente contém o seguinte.

### 🗣️ Frases de gatilho {#trigger-phrases}

São palavras ou frases que os usuários podem dizer para iniciar o tópico.

**Exemplos:**

Para um tópico de solicitação de licença, as frases de gatilho poderiam ser:

- `Quero tirar férias`
- `Solicitar férias`
- `Pedir folga`
- `Como envio uma solicitação de licença?`

Para um tópico de solicitação de dispositivo, as frases de gatilho poderiam ser:

- `Preciso de um dispositivo novo`
- `Posso solicitar um dispositivo?`
- `Você pode me ajudar com uma solicitação de dispositivo`

### 💬 Nós de conversa {#conversation-nodes}

Um tópico é composto por nós, que são as etapas seguidas pelo agente depois que o tópico é acionado. Você conecta essas etapas para criar um fluxo de conversa que o agente segue ao interagir com os usuários.

Pense neles como instruções ou ações, como:

- Fazer perguntas ao usuário
- Enviar mensagens
- Chamar um serviço externo, como um sistema de gerenciamento de licenças
- Definir ou verificar variáveis
- Usar condições para ramificar a conversa
- Direcionar para outro tópico

![Nós de conversa](/recruit/07-add-new-topic-with-trigger/assets/7.0_03_ConversationNodes.png)

Estes são os principais tipos de nós que você pode adicionar a um agente:

#### Send a message (enviar uma mensagem) {#send-a-message}

- **Propósito** — envia uma mensagem ao usuário.
- **Exemplo** — `Obrigado pela sua solicitação! Vou ajudar com isso.`

Esse nó permite ao agente enviar mensagens aos usuários, que podem ser texto simples ou conteúdo avançado, como imagens, vídeos, cartões, respostas rápidas e Adaptive Cards.

Você pode personalizar mensagens usando variáveis, adicionar várias variações para diversificá-las e até personalizar a saída de voz para canais habilitados para voz.

> [!TIP]
> Pense nele como um bloco “diga algo” que ajuda seu agente a se comunicar de forma clara e interativa.

#### Ask a question (fazer uma pergunta) {#ask-a-question}

- **Propósito** — faz uma pergunta ao usuário e aguarda a resposta.
- **Exemplo** — `Quais são as datas das suas férias?`

Esse nó é usado para pedir informações específicas durante uma conversa e armazenar as respostas em variáveis para uso posterior.

Você pode personalizar o tipo de pergunta, como entrada de texto, ou usar entidades para uma lista definida de valores à escolha do usuário, além de definir como o agente deve se comportar se o usuário der uma resposta inválida ou pular a pergunta.

Ele também oferece suporte a conteúdo avançado, como imagens e respostas rápidas, e permite ajustar configurações de validação, repetição de perguntas e interrupções para que a conversa flua bem.

> [!TIP]
> Pense nele como um bloco “pergunte e escute” que ajuda seu agente a interagir de maneira estruturada conforme sua definição.

#### Ask with adaptive card (perguntar com Adaptive Card) {#ask-with-adaptive-card}

- **Propósito** — envia um cartão interativo e avançado usando JSON.
- **Exemplo** — um cartão que exibe um seletor de data de calendário para o usuário escolher uma data.

Esse nó mostra cartões interativos que os usuários podem preencher e enviar, como formulários com caixas de texto, botões e imagens. Ele captura a entrada do usuário e a armazena em variáveis que o agente pode usar depois na conversa.

> [!TIP]
> Pense nele como um bloco personalizável de “criador de formulários”, que torna o agente mais envolvente e capaz de coletar informações detalhadas.

#### Add a condition (adicionar uma condição) {#add-a-condition}

- **Propósito** — adiciona lógica à conversa. Verifica algo e decide o que fazer em seguida.
- **Exemplo** — se o usuário disser `Yes` (sim), vá para a próxima etapa. Se disser `No` (não), encerre a conversa.

Esse nó cria pontos de decisão no fluxo de conversa verificando se uma variável atende a certos critérios. Conforme a condição seja verdadeira ou falsa, o agente segue caminhos diferentes.

> [!TIP]
> Pense nele como um bloco “if-else” que ajuda o agente a decidir dependendo da entrada do usuário ou dos dados armazenados em variáveis.

#### Variable management (gerenciamento de variáveis) {#variable-management}

- **Propósito** — armazena ou limpa informações (chamadas variáveis) durante a conversa.
- **Exemplo** — salva a data selecionada pelo usuário no nó Ask a question que exibe um Adaptive Card.

Esse nó permite armazenar e gerenciar informações durante uma conversa, como nome, resposta ou preferências de um usuário. As variáveis podem conter texto, números ou datas, e ter escopo de um tópico, ser compartilhadas entre tópicos ou vir do sistema ou ambiente.

> [!TIP]
> Pense nele como uma “caixa de memória” que ajuda o agente a lembrar informações e usá-las conforme a conversa continua.

#### Topic management (gerenciamento de tópicos) {#topic-management}

- **Propósito** — move a conversa para outro tópico ou etapa, transfere a conversa ou encerra o tópico ou a conversa.
- **Exemplo** — redireciona para um tópico “Política de licenças”.

Esse nó permite ao agente saltar de um tópico para outro sem reiniciar a conversa, encerrar o tópico, transferir ou encerrar a conversa ou ir a outra etapa do mesmo tópico. Ele ajuda a orientar os usuários pelas partes do fluxo, com transições suaves entre tópicos, e você pode passar variáveis entre eles para manter o contexto.

> [!TIP]
> Pense nele como um bloco “vá para outra seção/etapa” que torna o agente flexível ao conversar.

#### Add a tool (adicionar uma ferramenta) {#add-a-tool}

- **Propósito** — conecta ferramentas como conectores, fluxos de agente, prompts, pesquisa personalizada, consulta de pesquisa, habilidades e Model Context Protocol.
- **Exemplo** — fluxo de agente executado depois que o usuário envia uma solicitação de férias.

Esse nó dá ao agente a capacidade de interagir com sistemas externos ou executar tarefas específicas, como enviar e-mails, consultar a previsão do tempo ou acessar bancos de dados. Você pode adicionar ferramentas usando conectores nativos, APIs personalizadas, fluxos de agente, prompts ou conectar servidores Model Context Protocol (MCP), e até automação de _interface gráfica de usuário_ para aplicativos de desktop pela ferramenta de uso do computador.

> [!TIP]
> Pense nas ferramentas como “blocos de ação” que dão ao agente superpoderes para fazer coisas além de _conversar_, como chamar uma API, executar um processo ou coletar entradas automaticamente.

#### Nó Generative answers (respostas generativas) {#generative-answers-node}

- **Propósito** — usa um modelo de linguagem grande para gerar respostas naturais, semelhantes às humanas, com base na pergunta do usuário e nos dados conectados.
- **Exemplo** — usa a fonte de conhecimento conectada que contém informações sobre direitos a férias para responder a perguntas sobre solicitações de férias.

Esse nó permite ao agente responder usando informações de várias fontes de conhecimento, como sites, documentos, SharePoint ou dados personalizados. Pode ser usado como alternativa quando nenhum tópico correspondente é encontrado ou dentro de um tópico para fornecer respostas mais detalhadas e dinâmicas com base em fontes específicas configuradas.

> [!TIP]
> Pense nele como um “bloco de resposta inteligente” que ajuda o agente a dar respostas úteis e precisas pesquisando conteúdo confiável definido por você.

#### Nó HTTP request (solicitação HTTP) {#http-request-node}

- **Propósito** — conecta o agente a sistemas externos enviando chamadas de API (por exemplo, `GET` ou `POST`) para buscar ou atualizar dados.
- **Exemplo** — quando o usuário pergunta seu saldo de férias, o agente realiza uma solicitação `GET` ao sistema de gerenciamento de licenças, extrai `remainingLeaveDays` da resposta da API e responde com o valor.

Esse nó permite ao agente conectar-se a sistemas externos por chamadas de API REST, como solicitações `GET` ou `POST`. Você pode personalizar cabeçalhos, corpo e até usar Power Fx para incluir dados dinâmicos e armazenar a resposta em variáveis para uso posterior.

> [!TIP]
> Pense nele como um bloco “vá buscar informações” que ajuda o agente a conversar com outros serviços, como recuperar dados do usuário ou enviar dados a outro sistema.

#### Send an event (enviar um evento) {#send-an-event}

- **Propósito** — permite ao agente enviar ações que não são mensagens, como atualizações do sistema ou gatilhos de ferramentas, ao cliente ou canal, ajudando-o a executar tarefas.
- **Exemplo** — reagir à entrada de um usuário no chat exibindo uma mensagem de boas-vindas.

Esse nó permite ao agente enviar ações que não são mensagens a sistemas externos ou canais, que podem decidir como responder. Você dá um nome a cada evento e anexa um valor, que pode ser um número ou texto simples, uma variável ou uma fórmula Power Fx, enviado como objeto JSON.

> [!TIP]
> Pense nele como um bloco de “gatilho silencioso” que ajuda o agente a agir nos bastidores ou se comunicar com ferramentas externas sem precisar que o usuário diga nada.

## 🏋🏻‍♀️ Usar Power Fx nos seus nós {#using-power-fx-in-your-nodes}

No Copilot Studio, o Power Fx é uma linguagem de programação low-code usada para adicionar lógica e comportamento dinâmico ao agente. É a mesma linguagem do Microsoft Power Apps e foi projetada para ser simples e parecida com o Excel, facilitando o uso por desenvolvedores e não desenvolvedores.

![Expressão Power Fx](/recruit/07-add-new-topic-with-trigger/assets/7.3_09_EnterFormula.png)

### O que o Power Fx pode fazer em tópicos {#what-power-fx-can-do-in-topics}

- Definir e manipular variáveis
      - Exemplo: `Set(userName, "Adele Vance")`
- Criar condições
      - Exemplo: `If(score > 80, "Pass", "Fail")`
- Formatar e transformar dados
      - Exemplo: `Text(DateValue, "dd/mm/yyyy")`

### Por que usar Power Fx? {#why-use-power-fx}

- **Flexível:** você pode criar lógica sem escrever linhas completas de código.

- **Familiar:** se já usou fórmulas do Excel, a experiência é muito semelhante.

- **Poderoso:** permite personalizar conversas, validar entradas e controlar o comportamento do agente com base nos dados do usuário.

## 🏗️ Como criar e editar tópicos? {#how-do-i-create-and-edit-topics}

Existem duas formas de criar e editar tópicos para seus agentes.

### 1. Create from blank (criar em branco) {#_1-create-from-blank}

Permite criar fluxos de conversa personalizados do zero, adicionando ou removendo nós conforme necessário ao editar o tópico.

![Adição de um tópico](/recruit/07-add-new-topic-with-trigger/assets/7.0_04_AddATopic.png)

#### Por que isso é útil {#why-this-is-useful}

- Dá controle total sobre como seu agente responde.
- Você pode personalizar a lógica usando variáveis, Power Fx e condições.
- É perfeito para experiências adaptadas a necessidades de negócios específicas.

### 2. Add from description with Copilot (adicionar a partir de descrição com Copilot) {#_2-add-from-description-with-copilot}

Permite descrever o que você quer em linguagem natural, e o Copilot criará a conversa para você. O mesmo vale ao editar o tópico: use linguagem natural, e o Copilot revisará e modificará o tópico.

#### O que o Copilot oferece {#what-copilot-supports}

- Pode criar e editar:
      - Nós de mensagem
      - Nós de pergunta
      - Nós de condição
- Não oferece suporte a configurações avançadas, como repetir a pergunta se o usuário não responder ou gerenciar interrupções durante uma pergunta. Você ainda pode ajustar essas configurações manualmente.

#### Por que isso é útil {#why-this-is-useful-1}

- Acelera o desenvolvimento com assistência de IA.
- Permite focar na lógica e na experiência do usuário, em vez de configurações repetitivas.
- Facilita iterar e melhorar os fluxos de conversa com esforço mínimo.

#### ✨ Exemplos de prompts {#example-prompts}

- **Criar um tópico**
      - `Receba o nome, a idade e a data de nascimento de um usuário e depois repita as respostas para ele`
      - `Colete o endereço, o estado e o CEP de um usuário. O usuário deve poder tentar responder a cada pergunta até 4 vezes`

- **Editar um tópico**
      - `Adicione uma pergunta sobre a data de nascimento do usuário`
      - `Resuma as informações coletadas em um Adaptive Card.`

## 👩🏻‍🎨 Certo, como projetar tópicos para meu agente? {#ok-how-do-i-design-topics-for-my-agent}

### 🧙🏻‍♂️ Etapa 1 — entenda as necessidades dos usuários {#step-1-understand-what-users-need}

Comece identificando perguntas ou tarefas comuns que os usuários farão ao agente. Podem ser:

- Perguntas frequentes, como `a quantos dias de licença médica tenho direito?`
- Tarefas comuns que desejam concluir, como enviar um formulário
- Problemas frequentes, como dificuldades para entrar na conta

### 📦 Etapa 2 — agrupe os cenários {#step-2-group-the-scenarios}

Organize as necessidades em três categorias com base no que aprendemos sobre o propósito de um tópico:

- Informativo — o usuário quer saber algo
- Conclusão de tarefas — o usuário quer fazer algo
- Solução de problemas — o usuário precisa de ajuda para resolver um problema

### 🗺️ Etapa 3 — mapeie a conversa {#step-3-map-out-the-conversation}

Esboce um fluxo simples de como o agente deve responder:

- Comece com uma saudação ou confirmação
- Faça perguntas complementares para obter detalhes
- Forneça respostas ou execute ações

> [!TIP]
> Mantenha a conversa curta e focada. Pergunte apenas o necessário.

### 🔀 Etapa 4 — lide com diferentes tipos de conversa {#step-4-handle-different-conversation-types}

Projete para ambos:

- **Turno único** — uma pergunta, uma resposta

- **Vários turnos** — uma conversa de ida e volta com perguntas complementares

Exemplo:

- Usuário: `Quero solicitar férias.`

- Agente: `Claro! Em que data você gostaria de começar suas férias?`

- Usuário: `15 de julho`

- Agente: `Entendido. E quando suas férias terminarão?`

- Usuário: `22 de julho.`

- Agente: `Obrigado! Qual é o motivo da sua licença?`

- Usuário: `Férias em família.`

- Agente: `Obrigado pelos detalhes. Enviei sua solicitação de licença de 15 a 22 de julho para férias em família. Você receberá uma confirmação em breve.`

### 🤖 Etapa 5 — use IA para perguntas inesperadas {#step-5-use-ai-for-unexpected-questions}

Mesmo que você tenha projetado um tópico para solicitações de licença, os usuários podem fazer perguntas não cobertas diretamente. É aí que os recursos de IA, como o tópico de sistema _Conversational boosting_ (aprimoramento de conversa), são úteis.

Esse tópico inclui um nó de respostas generativas, permitindo ao agente usar imediatamente as fontes de conhecimento conectadas. Quaisquer fontes adicionadas no nível do agente são incluídas automaticamente no nó de respostas generativas do tópico de sistema _Conversational boosting_.

#### Exemplo {#example}

- Usuário: `Posso transferir dias de férias não utilizados para o próximo ano?`

Essa pergunta pode não fazer parte do fluxo predefinido, especialmente se o tópico só lida com o envio de solicitações de licença.

#### Como a IA ajuda {#how-ai-helps}

Se o agente estiver conectado aos documentos de políticas de RH ou ao site interno da empresa, a IA pode:

- Pesquisar a política de licença relevante
- Entender e resumir as regras
- O agente responde: `De acordo com a política de RH, você pode transferir dias de férias não utilizados para o próximo ano civil. Para mais detalhes, consulte a seção de política de licenças no portal de RH.`

#### Por que isso é útil {#why-this-is-useful-2}

- Você não precisa criar manualmente um tópico para cada pergunta sobre políticas.
- A IA pode obter respostas precisas de fontes de conhecimento confiáveis.
- Melhora a experiência do usuário ao fazer o agente parecer mais inteligente e responsivo.

### 🔬 Etapa 6 — teste o tópico e o fluxo de conversa {#step-6-test-the-topic-the-conversation-flow}

Antes de publicar o tópico:

- Teste com perguntas reais ou entradas de exemplo reais.
- Confira se soa natural e útil.

> [!TIP]
> Faça melhorias no tópico conforme testa, como adicionar mais nós ou remover nós e substituí-los por redirecionamento a outro tópico

### ⚠️ Etapa 7 — evite duplicar o conteúdo do site {#step-7-avoid-duplicating-website-content}

Não copie o que já está no seu site.

- Foque em tópicos sobre os quais os usuários perguntam com frequência.
- Adicione novos tópicos com base no histórico de chat ou nas solicitações de suporte.

### ✨ Exemplo de fluxo de conversa {#example-of-conversation-flow}

Abaixo está um exemplo de tópico que lida com solicitações de licença.

#### Etapa 1: frase de gatilho {#step-1-trigger-phrase}

O usuário digita:

`Quero solicitar férias`

#### Etapa 2: o agente pede detalhes usando um Adaptive Card {#step-2-agent-asks-for-details-using-an-adaptive-card}

O agente pergunta:

`Claro! Em quais datas você gostaria de tirar folga?`

O Adaptive Card tem controles de calendário para selecionar as datas de início e término.

#### Etapa 3: o usuário fornece as datas {#step-3-user-provides-dates}

O usuário seleciona 5 de agosto de 2025 como início e 10 de agosto de 2025 como término e envia o cartão. As datas são armazenadas na saída do Adaptive Card como variáveis.

#### Etapa 4: fluxo da nuvem executado {#step-4-cloud-flow-executed}

Um fluxo da nuvem do Power Automate é executado, cria uma nova solicitação no sistema de gerenciamento de licenças e envia um e-mail para notificar o gerente.

#### Etapa 5: enviar uma mensagem de confirmação ao usuário {#step-5-send-a-confirmation-message-to-the-user}

O agente responde:

`Sua solicitação de férias de 5 a 10 de agosto foi enviada. Seu gerente a revisará e responderá em breve.`

## 🧪 Laboratório 07 — adicionar um novo tópico com nós de conversa {#lab-07-add-a-new-topic-with-conversation-nodes}

Agora aprenderemos a adicionar um novo tópico com gatilho e ferramentas. Este laboratório abrange a criação de um tópico em branco para que você entenda como personalizar tópicos conforme suas necessidades.

### ✨ Caso de uso {#use-case}

**Como** funcionário

**Quero** saber quais dispositivos estão disponíveis

**Para que eu** tenha uma lista dos dispositivos disponíveis

Vamos começar!

### Pré-requisitos {#prerequisites}

1. **Lista do SharePoint**

    Usaremos a lista **Devices** do SharePoint da [Missão 00 — configuração do curso — Etapa 5: criar um novo site do SharePoint](/pt-br/recruit/00-course-setup/#step-5-create-new-sharepoint-site).

    Se você não configurou a lista **Devices**, volte à [Missão 00 — configuração do curso — Etapa 5: criar um novo site do SharePoint](/pt-br/recruit/00-course-setup/#step-5-create-new-sharepoint-site).

1. **Contoso Helpdesk Agent**

    Usaremos o mesmo agente criado na [Lição 06 — crie um agente personalizado usando linguagem natural com IA e fundamente-o com seus dados](/pt-br/recruit/06-create-agent-from-conversation/).

### 7.1 Adicionar um novo tópico em branco {#_7-1-add-a-new-topic-from-blank}

1. Selecione a guia **Topics** (tópicos) próxima ao nome do agente. Se ela não estiver visível, abra o menu de guias excedentes e selecione **Topics**.

    ![Seleção de Topics](/recruit/07-add-new-topic-with-trigger/assets/7.1_01_Topics.png)

1. A guia **Topics** carregará e, por padrão, os tópicos _Custom_ (personalizados) serão exibidos. Você pode filtrar por All (todos), Custom e System (sistema). Os tópicos personalizados e do sistema exibidos foram criados automaticamente quando o agente foi provisionado.

    Selecione **+ Add a topic** (adicionar um tópico) e **From blank** (em branco).

    ![Criação de um tópico do zero](/recruit/07-add-new-topic-with-trigger/assets/7.1_02_FromBlank.png)

1. Insira um nome para o tópico. Copie e cole o seguinte.

    ```text
    Available devices
    ```

    Insira uma descrição de gatilho explicando o que o tópico faz. Copie e cole o seguinte.

    ```text
    Este tópico ajuda os usuários a encontrar dispositivos disponíveis na nossa lista Devices do SharePoint. O usuário pode pedir para ver os dispositivos disponíveis e o tópico retornará uma lista deles, que pode incluir notebooks, smartphones, acessórios e outros.
    ```

    ![Inserção de nome e descrição do gatilho](/recruit/07-add-new-topic-with-trigger/assets/7.1_03_TopicNameAndDescription.png)

### 7.2 Definir as entradas e saídas do gatilho {#_7-2-define-the-trigger-inputs-and-outputs}

1. Adicionaremos uma nova variável de entrada que a IA generativa usará na orquestração para extrair o tipo de dispositivo da mensagem do usuário. No tópico, selecione **More options** (mais opções, **...**) e **Details** (detalhes) para ver o painel de detalhes.

    ![Seleção dos detalhes do tópico](/recruit/07-add-new-topic-with-trigger/assets/7.2_01_SelectTopicDetails.png)

1. O painel **Topic details** (detalhes do tópico) carregou. Selecione a guia **Input** (entrada).

    ![Painel Topic details com a guia Input selecionada](/recruit/07-add-new-topic-with-trigger/assets/7.2_02_SelectInputTab.png)

1. Selecione **Create a new variable** (criar uma nova variável).

    ![Criação de variável de entrada](/recruit/07-add-new-topic-with-trigger/assets/7.2_03_CreateANewVariable.png)

1. Insira um nome para a variável. Copie e cole o seguinte.

    ```text
    VarDeviceType
    ```

    ![Nome da variável de entrada](/recruit/07-add-new-topic-with-trigger/assets/7.2_04_VariableName.png)

1. Agora precisamos definir as variáveis de entrada e saída. Estas são as propriedades que podem ser definidas:

    | Campo | Valor |
    | ----- | ----- |
    | How will the agent fill this input? | Determina como o agente preenche a variável antes de executar o tópico. Por padrão, é _Dynamically fill with the best option_ (preencher dinamicamente com a melhor opção). Você pode substituir uma entrada por um valor, em vez de perguntar ao usuário |
    | Variable data type | Tipo de dados da variável. Os tipos aceitos são `String`, `Boolean`, `Number`, `Date`, `DateTime`, `DateTimeNoTimeZone`, `Time`, `Record`, `Table`, `Unspecified`, `From sample data` |
    | Display name | Nome da variável |
    | Identify as | Tipo de entidade para que o agente capture o tipo correto de valor |
    | Description | A descrição ajuda o agente a preencher entradas automaticamente antes de executar o tópico ou a gerar perguntas para obter os valores |

    _How will the agent fill this input?_, _Variable data type_ e _Display name_ podem permanecer como estão. Atualize **Identify as** (identificar como) para **User's entire response** (resposta inteira do usuário).

    ![Atualização de Identify as](/recruit/07-add-new-topic-with-trigger/assets/7.2_05_IdentifyAs.png)

1. Copie e cole o seguinte como descrição.

    ```text
    Lista de valores possíveis: Laptop, Desktop, Smartphone
    ```

    ![Descrição da variável de entrada com valores possíveis de dispositivos](/recruit/07-add-new-topic-with-trigger/assets/7.2_06_InputDescription.png)

1. Agora, definiremos a saída do tópico. Selecione a guia **Output** (saída).

    ![Seleção da guia Output](/recruit/07-add-new-topic-with-trigger/assets/7.2_07_SelectOutputTab.png)

1. Selecione **Create a new variable**.

    ![Criação da variável de saída](/recruit/07-add-new-topic-with-trigger/assets/7.2_08_CreateANewVariable.png)

1. Atualize as seguintes propriedades.

    **Variable name** (nome da variável) — copie e cole:

    ```text
    VarAvailableDevices
    ```

    **Variable data type** (tipo de dados) — selecione **Table**.

    **Variable description** (descrição) — copie e cole:

    ```text
    Lista de dispositivos disponíveis por tipo de dispositivo
    ```

    ![Saída VarAvailableDevices configurada como tabela](/recruit/07-add-new-topic-with-trigger/assets/7.2_09_OutputVariable.png)

1. Concluímos a definição das entradas e saídas do tópico. Selecione **Close** (fechar, ícone X) para sair do painel **Topic details**.

    ![Saída do painel de detalhes do tópico](/recruit/07-add-new-topic-with-trigger/assets/7.2_10_ExitTopicDetailsPane.png)

### 7.3 Adicionar uma ferramenta usando um conector {#_7-3-add-a-tool-using-a-connector}

1. Vamos adicionar um nó que permite ao agente recuperar a lista de dispositivos da lista **Devices** do SharePoint. Selecione **Add node** (adicionar nó, +) abaixo do gatilho.

    ![Adição de ferramenta](/recruit/07-add-new-topic-with-trigger/assets/7.3_01_AddNode.png)

1. Selecione o nó **Add a tool** e a guia **Connector** (conector). Pesquise `Get items` e selecione a ação **Get items** (obter itens) do conector SharePoint.

    ![Seleção de Get items](/recruit/07-add-new-topic-with-trigger/assets/7.3_02_GetItems.png)

1. Suas credenciais serão usadas para o conector, como indica o ícone de marca de verificação verde. Caso contrário, crie uma nova conexão se necessário.

    Selecione **Submit** (enviar) para adicionar a ação **Get items** como nó do tópico.

1. A ação **Get items** do SharePoint foi adicionada ao tópico. Podemos configurar suas entradas. Selecione **More options** (**...**) e **Properties** (propriedades).

    ![Seleção de Properties](/recruit/07-add-new-topic-with-trigger/assets/7.3_04_GetItemsProperties.png)

1. O painel de configuração de **Get items** aparecerá na guia **Inputs** (entradas) por padrão. Selecione **Initiation** (iniciação) e insira uma descrição no campo **Usage Description** (descrição de uso). Copie e cole:

    ```text
    Recupera dispositivos da lista do SharePoint
    ```

    > [!NOTE]
    > Isso será útil ao visualizar a página _Manage your connections_ (gerenciar suas conexões) do agente. Voltaremos a ela em breve.

    ![Descrição de Get items](/recruit/07-add-new-topic-with-trigger/assets/7.3_05_UpdateDescription.png)

1. Selecione a guia **Inputs**, o site **Contoso IT** e a lista **Devices** configurados na [Missão 00 — configuração do curso — Etapa 5: criar um novo site do SharePoint](/pt-br/recruit/00-course-setup/#step-5-create-new-sharepoint-site).

    ![Configuração das entradas de Get items](/recruit/07-add-new-topic-with-trigger/assets/7.3_06_GetItemsInputs.png)

1. Para exibir apenas os dispositivos da lista do SharePoint com base:
    - no valor selecionado,
    - e apenas aqueles cujo status é _Available_ (disponível),

    precisamos aplicar um filtro. Faremos isso com uma consulta de filtro usando Power Fx. Selecione o **ícone de reticências (...)**.

    ![Campo Filter Query com o controle Choose a value](/recruit/07-add-new-topic-with-trigger/assets/7.3_07_SelectVariable.png)

1. Por padrão, você estará na guia **Custom**. Selecione **Formula** (fórmula).

    ![Seleção da guia Formula](/recruit/07-add-new-topic-with-trigger/assets/7.3_08_SelectFormula.png)

1. Selecione **Expand** (expandir) para ampliar o campo **Formula**. Copie e cole a expressão Power Fx a seguir.

    Usamos a função `Concatenate` para criar uma expressão que filtrará:
    - a coluna **Status** do SharePoint igual a _Available_
    - e a coluna **Asset type** igual ao _dispositivo selecionado no nó de pergunta_.

    ```text
    Concatenate("Status eq 'Available' and AssetType eq '", Topic.VarDeviceType, "'")
    ```

    Selecione **Insert** (inserir).

    ![Inserção da expressão Power Fx e seleção de Insert](/recruit/07-add-new-topic-with-trigger/assets/7.3_09_EnterFormula.png)

1. A expressão Power Fx será aplicada ao parâmetro de entrada Filter Query da ação **Get items**. Selecione a exibição **All items** (todos os itens) em **Limit Columns by View** (limitar colunas por exibição). Isso recuperará somente as colunas da lista com base nessa exibição.

    ![Limitação de colunas por exibição](/recruit/07-add-new-topic-with-trigger/assets/7.3_10_LimitColumnsByView.png)

1. Atualizaremos o nome da variável de saída. Selecione a guia **Outputs** (saídas) e a variável `GetItems`.

    ![Atualização da variável](/recruit/07-add-new-topic-with-trigger/assets/7.3_11_ConfigureOutputs.png)

1. Atualize o nome para:

    ```text
    VarDevices
    ```

    ![Atualização do nome da variável](/recruit/07-add-new-topic-with-trigger/assets/7.3_12_RenameVariable.png)

1. Role para baixo e, na seção **Usage** (uso), selecione **Global**. Isso tornará a variável acessível por qualquer tópico.

    ![Atualização para variável Global](/recruit/07-add-new-topic-with-trigger/assets/7.3_13_UpdateToGlobalVariable.png)

1. Feche (**Close**) o painel **Variable properties** (propriedades da variável).

    ![Fechamento do painel Variable properties](/recruit/07-add-new-topic-with-trigger/assets/7.3_14_ExitVariablePropertiesPane.png)

1. Selecione **Add node** (+), **Variable management** (gerenciamento de variáveis) e **Set a variable value** (definir valor de variável).

    ![Adição do nó Set a variable value](/recruit/07-add-new-topic-with-trigger/assets/7.3_15_AddSetAVariableValueNode.png)

1. Selecione o ícone de **maior que** no parâmetro de entrada **Set variable** (definir variável).

    ![Definição da variável](/recruit/07-add-new-topic-with-trigger/assets/7.3_16_SelectAVariable.png)

1. Selecione a saída do tópico criada anteriormente, **VarAvailableDevices**, como variável.

    ![Salvamento do tópico](/recruit/07-add-new-topic-with-trigger/assets/7.3_17_SelectVarAvailableDevices.png)

1. Selecione o **ícone de reticências (...)** para definir o valor da variável.

    ![Seleção do valor da variável](/recruit/07-add-new-topic-with-trigger/assets/7.3_18_SelectVariable.png)

1. Selecione a guia **Formula** e **Expand** para ampliar o campo **Formula**.

    ![Seleção da guia Formula e do ícone de expansão](/recruit/07-add-new-topic-with-trigger/assets/7.3_19_SelectFormulaTab.png)

1. Agora usaremos uma expressão Power Fx para definir o valor da variável como a propriedade `value` retornada na resposta de **Get items** e tornar o [escopo da variável](https://learn.microsoft.com/microsoft-copilot-studio/advanced-power-fx?WT.mc_id=power-172618-ebenitez) global adicionando o prefixo `Global`.

    Selecione **Insert**.

    ![Fórmula Power Fx para o valor da variável](/recruit/07-add-new-topic-with-trigger/assets/7.3_20_EnterFormula.png)

1. Você verá o campo **To value** (para o valor) definido com a fórmula Power Fx.

    ![Campo To value](/recruit/07-add-new-topic-with-trigger/assets/7.3_21_Formula.png)

1. Precisamos atualizar as instruções do agente. Selecione a guia **Overview** (visão geral) e **Edit** (editar).

    ![Edição das instruções](/recruit/07-add-new-topic-with-trigger/assets/7.3_22_EditInstructions.png)

1. Destaque as instruções abaixo do **cabeçalho** referentes à **assistência com dispositivos** e exclua-as.

    ![Adição de instruções](/recruit/07-add-new-topic-with-trigger/assets/7.3_23_ClearInstructions.png)

1. Adicione uma linha nas instruções; copie e cole:

    ```text
    1. Ajude a encontrar dispositivos disponíveis e forneça detalhes completos usando [Available devices]. Sempre extraia VarDeviceType das entradas. Depois de fornecer os detalhes dos dispositivos, pergunte ao usuário se ele quer solicitar um dispositivo da lista de dispositivos disponíveis.
    ```

    Essa instrução orientará a IA generativa a invocar o gatilho **Available devices** para exibir a lista de dispositivos disponíveis da lista **Devices** do SharePoint.

    ![Atualização das instruções](/recruit/07-add-new-topic-with-trigger/assets/7.3_24_UpdateInstructions.png)

1. Selecione todo o espaço reservado do tópico entre colchetes.

    ![Destaque do espaço reservado](/recruit/07-add-new-topic-with-trigger/assets/7.3_25_HighlightPlaceholder.png)

1. Digite a barra `/` para exibir a lista de tópicos. Selecione **Available devices**.

    ![Referência ao gatilho](/recruit/07-add-new-topic-with-trigger/assets/7.3_26_SelectAvailableDevicesTopic.png)

1. O tópico será invocado pelo agente quando perguntarem sobre dispositivos disponíveis. Salve (**Save**) as instruções atualizadas.

    ![Salvamento das instruções](/recruit/07-add-new-topic-with-trigger/assets/7.3_27_SaveUpdatedInstructions.png)

1. Agora testaremos o agente atualizado. Selecione **Test** (testar) para exibir o painel de teste e **Refresh** (atualizar). Digite:

    ```text
    Preciso de um notebook
    ```

    ![Teste](/recruit/07-add-new-topic-with-trigger/assets/7.3_28_NewTestSession.png)

1. Antes de continuar, o usuário precisa confirmar que sua conexão pode ser usada. Selecione **Allow** (permitir).

    ![Seleção de Allow](/recruit/07-add-new-topic-with-trigger/assets/7.3_29_SelectAllow.png)

1. O agente executará a ferramenta do SharePoint que recupera uma lista filtrada de dispositivos cujo tipo é “Laptop” e cujo status é “Available”, conforme a expressão Power Fx usada. Uma resposta em marcadores será retornada ao usuário.

    ![Resposta do teste](/recruit/07-add-new-topic-with-trigger/assets/7.3_30_TestResponse.png)

1. Por fim, vamos aprender a visualizar as conexões na página _Manage your connections_ do agente. Selecione **More options** (**...**) e **Manage Connection** (gerenciar conexão).

    ![Gerenciamento de conexão](/recruit/07-add-new-topic-with-trigger/assets/7.3_31_ManageConnections.png)

1. Nessa página vemos todas as conexões usadas pelo agente. Atualmente, há apenas uma, associada à ferramenta SharePoint adicionada ao tópico. Selecione **1 tool** (1 ferramenta) na coluna **Used By** (usada por).

    ![Coluna Used By](/recruit/07-add-new-topic-with-trigger/assets/7.3_32_UsedBy.png)

1. Aqui vemos os detalhes da ação Get items. Lembra da _descrição de uso_ inserida antes? É aqui que ela aparece. Selecione **Close**.

    > [!NOTE]
    > Isso identifica quais ações usam cada conexão e explica seu propósito, ajudando a manter as conexões organizadas 📁.

    ![Descrição de uso](/recruit/07-add-new-topic-with-trigger/assets/7.3_33_UsedByInformation.png)

1. Volte à guia do navegador com o Copilot Studio e selecione **Refresh** (atualizar) no painel de teste para limpar o teste.

## ✅ Missão concluída {#mission-complete}

Você concluiu com sucesso:

- **Projeto de tópico**: criou um tópico com entradas, saídas e nós de conversa
- **Conector do SharePoint**: recuperou registros de dispositivos da lista Devices
- **Filtragem com Power Fx**: filtrou registros por disponibilidade e tipo de dispositivo
- **Instruções do agente**: configurou o agente para invocar o tópico quando apropriado

Agora, continue na [Missão 08: aprimore tópicos com Adaptive Cards](/pt-br/recruit/08-add-adaptive-card/).

## 📚 Recursos táticos {#tactical-resources}

- [Usar tópicos do sistema](https://learn.microsoft.com/microsoft-copilot-studio/authoring-system-topics?mc_id=power-172618-ebenitez)

- [Tópicos no Microsoft Copilot Studio](https://learn.microsoft.com/microsoft-copilot-studio/guidance/topics-overview?WT.mc_id=power-172618-ebenitez)

- [Definir gatilhos de tópicos](https://learn.microsoft.com/microsoft-copilot-studio/authoring-triggers?WT.mc_id=power-172618-ebenitez)

- [Definir tópicos de agentes](https://learn.microsoft.com/microsoft-copilot-studio/guidance/defining-chatbot-topics?WT.mc_id=power-172618-ebenitez)

- [Criar expressões usando Power Fx](https://learn.microsoft.com/microsoft-copilot-studio/advanced-power-fx?WT.mc_id=power-172618-ebenitez)

- [Criar tópicos usando linguagem natural](https://aka.ms/ai-in-action/copilot-studio/ep6)

- [Adicionar ações aos agentes usando conectores](https://aka.ms/ai-in-action/copilot-studio/ep4)

<analytics-tag section="recruit" mission="07-add-new-topic-with-trigger" />
