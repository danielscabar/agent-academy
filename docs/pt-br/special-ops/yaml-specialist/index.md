---
tags:
  - yaml
difficulty: 3
time: 60
harness: standard
description: >-
  Crie e amplie agentes do Copilot Studio inteiramente no VS Code usando a
  linguagem YAML de definição de agentes.
badge: /special-ops/assets/YAML_Specialist_Badge.png
products:
  - copilot-studio
  - visual-studio-code
  - github-copilot
industries:
  - it
created-date: 2026-03-30
last-edited-date: 2026-08-10
---

# 🧬 YAML Specialist {#yaml-specialist}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos reais da interface permanecem em inglês e são explicados em português.

<mission-meta />

<!-- markdownlint-disable-next-line MD033 -->
<p align="center"><img src="/special-ops/assets/YAML_Specialist_Badge.png" alt="Emblema YAML Specialist" width="220" /></p>

Boas-vindas, agente. Sua missão — se decidir aceitá-la — é se tornar um **YAML Specialist**: um agente que cria e amplia agentes do Microsoft Copilot Studio inteiramente no Visual Studio Code usando a linguagem YAML de definição de agentes do Copilot Studio. Você clonará agentes, escreverá tópicos em YAML puro, conectará fontes de conhecimento e enviará alterações à nuvem. Com o GitHub Copilot no VS Code como assistente de desenvolvimento, você iterará mais rápido que na interface web.

> [!IMPORTANT] Esta missão usa o harness padrão
> As capturas e etapas da interface web do Copilot Studio usam o **harness padrão**. Se sua tela for diferente, desative **New Experience** no canto superior direito antes de continuar. O GitHub Copilot é usado separadamente como ferramenta de desenvolvimento no Visual Studio Code; ele não é o harness do Copilot Studio nesta missão.

## 🎯 Objetivos da missão {#mission-objectives}

- Configurar a extensão Copilot Studio para VS Code e clonar um agente para a máquina local
- Entender a estrutura dos arquivos YAML de definição — tópicos, ações, gatilhos e conhecimento
- Escrever e editar tópicos YAML manualmente com validação IntelliSense
- Usar o modo Agent do GitHub Copilot com Skills especializadas para gerar e refinar YAML de agentes
- Sincronizar alterações locais com o Copilot Studio e testar o agente na nuvem

## ⚙️ Pré-requisitos {#prerequisites}

Esta missão pressupõe que você concluiu o [curso Operative (em inglês)](/operative/) e tem um ambiente funcional do Copilot Studio. Além disso, instale:

- **Visual Studio Code** - Baixe e instale de [code.visualstudio.com](https://code.visualstudio.com/). Escolha o instalador do seu sistema operacional (Windows, macOS ou Linux).
- **Node.js (LTS)** - Exigido pela extensão Copilot Studio para VS Code. Baixe de [nodejs.org](https://nodejs.org/). Escolha **LTS**. Verifique com `node --version` no terminal.
- Uma [assinatura do GitHub Copilot (em inglês)](https://docs.github.com/en/copilot/about-github-copilot/subscription-plans-for-github-copilot) para os exercícios de Visual Studio Code e CLI. O plano gratuito basta se ainda houver solicitações na cota mensal.

> [!TIP]
> Se já tem VS Code, pode instalar as extensões GitHub Copilot e Copilot Studio durante os laboratórios, que orientam cada instalação passo a passo.

## ❓ O que é a criação em YAML para Copilot Studio? {#what-is-yaml-authoring-for-copilot-studio}

> [!INFO] O que é YAML?
> YAML é um formato de texto simples para armazenar informações estruturadas. Pense em um esquema bem organizado: em vez de chaves ou sinais de maior e menor, usa **indentação** (espaços) para mostrar o aninhamento. Isso facilita a leitura mesmo para quem nunca o viu. Por exemplo:
>
> ```yaml
> name: Travel Agent
> language: English
> settings:
>   greeting: Hello! How can I help you travel safely?
>   topics:
>     - safety-tips
>     - cultural-advice
> ```
>
> Observe como `settings` está indentado sob o nível principal, e `greeting` e `topics` ainda mais dentro dele. É basicamente isso: **nomes à esquerda, valores à direita, separados por dois-pontos, com indentação mostrando a estrutura**. Arquivos YAML usam `.yaml` ou `.yml`. No Copilot Studio, cada parte do agente — tópicos, ferramentas, gatilhos e configurações — fica em arquivos YAML.

Todo agente do Copilot Studio tem uma definição: arquivos YAML que descrevem sua personalidade, tópicos, ferramentas, fontes de conhecimento e gatilhos. Ao criar um agente na interface web, você edita esses arquivos nos bastidores. A tela web oferece uma representação visual, mas a **fonte de verdade** é sempre YAML.

> [!TIP]
> Você pode ver o YAML de qualquer tópico ou ferramenta na própria tela web. Abra um tópico e selecione **Open code editor** (abrir editor de código) na barra. É uma ótima forma de aprender o esquema antes de migrar ao VS Code.

A extensão Copilot Studio para Visual Studio Code dá acesso direto aos arquivos de definição. Você pode:

- **Clonar** um agente da nuvem para o sistema de arquivos local
- **Editar** tópicos, instruções, conhecimento e ferramentas em YAML estruturado com IntelliSense
- **Aplicar** alterações à nuvem para teste
- **Controlar versões** das definições com Git

É assim que desenvolvedores profissionais de agentes trabalham: tratando definições como código, colaborando por pull requests e iterando rapidamente com assistência de IA.

## 🆚 Interface web versus criação em YAML: quando usar cada uma {#🆚-web-ui-vs-yaml-authoring-when-to-use-each}

| Aspecto | Interface web (Copilot Studio) | Criação em YAML (VS Code) |
| --- | --- | --- |
| **Melhor para** | Exploração visual, prototipagem rápida | Desenvolvimento em escala, colaboração em equipe |
| **Velocidade de edição** | Apontar e selecionar, um nó por vez | Pesquisa em texto completo, edições em massa entre arquivos |
| **Assistência de IA** | Copilot na tela | Modo Agent do GitHub Copilot com Skills especializadas |
| **Colaboração** | Um autor por tópico de cada vez | Vários desenvolvedores via branches Git |
| **Teste** | Painel de teste integrado | Aplicar alterações e testar no Copilot Studio |
| **Curva de aprendizagem** | Baixa — visual e guiada | Média — exige familiaridade com YAML e VS Code |

> [!TIP]
> Você não precisa escolher só uma. Muitas equipes usam a web para protótipos e passam a YAML no desenvolvimento de produção. Alterações na web podem ser baixadas com **Get** (obter), e alterações YAML locais enviadas com **Apply** (aplicar).

## 📁 A estrutura dos arquivos de definição do agente {#the-agent-definition-file-structure}

Ao clonar um agente, a extensão cria um diretório estruturado na máquina. É importante entender essa estrutura:

```text
my-agent/
├── actions/                  # Connectors
│   ├── DevOpsAction.mcs.yml  
│   └── GetItems.mcs.yml      
├── knowledge/files/               # Knowledge sources
│   ├── source1.mcs.yml
│   └── source2.mcs.yml
├── topics/                   # Conversation topics
│   ├── greeting.mcs.yml
│   ├── help.mcs.yml
│   └── escalate.mcs.yml
├── variables/                # Global variable definitions
│   └── UserCountry.mcs.yml
├── workflows/                    # Agent tools and actions
│   └── GetDevOpsItems
│       ├── metadata.yaml
│       └── workflow.json
│   └── GetMeetings
│       ├── metadata.yaml
│       └── workflow.json
├── trigger/                 # Event triggers
│   └── welcometrigger.mcs.yml
├── agent.mcs.yml                 # Main agent definition
├── icon.png                      # Icon used for the agent, visible in test panel and in supported channels
├── settings.mcs.yml              # Configuration settings for the agent
└── connectionreferences.mcs.yml  # Connection References used by Connectors and other actions
```

**Arquivos importantes:**

| Arquivo / pasta | Propósito |
| --- | --- |
| `agent.mcs.yml` | Definição principal: nome, descrição, instruções e esquema |
| `topics/` | Cada `.mcs.yml` é um tópico com gatilhos, ações e lógica de conversa |
| `actions/` | Definições de ferramentas de conector — conectores, APIs REST, servidores MCP |
| `knowledge/files/` | Documentos de conhecimento carregados |
| `variables/` | Definições de variáveis globais usadas entre tópicos |
| `settings.mcs.yml` | Configurações de orquestração e do agente |
| `workflows/` | Fluxos do agente usados como ferramentas |
| `trigger/` | Gatilhos baseados em eventos (agendamentos, condições) |
| `connectionreferences.mcs.yml` | Referências de conexão usadas por conectores e outras ações |

## 🔧 Anatomia de um tópico YAML {#yaml-topic-anatomy}

Tópicos são os blocos de conversa do agente. Cada tópico é um `AdaptiveDialog` escrito em YAML. Veja um tópico simples de saudação:

```yaml
kind: AdaptiveDialog
beginDialog:
  kind: OnConversationStart
  id: main
  actions:
    - kind: SendActivity
      id: sendMessage_greeting
      activity:
        text:
          - Hello, I'm {System.Bot.Name}. How can I help?
        speak:
          - Hello and thank you for calling {System.Bot.Name}.
```

**Elementos YAML principais:**

- **`kind`** - Tipo do nó (`AdaptiveDialog`, `SendActivity`, `Question`, `ConditionGroup` etc.)
- **`id`** - Identificador exclusivo de cada nó
- **`actions`** - Lista ordenada de etapas executadas pelo tópico
- **`variable`** - Atribuição de variável com sintaxe `init:Topic.VariableName`
- **`entity`** - Tipo de entidade de nós de pergunta (por exemplo, `BooleanPrebuiltEntity`, `StringPrebuiltEntity`)
- **`condition`** - Expressões Power Fx para lógica condicional (prefixadas com `=`)

### Perguntas e variáveis {#questions-and-variables}

```yaml
- kind: Question
  id: question_askName
  alwaysPrompt: true
  variable: init:Topic.UserName
  prompt: What is your name?
  entity: StringPrebuiltEntity
```

### Lógica condicional com Power Fx {#conditional-logic-with-power-fx}

```yaml
- kind: ConditionGroup
  id: condition_checkResponse
  conditions:
    - id: condition_yes
      condition: =Topic.Continue = true
      actions:
        - kind: SendActivity
          id: sendMessage_continue
          activity: Go ahead. I'm listening.
    - id: condition_no
      condition: =Topic.Continue = false
      actions:
        - kind: SendActivity
          id: sendMessage_goodbye
          activity: Goodbye! Have a great day.
```

> [!NOTE]
> Expressões Power Fx em condições devem começar com `=`. Isso informa ao analisador YAML que o valor é uma expressão, não uma string literal.

### Tipos de gatilho de tópico {#topic-trigger-types}

Tópicos usam tipos de gatilho diferentes conforme o momento de ativação:

- **`OnConversationStart`** - Dispara automaticamente uma vez no início da conversa. Usado para saudações.
- **`OnRecognizedIntent`** - Dispara quando o usuário diz algo correspondente a uma frase de gatilho.
- **`OnActivity`** - Dispara em tipos específicos de atividade (por exemplo, `Message`). Pode incluir `condition` com uma expressão Power Fx para controlar a ativação. Útil para tópicos que devem executar a cada mensagem, mas somente sob certas condições.

> [!TIP]
> Use `OnActivity` com `condition` quando precisar ativar um tópico pelo estado em tempo de execução (como uma variável global), não pelo que o usuário disse.

## 🧪 Laboratório 1.1 - configure e clone seu agente {#lab-1-1-set-up-and-clone-your-agent}

Nesta seção, você criará um Travel Agent no Copilot Studio e o clonará localmente usando a extensão do VS Code.

### Laboratório 1.1: crie uma solução e um agente no Copilot Studio {#lab-1-1-create-a-solution-and-agent-in-copilot-studio}

Primeiro, crie uma solução dedicada e um Travel Agent em branco. Assim terá um agente real para trabalhar durante a missão.

1. Acesse o [Copilot Studio](https://copilotstudio.microsoft.com)

1. Confira seu **ambiente** no seletor do canto superior direito. Para alterá-lo, selecione o nome e escolha o ambiente de desenvolvedor ou sandbox.

1. Selecione **...** na navegação à esquerda e **Solutions** (soluções)  
    ![Menu Solutions na navegação à esquerda](/special-ops/yaml-specialist/assets/select-solution.png)

1. Selecione **New Solution** (nova solução)

1. Configure a solução assim:

    | Configuração | Valor |
    | --- | --- |
    | Display Name (nome de exibição) | `Travel Agent` |
    | Publisher (publicador) | Selecione **New publisher** (novo publicador) |

1. Configure o novo publicador:

    | Configuração | Valor |
    | --- | --- |
    | Display Name | `Travel Agent` |
    | Name (nome) | `TravelAgent` |
    | Prefix (prefixo) | `ta` |

1. Selecione **Save** (salvar) na caixa do publicador

1. Marque **Set as your preferred solution** (definir como solução preferida)

1. Selecione **Create** (criar)  
    ![Nova solução com configurações Travel Agent](/special-ops/yaml-specialist/assets/new-solution.png)

1. Volte ao Copilot Studio selecionando o logotipo **Copilot Studio** no canto superior esquerdo

1. Selecione **Agents** (agentes) à esquerda

1. Selecione **+ Create blank agent** (criar agente em branco) e **Advanced Create** (criação avançada) na parte inferior  
     ![Criação avançada](/special-ops/yaml-specialist/assets/advanced-create.png)

1. Configure o agente assim:

     | Configuração | Valor |
     | --- | --- |
     | Language (idioma) | `English (United States)` |
     | Solution (solução) | `Travel Agent` |
     | Schema name (nome do esquema) | `ta_travelagent` |

1. Selecione **Confirm and create** (confirmar e criar)  
     ![Confirmar e criar agente](/special-ops/yaml-specialist/assets/confirm-create.png)

1. Aguarde o provisionamento — uma barra verde exibe **Your agent has been provisioned** (seu agente foi provisionado)
     ![Provisionamento concluído](/special-ops/yaml-specialist/assets/agent-provisioned.png)

1. Selecione **Edit** (editar) em **Details** (detalhes) e altere o nome para `Travel Agent`

1. Selecione **Save**

1. Selecione **Edit** em **Instructions** (instruções) na página de visão geral

1. Insira:

     ```text
     Você é um assistente de viagens para funcionários da empresa. Ajude-os a se
     preparar para viagens de negócios com orientações específicas do destino,
     informações de segurança e dicas culturais. Seja sempre prestativo, conciso
     e profissional.
     ```

1. Selecione **Save**  
     ![Atualize nome e instruções](/special-ops/yaml-specialist/assets/agent-details.png)

### Laboratório 1.2: instale a extensão Copilot Studio para VS Code {#lab-1-2-install-the-copilot-studio-vs-code-extension}

Agora instale a extensão Copilot Studio para VS Code.

1. Abra o **Visual Studio Code** (baixe de [code.visualstudio.com](https://code.visualstudio.com/) se necessário)
1. Selecione **Extensions** (extensões) na barra de atividades à esquerda (ou `Ctrl+Shift+X`)
1. Pesquise **ms-copilotstudio.vscode-copilotstudio**
1. Localize a extensão publicada pela **Microsoft** e selecione **Install** (instalar)  
    ![Instale a extensão Copilot Studio](/special-ops/yaml-specialist/assets/install-copilot-studio-extension.png)
1. Aguarde a instalação. O VS Code pode pedir para recarregar.
1. Selecione **Copilot Studio** na barra de atividades
1. Selecione **Allow** (permitir) no pop-up “The extension 'Copilot Studio' wants to sign in using Microsoft” (a extensão quer entrar usando Microsoft)  
    ![Entre no Copilot Studio](/special-ops/yaml-specialist/assets/sign-in-copilot-studio.png)
1. Selecione a conta, insira credenciais e conclua a autenticação multifator
1. Volte ao VS Code — no painel **Copilot studio**, recolha **Getting Started** (introdução) e expanda **Agents**
1. Seus ambientes e agentes devem aparecer após um breve carregamento  
    ![Lista de ambientes](/special-ops/yaml-specialist/assets/environment-list.png)

> [!IMPORTANT]
> Você precisa de acesso de leitura e gravação no ambiente do Travel Agent. Se não o vir em Agents, confirme a conta e selecione o ambiente correto.

### Laboratório 1.3: clone o Travel Agent para sua máquina {#lab-1-3-clone-the-travel-agent-to-your-local-machine}

Clone o agente para uma pasta local para trabalhar diretamente com os arquivos YAML.

1. Selecione o **ambiente** desejado no menu suspenso

1. Localize **Travel Agent** (ou o nome escolhido) na lista

    > [!TIP]
    > A árvore de ambientes e agentes pode expirar durante o carregamento. Se a lista estiver vazia ou parar de carregar, selecione **Refresh** (atualizar) no topo de Agents e tente expandir novamente.

1. Clique com o botão direito no nome e selecione **Clone agent** (clonar agente)  
    ![Clonar agente](/special-ops/yaml-specialist/assets/clone-agent.png)

1. No seletor de arquivos, vá a uma pasta adequada (ou crie uma, como `travel-agent`)

1. Selecione **Select Folder** (selecionar pasta)

1. Aguarde a clonagem. Aparece uma notificação de progresso e depois **Agent Cloned successfully** (agente clonado com sucesso). O VS Code abre automaticamente a pasta.
    ![Clonando agente](/special-ops/yaml-specialist/assets/cloning-agent.png)

1. Verifique a estrutura no **Explorer** (explorador) do VS Code — deve haver `agent.mcs.yml`, `topics/` e outros arquivos de definição

> [!NOTE]
> A clonagem baixa toda a definição, incluindo tópicos, ações, conhecimento, fluxos, gatilhos e configuração. Esta é sua cópia local de trabalho. Alterações aqui não afetam o agente na nuvem até você usar **Apply** explicitamente.

### Laboratório 1.4: explore a definição do agente {#lab-1-4-explore-the-agent-definition}

Antes de alterar, examine o que foi clonado.

1. Abra `agent.mcs.yml` no Explorer — definição principal com nome, descrição e instruções  
    ![YAML do agente clonado](/special-ops/yaml-specialist/assets/agent-cloned.png)

1. Examine `topics/` — cada `.mcs.yml` representa um tópico de conversa

1. Abra um tópico existente e examine `kind`, `id` e `actions`

1. Abra `settings.mcs.yml` — contém configurações e orquestração

1. Pressione `Ctrl+Space` em qualquer YAML para ver sugestões IntelliSense da extensão

1. Pressione `Ctrl+Shift+M` para abrir **Problems** (problemas) — a extensão valida YAML em tempo real e sublinha erros em vermelho

> [!TIP]
> Use `Ctrl+F` para pesquisar na definição inteira do agente. É muito mais rápido que navegar entre tópicos na web, especialmente com dezenas de tópicos e ferramentas.

## 🧪 Laboratório 2.1 - habilite GitHub Copilot com Skills do Copilot Studio {#lab-2-1-enable-github-copilot-with-copilot-studio-skills}

O GitHub Copilot é um assistente poderoso de programação com IA, mas não conhece de fábrica o esquema YAML do Copilot Studio. Instalando **Skills de agente** especializadas, você lhe dá conhecimento profundo da linguagem — permitindo gerar tópicos, ações e configurações válidos sob demanda. Aqui você configurará GitHub Copilot CLI no VS Code e instalará as Skills do Copilot Studio.

### Laboratório 2.1: instale e abra GitHub Copilot CLI {#lab-2-1-install-and-open-github-copilot-cli}

1. Confirme uma [assinatura do GitHub Copilot (em inglês)](https://docs.github.com/en/copilot/about-github-copilot/subscription-plans-for-github-copilot). O **plano gratuito** (sem cartão) funciona — inclui modo Agent, Copilot CLI e 50 solicitações mensais de chat/agente. Esta missão usa aproximadamente 5 a 10, então a cota basta. Se já gastou a cota, aguarde a renovação ou migre ao [Copilot Pro (em inglês)](https://github.com/features/copilot/plans), com chat ilimitado usando GPT-5 mini e 300 solicitações premium. Estudantes e professores verificados têm Copilot Pro gratuito.

1. No VS Code, selecione **Extensions** (ou `Ctrl+Shift+X`), pesquise **github.copilot-chat** e selecione **Install** se necessário  
    ![Instale GitHub Copilot Chat](/special-ops/yaml-specialist/assets/install-github-copilot.png)

1. **Entre** no GitHub se solicitado

1. Abra um terminal (**Terminal** → **New Terminal**, novo terminal, ou `` Ctrl+` ``), selecione a seta **+** ao lado das guias e escolha **GitHub Copilot CLI**. Se a CLI ainda não estiver instalada, o VS Code solicitará a instalação; siga as instruções. Consulte [Instale GitHub Copilot na CLI (em inglês)](https://docs.github.com/en/copilot/github-copilot-in-the-cli/installing-github-copilot-in-the-cli).  
    ![Abra GitHub Copilot CLI](/special-ops/yaml-specialist/assets/open-cli.png)

1. Selecione o ícone de tela cheia do terminal para expandir GitHub Copilot CLI  
    ![Expanda GitHub Copilot CLI](/special-ops/yaml-specialist/assets/expand-cli.png)

### Laboratório 2.2: instale as Skills do Copilot Studio {#lab-2-2-install-the-copilot-studio-skills}

O repositório [skills-for-copilot-studio (em inglês)](https://github.com/microsoft/skills-for-copilot-studio) da Microsoft contém Skills especializadas que ensinam o GitHub Copilot a criar YAML válido do Copilot Studio. Elas cobrem criação e edição de tópicos, ações, fontes de conhecimento e variáveis globais.

1. No terminal **GitHub Copilot CLI** da seção 2.1, adicione o pacote do marketplace:

    ```text
    /plugin marketplace add microsoft/skills-for-copilot-studio
    ```

1. Instale as Skills:

    ```text
    /plugin install copilot-studio@skills-for-copilot-studio
    ```

1. Verifique com `/plugin list` no terminal — deve aparecer `copilot-studio@skills-for-copilot-studio`

> [!TIP]
> Consulte o [Guia de configuração (em inglês)](https://github.com/microsoft/skills-for-copilot-studio/blob/main/SETUP_GUIDE.md) para mais opções de clonagem, envio, teste e solução de problemas via comandos de barra.
> Você também pode abrir GitHub Copilot CLI fora do VS Code indo à pasta do projeto em qualquer terminal e executando `copilot`.

## 🧪 Laboratório 3.1 - crie um tópico ConversationInit com IA {#lab-3-1-build-a-conversationinit-topic-with-ai}

Você usará GitHub Copilot com as Skills do Copilot Studio para gerar um tópico `ConversationInit`. Ele detecta o país pelo fuso horário do usuário e personaliza a experiência de viagem.

### Laboratório 3.1: gere o tópico ConversationInit {#lab-3-1-generate-the-conversationinit-topic}

1. No terminal **GitHub Copilot CLI** aberto na seção 2.1, digite o prompt abaixo. Se fechou a CLI, abra um terminal (**Terminal** → **New Terminal**, ou `` Ctrl+` ``) e selecione **+ GitHub Copilot CLI** novamente.

    ```text
    /agent
    ```

1. Em **Select Agent** (selecionar agente), escolha **Copilot Studio Author**.

1. Ao fazer alterações, GitHub Copilot pedirá confirmação para criar e acessar arquivos. Para usar o modo Autopilot, pressione `shift + tab` até **Autopilot**

1. Digite:

    ```text
    Crie um tópico ConversationInit que detecte o país do usuário a partir de
    System.Conversation.LocalTimeZone usando AnswerQuestionWithAI, mostre o resultado
    e peça confirmação ou correção usando AnswerQuestionWithAI. Armazene o país
    confirmado em Global.UserCountry. Atualize as instruções para usar
    {Global.UserCountry} em orientações de viagem personalizadas. Inicialize
    Global.UserCountry como DEFAULT dentro do tópico ConversationStart.
    ```

1. O GitHub Copilot pedirá para confiar na pasta. Selecione **Yes, and add these directories to the allowed list** (sim e adicionar os diretórios à lista permitida)  
    ![Confiar no diretório](/special-ops/yaml-specialist/assets/trust-directory.png)

1. Se escolheu Autopilot, também será solicitado habilitar todas as permissões  
    ![Habilite o modo Autopilot](/special-ops/yaml-specialist/assets/enable-autopilot.png)

1. Aguarde a geração do YAML — cria um `.mcs.yml` em `topics/`, provavelmente edita `agent.mcs.yml` e adiciona uma definição de variável.
    ![Agente concluído com arquivos editados](/special-ops/yaml-specialist/assets/agent-complete.png)

1. Selecione a extensão Copilot Studio, que deve mostrar a quantidade de alterações. Revise o tópico gerado e verifique a estrutura:  
    ![Revise as alterações](/special-ops/yaml-specialist/assets/review-changes.png)

1. Veja um exemplo do conteúdo que pode ter sido gerado

    ```yaml
    mcs.metadata:
      componentName: Conversation Init
      description: Detects user's country from timezone using AI and confirms with the user. Fires once per conversation on first message.
    kind: AdaptiveDialog
    modelDescription: null
    beginDialog:
      kind: OnActivity
      id: main
      type: Message
      condition: =Global.UserCountry = "DEFAULT" || IsBlank(Global.UserCountry)
      actions:
        # Step 1: Use AI to detect country from timezone
        - kind: AnswerQuestionWithAI
          id: answerWithAI_Jk7mPq
          userInput: ="The user's local timezone is " & System.Conversation.LocalTimeZone & ". Based on this timezone, what country is the user most likely located in? Respond with ONLY the country name, nothing else."
          autoSend: false
          variable: Topic.DetectedCountry
          additionalInstructions: Respond with only the country name. No explanation, no punctuation, no extra text. For example, if the timezone is America/New_York respond with United States.
    
        # Step 2: Show detected country to user
        - kind: SendActivity
          id: sendMessage_Xn4wBt
          activity:
            text:
              - "Based on your timezone ({System.Conversation.LocalTimeZone}), I believe you're located in {Topic.DetectedCountry}."
    
        # Step 3: Ask user to confirm or correct
        - kind: Question
          id: question_Rm8kLp
          variable: init:Topic.UserResponse
          prompt: Is this correct? If not, please tell me your actual country.
          entity: StringPrebuiltEntity
          interruptionPolicy:
            allowInterruption: false
    
        # Step 4: Use AI to interpret user's confirmation or correction
        - kind: AnswerQuestionWithAI
          id: answerWithAI_Wt5nRs
          userInput: ="I detected the user's country as " & Topic.DetectedCountry & ". The user responded: " & Topic.UserResponse & ". If the user confirmed (e.g. yes, correct, right, that is right), respond with exactly: " & Topic.DetectedCountry & ". If the user provided a different country name, respond with that country name only. Respond with ONLY the country name, nothing else."
          autoSend: false
          variable: Topic.ConfirmedCountry
          additionalInstructions: Respond with only the country name. No explanation, no punctuation, no extra text.
    
        # Step 5: Store confirmed country in global variable
        - kind: SetVariable
          id: setVariable_Hp6jKw
          variable: Global.UserCountry
          value: =Topic.ConfirmedCountry
    
        # Step 6: Confirm to user
        - kind: SendActivity
          id: sendMessage_Qv9dNw
          activity:
            text:
              - "Great! I'll tailor my travel advice for {Global.UserCountry}. How can I help you today?"
    
    ```

1. Confira **Problems** (`Ctrl+Shift+M`) para erros de validação YAML. Se houver, peça ao GitHub Copilot para corrigi-los.

### Laboratório 3.2: revise as instruções atualizadas {#lab-3-2-review-the-updated-agent-instructions}

O GitHub Copilot também deve ter atualizado `agent.mcs.yml` para referenciar `{Global.UserCountry}` nas instruções (ou algo semelhante)

1. Abra `agent.mcs.yml` no Explorer
1. Localize `instructions` e procure referências a `{Global.UserCountry}`
1. É uma referência de variável para garantir instruções específicas à localização atual do usuário.  
    ![Instruções atualizadas do agente](/special-ops/yaml-specialist/assets/agent-instructions-updated.png)

## 🧪 Laboratório 4.1 - adicione fontes de conhecimento e proteções {#lab-4-1-add-knowledge-sources-and-guardrails}

Um agente de viagens só é tão bom quanto suas informações. Aqui você usará GitHub Copilot para adicionar fontes de sites públicos e proteções de segurança.

### Laboratório 4.1: adicione fontes de conhecimento com IA {#lab-4-1-add-knowledge-sources-via-ai}

1. No terminal **GitHub Copilot CLI** da seção 3 (reabra se necessário — veja seção 2.1), selecione **Copilot Studio Author** novamente com `/agents`

1. Digite:

    ```text
    Adicione fontes de conhecimento de sites públicos: Lonely Planet, TripAdvisor,
    avisos de viagem do Departamento de Estado dos EUA (travel.state.gov), orientações
    do governo britânico para viagens internacionais e informações de saúde em viagens
    do CDC. Adicione proteções às instruções: só temas de viagem, sem reservas, sem
    aconselhamento médico, citar fontes para informações de segurança.
    ```

1. Ao concluir, revise as alterações propostas — devem modificar configurações de conhecimento e atualizar instruções  
   ![Conhecimento adicionado](/special-ops/yaml-specialist/assets/knowledge-added.png)

1. Percorra as alterações no `yaml` do agente

## 🧪 Laboratório 5.1 - aplique alterações e teste {#lab-5-1-apply-changes-and-test}

Nesta seção, você enviará alterações locais ao Copilot Studio e testará o agente.

### Laboratório 5.1: visualize e aplique alterações {#lab-5-1-preview-and-apply-changes}

A extensão oferece três operações de sincronização:

| Operação | Direção | Descrição |
| --- | --- | --- |
| **Preview** | Nuvem → Local | Verificar alterações remotas sem modificar arquivos locais |
| **Get** | Nuvem → Local | Baixar e aplicar alterações remotas com resolução de conflitos |
| **Apply** | Local → Nuvem | Enviar alterações locais ao Copilot Studio (não publica) |

1. Selecione **Copilot Studio** na barra de atividades
1. Em **Agent Changes** (alterações do agente), selecione **Preview** para verificar alterações remotas desde a clonagem  
    ![Visualize alterações](/special-ops/yaml-specialist/assets/preview-changes.png)
1. A extensão informará **Successfully completed previewing changes** (visualização concluída com sucesso). Se houver alterações remotas, use **Get** para baixá-las e resolva conflitos antes de prosseguir.
1. Selecione **Apply changes** (aplicar alterações) e o nome do agente. Isso envia as alterações ao Copilot Studio  
    ![Aplique alterações](/special-ops/yaml-specialist/assets/apply-changes.png)
1. Aguarde a conclusão. A notificação **Successfully completed applying changes** confirma que foram aplicadas.

> [!IMPORTANT]
> **Apply** envia alterações à definição ativa do agente, mas **não** o publica. Você pode testar imediatamente no painel do Copilot Studio. Para disponibilizar o agente a usuários finais nos canais, ainda precisa de **Publish** (publicar) no Copilot Studio.
>
> **Alternativa: envio via GitHub Copilot CLI** — em vez da extensão, envie pelo terminal **GitHub Copilot CLI**:
>
> 1. Abra o terminal GitHub Copilot CLI (seção 2.1)
> 1. Digite `/agents` e pressione **Enter**
> 1. Em **Select Agent**, escolha **Copilot Studio Manage Agent**
> 1. Digite `push` e pressione **Enter** para enviar alterações locais
> 1. Um navegador pode abrir para login no primeiro uso — depois os tokens ficam em cache
>
> Isso equivale a **Apply** na extensão. Depois de enviar, ainda é preciso **Publish** na interface web para disponibilizar as alterações.

### Laboratório 5.2: teste o agente no Copilot Studio {#lab-5-2-test-the-agent-in-copilot-studio}

1. Acesse o [Copilot Studio](https://copilotstudio.microsoft.com)

1. Reabra **Travel Agent** (ou atualize a janela anterior)

1. Selecione **Test your agent** (teste seu agente) à direita

1. Selecione **+** para iniciar nova conversa

1. Faça uma pergunta de viagem:

    ```text
    Estou planejando uma viagem de negócios a Tóquio no próximo mês. O que devo saber sobre segurança e etiqueta cultural?
    ```

1. Verifique se o agente oferece orientações específicas do destino, cita fontes e respeita as proteções  
    ![Teste o agente atualizado](/special-ops/yaml-specialist/assets/test-agent.png)

> [!TIP]
> Se o comportamento não for o esperado, volte ao VS Code, ajuste o YAML e use **Apply** novamente. Esse ciclo rápido de iteração e teste de vários arquivos relacionados de uma vez é uma das principais vantagens táticas da criação em YAML.

## ✅ Missão cumprida {#mission-accomplished}

Parabéns, agente: você concluiu a missão **YAML Specialist**! Agora domina:

✅ **Desenvolvimento local de agentes**: clonou um agente do Copilot Studio para a máquina e trabalhou diretamente com os arquivos YAML no VS Code

✅ **Criação em YAML**: entendeu a estrutura de definição — tópicos, ações, conhecimento, variáveis, gatilhos e configuração

✅ **Criação assistida por IA**: usou GitHub Copilot com Skills do Copilot Studio para gerar e refinar YAML rapidamente

✅ **Conhecimento e proteções**: adicionou fontes de sites públicos e proteções para orientar o comportamento

✅ **Fluxo de sincronização**: aplicou alterações locais ao Copilot Studio e testou de ponta a ponta

## 📚 Recursos táticos {#tactical-resources}

📖 [Visão geral da extensão Copilot Studio para VS Code (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/visual-studio-code-extension-overview?WT.mc_id=power-221594-scottdurow)

📖 [Instale e configure a extensão VS Code (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/visual-studio-code-extension-install-configure?WT.mc_id=power-221594-scottdurow)

📖 [Clone seu agente no VS Code (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/visual-studio-code-extension-clone-agent?WT.mc_id=power-221594-scottdurow)

📖 [Edite componentes de agente no VS Code (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/visual-studio-code-extension-edit-agent-components?WT.mc_id=power-221594-scottdurow)

📖 [Sincronize suas alterações (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/visual-studio-code-extension-synchronization?WT.mc_id=power-221594-scottdurow)

📖 [Use o editor de código YAML em tópicos (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/guidance/topics-code-editor?WT.mc_id=power-221594-scottdurow)

📖 [Adicione um site público como fonte de conhecimento (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/knowledge-add-public-website?WT.mc_id=power-221594-scottdurow)

📖 [Modelo de agente Safe Travels (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/template-safe-travels?WT.mc_id=power-221594-scottdurow)

📖 [Visão geral de tópicos no Copilot Studio (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/guidance/topics-overview?WT.mc_id=power-221594-scottdurow)

📖 [Crie e edite tópicos (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/authoring-create-edit-topics?WT.mc_id=power-221594-scottdurow)

🔗 [Extensão Copilot Studio para VS Code - issues no GitHub (em inglês)](https://github.com/microsoft/vscode-copilotstudio/issues)

🔗 [Skills for Copilot Studio - repositório GitHub (em inglês)](https://github.com/microsoft/skills-for-copilot-studio)

🔗 [Extensão Copilot Studio - VS Code Marketplace (em inglês)](https://marketplace.visualstudio.com/items?itemName=ms-CopilotStudio.vscode-copilotstudio)

## 🏅 Resgate seu emblema de conclusão {#claim-your-completion-badge}

<!-- markdownlint-disable-next-line MD033 -->
<p align="center"><img src="/special-ops/assets/YAML_Specialist_Badge.png" alt="Emblema YAML Specialist" width="220" /></p>

Parabéns, agente: missão cumprida! Agora é hora de resgatar seu emblema.

Basta enviar o formulário de solicitação do emblema e responder a todas as perguntas obrigatórias:

[https://aka.ms/agent-academy-special-ops/yaml-specialist/form (em inglês)](https://aka.ms/agent-academy-special-ops/yaml-specialist/form)

Depois que sua solicitação for analisada, você receberá um e-mail da Global AI Community com instruções para resgatar o emblema.

> [!TIP]
> Se não encontrar o e-mail, confira a pasta de spam ou lixo eletrônico.

<analytics-tag section="special-ops" mission="yaml-specialist" />
