---
prev:
  text: Prompts multimodais
  link: /pt-br/operative/07-multimodal-prompts
next:
  text: Geração de documentos
  link: /pt-br/operative/09-document-generation
short-description: Fundamente agentes em dados empresariais para obter respostas precisas
difficulty: 2
codename: OPERATION GROUNDING CONTROL
time: 60
tags:
  - grounding
products: [copilot-studio, dataverse]
industries:
  - hr
created-date: 2026-01-14
last-edited-date: 2026-03-11
---
# 🚨 Missão 08: prompts aprimorados com fundamentação no Dataverse {#mission-08-enhanced-prompts-with-dataverse-grounding}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos da interface permanecem em inglês e são explicados em português.

<mission-meta />

[![Fundamentação](/operative/08-dataverse-grounding/assets/08-dataverse-grounding-thumbnail_PlayButton.png)](https://youtu.be/-cHP29cIu-U?si=RMi0Q5tieMltOvo6 "Assista ao passo a passo no YouTube (em inglês)")

## 🎯 Resumo da missão {#mission-brief}

Boas-vindas de volta, Operative. Seu sistema multiagente de contratação está operacional, mas precisa de um aprimoramento essencial de **fundamentação de dados** — seus modelos de IA precisam acessar em tempo real os dados estruturados da organização para tomar decisões inteligentes.

Atualmente, seu prompt Summarize Resume opera com conhecimento estático. Mas e se pudesse acessar dinamicamente o banco de dados de cargos para fornecer correspondências precisas e atualizadas? E se entendesse seus critérios de avaliação sem que você precisasse fixá-los nas instruções?

Nesta missão, você aprimorará seu prompt personalizado com a **fundamentação no Dataverse** — conectando seus prompts diretamente a fontes de dados em tempo real. Isso transforma os agentes de respondedores estáticos em sistemas dinâmicos orientados por dados que se adaptam às mudanças nas necessidades de negócios.

Sua missão: integrar dados de cargos e critérios de avaliação em tempo real ao fluxo de análise de currículos, criando um sistema que se atualiza sozinho e acompanha os requisitos de contratação da organização.

> [!NOTE]
> As capturas de tela desta missão mostram o **harness padrão** do Copilot Studio. Se a interface estiver diferente, confira qual harness o agente usa e consulte o [guia para acessar agentes no harness padrão](https://learn.microsoft.com/pt-br/microsoft-copilot-studio/agents-experience/switch-experiences).

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. Como a **fundamentação no Dataverse** aprimora prompts personalizados
1. Quando usar fundamentação de dados em vez de instruções estáticas
1. A projetar prompts que incorporam dados em tempo real dinamicamente
1. A aprimorar o fluxo Summarize Resume com correspondência de cargos

## 🧠 Entenda a fundamentação no Dataverse para prompts {#understanding-dataverse-grounding-for-prompts}

A **fundamentação no Dataverse** permite que seus prompts personalizados acessem dados em tempo real das tabelas do Dataverse ao processar solicitações. Em vez de instruções estáticas, os prompts podem incorporar informações em tempo real para tomar decisões embasadas.

### Por que a fundamentação no Dataverse importa {#why-dataverse-grounding-matters}

Prompts tradicionais trabalham com instruções fixas:

```text
Associe este candidato a estes cargos: Developer, Manager, Analyst
```

Com a fundamentação no Dataverse, seu prompt acessa dados atuais:

```text
Associe este candidato aos cargos disponíveis na tabela Job Roles,
considerando os critérios e requisitos de avaliação atuais
```

Essa abordagem oferece vários benefícios importantes:

- **Atualizações dinâmicas:** cargos e critérios mudam sem modificar o prompt
- **Consistência:** todos os agentes usam as mesmas fontes de dados atuais
- **Escalabilidade:** novos cargos e critérios ficam disponíveis automaticamente
- **Precisão:** dados em tempo real garantem que as decisões reflitam as necessidades atuais

### Como a fundamentação no Dataverse funciona {#how-dataverse-grounding-works}

Quando você habilita a fundamentação no Dataverse para um prompt personalizado:

1. **Seleção de dados:** escolha tabelas e colunas específicas do Dataverse para incluir. Você também pode selecionar tabelas relacionadas que o sistema filtrará com base nos registros pai recuperados.
1. **Injeção de contexto:** o prompt inclui automaticamente os dados recuperados no contexto do prompt
1. **Filtragem inteligente:** o sistema inclui apenas dados relevantes para a solicitação atual se você fornecer filtros.
1. **Saída estruturada:** seu prompt pode referenciar os dados recuperados e raciocinar sobre os registros obtidos para criar a saída.

### Do estático ao dinâmico: a vantagem da fundamentação {#from-static-to-dynamic-the-grounding-advantage}

Vamos examinar o fluxo Summarize Resume atual da missão 07 e ver como a fundamentação no Dataverse transforma sua inteligência estática em dinâmica.

**Abordagem estática atual:**
Seu prompt existente incluía critérios de avaliação fixos e lógica de correspondência predeterminada. Essa abordagem funciona, mas exige atualizações manuais sempre que você adiciona cargos, altera critérios de avaliação ou muda as prioridades da empresa.

**Transformação com a fundamentação no Dataverse:**
Ao adicionar a fundamentação no Dataverse, seu fluxo Summarize Resume:

- **Acessará os cargos atuais** na tabela Job Roles
- **Usará critérios de avaliação em tempo real**, em vez de descrições estáticas  
- **Fornecerá correspondências precisas** com base nos requisitos em tempo real

## 🎯 Por que usar prompts dedicados em vez de conversas com agentes {#why-dedicated-prompts-vs-agent-conversations}

Na missão 03, você viu como o Interview Agent podia associar candidatos a cargos, mas exigia prompts de usuário complexos, como:

```text
Carregue este currículo e mostre os cargos abertos,
cada um com uma descrição dos critérios de avaliação;
depois use isso para associar o currículo a pelo menos um
cargo adequado, mesmo que não seja uma correspondência perfeita.
```

Embora isso funcionasse, prompts dedicados com fundamentação no Dataverse oferecem vantagens significativas para tarefas específicas:

### Principais vantagens dos prompts dedicados {#key-advantages-of-dedicated-prompts}

| Aspecto | Conversas com agentes | Prompts dedicados |
| -------- | ------------------- | ------------------ |
| **Consistência** | Os resultados variam conforme a habilidade do usuário de elaborar prompts | Processamento padronizado em todas as execuções |
| **Especialização** | O raciocínio de uso geral pode deixar passar nuances de negócios | Criados para uma finalidade específica, com lógica de negócios otimizada |
| **Automação** | Exige interação e interpretação humanas | Acionamento automático com saída JSON estruturada |

## ⚙️ Entenda as configurações de recuperação de registros {#understanding-record-retrieval-settings}

Ao configurar a fundamentação no Dataverse para seus prompts, é fundamental entender a configuração **Record Retrieval** (recuperação de registros), que controla a quantidade de dados disponibilizada ao modelo de IA.

### O que é recuperação de registros? {#what-is-record-retrieval}

A recuperação de registros determina o número máximo de registros que o prompt pode recuperar das fontes de conhecimento do Dataverse (tabelas) e incluir no contexto enviado ao modelo de IA.

### Configure a recuperação de registros: encontre o equilíbrio certo {#configuring-record-retrieval-finding-the-right-balance}

Embora seja possível recuperar até 1.000 registros do Dataverse, entender quando e como ajustar essa configuração é fundamental para o desempenho ideal do prompt. O limite padrão é 30 registros e o máximo é 1000, adequado para a maioria dos cenários com filtragem apropriada. Cada registro recuperado consome tokens da janela de contexto do modelo, afetando diretamente o custo, o tempo de processamento e a qualidade da resposta.

A fundamentação no Dataverse não foi projetada para processar grandes conjuntos de dados diretamente no prompt. Mesmo aumentar o limite para 1.000 pode não ser a resposta certa se você estiver trabalhando com milhares de registros. O segredo é usar **filtros estrategicamente** para reduzir o conjunto de dados antes que chegue ao modelo de IA. Sempre filtre por status, intervalos de datas, categorias ou outros critérios relevantes para garantir a inclusão apenas dos registros mais pertinentes.

## 🧪 Laboratório 8 — Adicione fundamentação no Dataverse aos prompts {#lab-8-add-dataverse-grounding-to-prompts}

É hora de aprimorar seus recursos de análise de currículos! Você aprimorará o fluxo Summarize Resume existente com correspondência dinâmica de cargos.

### Pré-requisitos para concluir esta missão {#prerequisites-to-complete-this-mission}

1. Você precisará:

    - **Ter concluído a [missão 07](/pt-br/operative/07-multimodal-prompts/)** e estar com seu sistema de análise de currículos pronto
    - Ter os PDFs de currículo de exemplo disponíveis. Se necessário, baixe e extraia `resumes.zip`:

        <download-files path="operative/test-data/resumes" />

### 8.1 Adicione fundamentação no Dataverse ao prompt {#_8-1-add-dataverse-grounding-to-your-prompt}

Você continuará a partir do prompt Summarize Resume criado na missão 07. Atualmente, ele apenas resume o currículo, mas agora você o fundamentará com os cargos conforme existem no Dataverse, mantendo-o sempre atualizado.

Primeiro, vamos examinar as tabelas do Dataverse usadas na fundamentação:

1. **Navegue** até o [Power Apps](https://make.powerapps.com) e selecione seu ambiente usando o **Environment switcher** (seletor de ambiente) no canto superior direito da barra de navegação.

1. Selecione **Tables** (tabelas) e localize a tabela **Job Roles**

1. Revise as principais colunas que usará na fundamentação:

    | Coluna | Finalidade |
    | -------- | --------- |
    | **Job Role Number** | Identificador exclusivo para correspondência de cargos |
    | **Job Title** | Nome de exibição do cargo |
    | **Description** | Requisitos detalhados do cargo |

1. Da mesma forma, revise as outras tabelas, como **Evaluation Criteria**.

### 8.2 Adicione dados de fundamentação do Dataverse ao prompt {#_8-2-add-dataverse-grounding-data-to-your-prompt}

1. **Navegue** até o Copilot Studio e selecione seu ambiente usando o **Environment switcher** (seletor de ambiente) no canto superior direito da barra de navegação.

1. Selecione **Tools** (ferramentas) na navegação à esquerda.

1. Escolha **Prompt** e localize o prompt **Summarize Resume** da missão 07.  
    ![Selecionar prompt](/operative/08-dataverse-grounding/assets/8-select-prompt.png)

1. Selecione **Edit** (editar) para modificar o prompt e substitua-o pela versão aprimorada abaixo:

    > [!IMPORTANT]
    > Garanta que os parâmetros Resume e Cover Letter permaneçam intactos como parâmetros.

    ```text
    Sua tarefa é extrair as principais informações do candidato de um currículo e de uma carta de apresentação para facilitar a correspondência com vagas abertas e criar um resumo para análise da candidatura.
    
    ### Instruções:
    1. **Extraia os detalhes do candidato:**
       - Identifique e extraia o nome completo do candidato.
       - Extraia as informações de contato, especificamente o endereço de email.
    
    2. **Analise o currículo e a carta de apresentação:**
       - Revise o conteúdo do currículo para identificar habilidades, experiência e qualificações relevantes.
       - Revise a carta de apresentação para entender a motivação e a adequação do candidato aos cargos.
    
    3. **Associe aos cargos abertos:**
       - Compare as informações extraídas do candidato com os requisitos e descrições dos cargos abertos fornecidos.
       - Use as descrições dos cargos para avaliar a adequação potencial.
       - Identifique todos os cargos alinhados à carta de apresentação e ao perfil do candidato. Você não precisa avaliar uma adequação perfeita.
       - Forneça a justificativa de cada correspondência com base nos requisitos específicos do cargo.
    
    4. **Crie um resumo do candidato:**
       - Resuma o perfil do candidato como texto de várias linhas com as seguintes seções:
          - Nome do candidato
          - Cargo(s) pretendido(s), se houver
          - Contato e localização
          - Resumo de um parágrafo
          - Principais habilidades (8–10)
          - Visão geral da experiência (últimos 2–3 cargos com resultados)
          - Principais projetos (1–3 com métricas)
          - Formação e certificações
          - Disponibilidade e autorização de trabalho
    
    ### Formato de saída
    
    Forneça a saída em formato JSON válido com a seguinte estrutura:
    
    {
      "CandidateName": "string",
      "Email": "string",
      "MatchedRoles": [
        {
          "JobRoleNumber": "ppa_jobrolenumber from grounded data",
          "RoleName": "ppa_jobtitle from grounded data",
          "Reasoning": "Detailed explanation based on job requirements"
        }
      ],
      "Summary": "string"
    }
    
    ### Diretrizes
    
    - Extraia informações somente dos documentos de currículo e carta de apresentação fornecidos.
    - Garanta a precisão na identificação dos dados de contato.
    - Use os dados disponíveis de cargos para decidir as correspondências.
    - O resumo deve ser conciso, mas informativo, adequado a uma análise rápida da candidatura.
    - Se não houver correspondências adequadas, indique uma lista vazia em MatchedRoles e explique brevemente no resumo.
    
    ### Dados de entrada
    Cargos abertos (ppa_jobrolenumber, ppa_jobtitle): /Job Role
    Resume: {Resume}
    Cover Letter: {CoverLetter}
    ```

1. No editor do prompt, substitua `/Job Role` selecionando **+ Add content** (adicionar conteúdo), **Dataverse** → **Job Role**, selecione as seguintes colunas e depois **Add** (adicionar):

    1. **Job Role Number**

    1. **Job Title**

    1. **Description**

    > [!TIP]
    > Você pode digitar o nome da tabela para pesquisar.

1. Na caixa de diálogo **Job Role**, selecione o atributo **Filter** (filtro), selecione **Status** e digite **Active** como valor de **Filter**.  
    ![Adicionar fundamentação no Dataverse](/operative/08-dataverse-grounding/assets/8-add-grounding.png)

    > [!TIP]
    > Você também pode usar **Add value** (adicionar valor) aqui para adicionar um parâmetro de entrada — por exemplo, se tivesse um prompt para resumir um registro existente, poderia fornecer o Resume Number como parâmetro para filtrar.

1. Em seguida, adicione a tabela relacionada do Dataverse **Evaluation Criteria**, selecionando novamente **+ Add content** (adicionar conteúdo), localizando **Job Roles** e, em vez de selecionar as colunas de Job Role, expandindo **Job Role (Evaluation Criteria)**. Selecione as seguintes colunas e depois **Add** (adicionar):

    1. **Criteria Name**

    1. **Description**  
        ![Adicionar critérios de avaliação relacionados](/operative/08-dataverse-grounding/assets/8-add-eval-criteria.png)

        ![Parâmetros e fundamentação do prompt concluídos](/operative/08-dataverse-grounding/assets/8-all-prompt-parameters.png)

    > [!TIP]
    > É importante selecionar os Evaluation Criteria relacionados selecionando primeiro Job Role e depois navegando no menu até Job Role (Evaluation Criteria). Isso garantirá que apenas os registros relacionados ao cargo sejam carregados.

1. Selecione os três pontos (...) no painel Instructions (instruções) e selecione **Settings** (configurações). Ajuste **Record retrieval** (recuperação de registros) para 1000 — isso permitirá incluir o máximo de Job Roles e Evaluation Criteria no prompt.  
    ![Configurações do prompt](/operative/08-dataverse-grounding/assets/8-prompt-settings.png)

### 8.3 Teste o prompt aprimorado {#_8-3-test-the-enhanced-prompt}

1. Selecione o parâmetro **Resume** e carregue um currículo de exemplo usado na missão 07.
1. Selecione **Test** (testar).
1. Após a execução do teste, observe que a saída JSON agora inclui os **Matched Roles** (cargos correspondentes).
1. Selecione a guia **Knowledge used** (conhecimento usado) para ver os dados do Dataverse mesclados ao prompt antes da execução.
1. **Salve** o prompt atualizado. O sistema agora incluirá automaticamente esses dados do Dataverse no prompt quando o fluxo de agente Summarize Resume existente o chamar.  

    ![Cargos correspondentes no JSON](/operative/08-dataverse-grounding/assets/8-matched-roles-json.png)

### 8.4 Adicione um fluxo de agente de candidatura {#_8-4-add-job-application-agent-flow}

Para permitir que nosso Application Intake Agent crie Job Roles com base nos cargos sugeridos, precisamos criar um fluxo de agente. O agente chamará essa ferramenta para cada um dos cargos sugeridos em que o candidato tiver interesse.

> [!TIP] Expressões de fluxos de agentes
> É muito importante seguir exatamente as instruções de nomenclatura dos nós e de inserção das expressões, pois as expressões fazem referência aos nós anteriores pelo nome! Consulte a [missão de fluxos de agentes de Recruit](/pt-br/recruit/09-add-an-agent-flow/#you-mentioned-expressions-what-are-expressions) para uma revisão rápida!

1. No **Hiring Agent**, selecione a guia **Agents** (agentes) e abra o agente filho **Application Intake Agent**.

1. No painel **Tools** (ferramentas), selecione **+ Add** (adicionar) → **+ New tool** (nova ferramenta) → **Agent Flow** (fluxo de agente)

1. Selecione o nó **When an agent calls the flow** (quando um agente chama o fluxo) e use **+ Add an input** (adicionar uma entrada) para adicionar o seguinte parâmetro:

    | Tipo | Nome | Descrição |
    | ---- | --------------- | ------------------------------------------------------------------------- |
    | Text | `ResumeNumber` | Use somente [ResumeNumber] — ele DEVE começar com a letra R |
    | Text | `JobRoleNumber` | Use somente [JobRoleNumber] — ele DEVE começar com a letra J |

    ![Quando um agente chama o fluxo](/operative/08-dataverse-grounding/assets/8-add-application-1.png)

1. Selecione o ícone **+** de inserção de ação abaixo do primeiro nó, pesquise **Dataverse**, selecione **See more** (ver mais) e localize a ação **List rows** (listar linhas).

1. **Renomeie** o nó para `Get Resume` e defina os seguintes parâmetros:

    | Propriedade | Como definir | Valor |
    | --------------- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
    | **Table name** (nome da tabela) | Selecionar | Resumes |
    | **Filter rows** (filtrar linhas) | Dados dinâmicos (ícone de raio) | `ppa_resumenumber eq 'ResumeNumber'` Selecione e substitua **ResumeNumber** por **When an agent calls the flow** → **ResumeNumber** |
    | **Row count** (contagem de linhas) | Inserir | 1 |

    ![Obter currículo](/operative/08-dataverse-grounding/assets/8-add-application-2.png)

1. Agora selecione o ícone **+** de inserção de ação abaixo de **Get Resume**, pesquise **Dataverse**, selecione **See more** (ver mais) e localize a ação **List rows** (listar linhas).

1. **Renomeie** o nó para `Get Job Role` e defina os seguintes parâmetros:

    | Propriedade | Como definir | Valor |
    | --------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
    | **Table name** (nome da tabela) | Selecionar | Job Roles |
    | **Filter rows** (filtrar linhas) | Dados dinâmicos (ícone de raio) | `ppa_jobrolenumber eq 'JobRoleNumber'` Selecione e substitua **JobRoleNumber** por **When an agent calls the flow** → **JobRoleNumber** |
    | **Row count** (contagem de linhas) | Inserir | 1 |

    ![Obter cargo](/operative/08-dataverse-grounding/assets/8-add-application-3.png)

1. Agora selecione o ícone **+** de inserção de ação abaixo de Get Job Role, pesquise **Dataverse**, selecione **See more** (ver mais) e localize a ação **Add a new row** (adicionar uma linha).

1. **Renomeie** o nó para `Add Application` e defina os seguintes parâmetros:

    | Propriedade | Como definir | Valor |
    | ---------------------------------- | -------------------- | ------------------------------------------------------------------------------------------------ |
    | **Table name** (nome da tabela) | Selecionar | Job Applications |
    | **Candidate (Candidates)** | Expressão (ícone fx) | `concat('ppa_candidates/',first(outputs('Get_Resume')?['body/value'])?['_ppa_candidate_value'])` |
    | **Job Role (Job Roles)** | Expressão (ícone fx) | `concat('ppa_jobroles/',first(outputs('Get_Job_Role')?['body/value'])?['ppa_jobroleid'])` |
    | **Resume (Resumes)** | Expressão (ícone fx) | `concat('ppa_resumes/', first(outputs('Get_Resume')?['body/value'])?['ppa_resumeid'])` |
    | **Application Date** (use **Show all**, mostrar tudo) | Expressão (ícone fx) | `utcNow()` |

    ![Adicionar candidatura](/operative/08-dataverse-grounding/assets/8-add-application-4.png)

1. Selecione o nó **Respond to the agent** (responder ao agente) e depois **+ Add an output** (adicionar uma saída)

     | Propriedade | Como definir | Detalhes |
     | --------------- | ------------------------------- | -------------------------------------------------------- |
     | **Type** (tipo) | Selecionar | `Text` |
     | **Name** (nome) | Inserir | `ApplicationNumber` |
     | **Value** (valor) | Dados dinâmicos (ícone de raio) | *Add Application → See More → Application Number* |
     | **Description** (descrição) | Inserir | `O [ApplicationNumber] da Job Application criada` |

     ![Responder ao agente](/operative/08-dataverse-grounding/assets/8-add-application-5.png)

1. Selecione **Save draft** (salvar rascunho) no canto superior direito

1. Selecione a guia **Overview** (visão geral) e **Edit** (editar) no painel **Details** (detalhes)

      - **Flow name** (nome do fluxo): `Create Job Application`
      - **Description** (descrição): `Cria uma candidatura ao receber [ResumeNumber] e [JobRoleNumber]`
      - **Save** (salvar)

1. Selecione novamente a guia **Designer** (designer) e selecione **Publish** (publicar).

### 8.5 Adicione Create Job Application ao agente {#_8-5-add-create-job-application-to-agent}

Agora você conectará o fluxo publicado ao Application Intake Agent.

1. Volte ao **Hiring Agent** e selecione a guia **Agents** (agentes). Abra o **Application Intake Agent** e localize o painel **Tools** (ferramentas).

1. Selecione **+ Add** (adicionar)

1. Selecione o filtro **Flow** (fluxo) e pesquise `Create Job Application`. Selecione o fluxo **Create Job Application** e depois **Add and configure** (adicionar e configurar).

1. Defina os seguintes parâmetros:

    | Parâmetro | Valor |
    | --------------------------------------------------- | ----------------------------------------------------------------------------- |
    | **Description** (descrição) | `Cria uma candidatura ao receber [ResumeNumber] e [JobRoleNumber]` |
    | **Additional details → When this tool may be used** (detalhes adicionais → quando esta ferramenta pode ser usada) | `Only when referenced by topics or agents` (somente quando referenciada por tópicos ou agentes) |

1. Selecione **Save** (salvar)  
    ![Adicionar fluxo de agente ao agente](/operative/08-dataverse-grounding/assets/8-add-application-6.png)

### 8.6 Defina as instruções do agente {#_8-6-define-agent-instructions}

Para criar candidaturas, você precisa informar ao agente quando usar a nova ferramenta. Neste caso, pedirá ao usuário que confirme para quais cargos sugeridos deseja se candidatar e instruirá o agente a executar a ferramenta para cada cargo.

1. Volte ao **Application Intake Agent** e localize o painel **Instructions** (instruções).

1. No campo **Instructions**, **adicione** as seguintes orientações claras para o agente filho **ao final das instruções existentes**:

    ```text
    3. Após o carregamento do currículo
       - Responda com uma lista formatada com marcadores de [SuggestedJobRoles] aos quais o candidato pode se candidatar.
       - Use o formato: [JobRoleNumber] - [RoleDescription]
       - Peça ao usuário que confirme para quais Job Roles criar candidaturas para o candidato.
       - Quando o usuário confirmar um conjunto de [JobRoleNumber], avance para a próxima etapa.
    
    4. Após o carregamento - Criação de candidaturas
        - Depois que o usuário confirmar quais [SuggestedJobRoles] para um [ResumeNumber] específico:
        Ex.: "Candidate [ResumeNumber] aos cargos [JobRoleNumber], [JobRoleNumber], [JobRoleNumber]
        Ex.: "candidate a todos os cargos sugeridos" - isso implica usar todos os [JobRoleNumbers]
         - Percorra cada [JobRoleNumber] e envie-o com [ResumeNumber] para /Create Job Application
         - Resuma as Job Applications criadas
    
    Regras estritas (que nunca devem ser quebradas)
    Você deve sempre seguir estas regras e nunca quebrá-las:
    1. Os únicos identificadores válidos são:
      - ResumeNumber (ppa_resumenumber)→ formato R#####
      - CandidateNumber (ppa_candidatenumber)→ formato C#####
      - ApplicationNumber (ppa_applicationnumber)→ formato A#####
      - JobRoleNumber (ppa_jobrolenumber)→ formato J#####
    2. Nunca adivinhe nem invente esses valores.
    3. Sempre extraia os identificadores do contexto atual (conversa, dados ou saída do sistema).
    ```

1. Onde as instruções incluírem uma barra (/), selecione o texto após a / e selecione a ferramenta **Create Job Application**.

1. Selecione **Save** (salvar)  
    ![Instruções de Create Job Application](/operative/08-dataverse-grounding/assets/8-add-application-7.png)

> [!TIP] Iteração sobre vários itens na orquestração generativa
> Estas instruções usam a capacidade da orquestração generativa de percorrer várias linhas ao decidir quais etapas e ferramentas usar. Os cargos correspondentes serão lidos automaticamente e o Application Intake Agent será executado para cada linha. Boas-vindas ao mundo mágico da orquestração generativa!

### 8.7 Teste o agente {#_8-7-test-your-agent}

1. Abra seu **Hiring Agent** no Copilot Studio.

1. **Carregue** um currículo de exemplo na conversa e digite:

    ```text
    Este é um novo currículo para o cargo Power Platform Developer.
    ```

1. Observe como o agente fornece uma lista de cargos sugeridos — cada um com um Job Role Number.  
    ![Resultados do teste com cargos sugeridos](/operative/08-dataverse-grounding/assets/8-test-1.png)

1. Você pode informar para quais deles gostaria de adicionar o currículo como candidatura.
    **Exemplos:**

    ```text
    "Candidate a todos esses cargos"
    "Candidate ao cargo J10009 Power Platform Developer"
    "Candidate aos cargos Developer e Architect"
    ```

    ![Resultados do teste de criação de candidaturas](/operative/08-dataverse-grounding/assets/8-test-2.png)

1. A **ferramenta Create Job Application** será executada para cada cargo especificado. No mapa de atividades, você verá a ferramenta Create Job Application executar para cada Job Role para o qual solicitou a criação de uma candidatura:  
    ![Create Job Application no mapa de atividades](/operative/08-dataverse-grounding/assets/8-create-job-application-activity-map.png)

## 🎉 Missão concluída {#mission-complete}

Trabalho excepcional, Operative! A **Operation Grounding Control** está concluída. Você aprimorou seus recursos de IA com fundamentação dinâmica de dados, criando um sistema de contratação verdadeiramente inteligente.

Veja o que realizou nesta missão:

**✅ Domínio da fundamentação no Dataverse**  
Agora você entende como conectar prompts personalizados a fontes de dados em tempo real para obter inteligência dinâmica.

**✅ Análise de currículos aprimorada**  
Seu fluxo Summarize Resume agora acessa dados de cargos e critérios de avaliação em tempo real para uma correspondência precisa.

**✅ Tomada de decisões orientada por dados**  
Seus agentes de contratação agora podem se adaptar automaticamente às mudanças nos requisitos dos cargos, sem atualizações manuais dos prompts.

**✅ Criação de candidaturas**  
Seu sistema aprimorado agora pode criar Job Applications e está pronto para orquestrações de fluxos de trabalho mais complexas.

🚀 **A seguir:** na próxima missão, você aprenderá a ampliar suas habilidades com prompts para habilitar a geração de documentos.

⏩ Avance para a [missão 09](/pt-br/operative/09-document-generation/): geração de documentos

## 📚 Recursos táticos {#tactical-resources}

📖 [Use seus próprios dados em um prompt (em inglês)](https://learn.microsoft.com/ai-builder/use-your-own-prompt-data?WT.mc_id=power-182762-scottdurow)

📖 [Crie um prompt personalizado (em inglês)](https://learn.microsoft.com/ai-builder/create-a-custom-prompt?WT.mc_id=power-182762-scottdurow)

📖 [Trabalhe com o Dataverse no Copilot Studio (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/knowledge-add-dataverse?WT.mc_id=power-182762-scottdurow)

📖 [Visão geral dos prompts personalizados do AI Builder (em inglês)](https://learn.microsoft.com/ai-builder/prompts-overview?WT.mc_id=power-182762-scottdurow)

📖 [Documentação do AI Builder do Power Platform (em inglês)](https://learn.microsoft.com/ai-builder/?WT.mc_id=power-182762-scottdurow)

📖 [Treinamento: crie prompts do AI Builder usando seus próprios dados do Dataverse (em inglês)](https://learn.microsoft.com/training/modules/ai-builder-grounded-prompts/?WT.mc_id=power-182762-scottdurow)

<analytics-tag section="operative" mission="08-dataverse-grounding" />
