---
tags:
    - grounding
difficulty: 3
time: 60
harness: microsoft-copilot
description: >-
  Fundamente um agente do Copilot Studio nos seus próprios documentos com geração
  aumentada por recuperação (RAG), usando a pesquisa vetorial do Azure AI Search
  conectada como ferramenta de conector a um agente com o Microsoft Copilot harness.
badge: /special-ops/azure-ai-search-rag/assets/ai-search-badge.png
products:
  - copilot-studio
  - azure
industries:
  - hr
created-date: 2026-07-02
last-edited-date: 2026-10-29
hide: false
---

# 🔎 Crie um agente RAG com Azure AI Search {#azure-ai-search-rag}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos reais da interface permanecem em inglês e são explicados em português.

<mission-meta />

<!-- markdownlint-disable-next-line MD033 -->
<p align="center"><img src="/special-ops/azure-ai-search-rag/assets/ai-search-badge.png" alt="Emblema Azure AI Search RAG" width="220" /></p>

Boas-vindas, agente. Sua missão é a **Operation Vector Vault**: dar a um agente do Copilot Studio a capacidade de raciocinar sobre os documentos da sua organização usando **geração aumentada por recuperação (RAG)** com a pesquisa vetorial do **Azure AI Search**. Você criará um serviço de pesquisa, vetorizará um conjunto de currículos e conectará o índice a um **HR Knowledge Agent** para que responda a perguntas pelo *significado*, não apenas por palavras-chave, com citações respaldadas por documentos. 🎯

> [!IMPORTANT] Esta missão usa o Microsoft Copilot harness
> As etapas do Copilot Studio exigem um agente com o **Microsoft Copilot harness**. Ative **New Experience** antes de criar o agente.
>
> Esse harness se chamava **GitHub Copilot harness**. A interface e as capturas ainda podem exibir **GitHub Copilot** ou **GitHub Copilot harness** durante a implantação do novo nome; ambos se referem ao Microsoft Copilot harness.

**Crédito do currículo:** esta missão adapta material do [Microsoft Copilot Developer Camp (em inglês)](https://aka.ms/copilot-camp). Agradecemos a [Paolo Pialorsi](https://github.com/PaoloPia) e aos colaboradores do Copilot Camp pelo currículo original. Esta versão da Agent Academy atualiza o laboratório para o Microsoft Copilot harness e o apresenta no formato Special Ops.

## 🎯 Objetivos da missão {#mission-objectives}

Nesta missão, você aprenderá a:

- Criar e preencher um índice vetorial do Azure AI Search
- Conectar o Azure AI Search a um agente do Copilot Studio
- Fundamentar respostas do agente nos seus próprios documentos
- Testar recuperação semântica e citações respaldadas por documentos

## ❓ O que é geração aumentada por recuperação (RAG)? {#what-is-rag}

A geração aumentada por recuperação (RAG) é uma técnica para melhorar a qualidade das respostas de um modelo de linguagem, permitindo que ele pesquise informações antes de responder.

Imagine um assistente inteligente que escreve respostas às suas perguntas. Às vezes, ele não sabe tudo de que precisa para dar uma ótima resposta. A RAG permite que o assistente primeiro **recupere** informações relevantes de uma grande coleção de documentos e depois **gere** uma resposta fundamentada no que encontrou.

Assim, a RAG combina duas etapas:

- **Recuperação:** encontrar informações relevantes em um grande conjunto de dados.
- **Geração:** usar essas informações para compor uma resposta detalhada e precisa.

Isso torna as respostas mais embasadas e confiáveis, ideal para perguntas e respostas, assistência à pesquisa e cenários em que a verdade está nos documentos, não na memória do modelo.

## 🧠 Por que pesquisa vetorial? {#why-vector-search}

A pesquisa vetorial encontra informações com base no **significado**, em vez de palavras-chave exatas. Em vez de corresponder palavras literalmente, ela converte o conteúdo em vetores numéricos e encontra conteúdo *conceitualmente* semelhante à consulta. Isso permite lidar com:

- **Semelhança semântica:** corresponder conceitos que significam a mesma coisa com palavras diferentes (por exemplo, “recrutamento” e “contratação”).
- **Conteúdo multilíngue:** encontrar conteúdo equivalente entre idiomas (por exemplo, “resume” e “curriculum vitae”).
- **Vários tipos de conteúdo:** pesquisar em formatos como documentos de texto e PDFs.

Funciona assim:

1. **Converter texto em vetores:** os documentos se tornam vetores que capturam seu significado usando um **modelo de embeddings**.
1. **Armazenar vetores:** os vetores são armazenados em um índice de pesquisa (Azure AI Search) desenvolvido para tratá-los com eficiência.
1. **Pesquisar com vetores:** sua consulta também é convertida em um vetor, e o índice retorna os vetores de significado mais próximo.

Por exemplo, pesquisar “habilidades de engenharia de software” pode encontrar candidatos descritos como tendo “experiência em programação” ou “capacidade de desenvolvimento”, mesmo sem as palavras exatas da consulta.

## ⚙️ Pré-requisitos {#prerequisites}

- Conta de avaliação ou paga do Microsoft Copilot Studio com acesso ao **Microsoft Copilot harness**. Se não tiver uma conta, consulte as instruções de [configuração do curso (em inglês)](/recruit/00-course-setup/) para uma avaliação gratuita.
- Uma **assinatura do Azure** com permissão para criar recursos (Azure AI Search, Storage e Azure OpenAI / Microsoft Foundry).
- Familiaridade com a criação básica de agentes do Copilot Studio e o gerenciamento básico de recursos do Azure.

> [!IMPORTANT] Cobrança do Microsoft Copilot harness
> Esta missão usa o **Microsoft Copilot harness no Microsoft Copilot Studio**, com cobrança baseada em uso. Criar, testar em Preview, avaliar e usar o agente pode consumir **Copilot Credits**. Leia a [visão geral da cobrança de Copilot Credits (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/billing-credit-overview) antes de começar.

## 🎯 O cenário {#the-scenario}

A equipe de RH da Contoso está sobrecarregada de currículos em vários formatos e idiomas. Ela quer um agente que permita aos recrutadores fazer perguntas em linguagem natural, como “quem fala espanhol e conhece Python?”, e obter respostas precisas, com citações extraídas dos currículos reais. Você é responsável por conectar a RAG ao Azure AI Search.

## 🧪 Laboratório 1.1: configure o serviço Azure AI Search {#lab-11-set-up-azure-ai-search-service}

Neste exercício, você cria e configura o serviço Azure AI Search que armazenará e indexará seus documentos.

### Crie o serviço Azure AI Search {#create-the-azure-ai-search-service}

Acesse o [Portal do Azure](https://portal.azure.com) e crie um serviço Azure AI Search:

1. Selecione **Create a resource** (criar um recurso) e pesquise `Azure AI Search`.
1. Selecione **Azure AI Search** e **Create** (criar).
1. Preencha os detalhes abaixo e selecione **Review + Create** (revisar e criar):

    - **Subscription:** sua assinatura do Azure
    - **Resource group:** um grupo existente ou novo, por exemplo `agent-academy-rg`
    - **Service name:** um nome globalmente exclusivo, por exemplo `agentacademy-ai-search`
    - **Location:** a mesma região dos outros recursos do Azure
    - **Pricing tier:** **Basic** (suficiente para esta missão)

    ![Configuração do serviço Azure AI Search](/special-ops/azure-ai-search-rag/assets/azure-search-01.png)

Depois que o serviço for criado, abra o recurso e anote dois valores necessários mais adiante:

1. Na página **Overview** (visão geral), copie a **URL** (o **endpoint** de pesquisa).
1. Em **Settings → Keys** (configurações → chaves), copie **Primary admin key** (chave primária de administrador).

> [!TIP]
> Guarde a URL do endpoint e a chave de administrador em um local seguro, pois você as colará na **conexão** do Azure AI Search no Copilot Studio no Laboratório 1.3.

### Crie uma conta do Azure Storage {#create-an-azure-storage-account}

Você precisa de um lugar para armazenar os documentos antes da indexação.

1. No Portal do Azure, selecione **Create a resource** e pesquise `Storage Account`.
1. Selecione **Storage Account** (conta de armazenamento) e **Create**.
1. Preencha os dados abaixo e selecione **Review + Create**:

    - **Subscription:** sua assinatura do Azure
    - **Resource group:** o mesmo grupo do serviço Azure AI Search
    - **Storage account name:** um nome globalmente exclusivo, por exemplo `agentacademystorage`
    - **Region:** a mesma região do serviço Azure AI Search
    - **Performance:** Standard
    - **Redundancy:** Locally redundant storage (LRS)

    ![Configuração da conta do Azure Storage](/special-ops/azure-ai-search-rag/assets/azure-storage-01.png)

### Implante um modelo de embeddings de texto {#deploy-a-text-embedding-model}

A pesquisa vetorial precisa de um **modelo de embeddings** para transformar documentos e consultas em vetores.

Se ainda não tiver um serviço **Azure OpenAI**, crie um primeiro (**Create a resource → Azure OpenAI → Create**, camada Standard S0, em uma região compatível com Azure OpenAI).

Depois abra o [Microsoft Foundry](https://oai.azure.com/portal), selecione sua instância do Azure OpenAI e implante o modelo de embeddings:

1. Selecione **Deployments** (implantações) na navegação à esquerda.
1. Selecione **+ Deploy model → Deploy base model** (implantar modelo → implantar modelo base).
1. Pesquise `text-embedding-ada-002` e selecione **Confirm** (confirmar).
1. Configure a implantação:

    - **Deployment name:** `text-embeddings` (lembre-se desse nome)
    - **Deployment type:** Standard
    - **Model version:** 2 (Default)
    - **Content Filter:** DefaultV2
1. Selecione **Deploy** (implantar) e aguarde a conclusão.

    ![Implantação do modelo de embeddings de texto](/special-ops/azure-ai-search-rag/assets/openai-embedding-01.png)

> [!NOTE]
> **O que faz `text-embedding-ada-002`?** Ele converte texto em vetores numéricos que representam significado, permitindo uma pesquisa vetorial que encontra texto semanticamente semelhante em vários idiomas e formatos. Com o Azure AI Search, retorna o conteúdo mais relevante e contextualmente preciso em vez de correspondências exatas de palavras-chave.

## 🧪 Laboratório 1.2: crie e preencha o índice de pesquisa {#lab-12-create-search-index}

Agora você criará um índice de pesquisa no Azure AI Search e o preencherá com currículos usando a vetorização integrada.

### Prepare os documentos de exemplo {#preparing-sample-documents}

Para este laboratório, baixe `fictitious_resumes.zip` e extraia os PDFs que você indexará para pesquisa.

<download-files path="special-ops/azure-ai-search-rag/assets/fictitious_resumes.zip" />

Esses currículos de exemplo contêm perfis variados de candidatos com informações como:

- Nomes dos candidatos e informações de contato
- Habilidades técnicas e áreas de especialização
- Experiência profissional e histórico de cargos
- Formação acadêmica
- Proficiência em idiomas
- Certificações profissionais

Examine o conteúdo desses arquivos para entender o tipo de informação que poderá ser pesquisado pelo agente com RAG. Observe também que os documentos estão em vários idiomas. Isso não será um problema para o modelo text-embedding-ada-002 nem para o índice vetorial.

### Envie os documentos de exemplo à conta de armazenamento {#upload-sample-documents-to-the-storage-account}

Primeiro, envie os currículos à conta de armazenamento que o Azure AI Search usará como fonte de dados.

Acesse o [Portal do Azure](https://portal.azure.com/) e abra a conta de armazenamento criada no Laboratório 1.1.

1. Em **Data storage** (armazenamento de dados), na navegação à esquerda, selecione **Containers**.
1. Na barra de comandos, selecione **+ Container**.
1. Digite `resumes` como nome do contêiner.
1. Selecione **Create**.

    ![Crie o contêiner de armazenamento resumes](/special-ops/azure-ai-search-rag/assets/azure-storage-02.png)

Depois de criar o contêiner, envie os currículos seguindo estas etapas:

1. Selecione **Upload** (carregar)
1. Arraste e solte os currículos ou selecione **Browse for files** (procurar arquivos) e escolha os currículos
1. Selecione o comando **Upload** e aguarde a conclusão

    ![Envie os currículos ao contêiner de armazenamento](/special-ops/azure-ai-search-rag/assets/azure-storage-03.png)

### Preencha o índice vetorial com vetorização integrada {#populate-the-vector-index-with-integrated-vectorization}

1. Volte ao [Portal do Azure](https://portal.azure.com/) e abra seu serviço Azure AI Search.
1. Na barra de comandos superior, selecione **Import data (new)** (importar dados, novo).

    ![Abra o assistente de importação do Azure AI Search](/special-ops/azure-ai-search-rag/assets/azure-search-02.png)

1. Na página de importação, selecione **Azure Blob Storage** como fonte de dados.

    ![Selecione Azure Blob Storage como fonte de dados](/special-ops/azure-ai-search-rag/assets/azure-search-03.png)

1. Selecione **RAG** como cenário de destino.

    ![Selecione RAG como cenário de importação](/special-ops/azure-ai-search-rag/assets/azure-search-04.png)

1. Configure a seção **Azure Blob Storage**:
    1. **Subscription**: sua assinatura do Azure
    1. **Storage account**: a conta de armazenamento criada anteriormente
    1. **Blob container**: o novo contêiner que você acabou de criar e para o qual enviou os currículos
    1. **Blob folder**: deixe em branco, a menos que tenha criado uma estrutura de pastas no contêiner
    1. **Parsing mode**: use o valor **Default** (padrão)
    1. Selecione **Next** (avançar)
1. Seção **Vectorize your text** (vetorize seu texto):
    1. **Kind:** Azure OpenAI
    1. **Subscription:** sua assinatura
    1. **Azure OpenAI service:** sua instância do Azure OpenAI
    1. **Model deployment:** o modelo `text-embeddings` que você implantou
    1. **Authentication type:** API Key (padrão)
    1. Marque a caixa reconhecendo que conectar ao Azure OpenAI gera custos adicionais e selecione **Next**.
1. Seção **Vectorize your images** (vetorize suas imagens):
    1. Se quiser processar imagens e texto em imagens, você pode definir configurações específicas
    1. Aqui, basta selecionar **Next**
1. Seção **Advanced ranking and relevancy** (classificação e relevância avançadas):
    1. Se quiser, agende atualizações recorrentes do índice baseadas em um temporizador. Você também pode escolher usar o classificador semântico para obter resultados baseados em semântica, não apenas em análise lexical. Por fim, pode configurar os campos que serão criados no índice de destino
    1. Aqui, basta selecionar **Next**
1. Seção **Review and create** (revisar e criar):
    1. Aqui, forneça um prefixo para o índice, indexador, fonte de dados e conjunto de habilidades que serão criados. Por exemplo, use o valor resumes
    1. Revise as configurações e, quando estiver pronto, selecione Create para criar e alimentar o índice vetorial

    ![Criar](/special-ops/azure-ai-search-rag/assets/azure-search-05.png)

Depois de criar o índice vetorial, uma pequena caixa de diálogo confirma sua criação e disponibilidade. Selecione o comando Start searching (iniciar pesquisa) para experimentar o índice. Na página do índice, basta selecionar o comando Search (pesquisar) e ver a saída. Observe que, para cada valor no índice, também há um campo text_vector que contém o texto vetorizado pelo modelo text-embedding-ada-002.

![Criar](/special-ops/azure-ai-search-rag/assets/azure-search-06.png)

## 🧪 Laboratório 1.3 — crie o agente com RAG {#lab1.3-build-agent}

Neste exercício, você criará um agente do Microsoft Copilot Studio que usa seu índice do Azure AI Search para oferecer respostas inteligentes, respaldadas por documentos, sobre candidatos de RH.

### Crie o HR Knowledge Agent {#create-the-hr-knowledge-agent}

1. Acesse o [Microsoft Copilot Studio](https://copilotstudio.microsoft.com) e entre. Confirme que **New experience** (nova experiência) está **ativado**.

    ![Nova experiência](/special-ops/azure-ai-search-rag/assets/new-experience.png)

1. Selecione **New Agent** (novo agente)

    ![Novo agente](/special-ops/azure-ai-search-rag/assets/new-agent.png)

1. Digite o seguinte como **Name** (nome) do agente, na caixa de título superior:

    ```text
    HR Knowledge Agent
    ```

1. Copie e cole o texto abaixo no campo **Instructions** (instruções). O primeiro parágrafo é a descrição do agente; o restante explica como agir e, principalmente, chamar a ferramenta Azure AI Search para recuperação:

    ```text
    Você é um assistente inteligente de conhecimento de RH especializado em busca de candidatos. Você tem acesso a uma base de currículos de candidatos indexados no Azure AI Search, que pode consultar usando a ferramenta Semantic Hybrid Search.

    Quando um usuário fizer uma pergunta, você deve:
    1. Chamar a ferramenta Semantic Hybrid Search para recuperar os documentos de candidatos mais relevantes usando compreensão semântica (vetorial).
    2. Fornecer informações detalhadas e precisas com base apenas nos documentos recuperados.
    3. Sempre citar os nomes dos candidatos e os documentos de origem que fundamentam a resposta.
    4. Explicar seu raciocínio ao corresponder candidatos a requisitos.
    5. Sugerir candidatos alternativos quando não houver uma correspondência exata.
    6. Ajudar os usuários a entender as habilidades e qualificações dos diferentes candidatos.

    Você se destaca em:
    - Encontrar candidatos com habilidades técnicas específicas
    - Corresponder requisitos de idiomas a perfis de candidatos
    - Identificar níveis de experiência e progressão de carreira
    - Entender formação acadêmica e certificações
    - Pesquisa semântica que vai além da correspondência de palavras-chave

    Se a pesquisa não retornar resultados relevantes, diga isso claramente em vez de adivinhar. Seja sempre profissional e respeite a privacidade dos candidatos.
    ```

1. Selecione **Save** (salvar) no canto superior direito para salvar as alterações.

    ![Título e descrição](/special-ops/azure-ai-search-rag/assets/title-description.png)

### Conecte o Azure AI Search como ferramenta {#connect-azure-ai-search-as-a-tool}

> [!IMPORTANT]
> Para agentes com o Microsoft Copilot harness, **Azure AI Search não é uma fonte de Knowledge**. A caixa de diálogo **Add knowledge** (adicionar conhecimento) oferece apenas Public websites, SharePoint e OneDrive. Em vez disso, conecte o Azure AI Search como uma **ferramenta de conector** e deixe o agente chamá-la para recuperação.
>
> ![A caixa Add knowledge não lista Azure AI Search — pesquisar “Azure” não retorna resultados.](/special-ops/azure-ai-search-rag/assets/rag-knowledge-no-azure-search.png)

1. No painel **Agent configuration** (configuração do agente) à direita, encontre o cartão **Tools** (ferramentas) e selecione **Add tool** (adicionar ferramenta).

1. Na caixa **Add a tool**, pesquise `Azure AI Search`. O conector **Azure AI Search** aparece com suas ações, incluindo **Semantic Hybrid Search**, **Search vectors with natural language**, **Get search indexes** e **Get index statistics**.

    ![A caixa Add a tool mostrando o conector Azure AI Search e suas ações de recuperação.](/special-ops/azure-ai-search-rag/assets/rag-tool-azure-search-actions.png)

1. Selecione a ação **Semantic Hybrid Search** (pesquisa híbrida semântica) e **Add** (adicionar). (Ela executa pesquisa híbrida semântica, combinando pesquisa vetorial e por palavras-chave no índice. **Search vectors with natural language**, pesquisar vetores com linguagem natural, é uma boa alternativa para consultas puramente vetoriais.)

1. A ferramenta é adicionada em **Tools**. Selecione-a para abrir **Tool details** (detalhes da ferramenta). Defina **Name**, **Description** (descrição) e **Authentication mode** (modo de autenticação: **User** ou **Maker**). Configure a **conexão** do conector com a **URL do endpoint** e a **chave de administrador** do Azure AI Search (os valores salvos no Exercício 1) e aponte para o índice `resumes`.

    ![Detalhes da ferramenta da ação Semantic Hybrid Search do Azure AI Search, mostrando as opções de Authentication mode.](/special-ops/azure-ai-search-rag/assets/rag-tool-details-auth.png)

    > [!TIP]
    > Escolha autenticação **User** (usuário) se cada usuário deve se conectar com suas credenciais, ou **Maker** (criador) se o agente deve sempre usar a conexão que você configurou. Para uma base compartilhada de RH, **Maker** geralmente é a escolha certa.

1. Selecione **Save** e confirme que o botão **Save** fica desabilitado: isso significa que a ferramenta foi salva no agente.

    > [!WARNING]
    > Se você sair com alterações não salvas, elas serão descartadas silenciosamente. Sempre confirme que **Save** está desabilitado antes de sair da tela Build.

## 🧪 Laboratório 1.4 — teste o agente {#lab1.4-test-agent}

Agora valide a recuperação na guia **Preview** (prévia).

1. Selecione a guia **Preview**. Se acabou de adicionar a ferramenta, selecione **New chat** (nova conversa) para o agente carregar o novo contexto de ferramentas.

1. Experimente estas consultas básicas para confirmar que o agente recupera e cita documentos indexados:

    ```text
    Olá! Pode me ajudar a encontrar candidatos com experiência em engenharia de software?
    ```

    ```text
    Procuro candidatos que falem vários idiomas. Pode ajudar?
    ```

    ```text
    Mostre candidatos com experiência em aprendizado de máquina ou IA.
    ```

    Observe como o agente chama **Semantic Hybrid Search**, retorna informações relevantes de candidatos, cita os documentos de origem e usa compreensão semântica em vez de correspondência exata de palavras-chave.

    > [!NOTE]
    > Na primeira execução da ferramenta, pode ser solicitado que você confirme ou crie a conexão do Azure AI Search. Conclua essa solicitação e tente enviar a mensagem novamente.

1. Agora experimente consultas mais sofisticadas, com vários critérios, que demonstram a pesquisa vetorial:

    ```text
    Encontre candidatos adequados a uma vaga sênior que exige mais de 5 anos de experiência em Python e fluência em espanhol
    ```

    ```text
    Preciso de alguém com habilidades em desenvolvimento frontend e backend. Quem seria bom para uma vaga full-stack?
    ```

    ```text
    Pode recomendar candidatos para uma vaga em ciência de dados que exige experiência com frameworks de aprendizado de máquina?
    ```

    ```text
    Quem tem experiência em gerenciamento de projetos combinada com habilidades técnicas?
    ```

    Observe como o agente combina vários critérios, explica seu raciocínio, sugere alternativas quando não há correspondência exata e fundamenta cada recomendação nos currículos recuperados.

## ✅ Missão cumprida {#mission-accomplished}

Parabéns, agente: a **Operation Vector Vault** está concluída! Seu agente do Copilot Studio agora responde a perguntas recuperando seus próprios documentos pela pesquisa vetorial do Azure AI Search.

Nesta missão, você realizou:

✅ **Azure AI Search**: criou e configurou um serviço de pesquisa para conhecimento corporativo
✅ **Vetorização integrada**: criou um índice vetorial a partir de PDFs usando um modelo de embeddings
✅ **RAG baseada em conector**: conectou Azure AI Search como **ferramenta** de um agente com Microsoft Copilot harness, substituindo a descontinuada **fonte de conhecimento Azure AI Search**
✅ **Engenharia de instruções**: orientou o agente a chamar a ferramenta de pesquisa e citar suas fontes
✅ **Testes semânticos**: validou a recuperação baseada em significado com consultas básicas e complexas

O padrão RAG que você criou se aplica muito além de RH: bases de suporte ao cliente, documentação técnica, guias de políticas e qualquer domínio em que usuários precisem pesquisar grandes coleções de documentos por conversas naturais.

## 🏅 Resgate seu emblema de conclusão {#claim-your-completion-badge}
<!-- markdownlint-disable-next-line MD033 -->
<p align="center"><img src="/special-ops/azure-ai-search-rag/assets/ai-search-badge.png" alt="Emblema Azure AI Search RAG" width="220" /></p>

Parabéns, agente: missão cumprida! Agora é hora de resgatar seu emblema.

Basta enviar o formulário de solicitação do emblema e responder a todas as perguntas obrigatórias:

[https://aka.ms/agent-academy-special-ops/vector-vanguard/form (em inglês)](https://aka.ms/agent-academy-special-ops/vector-vanguard/form)

Depois que sua solicitação for analisada, você receberá um e-mail da Global AI Community com instruções para resgatar o emblema.

> [!TIP]
> Se não encontrar o e-mail, confira a pasta de spam ou lixo eletrônico.

## 📚 Recursos táticos {#tactical-resources}

📖 [O que é Azure AI Search? (em inglês)](https://learn.microsoft.com/azure/search/search-what-is-azure-search)

📖 [Vetorização integrada no Azure AI Search (em inglês)](https://learn.microsoft.com/azure/search/vector-search-integrated-vectorization)

📖 [Referência do conector Azure AI Search (em inglês)](https://learn.microsoft.com/connectors/azureaisearch/)

📖 [Adicione ferramentas a um agente do Copilot Studio (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/advanced-plugin-actions)

📖 [Visão geral da geração aumentada por recuperação (RAG) (em inglês)](https://learn.microsoft.com/azure/search/retrieval-augmented-generation-overview)

<analytics-tag section="special-ops" mission="azure-ai-search-rag" />
