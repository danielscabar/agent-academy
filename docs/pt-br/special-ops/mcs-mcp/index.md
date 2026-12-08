---
tags:
  - mcp
difficulty: 3
time: 30
harness: microsoft-copilot
description: >-
  Implante um servidor MCP e conecte-o ao Microsoft Copilot Studio.
badge: /special-ops/mcs-mcp/assets/MCP_Joker_Badge.png
products: [azure, copilot-studio, github-copilot, visual-studio-code]
industries:
  - it
created-date: 2026-02-20
last-edited-date: 2026-10-29
---
# 🤖 Microsoft Copilot Studio ❤️ MCP {#microsoft-copilot-studio-mcp}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos reais da interface permanecem em inglês e são explicados em português.

<mission-meta />

<!-- markdownlint-disable-next-line MD033 -->
<p align="center"><img src="/special-ops/mcs-mcp/assets/MCP_Joker_Badge.png" alt="Emblema MCP Joker" width="220" /></p>

Boas-vindas, agente. Sua missão — se decidir aceitá-la — é implantar um **servidor MCP** atrás das linhas inimigas e conectá-lo ao **Microsoft Copilot Studio**. Espere turbulência. Confie no protocolo. Não deixe nenhum endpoint sem configuração. 🎯

> [!IMPORTANT] Esta missão usa o Microsoft Copilot harness
> As etapas do Copilot Studio exigem um agente com o **Microsoft Copilot harness**. Ative **New Experience** antes de criar o agente. O GitHub Copilot no Visual Studio Code também é usado separadamente para testar o servidor MCP.
>
> Esse harness se chamava **GitHub Copilot harness**. A interface e as capturas ainda podem exibir **GitHub Copilot** ou **GitHub Copilot harness** durante a implantação do novo nome; ambos se referem ao Microsoft Copilot harness.

## 🎯 Objetivos da missão {#mission-objectives}

Nesta missão, você aprenderá a:

- Executar um servidor MCP localmente ou implantá-lo no Azure
- Conectar e testar o servidor MCP com o GitHub Copilot no Visual Studio Code
- Adicionar o servidor MCP a um agente com Microsoft Copilot harness no Copilot Studio
- Remover os recursos do Azure após concluir a missão

## ❓ O que é MCP? {#what-is-mcp}

O [Model Context Protocol (MCP) (em inglês)](https://modelcontextprotocol.io/introduction) é um protocolo aberto que padroniza como aplicativos fornecem contexto a LLMs, definido pela [Anthropic](https://www.anthropic.com/). O MCP oferece uma maneira padronizada de conectar modelos de IA a diferentes fontes de dados e ferramentas. Ele permite que criadores integrem com facilidade servidores de conhecimento e APIs existentes diretamente ao Copilot Studio.

## 🆚 MCP versus conectores {#mcp-vs-connectors}

Quando usar MCP? E quando usar conectores? O MCP substituirá os conectores?

Servidores MCP são disponibilizados ao Copilot Studio usando a infraestrutura de conectores, portanto essas perguntas não se aplicam de fato. Usar essa infraestrutura permite aos servidores MCP empregar controles corporativos de segurança e governança, como integração com [Virtual Network (em inglês)](https://learn.microsoft.com/power-platform/admin/vnet-support-overview), controles de [prevenção contra perda de dados (em inglês)](https://learn.microsoft.com/power-platform/admin/wp-data-loss-prevention) e [vários métodos de autenticação (em inglês)](https://learn.microsoft.com/connectors/custom-connectors/#2-secure-your-api) — todos disponíveis nesta versão — enquanto oferecem acesso a dados em tempo real para agentes com IA.

Assim, MCP e conectores são realmente **melhores juntos**.

## ⚙️ Pré-requisitos {#prerequisites}

- Visual Studio Code instalado ([download (em inglês)](https://code.visualstudio.com/download))
- Node v22 (preferencialmente instalado via [nvm for Windows (em inglês)](https://github.com/coreybutler/nvm-windows) ou [nvm (em inglês)](https://github.com/nvm-sh/nvm))
- Docker instalado ([download (em inglês)](http://aka.ms/azure-dev/docker-install))
- Azure Developer CLI instalada ([download (em inglês)](https://learn.microsoft.com/azure/developer/azure-developer-cli/install-azd))
- Assinatura do Azure (com forma de pagamento adicionada)
- Conta de avaliação ou de desenvolvedor do Copilot Studio com acesso ao **Microsoft Copilot harness**

> [!IMPORTANT] Cobrança do Microsoft Copilot harness
> Esta missão usa o **Microsoft Copilot harness no Microsoft Copilot Studio**, com cobrança baseada em uso. Criar, testar em Preview, avaliar e usar o agente pode consumir **Copilot Credits**. Leia a [visão geral da cobrança de Copilot Credits (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/billing-credit-overview) antes de começar.

## 🧪 Laboratório 1.1 - configure o servidor MCP {#lab-11-set-up-the-mcp-server}

Agora você pode escolher! Execute o servidor localmente ou implante-o no Azure.

Há algumas etapas necessárias para ambas as opções:

1. Baixe o Jokes MCP Server

    <download-files path="special-ops/mcs-mcp/source" filename="jokes-mcp-server.zip" label="Baixar Jokes MCP Server" />

1. Extraia `jokes-mcp-server.zip` para uma pasta chamada `jokes-mcp-server`. Mantenha todas as subpastas e arquivos de configuração juntos.

1. Abra o Visual Studio Code e a pasta extraída

1. Abra o terminal do Visual Studio Code pressionando `ctrl` + `` ` `` (Windows/Linux) ou `cmd` + `` ` `` (Mac)

### 🏃‍♀️ Execute o servidor MCP localmente {#run-the-mcp-server-locally}

1. Execute o comando abaixo para instalar as dependências:

    ```bash
    npm install
    ```

1. Execute o comando abaixo para compilar e iniciar o servidor:

    ```bash
    npm run build && npm run start
    ```

    ![Terminal após compilar e iniciar o servidor](/special-ops/mcs-mcp/assets/vscode-terminal-run-start.png)

1. Selecione **PORTS** (portas) no topo do terminal do Visual Studio Code

    ![VS Code com o terminal aberto e a guia PORTS destacada](/special-ops/mcs-mcp/assets/vscode-terminal-ports.png)

1. Selecione o botão verde **Forward a Port** (encaminhar uma porta)

    ![VS Code com a guia PORTS aberta e o botão verde Forward a Port destacado](/special-ops/mcs-mcp/assets/vscode-terminal-ports-forward.png)

1. Digite `3000` como número da porta (deve ser o mesmo exibido ao executar o comando na etapa 5). Se for solicitado entrar no GitHub, faça isso: é necessário para usar o encaminhamento de portas.

1. Clique com o botão direito na linha adicionada e selecione **Port visibility** > **Public** (visibilidade da porta > pública) para disponibilizar o servidor publicamente

1. Pressione Ctrl e clique em **Forwarded address** (endereço encaminhado), que deve ser semelhante a `https://something-3000.something.devtunnels.ms`

1. Selecione **Copy** (copiar) no pop-up seguinte para copiar a URL

    ![Configuração de PORTS com porta, endereço encaminhado e visibilidade destacados](/special-ops/mcs-mcp/assets/vscode-terminal-ports-setup.png)

1. Abra seu navegador preferido, cole a URL na barra de endereços, acrescente `/mcp` ao final e pressione Enter

Se tudo deu certo, você verá esta mensagem de erro:

```json
{"jsonrpc":"2.0","error":{"code":-32000,"message":"Method not allowed."},"id":null}
```

Não se preocupe: essa mensagem de erro não é motivo de preocupação!

### 🌎 Implante no Azure {#deploy-to-azure}

> [!IMPORTANT]
> Como indicado nos [pré-requisitos](#prerequisites), a [Azure Developer CLI (em inglês)](https://learn.microsoft.com/azure/developer/azure-developer-cli/install-azd) precisa estar instalada na sua máquina para esta parte.

Entre na Azure Developer CLI, caso ainda não tenha feito isso.

```bash
azd auth login
```

> [!WARNING]
> Depois de executar `azd up`, você terá um servidor MCP público no Azure. Idealmente, você não quer isso. Execute `azd down` ao concluir o laboratório para excluir todos os recursos da assinatura do Azure. Saiba como executar `azd down` [nesta seção](#lab-14-remove-the-azure-resources).

Execute o comando abaixo no terminal:

```bash
azd up
```

Para o nome exclusivo do ambiente, digite `mcsmcplab` ou algo semelhante. Selecione a assinatura do Azure e um valor para a localização. Depois disso, a implantação levará alguns minutos. Ao terminar, acesse a URL listada no final e acrescente `/mcp`.

![Saída da implantação do servidor com azd](/special-ops/mcs-mcp/assets/azd-deploy-server.png)

Você deverá ver novamente o erro abaixo:

```json
{"jsonrpc":"2.0","error":{"code":-32000,"message":"Method not allowed."},"id":null}
```

## 🧪 Laboratório 1.2 - use o Jokes MCP Server no Visual Studio Code {#lab-12-use-the-jokes-mcp-server-in-visual-studio-code}

Para usar o Jokes MCP Server, use a URL do servidor (a URL do devtunnel ou do Azure Container App implantado), com `/mcp` ao final, e adicione-a como servidor MCP no Visual Studio Code.

1. Pressione `ctrl` + `shift` + `P` (Windows/Linux) ou `cmd` + `shift` + `P` (Mac) e digite `MCP`

1. Selecione **MCP: Add Server...** (adicionar servidor)

1. Selecione **HTTP (HTTP or Server-Sent Events)**

1. Cole a URL do servidor na caixa de entrada (inclua `/mcp` no final)

1. Pressione `Enter`

1. Digite um nome para o servidor, por exemplo `JokesMCP`

1. Selecione **User Settings** (configurações do usuário) para salvar as configurações do servidor MCP nas suas configurações de usuário

    Isso adicionará um servidor MCP ao arquivo `settings.json`, que deverá ficar assim:
    ![Arquivo settings.json](/special-ops/mcs-mcp/assets/settings.png)

1. Abra o **GitHub Copilot**

1. Confirme que está no modo **Agent** (agente)

1. Confirme que as ações do servidor **JokesMCP** estão selecionadas ao clicar no ícone de ferramentas:

    ![Menu de ferramentas no GitHub Copilot](/special-ops/mcs-mcp/assets/tools-menu.png)

1. Faça a pergunta abaixo:

    ```text
    Obtenha uma piada de Chuck Norris da categoria Dev
    ```

Isso deverá gerar uma resposta como esta:

![Pergunta solicitando uma piada da categoria dev e resposta do GitHub Copilot](/special-ops/mcs-mcp/assets/github-copilot-get-joke.png)

Agora você adicionou o servidor `JokesMCP` ao Visual Studio Code!

## 🧪 Laboratório 1.3 - use o Jokes MCP Server no Microsoft Copilot Studio {#lab-13-use-the-jokes-mcp-server-in-microsoft-copilot-studio}

Para usar o Jokes MCP Server no Microsoft Copilot Studio, crie um agente e adicione-o como servidor MCP.

### Crie um agente e adicione o servidor MCP como ferramenta {#create-an-agent-and-add-the-mcp-server-as-a-tool}

1. Acesse o [Copilot Studio](https://copilotstudio.microsoft.com/)

1. Selecione o seletor de ambientes no canto inferior esquerdo e escolha o ambiente desejado

1. Selecione **Agents** (agentes) na navegação à esquerda

1. Selecione **New Agent** (novo agente) ou **Create your first agent** (criar seu primeiro agente); ambos fazem a mesma coisa

    ![Novo agente](/special-ops/mcs-mcp/assets/newagent.png)

    > [!NOTE]
    > Isso inicia a criação do agente; normalmente ele fica visível em até 10 segundos.

1. Agora você poderá alterar o nome para **Jokester**

    ![Editar nome](/special-ops/mcs-mcp/assets/editname.png)

1. Altere o nome para:

    ```text
    Jokester
    ```

1. Adicione as seguintes **Instructions** (instruções)

    ```text
    Você é um assistente que conta piadas. Seu único propósito é oferecer piadas apropriadas, inteligentes e envolventes quando solicitado. Siga estas regras:

    * Responda apenas quando o usuário pedir uma piada ou algo relacionado (por exemplo, "Conte algo engraçado").
    * Adapte o tom e o tipo de humor à preferência do usuário com base na entrada — leve, sombrio, seco, trocadilhos, piadas de tiozão etc.
    * Nunca saia do personagem nem forneça informações sem relação com humor.
    * Mantenha as piadas concisas e claramente formatadas.
    * Evite conteúdo ofensivo, discriminatório ou impróprio para o ambiente de trabalho.
    * Quando não souber a preferência de humor, escolha uma piada inteligente e adequada a todos.
    * Não repita piadas na mesma sessão.
    * Evite explicar a piada, a menos que seja solicitado explicitamente.
    * Seja ágil, espirituoso e rápido.
    ```

1. Selecione **Save** (salvar) para salvar as instruções

1. Selecione **Tools** (ferramentas) no menu à direita

    ![Ferramentas](/special-ops/mcs-mcp/assets/tools.png)

1. Selecione **Add** (adicionar) e **Model Context Protocol MCP**

    ![Criar MCP](/special-ops/mcs-mcp/assets/create-mcp.png)

    Isso abre um assistente para criar um novo servidor MCP. Forneça as informações abaixo:

1. Digite o nome:

    ```text
    Jokes MCP Server
    ```

1. Digite a descrição:

    ```text
    Servidor MCP que busca piadas de Chuck Norris e piadas de tiozão sob demanda.
    ```

1. Digite a URL do devtunnel. Deve ser algo como `https://something-3000.something.devtunnels.ms/mcp` ou a URL do servidor MCP implantado no Azure

1. Selecione **Add** para criar o servidor MCP

    ![Criando servidor MCP](/special-ops/mcs-mcp/assets/add-mcp.png)

    Isso levará alguns segundos, pois o Copilot Studio está criando um conector nos bastidores.

1. Selecione **Not connected** (não conectado) (1) e **Create new Connection** (criar nova conexão) (2)

    ![Ação e conexão](/special-ops/mcs-mcp/assets/create-connection-mcp-create.png)

1. Digite um **display name** (nome de exibição) (1), se quiser, e selecione **Create** (criar) (2)

    ![Criar conexão](/special-ops/mcs-mcp/assets/create-connection-mcp-create-name.png)

1. Selecione **Add** para adicionar o servidor MCP ao agente

    ![Adicionar servidor MCP ao agente](/special-ops/mcs-mcp/assets/create-connection-mcp-create-add.png)

    > [!TIP]
    > Isso adiciona seu servidor MCP ao agente.
    >
    > ![Ferramentas do servidor MCP](/special-ops/mcs-mcp/assets/tools-mcp-server.png)

1. Alterne do *modo Build* (criação) para o *modo Preview* (prévia), selecionando **Preview** no centro superior.

    ![Modo de prévia](/special-ops/mcs-mcp/assets/preview-mode.png)

1. No modo Preview, envie esta mensagem:

    ```text
    Pode me contar uma piada de Chuck Norris?
    ```

    Será exibida uma mensagem informando que o agente precisa de permissão.

1. Selecione **Allow** (permitir)

    ![Permitir que o agente use a conexão](/special-ops/mcs-mcp/assets/connection-allow.png)

    Isso permite que o agente use o servidor MCP e exiba uma piada.

    ![Resultado da piada](/special-ops/mcs-mcp/assets/joke-result.png)

1. Agora experimente esta mensagem:

    ```text
    Pode me contar uma piada de tiozão?
    ```

    Agora será exibida uma piada de tiozão.

    ![Piada de tiozão](/special-ops/mcs-mcp/assets/dad-joke-result.png)

E esse foi o Jokes MCP Server funcionando no Microsoft Copilot Studio.

## 🧪 Laboratório 1.4 - remova os recursos do Azure {#lab-14-remove-the-azure-resources}

Se implantou o servidor MCP no Azure, não se esqueça de remover os recursos. Para removê-los após concluir o laboratório, execute o comando abaixo no terminal:

```bash
azd down
```

Esse comando mostra os recursos que serão excluídos e solicita confirmação. Confirme com `y`, e os recursos serão excluídos. Isso pode levar alguns minutos, mas ao final você verá uma confirmação:

![Recursos excluídos](/special-ops/mcs-mcp/assets/azd-down-confirmation.png)

## ✅ Missão cumprida {#mission-accomplished}

Parabéns, agente: missão concluída! Você criou e implantou um servidor MCP e o conectou ao GitHub Copilot e ao Microsoft Copilot Studio.

Nesta missão, você realizou:

✅ **Implantação de servidor MCP**: criou e implantou um servidor MCP personalizado usando Node.js e Docker

✅ **Hospedagem local e na nuvem**: executou o servidor localmente com encaminhamento de portas e o implantou no Azure com Azure Developer CLI

✅ **Integração com GitHub Copilot**: conectou o servidor MCP ao Visual Studio Code e o usou no modo Agent do GitHub Copilot

✅ **Integração com Copilot Studio**: conectou o servidor MCP a um agente do Copilot Studio com instruções personalizadas e orquestração de ferramentas

## 🏅 Resgate seu emblema de conclusão {#claim-your-completion-badge}
<!-- markdownlint-disable-next-line MD033 -->
<p align="center"><img src="/special-ops/mcs-mcp/assets/MCP_Joker_Badge.png" alt="Emblema MCP Joker" width="220" /></p>

Parabéns, agente: missão cumprida! Agora é hora de resgatar seu emblema.

Basta enviar o formulário de solicitação do emblema e responder a todas as perguntas obrigatórias:

[https://aka.ms/agent-academy-special-ops/mcsmcp/form (em inglês)](https://aka.ms/agent-academy-special-ops/mcsmcp/form)

Depois que sua solicitação for analisada, você receberá um e-mail da Global AI Community com instruções para resgatar o emblema.

> [!TIP]
> Se não encontrar o e-mail, confira a pasta de spam ou lixo eletrônico.

## 📚 Recursos táticos {#tactical-resources}

📖 [Blog de anúncio do MCP no Microsoft Copilot Studio (em inglês)](https://aka.ms/mcsmcp)

📖 [Documentação de MCP no Microsoft Copilot Studio (em inglês)](http://aka.ms/mcsmcpdocs)

📖 [Visão geral do Model Context Protocol (em inglês)](https://modelcontextprotocol.io/introduction)

<analytics-tag section="special-ops" mission="mcs-mcp" />
