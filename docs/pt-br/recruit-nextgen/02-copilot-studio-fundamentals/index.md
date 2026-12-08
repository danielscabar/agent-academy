---
hide: false
preview: false
prev:
  text: 'Introdução aos agentes'
  link: '/pt-br/recruit-nextgen/01-introduction-to-agents'
next:
  text: 'Criação de uma solução'
  link: '/pt-br/recruit-nextgen/03-creating-a-solution/'
short-description: 'Escolha entre aplicativos, agentes e fluxos de trabalho, compare quatro harnesses de agente e explore o Microsoft Copilot harness'
difficulty: 1
codename: OPERAÇÃO CAIXA DE FERRAMENTAS
time: 20
harness: microsoft-copilot
credits: 0
tags:
  - fundamentals
products:
  - copilot-studio
  - microsoft-365-copilot
industries:
  - general
created-date: 2026-08-05
last-edited-date: 2026-10-29
---

# 🛠️ Missão 02: fundamentos do Copilot Studio {#🛠️-mission-02-copilot-studio-fundamentals}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos da interface (UI) permanecem em inglês e são explicados em português.

<mission-meta />

<mission-credits />
🎥 **Assista ao passo a passo**

[![Vídeo passo a passo: fundamentos do Copilot Studio](/recruit-nextgen/02-copilot-studio-fundamentals/assets/video-thumbnail.png)](https://www.youtube.com/watch?v=0Xf4FGY_MpI "Assista ao passo a passo no YouTube")

> [!NOTE] Mapa do produto atualizado em 22 de outubro de 2026
> A gravação é anterior à inclusão de aplicativos e do harness Customer Conversation nesta lição. Use o material escrito e as comparações dos quatro harnesses abaixo para consultar o mapa atual do produto.

## 🎯 Resumo da missão {#🎯-mission-brief}

Na [Missão 01](/pt-br/recruit-nextgen/01-introduction-to-agents/), você aprendeu *como pensar sobre agentes*. Esta missão é a **caixa de ferramentas**: o que o Microsoft Copilot Studio pode criar, como seus quatro harnesses de agente diferem e quais blocos de construção você usará no **Microsoft Copilot harness**.

Embora ainda não estejamos criando, esta missão é o mapa que você manterá aberto em outra guia durante a criação, para que os painéis do produto correspondam às ideias em sua cabeça.

Os conceitos fundamentais abordados aqui importam porque a mesma solicitação de negócios pode levar a projetos muito diferentes. Uma pergunta de conhecimento, uma aprovação repetível e uma tarefa de suporte com várias etapas não precisam do mesmo harness ou recurso. Ao aprender o vocabulário da plataforma agora, você poderá fazer escolhas conscientes quando a solução `Contoso IT Concierge` começar a usar conhecimento organizacional, ferramentas do SharePoint, habilidades reutilizáveis e fluxos de trabalho nas próximas missões.

> [!IMPORTANT] Este curso cria um agente no Microsoft Copilot harness
> O Copilot Studio oferece os harnesses de agente **Microsoft Copilot**, **Copilot chat**, **Customer Conversation** e **standard**. Também dá suporte à criação de aplicativos e à automação de fluxos de trabalho. Este curso cria o agente `Contoso IT Concierge` no **Microsoft Copilot harness**; você não precisa criar um aplicativo ou um Customer Assist Agent para concluí-lo.
>
> Aqui, **Microsoft Copilot harness** significa o ambiente de execução de agentes no Copilot Studio, não o assistente de programação GitHub Copilot. Siga as instruções de configuração deste curso para obter a experiência de criação necessária.

## 🔎 Objetivos {#🔎-objectives}

Ao final desta missão, você será capaz de:

1. Distinguir **aplicativos**, **agentes** e **fluxos de trabalho** e posicionar o Copilot Studio no ecossistema Microsoft
1. Comparar os quatro harnesses de agente e explicar por que este curso usa o **Microsoft Copilot**
1. Identificar os blocos de construção do Microsoft Copilot harness, incluindo instruções, conhecimento, ferramentas, habilidades e agentes conectados
1. Escolher quando um fluxo de trabalho definido deve lidar com parte de um processo orientado por agentes
1. Reconhecer que publicação, governança e cobrança dependem do artefato e do harness

## O que o Copilot Studio é (e o que não é) {#what-copilot-studio-is-and-isn-t}

O **Microsoft Copilot Studio** é um estúdio low-code para criar e gerenciar soluções de negócios com **agentes**, **fluxos de trabalho** e uma **experiência de criação de aplicativos em versão prévia**.

Pense nele como uma oficina com diferentes bancadas de trabalho, não como um único designer de chatbot:

- **Aplicativos** oferecem às pessoas uma interface interativa.
- **Agentes** interpretam solicitações, respondem a perguntas e usam recursos configurados para agir.
- **Fluxos de trabalho e fluxos de agente** coordenam etapas, condições, ferramentas e pontos de revisão definidos.

O Copilot Studio conecta essas experiências a dados e serviços organizacionais. Os recursos, a interface de governança e o ciclo de vida dependem do que você está criando; não presuma que as instruções de ambiente, publicação ou cobrança de um artefato se aplicam a outro.

> [!INFO] A mudança de perspectiva que importa
> No Microsoft Copilot harness, você não escreve caminhos de conversa. Você **descreve** o agente, aponta para fontes de conhecimento, fornece habilidades e ferramentas e deixa o harness raciocinar até a meta. As habilidades que dão resultado são **escrever instruções claras e escolher os recursos certos**, não desenhar árvores de diálogo.

## Primeira decisão: o que você está criando? {#first-decision-what-are-you-building}

Comece pela forma como as pessoas precisam realizar o trabalho.

| Necessidade | Comece com | Exemplo de suporte de TI |
| --- | --- | --- |
| As pessoas precisam de telas, formulários ou exibições às quais possam voltar | **Um aplicativo (versão prévia)** | Um rastreador de solicitações de equipamentos |
| As pessoas precisam de um assistente para entender uma solicitação e ajudar a concluí-la | **Um agente** | O `Contoso IT Concierge` |
| Um processo precisa de etapas e pontos de revisão definidos | **Um fluxo de trabalho ou fluxo de agente** | Validar uma solicitação, obter aprovação e atualizar o registro da solicitação |

Esses são pontos de partida, não escolhas exclusivas. Um agente pode chamar um fluxo de trabalho, e um fluxo pode chamar um agente quando uma etapa precisa de raciocínio.

Os fluxos de trabalho no Microsoft Copilot harness e os fluxos de agente estabelecidos no harness standard têm modelos diferentes de criação e execução. Use as instruções para o artefato que você está realmente criando; os nomes não são intercambiáveis.

```mermaid
flowchart TD
    A["Do que a solução precisa?"] --> B["Interface interativa: aplicativo (versão prévia)"]
    A --> C["Assistente: agente"]
    A --> D["Processo definido: fluxo de trabalho ou fluxo de agente"]
    B --> E["Hospedado no Copilot Managed Runtime (versão prévia)"]
    C --> F["Escolha um harness de agente"]
    F --> G["Microsoft Copilot: trabalho de negócios com várias etapas"]
    F --> H["Copilot chat: estender o Copilot Chat"]
    F --> I["Customer Conversation (versão prévia): Customer Assist Agents"]
    F --> J["standard: conversas estruturadas"]
```

Comece pelo artefato de que as pessoas precisam e escolha um harness de agente quando um agente fizer parte da solução. Aplicativos, agentes e fluxos de trabalho podem ser combinados; este é um mapa de projeto, não uma arquitetura de execução completa.

### Onde aplicativos e Copilot Managed Runtime se encaixam {#where-apps-and-copilot-managed-runtime-fit}

A experiência de criação de aplicativos gera um aplicativo interativo a partir da sua descrição. Você o refina, visualiza, publica e compartilha. **A criação de aplicativos está em versão prévia**, está sendo disponibilizada gradualmente e pode ser desabilitada pelo administrador.

Aplicativos criados dessa forma são executados no **Copilot Managed Runtime (versão prévia)**: infraestrutura de aplicativos hospedada pela Microsoft com autenticação do Microsoft Entra e governança organizacional. Os usuários encontram os aplicativos disponíveis em [managedapps.cloud.microsoft](https://managedapps.cloud.microsoft/).

A criação de aplicativos usa o Microsoft Copilot harness, mas o aplicativo resultante é um artefato diferente de um agente. **O Copilot Managed Runtime não é um quinto harness de agente.**

> [!IMPORTANT] Três significados de "aplicativo"
> Um **aplicativo gerenciado criado no Copilot Studio** não é o **canal App** de agente, que oferece uma experiência de agente. Também não é um **aplicativo de tela** ou **aplicativo baseado em modelo** do Power Apps. Esses nomes se referem a artefatos e experiências de criação diferentes.
>
> O Studio direciona automaticamente a criação de aplicativos para um ambiente pessoal. Não aplique as etapas de empacotamento de soluções de agente deste curso a um aplicativo gerenciado. A cobrança da criação e da execução de aplicativos também precisa de orientações próprias.

Saiba mais em [Visão geral dos aplicativos](https://learn.microsoft.com/en-us/microsoft-copilot-studio/apps-experience/apps-overview) e [Visão geral do Copilot Managed Runtime](https://learn.microsoft.com/en-us/microsoft-365/managed-apps/).

## Segunda decisão: qual interface de criação de agentes? {#second-decision-which-agent-building-surface}

Se um **agente** for o ponto de partida certo, o Copilot Studio não é o único lugar para criá-lo. Esta comparação trata de interfaces de criação de agentes, não de todas as formas de criar um aplicativo:

> **Microsoft 365 Copilot (consumir) → Agent Builder → Copilot Studio → Microsoft Foundry**
> *sem criação · no-code · low-code · pro-code*

| | **Agent Builder** *(no Microsoft 365 Copilot)* | **Copilot Studio** | **Microsoft Foundry** |
|---|---|---|---|
| **Estilo de criação** | No-code, linguagem natural, no contexto | Low-code → pro-code | Orientado a código / pro-code |
| **Público-alvo** | Profissionais da informação | Criadores e desenvolvedores | Desenvolvedores e engenheiros |
| **Alcance** | **Somente Microsoft 365 Copilot** (você/sua equipe) | Departamento, organização ou público externo — Teams, Web, voz, aplicativos personalizados | Aplicativos personalizados (pode publicar no Microsoft 365 Copilot) |
| **O que cria** | Agentes leves de perguntas e respostas fundamentados no conteúdo do Microsoft 365 | Agentes de negócios, fluxos de trabalho e fluxos de agente; a criação de aplicativos também está disponível em versão prévia | Aplicativos de IA, orquestração, modelos e infraestrutura personalizados |
| **Governado em** | Centro de administração do Microsoft 365 | Depende do artefato: administração da Power Platform para ambientes de agente; a supervisão de aplicativos gerenciados também usa a administração do Microsoft 365 | Azure (RBAC, Entra Agent ID, plano de controle do Foundry) |
| **Tempo para gerar valor** | Imediato | Dias a semanas | Semanas a meses |

![Interfaces de criação de agentes, do Agent Builder ao Copilot Studio e ao Microsoft Foundry, conforme aumentam o controle e o investimento em engenharia](/recruit-nextgen/02-copilot-studio-fundamentals/assets/02-agent-build-surface-spectrum.png)

Esta ilustração compara **interfaces de criação de agentes**. Não é um catálogo de caminhos para criar aplicativos gerenciados.

### Agent Builder: o primo mais leve do Copilot Studio {#agent-builder-copilot-studio-s-lightweight-cousin}

É aqui que a maioria das pessoas se confunde. O **Agent Builder** fica *dentro* do aplicativo Microsoft 365 Copilot (no Copilot Chat, Teams e microsoft365.com). Ele oferece uma forma simples de criar agentes que estendem o Microsoft 365 Copilot Chat por meio do **harness Copilot chat**. Sem portal separado, sem código, sem publicação ampla: você descreve um agente em linguagem natural, aponta para sites públicos ou conteúdo do Work IQ e ele fica disponível para você ou sua equipe em minutos. A governança é feita pelo **centro de administração do Microsoft 365**.

> [!NOTE] Aprenda sobre o Agent Builder no Copilot Developer Camp
> O Agent Builder não faz parte da trilha prática deste curso. Para criar um agente nele, conclua [Fundamentos de agentes declarativos com o Agent Builder](https://microsoft.github.io/copilot-camp/pages/extend-m365-copilot/01-first-agent-builder/), um laboratório do Copilot Developer Camp que aborda os fundamentos de criação, fundamentação, testes e governança.

<!-- Separate adjacent callouts for Markdownlint. -->

> [!TIP] Passe para o Copilot Studio quando os requisitos crescerem
> Comece no **Agent Builder** quando o trabalho for "um agente focado em nosso conteúdo, para nossa equipe". Escolha o **Copilot Studio** quando precisar de publicação mais ampla, fluxos de trabalho com várias etapas, conectores personalizados ou automação de negócios de ponta a ponta. Trate essa mudança como uma decisão de arquitetura; não presuma que toda configuração ou recurso do Agent Builder se transfere diretamente.

### Quando passar para o Foundry {#when-to-move-to-foundry-instead}

Siga na *outra* direção, além do Copilot Studio até o **Microsoft Foundry**, quando precisar de **controle da orquestração por código**, sua própria **pilha de modelos e inferência**, um **limite de dados do Azure** ou estiver criando um **aplicativo de IA personalizado**, e não um agente de negócios. O Foundry ainda pode publicar no Microsoft 365 Copilot; portanto, "pro-code" não significa "sair do ecossistema". *(Além do Foundry, a Microsoft também oferece opções de SDK, como Microsoft Agent Framework e Microsoft 365 Agents SDK. Use-as quando quiser controle total do código; isso exige um aprofundamento além desta missão.)*

## Terceira decisão: qual harness de agente? {#third-decision-which-agent-harness}

A Missão 01 apresentou uma distinção útil:

- O **modelo** fornece raciocínio e geração de linguagem.
- O **harness** é o ambiente de execução ao redor do modelo. Ele controla quais componentes estão disponíveis, qual contexto chega ao modelo, como as respostas são interpretadas, como as ferramentas são chamadas e como a execução é gerenciada.
- A **orquestração** é a abordagem de tomada de decisão dentro do harness. Ela direciona o que o agente faz em seguida.

Um harness é, portanto, mais abrangente do que a orquestração. Inclui uma abordagem de orquestração e recursos como ferramentas, memória, habilidades, manipulação de arquivos, monitoramento e execução segura.

Para um agente, escolha o harness adequado ao trabalho. São quatro opções de agente, não quatro versões da mesma experiência de criação.

| Harness | Mais adequado para | Exemplo | Cobertura no curso |
| --- | --- | --- | --- |
| **Microsoft Copilot** | Trabalho com raciocínio intenso e várias etapas envolvendo ferramentas, arquivos e processos de negócios | Um concierge de TI que investiga uma solicitação e coordena as próximas etapas | Trilha prática deste curso |
| **Copilot chat** | Estender o Microsoft Copilot Chat com conhecimento corporativo | Um assistente de políticas na experiência cotidiana do Copilot dos funcionários | Apenas visão geral conceitual; sem laboratório prático |
| **Customer Conversation (versão prévia)** | Chat e voz voltados a clientes, atendimento especializado e escalonamento humano | Um **Customer Assist Agent** para dúvidas de cobrança e problemas de serviço | Apenas visão geral conceitual; sem laboratório prático |
| **standard** | Conversas estruturadas e tópicos criados manualmente, com orquestração clássica ou generativa | Solução de problemas guiada, com perguntas e ramificações definidas | Curso separado sobre o harness padrão |

Customer Assist Agents podem coordenar subagentes especializados e escalonar problemas não resolvidos para representantes humanos. Seus recursos de chat e fala diferem: fala não oferece entrada de usuário final; portanto, o conhecimento que exige credenciais do usuário final fica limitado ao chat.

O harness standard continua com suporte. Customer Conversation não é um novo nome para todos os agentes de voz existentes, e escolher Microsoft Copilot não significa que um agente standard existente possa ser transferido diretamente.

Para recursos atuais e referências de cobrança, use a [comparação de harnesses](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview) e a [visão geral do Customer Conversation](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/overview-customer-conversation).

### Aplique a decisão ao suporte de TI {#apply-the-decision-to-it-support}

O mesmo cenário de negócios pode exigir artefatos e harnesses diferentes:

| Se a solução precisar... | Considere... |
| --- | --- |
| Oferecer aos funcionários um formulário de solicitação e exibições de status | **Um aplicativo (versão prévia)** |
| Responder a perguntas fundamentadas em políticas internas dentro do Copilot Chat | **Harness Copilot chat** ou Agent Builder |
| Orientar um funcionário por perguntas e ramificações de solução de problemas criadas manualmente | **Harness standard** |
| Interpretar solicitações variadas e combinar orientações, dados atualizados, habilidades e fluxos de trabalho | **Microsoft Copilot harness** |
| Lidar com conversas de atendimento por chat ou voz com atendimento especializado e escalonamento | **Harness Customer Conversation (versão prévia)** |
| Executar uma sequência definida de aprovação e atualização de registros | **Um fluxo de trabalho ou fluxo de agente**, usando o caminho de criação relevante |

Neste curso, o `Contoso IT Concierge` usa o **Microsoft Copilot harness**. Ele interpreta a solicitação de um funcionário, seleciona recursos, coleta informações ausentes e invoca um fluxo de trabalho quando a solicitação está pronta. As outras opções ajudam a reconhecer requisitos diferentes; não são criações adicionais obrigatórias para seu selo Recruit.

## O Microsoft Copilot harness no Copilot Studio {#the-microsoft-copilot-harness-in-copilot-studio}

O **Microsoft Copilot harness** é o ambiente de execução de agentes usado por este curso no Microsoft Copilot Studio.

Ele é separado do assistente de programação GitHub Copilot. Seu agente **não** é executado dentro do GitHub Enterprise Cloud nem exige serviços do GitHub para funcionar.

Quando você cria um agente usando o Microsoft Copilot harness:

- Seu agente continua sendo um agente do Microsoft Copilot Studio
- Seu agente é gerenciado no Copilot Studio
- Seu agente segue o modelo de governança do seu ambiente do Copilot Studio

Você **não** precisa de:

- Uma assinatura do GitHub Copilot
- Uma implantação do GitHub Enterprise Cloud
- Administração ou governança específicas do GitHub

O harness determina como um agente planeja, raciocina e executa o trabalho. O Copilot Studio continua determinando como a solução é criada, governada, gerenciada e implantada.

## Por que o Microsoft Copilot harness é diferente {#why-the-microsoft-copilot-harness-is-different}

O Microsoft Copilot harness foi projetado para **trabalho de longo horizonte**, complexo, em que o caminho nem sempre pode ser definido antecipadamente. Ele executa um **ciclo agêntico**: planeja o trabalho, age, revisa os resultados e ajusta sua abordagem até atingir a meta.

A diferença não é simplesmente usar orquestração generativa; o harness Standard também pode usá-la. O Microsoft Copilot harness combina orquestração aprimorada e orientada a metas com um ambiente de execução e um conjunto de recursos projetados para trabalhos mais longos e complexos.

Isso permite que os agentes:

- Raciocinem sobre problemas dinâmicos e pontos de decisão ambíguos
- Coordenem várias ferramentas em muitas etapas e fontes de dados
- Analisem arquivos e artefatos de negócios como parte de um processo mais amplo
- Produzam saídas ricas, com várias partes, em vez de uma única resposta
- Conectem-se a ferramentas e agentes em outras plataformas

As avaliações de processos de negócios da Microsoft mostraram ganhos de desempenho e qualidade no uso de várias ferramentas, na análise de arquivos, na análise de código e na qualidade do conhecimento ao usar o Microsoft Copilot harness.

## A anatomia de um agente do Microsoft Copilot harness {#the-anatomy-of-a-microsoft-copilot-harness-agent}

No Microsoft Copilot harness, um agente é organizado em torno de alguns **componentes principais**, todos configurados na guia **Build** (criar).

### 1. Instruções {#_1-instructions}

As orientações permanentes do agente: sua **identidade, personalidade, tom, escopo e regras de comportamento**. No Microsoft Copilot harness, não há árvores de conversa criadas manualmente como alternativa; portanto, **as instruções são seu principal volante** e moldam cada plano elaborado pelo orquestrador. Escreva-as como contratos, não como sugestões.

### 2. Conhecimento e memória {#_2-knowledge-and-memory}

O contexto que o agente pode consultar ao raciocinar e responder:

- **Fontes de conhecimento conectadas** — SharePoint, OneDrive, Dataverse, sites, bancos de dados e outras fontes. O agente recupera informações relevantes dessas fontes para fundamentar suas respostas, frequentemente com citações.
- **Memória** — Contexto persistente que ajuda o agente a reter informações úteis entre tarefas e sessões, em vez de começar do zero a cada vez.

Conhecimento conectado e memória fornecem contexto, mas têm finalidades diferentes. O conhecimento permite recuperar informações de fontes configuradas, enquanto a memória ajuda a reter contexto relevante ao longo do tempo.

### 3. Ferramentas e habilidades {#_3-tools-and-skills}

Os recursos que o agente pode usar para trabalhar:

- **Ferramentas** permitem que o agente execute ações como chamar uma API, executar um fluxo de trabalho ou conectar-se a um servidor MCP externo. O orquestrador depende muito dos nomes e das descrições das ferramentas para decidir qual recurso usar.
- **Habilidades** definem comportamentos estruturados e reutilizáveis que o agente pode invocar consistentemente, em vez de raciocinar sobre a mesma tarefa do zero a cada vez. Habilidades empacotam instruções e recursos focados em um tipo específico de trabalho.

> [!INFO] MCP, brevemente
> O **Model Context Protocol (MCP)** é um padrão aberto para conectar agentes a ferramentas e dados externos. No Copilot Studio, servidores MCP são adicionados como ferramentas para que o agente possa usar recursos além dos conectores integrados.

#### Work IQ {#work-iq}

O **Work IQ** é a camada de inteligência da Microsoft para fundamentar o Copilot e os agentes em contexto organizacional em tempo real. Ele conecta sinais de arquivos, e-mails, reuniões, chats, calendários e sistemas de negócios por meio de três camadas: **Dados**, **Memória** e **Inferência**.

No Copilot Studio, você adiciona o Work IQ como uma **ferramenta MCP**. Isso dá ao agente acesso a contexto de trabalho relevante, respeitando permissões, políticas e controles de governança configurados.

> [!IMPORTANT] O Work IQ está em versão prévia
> O Work IQ no Copilot Studio é um recurso em versão prévia baseado no Microsoft Copilot harness. Seu uso está sujeito a cobrança por consumo por meio de Copilot Credits. O Work IQ é somente leitura, a menos que um administrador habilite explicitamente operações de gravação no centro de administração do Microsoft 365.

### 4. Modelo {#_4-model}

Escolha o **modelo de IA** que impulsiona o raciocínio do agente, incluindo modelos GPT atuais e **modelos de raciocínio** para planejamento mais intenso. Adeque o modelo ao trabalho: rápido e econômico para chat; raciocínio para trabalho com várias etapas.

### 5. Agentes conectados {#_5-connected-agents}

Agentes especializados aos quais seu agente pode **delegar**. Em vez de um único agente inchado que faz tudo, você compõe uma *equipe*: um coordenador entrega subtarefas a especialistas focados e combina seus resultados.

### Recurso relacionado: fluxos de trabalho {#related-capability-workflows}

Fluxos de trabalho não são um componente principal configurado na guia **Build** do agente. São artefatos de automação relacionados que trabalham ao lado dos agentes. Um agente pode invocar um fluxo por meio de uma ferramenta, e um fluxo pode incluir um nó de agente quando uma etapa exigir raciocínio de IA.

Use fluxos de trabalho nas partes determinísticas e sequenciais de um processo que precisam ser executadas consistentemente, como aprovações, pagamentos ou atualizações de registros. Você criará um na [Missão 07](/pt-br/recruit-nextgen/07-automate-with-workflows/).

> [!NOTE] Espere... o que aconteceu com Topics, Triggers e as ramificações?
> O **harness standard** oferece **tópicos**, caminhos de conversa e lógica de ramificação criados manualmente. Com orquestração clássica, você controla como as solicitações passam por eles; com orquestração generativa, um LLM pode selecionar dinamicamente tópicos e outros recursos. O **Microsoft Copilot harness** usa instruções em linguagem natural e orquestração aprimorada, orientada a metas, sobre conhecimento, habilidades, ferramentas e agentes conectados. Nenhum é universalmente melhor: escolha o harness adequado ao trabalho.

## Criando no Microsoft Copilot harness {#building-on-the-microsoft-copilot-harness}

A Missão 01 abordou a *ideia* de orquestração. Veja como ela aparece ao criar no Copilot Studio:

- **Linguagem natural em primeiro lugar, interface única.** Você descreve o que quer; o Copilot Studio gera a configuração. Sem inventário de tópicos para manter.
- **Orquestração orientada a metas.** O Microsoft Copilot harness pode dividir uma meta em etapas, chamar os recursos certos e se ajustar quando uma solicitação muda ou uma etapa falha. Você o orienta por *instruções e recursos*, não por ramificações.
- **Um espaço de trabalho com guias.** **Build** (criar: identidade, conhecimento, ferramentas, habilidades, modelo), **Preview** (visualizar: testar interativamente), **Evaluate** (avaliar: executar conjuntos de testes para medir qualidade) e **Monitor** (monitorar: revisar tarefas, arquivos acessados e atividade após a disponibilização).

> [!TIP] Como você realmente orienta o orquestrador
> Três ajustes, em ordem de impacto: **(1)** aperfeiçoe as **instruções**, **(2)** corrija os **nomes e as descrições de ferramentas/habilidades** para que o planejador escolha a opção certa, **(3)** **remova** recursos irrelevantes ou arriscados para que deixem de confundi-lo. Um conjunto pequeno e bem descrito sempre supera um conjunto exaustivo e sobreposto. Use **Preview** para observar o comportamento ao vivo e **Evaluate** para verificá-lo durante as iterações.

## Fluxos de trabalho versus orquestração: quando ser determinístico {#workflows-vs-orchestration-knowing-when-to-be-deterministic}

O orquestrador é poderoso *porque* decide durante a execução. Às vezes, é exatamente isso que você **não** quer.

> [!INFO] A regra prática recomendada
> **Raciocínio para o ambíguo, fluxos de trabalho para o repetível.** Se você consegue desenhar as etapas em um quadro e elas nunca mudam, transforme-as em um **fluxo de trabalho**. Se o caminho depende do que o usuário disse ou do que os dados mostram, deixe o **orquestrador** planejar. Misturar ambos, com um fluxo determinístico e um **nó de agente** para a única etapa incerta, costuma ser a melhor resposta.

## Canais: onde seu agente aparece {#channels-where-your-agent-shows-up}

Criar um agente é metade do trabalho; **publicá-lo onde as pessoas trabalham** é a outra metade. Agentes do Copilot Studio podem aparecer em:

- **Microsoft 365 Copilot e Microsoft Teams** — os principais canais deste curso.
- **Web** — incorporados em um site ou aplicativo personalizado.

Você publica o agente pelo menos uma vez e depois conecta os canais. *(Passo a passo completo na Missão 08.)* Não ignore as implicações de projeto: um agente de um site público precisa de proteções diferentes das de um agente do Teams interno.

## Governança e ALM em resumo {#governance-alm-at-a-glance}

Você ainda não precisa dominar isso, mas conheça o panorama, porque "funciona no meu ambiente" é onde projetos de agentes acabam morrendo:

- **Soluções e ambientes** — Empacote seu agente (e tudo de que ele depende) em uma **solução** para movê-lo de forma organizada de desenvolvimento para teste e produção. Você aprenderá mais na [Missão 3](/pt-br/recruit-nextgen/03-creating-a-solution/).
- **Identidade e permissões** — Agentes respeitam a identidade do Microsoft 365; usuários só veem o que podem acessar. O Work IQ impõe isso na plataforma, por usuário.
- **Supervisão central** — À medida que o conjunto de agentes de uma organização cresce, o **Microsoft Agent 365** atua como plano de controle de inventário, permissões, comportamento e custo em todo o ecossistema.
- **Licenciamento** — Direitos de uso e cobrança dependem do artefato e do harness. A [Missão 09](/pt-br/recruit-nextgen/09-understanding-licensing/) explica os requisitos de agentes e fluxos de trabalho do Microsoft Copilot deste curso. Não presuma que essas regras também cubram Customer Assist Agents ou o uso de criação e execução de aplicativos gerenciados.

## ✅ Missão concluída {#mission-complete}

Você conheceu o quartel-general do Copilot Studio. Agora pode:

✅ **Posicionar o Copilot Studio no ecossistema Microsoft**: explicar como ele conecta Microsoft 365 Copilot, Power Platform e Azure AI.

✅ **Escolher um artefato**: distinguir um aplicativo interativo, um agente e um fluxo de trabalho ou fluxo de agente.

✅ **Escolher um harness de agente**: associar Microsoft Copilot, Copilot chat, Customer Conversation e standard aos cenários a que se destinam.

✅ **Identificar os blocos de construção do Microsoft Copilot harness**: reconhecer instruções, conhecimento, memória, ferramentas, habilidades, modelos e agentes conectados.

✅ **Orientar o orquestrador**: usar instruções claras, recursos bem nomeados, Preview, Evaluate e Monitor.

✅ **Escolher comportamento determinístico ou generativo**: usar fluxos de trabalho em processos repetíveis e orquestração em solicitações ambíguas.

⏭️ [Avance para **Criação de uma solução**](/pt-br/recruit-nextgen/03-creating-a-solution/) para começar a criar a solução que conterá seu agente e seus componentes.

Mantenha o foco, Recruit: a caixa de ferramentas agora é sua.

## 📚 Recursos táticos {#📚-tactical-resources}

🔗 [Escolher um harness no Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview)

🔗 [Visão geral dos agentes do Microsoft Copilot harness](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/overview)

🔗 [Aplicativos no Copilot Studio (versão prévia)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/apps-experience/apps-overview)

🔗 [Customer Assist Agents e o harness Customer Conversation (versão prévia)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/overview-customer-conversation)

🔗 [Copilot Managed Runtime (versão prévia)](https://learn.microsoft.com/en-us/microsoft-365/managed-apps/)

🔗 [Visão geral do Work IQ MCP](https://learn.microsoft.com/en-us/microsoft-copilot-studio/use-work-iq) — a camada de inteligência e como adicioná-la

🔗 [Usar a estrutura de design de agentes](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/agent-design-canvas-framework) — um guia para definir o escopo de um agente antes de criá-lo

🔗 [Conectar um agente ao Teams e ao Microsoft 365 Copilot](https://learn.microsoft.com/en-us/microsoft-copilot-studio/publication-add-bot-to-microsoft-teams)

🔗 [Copilot Developer Camp: fundamentos de agentes declarativos com o Agent Builder](https://microsoft.github.io/copilot-camp/pages/extend-m365-copilot/01-first-agent-builder/) — laboratório prático do Agent Builder

<analytics-tag section="recruit-nextgen" mission="02-copilot-studio-fundamentals" />
