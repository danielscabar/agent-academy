---
prev:
  text: Adicione um novo tópico com gatilho e nós
  link: /pt-br/recruit/07-add-new-topic-with-trigger
next:
  text: Adicione um fluxo de agente ao seu tópico para automação
  link: /pt-br/recruit/09-add-an-agent-flow
short-description: Crie um Adaptive Card usando Power Fx e SharePoint
difficulty: 1
codename: OPERAÇÃO APRIMORAR A INTERFACE
time: 45
harness: standard
tags:
  - adaptive-cards
products:
    - copilot-studio
    - sharepoint
industries:
  - it
created-date: 2025-08-20
last-edited-date: 2026-08-06
---
# 🚨 Missão 08: aprimore as interações dos usuários em tópicos com Adaptive Cards {#mission-08-enhance-user-interactions-in-topics-with-adaptive-cards}

<mission-meta />

> [!NOTE]
> As capturas de tela e os arquivos de apoio permanecem em inglês. Use os controles conforme os rótulos fornecidos nas instruções.

🎥 **Assista ao passo a passo**

[![Vídeo de passo a passo: aprimore tópicos com Adaptive Cards](/recruit/08-add-adaptive-card/assets/video-thumbnail.jpg)](https://www.youtube.com/watch?v=RhIlzYHPCXo "Assista ao passo a passo no YouTube")

## 🎯 Resumo da missão {#mission-brief}

Boas-vindas de volta, Recruit. Sua missão é substituir interações estáticas por Adaptive Cards avançados e acionáveis. Você usará payloads JSON e fórmulas Power Fx para coletar entradas, apresentar dados e orientar conversas.

> [!IMPORTANT] Esta missão usa a experiência clássica do Copilot Studio
> As capturas de tela desta missão mostram o **harness padrão** do Copilot Studio. Se a interface estiver diferente, confira qual harness o agente usa e consulte o [guia para acessar agentes no harness padrão](https://learn.microsoft.com/pt-br/microsoft-copilot-studio/agents-experience/switch-experiences).

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. O que são Adaptive Cards e como aprimoram as interações com agentes
1. Como JSON e Power Fx criam conteúdo dinâmico nos cartões
1. Como usar o Adaptive Card Designer
1. Como coletar entradas dos usuários em um tópico de agente
1. Como projetar Adaptive Cards responsivos e acessíveis

## 🤔 O que é um Adaptive Card? {#what-is-an-adaptive-card}

Um **Adaptive Card** é uma forma de criar elementos de interface interativos e visualmente ricos que podem ser incorporados a aplicativos como Microsoft Teams, Microsoft Outlook ou agentes. É um objeto JSON estruturado que define o layout e o conteúdo de um cartão:

- Quais elementos aparecem no cartão — texto, imagens, botões
- Como esses elementos são organizados
- Quais ações os usuários podem executar, como enviar um formulário ou abrir um link

    ![Adaptive Card](/recruit/08-add-adaptive-card/assets/8.0_01_AdaptiveCard.png)

### Por que os Adaptive Cards importam no Copilot Studio {#why-adaptive-cards-matter-in-copilot-studio}

Imagine que você esteja criando um agente que pede nome, e-mail ou feedback aos usuários. Se usar apenas texto simples, a conversa pode parecer monótona ou difícil de acompanhar. É aí que entram os Adaptive Cards!

1. **Tornam as conversas interativas** — em vez de enviar mensagens de texto, você pode mostrar botões, formulários, imagens e muito mais.
    - Exemplo: um cartão pode pedir que o usuário preencha nome e e-mail em um formulário organizado.

1. **Têm boa aparência em qualquer lugar** — os Adaptive Cards acompanham automaticamente o estilo do aplicativo em que estão, como o chat do Microsoft 365 Copilot ou o Microsoft Teams. Você não precisa se preocupar com modo escuro, fonte ou layouts — eles se adaptam.

1. **Fáceis de criar com JSON** — você define o cartão usando código JSON (pense em uma _receita_ para a interface). O Copilot Studio ajuda a visualizar o cartão antes de adicioná-lo ao tópico.

1. **Coletam e usam dados** — você pode usar o cartão para fazer perguntas, coletar respostas e usar esses dados no fluxo de conversa.
    - Exemplo: peça o telefone do usuário e mostre um cartão de confirmação com esse número.

1. **Melhoram a experiência do usuário** — os cartões tornam o agente mais interativo. É um tipo de interface mais organizado, clicável e fácil de usar.

## 🐱 _JSON_ é uma pessoa? {#is-json-a-person}

Pronunciado como “Jason”, não é uma pessoa 😅

JSON, ou _JavaScript Object Notation_, é um formato leve usado para estruturar dados. É fácil de ler e escrever e se parece com uma série de pares chave-valor dentro de chaves {}.

Essa é uma das opções ao adicionar um Adaptive Card ao tópico.

![Propriedades do nó de Adaptive Card](/recruit/08-add-adaptive-card/assets/8.0_02_AdaptiveCardPropertiesPane.png)

## 👀 Vejo outra opção para criar um Adaptive Card usando _fórmula_ {#i-see-another-option-for-building-an-adaptive-card-using-formula}

Lembra do que aprendemos sobre Power Fx na [Missão 07 — usar Power Fx nos seus nós](/pt-br/recruit/07-add-new-topic-with-trigger/#what-power-fx-can-do-in-topics)? Os mesmos conceitos se aplicam aos Adaptive Cards no Copilot Studio.

Recapitulando:

> [!NOTE]
> O Power Fx é uma linguagem de programação low-code usada para adicionar lógica e comportamento dinâmico ao agente. É a mesma linguagem do Microsoft Power Apps e foi projetada para ser simples e parecida com o Excel, facilitando o uso por desenvolvedores e não desenvolvedores.

### Como o Power Fx funciona em Adaptive Cards {#how-power-fx-works-in-adaptive-cards}

Ao projetar um Adaptive Card no Copilot Studio, você pode usar fórmulas Power Fx para:

- Inserir valores dinamicamente, como nomes de usuários, datas ou status.
- Formatar texto ou números, como mostrar moeda ou arredondar números.
- Mostrar ou ocultar elementos com base em condições.
- Personalizar respostas com base na entrada do usuário, variáveis e saídas de nós de conversa.

Por exemplo:

"`Hello`" & `System.User.DisplayName`

Essa fórmula combina dinamicamente a palavra “Hello” (olá) com o nome do usuário.

### Por que isso é útil {#why-it-s-useful}

1. **Personalização**

    Você pode adaptar a mensagem a cada usuário, tornando as interações mais naturais e relevantes.

1. **Conteúdo dinâmico**

    Os cartões podem exibir dados reais de variáveis e saídas dos nós de conversa.

1. **Lógica inteligente**

    Você pode controlar o que os usuários veem ou com o que interagem com base em condições, melhorando a usabilidade e reduzindo erros.

1. **Acessível para low-code**

    O Power Fx é uma linguagem de programação low-code. Como mencionado, é legível, intuitiva e semelhante às fórmulas do Excel.

## 👷🏻‍♀️ Criar com o Adaptive Card Designer {#building-with-the-adaptive-card-designer}

O **Adaptive Card Designer** é uma ferramenta visual que permite criar cartões de mensagem interativos arrastando e soltando elementos como texto, imagens, botões e entradas. Seu propósito é ajudar a criar mensagens avançadas e dinâmicas sem escrever código complexo, facilitando o projeto de interfaces fáceis de usar.

O designer ajuda a construir o cartão visualmente, mas, nos bastidores, gera o objeto JSON para você. Também é possível mudar para _formula_ (fórmula), permitindo usar expressões Power Fx no cartão para exibir dados de outros lugares.

## 🎨 Entenda o Adaptive Card Designer {#understanding-the-adaptive-card-designer}

![Adaptive Card Designer](/recruit/08-add-adaptive-card/assets/8.0_03_AdaptiveCardPropertiesPane.png)

### A) Card Elements (elementos do cartão) {#a-card-elements}

São os blocos de construção do Adaptive Card. Você pode arrastar e soltar elementos como:

- **TextBlock** para exibir texto.
- **Image** para mostrar imagens.
- **FactSet** para pares chave-valor.
- **Input fields** para exibir caixas de texto, seletores de data e alternâncias.
- **Actions** para exibir botões como _Submit_ (enviar), _Open URL_ (abrir URL) ou _Show Card_ (mostrar cartão).

Cada elemento tem seu próprio propósito e pode ter seu estilo ou configuração ajustados.

### B) Card Viewer (visualizador do cartão) {#b-card-viewer}

É a área de **Preview** (visualização), onde você vê a aparência do cartão em tempo real. Conforme adiciona ou edita elementos, o visualizador se atualiza instantaneamente. Isso permite fazer atualizações iterativas e ver o resultado do design ao mesmo tempo.

### C) Card Structure (estrutura do cartão) {#c-card-structure}

Mostra a **hierarquia e o layout** do cartão. Por exemplo:

- Um cartão pode começar com um **TextBlock** para o título.
- Depois, um **ColumnSet** com uma imagem de um lado e texto do outro.
- Seguido por um **FactSet** e alguns **botões de ação**.

Isso ajuda a entender como os elementos estão aninhados e organizados.

### D) Element Properties (propriedades do elemento) {#d-element-properties}

Ao selecionar um elemento no cartão, esse painel permite **personalizar suas configurações**:

- Alterar tamanho, espessura ou cor do texto.
- Definir URLs de imagens ou texto alternativo.
- Configurar opções de entrada, como texto de espaço reservado ou valores padrão.

É aqui que você ajusta os detalhes de cada elemento.

### E) Card Payload Editor (editor de payload do cartão) {#e-card-payload-editor}

É o **código JSON bruto** por trás do cartão. Usuários avançados podem editá-lo diretamente para:

- Usar recursos de modelos.
- Copiar/colar definições de cartões.

Mesmo que você seja iniciante no Adaptive Card Designer, é útil ver como o design visual se traduz em código.

> [!TIP] Dica — confira os exemplos de Adaptive Cards
>
> 1. Acesse [https://adaptivecards.microsoft.com/designer](https://adaptivecards.microsoft.com/designer).
> 1. Selecione **New card** (novo cartão) para ver uma lista de exemplos que pode escolher e modificar.
> 1. Observe que esse designer é externo (baseado na web). Ao criar seu cartão no Adaptive Card Designer web, copie o JSON do Card Payload Editor.
> 1. Cole o JSON no Adaptive Card do seu agente no Copilot Studio.

![Exemplos do Adaptive Card Designer](/recruit/08-add-adaptive-card/assets/8.0_04_AdaptiveCardDesignerSamples.png)

## 🌵 Casos de uso comuns {#common-use-cases}

Estes são casos de uso comuns de Adaptive Cards no Copilot Studio quando usados nos nós **Send a message** ou **Ask a question**.

1. **Formulários e coleta de dados**

    Use Adaptive Cards para coletar entradas estruturadas, como:

    - Solicitações de licença
    - Formulários de feedback
    - Informações de contato
    - Agendamento de compromissos

1. **Exibição de informações dinâmicas**

    Mostra dados personalizados ou em tempo real em um formato organizado e legível, vindos de fontes empresariais como ServiceNow, SAP, Dynamics 365, SharePoint etc.

    - Resumos de pedidos
    - Saldos de contas
    - Status de chamados ou casos
    - Próximos eventos ou prazos

1. **Escolhas interativas**

    Permita que os usuários façam seleções diretamente na conversa:

    - Escolher em uma lista de opções, por exemplo, categorias de produtos ou tópicos de suporte.
    - Confirmar ou cancelar uma ação.
    - Avaliar um serviço ou experiência.

1. **Disparo de ações**

    Inclua botões que disparam outras etapas da conversa, interna ou externamente.

    - “Enviar solicitação”
    - “Exibir detalhes”

## ⭐ Boas práticas {#best-practices}

Estas são algumas boas práticas para criar Adaptive Cards para agentes no Copilot Studio.

1. **Mantenha a simplicidade e o foco**

    - Projete cartões com um propósito claro; não os sobrecarregue com elementos demais.
    - Use texto conciso e layouts intuitivos para orientar os usuários na interação.

1. **Seja intencional com as entradas**

    - Inclua apenas os elementos de entrada necessários, como texto e escolhas de data, para não sobrecarregar os usuários.
    - Use rótulos que facilitem o entendimento das entradas.

1. **Estruture para facilitar a leitura**

    - Use **TextBlocks** para títulos e instruções.
    - Agrupe elementos relacionados usando **Containers** ou **ColumnSets** para melhorar o fluxo visual.

1. **Deixe os elementos de ação claros**

    - Use **Action.Submit** e/ou **Action.OpenUrl** com títulos claros, como “Enviar solicitação” ou “Exibir detalhes”
    - Evite rótulos vagos, como “Clique aqui”

1. **Projete para adaptação**

    - Considere que o cartão pode ser visto em diferentes tamanhos de tela.
    - Evite larguras fixas e use layouts flexíveis, como **ColumnSets**, para responsividade.

1. **Use conteúdo dinâmico quando possível**

    - Vincule elementos do cartão a variáveis ou saídas de nós usando Power Fx para personalizar a experiência.
    - Por exemplo, mostre dinamicamente o nome do usuário ou o status atual.

## 🧪 Laboratório 08 — adicionar Adaptive Cards e aprimorar os recursos do tópico {#lab-08-add-adaptive-cards-and-enhance-topic-capabilities}

Agora aprenderemos a aprimorar nosso tópico com Adaptive Cards e funcionalidades avançadas de tópicos e nós.

### ✨ Caso de uso {#use-case}

**Como** funcionário

**Quero** solicitar um dispositivo

**Para que eu** possa solicitar um dispositivo da lista de dispositivos disponíveis

Vamos começar!

### Pré-requisitos {#prerequisites}

1. **Lista do SharePoint**

    Usaremos a lista **Devices** do SharePoint da [Missão 00 — configuração do curso — Etapa 5: criar um novo site do SharePoint](/pt-br/recruit/00-course-setup/#step-5-create-new-sharepoint-site).

    Se você não configurou a lista **Devices**, volte à [Missão 00 — configuração do curso — Etapa 5: criar um novo site do SharePoint](/pt-br/recruit/00-course-setup/#step-5-create-new-sharepoint-site).

1. **Contoso Helpdesk Copilot**

    Usaremos o mesmo agente criado na [Lição 06 — crie um agente personalizado usando linguagem natural com IA e fundamente-o com seus dados](/pt-br/recruit/06-create-agent-from-conversation/).

### 8.1 Criar um novo tópico com Adaptive Card para o usuário enviar sua solicitação {#create-a-new-topic-with-an-adaptive-card-for-user-to-submit-their-request}

Criaremos um novo tópico para lidar com a solicitação de dispositivo do usuário. Ele conterá um nó **Ask with adaptive card** (perguntar com Adaptive Card) para permitir a interação com o agente.

Vamos começar!

1. Selecione a guia **Topics** (tópicos) e **+ Add a topic from blank** (adicionar um tópico em branco).

    ![Seleção da guia Topics](/recruit/08-add-adaptive-card/assets/8.1_01_NewTopic.png)

1. Dê ao tópico o seguinte nome:

    ```text
    Request device
    ```

    Insira o seguinte como descrição do gatilho.

    ```text
    Este tópico ajuda os usuários a solicitar um dispositivo quando respondem sim à pergunta sobre se gostariam de solicitar um destes dispositivos.
    ```

    ![Nome do tópico e descrição do gatilho](/recruit/08-add-adaptive-card/assets/8.1_02_TopicNameAndTriggerDescription.png)

1. Adicione um nó **Ask with adaptive card**. Ele exibirá um cartão interativo para o usuário selecionar qual dispositivo deseja solicitar.

    ![Seleção do nó Ask with adaptive card](/recruit/08-add-adaptive-card/assets/8.1_03_AddAskWithAdaptiveCard.png)

1. Selecione o nó para abrir o painel **Adaptive Card Node properties** (propriedades do nó de Adaptive Card). Vamos editar o JSON. Selecione **Edit adaptive card** (editar Adaptive Card).

    ![Edição do Adaptive Card](/recruit/08-add-adaptive-card/assets/8.1_04_EditAdaptiveCard.png)

1. Este é o **Adaptive Card Designer**, onde você pode projetar o cartão e ver o design em tempo real.

    Experimente arrastar e soltar os elementos **TextBlock** e **FactSet** na tela de criação, na área de visualização do cartão. Observe como a estrutura do cartão e o editor de payload são atualizados com a adição dos dois elementos. Você pode atualizar diretamente o editor de payload e o painel de propriedades.

    ![Arrastar e soltar elementos do cartão](/recruit/08-add-adaptive-card/assets/8.1_05_DragAndDropCardElements.png)

1. Selecione **Preview** (visualização) para ver o cartão em diferentes larguras.

    ![Seleção de Preview](/recruit/08-add-adaptive-card/assets/8.1_06_PreviewAdaptiveCard.png)

1. A visualização carregará mostrando os resultados do cartão por largura.

    ![Visualização do cartão em diferentes larguras](/recruit/08-add-adaptive-card/assets/8.1_07_PreviewCardWidths.png)

1. Selecione **Close** (fechar, ícone X) para sair de **Preview** e **Undo** (desfazer) no designer para remover os dois elementos adicionados.

    ![Desfazer](/recruit/08-add-adaptive-card/assets/8.1_08_Undo.png)

1. Coloque o foco no **Card payload editor** e selecione todas as linhas usando _Ctrl + A_ no Windows ou _Command + A_ no Mac; depois exclua-as. **Cole** o JSON do [arquivo JSON de solicitação de dispositivos](https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/recruit/08-add-adaptive-card/assets/8.1_RequestDevice.json).

    ![Limpeza do editor de payload do cartão](/recruit/08-add-adaptive-card/assets/8.1_09_SelectAll.png)

1. Observe como **Card Preview** agora inclui elementos que exibem texto e uma lista de dispositivos disponíveis.

    Esse JSON é atualmente um espaço reservado e uma prévia da base do cartão, mas usaremos uma fórmula em vez de JSON, pois referenciaremos a **variável global** `Global.VarDevices.value`, que armazena a resposta da ação **Get items** do conector SharePoint.

    Selecione **Save** (salvar) e **Close** para sair da janela do designer de Adaptive Cards.

    ![Seleção de Save](/recruit/08-add-adaptive-card/assets/8.1_10_DeviceRequestCard.png)

1. Selecione **Close** (ícone X) no painel **Adaptive Card Node properties**.

    ![Fechamento do painel Adaptive Card Node properties](/recruit/08-add-adaptive-card/assets/8.1_11_ExitAdaptiveCardNodeProperties.png)

1. Na tela de criação do tópico, você verá o Adaptive Card.

    ![Adaptive Card de solicitação de dispositivo](/recruit/08-add-adaptive-card/assets/8.1_12_DeviceRequestCard.png)

1. Role até o final do nó para ver as variáveis de saída. `commentsId` e `deviceSelectionId` foram definidas nas propriedades dos elementos. Elas armazenarão os valores dos elementos do cartão com os quais o usuário interage. Esses valores serão usados nas etapas seguintes do tópico, como veremos no laboratório da próxima lição.

    ![Saídas de variáveis do nó](/recruit/08-add-adaptive-card/assets/8.1_13_DeviceRequestCardOutputs.png)

1. Agora vamos mudar o cartão de JSON para fórmula, pois usaremos Power Fx novamente para percorrer os itens retornados pela ação **Get items** do conector SharePoint, armazenados na **variável global** `Global.VarDevices.value`, pela propriedade `value` da resposta JSON.

    > [!NOTE]
    > Criamos essa variável global no Laboratório 07

    Selecione o cartão no nó **Ask with Adaptive Card**, depois o **ícone de divisa** e **Formula** (fórmula).

    ![Mudança para fórmula](/recruit/08-add-adaptive-card/assets/8.1_14_ChangeToFormula.png)

1. Selecione **Expand** (expandir) para ampliar o campo **Formula**.

    ![Campo Formula com o controle Expand](/recruit/08-add-adaptive-card/assets/8.1_15_SelectExpand.png)

1. Coloque o foco no **Card payload editor** e selecione todas as linhas com _Ctrl + A_ no Windows ou _Command + A_ no Mac; depois exclua-as.

    ![Texto da fórmula selecionado no editor de payload](/recruit/08-add-adaptive-card/assets/8.1_16_SelectAll.png)

    Cole a fórmula do [arquivo de fórmula de solicitação de dispositivos](https://raw.githubusercontent.com/microsoft/agent-academy/main/docs/recruit/08-add-adaptive-card/assets/8.1_RequestDeviceFormula.txt).

1. Na fórmula, percorreremos cada item da lista do SharePoint usando a função `For All` para exibir os valores de `Model` no título da opção, e o `ID` do item será usado como valor. Também envolvemos os valores nas funções `If(IsBlank()`, pois a fórmula espera um valor para renderizar o Adaptive Card na tela de criação do tópico. Caso contrário, aparecerá a mensagem “Property cannot be null” (a propriedade não pode ser nula).

    Selecione **Close** (fechar) na janela do cartão.

    ![Fórmula Power Fx](/recruit/08-add-adaptive-card/assets/8.1_17_PowerFxFormula.png)

1. Selecione **Close** para fechar o painel **Adaptive Card Node properties**.

1. Selecione **Save** (salvar) para salvar o tópico.

    ![Salvamento do tópico](/recruit/08-add-adaptive-card/assets/8.1_18_SaveTopic.png)

### 8.2 Atualizar as instruções do agente para invocar o tópico Request device {#_8-2-update-agent-instructions-to-invoke-request-device-topic}

Agora que criamos o tópico que lida com solicitações de dispositivos, precisamos atualizar as **instruções do agente** para invocá-lo.

1. Selecione a guia **Overview** (visão geral) e **Edit** (editar) nas **instruções do agente**.

    ![Edição das instruções](/recruit/08-add-adaptive-card/assets/8.2_01_EditInstructions.png)

1. Adicione uma linha abaixo da instrução do [Laboratório 07 — adicionar um novo tópico com nós de conversa, 7.3 Adicionar uma ferramenta usando um conector](/pt-br/recruit/07-add-new-topic-with-trigger/#_7-3-add-a-tool-using-a-connector).

    ```text
    2. Se o usuário responder sim à pergunta sobre solicitar um dispositivo, acione [Request device]. Caso responda não à pergunta sobre solicitar um dispositivo, acione [Goodbye].
    ```

    Selecione todo o espaço reservado do tópico entre colchetes e exclua-o.

    ![Espaço reservado Request device](/recruit/08-add-adaptive-card/assets/8.2_02_ReplaceRequestDevicePlaceholder.png)

1. Digite `/Req` e selecione o tópico **Request devices**.

    ![Redirecionamento para o tópico Request devices](/recruit/08-add-adaptive-card/assets/8.2_03_ReferenceRequestDeviceTopic.png)

1. Repita as mesmas etapas para o próximo espaço reservado, **[Goodbye]**. Selecione-o inteiro, incluindo os colchetes, e exclua-o. Digite `/Goodbye` e selecione o tópico **Goodbye**.

    - Quando o usuário responder **Yes** (sim) à pergunta sobre solicitar um dispositivo, o agente redirecionará do tópico **Available devices** para **Request devices**.

    - Se responder **No** (não), o agente redirecionará de **Available devices** para **Goodbye**.

    Selecione **Save** para salvar as instruções atualizadas.

    ![Redirecionamento para o tópico Goodbye](/recruit/08-add-adaptive-card/assets/8.2_04_ReferenceGoodbyeTopic.png)

1. Vamos testar o redirecionamento de _Available devices_ para _Request devices_. Selecione **Test** (testar) para carregar o painel de teste e **Refresh** (atualizar).

    Selecione o ícone **Activity map** (mapa de atividades) no painel de teste e habilite **Track between topics** (acompanhar entre tópicos). Isso permitirá ver que _Available devices_ redirecionou para _Request devices_.

    Tudo pronto para testar! Digite no painel de teste:

    ```text
    Preciso de um notebook
    ```

    ![Teste do agente](/recruit/08-add-adaptive-card/assets/8.2_05_TestAgent.png)

1. O agente responderá com a lista de dispositivos disponíveis e perguntará se o usuário quer solicitar um dispositivo. Copie e cole:

    ```text
    sim, por favor
    ```

    ![Teste de Request device](/recruit/08-add-adaptive-card/assets/8.2_06_TestRequestDeviceTopic.png)

1. Veremos que o agente redirecionou para o tópico **Request device**. Ele invocou o tópico conforme as instruções adicionadas.

    O Adaptive Card com elementos interativos será exibido como mensagem ao usuário.

    ![Nó de pergunta](/recruit/08-add-adaptive-card/assets/8.2_07_AdaptiveCardQuestion.png)

1. Testamos com sucesso 😄 o redirecionamento de _Available devices_ para _Request devices_. Adicionaremos mais melhorias a esse tópico no laboratório da próxima lição.

    Atualize o painel de teste.

    ![Atualização do painel de teste](/recruit/08-add-adaptive-card/assets/8.2_08_RefreshTestPane.png)

## ✅ Missão concluída {#mission-complete}

Você concluiu com sucesso:

- **Design de Adaptive Card**: criou um cartão interativo de solicitação de dispositivo
- **Power Fx**: usou uma fórmula para exibir dados armazenados em variáveis
- **Entrada do usuário**: coletou a seleção de dispositivo e comentários adicionais
- **Redirecionamento de tópicos**: conectou os tópicos de dispositivos disponíveis e solicitação de dispositivo

Agora, continue na [Missão 09: adicione um fluxo de agente](/pt-br/recruit/09-add-an-agent-flow/).

## 📚 Recursos táticos {#tactical-resources}

- [Usar Adaptive Cards no Copilot Studio](https://learn.microsoft.com/microsoft-copilot-studio/guidance/adaptive-cards-overview?WT.mc_id=power-172619-ebenitez)

- [Adicionar um Adaptive Card em um nó Send a message](https://learn.microsoft.com/microsoft-copilot-studio/authoring-send-message#add-an-adaptive-card?WT.mc_id=power-172619-ebenitez)

- [Criar expressões usando Power Fx](https://learn.microsoft.com/microsoft-copilot-studio/advanced-power-fx?WT.mc_id=power-172619-ebenitez)

- [Criar Adaptive Cards com Power Fx](https://aka.ms/ai-in-action/copilot-studio/ep8)

<analytics-tag section="recruit" mission="08-add-adaptive-card" />
