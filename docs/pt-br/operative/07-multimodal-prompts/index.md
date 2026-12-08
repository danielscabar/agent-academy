---
prev:
  text: Segurança de IA e moderação de conteúdo
  link: /pt-br/operative/06-ai-safety
next:
  text: Fundamentação com o Dataverse
  link: /pt-br/operative/08-dataverse-grounding
short-description: Processe documentos e imagens com recursos avançados de IA
difficulty: 2
codename: DOCUMENT RESUME RECON
time: 45
tags:
  - multimodal
  - prompting
products: [copilot-studio, dataverse]
industries:
  - hr
created-date: 2026-01-14
last-edited-date: 2026-03-11
---
# 🚨 Missão 07: extraia o conteúdo de currículos com prompts multimodais {#mission-07-extracting-resume-contents-with-multimodal-prompts}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos da interface permanecem em inglês e são explicados em português.

<mission-meta />

[![Prompts multimodais](/operative/07-multimodal-prompts/assets/07-multi-modal-prompts-thumbnail.png)](https://youtu.be/icP_qH8LFK8?si=VJjtdVi-ytUq0ymg "Assista ao passo a passo no YouTube (em inglês)")

## 🎯 Resumo da missão {#mission-brief}

Boas-vindas, Operative. Suas missões anteriores desenvolveram habilidades poderosas de orquestração de agentes, mas agora é hora de desbloquear um recurso transformador: a **análise multimodal de documentos**.

Sua tarefa, se decidir aceitá-la, é a **Document Resume Recon** — extrair dados estruturados de qualquer documento com precisão. Embora os agentes processem texto com facilidade, o mundo real exige lidar diariamente com PDFs, imagens e documentos complexos. Currículos se acumulam, faturas precisam ser processadas e formulários exigem digitalização instantânea.

Esta missão transformará você de criador de agentes somente de texto em **especialista multimodal**. Você aprenderá a configurar uma IA que lê e entende documentos como um analista humano — mas com a velocidade e consistência da IA. Ao final da missão, terá criado um sistema completo de extração de currículos integrado ao seu fluxo de contratação.

As técnicas aprendidas aqui serão essenciais para as operações avançadas de fundamentação de dados da próxima missão.

> [!NOTE]
> As capturas de tela desta missão mostram o **harness padrão** do Copilot Studio. Se a interface estiver diferente, confira qual harness o agente usa e consulte o [guia para acessar agentes no harness padrão](https://learn.microsoft.com/pt-br/microsoft-copilot-studio/agents-experience/switch-experiences).

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. O que são prompts multimodais e quando usar diferentes modelos de IA
1. Como configurar prompts com entradas de imagens e documentos
1. Como formatar as saídas de prompts como JSON para extração de dados estruturados
1. Práticas recomendadas de engenharia de prompts para análise de documentos
1. Como integrar prompts multimodais a fluxos de agentes

## 🧠 Entenda os prompts multimodais {#understanding-multimodal-prompts}

### O que torna um prompt "multimodal"? {#what-makes-a-prompt-multimodal}

Prompts tradicionais trabalham apenas com texto. Já os prompts multimodais podem processar vários tipos de conteúdo:

- **Texto**: instruções e conteúdo escritos
- **Imagens**: fotos, capturas de tela, gráficos e diagramas (.PNG, .JPG, .JPEG)  
- **Documentos**: faturas, currículos, formulários (.PDF)

Esse recurso viabiliza cenários poderosos, como analisar currículos, processar faturas ou extrair dados de formulários.

### Por que a multimodalidade importa para seus fluxos de trabalho {#why-multimodal-matters-for-your-workflows}

Todos os dias, sua organização enfrenta estes desafios de processamento de documentos:

- **Triagem de currículos**: ler manualmente centenas de currículos consome tempo valioso
- **Processamento de faturas**: extrair detalhes de fornecedores, valores e datas de diferentes formatos de documento
- **Análise de formulários**: converter formulários em papel em dados digitais

Prompts multimodais eliminam esses gargalos ao combinar a compreensão de linguagem da IA com recursos de análise visual. Isso dá à sua IA a capacidade de processar documentos com a mesma eficácia com que processa texto.

### Cenários de negócios comuns {#common-business-scenarios}

Veja exemplos de aplicação de prompts multimodais:

| Cenário | Tarefa | Exemplos de campos de saída |
|-------------------------|-------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------|
| **Triagem de currículos** | Extrair nome, email, telefone, cargo atual, anos de experiência e principais habilidades do candidato. | Candidate Name, Email Address, Phone Number, Current Job Title, Years of Experience, Key Skills |
| **Processamento de faturas** | Extrair informações do fornecedor, data da fatura, valor total e itens desta fatura. | Vendor Name, Invoice Date, Total Amount, Invoice Line Items |
| **Análise de formulários** | Analisar este formulário de inscrição e extrair todos os campos preenchidos. | Field Name (por exemplo, Applicant Name), Entered Value (por exemplo, John Doe), ... |
| **Verificação de documentos de identidade** | Extrair nome, número de identificação, data de validade e endereço deste documento de identidade. Verificar se todo o texto está claramente legível e sinalizar as seções pouco claras. | Full Name, Identification Number, Expiration Date, Address, Unclear Sections Flag |

## ⚙️ Seleção de modelos no AI Builder {#model-selection-in-ai-builder}

O AI Builder oferece diferentes modelos otimizados para tarefas específicas. Entender qual modelo usar é crucial para o sucesso.

> [!NOTE] Informações válidas em setembro de 2025
> Os modelos do AI Builder são atualizados regularmente; consulte a [documentação de configurações de modelos do AI Builder (em inglês)](https://learn.microsoft.com/ai-builder/prompt-modelsettings) mais recente para verificar a disponibilidade atual.

### Comparação de modelos {#model-comparison}

Todos os modelos a seguir oferecem suporte a visão e processamento de documentos

| Modelo | 💰Custo | ⚡Velocidade | ✅Mais indicado para |
|-------|------|-------|----------|
| **GPT-4.1 mini** | Básico (mais econômico) | Rápida | Processamento padrão de documentos, resumo, projetos com orçamento restrito |
| **GPT-4.1** | Padrão | Moderada | Documentos complexos, criação avançada de conteúdo, necessidades de alta precisão |
| **o3** | Premium | Lenta (raciocina primeiro) | Análise de dados, pensamento crítico, solução sofisticada de problemas |
| **GPT-5 chat** | Padrão | Aprimorada | Compreensão de documentos mais recente, maior precisão nas respostas |
| **GPT-5 reasoning** | Premium | Lenta (análise complexa) | Análise mais sofisticada, planejamento, raciocínio avançado |

### Entenda as configurações de temperatura {#temperature-settings-explained}

A temperatura controla o quanto as respostas da IA são criativas ou previsíveis:

- **Temperatura 0**: resultados mais previsíveis e consistentes (ideal para extração de dados)
- **Temperatura 0,5**: equilíbrio entre criatividade e consistência  
- **Temperatura 1**: criatividade máxima (ideal para geração de conteúdo)

Para análise de documentos, use **temperatura 0** para garantir uma extração de dados consistente.

## 📊 Formatos de saída: texto versus JSON {#output-formats-text-vs-json}

Escolher o formato correto de saída é fundamental para o processamento posterior.

### Quando usar saída de texto {#when-to-use-text-output}

A saída de texto funciona bem para:

- Resumos legíveis por pessoas
- Classificações simples
- Conteúdo que não precisa de processamento estruturado

### Quando usar saída JSON {#when-to-use-json-output}

A saída JSON é essencial para:

- Extração de dados estruturados
- Integração com bancos de dados ou sistemas
- Processamento em fluxos do Power Automate
- Mapeamento consistente de campos

### Práticas recomendadas para JSON {#json-best-practices}

1. **Defina nomes claros para os campos**: use nomes descritivos e consistentes
1. **Forneça exemplos**: inclua exemplos de saída e valores para cada campo
1. **Especifique os tipos de dados**: inclua exemplos de datas, números e texto
1. **Trate dados ausentes**: planeje valores nulos ou vazios
1. **Valide a estrutura**: teste com vários tipos de documento

### Considerações sobre a qualidade dos documentos {#document-quality-considerations}

- **Resolução**: garanta que as imagens estejam claras e legíveis
- **Orientação**: gire os documentos para a orientação correta antes do processamento
- **Suporte a formatos**: teste com seus tipos específicos de documento (PDF, JPG, PNG)
- **Limites de tamanho**: conheça as restrições de tamanho de arquivo do ambiente

### Otimização de desempenho {#performance-optimization}

- **Escolha modelos adequados**: atualize os modelos somente quando necessário
- **Otimize os prompts**: em geral, instruções mais curtas e claras funcionam melhor
- **Tratamento de erros**: planeje como lidar com documentos que não possam ser processados
- **Monitore os custos**: diferentes modelos consomem quantidades diferentes de créditos do AI Builder

## 🧪 Laboratório 7 — Crie um sistema de extração de currículos {#lab-7-building-a-resume-extraction-system}

É hora de colocar seu conhecimento multimodal em prática. Você criará um sistema completo de extração de currículos que analisa os documentos dos candidatos e os transforma em dados estruturados para seu fluxo de contratação.

### Pré-requisitos para concluir esta missão {#prerequisites-to-complete-this-mission}

1. Você precisará:

    - **Ter concluído a missão 06** e estar com seu sistema multiagente de contratação pronto
    - Baixar e extrair `resumes.zip` para obter os PDFs de exemplo:

        <download-files path="operative/test-data/resumes" />

### 7.1 Crie um prompt multimodal {#_7-1-create-a-multimodal-prompt}

Seu primeiro objetivo: criar um prompt capaz de analisar documentos de currículo e extrair dados estruturados.

1. Entre no [Copilot Studio](https://copilotstudio.microsoft.com) e selecione **Tools** (ferramentas) na navegação à esquerda.

1. Selecione **+ New tool** (nova ferramenta) e depois **Prompt**.  
    ![Novo prompt](/operative/07-multimodal-prompts/assets/7-new-prompt.png)

1. **Renomeie** o prompt, substituindo o nome padrão com data e hora (por exemplo, *Custom prompt 09/04/2025, 04:59:11 PM*) por `Summarize Resume`.

    ![Renomear](/operative/07-multimodal-prompts/assets/7-promptname.png)

1. No campo Instructions (instruções), adicione este prompt:

    ```text
    Sua tarefa é extrair as principais informações do candidato de um currículo e de uma carta de apresentação para facilitar a correspondência com vagas abertas e criar um resumo para análise da candidatura.
    
    Instruções:
    1. Extraia os detalhes do candidato:
        - Identifique e extraia o nome completo do candidato.
        - Extraia as informações de contato, especificamente o endereço de email.
    2. Crie um resumo do candidato:
        - Resuma o perfil do candidato como texto de várias linhas (máximo de 2000 caracteres) com as seguintes seções:
            - Nome do candidato
            - Cargo(s) pretendido(s), se houver
            - Contato e localização
            - Resumo de um parágrafo
            - Visão geral da experiência (últimos 2–3 cargos com resultados)
            - Principais projetos (1–3 com métricas)
            - Formação e certificações
            - Principais habilidades (as 10 mais relevantes)
            - Disponibilidade e autorização de trabalho
    
    Diretrizes:
    - Extraia informações somente dos documentos de currículo e carta de apresentação fornecidos.
    - Garanta a precisão ao identificar todos os detalhes, como contato e habilidades.
    - O resumo deve ser conciso, mas informativo, adequado a uma análise rápida da candidatura.
    
    Resume: /document
    CoverLetter: /text
    ```

    > [!TIP] Use a ajuda do Copilot
    > Você pode usar "Get started with Copilot" (começar com o Copilot) para gerar seu prompt usando linguagem natural. Experimente pedir ao Copilot que crie um prompt para resumir um currículo!

1. **Configure** os parâmetros de entrada:

    | Parâmetro | Tipo | Nome | Dados de exemplo |
    |-----------|------|------|-------------|
    | Resume | Image or document | Resume | Carregue um currículo de exemplo da pasta test-data |
    | CoverLetter | Text | CoverLetter | Aqui está um currículo! |

1. Selecione **Test** (testar) para ver a saída inicial de texto do prompt.  
    ![Definir parâmetros e testar](/operative/07-multimodal-prompts/assets/7-prompt-parameters.png)

### 7.2 Configure a saída JSON {#_7-2-configure-json-output}

Agora você converterá o prompt para gerar dados JSON estruturados em vez de texto simples.

1. Adicione esta especificação de formato JSON ao final das instruções do prompt:
Formato de saída:
    Forneça a saída em formato JSON válido com a seguinte estrutura:

    ```text
    
    {
    "CandidateName": "string",
    "Email": "string",
    "Summary": "string max 2000 characters",
    "Skills": [{"item": "Skill 1"}, {"item": "Skill 2"}],
    "Experience": [{"item": "Experience 1"}, {"item": "Experience 2"}]
    }
    ```

1. Altere a configuração **Output** (saída) de "Text" (texto) para **JSON**.

1. Selecione **Test** (testar) novamente para verificar se a saída agora está formatada como JSON.  
    ![Configurar prompt como JSON](/operative/07-multimodal-prompts/assets/7-json-prompt.png)

1. **Opcional:** experimente diferentes modelos de IA para ver como as saídas variam e depois volte ao modelo padrão.

1. Selecione **Save** (salvar) para criar o prompt.

1. Na caixa de diálogo **Configure for use in Agent** (configurar para uso no agente), selecione **Cancel** (cancelar).

    > [!NOTE] Por que ainda não estamos adicionando isto como ferramenta
    > Você usará este prompt em um fluxo de agente, em vez de diretamente como ferramenta, o que oferece mais controle sobre o fluxo de processamento dos dados.

### 7.3 Adicione o prompt a um fluxo de agente {#_7-3-add-prompt-to-an-agent-flow}

Você criará um fluxo de agente que usa seu prompt para processar currículos armazenados no Dataverse.

> [!TIP] Expressões de fluxos de agentes
> É muito importante seguir exatamente as instruções de nomenclatura dos nós e de inserção das expressões, pois as expressões fazem referência aos nós anteriores pelo nome! Consulte a [missão de fluxos de agentes de Recruit](/pt-br/recruit/09-add-an-agent-flow/#you-mentioned-expressions-what-are-expressions) para uma revisão rápida!

1. Navegue até o **Hiring Agent** no Copilot Studio

1. Selecione a guia **Agents** (agentes) e selecione o agente filho **Application Intake Agent**

    ![Selecionar agente](/operative/07-multimodal-prompts/assets/7-AppIntakeAgentSelect.png)

1. No painel **Tools** (ferramentas), selecione **+ Add** (adicionar) → **+ New tool** (nova ferramenta) → **Agent flow** (fluxo de agente)

1. Selecione o nó When an agent calls the flow (quando um agente chama o fluxo) e use **+ Add an input** (adicionar uma entrada) para adicionar o seguinte parâmetro:

    | Tipo | Nome | Descrição |
    |------|------|-------------|
    | Text | ResumeNumber | Certifique-se de usar [ResumeNumber]. Ele deve sempre começar com a letra R |

    ![Gatilho](/operative/07-multimodal-prompts/assets/7-AgentFlowTrigger.png)

1. Selecione o ícone **+** de inserção de ação abaixo do primeiro nó, pesquise **Dataverse list rows** e selecione a ação **List rows** (listar linhas)

    ![Adicionar List rows](/operative/07-multimodal-prompts/assets/7-AddListRows.png)

1. Selecione as **reticências (...)** no nó List rows, selecione **Rename** (renomear) para `Get Resume Record` e defina os seguintes parâmetros:

    | Propriedade | Como definir | Valor |
    |----------|------------|-------|
    | **Table name** (nome da tabela) | Selecionar | Resumes |
    | **Filter rows** (filtrar linhas) | Dados dinâmicos (ícone de raio) | `ppa_resumenumber eq 'ResumeNumber'` Substitua **ResumeNumber** por **When an agent calls the flow** → **ResumeNumber** |
    | **Row count** (contagem de linhas) | Inserir | 1 |

    > [!TIP] Otimize essas consultas!
    > Ao usar esta técnica em produção, limite sempre as colunas selecionadas apenas às exigidas pelo fluxo de agente.

    ![Obter registro de currículo](/operative/07-multimodal-prompts/assets/7-summarize-resume-1.png)

1. Selecione o ícone **+** de inserção de ação abaixo do nó Get Resume Record, pesquise **Dataverse download** e selecione a ação **Download a file or an image** (baixar um arquivo ou uma imagem).

    > [!TIP] Escolha a ação correta!
    > Certifique-se de não selecionar a ação que termina com "from selected environment" (do ambiente selecionado)

    ![Download do Dataverse](/operative/07-multimodal-prompts/assets/7-DataverseDownload.png)

1. Como antes, renomeie a ação para `Download Resume` e defina os seguintes parâmetros:

    | Propriedade | Como definir | Valor |
    |----------|------------|-------|
    | **Table name** (nome da tabela) | Selecionar | Resumes |
    | **Row ID** (ID da linha) | Expressão (ícone fx) | `first(body('Get_Resume_Record')?['value'])?['ppa_resumeid']` |
    | **Column name** (nome da coluna) | Selecionar | Resume PDF |

    ![Baixar currículo](/operative/07-multimodal-prompts/assets/7-summarize-resume-2.png)

1. Agora selecione o ícone **+** de inserção de ação abaixo de Download Resume e, em **AI capabilities** (recursos de IA), selecione **Run a prompt** (executar um prompt),

    ![Executar prompt](/operative/07-multimodal-prompts/assets/7-RunPrompt.png)

1. Renomeie a ação para `Summarize Resume` e defina os seguintes parâmetros:

    | Propriedade | Como definir | Valor |
    |----------|------------|-------|
    | **Prompt** | Selecionar | Summarize Resume |
    | **CoverLetter** | Expressão (ícone fx) | `first(body('Get_Resume_Record')?['value'])?['ppa_coverletter']` |
    | **Resume** | Dados dinâmicos (ícone de raio) | Download Resume → File or image content |

    ![Prompt Summarize Resume](/operative/07-multimodal-prompts/assets/7-summarize-resume-3.png)

    > [!TIP] Parâmetros do prompt
    > Observe que os parâmetros preenchidos são os mesmos que você configurou como parâmetros de entrada ao criar o prompt.

### 7.4 Crie o registro do candidato {#_7-4-create-candidate-record}

Em seguida, você precisa usar as informações fornecidas pelo prompt e criar um registro de candidato, caso ele ainda não exista.

1. Selecione o ícone **+** de inserção de ação abaixo do nó Summarize Resume, pesquise **Dataverse list** e selecione a ação **List rows** (listar linhas)

1. Renomeie o nó para `Get Existing Candidate` e defina os seguintes parâmetros:

    | Propriedade | Como definir | Valor |
    |----------|------------|-------|
    | **Table name** (nome da tabela) | Selecionar | Candidates |
    | **Filter rows** (filtrar linhas) | Dados dinâmicos (ícone de raio) | `ppa_email eq 'Email'` **Substitua** `Email` por **Summarize Resume → Email** |
    | **Row count** (contagem de linhas) | Inserir | 1 |

    ![Obter candidato existente](/operative/07-multimodal-prompts/assets/7-summarize-resume-4.png)

1. Selecione o ícone **+** de inserção de ação abaixo do nó Get Existing Candidate, pesquise **Control** (controle), selecione **See more** (ver mais) e localize a ação **Condition** (condição)

1. Nas propriedades da condição, defina a seguinte condição:

    | Condição | Operador | Valor |
    |-----------|----------|-------|
    | Expressão (ícone fx): `length(outputs('Get_Existing_Candidate')?['body/value'])` | is equal to (é igual a) | 0 |

    ![Condição de candidato existente](/operative/07-multimodal-prompts/assets/7-summarize-resume-5.png)

1. Selecione o ícone **+** de inserção de ação na ramificação **True** (verdadeiro), pesquise **Dataverse add** e selecione a ação **Add a new row** (adicionar uma linha).

1. Renomeie o nó para `Add a New Candidate` e defina os seguintes parâmetros:

    | Propriedade | Como definir | Valor |
    |----------|------------|-------|
    | **Table name** (nome da tabela) | Selecionar | Candidates |
    | **Candidate Name** (nome do candidato) | Dados dinâmicos (ícone de raio) | Summarize Resume → `CandidateName` |
    | **Email** | Dados dinâmicos (ícone de raio) | Summarize Resume → `Email` |

![Adicionar candidato](/operative/07-multimodal-prompts/assets/7-summarize-resume-6.png)

### 7.5 Atualize o currículo e configure as saídas do fluxo {#_7-5-update-resume-and-configure-flow-outputs}

Conclua o fluxo atualizando o registro do currículo e configurando quais dados retornar ao agente.

1. Selecione o ícone **+** de inserção de ação abaixo da condição, pesquise **Dataverse update** e selecione a ação **Update a row** (atualizar uma linha)

1. Selecione o título para renomear o nó para `Update Resume`, selecione **Show all** (mostrar tudo) e defina os seguintes parâmetros:

    | Propriedade | Como definir | Valor |
    |----------|------------|-------|
    | **Table name** (nome da tabela) | Selecionar | Resumes |
    | **Row ID** (ID da linha) | Expressão (ícone fx) | `first(body('Get_Resume_Record')?['value'])?['ppa_resumeid']` |
    | **Summary** (resumo) | Dados dinâmicos (ícone de raio) | Summarize Resume → Text |
    | **Candidate (Candidates)** | Expressão (ícone fx) | `concat('ppa_candidates/',if(equals(length(outputs('Get_Existing_Candidate')?['body/value']), 1), first(outputs('Get_Existing_Candidate')?['body/value'])?['ppa_candidateid'], outputs('Add_a_New_Candidate')?['body/ppa_candidateid']))` |

    ![Atualizar currículo](/operative/07-multimodal-prompts/assets/7-summarize-resume-7.png)

1. Selecione o nó **Respond to the agent** (responder ao agente) e use **+ Add an output** (adicionar uma saída) para configurar:

    | Tipo | Nome | Como definir | Valor | Descrição |
    | ---- | ----------------- | ------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------ |
    | Text | `CandidateName` | Dados dinâmicos (ícone de raio) | Summarize Resume → See more → CandidateName | O [CandidateName] informado no currículo |
    | Text | `CandidateEmail` | Dados dinâmicos (ícone de raio) | Summarize Resume → See more → Email | O [CandidateEmail] informado no currículo |
    | Text | `CandidateNumber` | Expressão (ícone fx) | `if(equals(length(outputs('Get_Existing_Candidate')?['body/value']), 1), first(outputs('Get_Existing_Candidate')?['body/value'])['ppa_candidatenumber'], outputs('Add_a_New_Candidate')?['body/ppa_candidatenumber'])` | O [CandidateNumber] do candidato novo ou existente |
    | Text | `ResumeSummary` | Dados dinâmicos (ícone de raio) | Summarize Resume → See more → body/responsev2/predictionOutput/structuredOutput | O resumo e os detalhes do currículo em formato JSON |

    ![Responder ao agente](/operative/07-multimodal-prompts/assets/7-summarize-resume-8.png)

1. Selecione **Save draft** (salvar rascunho) no canto superior direito. Seu fluxo de agente deve se parecer com a imagem a seguir. Verifique se a etapa Update Resume está fora do bloco Condition.  
    ![Fluxo de agente Summarize Resume](/operative/07-multimodal-prompts/assets/7-summarize-resume-9.png)

1. Selecione a guia **Overview** (visão geral) e **Edit** (editar) no painel **Details** (detalhes)

    1. **Flow name** (nome do fluxo): `Summarize Resume`
    1. **Description** (descrição):

    ```text
    Resume um currículo existente armazenado no Dataverse usando [ResumeNumber] como entrada e retorna [CandidateNumber] e o JSON do resumo do currículo
    ```

1. Selecione **Save** (salvar)

1. Selecione novamente a guia **Designer** (designer) e selecione **Publish** (publicar).

### 7.6 Conecte o fluxo ao agente {#_7-6-connect-the-flow-to-your-agent}

Agora você adicionará o fluxo como ferramenta e configurará o agente para usá-lo.

1. Abra o **Hiring Agent** no Copilot Studio

1. Selecione a guia **Agents** (agentes) e abra o **Application Intake Agent**

1. Selecione o painel **Tools** (ferramentas) e **+ Add a tool** (adicionar uma ferramenta) - > **Flow** (fluxo) -> **Summarize Resume** **(Agent Flow)**

    ![Fluxo de agente Summarize Resume](/operative/07-multimodal-prompts/assets/7-SummarizeResumeFlowselect.png)

1. Selecione **Add and configure** (adicionar e configurar)

1. Configure as opções da ferramenta assim:

    | Configuração | Valor |
    |---------|-------|
    | **Description** (descrição) | Resume um currículo existente armazenado no Dataverse usando [ResumeNumber] como entrada e retorna [CandidateNumber] e o JSON do resumo do currículo |
    | **When this tool may be used** (quando esta ferramenta pode ser usada) | Only when referenced by topics or agents (somente quando referenciada por tópicos ou agentes) |

1. Selecione **Save** (salvar)  
    ![Configurar ferramenta Summarize Resume](/operative/07-multimodal-prompts/assets/7-configure-summarize-resume-tool.png)

1. Se selecionar Tools no Hiring Agent, verá ambas as ferramentas indicando que podem ser usadas pelo **Application Intake Agent**.  
    ![Ferramentas do agente](/operative/07-multimodal-prompts/assets/7-agent-tools.png)

1. Navegue até as instruções do agente **Application Intake Child** e **remova** os dois parágrafos que começam com:

    - `2.Post-Upload`
    - `Process for Resume Upload via Email`

1. **Acrescente** as seguintes instruções às instruções restantes:

    ```text
    2.Post-Upload Processing
        - Após carregar, inclua também [ResumeNumber] em todas as mensagens
        - Passe [ResumeNumber] para /Summarize Resume - Use o valor correto, que começa com a letra R.
        - Inclua também [CandidateNumber] em todas as mensagens
        - Use [ResumeSummary] para apresentar um resumo do currículo processado e do candidato
    ```

    Substitua `/Summarize Resume` inserindo uma referência ao **fluxo de agente Summarize Resume**, digitando uma barra (`/`) ou selecionando `/Summarize` para inserir a referência.  
    ![Atualizar instruções](/operative/07-multimodal-prompts/assets/7-summarize-instructions-update.png)

1. Selecione **Save** (salvar).

### 7.7 Teste o agente {#_7-7-test-your-agent}

Teste o sistema multimodal completo para garantir que tudo funcione corretamente.

1. **Comece o teste**:

    - Selecione **Test** (testar) para abrir o painel de teste
    - Digite: `Aqui está o currículo de um candidato`
    - Carregue um dos PDFs de exemplo extraídos de `resumes.zip` nos pré-requisitos.

1. **Verifique os resultados**:
    - Depois de enviar a mensagem e o currículo, verifique se recebe um Resume Number (formato: R#####)
    - Verifique se recebe um Candidate Number e um resumo
    - Use o mapa de atividades para ver as ferramentas de carregamento de currículo e Summarize Resume em ação e confirmar que as saídas do prompt de resumo são recebidas pelo agente:  
    ![Resultados do teste](/operative/07-multimodal-prompts/assets/7-test-result.png)

1. **Verifique a persistência dos dados**:
    - Navegue até o [Power Apps](https://make.powerapps.com)
    - Abra **Apps** (aplicativos) → **Hiring Hub** → **Play** (executar)
    - Acesse **Resumes** (currículos) para verificar se o currículo foi carregado e processado. Ele deve ter informações de resumo e um registro de candidato associado.
    - Verifique **Candidates** (candidatos) para ver as informações extraídas do candidato  
    ![Currículo com candidato e resumo](/operative/07-multimodal-prompts/assets/7-resume-in-dataverse.png)
    - Quando executar o processo novamente, ele deverá usar o Candidate existente (identificado pelo email extraído do currículo), em vez de criar outro.

> [!TIP] Solução de problemas
>
> - **Currículo não é processado**: verifique se o arquivo é PDF e está dentro dos limites de tamanho
> - **Nenhum candidato criado**: verifique se o email foi extraído corretamente do currículo
> - **Erros de formato JSON**: verifique se as instruções do prompt incluem a estrutura JSON exata
> - **Erros no fluxo**: verifique se todas as conexões e expressões do Dataverse estão configuradas corretamente

### Preparação para produção {#production-readiness}

Embora não faça parte desta missão, para deixar este fluxo de agente pronto para produção, você também pode considerar:

1. **Tratamento de erros** — Se o Resume Number não for encontrado ou o prompt não conseguir analisar o documento, adicione tratamento de erros para retornar um erro claro ao agente.
1. **Atualização de Candidates existentes** — O candidato é localizado pelo email; depois, o nome pode ser atualizado para corresponder ao currículo.
1. **Separação do resumo do currículo e da criação do candidato** — Essa funcionalidade pode ser dividida em fluxos de agentes menores para facilitar a manutenção; depois, o agente pode receber instruções para usá-los em sequência.

## 🎉 Missão concluída {#mission-complete}

Excelente trabalho, Operative! A **Document Resume Recon** está concluída. Você dominou os prompts multimodais e agora pode extrair dados estruturados de qualquer documento com precisão.

Veja o que realizou nesta missão:

**✅ Domínio dos prompts multimodais**  
Agora você entende o que são prompts multimodais e quando usar diferentes modelos de IA para obter os melhores resultados.

**✅ Especialização em processamento de documentos**  
Você aprendeu a configurar prompts com entradas de imagens e documentos e a formatar saídas como JSON para extração de dados estruturados.

**✅ Sistema de extração de currículos**  
Você criou um sistema completo de extração de currículos que processa documentos de candidatos e se integra ao fluxo de contratação.

**✅ Implementação de práticas recomendadas**  
Você aplicou práticas recomendadas de engenharia de prompts para análise de documentos e integrou prompts multimodais a fluxos de agentes.

**✅ Base para processamento avançado**  
Seus recursos aprimorados de análise de documentos estão prontos para os recursos avançados de fundamentação de dados que adicionaremos nas próximas missões.

🚀 **A seguir:** na missão 08, você descobrirá como aprimorar os prompts com dados em tempo real do Dataverse, criando soluções dinâmicas de IA que se adaptam às mudanças nos requisitos de negócios.

⏩ Avance para a [missão 08](/pt-br/operative/08-dataverse-grounding/): prompts aprimorados com fundamentação no Dataverse

## 📚 Recursos táticos {#tactical-resources}

📖 [Crie um prompt (em inglês)](https://learn.microsoft.com/ai-builder/create-a-custom-prompt?WT.mc_id=power-power-182762-scottdurow)

📖 [Adicione entrada de texto, imagem ou documento ao prompt (em inglês)](https://learn.microsoft.com/ai-builder/add-inputs-prompt?WT.mc_id=power-182762-scottdurow)

📖 [Processe respostas com saída JSON (em inglês)](https://learn.microsoft.com/ai-builder/process-responses-json-output?WT.mc_id=power-182762-scottdurow)

📖 [Seleção de modelos e configurações de temperatura (em inglês)](https://learn.microsoft.com/ai-builder/prompt-modelsettings?WT.mc_id=power-182762-scottdurow)

📖 [Use seu prompt no Power Automate (em inglês)](https://learn.microsoft.com/ai-builder/use-a-custom-prompt-in-flow?WT.mc_id=power-182762-scottdurow)

📺 [AI Builder: saídas JSON no construtor de prompts (em inglês)](https://www.youtube.com/watch?v=F0fGnWrRY_I)

<analytics-tag section="operative" mission="07-multimodal-prompts" />
