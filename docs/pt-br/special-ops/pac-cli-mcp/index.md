---
tags:
  - mcp
  - pac-cli
difficulty: 3
time: 30
description: >-
  Conecte a Power Platform CLI ao GitHub Copilot usando MCP para emitir
  comandos em linguagem natural.
badge: /special-ops/pac-cli-mcp/assets/CommandLine_Badge.png
products:
  - github-copilot
  - visual-studio-code
  - power-platform
industries:
  - it
created-date: 2026-02-20
last-edited-date: 2026-08-10
---
# ⚡ Servidor MCP da Power Platform CLI {#power-platform-cli-mcp-server}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos reais da interface permanecem em inglês e são explicados em português.

<mission-meta />

<!-- markdownlint-disable-next-line MD033 -->
<p align="center"><img src="/special-ops/assets/CommandLine_Badge.png" alt="Emblema Command Line" width="220" /></p>

Boas-vindas, agente. Nesta missão, você conectará a Power Platform CLI ao **GitHub Copilot no Visual Studio Code** usando o **Model Context Protocol (MCP)**. Em vez de memorizar a sintaxe dos comandos, você solicitará operações da Power Platform em linguagem natural e revisará os comandos propostos pelo GitHub Copilot para ambientes, configurações do locatário e políticas de governança. 🎯

## 🎯 Objetivos da missão {#mission-objectives}

- Estabelecer o servidor MCP da Power Platform CLI como retransmissor de comandos no Visual Studio Code e GitHub Copilot
- Implantar operações em linguagem natural com IA em todo o locatário da Power Platform
- Fazer reconhecimento da configuração do locatário e extrair informações estratégicas de governança
- Aplicar boas práticas de governança de nível corporativo em toda a organização

## ⚙️ Pré-requisitos {#prerequisites}

- Acesso de administrador da Power Platform
- [Visual Studio Code](https://code.visualstudio.com/)
- A [extensão GitHub Copilot (em inglês)](https://marketplace.visualstudio.com/items?itemName=GitHub.copilot) e uma assinatura ativa do GitHub Copilot

> [!NOTE]
> Esta missão usa o GitHub Copilot no Visual Studio Code como cliente MCP. Ela não cria um agente do Microsoft Copilot Studio, portanto nenhum harness do Copilot Studio se aplica.

## ❓ O que é a Microsoft Power Platform CLI? {#what-is-microsoft-power-platform-cli}

A Microsoft Power Platform CLI é uma interface de linha de comando que ajuda desenvolvedores e ISVs a gerenciar e automatizar operações na Microsoft Power Platform. Você pode usá-la para tarefas relacionadas a:

- **Ciclo de vida de ambientes** - Criar, gerenciar e configurar ambientes da Power Platform
- **Autenticação** - Tratar conexões seguras e perfis de autenticação para vários locatários
- **Ambientes do Microsoft Dataverse** - Trabalhar com dados, tabelas e configurações
- **Pacotes de soluções** - Importar, exportar e gerenciar soluções da Power Platform
- **Power Pages** - Configurar e implantar sites do Power Pages
- **Componentes de código** - Criar e gerenciar controles personalizados do Power Apps Component Framework (PCF)
- **E muito mais** - Recursos adicionais para desenvolvimento abrangente na Power Platform

A CLI oferece uma interface consistente no Windows — uma ferramenta essencial no arsenal de todo agente da Power Platform.

## 🧪 Laboratório 1.1 - instale a Power Platform CLI {#lab-1-1-install-the-power-platform-cli}

Hora de se equipar. A instalação como ferramenta .NET permite implantar comandos da Power Platform CLI nos shells PowerShell e CMD no Windows.

### ✅ Pré-requisitos de instalação {#installation-prerequisites}

Antes de se armar com a Power Platform CLI, confirme que você tem:

- **.NET 10.0 ou posterior (preferencialmente a versão mais recente)** instalado ([Baixar .NET](https://dotnet.microsoft.com/download))
- Uma **conexão com a internet** para baixar o pacote NuGet

### 🚀 Etapas de instalação {#installation-steps}

Há algumas formas de usar o servidor MCP da Power Platform CLI:

- Instale a CLI globalmente no sistema para executar comandos `pac` de qualquer diretório no prompt de comando ou PowerShell
- Como alternativa, execute o servidor MCP diretamente, sem instalação global, usando `dnx`. Porém, para a experiência operacional completa, recomendamos a instalação global.

1. **Implante a CLI globalmente** usando o comando de instalação de ferramenta .NET:

   ```bash
   dotnet tool install --global Microsoft.PowerApps.CLI.Tool
   ```

1. **Confirme a implantação** verificando a versão:

   ```bash
   pac
   ```

   Você deverá ver uma saída semelhante a:

   ```text
   Microsoft PowerPlatform CLI
   Version: 2.4.1+g3799f3e (.NET 10.0.0)
   ```

### 🔧 Gerencie seu arsenal {#managing-your-arsenal}

**Atualize para a versão mais recente:**

```bash
dotnet tool update --global Microsoft.PowerApps.CLI.Tool
```

**Desinstale se necessário:**

```bash
dotnet tool uninstall --global Microsoft.PowerApps.CLI.Tool
```

### 📁 Locais dos arquivos {#file-locations}

O executável da Power Platform CLI é implantado em:

- `%USERPROFILE%\.dotnet\tools`

Esse local é adicionado automaticamente ao PATH do sistema, permitindo executar comandos `pac` de qualquer diretório.

## 🧪 Laboratório 2.1 - configure o servidor MCP da Power Platform CLI {#lab-2-1-configure-the-power-platform-cli-mcp-server}

Aqui as coisas ficam interessantes, agente. A Power Platform CLI (versão 1.44+) inclui um **servidor Model Context Protocol (MCP)** integrado — seu canal direto entre assistentes de IA e ambientes da Power Platform. Essa integração permite emitir ordens em linguagem natural em ferramentas de IA compatíveis, como VS Code Copilot, Visual Studio e outros aplicativos compatíveis com MCP.

### 🚀 O que é integração MCP? {#what-is-mcp-integration}

O servidor MCP expõe comandos da Power Platform CLI como ferramentas que assistentes de IA podem invocar em seu nome. Em vez de memorizar a sintaxe confidencial da CLI, descreva os objetivos da missão em linguagem natural e a IA executará os comandos apropriados.

**Principais benefícios:**

- **Interface em linguagem natural** - Emita comandos em linguagem comum em vez de lembrar a sintaxe confidencial da CLI
- **Seleção inteligente de comandos** - Seu assistente de IA seleciona os comandos certos com base na sua intenção
- **Assistência contextual** - Obtenha suporte operacional sem sair do centro de comando
- **Acesso seletivo a ferramentas** - Controle quais comandos da CLI são expostos para segurança operacional

### 📋 Operações com suporte {#supported-operations}

O servidor MCP atualmente oferece suporte a **mais de 20 comandos da Power Platform CLI**:

- **Gerenciamento de ambientes** - Listar, criar e gerenciar ambientes da Power Platform
- **Operações de soluções** - Importar, exportar e empacotar soluções
- **Autenticação** - Tratar perfis de autenticação e conexões de locatários
- **Operações do Dataverse** - Trabalhar com tabelas, dados e configurações
- **Power Pages** - Gerenciar implantações e configurações de sites
- **Gerenciamento de componentes** - Tratar controles PCF e outros componentes

### ⚙️ Configure o PAC CLI MCP {#setting-up-pac-cli-mcp}

#### Estabeleça a conexão MCP no Visual Studio Code {#establish-the-mcp-connection-in-visual-studio-code}

Para conectar o servidor MCP da Power Platform CLI ao Visual Studio Code:

1. Abra a paleta de comandos do Visual Studio Code (`ctrl` + `shift` + `P` no Windows/Linux ou `cmd` + `shift` + `P` no Mac)
1. Pesquise “MCP” e selecione `MCP: Add Server` (adicionar servidor)
1. Selecione `Command (stdio)` (comando)
1. Cole este comando:

    ```text
    pac copilot mcp --run
    ```

1. Dê ao servidor um nome como:

    ```text
    Power Platform CLI MCP
    ```

Isso deverá adicionar o servidor MCP à configuração MCP do Visual Studio Code. Ele também deverá estar em execução. Caso contrário, ative-o. Nenhum recurso inativo nesta missão.

![Power Platform CLI MCP em execução no Visual Studio Code](/special-ops/pac-cli-mcp/assets/powerplatform-cli-mcp-added-vs-code.png)

### 🛡️ Segurança e seleção de ferramentas {#security-and-tool-selection}

A segurança operacional é fundamental. A integração MCP permite **habilitar seletivamente** comandos específicos da CLI, dando controle total sobre as operações que a IA pode executar. Isso mantém o perímetro protegido ao limitar o acesso às ferramentas necessárias à missão.

**Boas práticas:**

- Habilite apenas os comandos exigidos pela missão
- Revise as permissões das ferramentas antes de conceder acesso — confie, mas verifique
- Use configurações específicas de ambiente para operações diferentes
- Monitore os logs do servidor MCP para todos os comandos executados

### 🔧 Solução de problemas {#troubleshooting}

Se algo der errado, aqui está seu manual de campo:

**Problemas comuns:**

1. **Servidor MCP não encontrado**
   - Verifique o caminho de `pac-mcp.exe` usando `pac copilot mcp`
   - Confirme que a Power Platform CLI versão 1.44+ está instalada

1. **Erros de autenticação**
   - Execute `pac auth list` para verificar seus perfis de autenticação
   - Configure a autenticação usando `pac auth create`, se necessário

1. **Avisos de acesso a ferramentas**
   - Confira a janela Output (saída) no VS Code para mensagens relacionadas ao MCP
   - Verifique as permissões das ferramentas na configuração do servidor MCP

## 🧪 Laboratório 3.1 - obtenha orientações sobre boas práticas para configurações do locatário {#lab-3-1-get-advice-about-best-practices-for-tenant-settings}

Hora de ir mais fundo, agente. As configurações do locatário são a base da postura de segurança da Power Platform na organização. Nesta missão, você usará Visual Studio Code e GitHub Copilot com o servidor MCP da Power Platform CLI para fazer reconhecimento do locatário e obter informações estratégicas de governança.

### ✅ Pré-requisitos {#lab-prerequisites}

Antes de ir a campo, confirme que estes recursos estão instalados e configurados:

#### Equipamento necessário {#required-equipment}

- **Power Platform CLI (versão 1.44+)** - Siga as etapas de implantação na seção [Instale a Power Platform CLI como ferramenta .NET](#lab-1-1-install-the-power-platform-cli) acima
- **Visual Studio Code** - Baixe em [code.visualstudio.com](https://code.visualstudio.com/)
- **Extensão GitHub Copilot** - Instale pelo marketplace de extensões do VS Code

#### Configuração da autenticação {#authentication-setup}

- **Perfil de autenticação da Power Platform** - Estabeleça uma conexão segura usando `pac auth create` para se conectar ao locatário da Power Platform
- **Permissões de administrador** - Confirme que suas credenciais têm privilégios de administrador da Power Platform para visualizar e modificar configurações do locatário

#### Configuração MCP {#mcp-configuration}

- **Servidor MCP da Power Platform CLI** - Siga as instruções completas na seção [⚙️ Configure o PAC CLI MCP](#setting-up-pac-cli-mcp) acima para:
  - Localizar o caminho do executável `pac-mcp.exe`
  - Conectar o servidor MCP ao Visual Studio Code
  - Verificar se o servidor está ativo e operacional

#### Etapas de verificação {#verification-steps}

1. **Verifique a implantação da Power Platform CLI:**

   ```bash
   pac --version
   ```

1. **Confira o status de autenticação:**

   ```bash
   pac auth list
   ```

1. **Confirme o local do servidor MCP:**

   ```bash
   pac copilot mcp
   ```

1. **Teste seu centro de comando:**
   - Abra o VS Code
   - Confira se o servidor MCP da Power Platform CLI aparece na configuração MCP
   - Confirme que o GitHub Copilot está ativo e pronto

Com todos os recursos prontos, você pode usar comandos em linguagem natural para gerenciar as configurações do locatário da Power Platform.

Gerenciar configurações do locatário pela Power Platform CLI oferece várias vantagens táticas sobre usar apenas o Power Platform Admin Center:

### 🎯 Vantagens táticas do gerenciamento de configurações do locatário pela CLI {#tactical-advantages-of-cli-based-tenant-settings-management}

Estas são as principais vantagens de gerenciar configurações do locatário pela CLI em vez do centro de administração. Cada vantagem demonstra como a CLI fortalece sua capacidade operacional.

#### Acesso abrangente às configurações {#comprehensive-settings-access}

O Power Platform Admin Center não expõe todas as configurações disponíveis do locatário em sua interface. Com `pac admin list-tenant-settings`, você acessa o conjunto completo — incluindo configurações confidenciais que não são visíveis no portal.

#### Operações em massa {#bulk-operations}

Em vez de clicar manualmente em dezenas de configurações no centro de administração, a CLI permite atualizar várias configurações de uma vez. Isso é essencial ao configurar novos locatários, padronizar configurações em vários ambientes ou implantar mudanças de política em toda a organização.

#### Controle de versão e documentação {#version-control-documentation}

Ao baixar configurações do locatário para arquivos JSON usando `pac admin list-tenant-settings --settings-file`, você pode:

- Rastrear alterações ao longo do tempo com sistemas de controle de versão como Git
- Manter instantâneos de configuração para auditorias de conformidade
- Documentar a configuração do locatário como código
- Comparar configurações entre ambientes ou momentos diferentes

#### Automação e integração DevOps {#automation-devops-integration}

Comandos da CLI podem ser integrados a pipelines automatizados de implantação, permitindo:

- Aplicar configurações consistentes do locatário em desenvolvimento, homologação e produção
- Incluir configurações do locatário na estratégia de infraestrutura como código
- Automatizar verificações de conformidade e aplicação de políticas
- Eliminar erros humanos no gerenciamento de configurações

#### Recuperação de desastre {#disaster-recovery}

Ter as configurações do locatário documentadas em JSON oferece uma alternativa confiável que pode ser restaurada rapidamente se algo der errado — garantindo continuidade operacional e minimizando a indisponibilidade.

### 🤖 Traga o assistente de IA {#bringing-in-the-ai-handler}

O servidor MCP da Power Platform CLI transforma o gerenciamento de configurações do locatário, eliminando a necessidade de memorizar sintaxes complexas e combinações de parâmetros. Em vez de lembrar comandos como `pac admin list-tenant-settings --settings-file "config.json"` ou tentar recordar quais parâmetros controlam as políticas de criação de ambientes, diga ao assistente o que precisa fazer.

#### Exemplo 1: reconhecimento — visualize as configurações atuais do locatário {#example-1-recon-—-viewing-current-tenant-settings}

Em vez de lembrar a sintaxe exata da CLI para extrair configurações, solicite diretamente as informações:

```text
Mostre as configurações atuais do locatário para criação de ambientes de avaliação
```

Isso gerará uma saída como esta:

![Mostrar configuração de criação de ambiente de avaliação](/special-ops/pac-cli-mcp/assets/show-trial-env-creation-setting.png)

#### Exemplo 2: execução — atualize as configurações do locatário {#example-2-execution-—-updating-tenant-settings}

Em vez de procurar os parâmetros corretos de restrição de criação de ambientes, descreva a alteração de política:

```text
Atualize meu locatário para restringir a criação de ambientes de desenvolvedor apenas a administradores
```

Isso gerará uma saída como esta:

![Restringir criação de ambientes de desenvolvedor a administradores](/special-ops/pac-cli-mcp/assets/restrict-developer-environments-to-admins-only.png)

O GitHub Copilot executará os comandos apropriados da CLI em seu nome — tornando a administração da Power Platform acessível a agentes que talvez não dominem interfaces de linha de comando, sem perder o poder dessas ferramentas.

### 💡 Obtenha orientações estratégicas sobre configurações do locatário {#get-strategic-advice-on-tenant-settings}

Embora atualizar configurações individuais seja útil para aprender, o verdadeiro poder de combinar Power Platform CLI e IA aparece quando você precisa desenvolver estratégias abrangentes de governança para sua organização ou clientes. Em vez de pesquisar manualmente boas práticas em dezenas de fontes, use a IA para analisar a configuração atual do locatário e produzir um roteiro estratégico.

Peça ao GitHub Copilot um plano de batalha detalhado para aplicar boas práticas da Power Platform na organização. Ele pode analisar as configurações atuais, identificar vulnerabilidades e oferecer um plano de implementação em fases para as próximas semanas e meses. Essa abordagem transforma o gerenciamento de correções reativas em uma estratégia proativa de governança.

Experimente este prompt e veja seu assistente trabalhar:

```text
Analise as configurações atuais do meu locatário da Power Platform e forneça um plano estratégico de melhoria da governança. Inclua:

1. Uma avaliação da configuração atual do locatário em relação às boas práticas recomendadas pela Microsoft
2. Uma lista priorizada de configurações a atualizar para melhorar segurança, governança e experiência do usuário
3. Um roteiro de implementação em fases para os próximos 3 a 6 meses com:
   - Níveis de prioridade (Crítica/Alta/Média/Baixa) para cada alteração
   - Avaliação de risco e impacto nos negócios de cada configuração
   - Sequência de implementação recomendada
   - Considerações de comunicação para as partes interessadas
4. Comandos específicos da CLI para implementar cada alteração recomendada
5. Pontos-chave de monitoramento após a implementação

Concentre-se em governança corporativa, conformidade de segurança e otimização da produtividade dos desenvolvedores. Forneça o plano como orientação estruturada, sem criar arquivos nem executar comandos.
```

### 📊 Relatório de campo: resultados da análise do locatário {#field-report-tenant-analysis-results}

Quando executamos esse prompt abrangente em um locatário real da Power Platform, o GitHub Copilot gerou um plano estratégico detalhado de melhoria da governança. O relatório completo foi salvo como documento Markdown para consulta: **[Veja o plano de governança da Power Platform](/pt-br/special-ops/pac-cli-mcp/power-platform-plan/)**.

Esse relatório demonstra o valor operacional de combinar Power Platform CLI e assistência de IA:

- **Reconhecimento completo**: análise completa de 16 ambientes e dezenas de configurações do locatário
- **Alvos priorizados**: alterações de prioridade crítica, alta, média e baixa com prazos específicos
- **Roteiro de implementação**: campanha de 4 fases ao longo de 3 a 6 meses com planos de comunicação para as partes interessadas
- **Comandos prontos para executar**: comandos específicos da CLI para cada alteração recomendada
- **Estratégia de monitoramento**: KPIs, métricas de sucesso e acompanhamento contínuo da governança

> [!WARNING]
> Embora o plano gerado possa exigir refinamento e validação segundo os requisitos da sua organização, ele oferece uma base tática que normalmente exigiria horas de pesquisa, revisão de documentação e planejamento estratégico. Isso demonstra como a IA pode reduzir o planejamento de governança de dias para minutos.

## ✅ Missão cumprida {#mission-accomplished}

Parabéns, agente: missão concluída! Você estabeleceu um canal de comando seguro entre a Power Platform CLI e o GitHub Copilot usando o Model Context Protocol.

Nesta missão, você realizou:

✅ **Implantação da CLI**: instalou e configurou a Power Platform CLI como ferramenta global .NET

✅ **Integração MCP**: conectou o servidor MCP da Power Platform CLI ao Visual Studio Code para operações em linguagem natural

✅ **Reconhecimento do locatário**: usou comandos com IA para analisar configurações do locatário e dos ambientes

✅ **Estratégia de governança**: usou IA para gerar planos abrangentes de melhoria da governança a partir de dados reais do locatário

## 🏅 Resgate seu emblema de conclusão {#claim-your-completion-badge}

<!-- markdownlint-disable-next-line MD033 -->
<p align="center"><img src="/special-ops/pac-cli-mcp/assets/CommandLine_Badge.png" alt="Emblema Command Line" width="220" /></p>

Parabéns, agente: missão cumprida! Agora é hora de resgatar seu emblema.

Basta enviar o formulário de solicitação do emblema e responder a todas as perguntas obrigatórias:

[https://aka.ms/agent-academy-special-ops/cli-mcp/form (em inglês)](https://aka.ms/agent-academy-special-ops/cli-mcp/form)

Depois que sua solicitação for analisada, você receberá um e-mail da Global AI Community com instruções para resgatar o emblema.

> [!TIP]
> Se não encontrar o e-mail, confira a pasta de spam ou lixo eletrônico.

## 📚 Recursos táticos {#tactical-resources}

🧪 [Exemplo de plano de governança da Power Platform](/pt-br/special-ops/pac-cli-mcp/power-platform-plan/) — Relatório de campo: plano estratégico de melhoria da governança gerado por IA

📖 [Adicione um servidor MCP no Visual Studio Code (em inglês)](https://code.visualstudio.com/docs/copilot/customization/mcp-servers)

📖 [Documentação da Power Platform CLI (em inglês)](https://learn.microsoft.com/power-platform/developer/cli/introduction)

📖 [Discussão no GitHub: prévia do PAC CLI MCP (em inglês)](https://github.com/microsoft/powerplatform-build-tools/discussions/1182)

<analytics-tag section="special-ops" mission="pac-cli-mcp" />
