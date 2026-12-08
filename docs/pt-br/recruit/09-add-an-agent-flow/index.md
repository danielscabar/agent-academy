---
prev:
  text: Aprimore as interações dos usuários em tópicos com Adaptive Cards
  link: /pt-br/recruit/08-add-adaptive-card
next:
  text: Adicione gatilhos de evento
  link: /pt-br/recruit/10-add-event-triggers
short-description: Use a entrada de um Adaptive Card para disparar fluxos de back-end
difficulty: 1
codename: OPERAÇÃO CENTRAL DE AUTOMAÇÃO
time: 30
harness: standard
tags:
  - automation
products:
    - copilot-studio
    - power-automate
    - outlook
    - sharepoint
industries:
  - it
created-date: 2025-08-20
last-edited-date: 2026-08-06
---
# 🚨 Missão 09: adicione um fluxo de agente ao seu tópico para automação {#mission-09-add-an-agent-flow-to-your-topic-for-automation}

<mission-meta />

> [!NOTE]
> As capturas de tela e os arquivos de apoio permanecem em inglês. Use os controles conforme os rótulos fornecidos nas instruções.

🎥 **Assista ao passo a passo**

[![Vídeo de passo a passo: adicione um fluxo de agente](/recruit/09-add-an-agent-flow/assets/video-thumbnail.jpg)](https://www.youtube.com/watch?v=vtLZJT3eBXg "Assista ao passo a passo no YouTube")

## 🎯 Resumo da missão {#mission-brief}

Boas-vindas de volta, Recruit. Seu agente já pode conversar com usuários e fornecer informações, mas a próxima necessidade é agir. Nesta missão, você o equipará com um fluxo de agente.

Ao final, você terá criado uma automação de solicitação de dispositivo de ponta a ponta que captura entradas por um Adaptive Card, recupera dados do SharePoint, envia notificações aos gerentes por e-mail e fornece feedback integrado ao usuário — tudo orquestrado pelo agente por meio de automação inteligente de workflows.

> [!IMPORTANT] Esta missão usa a experiência clássica do Copilot Studio
> As capturas de tela desta missão mostram o **harness padrão** do Copilot Studio. Se a interface estiver diferente, confira qual harness o agente usa e consulte o [guia para acessar agentes no harness padrão](https://learn.microsoft.com/pt-br/microsoft-copilot-studio/agents-experience/switch-experiences).

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. O que são fluxos de agente e como diferem dos fluxos da nuvem do Power Automate
1. Como fluxos de agente oferecem suporte a ações de IA e criação em linguagem natural
1. Como usar o designer de fluxos de agente e expressões
1. Como automatizar uma solicitação de dispositivo com SharePoint e e-mail

## 🤔 O que é um fluxo de agente? {#what-is-an-agent-flow}

Fluxos de agente são uma maneira poderosa de automatizar tarefas repetitivas e integrar aplicativos e serviços. Pense neles como workflows estruturados, passo a passo, que seu agente pode executar para automatizar tarefas ou se conectar a outros aplicativos e serviços. São como miniworkflows que ajudam o agente a enviar notificações, atualizar registros ou responder a eventos.

Ao contrário dos agentes autônomos, que usam IA para tomar decisões na hora, fluxos de agente são **workflows determinísticos** — seguem sempre o mesmo caminho, garantindo resultados consistentes e confiáveis.

Em termos simples:

- Ajudam o agente a _fazer coisas_, não apenas _dizer coisas_ aos usuários.
- São reutilizáveis entre tópicos e agentes e podem ser acionados por mensagens de usuários, eventos ou outros aplicativos e serviços.

## 🙋🏽 Certo, mas qual é a diferença para os fluxos da nuvem do Power Automate? {#yes-but-how-is-it-different-to-power-automate-cloud-flows}

Tanto os fluxos de agente quanto os fluxos da nuvem do Power Automate ajudam a automatizar tarefas. Eles são projetados para propósitos diferentes e funcionam de maneiras distintas.

### 🤖 Fluxos de agente no Copilot Studio {#agent-flows-in-copilot-studio}

**Para que servem:**

- Criados para agentes conversacionais e autônomos (por instruções do agente) no Copilot Studio.
- Focados em automação inteligente orientada por IA que interage com sistemas de negócios.

**Por que são úteis:**

- Fáceis de criar e gerenciar diretamente no Copilot Studio.
- Ótimos para automatizar tarefas que acontecem _durante a conversa_ com os usuários, como enviar uma solicitação de licença.
- Você não precisa de uma licença separada do Power Automate, pois a cobrança é baseada no uso dentro do Copilot Studio. Isso pode economizar tempo e custos para equipes empresariais.

**Limitações:**

- Não é possível compartilhá-los, copiá-los ou atribuir coproprietários.
- Só ficam visíveis e utilizáveis no Copilot Studio.
- Atualmente, os gatilhos de evento para agentes podem ser editados no portal do criador do Power Automate.

### ☁️ Fluxos da nuvem do Power Automate {#power-automate-cloud-flows}

**Para que servem:**

- Projetados para automação de uso geral entre muitos aplicativos e serviços.
- Podem executar de forma independente ou em conjunto com fluxos de agente.

**Por que são úteis:**

- Oferecem uma ampla variedade de conectores.
- Ideais para automatizar processos fora dos agentes.
- Podem ser compartilhados, reutilizados e gerenciados entre equipes.

**Requisitos:**

- Você precisa de uma licença do Power Automate para usá-los.

### 📗 Resumo {#summary}

| Use isto | Quando quiser |
| :- | :- |
| Fluxos de agente | Automatizar tarefas dentro de um agente, usar IA e manter tudo no Copilot Studio |  
| Fluxos da nuvem do Power Automate | Automatizar entre aplicativos e serviços ou criar workflows fora dos agentes |

## 👍🏻 Por que usar fluxos de agente {#why-use-agent-flows}

Fluxos de agente sempre seguem um caminho fixo — fazem a mesma coisa sempre que recebem a mesma entrada.

Isso os torna:

- **Confiáveis** — você pode confiar que terão o mesmo comportamento a cada vez.
- **Previsíveis** — você sabe qual resultado esperar quando o fluxo executa.
- **Baseados em regras** — seguem etapas definidas por você.

Outros benefícios:

- **Automação** — permite ao agente lidar com tarefas repetitivas, como enviar formulários ou notificações.
- **Conectividade** — conecte-se com mais de 1400 conectores, como ServiceNow, SharePoint e Salesforce. Ou crie seu próprio conector personalizado.
- **Integração estreita** — os fluxos fazem parte da lógica do agente e são acionados diretamente por mensagens ou ações na conversa.
- **Escalabilidade** — reutilize fluxos entre vários agentes ou cenários.
- **Sem código ou low-code** — crie fluxos usando linguagem natural ou um designer visual.
- **Plataforma completa** — projete, teste e implante fluxos de agente em um só lugar: o Copilot Studio. Sem precisar alternar entre plataformas.

## 🏄🏻‍♂️ Como os fluxos de agente aprimoram seu agente? {#how-do-agent-flows-enhance-your-agent}

Os fluxos ampliam o que seu agente pode fazer além de “conversar”. Eles permitem executar ações e interagir com sistemas.

Digamos que você trabalhe no departamento financeiro e receba muitas faturas de fornecedores. Normalmente, alguém precisa ler cada fatura, extrair os detalhes importantes — valor, data, remetente — e verificar se tudo corresponde aos registros. Depois, enviá-la à pessoa certa para aprovação. Isso exige tempo e esforço.

Com fluxos de agente no Copilot Studio, você pode automatizar esse processo. Assim que a fatura chega, o agente:

1. Lê o documento usando processamento inteligente de documentos para encontrar as informações principais.
1. Confere os detalhes com seus dados empresariais para garantir que tudo pareça correto.
1. Encaminha para aprovação às pessoas certas.

Isso economiza tempo, reduz erros e torna o processo inteiro muito mais fluido.

### Pense assim {#think-of-it-this-way}

- **Agentes**: os tomadores de decisão inteligentes
- **Fluxos de agente**: os executores confiáveis

### Por que isso importa {#why-it-matters}

- Você obtém o melhor dos dois mundos: automação confiável e IA flexível.
- É fácil criar e atualizar fluxos conforme as necessidades de negócios mudam.
- Você pode ampliar a automação entre equipes.

## 🔌 Recursos principais que tornam os fluxos de agente poderosos {#key-features-that-make-agent-flows-powerful}

1. **Criação em linguagem natural**
    - Você pode descrever em inglês simples o que quer que o fluxo faça.
    - O Copilot entende sua intenção e cria o fluxo.
    - Não é preciso escrever código — explique sua ideia.

1. **Ações de IA**

    Use IA para:

    - Ler e entender documentos ou imagens.
    - Resumir conteúdo longo em respostas curtas e úteis.
    - Fazer recomendações ou decisões inteligentes.

1. **Ações generativas**
    - Permitem que o fluxo se adapte em tempo real.
    - O agente pode planejar e ajustar etapas com base em informações que mudam.

1. **Ações de integração**
    - Conecte seu fluxo a outras ferramentas, como Outlook, Microsoft Teams, ServiceNow, SharePoint e outros aplicativos e serviços, por mais de 1400 conectores nativos ou seu próprio conector personalizado.
    - Isso ajuda o agente a trabalhar com os aplicativos já usados pela equipe.

1. **Participação humana**
    - Adicione etapas de aprovação em que uma pessoa precisa revisar ou confirmar algo.
    - As [aprovações avançadas](https://learn.microsoft.com/microsoft-copilot-studio/flows-advanced-approvals?WT.mc_id=power-172621-ebenitez) oferecem lembretes, delegação e aprovações em várias etapas.

## ⚙️ Como funcionam {#how-they-work}

1. **Gatilho**

    Um evento inicia o fluxo — como uma pergunta de usuário, a invocação do fluxo por um tópico, um horário agendado ou um evento em outro sistema.

1. **Ações**

    São as etapas que o agente segue em seguida — enviar e-mail, chamar uma API, atualizar um chamado no ServiceNow.

## 🧶 Como criar um fluxo de agente {#how-to-create-an-agent-flow}

1. **Linguagem natural**: descreva o que quer que o agente faça, e o Copilot cria para você.
1. **Tela do designer**: arraste e solte ações, condições e loops no designer para criar seu fluxo de agente.

## 🎨 O que é o designer de fluxos de agente? {#what-is-the-agent-flow-designer}

É uma ferramenta visual do Copilot Studio que ajuda a criar, editar e gerenciar fluxos de agente com instruções passo a passo para concluir tarefas. Foi projetada para ser simples de usar, mesmo para iniciantes.

### Recursos principais do designer de fluxos de agente {#key-features-of-the-agent-flow-designer}

1. **Tela visual**
    - Você vê o fluxo inteiro disposto como um diagrama.
    - Aumente ou diminua o zoom, ajuste a exibição ou use um minimapa para navegar em fluxos grandes.

1. **Adicionar e remover ações**
    - Clique no botão de _mais (+)_ para adicionar uma ação, como enviar mensagem ou atualizar um item de lista do SharePoint.
    - Você pode pesquisar ações de conectores e configurá-las nas suas configurações.
    - Para remover uma ação, selecione _More options (⋮)_ (mais opções) e _Delete_ (excluir).

1. **Verificar parâmetros**
    - Selecione qualquer ação para ver ou editar suas configurações, chamadas _parâmetros_.
    - Você pode inserir valores manualmente ou usar _expressões_ para torná-los dinâmicos.

1. **Histórico de versões**
    - Cada vez que você salva o fluxo, uma versão é registrada.
    - Você pode voltar e visualizar ou restaurar uma versão anterior, se necessário.

1. **Verificação de erros**
    - O _Flow Checker_ (verificador de fluxo) destaca os erros.
    - Todos os erros precisam ser resolvidos antes de publicar o fluxo.

1. **Publicar e testar**
    - Quando o fluxo estiver sem erros, publique-o para disponibilizá-lo.
    - Use _Test_ (testar) para executar o fluxo manual ou automaticamente e conferir se funciona como esperado.

### Por que usar o designer de fluxos de agente? {#why-use-the-agent-flow-designer}

- **Visual e intuitivo** — você cria fluxos arrastando e clicando.
- **Seguro para experimentar** — o histórico de versões permite desfazer alterações.
- **Teste integrado** — ajuda a garantir que tudo funcione antes de entrar em operação.

## 🔤 Você mencionou _expressões_ — o que são? {#you-mentioned-expressions-what-are-expressions}

Expressões são pequenas fórmulas ou comandos que ajudam seu fluxo de agente a trabalhar com dados. São usadas para calcular valores, formatar texto, tomar decisões ou extrair informações específicas das entradas.

### Por que usar expressões? {#why-use-expressions}

Expressões permitem:

- **Personalizar o tratamento dos dados** — combinar nomes, formatar datas.
- **Tomar decisões** — se um valor for maior que 10, faça algo.
- **Transformar dados** — converter texto para minúsculas, extrair parte de uma string.
- **Automatizar a lógica** — sem escrever código completo.

### Como são as expressões? {#what-do-expressions-look-like}

Expressões usam funções. Vou pegar emprestada uma explicação do que são funções do ex-Microsoft MVP Jerry Weinstock.

> Funções são lógicas nativas para transformar seus dados por operações simples ou complexas na expressão.

As funções permitem criar expressões sem precisar escrever código.

Gosto de explicar que uma função em fluxos de agente é semelhante às funções do Excel. Você pode executar uma operação nos dados para transformá-los na saída desejada. Ao criar uma fórmula no Excel, seleciona o valor de entrada nas células de uma tabela ou intervalo e aplica funções para manipular a saída. Um exemplo é usar `COUNT` para contar as células que contêm números em um intervalo.

Nos fluxos de agente, em vez de referenciar dados de células, você referencia saídas de dados do gatilho ou das ações ao criar expressões. Continuando o exemplo, use `length` para obter o número de itens retornados pela ação _Get items_ do conector SharePoint.

### Por que as funções importam? {#why-do-functions-matter}

Usar funções torna seus fluxos de agente:

- **Mais inteligentes** — podem reagir a entradas ou condições diferentes.
- **Flexíveis** — você pode personalizar como os dados são tratados.
- **Eficientes** — evita etapas manuais ao automatizar a lógica.

### Funções mais úteis {#most-useful-functions}

Estas são funções comuns usadas nos fluxos de agente. Para a lista completa, acesse o [guia de referência](https://learn.microsoft.com/azure/logic-apps/workflow-definition-language-functions-reference?WT.mc_id=power-172621-ebenitez).

#### 🔡 Texto {#text}

- `concat()` — junta dois ou mais trechos de texto.
      - Exemplo: `concat('Hello ', firstName)` → “Hello John”

- `toLower()` / `toUpper()` — converte texto para minúsculas ou maiúsculas.
      - Útil para padronizar entradas.

- `substring()` — extrai parte de uma string.
      - Exemplo: obter as 3 primeiras letras de um nome.

- `trim()` — remove espaços do início e do fim do texto.

#### 🔢 Matemática e números {#math-and-number}

- `add()`, `sub()`, `mul()`, `div()` — operações matemáticas básicas.
      - Exemplo: `add(5, 3)` — a saída é 8

#### 📅 Data e hora {#date-and-time}

- `utcNow()` — obtém a data e hora atuais em UTC.
      - Ótima para carimbos de data/hora.

- `addDays()`, `addHours()` — adiciona tempo a uma data.
      - Exemplo: `addDays(utcNow(), 7)` retorna uma data 7 dias a partir de agora.

- `formatDateTime()` — formata uma data como string legível.
      - Exemplo: segunda-feira, 7 de julho de 2025

#### ✅ Lógica {#logical}

- `if()` — retorna um valor se verdadeiro e outro se falso.
      - Exemplo: `if(score > 50, 'Pass', 'Fail')`

- `equals()` — verifica se dois valores são iguais.

- `and()`, `or()`, `not()` — combinam várias condições.

#### 🪣 Outras funções úteis {#other-handy-functions}

- `coalesce()` — retorna o primeiro valor não vazio.
      - Útil para valores alternativos/padrão.

- `guid()` — gera um ID exclusivo.
      - Útil para rastreamento ou registro de logs.

- `length()` — conta quantos caracteres ou itens existem em uma string ou matriz.

## ⭐ Boas práticas {#best-practices}

Estas são algumas boas práticas para criar fluxos de agente no Copilot Studio.

1. **Comece simples e amplie aos poucos**

    - Comece com uma tarefa pequena e clara, como enviar uma mensagem.
    - Adicione etapas depois de testar o básico da automação.

1. **Use nomes de ação claros e descritivos**

    - Identifique cada etapa com clareza para que você e sua equipe entendam sua função.
    - Exemplo: em vez do nome padrão “Update item” da ação SharePoint, renomeie para o que ela atualiza, como “Update device status” (atualizar status do dispositivo).

1. **Verifique erros antes de publicar**

    - Use o **flow checker** para encontrar e corrigir problemas.
    - Não é possível publicar fluxos com erros; procure resolvê-los quando ocorrerem.

1. **Teste seu fluxo completamente**

    - O fato de salvar e publicar não significa que funcione como esperado.
    - Use _Test_ para executar o fluxo manual ou automaticamente e conferir os resultados.

1. **Use o histórico de versões**

    - Salve o fluxo com frequência para voltar a versões anteriores, se necessário.
    - Você pode visualizar e restaurar versões anteriores no painel _Version History_ (histórico de versões).

1. **Use parâmetros e expressões com cuidado**

    - Ao configurar ações, use parâmetros para tornar o fluxo dinâmico.
    - Você pode inserir valores manualmente, usar expressões para calculá-los ou combiná-los com valores de ações anteriores usando o seletor de _conteúdo dinâmico_.

1. **Exclua ações não utilizadas**

    - Se adicionar uma ação e depois decidir que não precisa dela, remova-a para manter o fluxo organizado.

## 🧪 Laboratório 09 — adicionar um fluxo de agente para automação e aprimorar os recursos do tópico {#lab-09-add-an-agent-flow-for-automation-and-enhance-topic-capabilities}

Agora aprenderemos a aprimorar nosso tópico com Adaptive Cards e funcionalidades avançadas de tópicos e nós.

### ✨ Caso de uso {#use-case}

**Como** gerente de um funcionário

**Quero** receber solicitações de dispositivos

**Para que eu** possa revisar o dispositivo solicitado pelo funcionário.

Vamos começar!

### Pré-requisitos {#prerequisites}

1. **Lista do SharePoint**

    Usaremos a lista **Devices** do SharePoint da [Missão 00 — configuração do curso — Etapa 5: criar um novo site do SharePoint](/pt-br/recruit/00-course-setup/#step-5-create-new-sharepoint-site).

    Se você não configurou a lista **Devices**, volte à [Missão 00 — configuração do curso — Etapa 5: criar um novo site do SharePoint](/pt-br/recruit/00-course-setup/#step-5-create-new-sharepoint-site).

1. **Contoso Helpdesk Agent**

    Usaremos o mesmo agente criado na [Lição 06 — crie um agente personalizado usando linguagem natural com IA e fundamente-o com seus dados](/pt-br/recruit/06-create-agent-from-conversation/).

### 9.1 Criar um fluxo de agente {#_9-1-create-an-agent-flow}

Neste exercício, criaremos um fluxo que recupera o item do SharePoint do dispositivo selecionado e envia um e-mail ao gerente com os detalhes do dispositivo.

1. No tópico **Request device**, role até o nó **Ask with adaptive card** (perguntar com Adaptive Card) e adicione um novo nó. Selecione **Add a tool** (adicionar ferramenta) e, na guia **Basic tools** (ferramentas básicas) do painel suspenso, **New Agent flow** (novo fluxo de agente).

    ![Adição de um novo fluxo de agente](/recruit/09-add-an-agent-flow/assets/9.1_01_AddNewAgentFlow.png)

1. O **Designer** de fluxos de agente carregará com um gatilho e uma ação.

    - **Gatilho** — When an agent calls the flow (quando um agente chama o fluxo)
        - Dispara um fluxo a partir de um agente do Copilot Studio.

    - **Ação** — Respond to the agent (responder ao agente)
        - Envia uma resposta, que pode conter valores de saída, ao agente do Copilot Studio.

    Selecione o gatilho.

    ![Seleção do gatilho](/recruit/09-add-an-agent-flow/assets/9.1_02_SelectTrigger.png)

1. Adicionaremos várias entradas ao fluxo.

    - `DeviceSharePointId` — armazenará o valor ID do item do SharePoint. Esse ID é uma saída do nó **Ask with adaptive card**, no qual o usuário selecionou o dispositivo.

    - `User` — será o nome do usuário, obtido de uma variável de sistema do agente.

    - `AdditionalComments` — armazenará o comentário inserido pelo usuário, uma saída do nó **Ask with adaptive card**.

    Primeiro adicionaremos `DeviceSharePointId` como entrada do gatilho. Selecione **+ Add an input** (adicionar uma entrada).

    ![Adição de entrada](/recruit/09-add-an-agent-flow/assets/9.1_03_AddInput.png)

1. Para o tipo de entrada, selecione **Text** (texto).

    ![Seleção de Text](/recruit/09-add-an-agent-flow/assets/9.1_04_SelectText.png)

1. Para o nome da entrada, digite:

    ```text
    DeviceSharePointId
    ```

    ![Entrada DeviceSharePointId](/recruit/09-add-an-agent-flow/assets/9.1_05_DeviceSharePointIdInput.png)

1. Adicionaremos a segunda entrada, `User`. Repita as etapas: selecione **+ Add an input** e **Text**.

    ![Adição de entrada](/recruit/09-add-an-agent-flow/assets/9.1_06_AddInput.png)

1. Para o nome da entrada, digite:

    ```text
    User
    ```

    ![Entrada User](/recruit/09-add-an-agent-flow/assets/9.1_07_UserInput.png)

1. Adicionaremos a terceira entrada, `AdditionalComments`. Repita as etapas: selecione **+ Add an input** e **Text**.

    ![Adição de entrada](/recruit/09-add-an-agent-flow/assets/9.1_08_AddInput.png)

1. Para o nome da entrada, digite:

    ```text
    AdditionalComments
    ```

    ![Entrada AdditionalComments](/recruit/09-add-an-agent-flow/assets/9.1_09_AdditionalComments.png)

1. Tornaremos a entrada `AdditionalComments` opcional. Selecione **More options** (mais opções, **...**) e **Make the field optional** (tornar o campo opcional).

    ![Campo definido como opcional](/recruit/09-add-an-agent-flow/assets/9.1_10_Optional.png)

1. Ótimo trabalho! O gatilho está configurado; vamos continuar. Selecione **Add an action** (adicionar ação, +) abaixo dele.

    ![Gatilho com o controle Add an action](/recruit/09-add-an-agent-flow/assets/9.1_11_AddAction.png)

1. O **painel Actions** (ações) aparecerá, mostrando ações de mais de 1400 conectores nativos para serviços Microsoft e de terceiros. No **campo de pesquisa**, digite:

    ```text
    Get item
    ```

    Uma lista de ações aparecerá nos resultados. Selecione **Get item** (obter item) do **conector SharePoint**.

    ![Painel de ações mostrando Get item do SharePoint](/recruit/09-add-an-agent-flow/assets/9.1_12_AddGetItemAction.png)

1. Podemos começar a configurar **Get item**.

    Selecione **More options** (**...**) na ação **Get item**.

    ![Ação Get item com o menu More options](/recruit/09-add-an-agent-flow/assets/9.1_13_SelectEllipsis.png)

1. Selecione **Rename** (renomear).

    ![Seleção de Rename](/recruit/09-add-an-agent-flow/assets/9.1_14_SelectRename.png)

1. Renomeie a ação para:

    ```text
    Get Device
    ```

    ![Renomeação da ação](/recruit/09-add-an-agent-flow/assets/9.1_15_RenameAction.png)

1. No campo **Site Address** (endereço do site), selecione o site Contoso IT do SharePoint criado na [Missão 00 — configuração do curso — Etapa 5: criar um novo site do SharePoint](/pt-br/recruit/00-course-setup/#step-5-create-new-sharepoint-site).

    No campo **List Name** (nome da lista), selecione **Devices**.

    ![Ação Get Device com site e lista do SharePoint](/recruit/09-add-an-agent-flow/assets/9.1_16_SharePointSiteAndListParameters.png)

1. No campo **Id**, selecione **Insert dynamic content** (inserir conteúdo dinâmico, raio) ou **Expression** (expressão, **fx**).

    ![Campo Id com controles de conteúdo dinâmico e expressão](/recruit/09-add-an-agent-flow/assets/9.1_17_InsertExpressionIcon.png)

1. Na guia **Dynamic content** (conteúdo dinâmico) do painel suspenso, digite:

    ```text
    id
    ```

    Os resultados mostrarão parâmetros de entrada correspondentes. Selecione **DeviceSharePointId** do gatilho.

    Selecione **Add** (adicionar) para inserir esse conteúdo dinâmico no parâmetro **Id** da ação.

    ![Seleção da entrada DeviceSharePointId](/recruit/09-add-an-agent-flow/assets/9.1_18_DeviceSharePointId.png)

1. A entrada dinâmica do gatilho está referenciada no parâmetro **Id**. Atualizaremos um dos parâmetros avançados. Selecione **Show all** (mostrar todos) para visualizá-los.

    ![Visualização dos parâmetros avançados](/recruit/09-add-an-agent-flow/assets/9.1_19_AdvancedParameters.png)

1. O parâmetro **Limit Columns by View** (limitar colunas por exibição) aparecerá com o valor padrão **Use all columns (Do not limit)** (usar todas as colunas, sem limitar). Escolheremos uma exibição para limitar as colunas retornadas pela ação. Selecione **Limit Columns by View** para ver a lista de exibições.

    ![Parâmetro Limit Columns by View expandido](/recruit/09-add-an-agent-flow/assets/9.1_20_LimitColumnsByView.png)

1. Selecione a exibição **All Items** (todos os itens).

    ![Seleção da exibição All Items](/recruit/09-add-an-agent-flow/assets/9.1_21_SelectView.png)

1. Selecione **Add an action** (+) abaixo da ação _Get Device_.

    ![Ação Get Device com o controle Add an action](/recruit/09-add-an-agent-flow/assets/9.1_22_AddAnAction.png)

1. No **campo de pesquisa**, digite:

    ```text
    send an email
    ```

    Uma lista de ações aparecerá nos resultados. Selecione **Send an email (V2)** (enviar um e-mail) do **conector Office 365 Outlook**.

    ![Ação de envio de e-mail](/recruit/09-add-an-agent-flow/assets/9.1_23_SendAnEmail.png)

1. Se ainda não tiver uma conexão, crie-a selecionando **Sign in** (entrar) e use a conta com a qual está conectado.

    Renomeie a ação para:

    ```text
    Send an email to manager
    ```

    Vamos definir os parâmetros de entrada da ação.

    Em **To** (para), selecione você mesmo. Normalmente seria seu gerente, ou usaríamos outra ação para obtê-lo pelo seu perfil do Entra ID; para esta lição, selecione você mesmo.

    Em **Subject** (assunto), digite:

    ```text
    Tipo de solicitação: novo dispositivo
    ```

    Em **Body** (corpo), digite:

    ```text
    Olá,

    Novo dispositivo solicitado por

    Manufacturer:
    Model:
    Link para o item no SharePoint
    Comentários adicionais de:

    Este é um e-mail automatizado do Contoso Helpdesk Agent
    ```

    ![Renomeação da ação e configuração das entradas](/recruit/09-add-an-agent-flow/assets/9.1_24_RenameAndConfigureParameters.png)

1. Atualizaremos **Body** com referências a conteúdo dinâmico do **gatilho** ou da ação **Get item**. Insira um espaço após a segunda linha para inserir o nome do usuário da entrada **User** do gatilho.

    Selecione **Insert dynamic content** (raio) ou **Expression** (**fx**).

    ![Adição da entrada User como conteúdo dinâmico](/recruit/09-add-an-agent-flow/assets/9.1_25_AddUserInput.png)

1. Na guia **Dynamic content** do painel suspenso, selecione **User** do gatilho. Selecione **Add** para adicionar essa entrada dinâmica ao parâmetro **Body**.

    ![Seleção da entrada User](/recruit/09-add-an-agent-flow/assets/9.1_26_SelectUserInput.png)

1. A entrada dinâmica do gatilho está referenciada em **Body**. Repetiremos o mesmo para as linhas restantes do corpo do e-mail.

    ![Entrada User adicionada](/recruit/09-add-an-agent-flow/assets/9.1_27_UserInputAdded.png)

1. Clique no espaço ao lado de `Manufacturer:`. Selecione o **ícone de raio** ou **ícone fx** à direita.

    Na guia **Dynamic content**, digite no campo de pesquisa:

    ```text
    manufacturer
    ```

    Selecione a entrada **Manufacturer value** do gatilho e **Add**.

    ![Adição de Manufacturer value como conteúdo dinâmico](/recruit/09-add-an-agent-flow/assets/9.1_28_ManufacturerValueAdded.png)

1. Clique no espaço ao lado de `Model:`. Selecione o **ícone de raio** ou **ícone fx** à direita.

    Na guia **Dynamic content**, digite no campo de pesquisa:

    ```text
    model
    ```

    Selecione **Model** da ação **Get item** e **Add**.

    ![Adição de Model como conteúdo dinâmico](/recruit/09-add-an-agent-flow/assets/9.1_29_ModelAdded.png)

1. Transformaremos o texto `Link para o item no SharePoint` em um hiperlink no corpo do e-mail.

1. Precisamos mudar para o editor HTML selecionando o ícone **&lt;/&gt;**.

    ![Adição da entrada User](/recruit/09-add-an-agent-flow/assets/9.1_30_ToggleCodeView.png)

1. O editor HTML está habilitado. Posicione o cursor antes de `Link para o item no SharePoint` e adicione uma tag de âncora HTML para criar o hiperlink. Copie e cole:

    ```text
    <a href="
    ```

    ![Tag HTML](/recruit/09-add-an-agent-flow/assets/9.1_31_AddHTMLTag.png)

1. Posicione o cursor depois da tag de âncora HTML (`<a href="`) e selecione **Insert dynamic content** (raio) ou **Expression** (**fx**).

    Na guia **Dynamic content**, digite no campo de pesquisa:

    ```text
    link to item
    ```

    Selecione **Link to item** (link para o item) da ação **Get item** e **Add**.

    ![Adição de Link to item como conteúdo dinâmico](/recruit/09-add-an-agent-flow/assets/9.1_32_AddLinkToItem.png)

1. A entrada dinâmica **Link to item** está referenciada em **Body**.

    ![Parâmetro Link to item adicionado](/recruit/09-add-an-agent-flow/assets/9.1_33_LinkToItemAdded.png)

1. Posicione o cursor depois da entrada **Link to item** e copie e cole:

    ```text
    ">
    ```

    ![Tag HTML](/recruit/09-add-an-agent-flow/assets/9.1_34_AddHTMLTag.png)

1. Posicione o cursor depois do texto `Link para o item no SharePoint`.

    ![Tag HTML](/recruit/09-add-an-agent-flow/assets/9.1_35_ClickAfterText.png)

1. Para concluir o hiperlink, feche a tag de âncora HTML. Copie e cole:

    ```text
    </a>
    ```

    ![Tag de fechamento da âncora](/recruit/09-add-an-agent-flow/assets/9.1_36_ClosingAnchorTag.png)

1. Terminamos de adicionar um hiperlink ao corpo do e-mail 😎 Selecione **&lt;/&gt;** para alternar a exibição de código.

    ![Alternância da exibição de código](/recruit/09-add-an-agent-flow/assets/9.1_37_ToggleCodeView.png)

1. Posicione o cursor depois de `Comentários adicionais de` e antes dos dois-pontos e selecione **Insert dynamic content** (raio) ou **Expression** (**fx**).

    ![Adição do parâmetro User](/recruit/09-add-an-agent-flow/assets/9.1_38_AddUserInput.png)

1. Na guia **Dynamic content**, digite no campo de pesquisa:

    ```text
    user
    ```

    Selecione **User** do gatilho e **Add**.

    ![Adição do parâmetro User como conteúdo dinâmico](/recruit/09-add-an-agent-flow/assets/9.1_39_AddUserDynamicContent.png)

1. Inseriremos uma expressão que exibirá o valor de Additional Comments se o usuário o fornecer no nó **Ask an adaptive card**; caso não forneça comentários, exibirá “None” (nenhum).

    Posicione o cursor depois dos dois-pontos e selecione **Insert dynamic content** (raio) ou **Expression** (**fx**).

    ![Adição de expressão](/recruit/09-add-an-agent-flow/assets/9.1_40_AddExpression.png)

1. Na guia **Function** (função) do painel suspenso e no campo de expressão acima, digite:

    ```text
    if(empty())
    ```

    Essa expressão usa a função `if` para uma condição if-else.

    A próxima função, `empty`, verifica se existe ou não um valor em um parâmetro de string. O parâmetro referenciado será o valor de entrada `AdditionalComments` do gatilho.

    ![Funções if e empty](/recruit/09-add-an-agent-flow/assets/9.1_41_IfEmptyFunctions.png)

1. Posicione o cursor **dentro dos parênteses** depois de `empty`. Inseriremos o parâmetro `AdditionalComments` do gatilho.

    Selecione a guia **Dynamic content**. Digite no campo de pesquisa:

    ```text
    Additional
    ```

    Role o painel para baixo e selecione **AdditionalComments** do gatilho. O parâmetro será adicionado como parâmetro de string na expressão.

    ![Adição de AdditionalComments como conteúdo dinâmico](/recruit/09-add-an-agent-flow/assets/9.1_42_AdditionalCommentsDynamicContent.png)

1. Definiremos a lógica **_verdadeira_**: se o parâmetro de string `AdditionalComments` estiver vazio, queremos exibir o texto `None`.

    Depois do parêntese que fecha o parâmetro de string, digite:

    ```text
    , 'None',
    ```

    ![Lógica verdadeira](/recruit/09-add-an-agent-flow/assets/9.1_43_None.png)

1. Por fim, definiremos a lógica **_falsa_**: se `AdditionalComments` não estiver vazio, queremos exibir seu valor de entrada do gatilho.

    > [!NOTE]
    > Lembre-se: esse valor virá do campo Additional Comments do Adaptive Card no nó **Ask with adaptive card** do tópico **Request device**.

    Depois da vírgula após a lógica **_verdadeira_**, selecione a guia **Dynamic content**. Digite no campo de pesquisa:

    ```text
    Additional
    ```

    Role o painel para baixo e selecione **AdditionalComments** do gatilho. O parâmetro será adicionado como parâmetro de string na expressão.

    Adicione a expressão ao parâmetro **Body** selecionando **Add**.

    ![Lógica falsa](/recruit/09-add-an-agent-flow/assets/9.1_44_AdditionalCommentsDynamicContent.png)

1. Excelente, nossa expressão está pronta! Ela foi adicionada ao parâmetro **Body**. Por fim, formate a última linha em itálico.

    ![Itálico](/recruit/09-add-an-agent-flow/assets/9.1_45_Italics.png)

1. Atualizaremos a ação **Respond to the agent** para enviar ao agente o valor do parâmetro **Model value** da ação **Get item**.

    Mantenha pressionado o botão esquerdo do mouse e mova para cima dentro do designer para visualizar **Respond to the agent**.

    Selecione essa ação e a saída do tipo **Text**.

    ![Seleção da saída Text](/recruit/09-add-an-agent-flow/assets/9.1_46_RespondToTheAgentAction.png)

1. Digite o seguinte como nome da saída:

    ```text
    ModelValue
    ```

    ![Saída ModelValue](/recruit/09-add-an-agent-flow/assets/9.1_47_ModelValueInput.png)

1. Selecione o campo de valor e **Insert dynamic content** (raio) ou **Expression** (**fx**).

    Na guia **Dynamic content**, digite no campo de pesquisa:

    ```text
    model
    ```

    Selecione **Model** da ação **Get item** e **Add**.

    ![Adição do parâmetro Model como conteúdo dinâmico](/recruit/09-add-an-agent-flow/assets/9.1_48_InsertModelDynamicContent.png)

1. O parâmetro **Model** agora é o valor da saída de texto. Selecione **Save draft** (salvar rascunho) para salvar o fluxo.

    Concluímos nosso fluxo de agente 👏🏻

    ![Seleção de Save draft](/recruit/09-add-an-agent-flow/assets/9.1_49_SaveDraftAgentFlow.png)

1. Vamos fazer mais uma atualização antes de publicar. Selecione a guia **Overview** (visão geral) e **Edit** (editar).

    ![Seleção de Edit](/recruit/09-add-an-agent-flow/assets/9.1_50_EditAgentFlowDetails.png)

1. Em **Flow name** (nome do fluxo), copie e cole:

    ```text
    Send device request email
    ```

    Em **Description** (descrição), copie e cole:

    ```text
    Este fluxo começa quando um agente o aciona manualmente e fornece detalhes do dispositivo e do usuário. Ele recupera as informações do dispositivo de uma lista do SharePoint usando o ID fornecido. Após obter os detalhes com sucesso, envia um e-mail ao gerente com as informações da solicitação e retorna um valor ao agente.
    ```

    Selecione **Save** (salvar) para salvar o nome e a descrição atualizados.

    ![Renomeação, adição de descrição e salvamento dos detalhes](/recruit/09-add-an-agent-flow/assets/9.1_51_RenameAndDescription.png)

1. Selecione a guia **Designer** e **Publish** (publicar) para publicar o fluxo e permitir sua adição como nó no tópico **Request device**.

    ![Publicação](/recruit/09-add-an-agent-flow/assets/9.1_52_Publish.png)

1. Uma mensagem confirmará em breve que o fluxo foi publicado.

    ![Mensagem de confirmação](/recruit/09-add-an-agent-flow/assets/9.1_53_Confirmation.png)

### 9.2 Adicionar o fluxo de agente ao tópico {#_9-2-add-agent-flow-to-topic}

Vamos adicionar o fluxo ao tópico **Request device**.

1. Selecione **Agents** (agentes) no menu à esquerda e **Contoso Helpdesk Agent**.

    ![Seleção de Agents](/recruit/09-add-an-agent-flow/assets/9.2_01_SelectAgent.png)

1. Selecione a guia **Topics** (tópicos).

    ![Seleção da guia Topics](/recruit/09-add-an-agent-flow/assets/9.2_02_SelectTopics.png)

1. Selecione o tópico **Request device**.

    ![Seleção do tópico Request device](/recruit/09-add-an-agent-flow/assets/9.2_03_SelectRequestDevice.png)

1. Role até o nó **Ask with adaptive card** e adicione um novo nó.

    Selecione **Add a tool** e, na guia **Basic tools** do painel suspenso, o fluxo **Send device request email**, criado e publicado recentemente. Observe que a descrição inserida também está visível (destacada em amarelo).

    ![Seleção do fluxo de agente](/recruit/09-add-an-agent-flow/assets/9.2_04_SelectAgentFlow.png)

1. Para as entradas do gatilho do fluxo, precisamos selecionar as variáveis de saída do nó **Ask with adaptive card**.

    Selecione **Choose a variable** (escolher variável, **...**) para a entrada **DeviceSharePointId**.

    ![Seleção de variável](/recruit/09-add-an-agent-flow/assets/9.2_05_SelectVariable.png)

1. Selecione **deviceSelectionId**, uma das saídas definidas no nó **Ask with adaptive card**.

    ![Seleção de deviceSelectionId](/recruit/09-add-an-agent-flow/assets/9.2_06_SelectdeviceSelectionIdVariable.png)

1. Selecione **Choose a variable** (**...**) para a entrada **User**.

    ![Seleção de variável](/recruit/09-add-an-agent-flow/assets/9.2_07_SelectVariable.png)

1. Na guia **System** (sistema) do painel de variáveis, selecione **User.DisplayName**. Essa variável armazena o nome de exibição do usuário interno que interage com o agente.

    ![Seleção da variável de sistema User.DisplayName](/recruit/09-add-an-agent-flow/assets/9.2_08_SelectUser.DisplayNameVariable.png)

1. Selecione o **ícone de maior que** de **Advanced inputs** (entradas avançadas) para expandir e ver **AdditionalComments**.

    ![Expansão das entradas avançadas](/recruit/09-add-an-agent-flow/assets/9.2_09_ExpandAdvancedInputs.png)

1. Selecione **Choose a variable** (**...**) para **AdditionalComments**.

    ![Seleção de variável](/recruit/09-add-an-agent-flow/assets/9.2_10_SelectVariable.png)

1. Selecione **Formula** (fórmula) e **Expand** (expandir) no painel de variáveis, pois usaremos uma expressão Power Fx.

    ![Guia Formula](/recruit/09-add-an-agent-flow/assets/9.2_11_SelectFormulaAndExpandIcon.png)

1. Semelhante à expressão do fluxo que faz uma verificação condicional com _if_, mas desta vez:
    - usando funções Power Fx,
    - e inserindo nenhum valor ou o valor da variável de saída `commentsId` do nó **Ask with adaptive card**.

    Digite no campo Power Fx:

    ```text
    If(IsBlank())
    ```

    A expressão usa `If` para uma condição if-else.

    A função seguinte, `IsBlank`, verifica se existe ou não um valor em um parâmetro de string. O parâmetro referenciado será a variável de saída `commentsId` do nó **Ask with adaptive card**.

    ![Funções If e IsBlank](/recruit/09-add-an-agent-flow/assets/9.2_12_IfIsBlank.png)

1. Posicione o cursor **dentro dos parênteses** depois de `IsBlank`. Inseriremos a variável de saída `commentsId` do nó **Ask with adaptive card**.

    Digite dentro dos parênteses:

    ```text
    Topic.commentsId
    ```

    E adicione uma vírgula depois do parêntese.

    ![Referência à saída commentsId](/recruit/09-add-an-agent-flow/assets/9.2_13_Topic.commentsId.png)

1. Definiremos a lógica:

    - Quando **_verdadeira_** — se o parâmetro de string `Topic.commentsId` estiver vazio, não queremos inserir valor.
    - Quando **_falsa_** — se `Topic.commentsId` não estiver vazio, insira o valor da variável `commentsId`.

    Depois do parêntese que fecha o parâmetro de string, digite:

    ```text
    "", Topic.commentsId)
    ```

    ![Expressão Power Fx](/recruit/09-add-an-agent-flow/assets/9.2_14_PowerFxExpression.png)

    A expressão Power Fx deve ser:

    ```text
    If(IsBlank(Topic.commentsId), "", Topic.commentsId)
    ```

    Ótimo trabalho, nossa expressão está pronta! 🙌🏻 Selecione **Insert** (inserir) para definir a expressão como parâmetro de entrada do fluxo.

1. Veremos a expressão Power Fx na entrada **AdditionalComments**.

    ![Expressão Power Fx na entrada AdditionalComments](/recruit/09-add-an-agent-flow/assets/9.2_15_PowerFxExpressionForAdditionalCommentsInput.png)

1. Selecione **Save** (salvar) para salvar o tópico.

### 9.3 Atualizar o tópico Request device com vários nós para melhorar a experiência do usuário {#_9-3-update-request-device-topic-with-several-nodes-for-a-better-user-experience}

Adicionaremos mais dois nós:

- **Send a message** (enviar uma mensagem) — funcionará como confirmação que referencia o dispositivo selecionado e informa que a solicitação foi enviada.

- **Topic management** (gerenciamento de tópicos) — para encerrar a conversa, redirecionaremos para o nó **End of conversation**.

Vamos começar!

1. Selecione **Add node** (adicionar nó, +) abaixo do nó de fluxo e **Send a message**.

    ![Adição de nó Send a message](/recruit/09-add-an-agent-flow/assets/9.3_01_AddSendAMessageNode.png)

1. Digite no campo de mensagem:

    ```text
    Obrigado
    ```

    Selecione o ícone **Insert variable** (inserir variável) para referenciar o nome do usuário.

    ![Inserção de variável](/recruit/09-add-an-agent-flow/assets/9.3_02_InsertVariable.png)

1. Selecione a guia **System** e pesquise `User`. Selecione **User.DisplayName**.

    ![Seleção de variável de sistema](/recruit/09-add-an-agent-flow/assets/9.3_03_SelectSystemVariable.png)

1. Depois de adicionar a variável de sistema, digite no campo de mensagem:

    ```text
    . Seu dispositivo selecionado,
    ```

    Selecione **Insert variable** e, desta vez, na guia **Custom** (personalizado), pesquise `Model`. Selecione **ModelValue**.

    ![Seleção de variável de sistema](/recruit/09-add-an-agent-flow/assets/9.3_04_SelectCustomVariable.png)

1. Digite o seguinte para concluir a mensagem.

    ```text
    , foi solicitado e será avaliado pelo seu gerente.
    ```

    A mensagem deve ficar como a seguir.

    ![Envio de mensagem](/recruit/09-add-an-agent-flow/assets/9.3_05_SendAMessage.png)

1. Por fim, selecione **Add node** (+) abaixo de **Send a message**. Selecione **Topic management**, **Go to another topic** (ir para outro tópico) e **End of Conversation** (fim da conversa).

    ![Gerenciamento de tópicos](/recruit/09-add-an-agent-flow/assets/9.3_06_EndOfConversation.png)

1. Selecione **Save** para salvar o tópico.

    ![Salvamento](/recruit/09-add-an-agent-flow/assets/9.3_07_SaveTopic.png)

### 9.4 Testar o agente com vários cenários {#_9-4-test-agent-using-several-scenarios}

Ótimo trabalho!!! 😁 Podemos testar nosso agente.

#### 9.4.1 Solicitar um dispositivo e inserir um comentário no Adaptive Card {#_9-4-1-request-a-device-and-enter-a-comment-in-adaptive-card}

1. Inicie uma **nova sessão de teste** no painel. Selecione **More options** (**...**) e **Track between topics** (acompanhar entre tópicos). Isso permite ver em tempo real quando um tópico redireciona para outro.

    ![Habilitação de Track between topics](/recruit/09-add-an-agent-flow/assets/9.4_01_EnableTrackBetweenTopics.png)

1. Testaremos o primeiro caso de uso: o usuário seleciona um dispositivo e insere um comentário adicional. Digite como mensagem ao agente:

    ```text
    Preciso de um notebook
    ```

    ![Teste do primeiro caso de uso](/recruit/09-add-an-agent-flow/assets/9.4_02_TestAgent_RequestDevice_Yes.png)

1. O agente aciona **Available devices** e responde com a lista de dispositivos disponíveis. Responda à pergunta sobre solicitar um dispositivo:

    ```text
    sim, por favor
    ```

    ![Sim](/recruit/09-add-an-agent-flow/assets/9.4_03_RequestDevice_Yes.png)

1. Observe que o agente invocou **Request device** conforme as instruções e que o Adaptive Card está sendo exibido na mensagem.

    Selecione **Surface Laptop 13** e adicione o comentário:

    ```text
    Preciso de 16 GB de RAM, por favor
    ```

    ![Seleção de dispositivo e inserção de comentário](/recruit/09-add-an-agent-flow/assets/9.4_04_SelectDeviceAndEnterComment.png)

1. Role até o botão **Submit Request** (enviar solicitação) e selecione-o para enviar o Adaptive Card ao agente.

    ![Envio da solicitação](/recruit/09-add-an-agent-flow/assets/9.4_05_SubmitRequest.png)

1. Selecione **Allow** (permitir) para que o agente use suas credenciais na autenticação das conexões das duas ações de conector.

    ![Permissão](/recruit/09-add-an-agent-flow/assets/9.4_06_SelectAllow.png)

1. Confirme se o agente exibe o nome do usuário e o modelo selecionado e depois redireciona para **End of Conversation**.

    ![Solicitação enviada](/recruit/09-add-an-agent-flow/assets/9.4_07_RequestSubmitted.png)

1. Selecione **Yes** (sim) para verificar o restante do tópico **End of Conversation**.

    ![Seleção de Yes](/recruit/09-add-an-agent-flow/assets/9.4_08_RedirectNode.png)

1. Avalie a experiência selecionando uma das estrelas do cartão de avaliação.

    O agente prosseguirá até o último nó **Question** (pergunta) de **End of Conversation**. Selecione **No** (não).

    ![Tópico de fim da conversa](/recruit/09-add-an-agent-flow/assets/9.4_09_EndOfConversation.png)

1. Confirme se o painel de teste exibe a mensagem final de **End of Conversation**.

    ![Tópico de fim da conversa](/recruit/09-add-an-agent-flow/assets/9.4_10_EndOfConversation.png)

1. Verifique a caixa de entrada da sua conta de e-mail para revisar o e-mail enviado ao gerente pelo fluxo. Você verá os detalhes do dispositivo selecionado e a observação inserida no Adaptive Card.

    ![E-mail recebido](/recruit/09-add-an-agent-flow/assets/9.4_11_ReviewEmailMessageWithComment.png)

1. Selecione o hiperlink do dispositivo e confirme se o navegador carrega seu item no SharePoint.

    ![Hiperlink do dispositivo no e-mail de solicitação](/recruit/09-add-an-agent-flow/assets/9.4_12_SelectLinkInEmail.png)

#### 9.4.2 Solicitar um dispositivo sem inserir comentário no Adaptive Card {#_9-4-2-request-a-device-and-do-not-enter-a-comment-in-adaptive-card}

Vamos testar o segundo cenário, em que nenhum comentário é inserido.

1. Repita as etapas:

    - Atualize (**Refresh**) o painel de teste e selecione o ícone de **mapa de atividades**
    - Digite a mensagem `Preciso de um notebook`
    - Responda `sim, por favor` à pergunta sobre solicitar um dispositivo

    ![Solicitação de dispositivo](/recruit/09-add-an-agent-flow/assets/9.4_13_RequestDevice_Yes.png)

1. Desta vez, selecione **Surface Laptop 15** e não insira comentário.

    ![Seleção de dispositivo](/recruit/09-add-an-agent-flow/assets/9.4_14_SelectDevice.png)

1. Envie a solicitação selecionando **Submit Request** (enviar solicitação).

    ![Envio da solicitação](/recruit/09-add-an-agent-flow/assets/9.4_15_SubmitRequest.png)

1. Desta vez, o e-mail recebido exibirá **None** como comentário.

    ![E-mail recebido](/recruit/09-add-an-agent-flow/assets/9.4_16_ReviewEmailMessage.png)

#### 9.4.3 Não solicitar um dispositivo {#_9-4-3-do-not-request-for-a-device}

Vamos testar o último cenário: não solicitar um dispositivo. O tópico **Goodbye** deverá ser invocado conforme as instruções do agente.

1. Repita as etapas:

    - Atualize (**Refresh**) o painel de teste e selecione o ícone de **mapa de atividades**
    - Digite a mensagem `Preciso de um notebook`
    - Desta vez, responda `No` (não) à pergunta sobre solicitar um dispositivo

    ![Teste do agente](/recruit/09-add-an-agent-flow/assets/9.4_17_TestAgent_RequestDevice_No.png)

1. O agente invocou **Goodbye** e fez a pergunta definida nesse tópico.

    ![Tópico Goodbye invocado](/recruit/09-add-an-agent-flow/assets/9.4_18_Goodbye.png)

## ✅ Missão concluída {#mission-complete}

Você concluiu com sucesso:

- **Fluxo de agente**: criou e publicou um fluxo para solicitações de dispositivos
- **Conteúdo dinâmico**: usou entradas do gatilho e dados do SharePoint em um e-mail
- **Power Fx**: passou variáveis do tópico para o fluxo
- **Integração com tópicos**: adicionou o fluxo à conversa de solicitação de dispositivo

Agora, continue na [Missão 10: adicione gatilhos de evento](/pt-br/recruit/10-add-event-triggers/).

## 📚 Recursos táticos {#tactical-resources}

- [Apresentação dos fluxos de agente: transformar a automação com workflows que priorizam IA](https://www.microsoft.com/microsoft-copilot/blog/copilot-studio/introducing-agent-flows-transforming-automation-with-ai-first-workflows/)

- [Visão geral dos fluxos de agente](https://learn.microsoft.com/microsoft-copilot-studio/flows-overview?WT.mc_id=power-172621-ebenitez)

- [Usar fluxos de agente com seu agente](https://learn.microsoft.com/microsoft-copilot-studio/advanced-flow?WT.mc_id=power-172621-ebenitez)

- [Funções da Workflow Definition Language](https://learn.microsoft.com/azure/logic-apps/workflow-definition-language-functions-reference?WT.mc_id=power-172621-ebenitez)

- [Fluxos de agente no Copilot Studio](https://www.youtube.com/watch?v=VJTKyk3Pr7s)

<analytics-tag section="recruit" mission="09-add-an-agent-flow" />
