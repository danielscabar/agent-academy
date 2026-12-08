---
prev:
  text: Geração de documentos
  link: /pt-br/operative/09-document-generation
next:
  text: Coleta de feedback dos usuários
  link: /pt-br/operative/11-obtain-user-feedback
short-description: Integre com servidores MCP prontos para uso
difficulty: 2
codename: OPERATION MCP RENDEZVOUS
time: 45
tags:
  - mcp
products: [copilot-studio, outlook]
industries:
  - hr
created-date: 2026-01-14
last-edited-date: 2026-03-11
---
# 🚨 Missão 10: integre com servidores MCP {#mission-10-integrate-with-mcp-servers}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos da interface permanecem em inglês e são explicados em português.

<mission-meta />

[![MCP](/operative/10-mcp/assets/10-mcp-thumbnail_PlayButton.png)](https://youtu.be/kW2f8Z8fzBw?si=rDg7uFQCIDUe_Q_H "Assista ao passo a passo no YouTube (em inglês)")

## 🎯 Resumo da missão {#mission-brief}

Boas-vindas, Operative. Suas missões anteriores mostraram o poder dos prompts. Você aprendeu sobre análise multimodal de documentos, fundamentação de prompts com dados do Dataverse e geração de documentos. Agora desbloqueará outro recurso avançado: a **integração com servidores Model Context Protocol (MCP)**.

Sua tarefa, se decidir aceitá-la, é a **Operation MCP Rendezvous**. Nesta operação, você conectará seu agente a servidores MCP externos para ampliar seus recursos, permitindo que ele organize reuniões de preparação para entrevistas.

> [!NOTE]
> As capturas de tela desta missão mostram o **harness padrão** do Copilot Studio. Se a interface estiver diferente, confira qual harness o agente usa e consulte o [guia para acessar agentes no harness padrão](https://learn.microsoft.com/pt-br/microsoft-copilot-studio/agents-experience/switch-experiences).

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. Como entender e trabalhar com o padrão Model Context Protocol (MCP)
1. Como usar o Agent 365 para integrar servidores MCP aos agentes do Copilot Studio
1. Como conectar seu agente do Copilot Studio a servidores MCP
1. Como aproveitar os recursos dos servidores MCP nos seus agentes

## 🔌 O que é MCP? {#what-is-mcp}

O **Model Context Protocol (MCP)** é um padrão aberto que permite aos assistentes de IA se conectarem com segurança a fontes de dados e ferramentas externas. Pense no MCP como o **USB-C da integração de IA** — assim como o USB-C fornece um conector universal para diversos dispositivos e periféricos, o MCP fornece uma maneira padronizada de os sistemas de IA se conectarem a diferentes serviços, bancos de dados e aplicativos.

Antes do USB-C, cada dispositivo tinha seu próprio conector proprietário (lembra de todos aqueles cabos de carregador diferentes?). Da mesma forma, antes do MCP, conectar agentes de IA a sistemas externos exigia integrações personalizadas para cada serviço. O MCP resolve isso fornecendo um protocolo universal do tipo "conectar e usar".

### ✨ Principais benefícios do MCP {#key-benefits-of-mcp}

- **Conectividade universal**: um protocolo padrão funciona em diferentes plataformas de IA e fontes de dados
- **Acesso seguro**: controles integrados de autenticação e permissão protegem seus dados
- **Extensibilidade**: adicione facilmente novos recursos aos agentes sem reescrever a lógica central
- **Interoperabilidade**: servidores MCP podem funcionar com vários assistentes e aplicativos de IA

Nesta missão, você usará o MCP para conectar seu agente do Copilot Studio a serviços externos, ampliando drasticamente o que ele pode fazer além dos recursos integrados.

## 🛠️ Onde entra o Agent 365? {#where-does-agent-365-come-in}

O **Agent 365** é a plataforma abrangente da Microsoft para gerenciar e estender agentes de IA em escala empresarial. Ele fornece a cada agente de IA seu próprio **Microsoft Entra Agent ID** para gerenciamento de identidade, ciclo de vida e acesso, além de fornecer a infraestrutura para conectar agentes com segurança a sistemas de negócios por meio de servidores MCP.

Pense no Agent 365 como o **plano de controle empresarial** dos agentes de IA — ele cuida da segurança, governança e observabilidade, permitindo que os agentes interajam com o Microsoft 365 e aplicativos de negócios por meio de servidores padronizados de ferramentas MCP.

### 👥 Como o Agent 365 atende a diferentes funções {#how-agent-365-serves-different-roles}

O Agent 365 atende às necessidades de todos os envolvidos no ecossistema de agentes:

- **Administradores de TI**: monitoram a atividade dos agentes, aplicam políticas e gerenciam ameaças pelo centro de administração do Microsoft 365
- **Equipes de segurança**: aplicam controles empresariais de identidade, autenticação e conformidade com integração ao Microsoft Purview e ao Defender
- **Desenvolvedores**: criam e estendem agentes usando SDKs unificados, servidores MCP prontos e estruturas no Copilot Studio ou no Azure AI Foundry
- **Tomadores de decisão de negócios**: implantam agentes com segurança e medem seu impacto na produtividade e nos resultados de negócios
- **Profissionais da informação**: colaboram com agentes de forma integrada para ampliar a produtividade

### 🔧 Servidores de ferramentas do Agent 365 para integração MCP {#agent-365-tooling-servers-for-mcp-integration}

O Agent 365 fornece **servidores MCP de nível empresarial** que dão aos agentes acesso seguro e governado a sistemas de negócios, incluindo:

**Servidores MCP prontos** para Microsoft 365 e aplicativos de negócios:

- **Outlook Calendar**: criar, atualizar e gerenciar eventos de calendário
- **Outlook Mail**: enviar, ler e pesquisar emails  
- **Teams**: criar chats, publicar mensagens e gerenciar canais
- **SharePoint & OneDrive**: carregar arquivos, gerenciar listas e pesquisar documentos
- **Word**: criar e editar documentos, adicionar comentários
- **Dataverse & Dynamics 365**: executar operações CRUD em dados de negócios
- **User Profile**: acessar informações de usuários, gerentes e subordinados diretos
- **Copilot Search**: conversar com o Microsoft 365 Copilot e fundamentar respostas com arquivos

**Segurança e governança empresariais**:

- **Controle centralizado**: gerencie todos os servidores MCP pelo centro de administração do Microsoft 365 — permita ou bloqueie servidores em toda a organização
- **Permissões com escopo**: os agentes acessam somente os recursos de que precisam, com base nos escopos do Microsoft Entra
- **Observabilidade completa**: monitore e audite todas as chamadas de ferramentas usando o Microsoft Defender Advanced Hunting
- **Aplicação de políticas**: aplique DLP, MIP, limites de taxa e verificações de segurança em tempo de execução
- **Proteção contra ameaças**: detecte e corrija ataques direcionados a agentes com a integração ao Microsoft Defender

**Criação de servidores MCP personalizados**:

- Crie servidores específicos para cenários usando o **MCP Management Server** — uma ferramenta com abordagem centrada em API para criar servidores MCP personalizados
- Conecte-se a **mais de 1.500 conectores do Power Platform** (ServiceNow, JIRA etc.)
- Integre **APIs do Microsoft Graph**, **APIs REST** e **APIs personalizadas do Dataverse**
- Publique e certifique servidores personalizados para sua organização
- Permita que ISVs criem e publiquem servidores certificados

**Experiência do desenvolvedor**:

- Disponível no **Copilot Studio** (low-code) e no **Azure AI Foundry** (pro-code)
- Integrado ao **Agent 365 SDK** para integração fluida
- Integração ao **Visual Studio Code** para criar e testar servidores MCP personalizados
- Interfaces consistentes e padronizadas em todos os servidores de ferramentas

### 💡 Por que isso importa para seus agentes {#why-this-matters-for-your-agents}

O Agent 365 transforma o MCP de um padrão aberto em uma plataforma pronta para empresas. Seus agentes obtêm:

- **Ações determinísticas e auditáveis** — cada chamada de ferramenta é rastreada e governada
- **Confiabilidade de produção** — todos os servidores MCP passam por testes rigorosos de precisão, latência e confiabilidade  
- **Segurança por padrão** — os controles empresariais são integrados, não adicionados posteriormente
- **Desenvolvimento rápido** — servidores prontos para cenários comuns, com personalização fácil para necessidades especializadas
- **Gerenciamento unificado** — um plano de controle para todos os agentes, independentemente de onde forem criados

### 🎯 Seu foco nesta missão {#what-youll-focus-on-in-this-mission}

Embora o Agent 365 ofereça uma plataforma abrangente para gerenciamento de agentes, governança e desenvolvimento de servidores MCP personalizados, **esta missão se concentra especificamente no uso de servidores MCP prontos** no Copilot Studio.

Você aprenderá a conectar seu agente a servidores de ferramentas prontos (como Outlook Calendar e Teams) e habilitar ações reais nos aplicativos do Microsoft 365 — sem criar integrações personalizadas. Pense nisso como aprender a usar as ferramentas que já estão na caixa antes de construir as suas.

## 🧪 Laboratório 10 — Adicione servidores MCP para organizar uma reunião de preparação para entrevistas {#lab-10-add-mcp-servers-to-arrange-an-interview-prep-meeting}

> [!IMPORTANT]
> Para este laboratório, certifique-se de participar do [programa de versão prévia Frontier (em inglês)](https://adoption.microsoft.com/copilot/frontier-program/) para obter acesso antecipado ao Microsoft Agent 365. O Frontier conecta você diretamente às inovações de IA mais recentes da Microsoft. As versões prévias do Frontier estão sujeitas aos termos de versão prévia existentes dos seus contratos de cliente. Como esses recursos ainda estão em desenvolvimento, sua disponibilidade e seus recursos podem mudar ao longo do tempo.
>
> Se não conseguir acesso ao programa Frontier, fique à vontade para pular este laboratório — você ainda poderá conquistar o selo Operative.

### Laboratório 10.1: adicione servidores MCP ao Interview Agent {#lab-10-1-add-mcp-servers-to-the-interview-agent}

> [!WARNING]
> Neste laboratório, você aprenderá a adicionar dois servidores MCP: o *Work IQ User (Preview)* e o *Work IQ Calendar (Preview) MCP*. Para o laboratório funcionar, você precisará configurar antecipadamente o seguinte no locatário:
>
> - Ter um gerente configurado para seu usuário, o que pode ser feito no centro de administração do M365
> - Ter um compromisso no calendário nas próximas 24 horas — isso é necessário porque você testará o servidor MCP perguntando "Obtenha minhas reuniões de hoje"
> - Ter um usuário adicional criado no locatário para poder convidá-lo para a reunião de preparação para entrevistas ([Como criar um usuário no M365](#tactical-resources))
> - Para esse usuário adicional, a caixa de correio precisa estar provisionada; também seria bom definir os dias e horários de trabalho

Para adicionar servidores MCP ao agente, basta adicionar uma ferramenta por servidor MCP. Isso é diferente das ferramentas de conectores, que exigem uma ferramenta para cada ação do conector. A capacidade de adicionar uma única ferramenta que lida com várias ações é um dos fatores que tornam os servidores MCP muito mais fáceis de usar.

#### Adicione o servidor MCP Work IQ User (Preview) {#add-the-work-iq-user-preview-mcp-server}

1. Abra o [Copilot Studio](https://copilotstudio.microsoft.com) e **abra** o Interview Agent criado anteriormente
1. Selecione **Tools** (ferramentas) na navegação superior

    ![Navegação Tools](/operative/10-mcp/assets/tools.png)

1. Selecione **Add a tool** (adicionar uma ferramenta) para começar a adicionar o servidor MCP

    ![Adicionar uma ferramenta](/operative/10-mcp/assets/add-a-tool.png)

1. Selecione **Model Context Protocol** nos filtros para limitar as ferramentas apenas aos servidores MCP

    ![Filtrar ferramentas para exibir somente servidores MCP](/operative/10-mcp/assets/filter-mcp.png)

1. Selecione **Work IQ User (Preview)** na lista de ferramentas

    ![Selecionar Work IQ User (Preview) na lista de ferramentas](/operative/10-mcp/assets/select-user-profile-mcp.png)

1. Selecione **Create new connection** (criar conexão) na lista suspensa de conexões

    ![Lista suspensa de criação — criar uma conexão](/operative/10-mcp/assets/create-new-connection.png)

1. Selecione **Create** (criar) para iniciar o processo de criação da conexão

    ![Início do processo de criação da conexão](/operative/10-mcp/assets/create-connection-create.png)

1. Selecione **sua conta** na janela de seleção de conta para criar a conexão

1. Após escolher a conta, você verá a tela a seguir. Selecione **Add and configure** (adicionar e configurar) para adicionar Work IQ User (Preview) ao Interview Agent

    ![Adicionar e configurar Work IQ User (Preview)](/operative/10-mcp/assets/add-and-configure.png)

1. Se rolar para baixo na página de visão geral da ferramenta, encontrará as ferramentas MCP que fazem parte do servidor MCP:

    ![Visão geral das ferramentas](/operative/10-mcp/assets/user-profile-mcp-tools.png)

1. Em seguida, selecione **Test** (testar) para experimentar a ferramenta recém-adicionada
1. Envie o seguinte prompt ao agente no painel de teste:

    ```text
    Quem é meu gerente?
    ```

1. O agente solicitará que você se conecte primeiro. Selecione **Open connection manager** (abrir gerenciador de conexões) para verificar suas credenciais

    ![Selecionar Open connection manager para verificar as credenciais](/operative/10-mcp/assets/connection-manager.png)

1. Na página **Manage your connections** (gerenciar suas conexões), selecione **Connect** (conectar) ao lado da conexão **Work IQ User MCP** para estabelecê-la

    ![Selecionar Connect ao lado da conexão Work IQ User MCP](/operative/10-mcp/assets/connect-workiq-user-mcp.png)

1. Na caixa de diálogo **Create or pick a connection** (criar ou escolher uma conexão), verifique se a conexão Work IQ User MCP mostra uma marca de seleção verde e selecione **Submit** (enviar). Após enviar, volte ao painel de teste e selecione **Retry** (tentar novamente) para continuar

    ![Selecionar Submit para confirmar a conexão](/operative/10-mcp/assets/workiq-user-mcp-connection.png)

    Em seguida, você verá a resposta do agente. Se tudo der certo, verá algo parecido com isto:

    ![Teste de quem é meu gerente](/operative/10-mcp/assets/user-profile-manager-test.png)

    Se olhar à esquerda do painel *Test your agent* (testar seu agente), verá que o agente inicializou o servidor MCP e acionou a ferramenta MCP *getMyManager*. Você também poderá ver os detalhes do que o agente enviou e recebeu da ferramenta MCP.

    ![Depurar ferramenta MCP](/operative/10-mcp/assets/user-profile-manager-test-debug.png)

A primeira parte do laboratório está concluída; agora você pode fazer perguntas sobre os usuários do locatário. Isso permite fazer perguntas como:

    - Quem é meu gerente?
    - Quem são meus subordinados diretos?
    - Qual é o cargo de Daniel Laskewitz?
    - E muito, muito mais...

Agora você também pode experimentar outras ferramentas, se quiser. Quando estiver pronto, vamos adicionar o outro servidor MCP.

#### Adicione o servidor MCP Work IQ Calendar (Preview) {#add-the-work-iq-calendar-preview-mcp-server}

Na última seção, você adicionou o Work IQ User (Preview), que permite trabalhar com os detalhes dos usuários do locatário. Isso é muito útil quando você quer, por exemplo, planejar reuniões, porque os usuários do agente normalmente não enviam um prompt com email ou nome principal do usuário quando querem planejar uma reunião. Em vez disso, enviam um prompt como este:

```text
reunião com Daniel Laskewitz amanhã
```

Para adicionar recursos como esse, precisamos adicionar outro servidor MCP: o Work IQ Calendar (Preview) MCP. Tenha paciência: as etapas a seguir são muito parecidas com as da seção anterior.

1. Selecione **Tools** (ferramentas) na navegação superior
1. Selecione **Add a tool** (adicionar uma ferramenta)
1. Filtre as ferramentas selecionando **Model Context Protocol**
1. Role para baixo e selecione **Work IQ Calendar (Preview) MCP Server**

    ![Adicionar Work IQ Calendar (Preview) MCP Server](/operative/10-mcp/assets/select-outlook-calendar-mcp.png)

1. Selecione **Create new connection** (criar conexão) na lista suspensa de conexões

    ![Selecionar Create new connection](/operative/10-mcp/assets/create-new-connection-calendar.png)

1. Selecione **Create** (criar) para iniciar o processo de conexão

    ![Selecionar Create para iniciar o processo de conexão](/operative/10-mcp/assets/create-new-connection-calendar-create.png)

1. Selecione **sua conta** na janela de seleção de conta para criar a conexão

1. Selecione **Add and configure** (adicionar e configurar) para adicionar o servidor MCP Work IQ Calendar (Preview) ao Interview Agent

    ![Selecionar Add and configure](/operative/10-mcp/assets/add-and-configure-calendar.png)

    Agora você pode rolar novamente até o final para ver as ferramentas do servidor MCP Work IQ Calendar (Preview):

    ![Ferramentas do Work IQ Calendar (Preview) MCP Server](/operative/10-mcp/assets/outlook-calendar-mcp-tools.png)

    Vamos testar este servidor MCP.

1. Insira o seguinte prompt:

    ```text
    Obtenha minhas reuniões de hoje
    ```

1. O agente responderá com um cartão de consentimento. Selecione **Allow** (permitir) para autorizar o uso dos seus dados pelo servidor MCP

    ![Cartão de consentimento](/operative/10-mcp/assets/outlook-calendar-test-allow.png)

1. Agora você receberá uma resposta com as reuniões que estão no seu calendário para hoje:

    ![Resposta à solicitação de reuniões de hoje](/operative/10-mcp/assets/outlook-calendar-test-output.png)

### Laboratório 10.2: planeje uma reunião de preparação para entrevistas {#lab-10-2-plan-an-interview-prep-meeting}

Agora sabemos que os dois servidores MCP funcionam. Mas queremos planejar uma reunião de preparação para entrevistas. Então, vamos ver se isso também funciona!

1. Selecione **New test session** (nova sessão de teste) para iniciar uma nova sessão de teste

    ![Nova sessão de teste](/operative/10-mcp/assets/new-test-session.png)

1. Insira o seguinte prompt:

    ```text
    Você pode encontrar 3 horários para uma reunião de 30 minutos com Jane Doe para preparação de entrevista?
    ```

    Isso acionará a ferramenta MCP *findMeetingTimes*, que consultará os calendários do usuário do agente e de Jane Doe e descobrirá quais horários funcionam com base na disponibilidade de ambos. Em seguida, responderá com três opções de reunião:

    ![Saída de busca de horários de reunião](/operative/10-mcp/assets/outlook-calendar-meeting-test-output.png)

    E você poderá descobrir quais ferramentas foram chamadas no painel de teste:

    ![Depuração](/operative/10-mcp/assets/outlook-calendar-test-debug.png)

    Para agendar a reunião de fato, você ainda precisará responder ao agente.

1. Insira o seguinte prompt (substitua o horário por um dos intervalos de reunião sugeridos pelo agente):

    ```text
    Por favor, agende a opção das 10:30 AM UTC
    ```

    Isso acionará a ferramenta MCP *createEvent* e agendará a reunião.

    ![Agendar reunião](/operative/10-mcp/assets/outlook-calendar-meeting-create-event.png)

    A seguinte solicitação de reunião aparecerá na caixa de correio de Jane Doe:

    ![Solicitação de reunião](/operative/10-mcp/assets/outlook-calendar-meeting-schedule-meeting-request.png)

Concluímos este laboratório. Esperamos que ele tenha dado uma boa visão geral de como os servidores MCP podem ajudar nos seus agentes!

## 🎉 Missão concluída {#mission-complete}

Ótimo trabalho, Operative! A **Operation MCP Rendezvous** está concluída. Você integrou com êxito servidores MCP externos ao seu agente do Copilot Studio, desbloqueando novos recursos poderosos para estender a funcionalidade do agente!

🚀 **A seguir:** na próxima missão, você aprenderá a coletar e analisar o feedback dos usuários para melhorar continuamente o desempenho do agente.

⏩ Avance para a [missão 11](/pt-br/operative/11-obtain-user-feedback/): coleta de feedback dos usuários

## 📚 Recursos táticos {#tactical-resources}

📖 [Laboratório Microsoft Copilot Studio ❤️ MCP (em inglês)](https://aka.ms/mcsmcp/lab)

📖 [Model Context Protocol — Introdução (em inglês)](https://modelcontextprotocol.io/docs/getting-started/intro)

📖 [Estenda agentes com MCP no Copilot Studio (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/agent-extend-action-mcp?WT.mc_id=power-215684-dlaskewitz)

📖 [Visão geral do Microsoft Agent 365 (em inglês)](https://learn.microsoft.com/microsoft-agent-365/overview?WT.mc_id=power-215684-dlaskewitz)

📖 [Visão geral dos servidores de ferramentas do Microsoft Agent 365 (em inglês)](https://learn.microsoft.com/microsoft-agent-365/tooling-servers-overview?WT.mc_id=power-215684-dlaskewitz)

📖 [Work IQ User (Preview) (em inglês)](https://learn.microsoft.com/microsoft-agent-365/mcp-server-reference/me?WT.mc_id=power-215684-dlaskewitz)

📖 [Work IQ Calendar (Preview) MCP Server (em inglês)](https://learn.microsoft.com/microsoft-agent-365/mcp-server-reference/calendar?WT.mc_id=power-215684-dlaskewitz)

📖 [Adicione usuários e atribua licenças (em inglês)](https://learn.microsoft.com/microsoft-365/admin/add-users/add-users?view=o365-worldwide&WT.mc_id=power-215684-dlaskewitz)

<analytics-tag section="operative" mission="10-mcp" />
