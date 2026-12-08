---
hide: false
preview: false
prev:
  text: Fundamentos do Copilot Studio
  link: /pt-br/recruit-nextgen/02-copilot-studio-fundamentals
next:
  text: Crie um agente com o Microsoft Copilot harness
  link: /pt-br/recruit-nextgen/04-build-a-custom-agent
short-description: Empacote seu agente em uma solução reutilizável para gerenciamento de ambientes
difficulty: 1
codename: OPERAÇÃO CTRL-ALT-EMPACOTAR
time: 45
harness: microsoft-copilot
credits: 0
tags:
  - solutions
products:
  - copilot-studio
  - power-platform
industries:
  - it
created-date: 2026-08-05
last-edited-date: 2026-10-29
---
# 🚨 Missão 03: criação de uma solução para seu agente {#mission-03-creating-a-solution-for-your-agent}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos da interface (UI) permanecem em inglês e são explicados em português.

<mission-meta />

<mission-credits />
🎥 **Assista ao passo a passo**

[![Vídeo passo a passo: criação de uma solução](/recruit-nextgen/03-creating-a-solution/assets/video-thumbnail.png)](https://www.youtube.com/watch?v=VMB8rjNMXIs "Assista ao passo a passo no YouTube")

## 🎯 Resumo da missão {#mission-brief}

Bem-vindo de volta, agente. Nesta missão, você criará uma solução da Power Platform para o agente `Contoso IT Concierge`, que criará na próxima missão com o Microsoft Copilot Studio. Pense na solução como sua maleta digital: ela mantém tudo junto à medida que o agente passa do desenvolvimento para os testes e a produção.

Todo agente precisa de um lugar bem estruturado. Uma solução da Power Platform oferece organização, portabilidade e preparação para implantação.

Começar em uma solução personalizada também impede que o trabalho criado ao longo deste curso fique espalhado pela solução padrão. Conforme você adicionar conhecimento, ferramentas, habilidades e fluxos de trabalho nas próximas missões, esses componentes relacionados precisarão ser transportados juntos. Um fornecedor e uma solução bem definidos facilitam o reconhecimento da responsabilidade e dão à equipe um pacote controlado para mover alterações entre ambientes.

Você começará criando a solução que conterá seu agente.

> [!NOTE] Interface de criação do Microsoft Copilot harness
>
> A interface e as capturas de tela ainda podem mostrar **GitHub Copilot**, o nome anterior do harness. Consulte a [atualização de nomenclatura do curso](/pt-br/recruit-nextgen/#harness-naming-update).

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. Como soluções organizam um agente e seus componentes relacionados
1. Por que soluções personalizadas dão suporte à implantação entre ambientes
1. Como fornecedores de soluções identificam componentes personalizados
1. Como soluções passam do desenvolvimento para testes e produção
1. Como criar um fornecedor e uma solução personalizada para o agente `Contoso IT Concierge`

## 🕵🏻‍♀️ O que é uma solução? {#solution-whats-that}

No Microsoft Power Platform, uma solução é um pacote que contém componentes relacionados, como agentes, tabelas, fluxos e lógica personalizada.

Soluções dão suporte ao **gerenciamento do ciclo de vida de aplicativos (ALM)**. ALM é o processo de gerenciar uma solução à medida que ela passa por desenvolvimento, testes, implantação e atualizações futuras.

O Copilot Studio armazena cada agente em uma solução da Power Platform. Por padrão, novos agentes são colocados na Default Solution. Nesta missão, você criará uma solução personalizada para manter o `Contoso IT Concierge` e seus componentes relacionados juntos.

Tradicionalmente, soluções são gerenciadas no **portal de criadores do Power Apps**, onde você pode criar e personalizar aplicativos, tabelas do Dataverse, fluxos e outros componentes da Power Platform.

Agora você pode gerenciar soluções diretamente pelo **Solution Explorer** (explorador de soluções) no Copilot Studio sem alternar para o portal de criadores do Power Apps.

No Solution Explorer, você pode:

- **Criar uma solução** para empacotar um agente e movê-lo entre ambientes.
- **Definir sua solução preferencial** para controlar onde novos agentes, aplicativos e outros componentes são criados por padrão.
- **Adicionar ou remover componentes**, incluindo variáveis de ambiente e fluxos da nuvem relacionados.
- **Exportar e importar soluções** para movê-las entre ambientes ou aplicar atualizações.
- **Criar e gerenciar pipelines de solução** para automatizar a implantação entre ambientes.
- **Usar integração com Git** em ambientes de desenvolvedor para controle de versão e colaboração.

    ![Solution Explorer disponível no Copilot Studio](/recruit-nextgen/03-creating-a-solution/assets/03-solution-explorer-available-in-copilot-studio.png)

Há dois tipos de solução:

- **Soluções não gerenciadas** são usadas durante o desenvolvimento, quando os criadores podem editar e personalizar componentes.
- **Soluções gerenciadas** são usadas na implantação em testes ou produção, onde restrições ajudam a evitar alterações acidentais.

## 🤔 Por que usar uma solução para seu agente? {#why-should-i-use-a-solution-for-my-agent}

Uma solução dedicada mantém seu agente separado de componentes não relacionados na Default Solution. Também oferece à equipe um pacote controlado para mover o agente entre ambientes.

Lembre-se da maleta digital: quando o agente se move, seus componentes relacionados vão com ele. Isso dá suporte a várias partes do ciclo de vida do agente:

🧩 **Desenvolvimento organizado**

- Mantenha o agente separado de componentes não relacionados na Default Solution.
- Armazene componentes relacionados juntos para que possam ser exportados e importados como um único pacote.

🧩 **Implantação segura**

- Exporte o agente como solução gerenciada e implante-o em testes ou produção sem expor seus componentes a edições acidentais.

🧩 **Controle de versão**

- Use patches para correções pontuais, atualizações para alterações mais amplas ou upgrades para substituições importantes e novos recursos.
- Disponibilize alterações de forma controlada.

🧩 **Gerenciamento de dependências**

- Acompanhe as relações entre componentes para avaliar o efeito de uma alteração.

🧩 **Colaboração em equipe**

- Permita que desenvolvedores e criadores colaborem em uma solução não gerenciada e depois entreguem uma solução gerenciada para implantação.

## 🪪 Entenda os fornecedores de soluções {#understanding-solution-publishers}

Um fornecedor de solução identifica quem é responsável por uma solução e atribui um prefixo aos seus componentes personalizados. O prefixo ajuda as equipes a reconhecer componentes relacionados e evitar conflitos de nomes entre soluções e ambientes.

Ao criar uma solução, você precisa escolher um fornecedor. Esse fornecedor define:

- Um prefixo adicionado a componentes personalizados, como tabelas, colunas e fluxos.
- O nome e as informações de contato da organização ou pessoa responsável pela solução.

### 🤔 Por que isso é importante? {#why-is-it-important}

1. **Identificação clara** - um prefixo como `new_` ou `abc_` ajuda a identificar quais componentes pertencem a uma solução ou equipe.

1. **Menos conflitos de nomes** - se duas equipes criarem uma coluna chamada Status, prefixos como `teamA_status` e `teamB_status` mantêm os nomes de esquema exclusivos.

1. **Responsabilidade consistente** - conforme uma solução passa do desenvolvimento para testes e produção, suas informações de fornecedor permanecem associadas aos componentes.

> [!TIP] ✨ Exemplo
>
> Suponha que você crie um fornecedor chamado Contoso Solutions com o prefixo `cts_`.
>
> Se adicionar uma coluna personalizada chamada _Priority_, ela será armazenada como `cts_Priority` na solução.
>
> Qualquer pessoa que revisar o componente poderá reconhecer que ele pertence à solução Contoso, independentemente do ambiente.

## 🧭 Ciclo de vida de soluções da Power Platform {#power-platform-solution-lifecycle}

Agora, acompanhe como uma solução passa do desenvolvimento para a produção.

**1. Crie uma solução no ambiente de desenvolvimento** - comece com uma solução não gerenciada que os criadores possam editar.

**2. Adicione componentes** - adicione agentes, aplicativos, fluxos, tabelas e outros elementos relacionados.

**3. Exporte como solução gerenciada** - empacote os componentes testados para implantação.

**4. Importe no ambiente de teste** - valide a solução longe dos usuários ativos da produção.

**5. Importe no ambiente de produção** - implante a solução validada para uso real.

**6. Aplique patches, atualizações ou upgrades** - aprimore a solução, teste as alterações e implante a próxima versão.

> [!TIP] ✨ Exemplo
>
> Imagine que você está criando um agente de central de ajuda de TI para ajudar funcionários com problemas de dispositivos, solução de problemas de rede e configuração de impressoras.
>
> - Você começa em um ambiente de desenvolvimento com uma solução não gerenciada.
>
> - Quando a solução está pronta, você a exporta como solução gerenciada e a importa em um ambiente de teste de sistema ou de aceitação do usuário.
>
> - Após os testes, você a importa em produção sem alterar a versão original de desenvolvimento.

## 🧪 Laboratório 03: crie uma solução {#lab-03-create-a-new-solution}

Neste laboratório, você criará um fornecedor de solução e uma solução personalizada no seu ambiente dedicado do Copilot Studio. A solução fornecerá o pacote inicial para o agente `Contoso IT Concierge`.

### Pré-requisitos {#prerequisites}

- Licença do Copilot Studio
- Acesso à interface de criação do Microsoft Copilot harness no Copilot Studio
- Permissões administrativas para criar soluções e agentes

> [!TIP] Ajuda com os pré-requisitos:
> Se precisar de uma licença do Copilot Studio ou de um ambiente de teste, siga o [laboratório de configuração do curso Recruit](/pt-br/recruit-nextgen/00-course-setup/).

#### Função de segurança {#security-role}

Sua função de segurança determina quais tarefas você pode realizar no Solution Explorer. Se não puder gerenciar soluções no portal de criadores do Power Apps, também não poderá gerenciá-las no Copilot Studio.

Confirme que você tem uma das funções a seguir. Se sua organização gerencia o ambiente, peça ao administrador da Power Platform para confirmar seu acesso.

As funções de segurança a seguir permitem que usuários criem uma solução no ambiente.

| Função de segurança | Descrição |
| ---------- | ---------- |
| Environment Maker (criador de ambiente) | Fornece as permissões necessárias para criar, personalizar e gerenciar recursos em um ambiente específico, incluindo soluções |
| System Customizer (personalizador do sistema) | Permissões mais amplas do que Environment Maker, incluindo a capacidade de personalizar o ambiente e gerenciar funções de segurança |
| System Administrator (administrador do sistema) | Nível mais alto de permissões; pode gerenciar todos os aspectos do ambiente, incluindo criar e atribuir funções de segurança |

#### Ambiente de desenvolvedor {#developer-environment}

::: warning Alterne para seu ambiente
Alterne para seu ambiente de desenvolvedor dedicado. Para detalhes, consulte [Lição 00 - Configuração do curso - Etapa 3: criar um ambiente de desenvolvedor](/pt-br/recruit-nextgen/00-course-setup/#step-3-create-new-developer-environment).
:::

1. No Copilot Studio, na navegação esquerda, selecione o ícone de **ambiente** e alterne do ambiente padrão para seu ambiente, por exemplo, **Adele Vance's environment**.

    ![Seleção do ambiente de desenvolvedor da Power Platform](/recruit-nextgen/03-creating-a-solution/assets/03-select-the-power-platform-developer-environment.png)

### 3.1 Crie um fornecedor de solução {#_3-1-create-a-solution-publisher}

1. Na navegação esquerda, selecione o ícone de **reticências** próximo à parte inferior e, em **Explore** (explorar), selecione **Solutions** (soluções).

    ![Seleção de Solutions na navegação do Copilot Studio](/recruit-nextgen/03-creating-a-solution/assets/03-select-solutions-in-copilot-studio-navigation.png)

1. No **Solution Explorer**, selecione **+ New solution** (nova solução).

    ![Seleção de nova solução no Solution Explorer](/recruit-nextgen/03-creating-a-solution/assets/03-select-new-solution-in-solution-explorer.png)

1. No painel **New solution**, selecione **+ New publisher** (novo fornecedor).

    ![Seleção de novo fornecedor para a solução](/recruit-nextgen/03-creating-a-solution/assets/03-select-new-publisher-for-the-solution.png)

1. Revise os campos obrigatórios e opcionais na guia **Properties** (propriedades) do painel **New publisher**. Esses valores identificam o fornecedor e definem o prefixo de seus componentes personalizados.

    |Propriedade|Descrição|Obrigatória|
    |----------|----------|:----------:|
    |Display name (nome de exibição)|Nome de exibição do fornecedor|Sim|
    |Name (nome)|O nome exclusivo e o nome de esquema do fornecedor|Sim|
    |Description (descrição)|Descreve a finalidade da solução|Não|
    |Prefix (prefixo)|Prefixo do fornecedor aplicado aos componentes recém-criados|Sim|
    |Choice value prefix (prefixo do valor de escolha)|Gera um número com base no prefixo do fornecedor. Esse número é usado ao adicionar opções a escolhas e indica qual solução foi usada para adicionar a opção.|Sim|

    Copie e cole o texto a seguir em **Display name**,

    ```text
    Contoso Solutions
    ```

    Copie e cole o texto a seguir em **Name**,

    ```text
    ContosoSolutions
    ```

    Copie e cole o texto a seguir em **Description**,

    ```text
    Copilot Studio Agent Academy
    ```

    Copie e cole o texto a seguir em **Prefix**,

    ```text
    cts
    ```

    O **Choice value prefix** exibe um inteiro gerado automaticamente. Arredonde esse valor para baixo até o milhar mais próximo. Por exemplo, altere `77074` para `77000`.

    ![Configuração das propriedades do fornecedor da solução personalizada](/recruit-nextgen/03-creating-a-solution/assets/03-configure-the-custom-solution-publisher-properties.png)

1. Opcional: para fornecer detalhes de contato do fornecedor, selecione a guia **Contact** (contato) e preencha os campos disponíveis.

    ![Detalhes de contato da solução](/recruit-nextgen/03-creating-a-solution/assets/03-contact-details-for-the-solution.png)

1. Selecione a guia **Properties** e **Save** (salvar) para criar o fornecedor.

    ![Salvamento do fornecedor de solução configurado](/recruit-nextgen/03-creating-a-solution/assets/03-save-the-configured-solution-publisher.png)

1. Confirme que o painel **New publisher** foi fechado e que o novo fornecedor está selecionado no painel **New solution**.

    ![Fornecedor personalizado selecionado para a nova solução](/recruit-nextgen/03-creating-a-solution/assets/03-custom-publisher-selected-for-new-solution.png)

Seu fornecedor de solução está pronto. Agora, você o usará para criar a solução personalizada.

### 3.2 Crie uma solução {#_3-2-create-a-new-solution}

1. No painel **New solution**, preencha os campos restantes.

    Copie e cole o texto a seguir em **Display name**,

    ```text
    Contoso IT Concierge Agent
    ```

    Copie e cole o texto a seguir em **Name**,

    ```text
    ContosoITConciergeAgent
    ```

    Como estamos criando uma solução, o [número de **Version** (versão)](https://learn.microsoft.com/power-apps/maker/data-platform/update-solutions#understanding-version-numbers-for-updates/?WT.mc_id=power-172615-ebenitez) será `1.0.0.0` por padrão.

    Marque **Set as your preferred solution** (definir como sua solução preferencial).

    ![Configuração dos detalhes da nova solução](/recruit-nextgen/03-creating-a-solution/assets/03-configure-the-new-solution-details.png)

1. Expanda **More options** (mais opções) para revisar os campos adicionais da solução.

    ![Expansão das opções adicionais da solução](/recruit-nextgen/03-creating-a-solution/assets/03-expand-additional-options-for-the-solution.png)

1. Revise os campos opcionais:

    - **Installed on** (instalado em) - a data em que a solução foi instalada.

    - **Configuration page** (página de configuração) - um recurso da Web HTML opcional que fornece instruções ou controles para quem instala a solução.

    - **Description** (descrição) - um resumo da solução ou de sua página de configuração.

    Deixe esses campos em branco neste laboratório.

    Selecione **Create** (criar).

    ![Criação da solução configurada da Power Platform](/recruit-nextgen/03-creating-a-solution/assets/03-create-the-configured-power-platform-solution.png)

1. Confirme que a solução `Contoso IT Concierge Agent` foi aberta. Ela ainda não tem componentes porque você não criou o agente.

    Selecione o ícone de **seta para trás** para voltar ao Solution Explorer.

    ![Retorno ao Solution Explorer após a criação](/recruit-nextgen/03-creating-a-solution/assets/03-return-to-solution-explorer-after-creation.png)

1. Confirme que `Contoso IT Concierge Agent` aparece como **Current preferred solution** (solução preferencial atual).

    ![Solução recém-criada definida como preferencial](/recruit-nextgen/03-creating-a-solution/assets/03-preferred-solution-now-the-newly-created-solution.png)

## ✅ Missão concluída {#mission-complete}

Missão cumprida, Recruit! Você criou um fornecedor de solução e uma solução personalizada da Power Platform para o agente `Contoso IT Concierge`.

Agora você pode:

✅ **Criar um fornecedor de solução**: definir os detalhes de responsabilidade usados pelos componentes da solução.

✅ **Criar uma solução da Power Platform**: empacotar componentes de agente para gerenciamento consistente do ciclo de vida.

✅ **Definir uma solução preferencial**: garantir que novos componentes sejam criados na solução correta por padrão.

⏭️ [Avance para a missão **Crie um agente com o Microsoft Copilot harness**](/pt-br/recruit-nextgen/04-build-a-custom-agent/)

## 📚 Recursos táticos {#tactical-resources}

🔗 [Criar uma solução](https://learn.microsoft.com/power-apps/maker/data-platform/create-solution)

🔗 [Criar e gerenciar soluções no Copilot Studio](https://learn.microsoft.com/microsoft-copilot-studio/authoring-solutions-overview)

🔗 [Resumo dos recursos disponíveis para funções de segurança predefinidas](https://learn.microsoft.com/power-platform/admin/database-security#summary-of-resources-available-to-predefined-security-roles)

🔗 [Fazer upgrade ou atualizar uma solução](https://learn.microsoft.com/power-apps/maker/data-platform/update-solutions)

🔗 [Visão geral dos pipelines na Power Platform](https://learn.microsoft.com/power-platform/alm/pipelines)

🔗 [Visão geral da integração com Git na Power Platform](https://learn.microsoft.com/power-platform/alm/git-integration/overview)

<analytics-tag section="recruit-nextgen" mission="03-creating-a-solution" />
