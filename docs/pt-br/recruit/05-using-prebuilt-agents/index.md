---
prev:
  text: Criação de uma solução para seu agente
  link: /pt-br/recruit/04-creating-a-solution
next:
  text: Crie um agente personalizado usando linguagem natural com IA
  link: /pt-br/recruit/06-create-agent-from-conversation
short-description: Use e personalize um agente de modelo para acelerar a configuração
difficulty: 1
codename: OPERAÇÃO SAFE TRAVELS
time: 30
harness: standard
tags:
  - prebuilt-agents
products:
  - copilot-studio
  - microsoft-365
  - teams
industries:
  - it
created-date: 2025-08-20
last-edited-date: 2026-08-06
---
# 🧰 Missão 05: uso de um agente pré-criado {#mission-05-using-a-pre-built-agent}

<mission-meta />

> [!NOTE]
> As capturas de tela e os arquivos de apoio permanecem em inglês. Use os controles conforme os rótulos fornecidos nas instruções.

🎥 **Assista ao passo a passo**

[![Vídeo de passo a passo: uso de um agente pré-criado](/recruit/05-using-prebuilt-agents/images/video-thumbnail.jpg)](https://www.youtube.com/watch?v=NmXsx8WjWuM "Assista ao passo a passo no YouTube")

## 🎯 Resumo da missão {#mission-brief}

Boas-vindas à sua próxima missão na Copilot Studio Agent Academy. Você está prestes a explorar o mundo dos **agentes pré-criados** — agentes inteligentes, com propósito definido, criados pela Microsoft para acelerar sua implantação e reduzir o tempo até gerar valor.

Em vez de começar do zero, os agentes pré-criados (também chamados de **modelos de agente**) oferecem um ponto de partida com cenários prontos para uso que você pode personalizar e implantar em minutos.

Enquanto você prepara o agente da central de suporte Contoso IT, surge outra necessidade: os funcionários também precisam de ajuda para se preparar para viagens de negócios e encontrar políticas de viagem. Isso está relacionado ao suporte aos funcionários, mas tem um propósito e um domínio de conhecimento distintos. Em vez de expandir o agente de suporte de TI além da sua responsabilidade principal, você pode usar um agente focado no cenário de viagens.

Nesta missão, você fará uma pausa na criação da central de suporte principal para implantar o modelo **Safe Travels**. Você verá como um agente pré-criado pode atender rapidamente a uma nova necessidade, mantendo cada agente focado em uma responsabilidade clara.

> [!IMPORTANT] Esta missão usa a experiência clássica do Copilot Studio
> As capturas de tela desta missão mostram o **harness padrão** do Copilot Studio. Se a interface estiver diferente, confira qual harness o agente usa e consulte o [guia para acessar agentes no harness padrão](https://learn.microsoft.com/pt-br/microsoft-copilot-studio/agents-experience/switch-experiences).

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. Por que os agentes pré-criados aceleram cenários de negócios comuns
1. Como implantar o modelo de agente **Safe Travels**
1. Como personalizar o conhecimento de um agente
1. Como testar e publicar um agente pré-criado

## 🧠 O que são agentes pré-criados? {#what-are-pre-built-agents}

Agentes pré-criados são agentes de IA prontos para uso, criados pela Microsoft, que:

- Atendem a necessidades de negócios comuns (como viagens, RH e suporte de TI)
- Incluem tópicos, frases de gatilho, instruções e conhecimento de exemplo totalmente funcionais.
- Podem ser editados, estendidos e fundamentados com seus próprios dados

Esses agentes são perfeitos para começar rapidamente ou aprender como os agentes são estruturados.

## 🧪 Laboratório 05: comece rapidamente com um agente pré-criado {#lab-05-quickly-get-started-with-a-pre-built-agent}

Neste laboratório, você atenderá à nova necessidade de suporte a viagens selecionando e personalizando um agente pré-criado. O agente Safe Travels é independente e focado, em vez de ser uma extensão do agente da central de suporte Contoso IT.

Vamos começar!

### 5.1 Abrir o Copilot Studio {#_5-1-launch-copilot-studio}

1. Acesse [https://copilotstudio.microsoft.com](https://copilotstudio.microsoft.com)

1. Entre com sua conta corporativa ou escolar do Microsoft 365

### 5.2 Escolher o modelo de agente Safe Travels {#_5-2-choose-the-safe-travels-agent-template}

1. Selecione a guia **Agents** (agentes) no menu à esquerda.
    ![Seleção da guia de agentes](/recruit/05-using-prebuilt-agents/images/5.1.01_agentstab.png)

1. Role até a seção **Start with an agent template** (começar com um modelo de agente). Encontre e selecione o modelo **Safe Travels**.

    ![Escolha do modelo Safe Travels](/recruit/05-using-prebuilt-agents/images/5.1.02_templateselect.png)

1. Observe que o modelo já vem com uma descrição, instruções e conhecimento.

    ![Revisão do modelo](/recruit/05-using-prebuilt-agents/images/template-setup.png)

1. Selecione **Create** (criar).

    ![Modelo Safe Travels com o botão Create](/recruit/05-using-prebuilt-agents/images/create-agent-setup.png)

Isso criará um novo agente no seu ambiente com base na configuração do Safe Travels.

### 5.3 Personalizar o agente {#_5-3-customize-the-agent}

Agora que o agente foi criado, vamos adaptá-lo à sua organização:

1. Vamos equipar o agente com uma fonte de conhecimento adicional para que ele possa responder a perguntas sobre viagens à Europa. Para isso, role até a seção **knowledge** (conhecimento) e selecione **Add knowledge** (adicionar conhecimento)

    ![Seção Knowledge do Safe Travels com Add knowledge](/recruit/05-using-prebuilt-agents/images/knowledge.png)

1. Selecione **Public websites** (sites públicos)

    ![Opções de fontes de conhecimento com Public websites](/recruit/05-using-prebuilt-agents/images/public-website.png)

1. No campo de texto, cole **<https://european-union.europa.eu/>** e selecione **Add** (adicionar)

    ![Campo de site público com a URL da União Europeia](/recruit/05-using-prebuilt-agents/images/paste-add.png)

1. Selecione **Add to agent** (adicionar ao agente)

    ![Fonte de conhecimento pronta para ser adicionada ao agente](/recruit/05-using-prebuilt-agents/images/add-to-agent.png)

### 5.4 Testar e publicar {#_5-4-test-and-publish}

1. Selecione **Test** (testar) para abrir o painel de teste.

1. Experimente frases como:

    - `“Preciso de visto para viajar dos EUA para Amsterdã?”`
    - `“Quanto tempo leva para obter um passaporte dos EUA?”`
    - `“Onde fica a embaixada dos EUA mais próxima de Valência, na Espanha?”`

1. Confirme se o agente responde com informações precisas e úteis e observe o Activity Map (mapa de atividades) para ver de onde ele recuperou as informações.

    ![Resposta do Safe Travels a uma pergunta sobre passaporte](/recruit/05-using-prebuilt-agents/images/response-passport.png)

1. Quando estiver pronto, selecione **Publish** (publicar).

    ![Agente Safe Travels com o botão Publish](/recruit/05-using-prebuilt-agents/images/publish-1.png)

1. Selecione **Publish** novamente na caixa de diálogo
    ![Caixa de diálogo de confirmação da publicação do Safe Travels](/recruit/05-using-prebuilt-agents/images/publish-2.png)

1. Opcionalmente, adicione o agente ao Microsoft Teams usando o recurso integrado **Channels** (canais).

> [!NOTE] 🧳 Objetivo bônus
> Experimente fundamentar o agente Safe Travels com um site do SharePoint ou arquivo de perguntas frequentes para torná-lo mais relevante às políticas de viagem da sua empresa.

## ✅ Missão concluída {#mission-complete}

Agora você concluiu com sucesso:

- **Seleção de modelo**: escolheu um agente pré-criado para uma necessidade de negócios específica
- **Implantação do agente**: implantou o modelo **Safe Travels**
- **Personalização do conhecimento**: adicionou um site público como fonte de conhecimento
- **Teste e publicação**: testou e publicou seu agente personalizado

Você usou um agente focado para atender à necessidade de suporte a viagens sem adicionar responsabilidades não relacionadas ao agente da central de suporte Contoso IT. Na próxima missão, você retornará ao cenário principal do curso e criará esse agente de suporte personalizado do zero.

Agora, continue na [Missão 06: crie um agente personalizado](/pt-br/recruit/06-create-agent-from-conversation/).

## 📚 Recursos táticos {#tactical-resources}

- [Criar e excluir agentes](https://learn.microsoft.com/microsoft-copilot-studio/authoring-first-bot?WT.mc_id=power-172617-ebenitez)
- [Adicionar conhecimento a um agente](https://learn.microsoft.com/microsoft-copilot-studio/knowledge-add-existing-copilot)
- [Assistir ao passo a passo do Safe Travels](https://www.youtube.com/watch?v=NmXsx8WjWuM)

<analytics-tag section="recruit" mission="05-using-prebuilt-agents" />
