---
prev:
  text: Configuração do curso
  link: /pt-br/recruit/00-course-setup
next:
  text: Fundamentos do Copilot Studio
  link: /pt-br/recruit/02-copilot-studio-fundamentals
short-description: >-
  Entenda conceitos de IA conversacional, LLMs e agentes autônomos versus
  declarativos
difficulty: 1
codename: OPERAÇÃO DECODIFICAR AGENTES DE IA
time: 30
harness: standard
tags:
  - fundamentals
products:
  - copilot-studio
industries:
  - it
created-date: 2025-08-20
last-edited-date: 2026-08-06
---
# 🚨 Missão 01: introdução aos agentes {#mission-01-introduction-to-agents}

<mission-meta />

> [!NOTE]
> As capturas de tela e os arquivos de apoio permanecem em inglês. Use os controles conforme os rótulos fornecidos nas instruções.

🎥 **Assista ao passo a passo**

[![Vídeo de passo a passo: introdução aos agentes](/recruit/01-introduction-to-agents/images/video-thumbnail.jpg)](https://www.youtube.com/watch?v=BhPz_zicUnM "Assista ao passo a passo no YouTube")

## 🎯 Resumo da missão {#mission-brief}

Boas-vindas, Recruit. Antes de mergulharmos na criação de agentes, você precisa compreender bem os conceitos de IA que os impulsionam. Esta missão fornecerá conhecimentos fundamentais de IA conversacional, modelos de linguagem grandes (LLMs), geração aumentada por recuperação (RAG) e os tipos de agentes que você pode criar no Copilot Studio.

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. O que é IA conversacional
1. Como os modelos de linguagem grandes (LLMs) impulsionam experiências de chat  
1. O que a geração aumentada por recuperação (RAG) acrescenta  
1. A diferença entre agentes conversacionais e agentes autônomos  
1. Como os agentes no Copilot Studio aproveitam esses conceitos  

Vamos começar!

## O que é IA conversacional? {#what-is-conversational-ai}

IA conversacional é qualquer sistema capaz de entender, processar e responder à linguagem humana (texto ou fala) de maneira natural. Pense nos chatbots de sites que ajudam a descobrir onde está seu pedido ou nos assistentes pessoais virtuais dos seus aplicativos favoritos. Nos bastidores, a maioria das IAs conversacionais modernas depende de modelos de linguagem grandes (LLMs).

## Introdução aos modelos de linguagem grandes (LLMs) {#large-language-models-llms-101}

No núcleo da maioria dos sistemas de IA conversacional estão os **modelos de linguagem grandes**, redes neurais treinadas com quantidades enormes de texto. Esses modelos aprendem os padrões estatísticos da linguagem para gerar frases coerentes, responder a perguntas, sugerir ideias ou até criar conteúdo. Pontos essenciais para entender:

1. **Dados de treinamento:** os LLMs ingerem terabytes de texto (páginas da web, livros, poemas, artigos). Esse “conhecimento de mundo” permite responder sobre muitos assuntos.  
1. **Tokenização:** o texto é dividido em unidades menores chamadas tokens (palavras, subpalavras ou caracteres). O modelo prevê um token por vez.  
1. **Janela de contexto:** cada LLM tem um limite de tokens que consegue “ver” de uma só vez. Além desse limite, os tokens anteriores são reduzidos.  
1. **Uso de prompts:** você interage com um LLM enviando um prompt (sua pergunta ou solicitação em um bloco de texto). Quanto melhor o prompt, mais focada e relevante será a resposta do LLM.  

> [!TIP] Dica profissional
> Uma analogia comum é que um LLM se parece com um “preenchimento automático superinteligente”. Ele não entende o significado como um cérebro humano, mas é extremamente bom em prever a próxima palavra (ou expressão) mais adequada em uma sequência.

## Geração aumentada por recuperação (RAG) {#retrieval-augmented-generation-rag}

Quando os LLMs dependem apenas de dados estáticos de treinamento, podem alucinar ou ficar desatualizados. A RAG resolve isso permitindo que o modelo “consulte” informações recentes antes de compor uma resposta. Em linhas gerais, a RAG funciona assim:

1. **Consulta do usuário:** um usuário faz uma pergunta (por exemplo, “Quais são as novidades sobre os resultados trimestrais da Contoso?”).  
1. **Etapa de recuperação:** o sistema consulta uma fonte de conhecimento (documentos, sites públicos, bancos de dados internos, bibliotecas do SharePoint etc.) para encontrar informações relevantes.  
1. **Aumento:** os dados recuperados são acrescentados ao final ou ao início antes do envio ao LLM.
1. **Geração:** o LLM ingere a pergunta do usuário e o contexto recuperado e gera uma resposta fundamentada em dados atualizados.  

Com RAG, seu agente pode consultar wikis internas da empresa, APIs ou uma base de conhecimento de perguntas frequentes — e retornar respostas que não se limitam aos dados estáticos usados no treinamento do modelo.

## Agentes conversacionais versus autônomos {#conversational-vs-autonomous-agents}

No contexto do Copilot Studio, o termo **agente** pode se referir a várias modalidades de assistentes de IA. É útil diferenciar:

**Agentes conversacionais:**

- Exigem diálogo bidirecional (texto ou fala) para funcionar.
- Mantêm o contexto ao longo de vários turnos de uma conversa.
- Podem se conectar a ferramentas externas ou APIs (por exemplo, chamar um fluxo do Power Automate, enviar convites de calendário, manipular dados no Dataverse).
- São ideais para suporte ao cliente, perguntas frequentes, interações guiadas ou perguntas e respostas simples.
  - Exemplos:
    - Um agente no Microsoft Teams que responde a perguntas sobre políticas de RH.  
    - Um agente em um site público que responde a perguntas sobre seus produtos.

**Agentes autônomos:**

- Vão além da troca de mensagens; podem iniciar e **executar ações** em nome do usuário.
- Usam ciclos de raciocínio de LLMs (pense em “planejar → agir → observar → replanejar”) para concluir tarefas.
- Também podem se conectar a ferramentas externas ou APIs (por exemplo, chamar um fluxo do Power Automate, enviar convites de calendário, manipular dados no Dataverse).
- Operam sem prompts humanos constantes. Uma vez acionados, podem lidar com processos de várias etapas de forma autônoma.
  - Exemplos:  
    - Um agente que gera um roteiro de viagem, reserva voos e envia confirmações por e-mail assim que você insere uma solicitação de viagem no sistema de back-end.  
    - Um agente “Resumidor de reuniões” que participa de uma chamada do Teams, transcreve-a em tempo real e escreve um resumo executivo no OneNote.  

> [!INFO] Diferença principal
> Agentes conversacionais aguardam a entrada do usuário e exigem uma troca de diálogo para funcionar. Agentes autônomos podem executar tarefas com base em gatilhos externos e realizar ações sem interação humana.

## Agentes no Copilot Studio {#agents-in-copilot-studio}

O **Copilot Studio** unifica cenários conversacionais e autônomos em uma única estrutura. Veja como ele ajuda você a criar agentes:

1. **Designer visual de agentes:** uma tela de arrastar e soltar para criar, testar e implantar seus agentes.
1. **Seleção de modelo (LLM):** escolha entre vários modelos de IA (OpenAI, Anthropic, modelos personalizados) para selecionar o melhor LLM para o cenário do agente.  
1. **Conhecimento:** use integrações prontas com SharePoint, OneDrive, Dataverse etc., habilitando RAG de forma nativa.  
1. **Ferramentas:** conecte ferramentas externas ou APIs para permitir que seu agente execute ações (por exemplo, chamar um fluxo do Power Automate, enviar convites de calendário, manipular dados no Dataverse).
1. **Suporte multimodal:** os agentes do Copilot Studio oferecem suporte a uploads de arquivos e conversas por voz.
1. **Publicação e distribuição:** quando seu agente estiver pronto, você poderá publicá-lo no Microsoft 365 Copilot, incorporá-lo ao seu site ou escolher entre vários outros canais de implantação.

## ✅ Missão concluída {#mission-complete}

Você concluiu com sucesso:

- **Modelos de linguagem grandes**: explicou como os LLMs entendem e geram linguagem
- **Geração aumentada por recuperação**: descreveu como a RAG fundamenta respostas em informações atuais
- **Comportamento dos agentes**: diferenciou agentes conversacionais de agentes autônomos
- **Copilot Studio**: identificou como o Copilot Studio combina IA, conhecimento, ferramentas e canais de publicação

Agora, continue na [Missão 02: fundamentos do Copilot Studio](/pt-br/recruit/02-copilot-studio-fundamentals/).

## 📚 Recursos táticos {#tactical-resources}

- [Documentação do Copilot Studio](https://learn.microsoft.com/microsoft-copilot-studio/)

<analytics-tag section="recruit" mission="01-introduction-to-agents" />
