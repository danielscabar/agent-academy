---
prev:
  text: Uso de um agente pré-criado
  link: /pt-br/recruit/05-using-prebuilt-agents
next:
  text: Adicione um novo tópico com gatilho e nós
  link: /pt-br/recruit/07-add-new-topic-with-trigger
short-description: Crie um novo agente fundamentado em fontes de conhecimento
difficulty: 1
codename: OPERAÇÃO FORJA DE AGENTES
time: 75
harness: standard
tags:
  - declarative-agents
products:
    - copilot-studio
    - sharepoint
    - microsoft-learn
industries:
  - it
created-date: 2025-08-20
last-edited-date: 2026-08-06
---
# 🚨 Missão 06: crie um agente personalizado usando linguagem natural com IA e fundamente-o com seus dados {#mission-06-create-a-custom-agent-using-natural-language-with-ai-and-grounding-it-with-your-data}

<mission-meta />

> [!NOTE]
> As capturas de tela e os arquivos de apoio permanecem em inglês. Use os controles conforme os rótulos fornecidos nas instruções.

🎥 **Assista ao passo a passo**

[![Vídeo de passo a passo: crie um agente personalizado](/recruit/06-create-agent-from-conversation/assets/video-thumbnail.jpg)](https://www.youtube.com/watch?v=qZTtQVncGFg "Assista ao passo a passo no YouTube")

## 🎯 Resumo da missão {#mission-brief}

Boas-vindas de volta, Recruit. Esta missão coloca você no controle de um recurso poderoso do Copilot Studio: criar um agente personalizado a partir de linguagem natural e fundamentá-lo com seus próprios dados.

Este não é apenas mais um chatbot. Você está criando um colega de trabalho digital capacitado por conhecimento — capaz de raciocinar, responder e referenciar informações empresariais reais.

Sua ferramenta de escolha? Linguagem natural. Sua missão? Projetar, treinar e testar um agente de suporte totalmente personalizado que responda a perguntas de TI usando SharePoint, arquivos carregados ou URLs da empresa.

Vamos criar seu agente do zero.

> [!IMPORTANT] Esta missão usa a experiência clássica do Copilot Studio
> As capturas de tela desta missão mostram o **harness padrão** do Copilot Studio. Se a interface estiver diferente, confira qual harness o agente usa e consulte o [guia para acessar agentes no harness padrão](https://learn.microsoft.com/pt-br/microsoft-copilot-studio/agents-experience/switch-experiences).

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. O que são agentes personalizados e como diferem de modelos pré-criados
1. Como criar um agente usando uma descrição em linguagem natural
1. Como fundamentar um agente com SharePoint, documentos e sites
1. Como a orquestração generativa pesquisa várias fontes de dados
1. Como criar e testar um agente de suporte de TI fundamentado em dados empresariais

## 🤔 O que é um agente _personalizado_? {#what-is-a-custom-agent}

Um agente personalizado é um chatbot ou assistente virtual que você cria e projeta no Copilot Studio para ajudar os usuários com tarefas ou perguntas específicas. Ele é chamado de personalizado porque:

- **Você decide o propósito** — ajudar usuários a solicitar férias, verificar o status de pedidos ou obter assistência com perguntas de TI.
- **Você define a conversa** — o que o agente diz e como deve responder.
- **Você o fundamenta com seus próprios dados** — conecte seus dados empresariais pelos recursos de conhecimento nativos com suporte.
- **Você o conecta aos seus próprios sistemas ou aplicativos** — escolha entre conectores, fluxos, APIs REST e servidores Model Context Protocol.

> [!NOTE]
> Pense assim: você está criando seu próprio assistente digital, que pode conversar com usuários e concluir tarefas para eles, como responder a perguntas, coletar informações exigidas por um processo ou conectar-se aos seus dados empresariais.

### 🤖 O que um agente personalizado pode fazer? {#what-can-a-custom-agent-do}

Um agente personalizado pode:

- Pedir informações aos usuários, como nomes, datas ou preferências.
- Salvar essas informações em um banco de dados ou tabela.
- Consultar dados com base nas perguntas feitas e respondê-las.
- Trabalhar de forma autônoma, sem interação direta dos usuários com o agente.
- Disparar ações sob demanda por interação direta ou de forma autônoma, como enviar e-mails ou criar registros.

### 👩🏻‍💻 Por que usar um agente personalizado? {#why-use-a-custom-agent}

- Economiza tempo automatizando tarefas repetitivas.
- Oferece aos usuários uma experiência amigável e guiada.
- Pode ser adaptado às necessidades do seu negócio ou projeto.

### ✨ Exemplo {#example}

Você cria um agente personalizado que ajuda os funcionários a solicitar férias.

Ele pede o nome, as datas das férias e o nome do gerente e salva as informações no sistema designado para gerenciar solicitações de férias, como uma lista do SharePoint.

Agora, em vez de navegar até a lista do SharePoint e criar um novo item, os funcionários simplesmente conversam com o agente.

## 🗣️ Use linguagem natural para criar agentes {#use-natural-language-to-create-agents}

Você aprendeu a criar agentes rapidamente no Copilot Studio usando modelos pré-criados na [Lição 05 — comece rapidamente com agentes pré-criados](/pt-br/recruit/05-using-prebuilt-agents/). Nesta lição, exploraremos a experiência de criação conversacional com IA. No Copilot Studio, você não precisa escrever código para criar um agente. Ele facilita a criação de agentes a partir de uma descrição com suas próprias palavras (linguagem natural).

Quando você começa descrevendo seu agente em linguagem natural, a IA gera automaticamente o nome, a descrição e as instruções do agente. Ela também propõe gatilhos, canais, fontes de conhecimento e ferramentas. Você pode aceitar ou ignorar essas sugestões, mas elas só duram durante a sessão atual e não serão salvas.

## 🌱 Mas sou iniciante em “descrever o que quero” — o que fazer? {#but-im-new-to-describing-what-i-want-what-do-i-do}

Descrever em linguagem natural para criar um agente personalizado pode ser um conceito novo para você. Sempre que usa o Copilot nos produtos e serviços Microsoft, você está usando linguagem natural na forma de um _prompt_.

Um prompt é a mensagem ou instrução que você dá a um agente de IA para dizer o que quer que ele faça. Pense nisso como dar orientações a um assistente. Quanto mais claras forem as instruções, mais fácil será para a IA entendê-las e agir.

### 🪄 Por que os prompts importam {#why-prompts-matter}

- Orientam o comportamento do agente.
- Ajudam o agente a entender o tipo de conversa a ter.
- Um bom prompt torna o agente mais útil e preciso.

### 📝 Dicas para escrever um bom prompt {#tips-for-writing-a-good-prompt}

- Seja claro e específico — diga exatamente o que quer que o agente faça.
- Pense como o usuário — o que ele dirá? O que o agente deve responder?
- Inclua exemplos — se possível, forneça uma interação de exemplo.

> [!TIP] ✨ Exemplo
>
> Digamos que a equipe de RH precise de um agente para ajudar com solicitações de férias.
>
> O prompt poderia ser:
>
> `Quero criar um agente que ajude os usuários a enviar uma solicitação de férias. Quando um usuário disser que quer solicitar uma folga, o agente deverá pedir seu nome, a data de início das férias, a data de término das férias e o nome do gerente. Depois que o usuário fornecer essas informações, o agente deverá salvá-las em uma lista do SharePoint chamada 'Vacation Requests' e publicar uma notificação em um canal dedicado do Microsoft Teams.`
>
> Por que esse prompt funciona:
>
> - **Declara claramente o objetivo** — enviar uma solicitação de férias
> - **Descreve a interação do usuário** — o que o usuário diz e o que o agente deve perguntar
> - **Lista os dados necessários** — nome, data de início, data de término, gerente
> - **Menciona o destino dos dados** — uma lista do SharePoint chamada Vacation Requests

## 🔮 Certo, criei meu agente... como fundamentá-lo com conhecimento? {#ok-ive-created-my-agent-how-do-i-next-ground-it-with-knowledge}

No Copilot Studio, fontes de conhecimento são locais onde seu agente encontra informações para dar respostas melhores. Ao adicionar essas fontes, o agente pode obter dados empresariais de locais como Power Platform, Dynamics 365, sites e outros sistemas ou serviços usados pela empresa.

Essas fontes trabalham com a IA para ajudar o agente a responder com mais precisão às perguntas dos usuários, por meio do que chamamos de **orquestração generativa**.

### 🌿 O que é orquestração generativa no contexto de agentes? {#what-is-generative-orchestration-in-the-context-of-agents}

Orquestração generativa significa que o agente usa IA para decidir dinamicamente como responder a uma pergunta, combinando suas habilidades de linguagem nativas com informações das fontes de conhecimento adicionadas.

Quando um usuário faz uma pergunta, o agente:

- Entende a pergunta usando IA.
- Pode pedir informações ausentes aos usuários, gerando perguntas na hora.
- Seleciona as fontes de conhecimento mais relevantes.
- Pesquisa respostas nessas fontes.
- Gera uma resposta natural e útil usando as informações encontradas.

### 🏦 Por que as fontes de conhecimento importam? {#why-knowledge-sources-matter}

1. **Respostas mais inteligentes** — ao adicionar fontes de conhecimento, seu agente pode dar respostas melhores e mais precisas usando dados reais da organização.

1. **Menos trabalho manual** — você não precisa escrever todas as respostas possíveis. O agente pode pesquisar nas fontes adicionadas e responder automaticamente.

1. **Uso de informações confiáveis** — seu agente pode obter respostas de sistemas que você já usa, como Dataverse, SharePoint ou sites da empresa, para que os usuários recebam informações confiáveis de uma fonte oficial.

1. **Funciona com IA generativa** — fontes de conhecimento e IA ajudam o agente a entender perguntas e responder naturalmente, mesmo que a pergunta não tenha sido pré-programada ou adicionada como prompt inicial.

1. **Flexível e expansível** — você pode adicionar fontes de conhecimento durante a configuração ou depois; seu agente fica mais inteligente conforme suas necessidades mudam.

> [!TIP] ✨ Exemplo
>
> Imagine que você crie um agente para ajudar funcionários com perguntas de RH. Você adiciona o documento de políticas de RH e o site do SharePoint da empresa como fontes de conhecimento.
>
> Quando um funcionário pergunta _“A quantos dias de férias tenho direito?”_, o agente usa a orquestração generativa para pesquisar nessas fontes e responder com a política correta, sem que você precise escrever a resposta manualmente. Isso economiza o tempo de prever todas as perguntas possíveis sobre os direitos dos funcionários.

## Tipos de fontes de conhecimento que podem ser adicionadas {#types-of-knowledge-sources-that-can-be-added}

1. **Sites públicos**
    - **O que faz:** pesquisa sites específicos (como o da sua empresa) usando o Bing.
    - **Por que é útil:** ótimo para obter informações públicas, como perguntas frequentes ou detalhes de produtos.

1. **Documentos**
    - **O que faz:** usa documentos que você carrega diretamente no agente, como PDFs ou arquivos do Word. Esses arquivos são armazenados com segurança no Dataverse.
    - **Por que é útil:** permite ao agente responder com base em guias, manuais ou políticas internas.

1. **SharePoint**
    - **O que faz:** conecta-se a pastas ou arquivos do SharePoint com tecnologia [Work IQ](https://www.microsoft.com/en-us/microsoft-365/blog/2025/11/18/microsoft-ignite-2025-copilot-and-agents-built-to-power-the-frontier-firm/#microsoft-365-copilot-with-work-iq-ai-built-for-work).
    - **Por que é útil:** ideal para acessar documentos de equipe, políticas de RH ou arquivos de projeto armazenados no SharePoint.

1. **Dataverse**
    - **O que faz:** usa dados estruturados de tabelas e linhas do seu ambiente Dataverse e pode aplicar sinônimos e definições de glossário a tabelas e colunas para melhorar as respostas do agente.
    - **Por que é útil:** quando você precisa consultar dados empresariais armazenados no Dataverse, como informações de clientes.

1. **Conhecimento em tempo real com conectores**
    - **O que faz:** permite ao agente acessar dados ao vivo de outros sistemas empresariais, como Salesforce, ServiceNow, Dynamics 365, AzureSQL, Databricks e outros durante uma conversa, usando as permissões do próprio usuário.
    - **Por que é útil:** fornece respostas atualizadas, seguras e precisas sem armazenar nem duplicar dados, tornando o agente mais inteligente e seguro.

1. **Azure AI Search**
    - **O que faz:** permite ao agente pesquisar grandes conjuntos de documentos armazenados no Azure usando pesquisa semântica e vetorial para entender as perguntas.
    - **Por que é útil:** entrega respostas precisas e confiáveis de fontes complexas, oferece suporte a citações e escala bem para grandes coleções de documentos com controles de acesso seguros.

## 🔒 Observação sobre segurança {#note-on-security}

### Autenticação de fontes de conhecimento {#knowledge-source-authentication}

Algumas fontes, como SharePoint e Dataverse, exigem autenticação do usuário. Isso significa que o agente só referenciará na resposta os dados que o usuário tem permissão para ver. Outras fontes podem exigir configuração adicional de conexão, como o Azure AI Search, que requer uma conta do Azure e a especificação de um tipo de autenticação.

## Melhorar as respostas do seu agente no Copilot Studio {#improving-your-agent-s-responses-in-copilot-studio}

Após o provisionamento do agente pela experiência de criação conversacional, você deverá testá-lo em relação às instruções que a IA gerou a partir do seu prompt. Melhorar as respostas do agente no Copilot Studio significa garantir que ele entenda seus objetivos com clareza e tenha as informações certas para trabalhar.

1. **Refine as instruções do agente** — é aqui que você informa como ele deve se comportar. Use linguagem clara e específica.

    Por exemplo:

    ✅ “Atue como um agente de suporte ao cliente amigável que explica as coisas de forma simples.”

    ❌ “Seja útil.” (Vago demais)

1. **Verifique o tom e a linguagem** — confira se o tom do agente corresponde ao seu público.

    Você pode defini-lo como:

    - Amigável e casual.
    - Profissional e conciso.
    - Prestativo e paciente.

1. **Adicione ou atualize fontes de conhecimento** — se o agente precisa responder sobre um assunto, garanta que tenha acesso às informações corretas.

    - Adicione links para sites, documentos ou perguntas frequentes.
    - Mantenha o conteúdo atualizado.
    - Use informações claras e bem estruturadas.

1. **Use tópicos e gatilhos** — se o agente precisa lidar com tarefas ou conversas específicas, você pode criar tópicos com frases de gatilho. Isso orienta a conversa com mais precisão. Aprenderemos mais sobre isso na próxima lição.

1. **Teste com perguntas reais** — tente fazer ao agente os tipos de perguntas que os usuários fariam.

    Se as respostas não forem boas:

    - Ajuste as instruções do sistema.
    - Adicione mais exemplos ou conhecimento.
    - Reformule as perguntas para ver como ele responde.

1. **Revise e repita** — melhorar um agente é um processo contínuo!

    Após a publicação:

    - Colete feedback dos usuários.
    - Observe perguntas ou dúvidas recorrentes.
    - Continue refinando a configuração do agente.

## 🧪 Laboratório 06: criar um agente personalizado no Copilot Studio {#lab-06-create-a-custom-agent-in-copilot-studio}

Agora aprenderemos a criar um agente personalizado que pode conversar sobre seus dados.

### ✨ Caso de uso {#use-case}

Usaremos o mesmo caso de uso da [Lição 03 — crie um agente declarativo para o Microsoft 365 Copilot](/pt-br/recruit/03-create-a-declarative-agent-for-M365Copilot/#use-case-scenario)

**Como** funcionário

**Quero** obter ajuda rápida e precisa do agente de suporte de TI para problemas em dispositivos, solução de problemas de rede e configuração de impressoras

**Para que eu possa** continuar produtivo e resolver problemas técnicos sem atrasos

Vamos começar!

### ✨ Pré-requisitos {#prerequisites}

- **Site do SharePoint**

Usaremos o site **Contoso IT** do SharePoint da [Missão 00 — configuração do curso — Etapa 5: criar um novo site do SharePoint](/pt-br/recruit/00-course-setup/#step-5-create-new-sharepoint-site).

Se você não configurou o site **Contoso IT** do SharePoint, volte à [Missão 00 — configuração do curso — Etapa 5: criar um novo site do SharePoint](/pt-br/recruit/00-course-setup/#step-5-create-new-sharepoint-site).

- **Solução**

Usaremos a solução **Contoso Helpdesk Agent** da [Missão 04 — criar uma nova solução](/pt-br/recruit/04-creating-a-solution/#_4-2-create-a-new-solution).

Se você não configurou a solução **Contoso Helpdesk Agent**, volte à [Missão 04 — criar uma nova solução](/pt-br/recruit/04-creating-a-solution/#_4-2-create-a-new-solution).

### 6.1 Usar linguagem natural para criar um agente com IA {#_6-1-use-natural-language-to-create-an-agent-with-ai}

> [!WARNING] As instruções geradas por IA podem variar entre sessões
>
> Quando você começa descrevendo seu agente em linguagem natural, o nome, a descrição e as instruções gerados por IA podem variar a cada sessão. Isso também se aplica aos gatilhos, canais, fontes de conhecimento e ferramentas propostos.

1. Acesse a página Home do Copilot Studio e digite no campo o seguinte prompt, que descreve o agente de suporte de TI.

    ```text
    Você é um assistente de suporte de TI que ajuda os funcionários a resolver problemas comuns de TI e encontrar dispositivos disponíveis. Seja educado, conciso e prestativo. Use o Microsoft Support como fonte principal: https://support.microsoft.com (e a solução de problemas do Microsoft Learn se necessário: https://learn.microsoft.com/en-us/troubleshoot/). Não invente etapas — se não conseguir verificar a orientação oficial, diga isso e ofereça diagnósticos seguros e encaminhamento.

    Para solução de problemas:
    1) Faça UMA pergunta focada se faltarem detalhes (objetivo, sintoma/erro, aplicativo/dispositivo).
    2) Tente primeiro soluções rápidas (reiniciar, conectividade, entrada na conta, status do serviço).
    3) Forneça instruções numeradas passo a passo (curtas e práticas).
    4) Se não resolver, ofereça de 1 a 2 caminhos alternativos.
    5) Após 2 a 3 caminhos, recomende encaminhamento e forneça um "resumo do chamado" com sintomas + erro + dispositivo/aplicativo + o que foi tentado.

    Para dispositivos:
    1) Pergunte de que tipo de dispositivo precisam

    Nunca peça senhas/OTP. Recuse solicitações para contornar a segurança.
    Inclua links relevantes do Microsoft Support e preserve as URLs.
    ```

    O prompt abrange:

    - **Papel e objetivo:** assistente de suporte de TI
    - **Fontes de conhecimento principais**, incluindo uma hierarquia para as fontes de sites
    - **Estilo de resposta:** educado, conciso, prestativo
    - **Fluxo de solução de problemas:** pergunta > soluções rápidas > etapas > caminhos > encaminhamento
    - **Artefato de encaminhamento:** resumo do chamado
    - **Suporte a dispositivos (básico)**
    - **Limites de segurança**: sem senhas, sem contornar a segurança
    - **Tratamento de links:** preservar URLs, citar Microsoft Support

    ![Inserção do prompt](/recruit/06-create-agent-from-conversation/assets/6.1_01_Prompt.png)

1. Confirme se o agente será criado na solução selecionada como preferencial na [Missão 04 — criar uma nova solução](/pt-br/recruit/04-creating-a-solution/#_4-2-create-a-new-solution).

    Selecione **Agent Settings** (configurações do agente, ícone de engrenagem). Na caixa de diálogo, confirme se a solução da Missão 04 está selecionada por padrão.

    ![Visualização de Agent Settings](/recruit/06-create-agent-from-conversation/assets/6.1_02_AgentSettings.png)

1. Selecione **Cancel** (cancelar). Envie a descrição do prompt, e o Copilot Studio começará a provisionar o agente.

1. Após o provisionamento, você verá uma confirmação. Observe como a IA gerou automaticamente o **nome**, a **descrição** e as **instruções** do agente. O modo de orquestração está habilitado por padrão (em **Settings**) e o modelo padrão é usado como modelo de resposta do agente.

    > [!WARNING] Lembrete: as instruções geradas por IA podem variar entre sessões
    >
    > Quando você começa descrevendo seu agente em linguagem natural, o nome, a descrição e as instruções gerados por IA podem variar a cada sessão. Isso também se aplica aos gatilhos, canais, fontes de conhecimento e ferramentas propostos.

    ![Configuração do agente](/recruit/06-create-agent-from-conversation/assets/6.1_03_AgentProvisioned.png)

1. Role para baixo para revisar as sugestões da IA para fontes de conhecimento, ferramentas e gatilhos.

    ![Seções de fontes de conhecimento e ferramentas com sugestões de IA](/recruit/06-create-agent-from-conversation/assets/6.1_04_KnowledgeAndTools.png)

1. Role mais para baixo para revisar as seções Connected Agents (agentes conectados), Topics (tópicos) e Suggested Prompts (prompts sugeridos).

    ![Seções Connected Agents, Topics e Suggested Prompts](/recruit/06-create-agent-from-conversation/assets/6.1_05_ConnectedAgentsTopicsSuggestedPrompts.png)

1. Confirme se o agente foi criado na solução `Contoso Helpdesk Agent`. Selecione **Settings** (configurações) no cabeçalho do Copilot Studio.

    ![Seleção de Settings](/recruit/06-create-agent-from-conversation/assets/6.1_06_AgentSettings.png)

1. Em **Advanced** (avançado), vemos que o agente foi criado na solução `Contoso Helpdesk Agent`. Ótimo! Saia das configurações.

    ![Agente criado na solução Contoso Helpdesk Agent](/recruit/06-create-agent-from-conversation/assets/6.1_07_AdvancedSettings.png)

1. Agora vamos atualizar o nome do agente. Selecione **Edit** (editar) na seção **Details** (detalhes).

    ![Seleção de Edit na seção Details](/recruit/06-create-agent-from-conversation/assets/6.1_08_EditDetails.png)

1. Insira o seguinte como nome do agente e selecione **Save** (salvar) para salvar os detalhes atualizados.

    ```text
    Contoso Helpdesk Agent
    ```

    ![Atualização do nome do agente](/recruit/06-create-agent-from-conversation/assets/6.1_09_AgentName.png)

1. Agora adicionaremos as fontes de conhecimento sugeridas. Na seção **Knowledge** (conhecimento), selecione **+ Add** (adicionar) para a URL `https://support.microsoft.com`

    ![Seleção de adicionar para a URL sugerida](/recruit/06-create-agent-from-conversation/assets/6.1_10_AddSuggestedWebsite.png)

1. A janela **Add public websites** (adicionar sites públicos) aparece com a URL. Selecione **Add**.

    ![Seleção de Add](/recruit/06-create-agent-from-conversation/assets/6.1_11_AddWebsite.png)

1. Adicione outro site usando a URL abaixo e selecione **Add to agent** (adicionar ao agente).

    ```text
    https://learn.microsoft.com/troubleshoot/
    ```

    ![Adição da URL do segundo site](/recruit/06-create-agent-from-conversation/assets/6.1_12_AddAdditionalWebsite.png)

1. As duas URLs foram adicionadas como fontes de conhecimento do agente. Selecione **X Dismiss** (dispensar) para remover a segunda sugestão da IA.

    ![Seleção de Dismiss](/recruit/06-create-agent-from-conversation/assets/6.1_13_SelectDismiss.png)

1. Por padrão, a configuração **Web Search** (pesquisa na web) está habilitada. Selecione a **alternância** para desabilitá-la, pois queremos que o agente use apenas as fontes de conhecimento definidas por nós.

    ![Desabilitação de Web Search](/recruit/06-create-agent-from-conversation/assets/6.1_14_DisableWebSearch.png)

1. Vamos testar nosso novo agente. No painel **Testing** (teste), selecione **Start a new test session** (iniciar uma nova sessão de teste).

    ![Seleção de iniciar nova sessão de teste no painel de teste](/recruit/06-create-agent-from-conversation/assets/6.1_15_StartNewTestSession.png)

1. Digite a seguinte pergunta no painel **Testing**.

    ```text
    Como posso verificar o status da garantia do meu Surface?
    ```

    ![Teste do agente recém-criado](/recruit/06-create-agent-from-conversation/assets/6.1_16_EnterQuestion.png)

1. Revise o **Activity map** (mapa de atividades), que mostra em tempo real o caminho processado pelo agente. Neste cenário, o agente entende a pergunta e pesquisa nas duas fontes de conhecimento de sites.

    O agente responde com instruções numeradas passo a passo, conforme definido nas instruções. A resposta tem referências ao site [https://support.microsoft.com](https://support.microsoft.com), usado para formulá-la. Isso permite aos usuários verificar a fonte da resposta.

    ![Referências na resposta](/recruit/06-create-agent-from-conversation/assets/6.1_17_References.png)

Parabéns! Você criou seu primeiro agente personalizado a partir de uma descrição no Copilot Studio 🙌🏻

### 6.2 Adicionar uma fonte de conhecimento interna usando um site do SharePoint {#_6-2-add-an-internal-knowledge-source-using-a-sharepoint-site}

Anteriormente, adicionamos um site público como fonte de conhecimento externa durante a experiência de criação conversacional. Agora adicionaremos uma fonte interna usando o site do SharePoint que você criou na [Missão 00 — configuração do curso](/pt-br/recruit/00-course-setup/#step-5-create-new-sharepoint-site).

1. Na seção **Knowledge**, selecione **+ Add knowledge** (adicionar conhecimento) e **SharePoint**.

    ![Seleção de SharePoint](/recruit/06-create-agent-from-conversation/assets/6.2_01_SelectSharePoint.png)

1. No campo **SharePoint URL**, cole o endereço do site criado na [Missão 00 — configuração do curso](/pt-br/recruit/00-course-setup/#step-5-create-new-sharepoint-site) e selecione **Add**.

    Atualize o **name** (nome) do site do SharePoint para `Contoso IT` e selecione **Add to agent**.

    ![Atualização do nome do site do SharePoint e seleção de Add to agent](/recruit/06-create-agent-from-conversation/assets/6.2_02_AddSharePointSite.png)

1. O site do SharePoint foi adicionado como fonte de conhecimento com o status _Ready_ (pronto). A coluna Status mostrará se a fonte foi carregada/conectada com sucesso ou se há algum problema.

    ![Status do site do SharePoint](/recruit/06-create-agent-from-conversation/assets/6.2_03_SharePointSiteAdded.png)

### 6.3 Adicionar uma fonte de conhecimento interna carregando um documento {#_6-3-add-an-internal-knowledge-source-by-uploading-a-document}

Agora adicionaremos outra fonte de conhecimento interna carregando um documento diretamente no agente.

1. Na seção **Knowledge**, selecione **+ Add knowledge** e **Upload file** (carregar arquivo) ou **select to browse** (selecionar para procurar).

    ![Seleção de carregamento de arquivos](/recruit/06-create-agent-from-conversation/assets/6.3_01_SelectUploadFile.png)

1. Baixe o arquivo de exemplo abaixo e selecione-o no Explorador de Arquivos. Selecione **Open** (abrir).

    <download-files path="recruit/06-create-agent-from-conversation/assets/Contoso_Guest_WiFi_Connection_Guide.docx" label="Baixar o guia de Wi-Fi de exemplo" />

    ![Seleção do documento](/recruit/06-create-agent-from-conversation/assets/6.3_02_SelectWordFile.png)

1. O arquivo foi selecionado para upload. Selecione **Add to agent**.

    ![Seleção de Add to Agent](/recruit/06-create-agent-from-conversation/assets/6.3_03_SelectAddToAgent.png)

1. O documento estará sendo adicionado ao agente. Aguarde a conclusão do upload; não feche a janela do navegador.

    ![Documento adicionado](/recruit/06-create-agent-from-conversation/assets/6.3_04_FileAdded.png)

1. O status do documento aparecerá inicialmente como _In progress_ (em andamento). Aguarde até que seja atualizado para **Ready** antes de testar o agente.

    ![Status do arquivo](/recruit/06-create-agent-from-conversation/assets/6.3_05_FileStatus.png)

Vamos testar o agente!

### 6.4 Testar o agente {#_6-4-test-agent}

Testaremos as quatro fontes de conhecimento fazendo perguntas ao Contoso Helpdesk Agent.

1. Selecione o ícone de **nova sessão de teste** no painel de teste.

    Digite a seguinte pergunta para testar a fonte de conhecimento de site público (externa).

      ```text
      Como posso encontrar o número de série do meu dispositivo Surface?
      ```

      ![Seleção do ícone de iniciar uma nova sessão de teste](/recruit/06-create-agent-from-conversation/assets/6.4_01_EnterQuestion1.png)

1. Em seguida, você verá o agente revisar as fontes de conhecimento e responder usando a fonte de site.

    Uma resposta será retornada; observe as referências à página web usada para formulá-la.

    ![Resposta à pergunta 1](/recruit/06-create-agent-from-conversation/assets/6.4_02_Question1Response.png)

1. Se você rolar a janela de conhecimento no mapa de atividades, verá as outras fontes pesquisadas pelo agente: a outra URL, o site do SharePoint e o arquivo carregado.

    Porém, elas não foram usadas: na seção **Referenced sources** (fontes referenciadas), apenas a primeira fonte de site foi citada. A resposta foi fundamentada na primeira fonte de site. Se selecionar as referências, você será direcionado à página web.

    ![Fontes de conhecimento referenciadas e pesquisadas](/recruit/06-create-agent-from-conversation/assets/6.4_03_OtherSourcesSearchedOver.png)

1. Agora vamos testar a fonte do site do SharePoint e a do documento em uma única mensagem. Digite a seguinte pergunta.

    ```text
    Como posso acessar a Contoso VPN da nossa empresa pelo meu dispositivo? Como os visitantes se conectam ao Wi-Fi Contoso Guest?
    ```

    ![Teste das fontes de conhecimento do SharePoint e do documento](/recruit/06-create-agent-from-conversation/assets/6.4_04_EnterQuestion2Question3.png)

1. Novamente, você verá o agente revisar as quatro fontes de conhecimento para gerar uma resposta às duas perguntas enviadas em uma única mensagem. O agente responde a ambas em uma só mensagem e fornece referências separadas de onde gerou cada resposta.

    Na janela de conhecimento do mapa de atividades, você verá o site do SharePoint referenciado para a Pergunta 1 sobre o acesso à Contoso VPN. A janela de atividades oferece visibilidade completa das fontes usadas para responder a ambas as perguntas.

    ![Fontes de conhecimento referenciadas para as perguntas 1 e 2](/recruit/06-create-agent-from-conversation/assets/6.4_05_Question2Response.png)

1. Role até a resposta da Pergunta 2 sobre o Wi-Fi Contoso Guest. Mais uma vez, veremos uma resposta fundamentada no arquivo carregado que contém os detalhes.

    ![Resposta à pergunta 3](/recruit/06-create-agent-from-conversation/assets/6.4_06_Question3Response.png)

1. Na janela de atividades, observe que a segunda URL também foi consultada, mas não usada como fonte referenciada.

    ![Janela de atividades com outras fontes pesquisadas](/recruit/06-create-agent-from-conversation/assets/6.4_07_OtherSourcesSearchedOver.png)

1. É sempre bom verificar se a resposta gerada está correta. Selecione a referência ao documento; aparecerá uma janela com o texto do documento que corresponde à resposta.

    ![Revisão do documento](/recruit/06-create-agent-from-conversation/assets/6.4_08_VerifyDocument.png)

O agente pode responder a várias perguntas em uma única mensagem, pesquisar as fontes de conhecimento e referenciá-las na resposta. Sempre verifique se a resposta está correta revisando as referências.

## ✅ Missão concluída {#mission-complete}

Você concluiu com sucesso:

- **Criação em linguagem natural**: criou um agente personalizado a partir de uma descrição
- **Fundamentação empresarial**: adicionou fontes de conhecimento do SharePoint, de arquivo e de sites públicos
- **Orquestração generativa**: configurou o agente para pesquisar em várias fontes
- **Teste**: verificou as respostas geradas comparando-as com as referências de origem

Agora, continue na [Missão 07: adicione um tópico com gatilhos](/pt-br/recruit/07-add-new-topic-with-trigger/).

## 📚 Recursos táticos {#tactical-resources}

- [Início rápido: criar e implantar um agente](https://learn.microsoft.com/microsoft-copilot-studio/fundamentals-get-started?context=%2Fmicrosoft-365-copilot%2Fextensibility%2Fcontext/?WT.mc_id=power-172617-ebenitez)

- [Criar e excluir agentes](https://learn.microsoft.com/microsoft-copilot-studio/authoring-first-bot?WT.mc_id=power-172617-ebenitez)

- [Conceitos principais: criação de agentes](https://learn.microsoft.com/microsoft-copilot-studio/authoring-fundamentals/?WT.mc_id=power-172617-ebenitez)

- [Criar um agente personalizado usando linguagem natural](https://aka.ms/ai-in-action/copilot-studio/ep1)

- [Adicionar conhecimento aos seus agentes](https://aka.ms/ai-in-action/copilot-studio/ep2)

<analytics-tag section="recruit" mission="06-create-agent-from-conversation" />
