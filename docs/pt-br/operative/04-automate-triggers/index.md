---
prev:
  text: Sistemas multiagente
  link: /pt-br/operative/03-multi-agent
next:
  text: Entenda os modelos de agentes
  link: /pt-br/operative/05-model-selection
short-description: Implemente comportamentos autônomos de agentes com gatilhos orientados a eventos
difficulty: 2
codename: OPERATION SIGNAL POINT
time: 45
tags:
  - automation
  - triggers
products: [copilot-studio, dataverse, power-automate, outlook, teams]
industries:
  - hr
created-date: 2026-01-14
last-edited-date: 2026-03-17
---
# 🚨 Missão 04: adicione gatilhos de eventos para agir de forma autônoma {#mission-04-add-event-triggers-to-act-autonomously}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos da interface permanecem em inglês e são explicados em português.

<mission-meta />

🎥 **Assista ao passo a passo**

[![Automatização com gatilhos](/operative/04-automate-triggers/assets/04-automate-triggers_thumbnail_PlayButton.png)](https://youtu.be/lXdlj4DjR28?si=32nUxgFNUv2VVmTD "Assista ao passo a passo no YouTube (em inglês)")

## 🎯 Resumo da missão {#mission-brief}

Boas-vindas de volta, agente. Na [missão 03](/pt-br/operative/03-multi-agent/), você aprendeu a criar um agente filho Application Intake e um agente conectado Interview Prep para ampliar os recursos do Hiring Agent principal.

Sua tarefa, se decidir aceitá-la, é a **Operation Signal Point** — aprofundar-se nos **gatilhos de eventos**, elevando seu sistema de agentes de reativo para uma **operação autônoma**. Você transformará agentes que esperam por entradas humanas em agentes que respondem proativamente a eventos externos e executam ações inteligentes sem supervisão.

Pense nisso como evoluir de agentes que _respondem a perguntas_ para agentes que _antecipam necessidades_ e _agem de forma independente_. Por meio de gatilhos de eventos e fluxos automatizados, o Hiring Agent detectará emails com currículos recebidos, processará anexos automaticamente, armazenará dados no Dataverse e notificará a equipe de recrutamento de RH pelo Microsoft Teams — tudo enquanto você se concentra em tarefas de maior valor.

Boas-vindas ao mundo em que a automação encontra a inteligência.

> [!NOTE]
> As capturas de tela desta missão mostram o **harness padrão** do Copilot Studio. Se a interface estiver diferente, confira qual harness o agente usa e consulte o [guia para acessar agentes no harness padrão](https://learn.microsoft.com/pt-br/microsoft-copilot-studio/agents-experience/switch-experiences).

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. Como gatilhos de eventos permitem o comportamento autônomo dos agentes sem interação do usuário
1. As diferenças entre agentes interativos e autônomos no Copilot Studio
1. Como criar gatilhos de eventos que processam automaticamente anexos de email e carregam arquivos no Dataverse
1. Como criar fluxos de agentes que publicam Adaptive Cards em canais do Teams para notificações
1. Como passar dados entre gatilhos de eventos e fluxos de agentes para automação de ponta a ponta

## 🤔 O que é um gatilho de evento? {#what-is-an-event-trigger}

Anteriormente, em [Recruit](/pt-br/recruit/10-add-event-triggers/), aprendemos sobre gatilhos de eventos. Vamos recapitular rapidamente, caso você não tenha visto.

**Gatilhos de eventos** permitem que um agente _aja por conta própria_ quando algo acontece em outro sistema — sem exigir mensagem do usuário. Quando o evento configurado é disparado — como "novo item do SharePoint", "novo email", "tarefa do Planner atribuída" ou até uma recorrência baseada em tempo — um conector envia uma carga de dados do gatilho ao agente. O agente segue suas instruções para decidir quais ações ou tópicos chamar.

### Principais características {#key-characteristics}

- **Ativação autônoma:**
      - Diferentemente dos gatilhos de tópicos, iniciados quando um usuário digita para o agente, os gatilhos de eventos são disparados por eventos externos, permitindo comportamento proativo.

- **Orientados pela carga de dados:**
      - Cada evento entrega uma carga de dados (variáveis + instruções opcionais) por um conector. O agente usa as instruções definidas e os dados para escolher o que fazer em seguida.
      - Por exemplo, _chamar um tópico_ ou _executar ações definidas por ferramentas_.

- **Exemplos prontos para uso:**
      - Arquivo ou item criado no SharePoint/OneDrive
      - Tarefa do Planner concluída/atribuída
      - Resposta do Microsoft Forms enviada
      - Recorrência/agendamento

    A disponibilidade depende das políticas de dados da organização configuradas no Power Automate.

- **Exigem orquestração generativa:**
      - Gatilhos de eventos só estão disponíveis quando a orquestração generativa está habilitada para o agente.

- **Cobrança/uso:**
      - Cada entrega de gatilho conta como uma mensagem na capacidade do Copilot Studio.
      - Por exemplo, uma recorrência de 10 minutos envia uma mensagem a cada 10 minutos.

- **Modelo de autenticação e configuração:**
      - Você adiciona gatilhos na visão geral do agente, em _Triggers_ (gatilhos). A autenticação do conector do gatilho usa a conta do criador do agente ("autenticação do autor do agente").
      - Você pode editar os parâmetros e a carga de dados do gatilho no portal de criação do Power Automate.

- **Testes e observabilidade:**
      - Você pode testar gatilhos pelo painel de teste do agente e inspecionar o comportamento com o mapa de atividades antes de publicar.

> [!NOTE] Resumo para desenvolvedores
>
> Pense nos gatilhos de eventos como **sinais semelhantes a webhooks** que enviam uma carga estruturada ao agente, permitindo que ele _inicie_ trabalho e encadeie ações entre sistemas — sem esperar uma solicitação do usuário.

### Gatilhos de tópicos — como se diferenciam {#topic-triggers-how-they-differ}

Você aprendeu sobre gatilhos de tópicos em [Recruit](/pt-br/recruit/07-add-new-topic-with-trigger/), mas talvez ainda se pergunte como eles diferem dos gatilhos de _eventos_ e por que essa distinção importa para entender o que torna um agente autônomo.

Gatilhos de tópicos controlam _quando um tópico é executado_, geralmente em resposta a uma mensagem do usuário.

- Na orquestração generativa, o gatilho padrão é **By agent** (pelo agente) — o planejador escolhe um tópico cujo nome/descrição melhor corresponda à mensagem do usuário.
- Na orquestração clássica, o padrão é **Phrases** (frases) — o planejador escolhe um tópico quando uma ou mais frases de gatilho melhor correspondem à mensagem do usuário.

Outros tipos de gatilho incluem `Message received` (mensagem recebida), `Event received` (evento recebido), `Activity received` (atividade recebida), `Conversation update` (atualização da conversa), `Invoke received` (invocação recebida), `On redirect` (ao redirecionar), `Inactivity` (inatividade) e `Plan complete` (plano concluído).

> [!NOTE] Diferença fundamental
>
> Gatilhos de tópicos iniciam _atividades de conversa_ dentro do chat.
>
> Gatilhos de eventos iniciam _eventos_ de sistema entregues por conectores, que podem executar o agente sem nenhuma conversa.

### Guia rápido: gatilho de tópico versus gatilho de evento {#quick-guide-of-topic-trigger-vs-event-trigger}

- **Gatilho de tópico:** usuário (ou atividade do chat) disse/fez X ➡️ executar tópico T.
- **Gatilho de evento:** SharePoint/Planner/Email/temporizador disparou com dados P ➡️ agente avalia instruções ➡️ chama ações/tópicos conforme necessário.

## 🏓 Agente interativo versus agente autônomo — comparação {#interactive-agent-vs-autonomous-agent-comparison}

Agora que você conhece a diferença entre gatilhos de eventos e de tópicos, vamos aprender a diferença entre um agente interativo e um autônomo.

Na terminologia do Copilot Studio, "interativo" corresponde a agentes que interagem principalmente por **tópicos** em um chat ou canal. "Autônomo" corresponde a agentes que também usam **gatilhos de eventos** para executar sem entrada do usuário.

A tabela a seguir resume suas diferenças e semelhanças.

| Dimensão | Agente interativo | Agente autônomo |
|-------------------------------------|-----------------------|---------------------------------------------------------------------------------------------------------------|
| Como começa | O usuário (ou atividade do chat) aciona um tópico. Exemplos: By agent, Phrases, Message received. | Um gatilho de evento externo envia uma carga de dados ao agente por um conector. Exemplos: SharePoint, Planner, email, agendamento etc. |
| Uso principal | Perguntas e respostas, fluxos guiados, ações sob demanda em chats — Teams, Web etc. | Operações proativas e automação em segundo plano — reagir a mudanças de sistema e depois notificar, arquivar ou orquestrar tarefas. |
| Interface de gatilho | Gatilhos de tópicos: By agent / Phrases / Message received / tipos de atividade / Invoke / Inactivity / Plan complete | Biblioteca de gatilhos de eventos por conectores; a carga inclui dados do evento + instruções opcionais. |
| Planejador (orquestração generativa) | Amplamente usado pelos gatilhos By agent e Plan complete para selecionar/sequenciar tópicos. | Obrigatório para gatilhos de eventos; o agente usa instruções + dados para decidir quais ações/tópicos chamar. |
| Exemplo típico | O usuário pergunta "Qual é nossa política de reembolso?" → o tópico é executado, consulta conhecimento e responde. | Nova tarefa do Planner atribuída → gatilho de evento disparado → o agente publica mensagem no Teams, atualiza um registro ou chama um tópico. |
| Caminho de configuração | Criar tópicos, definir o tipo de gatilho, criar diálogo/ações; publicar nos canais. | Adicionar gatilho de evento (Overview → Triggers), autenticar o conector com as credenciais do autor do agente, configurar dados/instruções; testar pelo painel de teste; publicar. |
| Autenticação e governança | Executa no contexto de canal/autenticação; os gatilhos de tópicos respondem a atividades de chat nos canais permitidos. | A disponibilidade dos gatilhos depende das políticas de dados do Power Automate; os conectores executam sob a conta do criador do agente. |
| Observabilidade | Testar tópicos no Copilot Studio, inspecionar transcrições/atividades das conversas. | Usar Test trigger e o mapa de atividades para validar a execução antes de publicar e monitorar a atividade após a publicação. |
| Impacto na capacidade | Cada mensagem do usuário/resposta do agente é uma mensagem que consome capacidade. | Cada entrega de evento também é uma mensagem, além de quaisquer ações posteriores. Exemplo: recorrência de 10 minutos = 6 mensagens/hora |

### Quando usar cada um? {#when-to-use-which}

- Escolha **gatilhos de tópicos (interativos)** quando os usuários iniciarem a conversa com o agente — perguntas frequentes, recebimento guiado ou tarefas em forma de comando no chat. O gatilho By agent do planejador reduz a curadoria manual de frases.
- Adicione **gatilhos de eventos (autônomos)** quando o agente precisar iniciar a conversa ou agir por conta própria — em atualizações no SharePoint/Dataverse, emails recebidos ou agendamentos. Isso muda suas operações de reativas para proativas.

## Dicas e cuidados para desenvolvedores {#developer-tips-gotchas}

1. **Habilite a orquestração generativa** em qualquer agente que queira tornar autônomo. Caso contrário, os gatilhos de eventos não aparecerão.

1. **Modele a carga de dados desde cedo.** Decida quais campos mínimos o agente precisa do gatilho, como `itemId`, `assignedTo`, `dueDate`, e adicione instruções concisas que indiquem qual ação/tópico chamar com base nesses valores.

1. **O escopo de autenticação importa.** Os gatilhos autenticam com a conta do criador do agente. Garanta que ela tenha as permissões corretas de conectores e cumpra as políticas de dados do Power Automate.

1. **Controle custo e ruído.** Recorrências de alta frequência ou fontes muito ativas podem aumentar rapidamente o consumo de mensagens — limite a frequência quando possível ou adicione condições ao gatilho para filtrar eventos.

1. **Teste antes de publicar.** Use **Test trigger** (testar gatilho) e o mapa de atividades para observar o plano e as ações chamadas — refine as instruções/dados até o comportamento ficar estável.

## 🧪 Laboratório 4 — Automatize emails de candidatura {#lab-04-automating-candidate-application-emails}

Agora adicionaremos um gatilho de evento ao **Hiring Agent** e criaremos um fluxo de agente no agente filho **Application Intake Agent** para lidar com processamento adicional e permitir a autonomia.

### ✨ Cenário do caso de uso {#use-case-scenario}

**Como** recrutador de RH

**Quero** ser notificado quando um email com currículo chegar à minha caixa de entrada e for carregado automaticamente no Dataverse

**Para poder** acompanhar os currículos enviados por email para candidaturas carregadas automaticamente no Dataverse

Faremos isso usando duas técnicas

1. Um gatilho de evento para quando o email chegar:
    1. Verificar se `contentType` do arquivo é igual a `PDF` como tipo de formato.
    1. Extrair o arquivo e carregá-lo no Dataverse usando ações do conector do Dataverse.
    1. Depois enviar um prompt ao agente para processamento adicional, passando parâmetros de entrada das ações do Dataverse.

1. Um fluxo de agente será adicionado ao agente filho **Application Intake Agent**, invocado pelo prompt do gatilho de evento:
    1. Usar os parâmetros de entrada passados pelo prompt do gatilho em um Adaptive Card publicado em um canal do Microsoft Teams para notificar a equipe de recrutamento de RH. O Adaptive Card terá um link para a linha do Dataverse, que pode ser visualizada no **Hiring Agent**.

Vamos começar!

### ✨ Pré-requisitos para concluir esta missão {#prerequisites-to-complete-this-mission}

Para concluir este laboratório, você precisará:

- **Ter concluído a [missão 01](/pt-br/operative/01-get-started/) e a [missão 03](/pt-br/operative/03-multi-agent/)** e estar com o Hiring Agent pronto.
- Ter acesso ao **Microsoft Teams** para concluir o segundo exercício de laboratório, que publica um Adaptive Card no Microsoft Teams.

### 🧪 Laboratório 4.1 — Automatize o carregamento no Dataverse de currículos recebidos por email {#lab-41-automate-uploading-resumes-to-dataverse-received-by-email}

1. No Hiring Agent, role na **guia Overview** (visão geral) até a seção **Triggers and Channels** (gatilhos e canais) e selecione **+ Add** (adicionar).

    ![Adicionar gatilho ao agente](/operative/04-automate-triggers/assets/03_addTrigger.png)

1. Uma lista de gatilhos aparecerá. Selecione **When a new email arrives (V3)** (quando um novo email chega) e **Next** (avançar).

    ![Selecionar o gatilho When a new email arrives (V3)](/operative/04-automate-triggers/assets/03_selectTrigger.png)

1. Agora veremos **Trigger name** (nome do gatilho) e as referências de conexão **Sign in** (entrar) dos aplicativos listados. Renomeie o gatilho para:

    ```text
    When a new email arrives from an applicant
    ```

    OBSERVAÇÃO: verifique se há uma marca verde em cada referência de conexão dos aplicativos listados. Se não houver, entre pelas reticências (...) e selecione **+ New connection reference** (nova referência de conexão) para criar uma.

    ![Atualizar nome do gatilho e verificar referências de conexão](/operative/04-automate-triggers/assets/03_triggerName.png)

1. A última etapa é definir as propriedades de entrada do gatilho. Atualize as seguintes propriedades assim:

     | Propriedade | Como definir | Detalhes |
     |----------|------------|---------|
     | **Include Attachments (Optional)** (incluir anexos, opcional) | Lista suspensa | Yes (sim) |
     | **Subject Filter (Optional)** (filtro de assunto, opcional) | Digitar com o teclado | Application |
     | **Only with Attachments (Optional)** (somente com anexos, opcional) | Lista suspensa | Yes (sim) |

    Selecione **Create trigger** (criar gatilho).

    ![Configurar entradas do gatilho](/operative/04-automate-triggers/assets/03_triggerSettings.png)

1. Após a criação, aparecerá uma confirmação de que o gatilho foi adicionado ao agente. Selecione **Close** (fechar), e o gatilho será listado na seção **Triggers** (gatilhos).
1. Agora atualizaremos o gatilho de evento para adicionar mais recursos de automação. Selecione as **reticências (...)** ao lado do gatilho e **Edit in Power Automate** (editar no Power Automate).

    ![Selecionar Edit in Power Automate](/operative/04-automate-triggers/assets/03_editInPowerAutomate.png)

1. O gatilho será carregado como um fluxo no portal de criação do Power Automate. Ele abrirá no designer de fluxos, onde podemos adicionar lógica e ações para mais automação. O gatilho aparecerá na parte superior, seguido por **Sends a prompt to the specified copilot for processing** (envia um prompt ao copilot especificado para processamento) como última ação do fluxo.

    ![Designer de fluxos no portal de criação do Power Automate](/operative/04-automate-triggers/assets/3.1_06_EditInPowerAutomate.png)

1. Por padrão, o gatilho **When a new email arrives** no Power Automate pode processar vários emails juntos se chegarem ao mesmo tempo, executando o fluxo apenas uma vez para o lote.

    Para garantir que o fluxo execute separadamente para cada email, habilite **Split On** (dividir) nas configurações do gatilho e selecione `@triggerOutputs()?['body/value']` no campo de matriz da lista suspensa.

    Com **Split On** ativado e o campo de matriz definido como `@triggerOutputs()?['body/value']`, o fluxo executará individualmente para cada mensagem, mesmo que muitas cheguem simultaneamente.

    ![Ativar Split On nas configurações do gatilho](/operative/04-automate-triggers/assets/3.1_07_UpdateTriggerSettings.png)

1. Vamos adicionar lógica para verificar o tipo de arquivo do anexo: queremos carregar apenas anexos .PDF, não imagens (que podem vir de assinaturas de email). Selecione o ícone **+** abaixo do gatilho e **Control** (controle) na seção **Built in tools** (ferramentas integradas).

    ![Selecionar Control](/operative/04-automate-triggers/assets/3.1_08_Control.png)

1. Selecione a ação **Condition** (condição).

    ![Selecionar a ação Condition](/operative/04-automate-triggers/assets/3.1_09_AddConditionAction.png)

1. Agora configuramos a condição para verificar se o tipo de arquivo do anexo é .PDF. No campo **Choose a value** (escolha um valor) à esquerda, selecione o **ícone de raio**.

1. No campo **Search** (pesquisa), digite:

    ```text
    content type
    ```

1. Depois selecione o parâmetro **Attachments Content-Type** do gatilho.

    ![Condição](/operative/04-automate-triggers/assets/03_flowconditionval.png)

1. Vamos pausar um momento: você provavelmente percebeu que a ação **For each** (para cada) apareceu automaticamente.

    ![Para cada](/operative/04-automate-triggers/assets/03_flowforeach.png)

    Essa ação representa a iteração por cada anexo do email, pois o parâmetro **Attachments Content-Type** está vinculado a cada anexo.

    Internamente, trata-se de uma matriz; por isso a ação **For each** foi adicionada automaticamente quando selecionamos **Attachments Content-Type** na ação **Condition**.

    Para saber mais, expanda o bloco de aprendizado adicional a seguir.

    ::: details Aprendizado adicional: aparecimento automático da ação For each
    🤔 **Por que "Apply to each" ou "For each" aparece automaticamente?**

    Quando você seleciona um parâmetro (conteúdo dinâmico) que representa uma lista ou matriz de itens — por exemplo, uma lista de anexos, emails ou linhas — o Power Automate reconhece que talvez você queira processar cada item individualmente.

    Para ajudar, o Power Automate adiciona automaticamente um loop **"Apply to each"** (ou **For each**) em torno da ação. Isso garante que a ação execute uma vez para cada item da lista, em vez de tentar processar a lista inteira de uma vez (o que poderia causar erros).

    🦋 **Exemplo**

    - Se você selecionar "Attachments" (anexos) de uma ação anterior (que é uma matriz) e tentar usá-lo em uma ação que espera um único arquivo, o Power Automate envolve a ação em um loop **"Apply to each"** (ou **For each**).
    - Assim, sua ação executará para **cada anexo** — um por vez.

    💡 **Pontos principais**

    - **Automático:** o loop aparece automaticamente para ajudar a processar cada item de uma coleção.
    - **Evita erros:** sem o loop, a ação pode falhar porque não consegue lidar com vários itens ao mesmo tempo.
    - **Indicação visual:** mostra visualmente que o fluxo repetirá a ação para cada item da lista.
    :::

    ![Explicação da ação For Each](/operative/04-automate-triggers/assets/3.1_11_ForEach.png)

    ::: details Aprendizado adicional: use condições de gatilho em vez de lógica de controle condicional
    **Condições de gatilho ampliam o próprio gatilho com a capacidade de disparar seletivamente**
    💡 Como alternativa de bom desempenho à lógica de ramificação dentro do fluxo, os gatilhos do Power Automate também podem conter suas próprias condições.
    As condições de gatilho podem acessar a carga de dados do gatilho. No nosso caso, os anexos estão em uma matriz chamada `attachments`, dentro do corpo do gatilho.
    A expressão a seguir verifica se a matriz de anexos não está vazia **E** se o tipo de conteúdo do primeiro item é `application/pdf`. Observe que ela verifica apenas o primeiro anexo da matriz.

    ```text
        @and(not(empty(triggerOutputs()?['body/attachments'])),equals(toLower(first(triggerOutputs()?['body/attachments'])?['contentType']),'application/pdf'))
    ```

    Essa condição pode ser especificada na guia **Settings** (configurações) ao selecionar o gatilho
    ![Condições de gatilho](/operative/04-automate-triggers/assets/3.1.11.1_triggercondition.png)

    :::

1. Em seguida, no outro campo **Choose a value** (escolha um valor), à direita no bloco **Condition**, digite:

    ```text
    application/pdf
    ```

    Isso garantirá que, para cada anexo, seja verificado se o formato da extensão do arquivo é .PDF.

    ![Valor de igualdade](/operative/04-automate-triggers/assets/3.1_12_EqualToValue.png)

1. Agora configuraremos o caminho **True** (verdadeiro) para extrair o arquivo do email e carregá-lo na tabela **Resume** do Dataverse.

    Adicione uma ação abaixo no caminho **True** e pesquise `html to text`. Selecione a ação **Html to text** (HTML para texto).

    Para saber mais sobre a ação **Html to text**, expanda o bloco de aprendizado adicional a seguir.

    ::: details Aprendizado adicional: ação Html to text
    🤔 **O que é a ação "HTML to text"?**

    A ação **HTML to text** no Power Automate é usada para converter conteúdo formatado em HTML em texto simples. Isso é especialmente útil quando você recebe dados (como emails, conteúdo da Web ou respostas de APIs) que contêm marcas HTML e quer extrair apenas o texto legível, sem formatação ou código.

    ⚙️ **Como funciona?**

    - **Entrada:** você fornece uma cadeia de conteúdo HTML (por exemplo, o corpo de um email).
    - **Saída:** a ação remove todas as marcas HTML e retorna somente o texto simples.

    👍🏻 **Quando usar?**

    - Quando quiser extrair texto legível de emails, páginas da Web ou respostas de APIs que contêm HTML.
    - Antes de enviar conteúdo a sistemas que não oferecem suporte à formatação HTML (como SMS, mensagens do Teams ou bancos de dados).
    - Para limpar dados para processamento ou análise posterior.

    🔭 **Onde encontrar?**

    - Nos fluxos de agentes, pesquise a ação chamada `HTML to text`. Ela fica no conector **Data Operations** (operações de dados).

    💡 **Pontos principais**

    - Remove todas as marcas HTML e deixa somente o texto.
    - Não interpreta nem executa scripts/estilos — apenas remove as marcas.
    - Útil para limpar dados e preparar conteúdo para saídas de texto simples.
    :::

    ![Adicionar a ação HTML to text](/operative/04-automate-triggers/assets/3.1_13_AddHTMLToTextAction.png)

1. Em seguida, precisamos criar uma referência de conexão para a ação **Html to text**, selecionando **Create new** (criar).

    ![Adicionar referência de conexão](/operative/04-automate-triggers/assets/03_createnewhtmlconnection.png)

1. Agora a ação pode ser configurada. Vamos adicionar o parâmetro **Body** (corpo) do gatilho. No campo **Content** (conteúdo), selecione o **ícone de raio** ou **ícone fx** à direita.

    ![Adicionar conteúdo dinâmico](/operative/04-automate-triggers/assets/3.1_15_AddDynamicContent.png)

1. Na guia **Dynamic content** (conteúdo dinâmico), pesquise `body`, selecione o parâmetro **Body** e depois **Add** (adicionar).

    ![Adicionar parâmetro Body](/operative/04-automate-triggers/assets/3.1_16_AddDynamicContent.png)

1. Concluímos a configuração desta ação; vamos sair selecionando as duas divisas («) apontando para a esquerda para recolher o painel.

    ![Recolher painel da ação](/operative/04-automate-triggers/assets/3.1_17_CollapseAction.png)

1. Adicionaremos uma ação selecionando o **ícone +** abaixo da ação **Html to text**, o que carregará o painel de adição de ações. Pesquise **Dataverse add**. Selecione a ação **Add a new row** (adicionar uma linha).

    ![Ação Add a new row](/operative/04-automate-triggers/assets/3.1_19_AddANewRow.png)

1. Renomeie a ação colando o seguinte como nome no canto superior esquerdo do painel de propriedades:

    ```text
    Add a new Resume row
    ```

    Para o parâmetro **Table name** (nome da tabela), pesquise `res` e selecione a tabela **Resumes**.

    ![Renomear ação e configurar Table name](/operative/04-automate-triggers/assets/3.1_20_RenameAndSelectResumesTable.png)

1. Selecione o campo **Resume Title** (título do currículo) e o **ícone fx** à direita.

    ![Configurar parâmetro Resume Title](/operative/04-automate-triggers/assets/3.1_21_AddDynamicContent.png)

1. Na **guia Function** (função), insira a seguinte expressão, que usa a função `item()`.

    ```text
    item()?['name']
    ```

    Selecione **Add** (adicionar) para adicionar a expressão ao parâmetro **Resume Title**.

    Para saber mais sobre a função `item ()`, expanda o bloco de aprendizado adicional a seguir.

    ::: details Aprendizado adicional: função item()
    🤔 **O que é a função `item()`?**

    - Quando você usa uma ação **Apply to each**, o Power Automate percorre cada elemento de uma coleção (matriz).
    - Ela é usada com mais frequência dentro de ações como **Apply to each** (ou **For each**), **Select** (selecionar) ou **Filter array** (filtrar matriz).

    ⚙️ **Como funciona?**

    - `item()` é uma função que retorna o item atual que está sendo processado em um loop ou operação de matriz.
    - Dentro desse loop, `item()` se refere ao _elemento atual_ em processamento.

    📌 **Onde usar?**

    - **Apply to each:** para acessar propriedades do item atual.
    - **Select:** para transformar cada item de uma matriz.
    - **Filter array:** para referenciar o item atual em avaliação.

    🦋 **Exemplo**

    - Expressão dentro de um loop:
            - `item()?['Email']`
    - Isso obtém a propriedade `Email` do item atual.

    💡 **Pontos principais**

    - `item()` é _sensível ao contexto_: sempre se refere ao item atual do loop ou da operação de matriz em que você está.
    - Se aninhar loops, pode usar `items('LoopName')` para se referir a itens de um loop específico.
    :::

    ![Adicionar expressão ao parâmetro Resume Title](/operative/04-automate-triggers/assets/3.1_22_ResumeTitleParameter.png)

1. Ainda precisamos configurar outros parâmetros. Selecione **Show all** (mostrar tudo) e, no campo **Cover Letter** (carta de apresentação), selecione o **ícone fx** à direita.

    Na **guia Function** (função), insira a seguinte expressão, igual à usada na [missão anterior](/pt-br/operative/03-multi-agent/).

    ```text
    if(greater(length(body('Html_to_text')), 2000), substring(body('Html_to_text'), 0, 2000), body('Html_to_text'))
    ```

    Essa expressão verifica se o _texto_ da ação **Html to text** tem mais de 2000 caracteres; se tiver, retorna apenas os primeiros 2000; caso contrário, retorna o texto completo.

    ![Adicionar expressão ao parâmetro Cover Letter](/operative/04-automate-triggers/assets/3.1_23_CoverLetterParameter.png)

1. A expressão será adicionada ao campo **Cover Letter**.

    ![Expressão adicionada ao parâmetro Cover Letter](/operative/04-automate-triggers/assets/3.1_24_ExpressionForCoverLetter.png)

1. No campo **Source Email Address** (endereço de email de origem), selecione o **ícone de raio**, pesquise `from` e selecione o parâmetro **From** (de) do gatilho, pois ele contém o endereço de email.

    ![Parâmetro Source Email Address](/operative/04-automate-triggers/assets/3.1_25_FromParameter.png)

1. No campo **Upload Date** (data de carregamento), selecione o **ícone fx** à direita. Na **guia Function** (função), insira a seguinte expressão, que usa a função `utcNow()`.

    ```text
    utcNow()
    ```

    Para saber mais sobre a função `utcNow`, expanda o bloco de aprendizado adicional a seguir.

    ::: details Aprendizado adicional: função utcNow
    🤔 **O que é a função `utcNow()`?**

    - A função utcnow() do Power Automate retorna a data e hora atuais no Tempo Universal Coordenado (UTC), em formato ISO 8601, como: `2025-09-23T04:32:14Z`

    🦋 **Exemplo**

    - Expressão:
            - `concat('Report generated on ', utcnow())`
    - A saída é:
            - Report generated on `2025-09-23T04:32:14Z`

    💡 **Pontos principais**

    - **Não exige argumentos (parâmetros de entrada):** sempre fornece o carimbo de data/hora UTC atual.
        - **Casos de uso**
            - Adicionar carimbos de data/hora a logs ou nomes de arquivo
            - Comparar o horário atual com outras datas
            - Agendamento ou condições baseadas em tempo
    :::

    ![Parâmetro Upload Date](/operative/04-automate-triggers/assets/3.1_26_UploadDateParameter.png)

1. Concluímos a configuração da ação **Add a new Resume row**; vamos sair recolhendo o painel.

    ![Sair do painel da ação](/operative/04-automate-triggers/assets/3.1_27_CollapseAction.png)

1. Adicionaremos uma ação selecionando o **ícone +** abaixo de **Add a new Resume row**, o que carregará o painel de adição de ações. Pesquise **Dataverse Upload**. Selecione **Upload a file or an image** (carregar um arquivo ou uma imagem).

    ![Adicionar ação Upload a file or an image](/operative/04-automate-triggers/assets/3.1_29_AddUploadAFileOrAnImage.png)

1. Renomeie a ação colando o seguinte como nome:

    ```text
    Upload Resume File
    ```

    ![Renomear ação](/operative/04-automate-triggers/assets/3.1_30_RenameAction.png)

1. Selecione o campo **Content name** (nome do conteúdo) e o **ícone fx** à direita.

    Na **guia Function** (função), insira a seguinte expressão, que usa a função `item ()`. Ela obtém a propriedade `name` do item atual (o arquivo anexo).

    ```text
    item()?['name']
    ```

    ![Configurar parâmetro Content name](/operative/04-automate-triggers/assets/3.1_31_ContentNameParameter.png)

1. No parâmetro **Table name** (nome da tabela), pesquise `resumes` e selecione **Resumes**.

    ![Configurar parâmetro Table name](/operative/04-automate-triggers/assets/3.1_32_SelectResumesTable.png)

1. Selecione o campo **Row ID** (ID da linha) e o **ícone de raio** à direita.

    Pesquise `ID` e selecione o parâmetro **Resume** da ação _Add a new row_ do Dataverse, pois ele contém o ID da linha em que o arquivo PDF será carregado.

    Selecione **Add** (adicionar).

    ![Selecionar Row ID](/operative/04-automate-triggers/assets/3.1_33_RowIDParameter.png)

1. Selecione o campo **Column name** (nome da coluna) e a opção **Resume PDF**.

    ![Configurar parâmetro Column name](/operative/04-automate-triggers/assets/3.1_34_ColumnNameParameter.png)

1. Selecione o campo **Content** (conteúdo) e o **ícone fx** à direita.

    Na **guia Function** (função), insira a seguinte expressão, que usa a função `item ()`. Ela obtém a propriedade `contentBytes` do item atual (o arquivo anexo). `contentBytes` se refere aos dados binários brutos de um arquivo ou anexo, codificados como uma cadeia Base64.

    ```text
    item()?['contentBytes']
    ```

1. Concluímos a configuração desta ação; vamos sair selecionando as duas divisas («) apontando para a esquerda para recolher o painel.

    ![Recolher painel da ação](/operative/04-automate-triggers/assets/3.1_36_CollapseAction.png)

1. Em seguida, selecione **Sends a prompt to the specified copilot for processing** e arraste e solte essa ação abaixo de **Upload Resume File**, no caminho _True_ da condição.

    ![Arrastar e soltar ação no caminho True](/operative/04-automate-triggers/assets/3.1_37_DragAndDropAction.png)

1. Selecione **Sends a prompt to the specified copilot for processing** para configurá-la.

    ![Selecionar ação](/operative/04-automate-triggers/assets/3.1_38_SelectAction.png)

1. No campo **Body/message** (corpo/mensagem), selecione todo o conteúdo e limpe/exclua.

    ![Limpar parâmetro Body](/operative/04-automate-triggers/assets/3.1_39_ClearBodyParameter.png)

1. Copie e cole o texto a seguir no campo **Body/message** e destaque `RESUME ID PLACEHOLDER`.

    ```text
    Send [ResumeId (text)] = "RESUME ID PLACEHOLDER" and [ResumeTitle (text_1)] = "RESUME TITLE PLACEHOLDER" and [ResumeNumber (text_2)]= "RESUME NUMBER PLACEHOLDER" to the Tool "Notify Teams Applicant channel" in the child agent "Application Intake Agent"
    ```

    ![Substituir o espaço reservado de Resume ID](/operative/04-automate-triggers/assets/3.1_40_ReplaceResumeIDPlaceholder.png)

1. Selecione o **ícone de raio** à direita.

    Pesquise `resume` e selecione o parâmetro **Resume** da ação _Add a new row_ do Dataverse, pois ele contém o valor de `ID` da linha Resume criada.

    Selecione **Add** (adicionar).

    ![Selecionar parâmetro Resume](/operative/04-automate-triggers/assets/3.1_41_SelectResumeParameter.png)

1. Destaque `RESUME TITLE PLACEHOLDER`. Selecione o **ícone de raio** à direita.

    Pesquise `title` e selecione o parâmetro **Resume Title** da ação _Add a new row_ do Dataverse, pois ele contém o valor de `resume title` da linha Resume criada.

    Selecione **Add** (adicionar).

    ![Selecionar parâmetro Resume](/operative/04-automate-triggers/assets/3.1_42_SelectResumeTitleParameter.png)

1. Destaque `RESUME NUMBER PLACEHOLDER`. Selecione o **ícone de raio** à direita.

      Pesquise `resume number` e selecione o parâmetro **Resume Number** da ação _Add a new row_ do Dataverse, pois ele contém o valor de `Resume Number` da linha Resume criada.

    Selecione **Add** (adicionar).

    ![Selecionar parâmetro Resume](/operative/04-automate-triggers/assets/3.1_43_SelectResumeNumberParameter.png)

1. Concluímos a configuração desta ação e do fluxo de agente 🙌🏻 Você está indo muito bem! Agora vamos salvar o fluxo do gatilho de evento selecionando **Save** (salvar).

    ![Salvar](/operative/04-automate-triggers/assets/03_saveTriggerFlow.png)

1. Agora precisamos editar os detalhes do fluxo de agente; selecione **Back** (voltar).

    ![Selecionar Back](/operative/04-automate-triggers/assets/3.1_45_Back.png)

1. Selecione **Edit** (editar) na seção **Details** (detalhes) e atualize **Plan** (plano) para a opção **Copilot Studio**.

    > [!NOTE]
    > Converter o plano para Copilot Studio permite gerenciar o fluxo do gatilho de evento no Copilot Studio e consumir sua capacidade, em vez da cobrança do Power Automate.

    Selecione **Save** (salvar).

    ![Alterar para o plano Copilot Studio](/operative/04-automate-triggers/assets/3.1_46_ChangePlanDetails.png)

1. Aparecerá uma janela pedindo confirmação da mudança para o plano Copilot Studio. Selecione **Confirm** (confirmar).

    ![Confirmar alteração do plano para Copilot Studio](/operative/04-automate-triggers/assets/3.1_47_ConfirmCopilotStudioPlan.png)

1. O plano agora está atualizado para **Copilot Studio**. Selecione **Edit** (editar), pois precisamos publicar o fluxo do gatilho de evento para o agente.

    ![Editar fluxo](/operative/04-automate-triggers/assets/3.1_48_PlanChangedAndEdit.png)

1. Selecione **Publish** (publicar).

    ![Publicar](/operative/04-automate-triggers/assets/3.1_49_Publish.png)

    Viva! O fluxo do gatilho de evento está publicado 😃

    ![Publicado](/operative/04-automate-triggers/assets/3.1_50_Published.png)

Vamos prosseguir criando um fluxo de agente que será invocado pelo agente filho **Intake Application Agent**.

### 🧪 Laboratório 4.2 — Notifique um canal do Teams usando um Adaptive Card {#🧪-lab-4-2-notify-a-teams-channel-using-an-adaptive-card}

Agora criaremos um fluxo de agente para o agente filho **Intake Application Agent** que usa os valores passados pelo gatilho de evento para publicar um Adaptive Card em um canal do Teams. Esse cartão alertará a equipe de recrutamento de RH sobre o PDF carregado automaticamente para que possa revisá-lo.

Vamos começar!

1. No **Hiring Agent**, selecione a guia **Agents** (agentes) e o **Application Intake Agent**

    ![Selecionar Application Intake Agent](/operative/04-automate-triggers/assets/03_selectAppIntakeAgent.png)

1. Role até **Tools** (ferramentas) e selecione **+ Add** (adicionar).

    ![Adicionar ferramenta](/operative/04-automate-triggers/assets/03_addToolHiring.png)

1. A janela **Add tool** (adicionar ferramenta) aparecerá. Selecione **+ New tool** (nova ferramenta).

    ![Selecionar New Tool](/operative/04-automate-triggers/assets/03_newToolbtn.png)

1. Selecione **Agent flow** (fluxo de agente).

    ![Selecionar Agent flow](/operative/04-automate-triggers/assets/03_agentflowselect.png)

1. O **designer de fluxos de agentes** será carregado. No gatilho **When an agent calls the flow** (quando um agente chama o fluxo), selecione **+ Add an input** (adicionar uma entrada).

    ![Selecionar adicionar uma entrada](/operative/04-automate-triggers/assets/3.2_05_SelectAddAnInput.png)

1. Selecione **Text** (texto) como tipo de entrada do usuário.

    ![Selecionar Text](/operative/04-automate-triggers/assets/3.2_06_SelectText.png)

1. No campo de texto da entrada, copie e cole o seguinte como nome do parâmetro:

    ```text
    ResumeId
    ```

    ![Entrada ResumeId](/operative/04-automate-triggers/assets/3.2_07_ResumeIdInput.png)

1. Repita as mesmas etapas para adicionar uma segunda entrada de texto. Copie e cole o seguinte como nome do parâmetro:

    ```text
    ResumeTitle
    ```

    ![Entrada ResumeTitle](/operative/04-automate-triggers/assets/3.2_08_ResumeTitleInput.png)

1. Repita as mesmas etapas para adicionar uma terceira entrada de texto. Copie e cole o seguinte como nome do parâmetro:

    ```text
    ResumeNumber
    ```

    ![Entrada ResumeNumber](/operative/04-automate-triggers/assets/3.2_09_ResumeNumberInput.png)

1. Lembra de como em [Recruit](/pt-br/recruit/08-add-adaptive-card/#create-a-new-topic-with-an-adaptive-card-for-user-to-submit-their-request) adicionamos um Adaptive Card em um tópico do agente? Desta vez, adicionaremos um Adaptive Card em um fluxo de agente. Agora adicionaremos outra ação ao fluxo para publicar um cartão em um canal do Teams.

    Selecione o **ícone +** abaixo do gatilho.

    ![Adicionar ação](/operative/04-automate-triggers/assets/3.2_10_AddNewAction.png)

1. Pesquise **Microsoft Teams post** e selecione a ação **Post card in a chat or channel** (publicar cartão em um chat ou canal).

    ![Selecionar ação Post card in a chat or channel](/operative/04-automate-triggers/assets/3.2_11_SelectPostCardInAChatOrChannel.png)

1. É necessário criar uma referência de conexão ao Microsoft Teams com sua conta de usuário conectada. Selecione **Sign in** (entrar).

    ![Selecionar Sign in](/operative/04-automate-triggers/assets/3.2_12_SignInToCreateConnectionReference.png)

1. Selecione sua conta de usuário e depois **Allow access** (permitir acesso).

    ![Selecionar Allow access](/operative/04-automate-triggers/assets/3.2_13_AllowAccess.png)

1. Configure conforme os seguintes parâmetros de entrada:

    | Parâmetro | Como definir | Detalhes |
    |----------|------------|---------|
    | **Post as** (publicar como) | Lista suspensa | Selecione a opção `Flow bot` |
    | **Post in** (publicar em) | Lista suspensa | Selecione a opção `Channel` (canal) |
    | **Team** (equipe) | Lista suspensa | Selecione uma equipe disponível no ambiente à qual você tenha acesso para concluir este exercício |
    | **Channel** (canal) | Lista suspensa | Selecione um canal disponível no ambiente ao qual você tenha acesso para concluir este exercício |

    ![Configurar parâmetros de entrada](/operative/04-automate-triggers/assets/3.2_14_ConfigureParameters.png)

1. Em seguida, configuraremos o campo **Adaptive Card**. Selecione-o.

    ![Selecionar campo Adaptive Card](/operative/04-automate-triggers/assets/3.2_15_SelectAdaptiveCardParameter.png)

1. Abra o [arquivo JSON Resume Table Updated (em inglês)](https://raw.githubusercontent.com/microsoft/agent-academy/main/docs/operative/04-automate-triggers/assets/3.2_ResumeTableUpdated.json), copie todo o conteúdo e cole no campo Adaptive Card.

    ![Copiar e colar JSON](/operative/04-automate-triggers/assets/3.2_16_JSON.png)

1. Assim como fizemos em [Recruit](/pt-br/recruit/08-add-adaptive-card/#create-a-new-topic-with-an-adaptive-card-for-user-to-submit-their-request), substituiremos os valores existentes na carga JSON por valores reais ou conteúdo dinâmico.

    Primeiro, vamos atualizar a URL da propriedade `url` dentro de `selectAction`. Ela será substituída pela URL da exibição de sistema de Resumes no aplicativo baseado em modelo **Hiring Hub**. Isso permitirá ao recrutador selecionar a ação e ser direcionado à exibição de sistema de Resumes no aplicativo.

    Destaque o valor atual da URL e exclua-o.

    ![Selecionar valor da URL](/operative/04-automate-triggers/assets/3.2_17_SystemViewURL.png)

1. No aplicativo baseado em modelo **Hiring Hub**, navegue até a exibição de sistema **Resumes** pelo menu à esquerda e copie a URL. Depois volte ao fluxo de agente e cole a URL copiada na propriedade **url** dentro de `selectAction`.

    ![Copiar URL da exibição de sistema de Resumes](/operative/04-automate-triggers/assets/3.2_18_CopyResumesSystemViewURL.png)

1. Você deverá ver o seguinte; os detalhes do ambiente do aplicativo baseado em modelo **Hiring Hub** estão destacados em amarelo.

    | Parâmetro | Valor | Explicação |
    |----------|------------|---------|
    | **Organization URI** | GUID | A URL da organização do ambiente Dataverse/Dynamics 365 |
    | **appid** | GUID | Para abrir um aplicativo baseado em modelo específico, usa-se o parâmetro de consulta appid ou appname. Neste caso, usa-se appid |
    | **viewid** | GUID | O parâmetro de consulta que é o ID da exibição |

    ![Colar URL](/operative/04-automate-triggers/assets/3.2_19_PasteURL.png)

1. Em seguida, adicionaremos valores de conteúdo dinâmico para várias propriedades. Vamos começar pelo texto que exibirá a referência Resume Number da linha criada de forma autônoma pelo gatilho de evento.

      Selecione o ícone de **painel** para carregar o painel da ação.

    ![Selecionar ícone de painel](/operative/04-automate-triggers/assets/3.2_20_SelectPannelIcon.png)

1. Role até a linha com a propriedade `text` de `RESUME NUMBER PLACEHOLDER`. Destaque o valor do espaço reservado e exclua-o.

    ![Excluir espaço reservado](/operative/04-automate-triggers/assets/3.2_21_DeleteResumeNumberPlaceholder.png)

1. Clique entre as aspas duplas e selecione o **ícone de raio** ou **ícone fx** à direita.

      Na guia **Dynamic Content** (conteúdo dinâmico), selecione o parâmetro **ResumeNumber** e **Add** (adicionar).

    ![Adicionar parâmetro ResumeNumber](/operative/04-automate-triggers/assets/3.2_22_SelectResumeNumberParameter.png)

1. O parâmetro **ResumeNumber** será adicionado como conteúdo dinâmico à propriedade `text`.

    ![Conteúdo dinâmico ResumeNumber](/operative/04-automate-triggers/assets/3.2_23_ResumeNumberDynamicContent.png)

1. Repetiremos as mesmas etapas para `RESUME NAME PLACEHOLDER`. Role até a linha com a propriedade `text` de `RESUME NAME PLACEHOLDER`. Destaque o valor do espaço reservado e exclua-o.

    ![Espaço reservado do nome do currículo](/operative/04-automate-triggers/assets/3.2_24_ResumeNamePlaceholder.png)

1. Clique entre as aspas duplas e selecione o **ícone de raio** ou **ícone fx** à direita.

      Na guia **Dynamic Content** (conteúdo dinâmico), selecione o parâmetro **ResumeTitle** e **Add** (adicionar).

    ![Adicionar parâmetro ResumeTitle](/operative/04-automate-triggers/assets/3.2_25_SelectResumeTitleParameter.png)

1. O parâmetro **ResumeTitle** será adicionado como conteúdo dinâmico à propriedade `text`.

    ![Conteúdo dinâmico ResumeTitle](/operative/04-automate-triggers/assets/3.2_26_ResumeTitleDynamicContent.png)

1. Repetiremos as mesmas etapas para o valor **Due Date** (prazo), que representa a data até a qual um recrutador deve revisar o currículo. Role até a linha com a propriedade `text` de `May 21, 2023`.

    ![Selecionar valor de prazo](/operative/04-automate-triggers/assets/3.2_27_DueDatePlaceholder.png)

1. Exclua esse valor de data do espaço reservado e clique entre as aspas duplas.

    ![Excluir](/operative/04-automate-triggers/assets/3.2_28_DeleteDueDatePlaceholder.png)

1. Selecione o **ícone de raio** ou **ícone fx** à direita e, na guia **Function** (função), insira a expressão a seguir e selecione **Add** (adicionar).

    ```text
    addDays(utcNow(), 3, 'MMM dd, yyyy')
    ```

    Essa expressão usa duas funções.

    | Função | Explicação |
    |----------|------------|
    | **addDays** | Adiciona um número especificado de dias a uma data e retorna a data resultante como cadeia de caracteres |
    | **utcNow** | Retorna a data e hora atuais no formato Tempo Universal Coordenado (UTC) como uma cadeia de caracteres. |

    Para o valor utcNow, estamos formatando a data como mês e dia, seguidos pelo ano.

    ![Expressão de prazo](/operative/04-automate-triggers/assets/3.2_29_01_ExpressionDueDate.png)

    A expressão será adicionada à propriedade `text`.

    ![Expressão de prazo](/operative/04-automate-triggers/assets/3.2_29_02_ExpressionDueDate.png)

1. Por fim, atualizaremos a URL da propriedade `url` dentro da propriedade de matriz `actions`, no final da carga JSON. A URL atual de espaço reservado será substituída pela URL da linha Resume no aplicativo baseado em modelo **Hiring Hub**. Isso permitirá ao recrutador selecionar a ação `Action.OpenURL` do Adaptive Card e ser direcionado ao Resume no aplicativo.

    ![Excluir espaço reservado da URL de View Resume](/operative/04-automate-triggers/assets/3.2_30_ViewResumeURLPlaceholder.png)

1. No aplicativo baseado em modelo **Hiring Hub**, abra uma linha na exibição de sistema **Resumes** usando o menu à esquerda. A linha de currículo será carregada como um formulário no aplicativo.

    Copie a URL da linha Resume.

    ::: details Como voltar ao aplicativo baseado em modelo Hiring Hub caso tenha saído ou fechado
    1. Acesse [https://make.powerapps.com](https://make.powerapps.com) e verifique se está no ambiente de desenvolvedor usado nestes exercícios; caso contrário, alterne para ele.

        ![Acessar make.powerapps.com](/operative/04-automate-triggers/assets/3.2_31_Note_01_BrowseToURL.png)

    1. Selecione **Apps** (aplicativos) no painel de menu à esquerda e, para o aplicativo baseado em modelo **Hiring Hub**, selecione o ícone **Play** (executar) para carregá-lo no navegador.

        ![Selecionar o aplicativo baseado em modelo Hiring Hub](/operative/04-automate-triggers/assets/3.2_31_Note_02_HiringHubApp.png)
    :::

    ![Copiar URL da linha Resume](/operative/04-automate-triggers/assets/3.2_31_CopyResumeURL.png)

1. Volte ao fluxo de agente, destaque a URL atual de espaço reservado e exclua-a.

    ![Excluir espaço reservado da URL da linha Resume](/operative/04-automate-triggers/assets/3.2_32_SelectResumeURLPlaceHolder.png)

1. Cole a URL copiada na propriedade **url** dentro da propriedade `url`.

    ![Colar URL copiada da linha Resume](/operative/04-automate-triggers/assets/3.2_33_PasteResumeRowURL.png)

1. Você deverá ver o seguinte. Exclua o valor de ID `GUID` no final. Substituiremos por conteúdo dinâmico — o parâmetro **ResumeId**.

    ![Excluir espaço reservado da URL de View Resume](/operative/04-automate-triggers/assets/3.2_34_DeleteViewResumePlaceholderURL.png)

1. Selecione o **ícone de raio** ou **ícone fx** à direita.

    Na guia **Dynamic Content** (conteúdo dinâmico), selecione o parâmetro **ResumeId** e **Add** (adicionar).

    ![Parâmetro ResumeId](/operative/04-automate-triggers/assets/3.2_35_ResumeIdParameter.png)

1. **ResumeId** será adicionado como conteúdo dinâmico. Os detalhes do ambiente do aplicativo baseado em modelo **Hiring Hub** estão destacados em amarelo.

     | Parâmetro | Valor | Explicação |
     |----------|------------|---------|
     | **Organization URI** | GUID | A URL da organização do ambiente Dataverse/Dynamics 365 |
     | **appid** | GUID | Para abrir um aplicativo baseado em modelo específico, usa-se o parâmetro de consulta appid ou appname. Neste caso, usa-se appid |
     | **id** | GUID | O parâmetro de consulta que é o ID da linha Resume |

    ![Conteúdo dinâmico ResumeId](/operative/04-automate-triggers/assets/3.2_36_ResumeIdDynamicContent.png)

1. Concluímos a configuração da ação **Post card in a chat or channel** 👏🏻 Saia do painel de configuração selecionando o ícone **x**.

    ![Fechar painel](/operative/04-automate-triggers/assets/3.2_37_CloseActionPanel.png)

1. Por fim, configuraremos a última ação, **Respond to the agent** (responder ao agente), enviando um texto de volta ao agente para encerrar o processamento.

      Na ação **Respond to the agent**, selecione **+Add an output** (adicionar uma saída).

    ![Selecionar Add an output](/operative/04-automate-triggers/assets/3.2_38_AddAnOutput.png)

1. Selecione **Text** (texto) como tipo de saída.

    ![Selecionar Text como tipo de saída](/operative/04-automate-triggers/assets/3.2_39_SelectText.png)

1. Insira o seguinte como nome da saída: ```EndConversation```

    ![Saída EndConversation](/operative/04-automate-triggers/assets/3.2_40_EndConversationOutput.png)

1. Insira o seguinte como valor da saída:

    ```text
    Finished
    ```

    ![Valor da saída EndConversation](/operative/04-automate-triggers/assets/3.2_41_EndConversationOutputValue.png)

1. Concluímos a configuração do fluxo de agente. Selecione **Save draft** (salvar rascunho) para salvá-lo. Uma mensagem de confirmação aparecerá após o salvamento.

    ![Salvar rascunho](/operative/04-automate-triggers/assets/3.2_42_SaveDraft.png)

1. Antes de publicar o fluxo, precisamos atualizar seus detalhes. Selecione a guia **Overview** (visão geral) e **Edit** (editar).

    No campo de nome do fluxo, insira:

    ```text
    Notify Teams Applicant channel
    ```

    Depois, selecione o ícone **Refresh** (atualizar) para atualizar a descrição do fluxo de agente usando IA.

    Selecione **Save** (salvar) para salvar os detalhes atualizados do fluxo.

    ![Editar e salvar detalhes](/operative/04-automate-triggers/assets/3.2_43_EditDetails.png)

1. Volte à guia **Designer** (designer) e selecione **Publish** (publicar) para publicar o fluxo de agente. Uma mensagem de confirmação aparecerá após o salvamento.

    ![Publicar fluxo de agente](/operative/04-automate-triggers/assets/3.2_44_PublishAgentFlow.png)

1. Agora o fluxo precisa ser adicionado como ferramenta no **Application Intake Agent**. Volte ao **Hiring Agent**, selecione a guia **Agents** (agentes) e o **Application Intake Agent**.

    ![Selecionar Application Intake Agent](/operative/04-automate-triggers/assets/3.2_45_ApplicationIntakeAgent.png)

1. Na seção **Details** (detalhes) do agente, atualizaremos o campo **Description** (descrição). Copie o seguinte e cole ao final do texto da descrição:

    ```text
    e também notifica o canal Teams Applicant
    ```

    ![Atualizar descrição do agente](/operative/04-automate-triggers/assets/3.2_46_UpdateAgentDescription.png)

1. Em seguida, adicionaremos o fluxo como ferramenta. Role até a seção **tools** (ferramentas) e selecione **+ Add** (adicionar).

    ![Selecionar Add](/operative/04-automate-triggers/assets/3.2_47_AddTools.png)

1. Selecione a guia **Flow** (fluxo) e escolha o fluxo de agente criado anteriormente, **Notify Teams Applicant Channel**.

    ![Selecionar fluxo de agente](/operative/04-automate-triggers/assets/3.2_48_NotifyTeamsApplicantChannelAgentFlow.png)

1. Selecione **Add and configure** (adicionar e configurar).

    ![Selecionar Add and configure](/operative/04-automate-triggers/assets/03_addAndConfig.png)

1. Na seção **Inputs** (entradas), estão visíveis as três entradas configuradas anteriormente no fluxo. Por padrão, **Fill using** (preencher usando) está definido como **Dynamically fill with AI** (preencher dinamicamente com IA). Manteremos essa configuração, pois o prompt do gatilho de evento (na última ação, **Sends a prompt to the specified copilot for processing** — etapas 38–44 do **laboratório 4.1 — Automatize o carregamento no Dataverse de currículos recebidos por email**) conterá os valores dos parâmetros que a IA extrairá.

    ![Entradas da ferramenta de fluxo de agente](/operative/04-automate-triggers/assets/3.2_50_Inputs.png)

1. Agora que a ferramenta foi adicionada ao **Application Intake Agent**, as instruções do agente precisam ser atualizadas. Selecione o ícone de **seta para trás** para voltar à lista de agentes.

    ![Selecionar ícone de seta para trás](/operative/04-automate-triggers/assets/3.2_51_SelectBack.png)

1. Selecione o **Application Intake Agent** na guia **Agents** do **Hiring Agent**.

    ![Selecionar Application Intake Agent](/operative/04-automate-triggers/assets/3.2_52_SelectApplicationIntakeAgent.png)

1. No campo **Instructions** (instruções), insira uma linha após as instruções `2.Post-Upload`. Copie e cole as seguintes instruções:

    ```text
    Process for Resume Upload via Email
    1. When you receive a message, **Send [ResumeId (text)] = "1680265f-5793-f011-b41b-7c1e525be9f7" and [ResumeTitle (text_1)] = "TAYLOR TESTPERSON (FICTITIOUS).pdf" and [ResumeNumber (text_2)]= "R01026" to the Tool "Notify Teams Applicant channel"** in the child agent "Application Intake Agent", call [AGENT FLOW PLACEHOLDER]
    ```

    ![Atualizar instruções do Application Intake Agent](/operative/04-automate-triggers/assets/3.2_53_PasteCopiedInstructions.png)

1. Destaque o texto `[AGENT FLOW PLACEHOLDER`.

    ![Destacar espaço reservado](/operative/04-automate-triggers/assets/3.2_54_HighlightPlaceholder.png)

1. Insira o caractere de barra `/` e selecione a ferramenta **Notify Teams Applicant Channel**.

    ![Selecionar ferramenta Notify Teams Applicant Channel](/operative/04-automate-triggers/assets/3.2_55_NotifyTeamsApplicatnChannelTool.png)

1. Agora o fluxo de agente será invocado pelo **Application Intake Agent** conforme as instruções, depois que a última ação (**Sends a prompt to the specified copilot for processing**) do gatilho de evento enviar ao agente o prompt com os valores dos parâmetros.

    Selecione **Save** (salvar) para salvar as instruções atualizadas do **Application Intake Agent**.

    ![Selecionar Save](/operative/04-automate-triggers/assets/3.2_56_Save.png)

1. As instruções serão atualizadas após o agente ser salvo.

    ![Instruções atualizadas](/operative/04-automate-triggers/assets/3.2_57_InstructionsUpdated.png)

1. Agora precisamos **publicar** o **Hiring Agent**. Selecione **Publish** (publicar) no canto superior direito e, na janela _Publish this agent_ (publicar este agente), selecione **Publish**.

    ![Publicar Hiring Agent](/operative/04-automate-triggers/assets/3.2_58_PublishAgent.png)

1. Após a publicação, aparecerá uma mensagem confirmando que o agente foi publicado.

    ![Mensagem de confirmação](/operative/04-automate-triggers/assets/3.2_59_AgentPublished.png)

Agora podemos testar o agente!

### 🧪 Laboratório 4.3 — Teste o gatilho de evento {#🧪-lab-4-3-test-event-trigger}

1. Para executar o gatilho, é necessário enviar um email com um arquivo PDF de currículo. No Outlook, redija uma nova mensagem.

     | Componente do email | Detalhes |
     |----------|------------|
     | **Destinatário** | Use sua conta de usuário conectada como valor |
     | **Arquivo anexo** | Carregue o arquivo [TAYLOR TESTPERSON (FICTITIOUS) (em inglês)](https://raw.githubusercontent.com/microsoft/agent-academy/main/docs/operative/test-data/resumes/TAYLOR%20TESTPERSON%20(FICTITIOUS).pdf) |
     | **Assunto** | Job Application |
     | **Corpo** | Copie e cole o texto abaixo como corpo do email |

    ```text
    Prezado gestor de contratação,

    Escrevo para expressar meu interesse na vaga Senior Power Platform Engineer da sua organização. Com mais de nove anos de experiência entregando soluções seguras e escaláveis nas plataformas de nuvem da Microsoft, tenho confiança na minha capacidade de contribuir de forma eficaz com sua equipe.

    No meu cargo mais recente como Lead Power Platform Engineer, desenvolvi um pipeline automatizado de recebimento de currículos, reduzindo a triagem manual e melhorando a capacidade de pesquisa. Entreguei aplicativos de gestão de casos de RH, introduzi fluxos com reconhecimento de solução e implementei verificações de PR para melhorar os prazos de implantação. Minha especialização inclui Power Apps, Power Automate, Power Pages, Dataverse e diversos serviços do Microsoft 365, além de integração com APIs Graph/REST e Azure Functions.

    Anteriormente, desenvolvi aprovações do Teams com Adaptive Cards, reduzindo os prazos de aprovação para o mesmo dia, e criei estruturas robustas de tratamento de erros. Minha experiência também inclui migrar fluxos de trabalho legados para o Power Automate e criar portais de autoatendimento adotados por centenas de funcionários.

    Tenho bacharelado em Ciência da Computação e certificações de Power Platform Developer (PL-400) e Solution Architect (PL-600). Também sou entusiasta de mentoria e atuei como voluntário em grupos locais de criadores.

    Segue meu currículo em anexo para sua avaliação. Gostaria de ter a oportunidade de conversar sobre como minhas habilidades e experiência se alinham às suas necessidades.

    Agradeço pelo seu tempo e consideração.

    Atenciosamente,
    Taylor Testperson
    ```

    **Envie** o email após redigi-lo.

    ![Redigir email com anexo PDF](/operative/04-automate-triggers/assets/3.3_01_ComposeEmailWithAttachment.png)

1. No [portal de criação do Power Automate](https://make.powerautomate.com/), para o fluxo do gatilho de evento, selecione o ícone **Refresh** (atualizar) para ver a execução bem-sucedida do fluxo para o email enviado.

    ![Selecionar o ícone de atualização para ver a execução do fluxo](/operative/04-automate-triggers/assets/3.3_02_FlowRun.png)

1. De volta ao Copilot Studio, no **Hiring Agent**, selecione a guia **Activity** (atividade).

    ![Selecionar guia Activity](/operative/04-automate-triggers/assets/3.3_03_SelectActivity.png)

1. A guia **Activity** será carregada, exibindo todas as atividades do **Hiring Agent**. Haverá uma atividade com nome **Automated** (automatizada) e status **Complete** (concluída). Ela representa o gatilho de evento e o fluxo de agente invocado.

    ![Atividade concluída](/operative/04-automate-triggers/assets/3.3_04_StatusComplete.png)

1. Selecione a atividade e o gatilho de evento no mapa de atividades. No painel à direita, observe como os parâmetros de entrada do prompt contêm os valores `Resume Id`, `Resume Title` e `Resume Number` da linha criada no **Dataverse**. Isso veio dos valores de conteúdo dinâmico configurados nas etapas 38–44 do **laboratório 4.1 — Automatize o carregamento no Dataverse de currículos recebidos por email**.

    ![Gatilho de evento](/operative/04-automate-triggers/assets/3.3_05_EventTrigger.png)

1. Volte ao aplicativo baseado em modelo **Hiring Hub** e, na **exibição de sistema Resumes**, selecione **Refresh** (atualizar). A linha recém-criada para o currículo enviado por email será listada, pois foi criada pelo gatilho de evento.

    ![Linha Resume criada](/operative/04-automate-triggers/assets/3.3_06_ResumeRowCreated.png)

1. Volte ao Copilot Studio e selecione o fluxo de agente **Notify Teams Applicant Channel**, dentro do **Application Intake Agent**, no mapa de atividades. No painel à direita, observe que as entradas têm valores da linha do Dataverse. Isso veio do prompt enviado pela última ação (**Sends a prompt to the specified copilot for processing**) do gatilho, que contém os valores dos parâmetros da linha recém-criada no Dataverse. É assim que passamos valores de parâmetros de gatilhos de eventos para fluxos de agentes.

    ![Selecionar fluxo de agente](/operative/04-automate-triggers/assets/3.3_07_NotifyTeamsApplicantChannel.png)

1. Por fim, vamos observar o Adaptive Card publicado no canal do **Microsoft Teams**. No canal, veremos o cartão com informações sobre a linha Resume recém-criada no Dataverse. Passe o mouse sobre o hiperlink no início do cartão; observe que a URL é a da exibição de sistema Resumes configurada anteriormente na carga JSON (etapas 15–19 do **laboratório 4.2 — Notifique um canal do Teams usando um Adaptive Card**).

    ![URL da exibição de sistema da tabela Resume no Adaptive Card](/operative/04-automate-triggers/assets/3.3_08_AdaptiveCardResumeTableURL.png)

1. Selecione o hiperlink e você será direcionado à exibição de sistema Resumes no aplicativo baseado em modelo **Hiring Hub**, no navegador.

    ![Exibição de sistema Resume no aplicativo baseado em modelo Hiring Hub](/operative/04-automate-triggers/assets/3.3_09_ResumeTableSystemView.png)

1. Volte ao Adaptive Card publicado no canal do Microsoft Teams. Desta vez, passe o mouse sobre **View Resume** (visualizar currículo), que é a ação `Action.OpenURL` do cartão. Observe que a URL é a da linha Resumes configurada anteriormente na carga JSON (etapas 30–36 do **laboratório 4.2 — Notifique um canal do Teams usando um Adaptive Card**).

    ![URL da linha Resume no Adaptive Card](/operative/04-automate-triggers/assets/3.3_10_AdaptiveCardResumeRowURL.png)

1. Selecione a ação e você será direcionado ao formulário da linha Resume no aplicativo baseado em modelo **Hiring Hub**, no navegador.

    ![Linha Resume no aplicativo baseado em modelo Hiring Hub](/operative/04-automate-triggers/assets/3.3_11_ResumeRow.png)

## ✅ Missão concluída {#mission-complete}

Parabéns! 👏🏻 Excelente trabalho, Operative.

✅ Gatilho de evento: você criou um gatilho que passa valores de parâmetros do Dataverse para um fluxo de agente.
✅ Criação de um fluxo de agente: consome os valores dos parâmetros do Dataverse para publicar um Adaptive Card em um canal do Microsoft Teams e alertar a equipe de recrutamento de RH.
✅ Atualização das instruções do agente filho: para invocar o fluxo quando o gatilho de evento terminar.

Isso permite que o **Hiring Agent** trabalhe de forma autônoma sempre que currículos forem recebidos como anexos de email e notifique a equipe de recrutamento de RH para revisão manual.

Este é o fim do **laboratório 04 — Automatize emails de candidatura**; selecione o link abaixo para avançar à próxima missão.

⏭️ Avance para a missão [**Entenda os modelos de agentes e a formatação de respostas**](/pt-br/operative/05-model-selection/)

## 📚 Recursos táticos {#tactical-resources}

📖 [Torne seu agente autônomo no Copilot Studio (em inglês)](https://learn.microsoft.com/training/modules/autonomous-agents-online-workshop/?WT.mc_id=power-188561-ebenitez)

📖 [Adicione um gatilho de evento (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/authoring-trigger-event?WT.mc_id=power-188561-ebenitez)

📖 [Use fluxos de agentes com seu agente (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/advanced-flow?WT.mc_id=power-188561-ebenitez)

📖 [Introdução aos gatilhos do Power Automate (em inglês)](https://learn.microsoft.com/power-automate/triggers-introduction?WT.mc_id=power-188561-ebenitez)

📖 [Use fluxos do Power Automate com agentes (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/advanced-flow-create?WT.mc_id=power-188561-ebenitez)

📖 [Prevenção contra perda de dados no Copilot Studio (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention?WT.mc_id=power-188561-ebenitez)

<analytics-tag section="operative" mission="04-automate-triggers" />
