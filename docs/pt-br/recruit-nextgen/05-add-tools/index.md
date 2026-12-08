---
hide: false
preview: false
prev:
   text: 'Crie com o Microsoft Copilot harness'
   link: '/pt-br/recruit-nextgen/04-build-a-custom-agent'
next:
   text: 'Adicione habilidades'
   link: '/pt-br/recruit-nextgen/06-add-skills'
short-description: Adicione uma ferramenta SharePoint Get items para que seu agente possa agir sobre dados reais
difficulty: 1
codename: OPERAÇÃO EQUIPAR
time: 30
harness: microsoft-copilot
credits: 0
tags:
   - automation
   - grounding
products:
  - copilot-studio
  - power-platform
industries:
  - it
created-date: 2026-08-05
last-edited-date: 2026-10-29

---

# 🚨 Missão 05: adicione uma ferramenta {#mission-05-add-a-tool}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos da interface (UI) permanecem em inglês e são explicados em português.

<mission-meta />

<mission-credits />

> [!NOTE]
> Este laboratório usa um agente com o **Microsoft Copilot harness**.

🎥 **Assista ao passo a passo**

[![Vídeo passo a passo: adicionando ferramentas ao agente](/recruit-nextgen/05-add-tools/assets/video-thumbnail.png)](https://youtu.be/qfQM2WW4MD4?si=Olvepv-W26l65Rxn "Assista ao passo a passo no YouTube")

## 🎯 Resumo da missão {#mission-brief}

Você criou um agente. Ele escuta, aprende e responde a perguntas, mas agora é hora de entrar em ação e permitir que ele **execute ações**. Nesta missão, você conectará o agente a uma fonte de dados real para que possa buscar informações atualizadas e fazer algo útil com elas.

No Microsoft Copilot harness, esse recurso vem das **ferramentas**. Você adicionará uma ferramenta **SharePoint - Get items** para que o agente Contoso IT Concierge possa buscar dispositivos disponíveis diretamente de uma lista do SharePoint.

Esta é a primeira conexão do agente com dados de negócios atualizados. Em vez de copiar detalhes de dispositivos nas instruções ou depender de conhecimento estático, o agente pode recuperar a lista atual quando uma solicitação exigir. Você dará à ferramenta um nome e uma descrição claros para que o harness reconheça quando usá-la e mapeará as entradas obrigatórias do SharePoint. Essas escolhas importam porque o orquestrador depende dos metadados e da configuração dos recursos para selecionar e chamar ferramentas de modo confiável.

A ferramenta não definirá sozinha todo o procedimento de solicitação de dispositivos. Na próxima missão, você adicionará habilidades reutilizáveis que orientam o agente a coletar requisitos, interpretar resultados e guiar o funcionário na tarefa.

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. Por que o Microsoft Copilot harness usa instruções e ferramentas em vez de **Topics** criados manualmente
1. O que são **ferramentas** e como um agente decide quando usá-las
1. Como adicionar a ação do conector **SharePoint - Get items** como ferramenta
1. Como renomear a ferramenta para tornar sua finalidade clara para o modelo
1. Como configurar os parâmetros de entrada da ferramenta para o site e a lista do SharePoint

## ✋🏻 Espere — para onde foram os Topics? {#where-did-topics-go}

Se você já usou o Copilot Studio, lembrará dos **Topics** (tópicos): fluxos de conversa criados manualmente com frases de gatilho e **nós** conectados (enviar uma mensagem, fazer uma pergunta, adicionar uma condição, chamar uma ferramenta e assim por diante). Você roteava as conversas manualmente e conectava a lógica nó por nó.

O Microsoft Copilot harness não usa a guia **Topics**. Em vez de você conectar conversas manualmente, o **modelo de linguagem grande do agente orquestra** a conversa. Você fornece ao agente:

- **Instruções** - orientações em linguagem simples sobre como se comportar, e
- **Ferramentas, conhecimento e habilidades** - os recursos que ele pode usar.

O modelo lê suas instruções, entende a intenção do usuário e decide qual ferramenta chamar e quando. Sem frases de gatilho, sem grafos de nós. Isso é mais simples, mais rápido de criar e muito mais flexível — exatamente por isso estamos focando em **ferramentas** nesta missão.

## 🔧 O que são ferramentas {#what-are-tools}

Ferramentas dão ao agente a capacidade de fazer algo além de conversar, como chamar uma API ou um servidor MCP, executar um processo ou ler e gravar dados de negócios. Pense nelas como "blocos de ação" que dão superpoderes ao agente.

Ferramentas podem vir de vários lugares:

- **Conectores** para serviços como SharePoint, Outlook, Dataverse e outros sistemas de negócios
- **Servidores MCP** que expõem dados e recursos externos pelo Model Context Protocol
- **Fluxos de trabalho** que executam processos de negócios repetíveis e determinísticos
- **Outros agentes** que fornecem recursos especializados

Quando um usuário faz uma solicitação, o modelo a associa à descrição de uma ferramenta, preenche suas entradas, executa-a e usa o resultado na resposta. Como a descrição ajuda o modelo a escolher a ferramenta certa, neste laboratório você revisará a descrição existente e decidirá se deve mantê-la ou atualizá-la para o cenário.

Neste laboratório, usaremos a ação do conector **SharePoint - Get items** para que o agente possa ler uma lista de dispositivos.

> [!TIP] Escolha entre Work IQ, SharePoint MCP e um conector
> O **Work IQ MCP** pode oferecer ao agente contexto amplo do Microsoft 365, limitado pelas permissões, incluindo arquivos, e-mails, reuniões, chats e sistemas de negócios. O **SharePoint MCP** é outra opção quando o agente precisa de operações mais amplas do SharePoint. Para o `Contoso IT Concierge`, queremos um recurso mais restrito: recuperar itens de um único site e lista aprovados do SharePoint. O conector **SharePoint - Get items** permite fixar esse escopo explicitamente. Use o [Work IQ MCP](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/mcp/overview) quando o cenário se beneficiar de contexto mais amplo dos dados de trabalho permitidos ao usuário; use uma ação específica de conector quando o agente só deva acessar um recurso e uma operação definidos.

## 🧪 Laboratório 05 - Adicione a ferramenta SharePoint Get items {#lab-05-add-the-sharepoint-get-items-tool}

### ✨ Caso de uso {#use-case}

**Como** funcionário

**Quero** saber quais dispositivos estão disponíveis

**Para que eu** tenha uma lista de dispositivos disponíveis

### Pré-requisitos {#prerequisites}

1. **Lista do SharePoint** - a lista **EmployeeAssets** da [Missão 00 - Configuração do curso](/pt-br/recruit-nextgen/00-course-setup/#step-5-create-new-sharepoint-site).
1. **Contoso IT Concierge** - o agente criado na [Missão 04 - Crie um agente com o Microsoft Copilot harness](/pt-br/recruit-nextgen/04-build-a-custom-agent/#lab-04-create-an-agent-with-the-github-copilot-harness).

Vamos começar!

### 5.1 Adicione uma ferramenta usando um conector {#_5-1-add-a-tool-using-a-connector}

1. Na exibição **Build** (criar), na seção **Tools** (ferramentas), selecione o ícone **+** para adicionar uma ferramenta.

   ![Seleção do ícone de adição de ferramenta](/recruit-nextgen/05-add-tools/assets/05-select-plus-icon-to-add-tool.png)

1. A caixa de diálogo **Add a tool** (adicionar uma ferramenta) é aberta com os seletores **Featured** (destaques), **MCP**, **Connectors** (conectores) e **Workflows** (fluxos de trabalho).

    ![Tipos de ferramentas disponíveis no Copilot Studio](/recruit-nextgen/05-add-tools/assets/05-available-tool-types-in-copilot-studio.png)

1. Reserve um momento para revisar o que está disponível nos diferentes tipos de ferramentas. Selecione a guia **MCP** (Model Context Protocol). Aqui, você verá uma lista de ferramentas MCP próprias e de terceiros certificadas pela Microsoft para escolher.

    ![Ferramentas MCP disponíveis no Copilot Studio](/recruit-nextgen/05-add-tools/assets/05-available-mcp-tools-in-copilot-studio.png)

1. Em seguida, selecione **Connectors**. Você verá uma lista maior de ferramentas de conectores próprios e de terceiros certificados pela Microsoft.

    ![Ferramentas de conectores disponíveis no Copilot Studio](/recruit-nextgen/05-add-tools/assets/05-available-connector-tools-in-copilot-studio.png)

1. Copie e cole o texto a seguir na barra de pesquisa.

   ```text
   Get items
   ```

   Selecione a ferramenta **Get items** (obter itens).

    ![Seleção da ferramenta SharePoint Get items](/recruit-nextgen/05-add-tools/assets/05-select-the-sharepoint-get-items-tool.png)

1. Selecione o botão **+ Add** (adicionar) para adicionar a ferramenta ao agente.

   ![Seleção do botão de adição da ferramenta](/recruit-nextgen/05-add-tools/assets/05-select-add-button-to-add-the-tool.png)

### 5.2 Configure a ferramenta {#_5-2-configure-the-tool}

1. A ferramenta agora aparece na lista **Tools**. Selecione **Get items** para abrir **Tool details** (detalhes da ferramenta).

   ![Seleção de Get items para configurar a ferramenta](/recruit-nextgen/05-add-tools/assets/05-select-get-items-to-configure-the-tool.png)

1. No cabeçalho **Tool details**, selecione o lápis ao lado do nome da ferramenta para dar a ela um nome baseado em sua finalidade. Substitua o nome pelo texto a seguir:

   ```text
   Get Employee Assets
   ```

   Normalmente fornecemos uma descrição clara da ferramenta para que o modelo saiba quando usá-la.

   Neste cenário, a descrição existente já é adequada, pois o modelo recuperará itens da lista configurada do SharePoint; podemos mantê-la como está.

    ![Renomeação da ferramenta SharePoint Get items](/recruit-nextgen/05-add-tools/assets/05-rename-the-sharepoint-get-items-tool.png)

1. Selecione a guia **Inputs** (entradas). Cada parâmetro de entrada (**Site Address**, **List Name**, **Filter Query** e assim por diante) pode ser definido como **Fill with AI** (preencher com IA) ou fixado em um valor com **Custom** (personalizado). Manter **Fill with AI** selecionado permite que o agente preencha a entrada a partir da conversa e das suas instruções.

   Para este caso de uso, em que o agente recupera informações de dispositivos e as retorna ao usuário, defina **Site Address** (endereço do site) e **List Name** (nome da lista) para o site e a lista do SharePoint criados na missão de configuração do curso.

   No parâmetro **Site Address**, altere **How is this filled?** (como isso é preenchido?) de **Fill with AI** para **Custom**.

   Depois, selecione o campo suspenso **Value** (valor) e o botão **New** (novo).

    ![Atualização do parâmetro de entrada Site Address](/recruit-nextgen/05-add-tools/assets/05-update-the-site-address-input-parameter.png)

1. No campo suspenso **Site Address**, selecione o site do SharePoint criado na missão de configuração do curso e **Save** (salvar).

   ![Seleção do site do SharePoint para a configuração da variável](/recruit-nextgen/05-add-tools/assets/05-select-sharepoint-site-for-the-variable-configuration.png)

1. Role até o parâmetro **List Name** e repita as mesmas etapas:

   - Em **How is this filled?**, selecione **Custom**.
   - No campo suspenso **Value**, selecione **New**.

   ![Configuração do parâmetro de entrada List Name](/recruit-nextgen/05-add-tools/assets/05-configure-list-name-input-parameter.png)

1. Selecione a lista do SharePoint criada na missão de configuração do curso, **EmployeeAssets**, e **Save**.

   ![Seleção da lista para a configuração da variável](/recruit-nextgen/05-add-tools/assets/05-select-list-for-the-variable-configuration.png)

1. Com as alterações de entrada ainda pendentes, selecione **Done** (concluído) para salvá-las e fechar o painel de configuração.

    ![Conclusão da configuração das entradas da ferramenta SharePoint](/recruit-nextgen/05-add-tools/assets/05-finish-configuring-the-sharepoint-tool-inputs.png)

Os parâmetros de entrada da ferramenta **Get items** foram configurados com sucesso. 👍🏻

## ✅ Missão concluída {#mission-complete}

Missão cumprida, Recruit! Você adicionou uma ferramenta **SharePoint - Get items** e configurou suas entradas para o agente `Contoso IT Concierge`.

Agora você pode:

✅ **Explicar a orquestração baseada em recursos**: descrever como o Microsoft Copilot harness usa instruções e recursos em vez de tópicos criados manualmente.

✅ **Adicionar uma ferramenta de conector**: ampliar um agente com a ação **Get items** do SharePoint.

✅ **Configurar entradas de ferramentas**: mapear os valores de site, lista e consulta exigidos pelo conector do SharePoint.

⏭️ [Avance para **Adicione habilidades**](/pt-br/recruit-nextgen/06-add-skills/)

## 📚 Recursos táticos {#tactical-resources}

🔗 [Adicionar ferramentas a agentes](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/tools-overview)

🔗 [Referência do conector do SharePoint](https://learn.microsoft.com/connectors/sharepointonline/#get-items)

🔗 [Configurar detalhes e instruções do agente](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-instructions)

<analytics-tag section="recruit-nextgen" mission="05-add-tools" />
