---
prev:
  text: Fundamentação com o Dataverse
  link: /pt-br/operative/08-dataverse-grounding
next:
  text: Integre com servidores MCP
  link: /pt-br/operative/10-mcp
short-description: Implemente a geração de documentos em prompts de IA
difficulty: 2
codename: OPERATION DOC ASSEMBLY
time: 45
tags:
  - document-generation
products: [copilot-studio, dataverse, word]
industries:
  - hr
created-date: 2026-01-14
last-edited-date: 2026-03-11
---
# 🚨 Missão 09: gere um documento de perguntas de entrevista para candidatos {#mission-09-generate-a-candidate-interview-questions-document}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos da interface permanecem em inglês e são explicados em português.

<mission-meta />

[![Geração de documentos](/operative/09-document-generation/assets/09-doc-gen_thumbnail_PlayButton.png)](https://youtu.be/GYSEI0jbCvk?si=lYPZ4cmlxZ8-XBmi "Assista ao passo a passo no YouTube (em inglês)")

## 🎯 Resumo da missão {#mission-brief}

Boas-vindas, Operative. Suas missões anteriores mostraram o poder dos prompts. Você aprendeu sobre análise multimodal de documentos e fundamentação dos prompts com dados do Dataverse. Agora desbloqueará outro recurso dos prompts: a **geração de documentos**.

Sua tarefa, se decidir aceitá-la, é a **Operation Doc Assembly**. Nesta operação, você criará um documento do Word com perguntas de preparação para entrevistas a partir de um prompt e fará a chamada desse recurso por um agente.

> [!NOTE]
> As capturas de tela desta missão mostram o **harness padrão** do Copilot Studio. Se a interface estiver diferente, confira qual harness o agente usa e consulte o [guia para acessar agentes no harness padrão](https://learn.microsoft.com/pt-br/microsoft-copilot-studio/agents-experience/switch-experiences).

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. Como configurar prompts para gerar a saída em um documento do Word
1. Como formatar um modelo do Word para uso em um prompt
1. Como executar um prompt a partir de um agente

## 🧪 Laboratório 9 — Gere um documento de entrevista {#🧪-lab-9-generating-an-interview-document}

Quando uma candidatura for adicionada, você desejará automatizar a preparação de um documento de entrevista detalhado. Ele deve ser um documento do Word que resuma as principais informações do candidato (nome, cargo atual, experiência etc.), as informações do cargo (título, requisitos) e crie perguntas de entrevista específicas e exclusivas com base no histórico do candidato e no cargo ao qual está se candidatando.

### Pré-requisitos para concluir esta missão {#prerequisites-to-complete-this-mission}

1. Antes de iniciar esta missão, você precisa:

    - **Ter concluído a [missão 08](/pt-br/operative/08-dataverse-grounding/)**, estar com o agente pronto e compreender bem a fundamentação com o Dataverse

### 9.1 Crie o prompt {#_9-1-create-the-prompt}

Seu primeiro objetivo: criar um prompt capaz de analisar uma descrição de cargo e o perfil de um candidato para criar perguntas de entrevista personalizadas.

1. Entre no [Copilot Studio](https://copilotstudio.microsoft.com) e selecione **Tools** (ferramentas) na navegação à esquerda.
    ![Selecionar Tools](/operative/09-document-generation/assets/ToolsSelect.png)

1. Selecione o botão **+ New tool** (nova ferramenta)
    ![Nova ferramenta](/operative/09-document-generation/assets/NewToolBtn.png)

1. Selecione **Prompt**
    ![Novo prompt](/operative/09-document-generation/assets/NewPromptBtn.png)
  
1. **Renomeie** o prompt, substituindo o nome padrão com data e hora (por exemplo, *Custom prompt 09/04/2025, 04:59:11 PM*) por `Interview Question Document Prep`.

    ![Renomear](/operative/09-document-generation/assets/PromptName.png)

1. No campo Instructions (instruções), adicione este prompt:

    ```text
    Sua tarefa é avaliar o currículo de um candidato em relação à descrição de uma vaga específica e gerar um conjunto direcionado de perguntas de entrevista para apoiar a triagem estruturada do candidato.
    ### Instruções
    
    1. **Extraia os detalhes do candidato:**
        - Identifique e extraia o nome completo do candidato.
        - Extraia as informações de contato, especificamente o endereço de email.
        - Identifique o cargo atual ou mais recente do candidato.
        - Extraia a localização, se estiver presente.
        - Estime o total de anos de experiência somente se houver suporte nas datas do currículo.
    
    2. **Analise a descrição da vaga:**
        - Revise a descrição do cargo para identificar:
        - Requisitos obrigatórios
        - Requisitos desejáveis
        - Principais responsabilidades
        - Ferramentas e tecnologias exigidas
        - Trate os requisitos obrigatórios como a prioridade máxima da avaliação.
    
    3. **Avalie o currículo em relação aos requisitos do cargo:**
        - Compare o conteúdo do currículo com cada requisito obrigatório.
        - Para cada requisito, determine:
            - Nível de evidência: forte, moderado, fraco ou ausente
            - Uma pontuação de confiança de 0 a 100
            - Evidências de apoio usando frases curtas fundamentadas somente no texto do currículo
        - Não deduza nem invente experiência.
    
    4. **Avalie a adequação geral do candidato:**
        - Identifique:
            - Principais pontos fortes (até 5)
            - Principais lacunas (até 5)
            - Riscos ou preocupações somente quando sustentados por evidências ausentes ou pouco claras
            - Forneça um resumo conciso de um parágrafo adequado à análise do recrutador.
    
    5. **Gere perguntas de entrevista (exatamente 10):**
        - Gere exatamente 10 perguntas de entrevista com base nos requisitos do cargo e na avaliação do currículo.
        - Distribua as perguntas da seguinte maneira:
            - 5 perguntas sobre requisitos essenciais, focadas nos requisitos obrigatórios mais críticos.
            - 3 perguntas sobre lacunas ou esclarecimentos, direcionadas a áreas fracas, ausentes ou ambíguas.
            - 2 perguntas baseadas em cenários, derivadas diretamente das principais responsabilidades do cargo.
        - Evite perguntas genéricas ou apenas sobre cultura, a menos que sejam explicitamente exigidas pela descrição do cargo.
    
    **Requisitos das perguntas de entrevista:**
        - Cada pergunta deve incluir:
            - A pergunta da entrevista
            - O requisito do cargo ao qual ela corresponde
         - As perguntas devem ser específicas, não repetidas e fundamentadas nas entradas fornecidas.
         - Produza as perguntas em formato numerado (1, 2, 3)
    
    ### Dados de entrada
    
    Número da candidatura: /ApplicationNumber
    Detalhes do candidato (nome, email): /CandidateDetails
    Detalhes do currículo: /Resume Details
    Detalhes do cargo (número do cargo, título, descrição e requisitos): /JobDetails
    Critérios de avaliação (peso, critérios de avaliação): /Criteria
    ```

1. Em uma nova guia, acesse make.powerapps.com e localize a tabela **Job Application**. Anote um dos números de candidatura dessa tabela que deseja usar nos testes.

    ![Tabela Job Application](/operative/09-document-generation/assets/JobAppTable.png)

1. Volte ao prompt e role até a seção **dados de entrada**. Localize o texto **/ApplicationNumber**. Exclua-o e digite uma **barra (/)** para abrir o painel de adição de entrada e configure a entrada assim:

    | Nome do parâmetro | Tipo | Dados de exemplo |
    |-----------|------|-------------|
    | ApplicationNumber | Text | Insira um número de candidatura que você copiou na etapa anterior |

1. Agora que temos uma entrada para passar o número de Job Application, queremos obter do Dataverse outras informações relevantes para este prompt usando a fundamentação com o Dataverse.

    > [!TIP]
    > Se quiser entender a fundamentação com o Dataverse em profundidade, percorra o [módulo 8](/pt-br/operative/08-dataverse-grounding/).

    Para configurar a fundamentação com o Dataverse no prompt, localize as barras restantes na seção **Dados de entrada** e substitua-as conforme a tabela abaixo:

    | Nome do parâmetro | Tabela | Colunas | Atributo de filtro | Valor do filtro |
    | -------------- | ----- | ------- | ---------------- | ------------ |
    | CandidateDetails | Dataverse -> Job Application -> Candidate (Candidate)| Candidate Name, Email | Application Number |Add Value -> Application Number |
    | ResumeDetails | Dataverse -> Job Application -> Resume (Resume)| Cover Letter, Resume Number, Resume Title, Summary | Application Number |Add Value -> Application Number |
    | JobDetails | Dataverse -> Job Application -> Job Role (Job Role)| Description, Job Role Number, Job Title | Application Number |Add Value -> Application Number |
    | Evaluation Criteria | Dataverse -> Job Application -> Job Role (Job Role) -> Job Role (Evaluation Criteria)| Criteria Name, Description, Weighting | Application Number |Add Value -> Application Number |

    A seção de entrada concluída deve se parecer com a captura abaixo

    ![Prompt preenchido](/operative/09-document-generation/assets/PromptFIlled.png)

1. É sempre uma boa ideia testar durante o processo. Selecione **Test** (testar) para ver a saída inicial de texto do prompt e confirmar que está obtendo as informações corretas do Dataverse.  

    ![Primeiro teste](/operative/09-document-generation/assets/FirstTest.png)

1. Como queremos que este prompt gere um documento, precisamos alterar o modelo usado para um que ofereça suporte a entradas e saídas multimodais. Para isso, selecione a **lista suspensa de modelos** e altere para **GPT-4.1**

    ![Selecionar modelo](/operative/09-document-generation/assets/ModelSelect.png)

1. Para que o prompt preencha um documento do Word como saída, você precisa de um modelo do Word para preencher. Baixe o modelo fornecido abaixo e abra-o.

    <download-files path="operative/09-document-generation/assets/Interview_Questions_Template.docx" label="Baixar o modelo de perguntas de entrevista" />

    ::: v-pre
    > [!NOTE]
    > O modelo em si é um documento básico do Word. O importante é saber adicionar os espaços reservados onde o prompt inserirá o texto. Em qualquer lugar em que quiser que o prompt insira texto, coloque o texto de espaço reservado necessário para o conteúdo desejado e envolva-o em **chaves duplas {{ JobTitle }}**, como mostrado abaixo.
    :::

    ![Modelo](/operative/09-document-generation/assets/Template.png)

1. Até agora, temos um prompt que gera uma saída de texto. Para fazê-lo gerar uma saída de documento do Word, selecione a lista suspensa **Output** (saída) no canto superior direito do painel de resultados e escolha a opção **Document (preview)** (documento em versão prévia).

    ![Selecionar saída](/operative/09-document-generation/assets/OutputSelect.png)

1. Para associar o arquivo de modelo ao prompt, selecione o botão **Document settings** (configurações do documento) e arraste e solte o arquivo baixado ou escolha selecionar para procurá-lo.
    ![Configurações do documento](/operative/09-document-generation/assets/DocumentSettings.png)

1. Depois de carregar o arquivo, ele deve reconhecer 19 campos identificados (pela localização dos espaços reservados entre chaves). Selecione novamente o botão **test** (testar) para verificar se o prompt gera a saída no documento do Word.

    ![Teste do documento](/operative/09-document-generation/assets/DocTest.png)

1. Você deverá ver uma resposta semelhante à seguinte. Haverá um link na parte superior para baixar o documento. Selecione-o e confirme que ele foi preenchido corretamente.

    ![Teste da saída de documento](/operative/09-document-generation/assets/DocOutputBtn.png)
    ![Documento preenchido](/operative/09-document-generation/assets/DocFilled.png)

1. Clique em **Save** (salvar) para salvar o novo prompt

    ![Salvar](/operative/09-document-generation/assets/SavePrompt.png)

### 9.2 Crie um fluxo de agente para chamar o prompt {#_9-2-create-an-agent-flow-to-call-the-prompt}

Agora precisamos conectar o prompt ao agente. Para isso, precisamos adicionar um fluxo de agente para chamar o prompt e retornar o arquivo ao agente.

Talvez você esteja se perguntando por que precisamos desta etapa em vez de chamar o prompt diretamente no agente. O motivo é que, atualmente, não conseguimos obter os contentbytes de um arquivo (ou seja, seu conteúdo real) e fazer com que isso retorne um item de arquivo de maneira confiável apenas no agente. O fluxo de agente garante que possamos extrair o arquivo de forma previsível e retorná-lo ao agente.

Feito esse esclarecimento, vamos criar o fluxo de agente.

1. No Copilot Studio, selecione a guia **Tools** (ferramentas)
    ![Guia Tools](/operative/09-document-generation/assets/ToolsTab.png)

1. Selecione o botão **New tool** (nova ferramenta)
    ![Nova ferramenta](/operative/09-document-generation/assets/NewTool.png)

1. Selecione a opção **Agent Flow** (fluxo de agente)
    ![Botão Agent Flow](/operative/09-document-generation/assets/AgentFlowBtn.png)

1. Clique no gatilho **When an agent calls the flow** (quando um agente chama o fluxo) para expandi-lo e selecione o botão **Add an input** (adicionar uma entrada)

    ![Adicionar entrada](/operative/09-document-generation/assets/AddInputBtn.png)

1. Selecione o tipo de entrada de usuário **Text** (texto)

    ![Selecionar tipo de entrada](/operative/09-document-generation/assets/SelectInputType.png)

1. Nomeie a entrada como **ApplicationNumber** e coloque **What's the job application number** (qual é o número da candidatura) como descrição

    ![Propriedade de entrada](/operative/09-document-generation/assets/TriggerInputFilled.png)

1. Selecione o **botão de adição +** abaixo do gatilho When an agent calls the flow e selecione a ação **Run a prompt** (executar um prompt)

    ![Adicionar ação](/operative/09-document-generation/assets/AddAction.png)

1. Selecione o prompt **Interview Question Document Prep** na lista suspensa

    ![Selecionar o prompt](/operative/09-document-generation/assets/SelectPromptName.png)

1. Clique na entrada **ApplicationNumber** e selecione o **ícone de raio**

    ![Ícone de raio](/operative/09-document-generation/assets/inputlightningbolt.png)

1. Selecione a entrada **ApplicationNumber** que criamos anteriormente

    ![Mapear entrada](/operative/09-document-generation/assets/MapInput.png)

1. Clique para expandir a ação **Respond to the agent** (responder ao agente) e selecione **Add an output** (adicionar uma saída)

    ![Adicionar saída](/operative/09-document-generation/assets/AddOutput.png)

1. Selecione **File** (arquivo) na lista de tipos de saída

    ![Tipo File](/operative/09-document-generation/assets/FileType.png)

1. Nomeie a propriedade como **InterviewFile**. Para o valor, clique no **ícone fx**, insira a fórmula a seguir e clique em **Add** (adicionar)

    ```text
    binary(outputs('Run_a_prompt')?['body/responsev2/predictionOutput/documentOutput/contentBytes'])
    ```

    ![Fórmula](/operative/09-document-generation/assets/Formula.png)

    > [!NOTE]
    > Esta fórmula é necessária para extrair corretamente o arquivo da saída e retorná-lo ao agente.

1. Selecione **Save Draft** (salvar rascunho) para salvar o fluxo

    ![Salvar rascunho](/operative/09-document-generation/assets/SaveDraft.png)

1. Selecione a guia **Overview** (visão geral)

    ![Guia Overview](/operative/09-document-generation/assets/OverviewTab.png)

1. Selecione o botão **Edit** (editar) ao lado de Details (detalhes)

    ![Editar nome](/operative/09-document-generation/assets/EditName.png)

1. Coloque **Doc Prep** no nome do fluxo e **Creates an interview prep document and returns to the agent** (cria um documento de preparação para entrevistas e o retorna ao agente) na descrição. Depois, clique em **Save** (salvar)

    ![Nome do fluxo](/operative/09-document-generation/assets/FlowName.png)

1. Selecione a guia **Designer** (designer)

    ![Guia Designer](/operative/09-document-generation/assets/Designer.png)

1. Selecione o botão **Publish** (publicar) para publicar o fluxo

    ![Publicar](/operative/09-document-generation/assets/PublishFlowBtn.png)

### 9.3 Crie o tópico {#_9-3-create-the-topic}

Agora conectaremos tudo isso ao agente adicionando um tópico.

É necessário um tópico, em vez de adicionar isso às instruções do agente, porque atualmente essa é a única maneira de garantir que um objeto de arquivo seja retornado todas as vezes.

Vamos criar o tópico:

1. Clique na guia **Agents** (agentes) no Copilot Studio e selecione o **Interview Agent**. Selecione a guia **Topics** (tópicos)

    ![Guia Topics](/operative/09-document-generation/assets/SelectTopicsTab.png)

1. Selecione o botão **Add a Topic** (adicionar um tópico) e a opção **From blank** (em branco)

    ![Adicionar tópico](/operative/09-document-generation/assets/AddTopic.png)

1. Altere o nome do tópico substituindo "Untitled" (sem título) por **Generate Interview Doc**

    ![Nome do tópico](/operative/09-document-generation/assets/RenameTopic.png)

1. No gatilho do tópico, insira o seguinte na **description** (descrição)

    ```text
    Este tópico gera um documento de preparação para entrevistas com detalhes do candidato, detalhes do cargo e perguntas de entrevista.
    ```

    ![Descrição do tópico](/operative/09-document-generation/assets/TopicDescription.png)

1. Precisamos passar para o tópico o número de Job Application para o qual queremos criar o arquivo de preparação para entrevistas. Para isso, usaremos um recurso de IA do Copilot Studio chamado preenchimento de slots. Ele permite que a orquestração generativa do modelo de linguagem identifique os valores a levar para o tópico.

    Para isso, selecione o botão **Details** (detalhes) no tópico

    ![Detalhes](/operative/09-document-generation/assets/DetailsBTN.png)

1. Selecione a guia **Input** (entrada) no painel de detalhes e selecione o botão **Create a new variable** (criar uma variável)
    ![Selecionar entrada](/operative/09-document-generation/assets/InputNewVariable.png)

1. Em **Variable name** (nome da variável), altere para **VarApplicationNumber**. Em **Description** (descrição), coloque

    ```text
    Preencha com o número de Job Application mencionado na conversa. O número sempre começa com A seguido de pelo menos 5 dígitos.
    ```

    Mantenha todas as outras propriedades como estão.
 ![Entrada preenchida](/operative/09-document-generation/assets/InputFilled.png)

1. Selecione o **ícone de adição +** após o gatilho, selecione **Add a Tool** (adicionar uma ferramenta) e localize e selecione na lista o fluxo **Doc Prep** que criamos anteriormente

    ![Selecionar o fluxo](/operative/09-document-generation/assets/SelectFlow.png)

1. Clique na entrada **ApplicationNumber** na ação, clique nos **três pontos ...** e escolha a variável **VarApplicationNumber** para mapeá-la à entrada

    ![Mapear entrada](/operative/09-document-generation/assets/MapVariable.png)

1. Agora precisamos adicionar um nó de mensagem para retornar o arquivo ao usuário. Para isso, clique no **ícone de adição +** abaixo da ação adicionada e selecione a ação **Send a message** (enviar uma mensagem)

    ![Adicionar nó de mensagem](/operative/09-document-generation/assets/AddMessageNode.png)

1. Na caixa de texto, digite **Aqui está seu arquivo de preparação para entrevistas:**. Depois, clique no botão **Add** (adicionar) e escolha a opção **File** (arquivo).

    ![Preencher mensagem](/operative/09-document-generation/assets/MessageFill.png)

1. Clique na entrada **Content** (conteúdo), selecione os **três pontos ...** e escolha a propriedade **InterviewFile**

    ![Selecionar arquivo](/operative/09-document-generation/assets/MapFile.png)

1. Clique na entrada **Name** (nome), selecione os **três pontos ...** e selecione a guia **Formula** (fórmula)

    ![Guia Formula](/operative/09-document-generation/assets/SelectNameInput.png)

1. Na janela de fórmula, digite a fórmula a seguir e selecione o botão **Insert** (inserir)

    ```text
    Topic.VarApplicationNumber&"InterviewPrep.docx"
    ```

    ![Fórmula](/operative/09-document-generation/assets/InsertNameFormula.png)

1. Selecione o botão **Save** (salvar) para salvar o tópico

    ![Salvar tópico](/operative/09-document-generation/assets/SaveTopic.png)

1. Agora vamos testar e garantir que o novo tópico funciona. Abra o painel de teste e digite o seguinte (substitua o número J1000 por um número de candidatura relevante da tabela Job Application):

    ```text
    Crie um arquivo de preparação para entrevistas para a candidatura A01001
    ```

    Pressione **Enter**

    ![Teste](/operative/09-document-generation/assets/TestPanel.png)

1. Observe como ele chama o tópico, passa o número da candidatura, chama o fluxo e retorna o arquivo. Clique no link do documento e observe como o documento de preparação para entrevistas é baixado para seu disco rígido.

    ![Resultado do teste](/operative/09-document-generation/assets/TestResult.png)

1. Abra o documento e verifique se ele foi preenchido corretamente

    ![Documento](/operative/09-document-generation/assets/OutputTest.png)

Parabéns! Você acabou de adicionar com êxito recursos de geração de documentos ao agente!

## 🎉 Missão concluída {#mission-complete}

Ótimo trabalho, Operative! A **Operation Doc Assembly** está concluída. Você aprimorou seu agente com recursos de geração de documentos!

🚀 **A seguir:** na próxima missão, você aprenderá a usar o poder dos servidores MCP para adicionar recursos de agendamento e planejamento de reuniões de preparação para entrevistas.

⏩ Avance para a [missão 10](/pt-br/operative/10-mcp/): integração com MCP

## 📚 Recursos táticos {#tactical-resources}

📖 [Saída de documentos em prompts (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/generate-document-output-prompt?WT.mc_id=power-182762-apdunnam)

📖 [Use seus próprios dados em um prompt (em inglês)](https://learn.microsoft.com/ai-builder/use-your-own-prompt-data?WT.mc_id=power-182762-apdunnam)

📖 [Crie um prompt personalizado (em inglês)](https://learn.microsoft.com/ai-builder/create-a-custom-prompt?WT.mc_id=power-182762-apdunnam)

📖 [Trabalhe com o Dataverse no Copilot Studio (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/knowledge-add-dataverse?WT.mc_id=power-182762-apdunnam)

📖 [Visão geral dos prompts personalizados do AI Builder (em inglês)](https://learn.microsoft.com/ai-builder/prompts-overview?WT.mc_id=power-182762-apdunnam)

📖 [Treinamento: crie prompts do AI Builder usando seus próprios dados do Dataverse (em inglês)](https://learn.microsoft.com/training/modules/ai-builder-grounded-prompts/?WT.mc_id=power-182762-apdunnam)

<analytics-tag section="operative" mission="09-document-generation" />
