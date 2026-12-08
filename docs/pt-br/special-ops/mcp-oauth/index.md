---
tags:
  - mcp
difficulty: 3
time: 45
harness: microsoft-copilot
description: >-
  Consuma um servidor MCP protegido com autorização OAuth 2.0 a partir de um
  agente do Microsoft Copilot Studio.
badge: /special-ops/mcp-oauth/assets/mc-oauth-badge.png
products: [azure, copilot-studio, visual-studio-code]
industries: [hr, security]
created-date: 2026-07-23
last-edited-date: 2026-10-29
hide: false
---

# 🔐 Proteja um servidor MCP com OAuth 2.0 {#consuming-a-secured-mcp-server-with-oauth-20}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos reais da interface permanecem em inglês e são explicados em português.

<mission-meta />

<!-- markdownlint-disable-next-line MD033 -->
<p align="center"><img src="/special-ops/mcp-oauth/assets/mc-oauth-badge.png" alt="Emblema MCP OAuth" width="220" /></p>

Boas-vindas, agente. Sua missão é a **Operation Clearance**: conectar um **servidor MCP protegido** a um agente do Microsoft Copilot Studio, com **OAuth 2.0** guardando a entrada. Sem token, sem acesso. Você registrará as credenciais, configurará o fluxo de código de autorização e comprovará que apenas agentes autenticados conseguem acessar os arquivos de candidatos de RH. 🎯🔑

Esta missão se baseia nos conceitos de [Microsoft Copilot Studio ❤️ MCP](/pt-br/special-ops/mcs-mcp/). Lá você trabalhou com um servidor MCP sem autenticação; aqui protegerá um servidor MCP personalizado com autorização OAuth 2.0.

> [!IMPORTANT] Esta missão usa o Microsoft Copilot harness
> As etapas do Copilot Studio exigem um agente com o **Microsoft Copilot harness**. Ative **New Experience** antes de criar o agente.
>
> Esse harness se chamava **GitHub Copilot harness**. A interface e as capturas ainda podem exibir **GitHub Copilot** ou **GitHub Copilot harness** durante a implantação do novo nome; ambos se referem ao Microsoft Copilot harness.

**Crédito do currículo:** esta missão adapta material do [Microsoft Copilot Developer Camp (em inglês)](https://aka.ms/copilot-camp). Agradecemos a [Paolo Pialorsi](https://github.com/PaoloPia) e aos colaboradores do Copilot Camp pelo currículo original. Esta versão da Agent Academy atualiza o laboratório para o Microsoft Copilot harness e o apresenta no formato Special Ops.

## 🎯 Objetivos da missão {#mission-objectives}

Nesta missão, você criará:

- Um **servidor MCP de RH** pré-criado (.NET) que valida tokens de portador JWT do OAuth 2.0
- Dois registros de aplicativo do **Microsoft Entra ID** — um backend (a API) e um cliente (Copilot Studio)
- Um agente do Copilot Studio que consome ferramentas MCP protegidas usando **autorização OAuth 2.0**

## ⚙️ Pré-requisitos {#prerequisites}

- Conta de avaliação ou paga do Microsoft Copilot Studio com acesso ao **Microsoft Copilot harness**. Se não tiver uma, consulte as instruções de [configuração do curso (em inglês)](/recruit/00-course-setup/).
- Permissão para registrar aplicativos no **Microsoft Entra ID** (e conceder consentimento de administrador).
- **Visual Studio Code**, **SDK do .NET** e CLI de **dev tunnel** instalados localmente.

> [!IMPORTANT] Cobrança do Microsoft Copilot harness
> Esta missão usa o **Microsoft Copilot harness no Microsoft Copilot Studio**, com cobrança baseada em uso. Criar, testar em Preview, avaliar e usar o agente pode consumir **Copilot Credits**. Leia a [visão geral da cobrança de Copilot Credits (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/billing-credit-overview) antes de começar.

### O que é o fluxo de código de autorização OAuth 2.0? {#what-is-the-oauth-2-0-authorization-code-flow}

Pense no OAuth 2.0 como o **posto de verificação de credenciais** do agente. O fluxo nesta missão funciona assim:

1. **Autenticação do usuário** — quando um usuário aciona uma ferramenta MCP no agente, é solicitado que entre no Microsoft Entra ID.
1. **Emissão do código de autorização** — após o login, o Entra ID retorna um código de autorização ao Copilot Studio pela URI de redirecionamento.
1. **Troca por token** — o Copilot Studio troca o código (e as credenciais do cliente) por um token de acesso.
1. **Acesso à API** — o Copilot Studio envia o token de acesso ao servidor MCP, que o valida antes de processar a solicitação.

Isso garante que as credenciais do usuário nunca sejam expostas ao servidor, que os tokens tenham duração e escopos limitados e que o servidor possa verificar identidade e permissões.

## 🎯 O cenário {#the-scenario}

A equipe de RH da Zava executa um servidor MCP de gerenciamento de candidatos que expõe dados pessoais sensíveis. Um endpoint sem autenticação é inaceitável em produção. Sua tarefa: colocar OAuth 2.0 à frente dele e conectá-lo a um agente do Copilot Studio para que somente funcionários autenticados possam listar, pesquisar, adicionar, atualizar ou remover candidatos.

> [!NOTE]
> Os Laboratórios 1.1 e 1.2 acontecem na máquina local e no centro de administração do Entra. Os Laboratórios 1.3–1.5 acontecem no Copilot Studio. Mantenha o servidor e o dev tunnel em execução durante toda a missão.

## 🧪 Laboratório 1.1: configure o servidor MCP protegido {#lab-11-set-up-the-secured-mcp-server}

O servidor MCP de RH protegido é uma versão com OAuth de um servidor padrão de candidatos de RH. Ele expõe as mesmas ferramentas:

- **list_candidates** — retorna a lista completa de candidatos
- **search_candidates** — pesquisa por nome, e-mail, habilidades ou cargo
- **add_candidate** — adiciona um novo candidato
- **update_candidate** — atualiza um candidato existente pelo e-mail
- **remove_candidate** — remove um candidato pelo e-mail

A diferença: toda solicitação exige um token de acesso OAuth 2.0 válido no cabeçalho `Authorization`, validado como JWT no seu locatário do Entra ID.

1. Abra os arquivos pré-criados do servidor MCP de RH protegido em `/special-ops/mcp-oauth/assets/hr-mcp-server-secured/`.

1. Abra a pasta no **Visual Studio Code**. O servidor já está implementado com segurança OAuth 2.0.

    Os elementos principais do projeto são:

    - `Configuration/HRMCPServerConfiguration.cs` — configurações, incluindo OAuth
    - `Data/candidates.json` — a lista de candidatos
    - `Services/` — `ICandidateService.cs` / `CandidateService.cs` e `IAuthorizationService.cs` / `AuthorizationService.cs`
    - `Tools/HRTools.cs` e `Tools/Models.cs` — as ferramentas MCP e seus modelos de dados
    - `appsettings.json.sample` — o modelo de configuração
    - `Program.cs` — ponto de entrada, onde o servidor MCP inicializa a autenticação JWT

> [!NOTE]
> O servidor inclui middleware de autenticação de portador JWT que valida tokens recebidos no locatário do Entra ID, de modo que apenas usuários autenticados acessem as ferramentas de RH.

![Código](/special-ops/mcp-oauth/assets/mcp-server-secured-01.png)

## 🧪 Laboratório 1.2: configure os aplicativos do Microsoft Entra ID {#lab-12-configure-microsoft-entra-id-applications}

Você registrará dois aplicativos: um para HR MCP Server (backend/API) e outro para o cliente Copilot Studio (frontend).

### Registre o aplicativo HR MCP Server (backend) {#register-the-hr-mcp-server-application-backend}

1. Abra [https://entra.microsoft.com](https://entra.microsoft.com) com sua conta corporativa.

1. Na navegação à esquerda, selecione **App registrations** → **+ New registration** (registros de aplicativo → novo registro).

    ![Registrar](/special-ops/mcp-oauth/assets/entra-app-registration-01.png)

1. Configure o aplicativo assim:

    - **Name** (nome):

    ```text
    HR MCP Server
    ```

    - **Supported account types**: **Accounts in this organizational directory only** (somente contas neste diretório organizacional)
    - **Redirect URI** (URI de redirecionamento): deixe em branco por enquanto (configuraremos depois, se necessário)

1. Selecione **Register** (registrar) para criar o aplicativo.

    ![Botão Register](/special-ops/mcp-oauth/assets/entra-app-registration-02.png)

### Exponha uma API no backend {#expose-an-api-on-the-backend}

1. No aplicativo **HR MCP Server**, selecione **Expose an API** (expor uma API).

1. Ao lado de **Application ID URI**, selecione **Add** (adicionar), aceite o padrão (`api://<client-id>`) e selecione **Save** (salvar).

    ![Salvar](/special-ops/mcp-oauth/assets/entra-expose-api-01.png)

1. Em **Scopes defined by this API** (escopos definidos por esta API), selecione **+ Add a scope** (adicionar escopo) e configure:

    - **Scope name** (nome do escopo): `HR.Manage`
    - **Who can consent?**: **Admins and users** (administradores e usuários)
    - **Admin consent display name** (nome de exibição do consentimento de administrador): `Gerenciar dados de RH`
    - **Admin consent description** (descrição do consentimento de administrador):

        ```text
        Permite gerenciar dados de RH como administrador
        ```

    - **User consent display name** (nome de exibição do consentimento do usuário): `Gerenciar dados de RH`
    - **User consent description** (descrição do consentimento do usuário):

        ```text
        Permite gerenciar dados de RH como usuário
        ```

    - **State**: **Enabled** (estado: habilitado)

1. Selecione **Add scope** (adicionar escopo).

    ![Adicionar escopo](/special-ops/mcp-oauth/assets/entra-add-scope-01.png)

1. Na página **Overview** (visão geral), anote **Application (client) ID** e **Directory (tenant) ID** — você precisará deles depois.

### Registre o aplicativo cliente do Copilot Studio (frontend) {#register-the-copilot-studio-client-application-frontend}

Agora crie um segundo aplicativo que representa o Copilot Studio como cliente consumidor do HR MCP Server.

1. De volta a **App registrations**, selecione **+ New registration**.

1. Configure as propriedades abaixo e selecione **Register**:

    - **Name**: `HR MCP Consumer`
    - **Supported account types**: **Accounts in this organizational directory only**
    - **Redirect URI**: deixe em branco (o Copilot Studio a fornecerá depois)

### Crie um segredo do cliente {#create-a-client-secret}

Após o registro, configure o cliente com as permissões e credenciais necessárias.

1. No aplicativo **HR MCP Consumer**, selecione **Certificates & secrets** → **+ New client secret** (certificados e segredos → novo segredo do cliente).

1. Defina uma **Description** (descrição) e um período **Expires** (expiração), por exemplo 12 meses, e selecione **Add**.

> [!IMPORTANT]
> Copie o **Value** (valor) do segredo imediatamente e armazene-o com segurança — ele não será exibido novamente.

### Configure permissões de API {#configure-api-permissions}

1. Selecione **API permissions** → **+ Add a permission** → **APIs my organization uses** (permissões de API → adicionar permissão → APIs usadas pela organização), pesquise **HR MCP Server** e selecione-o.

    ![Selecionar servidor MCP](/special-ops/mcp-oauth/assets/entra-api-permissions-01.png)

1. Selecione **Delegated permissions** (permissões delegadas), marque **HR.Manage** e selecione **Add permissions** (adicionar permissões).

    ![Adicionar permissões](/special-ops/mcp-oauth/assets/entra-api-permissions-02.png)

1. Adicione permissões delegadas do Microsoft Graph: **+ Add a permission** → **Microsoft Graph** → **Delegated permissions** → selecione **email**, **openid**, **profile**, **User.Read** → **Add permissions**.

1. Selecione **Grant admin consent for [Your Tenant]** (conceder consentimento de administrador para seu locatário) e confirme com **Yes** (sim).

    ![Conceder consentimento](/special-ops/mcp-oauth/assets/entra-admin-consent-01.png)

1. Na página **Overview**, anote **Application (client) ID** (você já tem o valor do segredo).

### Configure e execute o servidor MCP {#configure-and-run-the-mcp-server}

1. Copie `appsettings.json.sample` para um novo arquivo chamado `appsettings.json` e atualize a seção `AzureAd`:

    ```json
    {
      "AzureAd": {
        "Instance": "https://login.microsoftonline.com/",
        "TenantId": "[YOUR_TENANT_ID]",
        "ClientId": "[YOUR_HR_MCP_SERVER_CLIENT_ID]",
        "Audience": "[YOUR_HR_MCP_SERVER_CLIENT_ID]",
        "Scopes": "[YOUR_APPLICATION_ID_URI]/HR.Manage"
      }
    }
    ```

    Substitua `[YOUR_TENANT_ID]` e `[YOUR_HR_MCP_SERVER_CLIENT_ID]` pelos valores do aplicativo backend, e `[YOUR_APPLICATION_ID_URI]` pela Application ID URI (por exemplo, `api://xxxxxxxx-...`).

1. Salve o arquivo e inicie o servidor:

    ```bash
    dotnet run
    ```

    Qualquer solicitação sem token de acesso válido agora é rejeitada com **401 Unauthorized** (não autorizado).

### Exponha o servidor com um dev tunnel {#expose-the-server-with-a-dev-tunnel}

1. Se não instalou o dev tunnel, siga o [guia de introdução a dev tunnels (em inglês)](https://learn.microsoft.com/azure/developer/dev-tunnels/get-started) e hospede um túnel:

    > [!IMPORTANT]
    > Substitua `hr-mcp-secured` por um nome exclusivo (por exemplo, `hr-mcp-secured-alex`).

    ```bash
    devtunnel create hr-mcp-secured -a --host-header unchanged
    devtunnel port create hr-mcp-secured -p 47002
    devtunnel host hr-mcp-secured
    ```

1. Copie e guarde a URL **Connect via browser** (conectar pelo navegador) — você a usará no Copilot Studio e no Entra ID.

    ![Conectar](/special-ops/mcp-oauth/assets/devtunnel-hosting-01.png)

> [!TIP]
> Mantenha o servidor (`dotnet run`) e o túnel (`devtunnel host hr-mcp-secured`) em execução durante toda a missão.

### Confirme a Application ID URI {#confirm-the-application-id-uri}

Mantenha **Application ID URI** no padrão `api://<client-id>` definido antes. Não o substitua pela URL do dev tunnel. O Microsoft Entra ID aceita uma URI de identificador `https://` somente quando o host é um domínio verificado do locatário; `devtunnels.ms` não pode ser verificado, então a edição falha com `Values of IdentifierUris property must use a verified domain of the organization or its subdomain`. Consulte [Restrições de URIs de identificador de aplicativos do Microsoft Entra (em inglês)](https://learn.microsoft.com/entra/identity-platform/identifier-uri-restrictions) para formatos compatíveis.

A URL do dev tunnel continua sendo o endereço chamado pelo Copilot Studio. O servidor monta o valor `resource` e a URL `resource_metadata` do RFC 9728 a partir do host da solicitação recebida, detectando o túnel automaticamente, enquanto o público do token de acesso continua sendo a ID de cliente do servidor.

1. Confirme que `appsettings.json` corresponde ao abaixo, pare o servidor (`Ctrl+C`) e reinicie-o com `dotnet run`:

    ```json
    {
      "AzureAd": {
        "Instance": "https://login.microsoftonline.com/",
        "TenantId": "[YOUR_TENANT_ID]",
        "ClientId": "[YOUR_HR_MCP_SERVER_CLIENT_ID]",
        "Audience": "[YOUR_HR_MCP_SERVER_CLIENT_ID]",
        "Scopes": "api://[YOUR_HR_MCP_SERVER_CLIENT_ID]/HR.Manage"
      }
    }
    ```

<!-- REFORMAT-ONLY: Lab 1.2 runs in the Entra admin center and local terminal; it does not
     depend on the Copilot Studio experience. Screenshots were not recaptured. -->

## 🧪 Laboratório 1.3: crie o agente no Copilot Studio {#lab-13-create-the-agent-in-copilot-studio}

Agora crie o agente que consumirá o servidor MCP protegido.

1. Acesse o [Microsoft Copilot Studio](https://copilotstudio.microsoft.com) e entre. Na página inicial, selecione o cartão **Agent** (agente). Você entra diretamente no editor Build.

    ![Crie seu agente](/special-ops/mcp-oauth/assets/1.1_01_CreateAgent.png)

1. Copie e cole o seguinte em **Name your agent** (dê um nome ao agente):

    ```text
    HR Candidate Management (Secured)
    ```

    ![Nomeie o agente](/special-ops/mcp-oauth/assets/step-agent-name-annotated.png)

1. Selecione **Instructions** (instruções) na guia Build e cole:

    ```text
    Você é um assistente de RH prestativo especializado em gerenciamento seguro de candidatos. Pode ajudar usuários a pesquisar candidatos, verificar disponibilidade, obter informações detalhadas e adicionar novos candidatos ao sistema.

    Todas as operações exigem autenticação do usuário por OAuth 2.0 para garantir a segurança dos dados e a conformidade com políticas corporativas.

    Sempre forneça informações claras e úteis sobre os candidatos, incluindo habilidades, experiência, contato e status de disponibilidade.
    ```

1. No painel à direita, abra **Model** (modelo) e selecione **GPT-5 Chat**.

    ![Selecione GPT-5 Chat](/special-ops/mcp-oauth/assets/step-model-dropdown.png)

1. Selecione **Save** (salvar) na barra superior.

    ![Agente configurado](/special-ops/mcp-oauth/assets/step-agent-configured.png)

1. Na seção **Knowledge** (conhecimento) da guia Build, remova **Search all websites** (pesquisar todos os sites) selecionando **X** (Remove). Isso restringe o agente às ferramentas e ao conhecimento explicitamente configurados.

1. Configure iniciadores de conversa. Selecione **More options (…)** (mais opções) na barra superior → **Settings** (configurações) → guia **Greeting & prompts** (saudação e prompts) → em **Suggested prompts** (prompts sugeridos), selecione **Add a suggested prompt** (adicionar prompt sugerido) e preencha cada **Title** (título) e **Message** (mensagem):

    - Title: `Listar todos os candidatos` — Message: `Mostre todos os candidatos no sistema de RH`
    - Title: `Pesquisar candidatos` — Message: `Pesquise candidatos com habilidades em [SKILL]`
    - Title: `Adicionar novo candidato` — Message: `Adicione um novo candidato com firstname [FIRSTNAME], lastname [LASTNAME], email [EMAIL], role [ROLE], languages [LANGUAGES] e skills [SKILLS]`

    ![Prompts sugeridos](/special-ops/mcp-oauth/assets/step-suggested-prompts-filled.png)

1. Feche **Settings** e selecione **Save**.

## 🧪 Laboratório 1.4: registre a ferramenta MCP com OAuth 2.0 {#lab-14-register-the-mcp-tool-with-oauth-20}

Agora adicione o servidor MCP protegido como ferramenta e configure OAuth 2.0.

1. No painel à direita, na seção **Tools** (ferramentas), selecione **Add tool** (adicionar ferramenta). Em **Add a tool**, selecione o controle personalizado **Add** (+) e escolha **Model Context Protocol (MCP)** para criar um novo servidor MCP personalizado.

    ![Adicionar ferramenta MCP personalizada](/special-ops/mcp-oauth/assets/step-mcp-tab-annotated.png)

1. Na caixa **Add MCP server** (adicionar servidor MCP), insira as configurações básicas:

    - **Server name** (nome do servidor):

        ```text
        HR MCP Server Secured
        ```

    - **Server description** (descrição do servidor):

        ```text
        Gerencia candidatos de RH com segurança usando autenticação OAuth 2.0 para conformidade corporativa
        ```

    - **Server URL**: a URL **Connect via browser** do dev tunnel salva antes

    ![Detalhes do servidor](/special-ops/mcp-oauth/assets/step-mcp-server-details.png)

1. Em **Authentication** (autenticação), selecione **OAuth 2.0**, defina **Configuration type** como **Manual** e configure:

    - **Client ID**: **Application (client) ID** do aplicativo **HR MCP Consumer**
    - **Client secret**: o **Value** do segredo salvo antes
    - **Authorization URL** (URL de autorização):

        ```text
        https://login.microsoftonline.com/[YOUR_TENANT_ID]/oauth2/v2.0/authorize
        ```

    - **Token URL** (URL do token):

        ```text
        https://login.microsoftonline.com/[YOUR_TENANT_ID]/oauth2/v2.0/token
        ```

    - **Refresh token URL** (URL de atualização do token):

        ```text
        https://login.microsoftonline.com/[YOUR_TENANT_ID]/oauth2/v2.0/token
        ```

    - **Scopes** (escopos): insira estes escopos, separados por espaços:

        > [!IMPORTANT]
        > Esses escopos são temporários — você os substituirá pelo escopo real do servidor protegido (`api://[YOUR_HR_MCP_SERVER_CLIENT_ID]/HR.Manage`) quando a conexão estiver estabelecida.

    ![Configuração manual do OAuth 2.0](/special-ops/mcp-oauth/assets/step-oauth-config.png)

1. Selecione **Add** para criar a configuração do servidor MCP.

1. Após criar a ferramenta, o Copilot Studio gera uma **Redirect URL** (URL de redirecionamento). Copie-a e, no [centro de administração do Entra](https://entra.microsoft.com), abra **HR MCP Consumer** → **Authentication** → **+ Add a platform**/**+ Add Redirect URI** (adicionar plataforma/URI de redirecionamento) → **Web**, cole a URL e selecione **Configure** (configurar).

    ![Configurar](/special-ops/mcp-oauth/assets/entra-redirect-uri-01.png)

1. *(Opcional)* Configure o conector personalizado do Power Apps se o ambiente exigir. No [Power Automate](https://make.powerautomate.com), selecione o ambiente correto → **More** (mais) → **Discover all** (descobrir tudo) → **Custom connectors** (conectores personalizados), edite a guia **Security** (segurança) do conector **HR MCP Server Secured**, defina **Client Secret**, **Resource URL** (Application ID URI, `api://[YOUR_HR_MCP_SERVER_CLIENT_ID]`) e **Scope** (`HR.Manage`) e selecione **Update connector** (atualizar conector).

1. Conclua a conexão: na configuração da ferramenta, selecione **Not connected** → **Create new connection** → **Create** (não conectado → criar nova conexão → criar), autentique-se com uma conta corporativa válida e conceda consentimento se solicitado. Depois selecione **Add**.

1. Abra o chip da ferramenta **HR MCP Server Secured** para confirmar as cinco ferramentas: `list_candidates`, `search_candidates`, `add_candidate`, `update_candidate`, `remove_candidate`.

## 🧪 Laboratório 1.5: teste o agente {#lab-15-test-the-agent}

Hora de verificar se OAuth 2.0 está guardando a entrada.

1. Selecione **Publish** (publicar) na barra superior e aguarde a conclusão.

1. Selecione a guia **Preview** (prévia). Envie um prompt, por exemplo selecionando o prompt sugerido **Listar todos os candidatos**.

    ![Prévia com prompts sugeridos](/special-ops/mcp-oauth/assets/step-preview.png)

1. Na primeira chamada protegida, aparece um cartão **Permission Required** (permissão necessária) solicitando usar suas credenciais para acessar o servidor externo. Selecione **Allow** (permitir).

    > [!NOTE]
    > Se a conexão estiver ausente ou o token tiver expirado, você poderá ver **Open connection manager** (abrir gerenciador de conexões). Selecione-o, escolha **Connect** (conectar), entre com a conta corporativa, conceda consentimento e confirme que a conexão mostra **Connected** (conectado). Depois volte e reenvie o prompt.

1. Confirme que o agente chama o servidor MCP protegido e retorna a lista de candidatos. Teste mais prompts para exercitar as outras ferramentas:

    ```text
    Pesquise candidatos com habilidades em Training
    ```

    ```text
    Obtenha o candidato com email bob.brown@example.com
    ```

    > [!TIP]
    > Após a primeira autenticação, o token de acesso fica em cache — você não precisará se autenticar a cada solicitação, a menos que expire ou seja revogado.

> [!NOTE]
> **Monitoramento do servidor:** enquanto o agente executa, o terminal .NET registra cada chamada de ferramenta com o cabeçalho recebido `Authorization: Bearer`, permitindo verificar que o token de acesso JWT está sendo enviado e validado.

## ✅ Missão cumprida {#mission-accomplished}

Parabéns, agente: a **Operation Clearance** está concluída! Seu agente do Copilot Studio agora só acessa os arquivos de candidatos de RH depois de passar pela verificação OAuth 2.0.

Nesta missão, você realizou:

✅ **MCP protegido**: configurou um servidor MCP com validação de token JWT OAuth 2.0
✅ **Registros do Entra ID**: registrou aplicativos backend e cliente para acesso seguro à API
✅ **Fluxo de código de autorização**: configurou OAuth 2.0 no Copilot Studio de ponta a ponta
✅ **Uso autenticado de ferramentas**: consumiu ferramentas MCP protegidas com autenticação corporativa

## 🏅 Resgate seu emblema de conclusão {#claim-your-completion-badge}
<!-- markdownlint-disable-next-line MD033 -->
<p align="center"><img src="/special-ops/mcp-oauth/assets/mc-oauth-badge.png" alt="Emblema MCP OAuth" width="220" /></p>

Parabéns, agente: missão cumprida! Agora é hora de resgatar seu emblema.

Basta enviar o formulário de solicitação do emblema e responder a todas as perguntas obrigatórias:

[https://aka.ms/agent-academy-special-ops/mcp-oauth/form (em inglês)](https://aka.ms/agent-academy-special-ops/mcp-oauth/form)

Depois que sua solicitação for analisada, você receberá um e-mail da Global AI Community com instruções para resgatar o emblema.

> [!TIP]
> Se não encontrar o e-mail, confira a pasta de spam ou lixo eletrônico.

## 📚 Recursos táticos {#tactical-resources}

🔗 [Microsoft Learn MCP Server](/pt-br/special-ops/ms-learn-mcp/) — Conecte o Microsoft Learn Docs MCP Server hospedado a um agente

🔗 [Microsoft Copilot Studio ❤️ MCP](/pt-br/special-ops/mcs-mcp/) — Crie e implante seu próprio servidor MCP personalizado

📖 [Conexões MCP do Copilot Studio (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/connections-mcp)

📖 [Registros de aplicativo do Microsoft Entra ID (em inglês)](https://learn.microsoft.com/entra/identity-platform/quickstart-register-app)

📖 [Fluxo de código de autorização OAuth 2.0 (em inglês)](https://learn.microsoft.com/entra/identity-platform/v2-oauth2-auth-code-flow)

📖 [Visão geral do Model Context Protocol (em inglês)](https://modelcontextprotocol.io/introduction)

<analytics-tag section="special-ops" mission="mcp-oauth" />
