---
prev:
  text: Adicione um fluxo de agente ao seu tópico para automação
  link: /pt-br/recruit/09-add-an-agent-flow
next:
  text: Publique seu agente
  link: /pt-br/recruit/11-publish-your-agent
short-description: Permita que seu agente atue de forma autônoma usando lógica baseada em eventos
difficulty: 1
codename: OPERAÇÃO ROTINA FANTASMA
time: 45
harness: standard
tags:
  - automation
  - triggers
products:
    - copilot-studio
    - power-automate
    - outlook
    - sharepoint
    - power-platform
industries:
  - it
created-date: 2025-08-20
last-edited-date: 2026-08-06
---
# 🚨 Missão 10: adicione gatilhos de evento — habilite recursos de agente autônomo {#mission-10-add-event-triggers-enable-autonomous-agent-capabilities}

<mission-meta />

> [!NOTE]
> As capturas de tela e os arquivos de apoio permanecem em inglês. Use os controles conforme os rótulos fornecidos nas instruções.

🎥 **Assista ao passo a passo**

[![Vídeo de passo a passo: adicione gatilhos de evento](/recruit/10-add-event-triggers/assets/video-thumbnail.jpg)](https://www.youtube.com/watch?v=ZgwHL8PQ1nY "Assista ao passo a passo no YouTube")

## 🎯 Resumo da missão {#mission-brief}

Boas-vindas de volta, Recruit. É hora de elevar seu agente de assistente conversacional a agente autônomo que responde a eventos sem esperar a entrada do usuário.

Com gatilhos de evento, você treinará seu agente para monitorar sistemas externos como SharePoint, Teams e Outlook e executar ações inteligentes assim que receber um sinal. Essa operação transforma seu agente em um recurso de campo totalmente operacional — silencioso, rápido e sempre atento.

Sucesso significa criar agentes que iniciam a geração de valor — não apenas respondem a ela.

> [!IMPORTANT] Esta missão usa a experiência clássica do Copilot Studio
> As capturas de tela desta missão mostram o **harness padrão** do Copilot Studio. Se a interface estiver diferente, confira qual harness o agente usa e consulte o [guia para acessar agentes no harness padrão](https://learn.microsoft.com/pt-br/microsoft-copilot-studio/agents-experience/switch-experiences).

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. Como gatilhos de evento permitem comportamento autônomo do agente
1. Como gatilhos de evento diferem dos gatilhos de tópico
1. Quais cenários são adequados para gatilhos de evento
1. Como autenticação, segurança e publicação afetam agentes orientados a eventos
1. Como responder a eventos do SharePoint com confirmações por e-mail

## 🤔 O que é um gatilho de evento? {#what-is-an-event-trigger}

Um **gatilho de evento** é um mecanismo que permite ao agente agir autonomamente em resposta a eventos externos, sem exigir entrada direta do usuário. Pense nisso como fazer seu agente “observar” eventos específicos e agir automaticamente quando ocorrerem.

Ao contrário dos gatilhos de tópico, que exigem que usuários digitem algo para ativar uma conversa, os gatilhos de evento são ativados por acontecimentos nos sistemas conectados. Por exemplo:

- Quando um novo arquivo é criado no SharePoint ou no OneDrive for Business
- Quando um registro é criado no Dataverse
- Quando uma tarefa é concluída no Planner
- Quando uma nova resposta do Microsoft Forms é enviada
- Quando uma nova mensagem do Microsoft Teams é adicionada
- Com base em um agendamento recorrente (como lembretes diários)  
![Biblioteca de gatilhos mostrando os gatilhos de evento disponíveis](/recruit/10-add-event-triggers/assets/10_AddTriggerDialog.png)

### Por que gatilhos de evento importam em agentes autônomos {#why-event-triggers-matter-in-autonomous-agents}

Os gatilhos de evento transformam seu agente de assistente reativo em ajudante proativo e autônomo:

1. **Operação autônoma** — seu agente pode trabalhar 24 horas por dia, 7 dias por semana, sem intervenção humana, respondendo aos eventos conforme acontecem.
    - *Exemplo:* dar boas-vindas automaticamente a novos membros quando são adicionados a uma equipe.

1. **Resposta em tempo real** — em vez de esperar perguntas, o agente responde imediatamente aos eventos relevantes.
    - *Exemplo:* alertar a equipe de TI quando um documento do SharePoint for modificado.

1. **Automação de workflows** — encadeie várias ações com base em um único evento de gatilho.
    - *Exemplo:* quando um chamado de suporte é criado, crie uma tarefa, notifique o gerente e atualize o painel de acompanhamento.

1. **Processos consistentes** — garanta que etapas importantes nunca sejam esquecidas automatizando respostas a eventos essenciais.
    - *Exemplo:* cada novo funcionário recebe automaticamente materiais de integração e solicitações de acesso.

1. **Ações orientadas por dados** — use informações do evento para tomar decisões inteligentes e executar ações adequadas.
    - *Exemplo:* encaminhar chamados urgentes à equipe sênior com base no nível de prioridade do payload.

## ⚙️ Como os gatilhos de evento funcionam? {#how-do-event-triggers-work}

Os gatilhos de evento operam por um workflow de três etapas que permite ao agente responder autonomamente a eventos externos:

### O workflow do gatilho {#the-trigger-workflow}

1. **Detecção do evento** — um evento específico ocorre em um sistema conectado (SharePoint, Teams, Outlook etc.)
1. **Ativação do gatilho** — o gatilho detecta o evento e envia um payload ao agente por um fluxo da nuvem do Power Automate.
1. **Resposta do agente** — o agente recebe o payload e executa as instruções definidas

### Gatilhos de evento versus de tópico {#event-vs-topic-triggers}

Entender a diferença entre esses dois tipos é fundamental:

| **Gatilhos de evento** | **Gatilhos de tópico** |
| -------------------- | -------------------- |
| Ativados por eventos de sistemas externos | Ativados por entradas/frases de usuários |
| Permitem comportamento autônomo do agente | Permitem respostas conversacionais |
| Usam a autenticação do criador | Oferecem opção de autenticação do usuário |
| Executam sem interação do usuário | Exigem que o usuário inicie a conversa |
| Exemplos: arquivo criado, e-mail recebido | Exemplo: “Como está o tempo?” |

## 📦 Entenda os payloads de gatilhos {#understanding-trigger-payloads}

Quando um evento ocorre, o gatilho envia um **payload** ao agente com informações sobre o evento e instruções de como responder.

### Payloads padrão versus personalizados {#default-vs-custom-payloads}

Cada tipo de gatilho vem com uma estrutura padrão de payload, mas você pode personalizá-la:

**Payload padrão** — usa o formato padrão, como `Use content from {Body}` (use o conteúdo de {Body})

- Contém informações básicas do evento
- Usa instruções genéricas de processamento
- Bom para cenários simples

**Payload personalizado** — adicione instruções específicas e formatação dos dados

- Inclua orientações detalhadas para o agente
- Especifique exatamente quais dados usar e como
- Melhor para workflows complexos

### Instruções do agente versus instruções personalizadas do payload {#agent-instructions-vs-custom-payload-instructions}

Você tem dois lugares para orientar o comportamento do agente com gatilhos de evento:

**Instruções do agente** (globais)

- Orientação ampla aplicável a todos os gatilhos
- Exemplo: “Ao processar chamados, sempre verifique duplicatas primeiro”
- Melhores para padrões gerais de comportamento

**Instruções do payload** (específicas do gatilho)

- Orientações específicas para cada tipo de gatilho  
- Exemplo: “Para esta atualização do SharePoint, envie um resumo ao canal do projeto”
- Melhores para agentes complexos com vários gatilhos

💡 **Dica profissional**: evite instruções conflitantes entre os dois níveis, pois isso pode causar comportamentos inesperados.

## 🎯 Cenários comuns de gatilhos de evento {#common-event-trigger-scenarios}

Veja exemplos práticos de como os gatilhos podem aprimorar seu agente:

### Agente de suporte de TI {#it-help-desk-agent}

- **Gatilho**: novo item de lista do SharePoint (chamado de suporte)
- **Ação**: categorizar, atribuir prioridade e notificar automaticamente os membros adequados da equipe

### Agente de integração de funcionários {#employee-onboarding-agent}

- **Gatilho**: novo usuário adicionado ao Dataverse
- **Ação**: enviar mensagem de boas-vindas, criar tarefas de integração e provisionar acesso

### Agente de gerenciamento de projetos {#project-management-agent}

- **Gatilho**: tarefa concluída no Planner
- **Ação**: atualizar o painel do projeto, notificar as partes interessadas e verificar impedimentos

### Agente de gerenciamento de documentos {#document-management-agent}

- **Gatilho**: arquivo carregado em uma pasta específica do SharePoint
- **Ação**: extrair metadados, aplicar tags e notificar os proprietários dos documentos

### Agente assistente de reuniões {#meeting-assistant-agent}

- **Gatilho**: evento de calendário criado
- **Ação**: enviar lembretes e pauta antes da reunião, reservar recursos

## ⚠️ Considerações sobre publicação e autenticação {#publishing-and-authentication-considerations}

Antes de usar gatilhos de evento em produção, você precisa entender as implicações de autenticação e segurança.

### Autenticação do criador {#maker-authentication}

Os gatilhos usam as **credenciais do criador do agente** em toda a autenticação:

- Seu agente acessa os sistemas usando suas permissões
- Usuários podem potencialmente acessar dados pelas suas credenciais
- Todas as ações são executadas “como você”, mesmo quando usuários interagem com o agente

### Boas práticas de proteção de dados {#data-protection-best-practices}

Para manter a segurança ao publicar agentes com gatilhos de evento:

1. **Avalie o acesso aos dados** — revise quais sistemas e dados os gatilhos podem acessar
1. **Teste completamente** — entenda quais informações os gatilhos incluem nos payloads
1. **Restrinja o escopo do gatilho** — use parâmetros específicos para limitar quais eventos o ativam
1. **Revise os dados do payload** — garanta que os gatilhos não exponham informações confidenciais
1. **Monitore o uso** — acompanhe a atividade dos gatilhos e o consumo de recursos

## ⚠️ Solução de problemas e limitações {#troubleshooting-and-limitations}

Lembre-se destas considerações importantes ao trabalhar com gatilhos de evento:

### Impactos na cota e na cobrança {#quota-and-billing-impacts}

- Cada ativação de gatilho conta no consumo de mensagens
- Gatilhos frequentes (como recorrência a cada minuto) podem consumir a cota rapidamente
- Monitore o uso para evitar limitação de taxa

### Requisitos técnicos {#technical-requirements}

- Disponíveis apenas para agentes com orquestração generativa habilitada
- Exigem que o compartilhamento de fluxos da nuvem com reconhecimento de solução esteja habilitado no ambiente

### Prevenção contra perda de dados (DLP) {#data-loss-prevention-dlp}

- As políticas de DLP da organização determinam quais gatilhos estão disponíveis
- Administradores podem bloquear completamente os gatilhos de evento
- Contate o administrador se os gatilhos esperados não estiverem disponíveis

## 🧪 Laboratório 10 — adicionar gatilhos de evento para comportamento autônomo do agente {#lab-10-add-event-triggers-for-autonomous-agent-behavior}

### 🎯 Caso de uso {#use-case}

Você aprimorará o agente de suporte de TI para responder automaticamente a novas solicitações. Quando alguém criar um item na lista de chamados do SharePoint, seu agente irá:

1. Ser acionado autonomamente quando o chamado for criado
1. Receber os detalhes do chamado e as instruções das etapas que você quer que execute
1. Confirmar automaticamente o recebimento ao solicitante por um e-mail gerado por IA

Este laboratório demonstra como gatilhos de evento permitem um comportamento verdadeiramente autônomo.

### Pré-requisitos {#prerequisites}

Antes de começar, confira se você tem:

- ✅ Concluído os laboratórios anteriores (especialmente 6–8 para o agente de suporte de TI)
- ✅ Acesso ao site do SharePoint com a lista de chamados de suporte de TI
- ✅ Ambiente do Copilot Studio com gatilhos de evento habilitados
- ✅ Orquestração generativa habilitada no agente
- ✅ Permissões adequadas no SharePoint e no ambiente do Copilot Studio

### 10.1 Habilitar a IA generativa e criar um gatilho de criação de item do SharePoint {#_10-1-enable-generative-ai-and-create-a-sharepoint-item-creation-trigger}

1. Abra seu **Contoso Helpdesk agent** no **Copilot Studio**

1. Primeiro, confira se **Generative AI** (IA generativa) está habilitada:
   - Selecione **Settings** (configurações)
   - Na seção **Orchestration** (orquestração), selecione **Yes** (sim) em **Use generative AI orchestration for your agent's responses?** (usar orquestração de IA generativa nas respostas do agente?), se ainda não estiver habilitada  
     ![Habilitação da IA generativa](/recruit/10-add-event-triggers/assets/10_EnableGenerativeAI.png)

1. Selecione **Save** (salvar), se necessário, ou feche **Settings** se não houve alterações

1. Acesse a guia **Overview** (visão geral) e localize a seção **Triggers** (gatilhos)

1. Selecione **+ Add trigger** (adicionar gatilho) para abrir a biblioteca.
    ![Navegação até Triggers](/recruit/10-add-event-triggers/assets/10_NavigateToTrigger.png)

1. Pesquise e selecione **When an item is created** (quando um item é criado, SharePoint)  
    ![Seleção do gatilho SharePoint](/recruit/10-add-event-triggers/assets/10_SelectSharePointTrigger.png)

1. Configure o nome e as conexões do gatilho:

   - **Trigger name** (nome do gatilho): New Support Ticket Created in SharePoint

1. Aguarde a configuração das conexões e selecione **Next** (avançar).  
   ![Configuração do nome e das conexões do gatilho](/recruit/10-add-event-triggers/assets/10_ConfigureTriggerNameAndConnections.png)

1. Configure os parâmetros:

   - **Site Address** (endereço do site): selecione o site “Contoso IT” do SharePoint

   - **List Name** (nome da lista): escolha “Tickets”

   - **Limit Columns by view (Optional)** (limitar colunas por exibição, opcional): deixe como `Select an Item`

   - **Additional instructions to the agent when it's invoked by the trigger:** (instruções adicionais ao agente quando invocado pelo gatilho)

     ```text
     New Support Ticket Created in SharePoint: {Body}

     Use a ferramenta 'Acknowledge SharePoint Ticket' para gerar o corpo do e-mail automaticamente e responder.

     IMPORTANTE: não espere nenhuma entrada do usuário. Trabalhe de forma completamente autônoma.
     ```

     ![Configuração dos parâmetros do gatilho](/recruit/10-add-event-triggers/assets/10_ConfigureTriggerParams.png)

1. Selecione **Create trigger** (criar gatilho) para concluir. Um fluxo da nuvem do Power Automate é criado automaticamente para acionar o agente de forma autônoma.

1. Selecione **Close** (fechar).

### 10.2 Editar o gatilho {#_10-2-edit-the-trigger}

1. Na seção **Triggers** da guia **Overview**, selecione o menu **...** do gatilho **New Support Ticket Created in SharePoint**

1. Selecione **Edit in Power Automate** (editar no Power Automate)  
   ![Edição do gatilho no Power Automate](/recruit/10-add-event-triggers/assets/10_EditTriggerInPowerAutomate.png)

1. Confira se a alternância **New designer** (novo designer) está selecionada

1. Selecione o nó **Sends a prompt to the specified copilot for processing** (envia um prompt ao copilot especificado para processamento)

1. No campo **Body/message**, remova o conteúdo Body, **pressione a tecla de barra** (/) e selecione **Insert Expression** (inserir expressão)  
   ![Inserção de expressão para o gatilho](/recruit/10-add-event-triggers/assets/10_InsertExpressionForTrigger.png)

1. Insira a seguinte expressão para fornecer detalhes específicos do chamado ao agente:

    ```text
    concat('Submitted By Name: ', first(triggerOutputs()?['body/value'])?['Author/DisplayName'], '\nSubmitted By Email: ', first(triggerOutputs()?['body/value'])?['Author/Email'], '\nTitle: ', first(triggerOutputs()?['body/value'])?['Title'], '\nIssue Description: ', first(triggerOutputs()?['body/value'])?['Description'], '\nPriority: ', first(triggerOutputs()?['body/value'])?['Priority/Value'],'\nTicket ID : ', first(triggerOutputs()?['body/value'])?['ID'])
    ```

1. Selecione **Add** (adicionar)  
   ![Expressão da saída do gatilho](/recruit/10-add-event-triggers/assets/10_TriggerOutputExpression.png)

1. Selecione **Publish** (publicar) na barra de ferramentas.

### 10.3 Criar uma ferramenta de confirmação por e-mail {#_10-3-create-a-tool-for-email-acknowledgment}

1. **Volte** ao seu agente no Copilot Studio

1. Acesse a guia **Tools** (ferramentas)

1. Selecione **+ Add a tool** (adicionar uma ferramenta) e **Connector** (conector).

1. Pesquise e selecione **Send an email (V2)** — conector **Office 365 Output**  
    ![Seleção do conector Outlook](/recruit/10-add-event-triggers/assets/10_SelectOutlookConnector.png)

1. Aguarde a configuração da conexão e selecione **Add and configure** (adicionar e configurar)

1. Configure a ferramenta:

   - **Name** (nome): Acknowledge SharePoint ticket
   - **Description** (descrição): esta ferramenta envia uma confirmação por e-mail de que um chamado foi recebido.

1. Selecione **Customize** (personalizar) ao lado dos parâmetros de entrada e configure:

    **To** (para):

    - **Description**: o endereço de e-mail da pessoa que enviou o chamado do SharePoint
    - **Identify as** (identificar como): Email

    **Body** (corpo):

    - **Description**: uma confirmação de que o chamado foi recebido e de que pretendemos responder em até 3 dias úteis.

    ![Configuração dos parâmetros de entrada](/recruit/10-add-event-triggers/assets/10_ConfigureInputParameters.png)

1. Selecione **Save**

### 10.4 Testar o gatilho {#_10-4-test-the-trigger}

1. No seu **Help Desk Agent**, selecione a guia **Overview**
1. Selecione **Test trigger** (testar gatilho) ao lado de **New Support Ticket Created in SharePoint**. Isso abrirá **Test your trigger** (teste seu gatilho).
1. Abra uma nova guia do navegador e acesse sua **lista de chamados de suporte de TI do SharePoint**
1. Selecione **+ Add new item** (adicionar novo item) para criar um chamado de teste:
   - **Title**: “Não consigo me conectar à VPN”
   - **Description**: “Não consigo me conectar à rede WIFI corporativa após uma atualização recente”
   - **Priority**: “Normal”

1. Selecione **Save** (salvar) para salvar o item do SharePoint  
    ![Criação do chamado de teste](/recruit/10-add-event-triggers/assets/10_CreateTestTicket.png)
1. Volte ao **Copilot Studio** e monitore o painel **Test your trigger** para ver a ativação. Use o ícone **Refresh** (atualizar) para carregar o evento; isso pode levar alguns minutos.  
    ![Monitoramento do teste de gatilho](/recruit/10-add-event-triggers/assets/10_MonitorTriggerTest.png)
1. Quando o gatilho aparecer, selecione **Start testing** (iniciar teste)
1. O painel Activity Map aparecerá e o agente processará o evento de teste. Quando aparecer **Connect to continue** (conecte-se para continuar), selecione **Allow** (permitir)  
    ![Permissão para o conector](/recruit/10-add-event-triggers/assets/10_AllowConnector.png)
1. Verifique se o agente:
   - Recebeu o payload do gatilho
   - Chamou a ferramenta “Acknowledge SharePoint ticket”  
     ![Teste do gatilho](/recruit/10-add-event-triggers/assets/10_TestTrigger.png)
1. Verifique a caixa de entrada do solicitante para confirmar o envio do e-mail de confirmação  
    ![E-mail de teste enviado](/recruit/10-add-event-triggers/assets/10_TestEmailSent.png)
1. Revise a guia **Activity** (atividade) no Copilot Studio para ver a execução completa do gatilho e da ferramenta

## ✅ Missão concluída {#mission-complete}

Você concluiu com sucesso:

- **Gatilho de evento**: configurou o agente para responder a novos itens do SharePoint
- **Payload do gatilho**: passou os detalhes do chamado ao agente
- **Ferramenta de conector**: adicionou uma ferramenta de confirmação por e-mail
- **Teste autônomo**: verificou o gatilho e a ferramenta sem entrada conversacional

Agora, continue na [Missão 11: publique seu agente](/pt-br/recruit/11-publish-your-agent/).

## 📚 Recursos táticos {#tactical-resources}

- [Tornar seu agente autônomo no Copilot Studio](https://learn.microsoft.com/training/modules/autonomous-agents-online-workshop/?WT.mc_id=power-177340-scottdurow)
- [Adicionar um gatilho de evento](https://learn.microsoft.com/microsoft-copilot-studio/authoring-trigger-event?WT.mc_id=power-177340-scottdurow)
- [Introdução aos gatilhos do Power Automate](https://learn.microsoft.com/power-automate/triggers-introduction?WT.mc_id=power-177340-scottdurow)
- [Usar fluxos do Power Automate com agentes](https://learn.microsoft.com/microsoft-copilot-studio/advanced-flow-create?WT.mc_id=power-177340-scottdurow)
- [Prevenção contra perda de dados no Copilot Studio](https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention?WT.mc_id=power-177340-scottdurow)

<analytics-tag section="recruit" mission="10-add-event-triggers" />
