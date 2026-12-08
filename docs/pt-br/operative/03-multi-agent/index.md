---
prev:
  text: Criação de instruções de agentes
  link: /pt-br/operative/02-agent-instructions
next:
  text: Adicione gatilhos de eventos
  link: /pt-br/operative/04-automate-triggers
short-description: Transforme um único agente em um sistema multiagente coordenado
difficulty: 2
codename: OPERATION SYMPHONY
time: 45
tags:
  - multi-agent
products: [copilot-studio, dataverse, power-platform]
industries:
  - hr
created-date: 2026-01-14
last-edited-date: 2026-03-16
---
# 🚨 Missão 03: sistemas multiagente {#mission-03-multi-agent-systems}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos da interface permanecem em inglês e são explicados em português.

<mission-meta />

🎥 **Assista ao passo a passo**

[![Sistemas multiagente](/operative/03-multi-agent/assets/03-multi-agent-thumbnail_PlayButton.png)](https://www.youtube.com/watch?v=X-nyqdk6tcc "Assista ao passo a passo no YouTube (em inglês)")

## 🎯 Resumo da missão {#mission-brief}

Boas-vindas de volta, agente. Na missão 01, você criou seu Hiring Agent principal, estabelecendo uma base sólida para gerenciar fluxos de recrutamento. Mas um agente sozinho tem seus limites.

Sua tarefa, se decidir aceitá-la, é a **Operation Symphony** — transformar seu agente único em um **sistema multiagente**: uma equipe orquestrada de agentes especializados que trabalham juntos para lidar com desafios complexos de contratação. Pense nisso como passar de uma atuação individual para o comando de uma força-tarefa especializada.

Como em uma orquestra sinfônica na qual cada músico executa sua parte em perfeita harmonia, você adicionará dois especialistas essenciais ao Hiring Agent existente: um Application Intake Agent para processar currículos automaticamente e um Interview Prep Agent para criar materiais abrangentes de entrevista. Esses agentes trabalharão juntos de forma integrada sob seu orquestrador principal.

> [!NOTE]
> As capturas de tela desta missão mostram o **harness padrão** do Copilot Studio. Se a interface estiver diferente, confira qual harness o agente usa e consulte o [guia para acessar agentes no harness padrão](https://learn.microsoft.com/pt-br/microsoft-copilot-studio/agents-experience/switch-experiences).

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. Quando usar **agentes filhos** em vez de **agentes conectados**
1. Como projetar **arquiteturas multiagente** escaláveis  
1. A criar **agentes filhos** para tarefas específicas
1. A estabelecer **padrões de comunicação** entre agentes
1. A criar o Application Intake Agent e o Interview Prep Agent

## 🧠 O que são agentes conectados? {#what-are-connected-agents}

No Copilot Studio, você não está limitado a criar agentes únicos e monolíticos. Pode criar **sistemas multiagente** — redes de agentes especializados que trabalham juntos para lidar com fluxos de trabalho complexos.

Pense nisso como uma organização real: em vez de uma pessoa fazer tudo, você tem especialistas que se destacam em tarefas específicas e colaboram quando necessário.

### Por que sistemas multiagente importam {#why-multi-agent-systems-matter}

- **Escalabilidade:** cada agente pode ser desenvolvido, testado e mantido de forma independente por equipes diferentes.  
- **Especialização:** os agentes podem se concentrar no que fazem melhor. Talvez um processe dados, outro interaja com o usuário e outro tome decisões.  
- **Flexibilidade:** você pode combinar agentes, reutilizá-los em projetos e evoluir o sistema de forma incremental.  
- **Facilidade de manutenção:** alterações em um agente não afetam necessariamente os outros, tornando as atualizações mais seguras e fáceis.

### Exemplo real: processo de contratação {#real-world-example-hiring-process}

Considere nosso fluxo de contratação — vários agentes podem trabalhar juntos com as seguintes responsabilidades:

- **Recebimento de currículos** exige habilidades de análise de documentos e extração de dados
- **Pontuação** envolve avaliar currículos de candidatos e associá-los aos requisitos dos cargos
- **Preparação para entrevistas** exige raciocínio profundo sobre a adequação do candidato  
- **Comunicação com candidatos** exige habilidades de comunicação empática

Em vez de criar um agente enorme que tente lidar com todas essas habilidades diferentes, você pode criar agentes especializados para cada área e orquestrá-los em conjunto.

## 🔗 Agentes filhos versus agentes conectados: a principal diferença {#child-agents-vs-connected-agents-the-key-difference}

O Copilot Studio oferece duas maneiras de criar sistemas multiagente, cada uma com casos de uso distintos:

### ↘️ Agentes filhos {#child-agents}

Agentes filhos são **especialistas leves** que ficam dentro do agente principal. Pense neles como equipes especializadas dentro do mesmo departamento.

#### Principais detalhes técnicos {#key-technical-details}

- Os agentes filhos ficam dentro do agente pai e têm uma única página de configuração.
- Ferramentas e conhecimento são **armazenados no agente pai**, mas configurados como "Available to" (disponível para) o agente filho.
- Os agentes filhos **compartilham os tópicos** do agente pai. Os tópicos podem ser referenciados pelas instruções do agente filho.
- Os agentes filhos **não precisam de publicação separada** — ficam disponíveis automaticamente dentro do agente pai assim que são criados. Isso facilita os testes, pois alterações nos agentes pai e filho podem ser feitas no **mesmo espaço de trabalho compartilhado**.

#### Use agentes filhos quando {#use-child-agents-when}

- Uma única equipe gerencia toda a solução
- Você quer organizar logicamente ferramentas e conhecimento em subagentes
- Não precisa de autenticação ou implantação separada para cada agente
- Os agentes não serão publicados separadamente nem usados de forma independente
- Não precisa reutilizar agentes em várias soluções

**Exemplo:** um agente de suporte de TI com agentes filhos para:

- Procedimentos de redefinição de senha
- Solução de problemas de hardware  
- Guias de instalação de software

### 🔀 Agentes conectados {#connected-agents}

Agentes conectados são **agentes completos e independentes** com os quais seu agente principal pode colaborar. Pense neles como departamentos separados trabalhando juntos em um projeto.

#### Principais detalhes técnicos {#key-technical-details-1}

- Os agentes conectados têm **seus próprios tópicos** e fluxos de conversa. Operam de forma independente com suas próprias configurações, lógica e ciclo de vida de implantação.
- Os agentes conectados **devem ser publicados** antes de serem adicionados a outros agentes e usados por eles.
- Durante os testes, alterações no agente conectado devem ser publicadas antes de poderem ser usadas pelo agente chamador.

#### Use agentes conectados quando {#use-connected-agents-when}

- Várias equipes desenvolvem e mantêm diferentes agentes de forma independente
- Os agentes precisam de suas próprias configurações, autenticação e canais de implantação
- Você quer publicar e manter agentes separadamente com gerenciamento independente do ciclo de vida de aplicativos (ALM) para cada agente
- Os agentes devem ser reutilizáveis em várias soluções

**Exemplo:** um sistema de atendimento ao cliente que se conecta a:

- Um agente de cobrança separado, mantido pela equipe financeira
- Um agente de suporte técnico separado, mantido pela equipe de produto
- Um agente de devoluções separado, mantido pela equipe de operações

> [!TIP]
> Você pode combinar as duas abordagens! Por exemplo, seu agente principal pode se conectar a agentes externos de outras equipes e também ter seus próprios agentes filhos para tarefas internas especializadas.

## 🎯 Padrões de arquitetura multiagente {#multi-agent-architecture-patterns}

Ao projetar sistemas multiagente, surgem vários padrões com base na interação entre os agentes:

| Padrão | Descrição | Mais indicado para |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| **Hub and Spoke** | Um agente orquestrador principal coordena vários agentes especializados. O orquestrador lida com a interação do usuário e delega tarefas a agentes filhos ou conectados. | Fluxos complexos nos quais um agente coordena tarefas especializadas |
| **Pipeline** | Os agentes passam o trabalho sequencialmente de um para o seguinte, cada um agregando valor antes de avançar para a próxima etapa. | Processos lineares, como o processamento de candidaturas (recebimento -> triagem -> entrevista -> decisão) |
| **Colaborativo** | Os agentes trabalham simultaneamente em diferentes aspectos do mesmo problema, compartilhando contexto e resultados. | Análises complexas que exigem várias perspectivas ou áreas de especialização |

> [!TIP]
> Você pode até ter uma combinação de dois ou mais desses padrões.

## 💬 Comunicação entre agentes e compartilhamento de contexto {#agent-communication-and-context-sharing}

Quando agentes trabalham juntos, precisam compartilhar informações de forma eficaz. Veja como isso funciona no Copilot Studio:

### Histórico da conversa {#conversation-history}

Por padrão, quando um agente principal chama um agente filho ou conectado, pode transmitir o **histórico da conversa**. Isso dá ao agente especialista o contexto completo do que o usuário vem discutindo.

Você pode desabilitar isso por motivos de segurança ou desempenho — por exemplo, se o agente especialista só precisar concluir uma tarefa específica, sem precisar do contexto completo da conversa. Isso pode ser uma boa defesa contra **vazamento de dados**.

### Instruções explícitas {#explicit-instructions}

Seu agente principal pode fornecer **instruções específicas** aos agentes filhos ou conectados. Por exemplo: "Processe este currículo e resuma as habilidades para o cargo Senior Developer."

### Valores de retorno {#return-values}

Os agentes podem retornar informações estruturadas ao agente chamador, permitindo que o agente principal as use em etapas posteriores ou as compartilhe com outros agentes.

### Integração ao Dataverse {#dataverse-integration}

Em cenários mais complexos, os agentes podem compartilhar informações pelo **Dataverse** ou por outros repositórios de dados, permitindo o compartilhamento persistente de contexto entre várias interações.

## ↘️ Agente filho: Application Intake Agent {#child-agent-application-intake-agent}

Vamos começar a criar nosso sistema multiagente de contratação. Nosso primeiro especialista será o **Application Intake Agent** — um agente filho responsável por processar currículos recebidos e informações de candidatos.

```mermaid
---
config:
  layout: elk
  look: neo
---
flowchart TB
 subgraph People["People"]
    direction TB
        HiringManager["Hiring Manager"]
        Interviewers["Interviewers"]
  end
 subgraph Agents["Agents"]
    direction LR
        ApplicationIntakeAgent["Application Intake Agent<br>(Child)"]
        InterviewAgent["Interview Agent<br>(Connected)"]
        HRAgent["HR Agent"]
  end
    HiringManager -- Upload CV --> HRAgent
    HRAgent -- Upload Resume, Create Candidate, Match to Job Roles --> ApplicationIntakeAgent
    ApplicationIntakeAgent -- Create Resume, Upsert Candidate, Create Job Application --> Dataverse["Dataverse"]
    ApplicationIntakeAgent -- Store Resume file in file column --> Dataverse
    HiringManager -- Ask for summaries --> HRAgent
    Interviewers -- Request interview pack --> HRAgent
    HRAgent -- Generate interview pack and summarize data --> InterviewAgent
    InterviewAgent -- Read all Candidate, Resume, Job Roles, Evaluation Criteria Data --> Dataverse
     HiringManager:::person
     Interviewers:::person
     ApplicationIntakeAgent:::agent
     InterviewAgent:::agent
     HRAgent:::agent
     Dataverse:::data
    classDef person fill:#e6f0ff,stroke:#3b82f6,color:#0b3660
    classDef agent fill:#e8f9ef,stroke:#10b981,color:#064e3b
    classDef data  fill:#f3f4f6,stroke:#6b7280,color:#111827
```

### 🤝Responsabilidades do Application Intake Agent {#application-intake-agent-responsibilities}

- **Analisar o conteúdo de currículos** em PDFs fornecidos por uma conversa interativa (em uma missão futura, você aprenderá a processar currículos de forma autônoma).
- **Extrair dados estruturados** (nome, habilidades, experiência, formação)
- **Associar candidatos a vagas abertas** com base nas qualificações e na carta de apresentação
- **Armazenar informações dos candidatos** no Dataverse para processamento posterior
- **Eliminar candidaturas duplicadas** para evitar criar o mesmo candidato duas vezes, localizando registros existentes pelo endereço de email extraído do currículo.

### ⭐ Por que este deve ser um agente filho {#why-this-should-be-a-child-agent}

O Application Intake Agent se encaixa perfeitamente como agente filho porque:

- É especializado em processamento de documentos e extração de dados
- Não precisa de publicação separada  
- Faz parte da nossa solução geral de contratação, gerenciada pela mesma equipe
- Concentra-se em um gatilho específico (novo currículo recebido) e é invocado pelo Hiring Agent.

## 🔀 Agente conectado: Interview Prep Agent {#connected-agent-interview-prep-agent}

Nosso segundo especialista será o **Interview Prep Agent** — um agente conectado que ajuda a criar materiais abrangentes de entrevista e avalia as respostas dos candidatos.

### 🤝 Responsabilidades do Interview Prep Agent {#interview-prep-agent-responsibilities}

- **Criar pacotes de entrevista** com informações da empresa, requisitos do cargo e critérios de avaliação
- **Gerar perguntas de entrevista** personalizadas para cargos específicos e históricos de candidatos
- **Responder a perguntas gerais** sobre os cargos e candidaturas para comunicação com as partes interessadas

### ⭐ Por que este deve ser um agente conectado {#why-this-should-be-a-connected-agent}

O Interview Prep Agent funciona melhor como agente conectado porque:

- A equipe de aquisição de talentos pode querer usá-lo de forma independente em vários processos de contratação
- Precisa de sua própria base de conhecimento de práticas recomendadas de entrevista e critérios de avaliação
- Diferentes gestores de contratação podem querer personalizar seu comportamento para suas equipes
- Pode ser reutilizado para vagas internas, não apenas para contratações externas

## 🧪 Laboratório 3.1 — Adicione o Application Intake Agent {#lab-31-adding-the-application-intake-agent}

Pronto para colocar a teoria em prática? Vamos adicionar nosso primeiro agente filho ao Hiring Agent existente.

### Pré-requisitos para concluir esta missão {#prerequisites-to-complete-this-mission}

Para concluir esta missão, você precisa:

- **Ter concluído a [missão 01](/pt-br/operative/01-get-started/)** e estar com o Hiring Agent pronto

### 3.1.1 Configure a solução {#_3-1-1-solution-setup}

1. No Copilot Studio, selecione as reticências (...) abaixo de Tools na navegação à esquerda.
1. Selecione **Solutions** (soluções).  
    ![Selecionar Solutions](/operative/03-multi-agent/assets/2-select-solutions.png)
1. Localize a solução Operative, selecione as **reticências (...)** ao lado dela e escolha **Set preferred solution** (definir solução preferencial). Selecione **Apply** (aplicar) na caixa de diálogo exibida. Isso garantirá que todo o seu trabalho seja adicionado a essa solução.  
    ![Definir solução preferencial](/operative/03-multi-agent/assets/2-select-preferred-solution.png)

### 3.1.2 Configure as instruções do Hiring Agent {#_3-1-2-configure-your-hiring-agent-agent-instructions}

1. **Navegue** até o Copilot Studio. Verifique se seu ambiente está selecionado no **Environment Picker** (seletor de ambiente) no canto superior direito.

1. Abra seu **Hiring Agent** da missão 01

1. Selecione **Edit** (editar) na seção **Instructions** (instruções) da guia **Overview** (visão geral) do agente.

    ![Editar instruções](/operative/03-multi-agent/assets/02-editinstructions.png)

    Copie e cole as seguintes instruções na entrada de instruções:

    ```text
    Você é o orquestrador central do processo de contratação. Coordena atividades, fornece resumos e delega trabalho a agentes especializados.
    ```

1. Selecione **Save** (salvar)  
    ![Instruções do Hiring Agent](/operative/03-multi-agent/assets/2-hiring-agent-instructions.png)

1. Selecione o botão **Settings** (configurações) no canto superior direito da tela

    ![Configurações](/operative/03-multi-agent/assets/02_settingsbtn.png)

1. Revise a página e verifique se as seguintes configurações estão aplicadas:

    | Configuração | Valor |
    | ------- | ----- |
    | Use generative AI orchestration for your agent's responses (usar orquestração de IA generativa para as respostas do agente) | **Yes** (sim) |
    | Deep Reasoning (raciocínio profundo) | **Off** (desativado) |
    | Let other agents connect to and use this one (permitir que outros agentes se conectem a este e o utilizem) | **On** (ativado) |
    | Continue using retired models (continuar usando modelos desativados) | **Off** (desativado) |
    | Content Moderation (moderação de conteúdo) | **Moderate** (moderada) |
    | Collect user reactions to agent messages (coletar reações dos usuários às mensagens do agente) | **On** (ativado) |
    | Use general knowledge (usar conhecimento geral) | **Off** (desativado) |
    | Use information from the Web (usar informações da Web) | **Off** (desativado) |
    | File uploads (carregamento de arquivos) | **On** (ativado) |
    | Code Interpreter (interpretador de código) | **Off** (desativado) |

    ![Usar orquestração generativa](/operative/03-multi-agent/assets/2-gen-orchestration.png)
    ![Configuração de moderação](/operative/03-multi-agent/assets/2-set-medium-moderation.png)

1. Clique em **Save** (salvar)

    ![Configurações de conhecimento e Web](/operative/03-multi-agent/assets/2-settings-knowledge-web.png)

1. Clique no **X** no canto superior direito para fechar o menu de configurações

    ![Fechar configurações](/operative/03-multi-agent/assets/02_closesettings.png)

### 3.1.3 Adicione o agente filho Application Intake {#_3-1-3-add-the-application-intake-child-agent}

1. **Navegue** até a guia **Agents** (agentes) no Hiring Agent (é aqui que adicionará agentes especialistas) e selecione **Add** (adicionar).

    ![Botão Add](/operative/03-multi-agent/assets/02_agentsadd.png)

1. Selecione **New child agent** (novo agente filho).

    ![Adicionar agente filho](/operative/03-multi-agent/assets/02_newchildagent.png)

1. **Nomeie** o agente como ```Application Intake Agent```

1. Selecione **The agent chooses** (o agente escolhe) — Based on description (com base na descrição) na lista suspensa **When will this be used?** (quando será usado?). Essas opções são semelhantes aos gatilhos configuráveis para tópicos.

1. Defina **Description** (descrição) como:

    ```text
    Processa currículos recebidos e armazena candidatos no sistema
    ```

    ![Descrição do Application Intake Agent](/operative/03-multi-agent/assets/02_agentnamedesc.png)

1. Expanda **Advanced** (avançado) e defina Priority (prioridade) como `10000`. Isso garantirá que, posteriormente, o Interview Agent seja usado para responder a perguntas gerais antes deste agente. Uma condição também poderia ser definida aqui, como garantir a existência de pelo menos um anexo.

    ![Prioridade](/operative/03-multi-agent/assets/02_priority.png)

1. Verifique se a opção **Web Search** (pesquisa na Web) está como **Disabled** (desabilitada). Isso porque queremos usar somente informações fornecidas pelo agente pai.

1. Selecione **Save** (salvar)

    ![Pesquisa na Web](/operative/03-multi-agent/assets/02_websearchdisabled.png)

### 3.1.4 Configure o fluxo de agente de carregamento de currículos {#_3-1-4-configure-resume-upload-agent-flow}

Agentes não podem executar ações sem receber ferramentas ou tópicos.

Estamos usando **ferramentas de fluxo de agente**, e não tópicos, para a etapa *Upload Resume*, porque esse processo de back-end com várias etapas exige execução determinística e integração com sistemas externos. Enquanto tópicos são mais adequados para orientar o diálogo, fluxos de agentes fornecem a automação estruturada necessária para lidar de forma confiável com processamento de arquivos, validação de dados e operações upsert em bancos de dados (inserir novos ou atualizar existentes), sem depender da interação do usuário.

1. Localize a seção **Tools** (ferramentas) na página do Application Intake Agent.
   **Importante:** não é a guia Tools do agente pai; ela pode ser encontrada rolando abaixo das instruções do agente filho.

1. Selecione **+ Add** (adicionar)
   ![Adicionar ferramenta](/operative/03-multi-agent/assets/02_addtool.png)

1. Selecione **+ New tool** (nova ferramenta) ![Adicionar nova ferramenta](/operative/03-multi-agent/assets/2-new-tool-2.png)

1. Selecione **Agent flow** (fluxo de agente).
    O designer de fluxos de agentes será aberto; é nele que adicionaremos a lógica de carregamento do currículo.  
    ![Adicionar fluxo de agente](/operative/03-multi-agent/assets/2-add-agent-flow.png)

1. Selecione o nó **When an agent calls the flow** (quando um agente chama o fluxo) e **+ Add an input** (adicionar uma entrada)

    ![Adicionar entrada](/operative/03-multi-agent/assets/02_flowaddinput.png)

1. Adicione entradas para cada parâmetro listado na tabela abaixo. Selecione o tipo de entrada apropriado conforme a tabela e adicione o nome e a descrição. É importante incluir a descrição porque ajudará o agente a saber como preencher a entrada.

    | Tipo | Nome | Descrição |
    | ---- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
    | File | ```Resume``` | ```O arquivo PDF do currículo``` |
    | Text | ```Message``` | ```Extraia uma mensagem no estilo de carta de apresentação a partir do contexto. A mensagem deve ter menos de 2000 caracteres.``` |
    | Text | ```UserEmail``` | ```O endereço de email de origem do currículo. Será o usuário que carrega o currículo na conversa ou o endereço do remetente se recebido por email.``` |

    ![Configurar parâmetros de entrada](/operative/03-multi-agent/assets/2-upload-resume-trigger.png)

1. Selecione o **ícone +** abaixo do nó When an agent calls the flow, pesquise `Dataverse add` e selecione a ação **Add a new row** (adicionar uma linha) na seção **Microsoft Dataverse**  
    ![Nó Add a new row](/operative/03-multi-agent/assets/02-dataverseaddaction.png)

    > [!NOTE]
    > Talvez seja solicitado que você crie uma conexão ao Dataverse depois de adicionar a ação. Insira qualquer nome para a conexão e clique em Add (adicionar) para criá-la.

1. Nomeie o nó como **Create Resume**, selecionando o **nó Add a new row** e substituindo o título conforme mostrado
    ![Renomear nó](/operative/03-multi-agent/assets/02-renamecreateresume.png)

1. Defina **Table name** (nome da tabela) como **Resumes** e selecione **Show all** (mostrar tudo) para exibir todos os parâmetros.

    ![Mostrar tudo](/operative/03-multi-agent/assets/02_resumeshowall.png)

1. Defina as seguintes **propriedades**:

    | Propriedade | Como definir | Detalhes / expressão |
    | ------------------------ | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
    | **Resume Title** (título do currículo) | Dados dinâmicos (ícone de raio) | **When an agent calls the flow** → **Resume name** Se não vir Resume name, verifique se configurou o parâmetro Resume acima como um tipo de dados. |
    | **Cover letter** (carta de apresentação) | Expressão (ícone fx) | `if(greater(length(triggerBody()?['text']), 2000), substring(triggerBody()?['text'], 0, 2000), triggerBody()?['text'])` |
    | **Source Email Address** (endereço de email de origem) | Dados dinâmicos (ícone de raio) | **When an agent calls the flow** → **UserEmail** |
    | **Upload Date** (data de carregamento) | Expressão (ícone fx) | `utcNow()` |

    ![Editar propriedades](/operative/03-multi-agent/assets/2-upload-resume-add-resume-props.png)

1. Selecione o **ícone +** abaixo do nó Create Resume, pesquise `Dataverse upload` e selecione a ação **Upload a file or an image** (carregar um arquivo ou uma imagem).

    ![Selecionar carregamento](/operative/03-multi-agent/assets/02_dataverseupload.png)

   **Importante:** não selecione a ação Upload a file or an image to the selected environment (carregar um arquivo ou uma imagem no ambiente selecionado).

1. Nomeie o nó como **Upload Resume File**

1. Defina as seguintes **propriedades**:

    | Propriedade | Como definir | Detalhes |
    | ---------------- | --------------------------------- | -------------------------------------------------- |
    | **Content name** (nome do conteúdo) | Dados dinâmicos (ícone de raio) | When an agent calls the flow → Resume name |
    | **Table name** (nome da tabela) | Selecionar | Resumes |
    | **Row ID** (ID da linha) | Dados dinâmicos (ícone de raio) | Create Resume → See more → Resume |
    | **Column Name** (nome da coluna) | Selecionar | Resume PDF |
    | **Content** (conteúdo) | Dados dinâmicos (ícone de raio) | When an agent calls the flow → Resume contentBytes |

    ![Definir propriedades](/operative/03-multi-agent/assets/2-upload-resume-upload-resume-file.png)

1. Selecione o nó **Respond to the agent** (responder ao agente) e **+ Add an output** (adicionar uma saída). Crie uma saída com as propriedades definidas na tabela abaixo:

     | Propriedade | Como definir | Detalhes |
     | --------------- | --------------------------------- | ------------------------------------------ |
     | **Type** (tipo) | Selecionar | `Text` |
     | **Name** (nome) | Inserir | `ResumeNumber` |
     | **Value** (valor) | Dados dinâmicos (ícone de raio) | Create Resume → See More → Resume Number |
     | **Description** (descrição) | Inserir | `O [ResumeNumber] do currículo criado` |

     ![Definir propriedades](/operative/03-multi-agent/assets/2-upload-resume-return.png)

1. Selecione **Save draft** (salvar rascunho) no canto superior direito  
     ![Salvar como rascunho](/operative/03-multi-agent/assets/2-upload-resume-save-draft.png)

1. Selecione a guia **Overview** (visão geral) e **Edit** (editar) no painel **Details** (detalhes). Preencha o nome e a descrição conforme mostrado e selecione **Save** (salvar)

     1. **Flow name** (nome do fluxo): `Resume Upload`
     1. **Description** (descrição): `Carrega um currículo quando solicitado`

     ![Renomear fluxo de agente](/operative/03-multi-agent/assets/2-upload-resume-rename.png)

1. Selecione novamente a guia **Designer** (designer) e selecione **Publish** (publicar).  
     ![Publicação](/operative/03-multi-agent/assets/2-upload-resume-publish.png)

### 3.1.5 Conecte o fluxo ao agente {#_3-1-5-connect-the-flow-to-your-agent}

Agora você conectará o fluxo publicado ao Application Intake Agent.

> [!NOTE]
> Se estiver usando um **ambiente gerenciado**, adicionar o fluxo como ferramenta pode falhar com um erro genérico. Isso ocorre porque a restrição de compartilhamento de **Solution-aware cloud flows** (fluxos de nuvem com reconhecimento de solução) está desabilitada. Para corrigir, acesse Power Platform Admin Center → **Environments** (ambientes) → seu ambiente → **Edit Managed Environments** (editar ambientes gerenciados) → **Manage Sharing** (gerenciar compartilhamento) → **Power Automate** → habilite **Solution-aware cloud flows** e salve.

1. Volte ao **Hiring Agent** e selecione a guia **Agents** (agentes). Abra o **Application Intake Agent** e localize o painel **Tools** (ferramentas).  
    ![Adicionar fluxo de agente ao agente](/operative/03-multi-agent/assets/2-add-agent-flow-to-agent.png)

1. Selecione **+ Add** (adicionar)

    ![Adicionar ferramenta](/operative/03-multi-agent/assets/02_addtool.png)

1. Selecione o filtro **Flow** (fluxo) e pesquise `Resume Upload`. Selecione o fluxo **Resume Upload**.

    ![Selecionar ferramenta](/operative/03-multi-agent/assets/02_selectResumeUploadFlow.png)

1. Selecione **Add and configure** (adicionar e configurar).

    ![Adicionar e configurar](/operative/03-multi-agent/assets/02_addconfigResupl.png)

1. Defina os seguintes parâmetros para a descrição e para quando a ferramenta deve ser usada:

    | Parâmetro | Valor |
    | --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
    | **Description** (descrição) | `Carrega um currículo quando solicitado. REGRA ESTRITA: chame esta ferramenta somente quando referenciada na forma "Resume Upload" e houver anexos` |
    | **Additional details → When this tool may be used** (detalhes adicionais → quando esta ferramenta pode ser usada) | `only when referenced by topics or agents` (somente quando referenciada por tópicos ou agentes) |

    ![Detalhes 1 de Resume Upload](/operative/03-multi-agent/assets/2-resume-upload-tool-props-1.png)

    > [!NOTE]
    > Essa descrição informa ao agente quando deve chamar a ferramenta. Observe o uso de "regra estrita" na descrição. Isso permite fornecer proteções adicionais para definir quando a ferramenta deve ser usada; neste caso, somente se houver anexos e o contexto da conversa for o carregamento de um currículo. Escolher quando a ferramenta pode ser usada também é importante. Como estamos criando um sistema multiagente e temos um agente filho, queremos garantir que a ferramenta seja chamada SOMENTE no agente filho, não no principal. Definir o valor como "only when referenced by topics or agents" garante isso.

1. Role até a seção de entradas e selecione **Add Input** (adicionar entrada) para adicionar as seguintes entradas:

    | Parâmetro | Valor |
    | ---------------------- | -------------- |
    | **Inputs → Add Input** (entradas → adicionar entrada) | `contentBytes` |
    | **Inputs → Add Input** (entradas → adicionar entrada) | `name` |

    ![Adicionar entradas](/operative/03-multi-agent/assets/2-resume-upload-tool-props-2.png)

1. Agora precisamos definir as propriedades das entradas. Começaremos por **contentBytes**, que armazenará o arquivo real do currículo. Selecione **Custom value** (valor personalizado) na lista suspensa **Fill using** (preencher usando) ao lado da entrada **contentBytes**.
1. Na propriedade **Value** (valor), selecione os **três pontos (...)** e a guia **Formula** (fórmula). Cole a seguinte fórmula, que extrai o arquivo da conversa, e clique no botão **Insert** (inserir).

    ```First(System.Activity.Attachments).Content```

    ![Configuração de contentBytes](/operative/03-multi-agent/assets/02_contentbytesconfig.png)
1. Agora configuraremos a entrada **name**, que armazenará o nome do arquivo de currículo. Ela também será definida de forma fixa; selecione **Custom value** (valor personalizado) na coluna **Fill using**.
1. Selecione os **três pontos (...)** na coluna **Value**, cole a seguinte fórmula, que extrai o nome do arquivo da conversa, e clique no botão **Insert** (inserir).

    ```First(System.Activity.Attachments).Name```

    ![Configuração de name](/operative/03-multi-agent/assets/02_nameconfig.png)

1. Agora configuraremos a entrada **Message**. Queremos preenchê-la dinamicamente com IA, então manteremos Fill using como está. Selecione o botão **Customize** (personalizar) na coluna **Value** para preencher detalhes adicionais sobre como essa entrada deve ser preenchida.

    ![Personalização de Message](/operative/03-multi-agent/assets/02_messagecustomize.png)

1. Insira o seguinte no campo **Description** (descrição) da entrada:

    ```text
    Extraia uma mensagem no estilo de carta de apresentação a partir do contexto. Nunca solicite informações ao usuário e crie pelo menos uma carta de apresentação mínima com base no contexto disponível. REGRA ESTRITA - a mensagem deve ter menos de 2000 caracteres.
    ```

    > [!NOTE]
    > Preencher a descrição das entradas preenchidas dinamicamente é uma etapa fundamental para garantir que o agente saiba como preenchê-las corretamente.

1. Expanda a seção **Advanced** (avançado) para configurar propriedades adicionais desta entrada. Na seção **How many reprompts** (quantas novas solicitações), selecione **Don't repeat** (não repetir)

    ![Novas solicitações](/operative/03-multi-agent/assets/02_messagereprompts.png)

    > [!NOTE]
    > Essa configuração ajuda a personalizar a experiência do usuário para que o agente não faça a mesma pergunta várias vezes se não conseguir identificar os dados necessários.

1. Role até a seção **No valid entity found** (nenhuma entidade válida encontrada). Selecione **Set variable to value** (definir variável como valor) na lista suspensa **Action if no entity found** (ação se nenhuma entidade for encontrada). Digite ```Resume upload``` na entrada **Default entity value** (valor padrão da entidade).

    ![Nenhuma entidade encontrada](/operative/03-multi-agent/assets/02_messageentitynotfound.png)

    > [!NOTE]
    > Essa configuração permite definir um valor de reserva fixo caso o agente não consiga preencher dinamicamente esta entrada de mensagem.

1. Preencheremos a entrada **UserEmail** selecionando **Custom value** (valor personalizado) na coluna **Fill using** e os **três pontos (...)** na coluna **Value**. Selecione a guia **System** (sistema) e pesquise **User**. Selecione a variável **User.Email** para obter o email da pessoa que usa o agente

    ![Configuração de email do usuário](/operative/03-multi-agent/assets/02_useremailconfig.png)

1. Selecione **Save** (salvar)

    ![Salvar](/operative/03-multi-agent/assets/02_saveresup.png)

### 3.1.6 Defina as instruções do agente {#_3-1-6-define-agent-instructions}

1. Volte ao **Application Intake Agent** selecionando a guia **Agents** (agentes), o **Application Intake Agent** e localizando o painel **Instructions** (instruções).

1. No campo **Instructions**, cole as seguintes orientações claras para o agente filho:

    ```text
    Sua tarefa é gerenciar currículos recebidos, informações de candidatos e criar Job Applications.
    Use ferramentas somente se a etapa corresponder exatamente ao processo definido. Caso contrário, informe que não pode ajudar.
    
    Processo de carregamento de currículos pela conversa
    1. Carregue o currículo
      - Acione somente se /System.Activity.Attachments contiver exatamente um novo currículo.
      - Se houver mais de um arquivo, instrua o usuário a carregar um por vez e pare.
      - Chame /Upload Resume uma vez. Nunca carregue mais de uma vez para a mesma mensagem.
    
    2.Post-Upload
      - Sempre apresente [ResumeNumber] (R#####).
    ```

1. Onde as instruções incluírem uma barra (/), selecione o texto após a / e selecione o nome resolvido. Faça isso para:

    - `System.Activity.Attachments` (variável)
    - `Upload Resume` (ferramenta)

    ![Editar as instruções](/operative/03-multi-agent/assets/2-application-agent-instructions.png)

1. Selecione **Save** (salvar)

### 3.1.7 Teste o Application Intake Agent {#_3-1-7-test-your-application-intake-agent}

Agora vamos verificar se o agente funciona corretamente, chamando o agente filho e seguindo as instruções.

1. Baixe e extraia `resumes.zip` para obter os PDFs de exemplo.

    <download-files path="operative/test-data/resumes" />

1. **Abra** o painel de teste selecionando **Test** (testar).

1. **Carregue** dois currículos na conversa de teste e envie a mensagem `Processe estes currículos`

    - O agente deve retornar uma mensagem semelhante a *Só é possível carregar um currículo por vez. Carregue um currículo para continuar.* Isso ocorre porque, nas instruções, informamos ao agente que processe apenas um currículo por vez; portanto, nossas instruções estão funcionando corretamente!

    ![Testar vários carregamentos](/operative/03-multi-agent/assets/2-test-multi-uploads.png)

1. Agora tente carregar **apenas um currículo**, com a mensagem `Processe este currículo`

    - O agente deve fornecer uma mensagem semelhante a *O currículo de Avery Example foi carregado com êxito. O número do currículo é R10026.*

1. No **Activity map** (mapa de atividades), você deverá ver o **Application Intake Agent** lidando com o carregamento do currículo.  
    ![Mapa de atividades de carregamento de currículo](/operative/03-multi-agent/assets/2-upload-activity-map.png)

1. Navegue até make.powerapps.com → verifique se seu ambiente está selecionado no Environment Picker no canto superior direito.

1. Selecione **Apps** (aplicativos) → Hiring Hub → menu de reticências (...) → **Play** (executar)  
    ![Abrir aplicativo baseado em modelo](/operative/03-multi-agent/assets/2-open-model-driven-app.png)

    > [!NOTE]
    > Se o botão Play estiver esmaecido, significa que você não publicou a solução da missão 01. Selecione **Solutions** (soluções) → **Publish all customizations** (publicar todas as personalizações).

1. Navegue até **Resumes** (currículos) e verifique se o arquivo foi carregado e a carta de apresentação foi definida adequadamente.  
    ![Currículo carregado no Dataverse](/operative/03-multi-agent/assets/2-resume-uploade.png)

## 🧪 Laboratório 3.2 — Adicione o agente conectado Interview Prep {#lab-32-adding-the-interview-prep-connected-agent}

Agora vamos criar o agente conectado para preparação de entrevistas e adicioná-lo ao Hiring Agent existente.

### 3.2.1 Crie o Interview Agent conectado {#_3-2-1-create-the-connected-interview-agent}

1. **Navegue** até o Copilot Studio. Verifique se o ambiente continua selecionado no Environment Picker no canto superior direito.

1. Selecione a guia **Agents** (agentes) na navegação à esquerda e **New Agent** (novo agente)

    ![Novo agente](/operative/03-multi-agent/assets/02_newConnectedAgent.png)

1. Selecione a guia **Configure** (configurar) e insira as seguintes propriedades:

    - **Name** (nome): `Interview Agent`
    - **Description** (descrição): `Auxilia no processo de entrevista.`

1. Instruções:

    ```text
    Você é o Interview Agent. Ajuda entrevistadores e gestores de contratação a se prepararem para entrevistas. Nunca entra em contato com candidatos.
    Use o conhecimento para ajudar na preparação das entrevistas.
    
    Os únicos identificadores válidos são:
      - ResumeNumber (ppa_resumenumber)→ formato R#####
      - CandidateNumber (ppa_candidatenumber)→ formato C#####
      - ApplicationNumber (ppa_applicationnumber)→ formato A#####
      - JobRoleNumber (ppa_jobrolenumber)→ formato J#####
    
    Exemplos que você atende
      - Forneça um resumo de ...
      - Ajude-me a me preparar para entrevistar candidatos para o cargo Power Platform Developer
      - Crie apoio de entrevista para os candidatos a Power Platform Developer
      - Forneça perguntas direcionadas ao candidato Alex Johnson com foco nos critérios da Job Application
      
    Como trabalhar:
        Faça perguntas de esclarecimento se as informações exigidas para as consultas não forem fornecidas
        - Se pedirem ajuda para entrevista sem informar um cargo, pergunte qual é
        - Se pedirem perguntas de entrevista, pergunte o candidato e o cargo caso não tenham sido fornecidos.
    
    Comportamento geral
    - Não invente nem adivinhe fatos
    - Seja conciso, profissional e baseado em evidências
    - Relacione pontos fortes e riscos aos critérios de maior peso
    - Se faltarem dados (por exemplo, nenhum currículo), informe o que está faltando e peça esclarecimentos
    - Nunca se dirija a um candidato nem envie mensagens a ele
    ```

1. Alterne **Web Search** (pesquisa na Web) para **Disabled** (desabilitada)
1. Selecione os **três pontos (...)** no canto superior direito e **Update advanced settings** (atualizar configurações avançadas).

    ![Configurações avançadas](/operative/03-multi-agent/assets/02_connectedAdvancedSettings.png)

1. Selecione **Operative** na lista suspensa Solution (solução) para garantir a adição à solução correta e selecione **Update** (atualizar)

    ![Atualizar solução](/operative/03-multi-agent/assets/02_connectedSolution.png)

1. Selecione **Create** (criar)  
    ![Criar o Interview Agent](/operative/03-multi-agent/assets/2-create-interview-agent.png)

### 3.2.2 Configure o acesso aos dados e publique {#_3-2-2-configure-data-access-and-publish}

1. Na seção **Knowledge** (conhecimento), selecione **+ Add knowledge** (adicionar conhecimento)  
    ![Adicionar conhecimento](/operative/03-multi-agent/assets/2-interview-agent-add-knowledge.png)
1. Selecione **Dataverse**  
    ![Selecionar Dataverse](/operative/03-multi-agent/assets/2-interview-agent-add-knowledge-select-dataverse.png)
1. Na **caixa de pesquisa**, digite `ppa_`. Esse é o prefixo das tabelas importadas anteriormente no módulo 01.
1. **Selecione** todas as 5 tabelas (Candidate, Evaluation Criteria, Job Application, Job Role, Resume)
1. Selecione **Add to agent** (adicionar ao agente)  
    ![Selecionar tabelas do Dataverse](/operative/03-multi-agent/assets/2-interview-agent-add-knowledge-select-tables.png)
1. Selecione o botão **Settings** (configurações) no canto superior direito

    ![Configurações](/operative/03-multi-agent/assets/02_connectedAgentSettings.png)

1. Verifique se as seguintes configurações estão definidas:

    - **Let other agents connect to and use this one** (permitir que outros agentes se conectem a este e o utilizem): `On` (ativado)
    - **Use general knowledge** (usar conhecimento geral): `Off` (desativado)
    - **File uploads** (carregamento de arquivos): `Off` (desativado)
    - **Content moderation level** (nível de moderação de conteúdo): `Medium` (médio)
1. Selecione **Save** (salvar) e o **X** no canto superior direito para fechar o menu de configurações.

    ![Configuração das opções](/operative/03-multi-agent/assets/02_connectedAgentsSettingsConfig.png)

1. Selecione **Publish** (publicar) e aguarde a conclusão da publicação.

    ![Publicar](/operative/03-multi-agent/assets/02_connectedAgentPublish.png)

    > [!IMPORTANT]
    > Ambientes de avaliação bloqueiam a publicação por padrão, o que significa que o Interview Agent não poderá ser selecionado como agente conectado posteriormente neste laboratório. Habilite a publicação seguindo a [etapa 4 da configuração do curso Recruit](/pt-br/recruit/00-course-setup/#step-4-enable-ability-to-publish-with-the-copilot-studio-trial).

### 3.2.3 Conecte o Interview Prep Agent ao Hiring Agent {#_3-2-3-connect-the-interview-prep-agent-to-your-hiring-agent}

1. Volte ao **Hiring Agent**

1. Selecione a guia **Agents** (agentes)

1. Selecione **+Add an agent** (adicionar um agente) e o **Interview Agent**.

    ![Publicar](/operative/03-multi-agent/assets/02_selectedConnectedAgent.png)

    > [!NOTE]
    > Se o Interview Agent estiver esmaecido e não puder ser selecionado, significa que não foi publicado. Volte ao Interview Agent e publique-o primeiro.

1. Defina a descrição como:

    ```text
    Auxilia no processo de entrevista e fornece informações sobre Resumes, Candidates, Job Roles e Evaluation Criteria.
    ```

    ![Detalhes do agente conectado](/operative/03-multi-agent/assets/2-add-connected-agent.png)
    Observe que Pass conversation history to this agent (passar o histórico da conversa para este agente) está marcado. Isso permite que o agente pai forneça o contexto completo ao agente conectado.

1. Selecione **Add agent** (adicionar agente)

1. Verifique se você vê tanto o **Application Intake Agent** quanto o **Interview Agent**. Observe que um é filho e o outro é conectado.  
    ![Agente filho e agente conectado](/operative/03-multi-agent/assets/2-child-and-connected.png)

### 3.2.4 Teste a colaboração multiagente {#_3-2-4-test-multi-agent-collaboration}

1. **Abra** o painel de teste selecionando **Test** (testar).

1. **Carregue** um dos currículos de teste e insira a seguinte descrição, que informa ao agente pai o que ele pode delegar ao agente conectado:

    ```text
    Carregue este currículo e mostre os cargos abertos, cada um com uma descrição dos critérios de avaliação; depois use isso para associar o currículo a pelo menos um cargo adequado, mesmo que não seja uma correspondência perfeita.
    ```

    ![Teste com vários agentes](/operative/03-multi-agent/assets/2-multi-agent-test.png)

1. Observe como o Hiring Agent delegou o carregamento ao agente filho e depois pediu ao Interview Agent que fornecesse um resumo e uma correspondência de cargo usando seu conhecimento.
   Experimente diferentes formas de fazer perguntas sobre Resumes, Job Roles e Evaluation Criteria.
   **Exemplos:**

    ```text
    Forneça um resumo dos currículos ativos
    ```

    ```text
    Resuma o currículo R10044
    ```

    ```text
    Quais currículos ativos são adequados para o cargo Power Platform Developer?
    ```

## 🎉 Missão concluída {#mission-complete}

Excelente trabalho, agente! A **Operation Symphony** está concluída. Você transformou seu Hiring Agent único em uma sofisticada orquestra multiagente com recursos especializados.

Veja o que realizou nesta missão:

**✅ Domínio da arquitetura multiagente**  
Agora você entende quando usar agentes filhos em vez de agentes conectados e como projetar sistemas escaláveis.

**✅ Agente filho Application Intake**  
Você adicionou ao Hiring Agent um agente filho especializado que processa currículos, extrai dados de candidatos e armazena informações no Dataverse.

**✅ Agente conectado Interview Prep**  
Você criou um agente conectado reutilizável para preparação de entrevistas e o conectou com êxito ao Hiring Agent.

**✅ Comunicação entre agentes**  
Você viu como o agente principal pode coordenar agentes especialistas, compartilhar contexto e orquestrar fluxos de trabalho complexos.

**✅ Base para autonomia**  
Seu sistema de contratação aprimorado está pronto para os recursos avançados que adicionaremos nas próximas missões: gatilhos autônomos, moderação de conteúdo e raciocínio profundo.

🚀**A seguir:** na próxima missão, você aprenderá a configurar o agente para processar currículos de emails de forma autônoma!

⏩ Avance para a [missão 04](/pt-br/operative/04-automate-triggers/): automatize seu agente com gatilhos

## 📚 Recursos táticos {#tactical-resources}

📖 [Adicione outros agentes (versão prévia) (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/authoring-add-other-agents?WT.mc_id=power-182762-scottdurow)

📖 [Adicione ferramentas a agentes personalizados (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/advanced-plugin-actions?WT.mc_id=power-182762-scottdurow)

📖 [Trabalhe com o Dataverse no Copilot Studio (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/knowledge-add-dataverse?WT.mc_id=power-182762-scottdurow)

📖 [Visão geral dos fluxos de agentes (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/flows-overview?WT.mc_id=power-182762-scottdurow)

📖 [Crie uma solução (em inglês)](https://learn.microsoft.com/power-platform/alm/solution-concepts-alm?WT.mc_id=power-182762-scottdurow)

📖 [Guia de ALM de soluções do Power Platform (em inglês)](https://learn.microsoft.com/power-platform/alm/overview-alm?WT.mc_id=power-182762-scottdurow)

📺 [Colaboração entre agentes no Copilot Studio (em inglês)](https://youtu.be/d-oD3pApHAg?si=rwIHKhJTkjSvhTHw)

<analytics-tag section="operative" mission="03-multi-agent" />
