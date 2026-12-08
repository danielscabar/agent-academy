---
prev:
  text: Visão geral de Operative
  link: /pt-br/operative
next:
  text: Criação de instruções de agentes
  link: /pt-br/operative/02-agent-instructions
short-description: Implante a infraestrutura fundamental e crie seu agente orquestrador central
difficulty: 2
codename: OPERATION TALENT SCOUT
time: 45
tags:
  - fundamentals
products: [copilot-studio, dataverse]
industries:
  - hr
created-date: 2026-01-14
last-edited-date: 2026-03-16
---
# 🚨 Missão 01: comece com o Hiring Agent {#mission-01-get-started-with-the-hiring-agent}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos da interface permanecem em inglês e são explicados em português.

<mission-meta />

🎥 **Assista ao passo a passo**

[![Comece com o Hiring Agent](/operative/01-get-started/assets/01-get-started-thumbnail_PlayButton.png)](https://www.youtube.com/watch?v=VaEy6ux2sQs "Assista ao passo a passo no YouTube (em inglês)")

## 🎯 Resumo da missão {#mission-brief}

Boas-vindas, agente. Sua primeira tarefa é a **Operation Talent Scout** — estabelecer a infraestrutura fundamental de um sistema de recrutamento com IA que transformará a forma como as organizações identificam e contratam os melhores talentos.

Sua missão, se você decidir aceitá-la, é implantar e configurar um sistema completo de gestão de contratações usando o Microsoft Copilot Studio. Você importará uma solução pronta contendo todas as estruturas de dados necessárias e criará seu primeiro agente de IA — o **Hiring Agent** — que atuará como orquestrador central de todas as futuras operações de recrutamento.

Esta implantação inicial estabelece a solução que você aprimorará ao longo do curso Agent Academy Operative. Considere-a sua base de operações — a fundação sobre a qual você criará uma rede inteira de agentes especializados nas missões seguintes.

> [!IMPORTANT] Esta lição usa a experiência clássica do Copilot Studio
> O Microsoft Copilot Studio está disponibilizando uma nova experiência de criação. As capturas de tela e etapas desta lição usam a **experiência clássica**. Se sua tela estiver diferente, desative **New Experience** (nova experiência) no canto superior direito antes de continuar. Instruções atualizadas para a nova experiência estão planejadas, mas esta lição continua válida na experiência clássica.

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. Sobre o cenário, adquirindo conhecimento abrangente dos desafios e das soluções de automação de contratações
1. Como importar e configurar com êxito os fundamentos de um sistema de gestão de contratações
1. Como criar um agente de contratação que será o início do cenário que você desenvolverá como participante de Agent Academy Operative

## 🔍 Pré-requisitos {#prerequisites}

Antes de embarcar nesta missão, certifique-se de ter:

- Licença do Copilot Studio
- Acesso a um ambiente Microsoft Power Platform que **não** seja um ambiente gerenciado
- Permissões administrativas para criar soluções e agentes

> [!TIP] Ajuda com os pré-requisitos:
> Se precisar de ajuda para obter uma licença do Copilot Studio, consulte o [laboratório de configuração do curso Recruit (em inglês)](/recruit/00-course-setup/), que orienta você na configuração de um ambiente Power Platform com uma avaliação do Copilot Studio.

## 🏢 Entenda o cenário de automação de contratações {#understanding-the-hiring-automation-scenario}

Este cenário demonstra como uma empresa pode aproveitar plenamente o Microsoft Copilot Studio para melhorar e automatizar seu processo de contratação. Ele apresenta um sistema de agentes que trabalham juntos para executar tarefas como analisar currículos, recomendar cargos, preparar materiais para entrevistas e avaliar candidatos.

### Valor para o negócio {#business-value}

A solução ajuda as equipes de RH a economizar tempo e tomar decisões melhores ao:

- Processar automaticamente currículos recebidos por email.
- Sugerir cargos adequados com base nos perfis dos candidatos.
- Criar candidaturas e guias de entrevista personalizados para cada candidato.
- Garantir práticas de contratação justas e em conformidade por meio de recursos integrados de segurança e moderação.
- Coletar feedback para melhorar a solução.

### Como funciona {#how-it-works}

- Um **Hiring Agent** central coordena o processo e armazena os dados no Microsoft Dataverse.
- Um **Application Intake Agent** lê currículos e cria candidaturas.
- Um **Interview Prep Agent** gera perguntas e documentos de entrevista com base no histórico do candidato.
- O sistema pode ser publicado em um site de demonstração, permitindo que as partes interessadas interajam com ele.

Este cenário é ideal para organizações que desejam modernizar seus fluxos de recrutamento usando automação com IA, mantendo transparência, equidade e eficiência.

## 🧪 Laboratório 1 — Configure o Hiring Agent {#lab-1-setup-the-hiring-agent}

Neste laboratório prático, você estabelecerá a base do seu sistema de automação de contratações. Começará importando uma solução pré-configurada que contém todas as tabelas do Dataverse e a estrutura de dados necessárias para gerenciar candidatos, vagas e fluxos de contratação. Em seguida, preencherá essas tabelas com dados de exemplo que apoiarão seu aprendizado ao longo deste módulo e fornecerão cenários realistas de teste. Por fim, criará o Hiring Agent no Copilot Studio, configurando a interface de conversa básica que servirá de alicerce para todos os outros recursos que você adicionará nas próximas missões.

### 🧪 Laboratório 1.1 — Importe a solução {#lab-11-import-solution}

1. Acesse o **[Copilot Studio](https://copilotstudio.microsoft.com)**
1. Selecione **...** na navegação à esquerda e selecione **Solutions** (soluções)

    ![Guia Solutions](/operative/01-get-started/assets/01-solutionstab.png)

1. Selecione o botão **Import Solution** (importar solução) na parte superior

    ![Importar solução](/operative/01-get-started/assets/01-importsolution.png)

1. Baixe a solução preparada. Mantenha-a como ZIP; não a extraia.

    <download-files path="operative/01-get-started/assets/Operative_1_0_0_0.zip" label="Baixar a solução Operative" />
1. Selecione **Browse** (procurar) e selecione a solução baixada na etapa anterior
1. Selecione **Next** (avançar)

    ![Procurar solução](/operative/01-get-started/assets/01-nextsolution.png)

1. Selecione **Import** (importar)

    ![Importar solução](/operative/01-get-started/assets/01-import.png)

    > [!NOTE]
    > Quando a operação terminar com êxito, você verá uma barra verde de notificação com a mensagem: "Solution "Operative" imported successfully." (a solução "Operative" foi importada com êxito).

1. Quando vir a mensagem "imported successfully", examine o que foi importado selecionando o nome de exibição da solução (`Operative`) na lista de soluções.

![Abrir solução](/operative/01-get-started/assets/01-selectsolution.png)

Revise a solução e confirme que os seguintes componentes foram importados:

![Tabelas importadas](/operative/01-get-started/assets/components.png)

| Nome de exibição | Tipo | Descrição |
| ----------- | ---- | ----------- |
| Candidate | Tabela | Informações do candidato |
| Evaluation Criteria | Tabela | Critérios de avaliação para o cargo |
| Hiring Hub | Aplicativo baseado em modelo | Aplicativo para gerenciar o processo de contratação |
| Hiring Hub | Mapa do site | Estrutura de navegação do aplicativo Hiring Hub |
| Job Application | Tabela | Candidaturas |
| Job Role | Tabela | Cargos |
| Resume | Tabela | Currículos dos candidatos |

Como última tarefa deste laboratório, selecione o botão **Publish all customizations** (publicar todas as personalizações) na parte superior da página.

![Publicar personalizações](/operative/01-get-started/assets/01-pubcustomizations.png)

### 🧪 Laboratório 1.2 — Importe os dados de exemplo {#lab-12-import-sample-data}

Neste laboratório, você adicionará dados de exemplo a algumas das tabelas importadas no laboratório 1.1.

#### Baixe os arquivos para importar {#download-the-files-to-import}

<download-files path="operative/01-get-started/assets/sample-data" />

#### Importe os dados de exemplo de Job Role {#import-the-job-role-sample-data}

1. Volte à solução que acabou de importar no último laboratório
1. Selecione o aplicativo baseado em modelo **Hiring Hub** marcando a caixa de seleção no início da linha
1. Selecione o botão **Play** (executar) na parte superior

    ![Executar aplicativo](/operative/01-get-started/assets/01-playhiringhubapp.png)

    > [!WARNING]
    > Talvez seja solicitado que você entre novamente. Faça isso. Depois, você deverá ver o aplicativo Hiring Hub.

1. Selecione **Job Roles** (cargos) na navegação à esquerda
1. Selecione o ícone **More** (mais; três pontos na vertical) na barra de comandos
1. Selecione a **seta para a direita** ao lado de *Import from Excel* (importar do Excel)

    ![Importar do Excel](/operative/01-get-started/assets/import-from-excel.png)

1. Selecione **Import from CSV** (importar de CSV)

    ![Importar de CSV](/operative/01-get-started/assets/import-from-csv.png)

1. Selecione o botão **Choose File** (escolher arquivo), selecione o arquivo **job-roles.csv** que acabou de baixar e selecione **Open** (abrir)
1. Selecione **Next** (avançar)
1. Mantenha a próxima etapa como está e selecione **Review Mapping** (revisar mapeamento)

    ![Revisar mapeamento](/operative/01-get-started/assets/import-from-csv-job-roles.png)

1. Verifique se o mapeamento está correto e selecione **Finish Import** (concluir importação)

    > [!NOTE]
    > Isso iniciará uma importação e você poderá acompanhar o progresso ou encerrar o processo imediatamente selecionando **Done** (concluído)

1. Selecione **Done** (concluído)

Isso pode demorar um pouco, mas você pode pressionar o botão **Refresh** (atualizar) para verificar se a importação foi concluída com êxito.

![Importação de Job Roles concluída com êxito](/operative/01-get-started/assets/job-roles-import-successful.png)

#### Importe os dados de exemplo de Evaluation Criteria {#import-the-evaluation-criteria-sample-data}

1. Selecione **Evaluation Criteria** (critérios de avaliação) na navegação à esquerda
1. Selecione o ícone **More** (mais; três pontos na vertical) na barra de comandos
1. Selecione a **seta para a direita** ao lado de *Import from Excel* (importar do Excel)

    ![Importar do Excel](/operative/01-get-started/assets/import-from-excel.png)

1. Selecione **Import from CSV** (importar de CSV)

    ![Importar de CSV](/operative/01-get-started/assets/import-from-csv.png)

1. Selecione o botão **Choose File** (escolher arquivo), selecione o arquivo **evaluation-criteria.csv** que acabou de baixar e selecione **Open** (abrir)
1. Selecione **Next** (avançar)
1. Mantenha a próxima etapa como está e selecione **Review Mapping** (revisar mapeamento)

    ![Revisar mapeamento](/operative/01-get-started/assets/import-from-csv-evaluation-criteria.png)

1. Agora precisamos trabalhar um pouco mais no mapeamento. Selecione a lupa (ícone 🔎) ao lado do campo Job Role

    ![Campo Job Role](/operative/01-get-started/assets/01-jobrolemag.png)

1. Verifique se **Job Title** (título do cargo) está selecionado aqui; se não estiver, adicione-o
1. Selecione **OK**

    ![Campo Job Title](/operative/01-get-started/assets/01-jobtitle.png)

1. Verifique se o restante do mapeamento também está correto e selecione **Finish Import** (concluir importação)

    > [!NOTE]
    > Isso iniciará outra importação e você poderá acompanhar o progresso ou encerrar o processo imediatamente selecionando **Done** (concluído)

1. Selecione **Done** (concluído)

Isso pode demorar um pouco, mas você pode pressionar o botão **Refresh** (atualizar) para verificar se a importação foi concluída com êxito.

![Importação de Evaluation Criteria concluída com êxito](/operative/01-get-started/assets/evaluation-criteria-import-successful.png)

### 🧪 Laboratório 1.3 — Crie o agente de contratação {#lab-13-create-the-hiring-agent}

Agora que terminou a configuração dos pré-requisitos, é hora do trabalho de verdade! Vamos adicionar primeiro nosso Hiring Agent!

1. Acesse o **[Copilot Studio](https://copilotstudio.microsoft.com)** e confirme que está no mesmo ambiente em que importou a solução e os dados
1. Selecione **Agents** (agentes) na navegação à esquerda

    ![Guia Agents](/operative/01-get-started/assets/01-agenttab.png)

1. Selecione o ícone de divisa para baixo (seta para baixo) ao lado de *Create blank agent* (criar agente em branco) e selecione **Advanced create** (criação avançada)

    ![Novo agente](/operative/01-get-started/assets/01-newagent.png)

1. Em *solution* (solução), selecione **Operative** (a solução que acabou de importar)
1. Em *schema name* (nome do esquema), insira **hiringagent** após o prefixo *ppa_*

    ![Configurações do agente](/operative/01-get-started/assets/01-agentsettings.png)

1. Selecione **Confirm and create** (confirmar e criar)

    Isso deve criar seu agente na solução *Operative*. Será criado um agente chamado *Agent 1*. Esse nome não é muito útil, então vamos alterá-lo!

1. No cartão *Details* (detalhes) na parte superior, selecione **Edit** (editar)
1. Em **Name** (nome), insira:

    ```text
    Hiring Agent
    ```

1. Em **Description** (descrição), insira:

    ```text
    Central orchestrator for all hiring activities
    ```

    ![Configuração](/operative/01-get-started/assets/01-editdetails.png)

1. Selecione **Save** (salvar) para salvar o agente (pode demorar um pouco até que as alterações fiquem visíveis)

Você usará este agente em outras missões do curso Operative!

## 🎉 Missão concluída {#mission-complete}

A missão 01 foi concluída! Agora você domina as seguintes habilidades:

✅ **Compreensão do cenário**: conhecimento abrangente dos desafios de automação de contratações e da solução que você criará  
✅ **Implantação da solução**: importação e configuração bem-sucedidas dos componentes fundamentais do sistema de gestão de contratações  
✅ **Criação de agentes**: criação de um agente de contratação que será o início do cenário que você desenvolverá como participante de Agent Academy Operative  

A seguir, a [missão 02](/pt-br/operative/02-agent-instructions/): instruções de agentes

## 📚 Recursos táticos {#tactical-resources}

📖 [Microsoft Copilot Studio — Criar um agente (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/authoring-first-bot)  
  
📖 [Documentação do Microsoft Dataverse (em inglês)](https://learn.microsoft.com/power-apps/maker/data-platform)

<analytics-tag section="operative" mission="01-get-started" />
