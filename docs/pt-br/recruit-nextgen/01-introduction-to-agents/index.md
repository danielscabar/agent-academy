---
hide: false
preview: false
prev:
  text: 'Configuração do curso'
  link: '/pt-br/recruit-nextgen/00-course-setup'
next:
  text: 'Fundamentos do Copilot Studio'
  link: '/pt-br/recruit-nextgen/02-copilot-studio-fundamentals'
short-description: 'Saiba como agentes raciocinam, usam conhecimento e ferramentas e operam dentro de limites definidos'
difficulty: 1
codename: OPERAÇÃO DECODIFICAR AGENTES DE IA
time: 15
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

# 🚨 Missão 01: introdução aos agentes {#🚨-mission-01-introduction-to-agents}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos da interface (UI) permanecem em inglês e são explicados em português.

<mission-meta />

<mission-credits />
🎥 **Assista ao passo a passo**

[![Vídeo passo a passo: introdução aos agentes](/recruit-nextgen/01-introduction-to-agents/images/video-thumbnail.png)](https://www.youtube.com/watch?v=YbpOuw1CB-8 "Assista ao passo a passo no YouTube")

## 🎯 Resumo da missão {#🎯-mission-brief}

Boas-vindas, Recruit.

Esta missão aborda **como pensar sobre agentes**.

Ainda não vamos abrir o Copilot Studio. Antes de começar a criar, você precisa dos conceitos fundamentais, pois o produto só faz sentido de verdade quando você entende as ideias por trás dele.

E essas ideias mudaram.

Há alguns anos, "criar um bot" geralmente significava projetar uma árvore de conversa. Você mapeava o que o usuário poderia dizer, escrevia respostas prontas e tentava prever todos os caminhos possíveis.

Hoje, um **agente orientado a raciocínio** pode funcionar de outra forma. Ele pode raciocinar sobre o que alguém está tentando realizar, usar dados confiáveis, escolher entre ferramentas disponíveis e agir.

Isso significa que nosso trabalho também mudou.

Não estamos mais apenas escrevendo diálogos. Estamos estabelecendo metas, fornecendo recursos, fundamentando o agente no conhecimento correto e definindo os limites necessários para que ele opere com segurança e eficácia.

Ao final desta missão, você entenderá o que diferencia os agentes e como começar a pensar como alguém que cria agentes.

## 🔎 Objetivos {#🔎-objectives}

Nesta missão, você aprenderá:

1. Como chatbots tradicionais orientados a tópicos diferem de **agentes orientados a raciocínio** e onde os assistentes de IA se encaixam
1. Como modelos de linguagem grandes (LLMs) e geração aumentada por recuperação (RAG) possibilitam respostas fundamentadas
1. Como um **harness** de agente e a **orquestração** trabalham juntos
1. Como agentes e fluxos de trabalho dividem raciocínio e execução, e os limites de controle que os mantêm seguros
1. O panorama de criação de agentes da Microsoft, de **no-code** a **pro-code**

Vamos decodificar tudo isso.

## Dos chatbots tradicionais aos agentes orientados a raciocínio {#from-traditional-chatbots-to-reasoning-first-agents}

Os termos *chatbot*, *assistente* e *agente* frequentemente se sobrepõem, mas descrevem aspectos diferentes de uma experiência de IA, e não categorias rígidas de produtos.

Um **chatbot tradicional orientado a tópicos** segue a lógica de conversa definida por quem o criou. Ele pode associar uma pergunta a uma resposta preparada, orientar alguém por um tópico ou seguir uma sequência conhecida de etapas.

Um **agente orientado a raciocínio** recebe uma meta, recursos e limites. Durante a execução, pode raciocinar sobre o que precisa acontecer, selecionar conhecimento e ferramentas relevantes e ajustar sua abordagem com base nos resultados.

| | Chatbot tradicional orientado a tópicos | Agente orientado a raciocínio |
| --- | --- | --- |
| **Fornecido por quem cria** | Tópicos, regras e caminhos de conversa | Metas, instruções, conhecimento, ferramentas e limites |
| **Durante a execução** | Segue roteamento e caminhos definidos por quem o criou | Planeja como atingir a meta |
| **Mais adequado para** | Interações previsíveis e estruturadas | Trabalho dinâmico ou com várias etapas |
| **Exemplo** | Orienta um funcionário por um processo fixo de redefinição de senha | Diagnostica uma solicitação de TI, consulta orientações relevantes e seleciona uma ação apropriada |

> [!NOTE] Onde um assistente de IA se encaixa?
> **Assistente de IA** geralmente descreve como uma IA ajuda uma pessoa, não sua arquitetura subjacente. O Microsoft 365 Copilot é um assistente de IA, por exemplo, e pode usar agentes para realizar trabalho especializado. Um assistente se concentra no trabalho mais amplo de uma pessoa, enquanto um agente normalmente é configurado para atingir uma meta específica ou desempenhar uma função definida.

<!-- Separate adjacent callouts for Markdownlint. -->

> [!INFO] A definição em uma linha
> Um **agente** é um sistema de IA baseado em um modelo que recebe metas, instruções, conhecimento, ferramentas e limites que moldam como ele raciocina e age.

## O cérebro: modelos de linguagem grandes (LLMs) {#the-brain-large-language-models-llms}

Agentes modernos são construídos em torno de um LLM: uma rede neural treinada com enormes quantidades de texto que prevê linguagem um **token** por vez. Alguns conceitos que você usará mais adiante:

- **Tokens e janela de contexto** — Modelos leem e escrevem em tokens (fragmentos de palavras). A **janela de contexto** é o quanto o modelo consegue "manter em mente" de uma vez. Essas janelas costumam ser bem grandes, mas não são infinitas. Conversas longas e documentos grandes podem ser resumidos ou descartados quando o contexto fica grande demais.
- **Instruções** — Você não faz apenas uma pergunta a um agente; você fornece **instruções** permanentes (sua personalidade, regras e comportamento). Essa é a maior alavanca para a qualidade de um agente.
- **Nem todos os modelos são iguais** — Alguns são rápidos e baratos para chat. **Modelos de raciocínio** são otimizados para tarefas mais complexas, com várias etapas, em que planejamento, análise e uso cuidadoso de ferramentas importam. Escolher o modelo certo para o trabalho é importante.

> [!TIP] A analogia do preenchimento automático
> Um LLM é um "preenchimento automático superinteligente": ele não *entende* como um humano, mas prevê o próximo melhor token. Por isso, **instruções claras e boa fundamentação importam mais do que uma formulação engenhosa**: você está orientando um mecanismo de previsão, não instruindo um colega.

## O conhecimento: geração aumentada por recuperação (RAG) {#the-knowledge-retrieval-augmented-generation-rag}

Um LLM só conhece aquilo com que foi treinado, o que fica congelado no tempo e não inclui informações sobre *sua* organização. A **RAG** resolve isso permitindo que o agente consulte informações antes de responder:

1. **Perguntar** — O usuário faz uma pergunta.
1. **Recuperar** — O agente pesquisa informações relevantes em uma **fonte de conhecimento** (seu SharePoint, OneDrive, Dataverse, um site, um banco de dados).
1. **Aumentar** — Essas informações são adicionadas ao contexto do modelo.
1. **Gerar** — O modelo responde usando as evidências recuperadas (idealmente **com citações**) com referência à fonte.

Essa é a diferença entre um agente que *adivinha* e outro que *cita suas fontes*. No Copilot Studio, isso se chama **camada de conhecimento** e é somente leitura por definição: conhecimento informa respostas; **ferramentas** executam ações. Mantenha essas duas ideias separadas para evitar problemas depois.

## Uma breve observação sobre harnesses {#a-quick-note-about-harnesses}

Antes de discutir orquestração, você precisa conhecer um termo do Copilot Studio: **harness**.

Um harness é o **ambiente de execução ao redor do modelo**. Ele determina quais recursos estão disponíveis, qual contexto chega ao modelo, como as respostas são interpretadas e como as ações são executadas. A **orquestração** é uma das tarefas do harness: direcionar o que o agente deve fazer em seguida.

Em termos simples: o **modelo raciocina e gera**, o **harness fornece o ambiente operacional** e a **orquestração direciona o trabalho dentro dele**.

O Copilot Studio oferece quatro harnesses de agente: **Microsoft Copilot**, **Copilot chat**, **Customer Conversation** e **standard**. O Customer Conversation dá suporte a **Customer Assist Agents** para conversas de atendimento por chat e voz; essa experiência está em versão prévia.

Este curso usa o **Microsoft Copilot harness**, projetado para trabalhos com raciocínio intenso e várias etapas, com orquestração aprimorada e orientada a metas.

> [!NOTE] Você explorará o mapa do produto a seguir
> A [Missão 02: fundamentos do Copilot Studio](/pt-br/recruit-nextgen/02-copilot-studio-fundamentals/) primeiro distingue aplicativos, agentes e fluxos de trabalho e depois compara os quatro harnesses de agente. Por enquanto, lembre-se de que um harness é mais abrangente do que sua estratégia de orquestração.

## O diretor: orquestração {#the-director-orchestration}

Agora que você sabe o que é um harness, vamos examinar uma de suas tarefas. A **orquestração** direciona o que o agente faz com uma solicitação: qual conhecimento recuperar, quais tópicos ou ferramentas selecionar e em que ordem.

A orquestração pode seguir caminhos definidos por quem cria o agente, usar um modelo para escolher entre os recursos disponíveis ou combinar as duas abordagens. A abordagem certa depende da previsibilidade do trabalho e da flexibilidade necessária ao agente.

O **Microsoft Copilot harness** usado neste curso pode dividir trabalhos complexos em etapas, agir, revisar os resultados e ajustar sua abordagem:

> **planejar → agir → observar → replanejar**

Você fornece a meta, as instruções, os recursos e os limites. O harness decide como combiná-los para atingir a meta.

![Ciclo de planejamento e ajuste da orquestração orientada a metas](/recruit-nextgen/01-introduction-to-agents/images/01-goal-driven-orchestration-loop.png)

> [!INFO] Seu trabalho mudou
> Você passou de **escrever o roteiro** para **definir o ambiente operacional**. A qualidade do agente agora está na qualidade das suas *instruções, nomes de ferramentas e limites de dados*, não na quantidade de ramificações de conversa desenhadas. Uma ferramenta descrita vagamente não é mais apenas documentação ruim: é uma instrução ruim entregue ao planejador.

<!-- Separate adjacent callouts for Markdownlint. -->

> [!NOTE] Você comparará abordagens de orquestração a seguir
> A [Missão 02: fundamentos do Copilot Studio](/pt-br/recruit-nextgen/02-copilot-studio-fundamentals/) explica como os quatro harnesses de agente diferem e quando cada um é adequado. Você não precisará criar com todos os harnesses para concluir este curso.

## Como agentes e fluxos de trabalho funcionam juntos {#how-agents-and-workflows-work-together}

Um agente e um fluxo de trabalho resolvem partes diferentes de um processo de negócios:

| | Agente | Fluxo de trabalho |
| --- | --- | --- |
| **Melhor em** | Interpretar intenções, raciocinar em meio à ambiguidade e decidir o que deve acontecer em seguida | Executar etapas definidas de modo consistente e previsível |
| **Exemplo** | Determina se um funcionário forneceu informações suficientes para uma solicitação de dispositivo | Recupera o registro do dispositivo e envia o e-mail de aprovação |

A forma como o trabalho **começa** é uma decisão de projeto separada. Um usuário pode pedir que um agente inicie uma tarefa, um agente pode chamar um fluxo de trabalho como ferramenta e um fluxo pode chamar um agente quando uma etapa exige raciocínio. Um agendamento, e-mail ou alteração de registro pode iniciar um fluxo sem transformar o próprio agente em um "agente autônomo".

Neste curso, o `Contoso IT Concierge` interpreta a solicitação do funcionário e decide quando ela está pronta. Em seguida, chama um fluxo de trabalho independente para executar a transação repetível. Você criará essa conexão na Missão 07.

Em toda a solução combinada, estabeleça **limites de controle** para cada ação:

- **Apenas executar** (baixo risco: consultar uma resposta, resumir um documento),
- **Perguntar antes** (risco médio: confirmar antes de enviar ou alterar algo) ou
- **Escalonar** (alto risco: um humano precisa aprovar — por exemplo, um pagamento ou uma exclusão).

> [!TIP] Defina os limites antes dos recursos
> A falha da IA agêntica não é apenas uma frase errada: é uma *ação* errada, executada com confiança em um sistema real. Decida o que o agente e seus fluxos de trabalho podem fazer **antes** de conectá-los aos sistemas de negócios.

## Onde os agentes são criados {#where-agents-get-built}

Agentes podem ser criados por experiências **no-code**, **low-code** e **pro-code**. A interface certa depende de quem cria, de onde o agente será usado e de quanto controle a solução exige.

| Abordagem | Opções da Microsoft | Mais adequada para |
| --- | --- | --- |
| **No-code** | Agent Builder no Microsoft 365 Copilot | Criar rapidamente agentes focados e fundamentados em conteúdo do Microsoft 365 |
| **Low-code** | Microsoft Copilot Studio | Agentes de negócios que precisam de ferramentas, fluxos de trabalho, publicação e governança |
| **Pro-code** | Microsoft 365 Agents SDK, Microsoft Agent Framework e Microsoft Foundry | Aplicativos, orquestração, execução, infraestrutura e implantação personalizados |

> [!TIP] Quer experimentar o Agent Builder?
> Este curso usa o Copilot Studio, por isso não inclui um laboratório do Agent Builder. Para uma introdução prática, conclua o laboratório do Copilot Developer Camp [Fundamentos de agentes declarativos com o Agent Builder](https://microsoft.github.io/copilot-camp/pages/extend-m365-copilot/01-first-agent-builder/). Ele aborda criação, fundamentação, testes e governança de um agente focado no Microsoft 365 Copilot.

Essas abordagens não são níveis rígidos. A escolha certa depende do cenário, de quem cria e do nível de controle necessário. Você ainda não precisa escolher entre elas; por enquanto, o importante é saber que a Microsoft oferece opções em todo esse panorama.

Este curso usa o **Microsoft Copilot Studio**, uma plataforma low-code para criar e governar agentes de negócios. Na [Missão 02](/pt-br/recruit-nextgen/02-copilot-studio-fundamentals/), você o comparará com outras interfaces de criação da Microsoft e aprenderá por que ele se encaixa neste cenário.

## Por que isso se integra ao Microsoft 365 {#why-this-lands-in-microsoft-365}

Os conceitos são universais, mas, neste curso, os agentes que você cria **encontram as pessoas onde elas já trabalham**: no **Microsoft Teams** e na experiência do **Microsoft 365 Copilot**, onde podem usar conhecimento organizacional e Work IQ, agir por meio de ferramentas conectadas e respeitar a identidade e as permissões da organização.

## ✅ Missão concluída {#mission-complete}

Agora você tem o modelo mental. Você pode:

✅ **Comparar experiências de agente**: explicar como as abordagens orientadas a tópicos e a raciocínio diferem, onde se sobrepõem e onde os assistentes de IA se encaixam.

✅ **Explicar os fundamentos dos agentes**: descrever como modelos, instruções e RAG dão suporte ao raciocínio e a respostas fundamentadas.

✅ **Explicar a orquestração**: descrever como a orquestração direciona a recuperação de conhecimento, a seleção de ferramentas e a próxima etapa do trabalho de um agente.

✅ **Explicar o conceito de harness**: distinguir os papéis do modelo, do harness e da orquestração.

✅ **Reconhecer o panorama de criação**: identificar as opções no-code, low-code e pro-code da Microsoft para criar agentes.

⏭️ [Avance para **Fundamentos do Copilot Studio**](/pt-br/recruit-nextgen/02-copilot-studio-fundamentals/) para aprender como seus harnesses funcionam e explorar os blocos de construção que usará ao longo do curso.

Mantenha o foco, Recruit: sua jornada de IA está apenas começando!

## 📚 Recursos táticos {#📚-tactical-resources}

🔗 [Agentes de IA para iniciantes](https://github.com/microsoft/ai-agents-for-beginners)

🔗 [Página inicial da documentação do Copilot Studio](https://learn.microsoft.com/microsoft-copilot-studio/)

🔗 [Escolher um harness no Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview)

🔗 [Copilot Developer Camp](https://aka.ms/copilot-camp) — trilhas de aprendizagem práticas para Agent Builder, Copilot Studio, Microsoft 365 Agents SDK, Agent Framework e Foundry

🔗 [Aplicar recursos de orquestração generativa](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/generative-orchestration) — o conceito, nas palavras da Microsoft

<!-- markdownlint-disable-next-line MD033 -->
<analytics-tag section="recruit-nextgen" mission="01-introduction-to-agents" />
