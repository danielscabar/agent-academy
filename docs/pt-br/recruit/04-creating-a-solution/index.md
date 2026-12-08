---
prev:
  text: Implante um agente declarativo para o Microsoft 365 Copilot
  link: /pt-br/recruit/03-create-a-declarative-agent-for-M365Copilot
next:
  text: Uso de um agente pré-criado
  link: /pt-br/recruit/05-using-prebuilt-agents
short-description: Empacote seu agente em uma solução reutilizável para gerenciar ambientes
difficulty: 1
codename: OPERAÇÃO CTRL-ALT-EMPACOTAR
time: 45
harness: standard
tags:
  - solutions
products:
  - copilot-studio
  - power-platform
industries:
  - it
created-date: 2025-08-20
last-edited-date: 2026-08-06
---
# 🚨 Missão 04: criação de uma solução para seu agente {#mission-04-creating-a-solution-for-your-agent}

<mission-meta />

> [!NOTE]
> As capturas de tela e os arquivos de apoio permanecem em inglês. Use os controles conforme os rótulos fornecidos nas instruções.

🎥 **Assista ao passo a passo**

[![Vídeo de passo a passo: criação de uma solução](/recruit/04-creating-a-solution/assets/video-thumbnail.jpg)](https://www.youtube.com/watch?v=1iATbkgfcpU "Assista ao passo a passo no YouTube")

## 🎯 Resumo da missão {#mission-brief}

Boas-vindas de volta, Recruit. Nesta missão, você montará uma solução — o veículo de implantação do seu agente de suporte de TI criado com o Microsoft Copilot Studio. Pense nela como uma maleta digital que guarda seu agente e seus componentes relacionados.

Todo agente precisa de um lugar bem estruturado. É isso que uma solução da Power Platform oferece: organização, portabilidade e prontidão para produção.

Vamos empacotar.

> [!IMPORTANT] Esta missão usa a experiência clássica do Copilot Studio
> As capturas de tela desta missão mostram o **harness padrão** do Copilot Studio. Se a interface estiver diferente, confira qual harness o agente usa e consulte o [guia para acessar agentes no harness padrão](https://learn.microsoft.com/pt-br/microsoft-copilot-studio/agents-experience/switch-experiences).

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. O que são soluções da Power Platform e como apoiam o desenvolvimento de agentes
1. Por que as soluções ajudam a organizar e implantar agentes
1. Como os fornecedores de soluções identificam e gerenciam componentes
1. Como as soluções passam do desenvolvimento à produção
1. Como criar um fornecedor e uma solução personalizada para seu agente de suporte de TI

## 🕵🏻‍♀️ Solução? O que é isso? {#solution-whats-that}

Na Microsoft Power Platform, as soluções são como contêineres ou pacotes que guardam todas as partes dos seus aplicativos ou agentes — podem ser tabelas, formulários, fluxos e lógica personalizada. As soluções são essenciais para o gerenciamento do ciclo de vida de aplicativos (ALM): permitem gerenciar seus aplicativos e agentes desde a ideia até desenvolvimento, testes, implantação e atualizações.

No Copilot Studio, todo agente criado é armazenado em uma solução da Power Platform. Por padrão, os agentes são criados na solução Default, a menos que você crie uma nova solução personalizada para abrigar seu agente. É isso que aprenderemos 🤓 nesta lição e no laboratório prático.

Tradicionalmente, as soluções eram criadas no **portal do criador do Power Apps** — uma interface web na qual você pode criar e personalizar aplicativos, Dataverse, fluxos, explorar componentes de IA e muito mais.

    ![Lista de soluções no portal do criador do Power Apps](/recruit/04-creating-a-solution/assets/4.0_01_Solutions.png)

O Copilot Studio agora tem o **Solution Explorer** (explorador de soluções), onde você pode gerenciar suas soluções diretamente. Não é mais necessário alternar para o portal do criador do Power Apps: você pode fazer isso dentro do próprio Copilot Studio 🪄

Isso significa que você pode executar as tarefas habituais relacionadas a soluções:

- **Criar uma solução** — soluções personalizadas permitem exportar e importar agentes entre ambientes.
- **Definir sua solução preferencial** — escolha a solução na qual agentes, aplicativos etc. serão criados por padrão.
- **Adicionar ou remover componentes** — seu agente pode referenciar outros componentes, como variáveis de ambiente ou fluxos da nuvem. Por isso, esses componentes precisam ser incluídos na solução.
- **Exportar soluções** — para movê-las para outro ambiente de destino.
- **Importar soluções** — importe soluções criadas em outros lugares, incluindo upgrades ou atualizações.
- **Criar e gerenciar pipelines de soluções** — automatize a implantação de soluções entre ambientes.
- **Integração com Git** — permite aos desenvolvedores conectar soluções a repositórios Git para controle de versão, colaboração e ALM. Destina-se apenas a ambientes de desenvolvedor.

    ![Solution Explorer incorporado ao Copilot Studio](/recruit/04-creating-a-solution/assets/4.0_02_CopilotStudioSolutionExplorer.png)

Existem dois tipos de soluções:

- **Soluções não gerenciadas** — usadas durante o desenvolvimento. Você pode editar e personalizar livremente conforme necessário.
- **Soluções gerenciadas** — usadas quando você está pronto para implantar seu aplicativo em testes ou produção. Elas são bloqueadas para evitar alterações acidentais.

## 🤔 Por que _devo_ usar uma solução para meu agente? {#why-should-i-use-a-solution-for-my-agent}

Pense nas soluções como uma _caixa de ferramentas_. Quando você precisa consertar ou construir algo (um agente) em outro local (ambiente), reúne todas as ferramentas necessárias (componentes) e as coloca na caixa de ferramentas (solução). Depois, pode levar essa caixa ao novo local e usar as ferramentas para concluir o trabalho ou adicionar novas ferramentas para personalizar o agente ou projeto que está criando.

> [!NOTE] Elaiza, sua simpática cloud advocate, passando aqui 🙋🏻‍♀️ para compartilhar algumas palavras:
> Temos um ditado na Nova Zelândia: “Be a tidy Kiwi!” (seja um neozelandês organizado!), um chamado para que os neozelandeses 🥝 cuidem do ambiente descartando o lixo corretamente e mantendo os espaços públicos limpos. Podemos aplicar a mesma ideia aos agentes: mantenha tudo relacionado ao seu agente organizado e portátil, e isso ajudará a manter seu ambiente arrumado.

É uma boa prática criar um agente em uma solução dedicada no ambiente de origem (desenvolvedor). Veja por que as soluções são valiosas:

🧩 **Desenvolvimento organizado**

- Você mantém seu agente separado da solução Default, que contém tudo no ambiente. Todos os componentes do agente ficam em um só lugar 🎯

- Tudo de que você precisa para o agente está em uma solução, facilitando a exportação e a importação para um ambiente de destino 👉🏻 isso é um hábito saudável de ALM.

🧩 **Implantação segura**

- Você pode exportar seu aplicativo ou agente como uma solução gerenciada e implantá-lo em outros ambientes de destino (como teste ou produção) sem arriscar edições acidentais.

🧩 **Controle de versão**

- Você pode criar patches (correções pontuais), atualizações (uma alteração mais abrangente) ou upgrades (substituição de uma solução — geralmente com grandes mudanças e novos recursos).

- Ajuda a distribuir alterações de maneira controlada.

🧩 **Gerenciamento de dependências**

- As soluções acompanham quais partes dependem de outras. Isso evita que você quebre algo ao fazer alterações.

🧩 **Colaboração em equipe**

- Desenvolvedores e criadores podem trabalhar juntos usando soluções não gerenciadas no desenvolvimento e, depois, entregar uma solução gerenciada para implantação.

## 🪪 Entenda os fornecedores de soluções {#understanding-solution-publishers}

Um fornecedor de soluções (Solution Publisher) na Power Platform é como um rótulo ou uma marca que identifica quem criou ou é proprietário de uma solução. É uma parte pequena, mas importante, do gerenciamento das personalizações de aplicativos, agentes e fluxos, especialmente ao trabalhar em equipe ou entre ambientes.

Ao criar uma solução, você deve escolher um fornecedor. Ele define:

- Um prefixo adicionado a todos os componentes personalizados (como tabelas, campos e fluxos).

- Um nome e informações de contato da organização ou pessoa proprietária da solução.

### 🤔 Por que isso é importante? {#why-is-it-important}

1. **Identificação fácil** — o prefixo (por exemplo, `new_` ou `abc_`) ajuda a identificar rapidamente quais componentes pertencem a qual solução ou equipe.

1. **Evita conflitos** — se duas equipes criarem uma coluna chamada status, seus prefixos (`teamA_status`, `teamB_status`) evitam colisões de nomes.

1. **Apoia o ALM** — ao mover soluções entre ambientes (Dev → Test → Prod), o fornecedor ajuda a rastrear a propriedade e manter a consistência.

> [!TIP] ✨ Exemplo
>
> Digamos que você crie um fornecedor chamado Contoso Solutions com o prefixo `cts_`.
>
> Se adicionar uma coluna personalizada chamada _Priority_, ela será armazenada como `cts_Priority` na solução.
>
> Qualquer pessoa que encontrar a coluna no nível da solução, independentemente do ambiente, poderá identificá-la facilmente como uma coluna associada a Contoso Solutions.

## 🧭 Ciclo de vida de uma solução da Power Platform {#power-platform-solution-lifecycle}

Agora que você entende o propósito de uma solução, vamos conhecer seu ciclo de vida.

**1. Criar uma solução no ambiente de desenvolvimento** — comece criando uma nova solução no ambiente de desenvolvimento.

**2. Adicionar componentes** — adicione aplicativos, fluxos, tabelas e outros elementos à solução.

**3. Exportar como solução gerenciada** — empacote a solução para implantação exportando-a como solução gerenciada.

**4. Importar para o ambiente de teste** — teste a solução em um ambiente de teste separado para garantir que tudo funcione como esperado.

**5. Importar para o ambiente de produção** — implante a solução testada no ambiente de produção em uso.

**6. Aplicar patches, atualizações ou upgrades** — faça melhorias ou correções usando patches, atualizações ou upgrades. 🔁 Repita o ciclo!

> [!TIP] ✨ Exemplo
>
> Imagine que você está criando um agente de suporte de TI para ajudar funcionários com problemas em dispositivos, solução de problemas de rede, configuração de impressoras e muito mais.
>
> - Você começa em um ambiente de desenvolvimento usando uma solução não gerenciada.
>
> - Quando estiver pronta, exporta-a como solução gerenciada e a importa para um ambiente de destino, como teste de sistema ou teste de aceitação do usuário (UAT).
>
> - Após os testes, move-a para o ambiente de produção — tudo isso sem mexer na versão original de desenvolvimento.

## 🧪 Laboratório 04: criar uma nova solução {#lab-04-create-a-new-solution}

Agora vamos aprender:

- Como criar um fornecedor de soluções
- Como criar uma solução

Manteremos o exemplo anterior: criaremos uma solução no ambiente dedicado do Copilot Studio para desenvolver nosso agente de suporte de TI.

Vamos começar!

### Pré-requisitos {#prerequisites}

#### Função de segurança {#security-role}

No Copilot Studio, o que você _pode fazer_ no explorador de soluções depende da sua função de segurança de usuário.
Se você não tiver permissão para gerenciar soluções no centro de administração do Power Apps, também não poderá executar essas tarefas no Copilot Studio.

Para que tudo funcione bem, verifique se você tem as funções e permissões de segurança corretas. Se não gerencia os ambientes da sua organização, consulte o administrador de TI (ou equipe equivalente) que gerencia seu tenant/ambientes.

As funções de segurança a seguir permitem aos usuários criar uma solução no ambiente.

| Função de segurança | Descrição |
| ---------- | ---------- |
| Environment Maker | Fornece as permissões necessárias para criar, personalizar e gerenciar recursos em um ambiente específico, incluindo soluções |
| System Customizer | Permissões mais amplas que Environment Maker, incluindo personalizar o ambiente e gerenciar funções de segurança |
| System Administrator | Nível mais alto de permissões; pode gerenciar todos os aspectos do ambiente, incluindo criar e atribuir funções de segurança |

#### Ambiente de desenvolvedor {#developer-environment}

::: warning Alterne para seu ambiente
Confira se você está no seu ambiente de desenvolvedor dedicado. Para detalhes, veja [Lição 00 — configuração do curso — Etapa 3: criar um novo ambiente de desenvolvedor](/pt-br/recruit/00-course-setup/#step-3-create-new-developer-environment).
:::

1. Selecione **Environment** (ambiente) no cabeçalho do Copilot Studio e alterne do ambiente padrão para o seu, por exemplo, **Adele Vance's environment**.

    ![Seletor de ambiente mostrando um ambiente de desenvolvedor](/recruit/04-creating-a-solution/assets/4.0_03_DeveloperEnvironment.png)

### 4.1 Criar um fornecedor de soluções {#_4-1-create-a-solution-publisher}

1. Selecione o **ícone de reticências (...)** no menu à esquerda do Copilot Studio. Selecione **Solutions** (soluções) sob o cabeçalho **Explore** (explorar).

    ![Menu Explore Power Platform com a opção Solutions](/recruit/04-creating-a-solution/assets/4.1_01_Solutions.png)

1. O **Solution Explorer** do Copilot Studio carregará. Selecione **+ New solution** (nova solução)

    ![Solution Explorer com o botão New solution](/recruit/04-creating-a-solution/assets/4.1_02_NewSolution.png)

1. O painel **New solution** aparecerá para definirmos os detalhes da solução. Primeiro, precisamos criar um novo fornecedor. Selecione **+ New publisher** (novo fornecedor).

    ![Painel New solution com o botão New publisher](/recruit/04-creating-a-solution/assets/4.1_03_NewPublisher.png)

1. A guia **Properties** (propriedades) do painel **New publisher** aparecerá com campos obrigatórios e opcionais a preencher. Aqui definimos os detalhes do fornecedor, que será usado como rótulo ou marca para identificar quem criou ou é proprietário da solução.

    |Propriedade|Descrição|Obrigatória|
    |----------|----------|:----------:|
    |Display name|Nome de exibição do fornecedor|Sim|
    |Name|Nome exclusivo e nome de esquema do fornecedor|Sim|
    |Description|Descreve o propósito da solução|Não|
    |Prefix|Prefixo do fornecedor aplicado aos componentes recém-criados|Sim|
    |Choice value prefix|Gera um número com base no prefixo do fornecedor. Esse número é usado ao adicionar opções a escolhas e indica qual solução adicionou a opção.|Sim|

    Copie e cole o seguinte como **Display name** (nome de exibição):

    ```text
    Contoso Solutions
    ```

    Copie e cole o seguinte como **Name** (nome):

    ```text
    ContosoSolutions
    ```

    Copie e cole o seguinte como **Description** (descrição):

    ```text
    Copilot Studio Agent Academy
    ```

    Copie e cole o seguinte como **Prefix** (prefixo):

    ```text
    cts
    ```

    Por padrão, o prefixo **Choice value** exibirá um número inteiro. Atualize-o para o milhar mais próximo. Por exemplo, na captura abaixo, o valor inicial era `77074`. Altere de `77074` para `77000`.

    ![Propriedades do fornecedor com valores da Contoso](/recruit/04-creating-a-solution/assets/4.1_04_PublisherProperties.png)

1. Se quiser fornecer os dados de contato da solução, selecione a guia **Contact** (contato) e preencha as colunas exibidas.

    ![Campos opcionais de contato do fornecedor](/recruit/04-creating-a-solution/assets/4.1_05_Contact.png)

1. Selecione a guia **Properties** e **Save** (salvar) para criar o fornecedor.

    ![Propriedades do fornecedor com o botão Save](/recruit/04-creating-a-solution/assets/4.1_06_SavePublisher.png)

1. O painel New publisher fechará e você voltará ao painel **New solution**, com o fornecedor recém-criado selecionado.

    ![Painel New solution com o fornecedor Contoso selecionado](/recruit/04-creating-a-solution/assets/4.1_07_PublisherSelected.png)

Toca aqui! Você criou um fornecedor de soluções! 🙌🏻 Agora aprenderemos a criar uma nova solução personalizada.

### 4.2 Criar uma nova solução {#_4-2-create-a-new-solution}

1. Agora que criamos o fornecedor, podemos concluir o restante do formulário no painel **New solution**.

    Copie e cole o seguinte como **Display name**:

    ```text
    Contoso Helpdesk Agent
    ```

    Copie e cole o seguinte como **Name**:

    ```text
    ContosoHelpdeskAgent
    ```

    Como estamos criando uma nova solução, o [número de **Version** (versão)](https://learn.microsoft.com/power-apps/maker/data-platform/update-solutions#understanding-version-numbers-for-updates/?WT.mc_id=power-172615-ebenitez) será `1.0.0.0` por padrão.

    Marque a caixa **Set as your preferred solution** (definir como sua solução preferencial).

    ![Detalhes da solução Contoso Helpdesk Agent](/recruit/04-creating-a-solution/assets/4.2_01_SolutionDetails_.png)

1. Expanda **More options** (mais opções) para ver detalhes adicionais que podem ser fornecidos em uma solução.

    ![Detalhes opcionais da solução expandidos](/recruit/04-creating-a-solution/assets/4.2_02_MoreOptions.png)

1. Você verá:

    - **Installed on** (instalada em) — a data em que a solução foi instalada.

    - **Configuration page** (página de configuração) — desenvolvedores configuram um recurso web HTML para ajudar os usuários a interagir com seu aplicativo, agente ou ferramenta. Ele aparece como uma página web na seção Information, com instruções ou botões. É usado principalmente por empresas ou desenvolvedores que criam e compartilham soluções.

    - **Description** (descrição) — descreve a solução ou fornece uma descrição geral da página de configuração.

    Deixaremos esses campos em branco neste laboratório.

    Selecione **Create** (criar).

    ![Painel New solution com o botão Create](/recruit/04-creating-a-solution/assets/4.2_03_Create.png)

1. A solução do Contoso Helpdesk Agent foi criada. Ela não terá componentes até criarmos um agente no Copilot Studio.

    Selecione **Back** (voltar) para retornar ao **Solution Explorer**.

    ![Solução Contoso Helpdesk Agent criada](/recruit/04-creating-a-solution/assets/4.2_04_SolutionCreated.png)

1. Observe que Contoso Helpdesk Agent agora aparece como **Current preferred solution** (solução preferencial atual), pois marcamos a caixa **Set as your preferred solution** anteriormente.

    ![Contoso Helpdesk Agent marcada como solução preferencial atual](/recruit/04-creating-a-solution/assets/4.2_05_CurrentPreferredSolutionSelected.png)

## ✅ Missão concluída {#mission-complete}

Você concluiu com sucesso:

- **Fornecedor de soluções**: criou um fornecedor com prefixo personalizado
- **Solução personalizada**: criou uma solução para o Contoso Helpdesk Agent
- **Solução preferencial**: definiu a solução como local padrão para novos componentes
- **Gerenciamento do ciclo de vida de aplicativos**: estabeleceu uma base para mover o agente entre ambientes

Agora, continue na [Missão 05: uso de um agente pré-criado](/pt-br/recruit/05-using-prebuilt-agents/).

## 📚 Recursos táticos {#tactical-resources}

- [Criar uma solução](https://learn.microsoft.com/power-apps/maker/data-platform/create-solution/?WT.mc_id=power-172615-ebenitez)

- [Criar e gerenciar soluções no Copilot Studio](https://learn.microsoft.com/microsoft-copilot-studio/authoring-solutions-overview/?WT.mc_id=power-172615-ebenitez)

- [Compartilhar agentes com outros usuários](https://learn.microsoft.com/microsoft-copilot-studio/admin-share-bots/?WT.mc_id=power-172615-ebenitez)

- [Resumo dos recursos disponíveis para funções de segurança predefinidas](https://learn.microsoft.com/power-platform/admin/database-security#summary-of-resources-available-to-predefined-security-roles/?WT.mc_id=power-172615-ebenitez)

- [Fazer upgrade ou atualizar uma solução](https://learn.microsoft.com/power-apps/maker/data-platform/update-solutions/?WT.mc_id=power-172615-ebenitez)

- [Visão geral dos pipelines na Power Platform](https://learn.microsoft.com/power-platform/alm/pipelines/?WT.mc_id=power-172615-ebenitez)

- [Visão geral da integração com Git na Power Platform](https://learn.microsoft.com/power-platform/alm/git-integration/overview/?WT.mc_id=power-172615-ebenitez)

<analytics-tag section="recruit" mission="04-creating-a-solution" />
