---
hide: false
preview: false
prev:
   text: Adicione habilidades
   link: /pt-br/recruit-nextgen/06-add-skills
next:
  text: Publique seu agente
  link: /pt-br/recruit-nextgen/08-publish-your-agent
short-description: Automatize uma solicitação de dispositivo com um fluxo de trabalho e chame-o pelo agente do Microsoft Copilot harness
difficulty: 1
codename: OPERAÇÃO POTÊNCIA DE AUTOMAÇÃO
time: 60
harness: microsoft-copilot
credits: [700, 1300]
tags:
  - automation
  - triggers
products: [copilot-studio, power-automate, outlook, sharepoint]
industries:
  - it
created-date: 2026-08-05
last-edited-date: 2026-10-29

---

# 🚨 Missão 07: automatize com fluxos de trabalho {#mission-07-automate-with-workflows}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos da interface (UI) permanecem em inglês e são explicados em português.

<mission-meta />

<mission-credits />

> [!NOTE]
> Este laboratório usa um agente e fluxos de trabalho com o **Microsoft Copilot harness**.
> Nesse harness, fluxos de trabalho são automações independentes e reutilizáveis que um agente pode chamar como ferramenta.

## 🎯 Resumo da missão {#mission-brief}

Seu agente pode conversar com usuários e fornecer informações, mas precisa de um fluxo de trabalho para agir. Nesta missão, você criará um fluxo de solicitação de dispositivo que seu agente pode chamar como ferramenta.

Você configurará entradas do gatilho, recuperará detalhes de dispositivos do SharePoint, enviará um e-mail a um gerente e retornará o modelo do dispositivo selecionado ao agente. Depois, conectará o fluxo ao agente **Contoso IT Concierge**, atualizará sua habilidade de procedimento de solicitação de dispositivo e testará a experiência de ponta a ponta.

Esta missão separa julgamento de execução. O agente e sua habilidade podem interpretar a solicitação de um funcionário, coletar informações ausentes e decidir quando o processo está pronto. O fluxo então executa as etapas repetíveis em uma ordem definida. Essa divisão mantém o raciocínio conversacional flexível, ao mesmo tempo que torna a transação de negócios previsível e mais fácil de testar.

Você também definirá o contrato entre o agente e o fluxo. Entradas do gatilho levam a solicitação à automação, conteúdo dinâmico passa valores entre ações e saídas de resposta retornam resultados úteis à conversa. Nomes e tipos de dados claros ajudam o harness a chamar o fluxo corretamente.

Ao final, o cenário de solicitação de dispositivo conectará raciocínio, dados do SharePoint, orientações procedimentais e automação determinística em uma só experiência. Você validará solicitações bem-sucedidas, solicitações com requisitos adicionais e cancelamento para que o agente lide com mais do que apenas o caminho ideal.

> [!INFO] A arquitetura se integrando
> É aqui que o motivo de usar o Microsoft Copilot harness fica mais evidente. O agente usa raciocínio flexível para interpretar a solicitação, uma habilidade para orientar seu comportamento, uma ferramenta para recuperar informações atuais e um fluxo de trabalho para executar a transação de modo previsível. O agente decide **o que** precisa acontecer; o fluxo controla **como** a ação de negócios é concluída.

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. O que são **Workflows** no Microsoft Copilot harness e como diferem dos fluxos de agente no harness standard
1. Como configurar entradas de gatilho e saídas de resposta de fluxos de trabalho
1. Como adicionar e configurar ações dos conectores do SharePoint e do Outlook
1. Como passar valores entre nós do fluxo usando conteúdo dinâmico
1. Como publicar um fluxo, adicioná-lo a um agente como ferramenta e testá-lo de ponta a ponta



## 🤔 O que são fluxos de trabalho? {#what-are-workflows}

No harness standard, **fluxos de agente** podem dar suporte ao comportamento estruturado e baseado em tópicos. O Microsoft Copilot harness usa **fluxos de trabalho** independentes para automação determinística.

Nele, automações são objetos de primeira classe chamados **workflows**. Um fluxo de trabalho é uma automação independente, reutilizável e sequencial, que fica em seu próprio hub **Workflows** (fluxos de trabalho). Você o cria uma vez em uma tela visual, publica-o e qualquer agente no ambiente pode chamá-lo como **ferramenta**.

Pense assim:

- **Agentes** são os tomadores de decisão inteligentes - entendem o usuário e decidem _o que_ fazer.
- **Fluxos de trabalho** são os executores confiáveis - executam as mesmas etapas determinísticas _todas_ as vezes.

Ao contrário do agente orientado por IA, um fluxo segue o **mesmo caminho todas as vezes** para a mesma entrada, o que o torna **confiável**, **previsível** e **baseado em regras** - exatamente o que você quer para ações como "consultar um dispositivo e enviar um e-mail a um gerente".

### Por que criar automações como fluxos de trabalho? {#why-build-automations-as-workflows}

- **Reutilizáveis** - crie uma vez, conecte a muitos agentes. Chega de copiar e colar fluxos entre tópicos.
- **Conectados** - acesse mais de 1.400 conectores (SharePoint, Outlook, ServiceNow, Salesforce…) ou seu próprio conector personalizado.
- **Integrados de perto** - um agente aciona o fluxo como ferramenta durante uma conversa e lê suas saídas.
- **Tudo em um** - projete, teste, publique e monitore fluxos em um só lugar dentro do Copilot Studio. Não é necessária uma licença separada do Power Automate, pois a cobrança é baseada no uso dentro do Copilot Studio.

### 🙋🏽 Qual é a diferença em relação aos fluxos da nuvem do Power Automate? {#how-is-this-different-to-power-automate-cloud-flows}

| Use isto                       | Quando quiser                                             |
| :----------------------------- | :----------------------------------------------------------- |
| **Workflows** (Copilot Studio) | Automatizar tarefas que um agente invoca durante uma conversa, usar ações de IA e manter tudo no Copilot Studio |
| **Fluxos da nuvem do Power Automate** | Automatizar entre aplicativos e serviços independentemente de um agente e compartilhar/corresponsabilizar equipes (exige licença do Power Automate) |

## ⚙️ Como os fluxos de trabalho funcionam {#how-workflows-work}

Todo fluxo tem dois ingredientes:

1. **Um gatilho** - o evento que inicia o fluxo. O novo designer oferece vários tipos de gatilho:

   | Tipo de gatilho                         | Inicia o fluxo quando…                                    |
   | :----------------------------------- | :----------------------------------------------------------- |
   | **Manual**                           | Você o executa sob demanda com um clique de botão                     |
   | **Recurrence** (recorrência)          | Um agendamento é acionado                                             |
   | **Connector** (conector)             | Um serviço externo gera um evento                          |
   | **When a HTTP request is received** (quando uma solicitação HTTP é recebida) | Uma solicitação HTTP chega                                      |
   | **When an agent calls the workflow** (quando um agente chama o fluxo) | Um agente o invoca como ferramenta - **este é o que usaremos** |

1. **Ações (nós)** - as etapas executadas pelo fluxo após o gatilho. Você as adiciona pela **paleta de nós** à esquerda da tela:

   | Nó             | O que faz                                                 |
   | :--------------- | :----------------------------------------------------------- |
   | **Agent** (agente)        | Entrega trabalho a um agente                                        |
   | **Classify** (classificar) | Categoriza a entrada com IA                                     |
   | **M365 Copilot** | Chama o Microsoft 365 Copilot                                   |
   | **Human review** (revisão humana) | Adiciona uma etapa de aprovação/revisão                                |
   | **Connector** (conector)    | Executa uma ação de qualquer um dos mais de 1.400 conectores (por exemplo, SharePoint, Outlook) |
   | **Function** (função)     | Transforma dados com uma expressão                            |
   | **Variable** (variável)   | Armazena e reutiliza valores                                       |
   | **If/Else** (se/senão)    | Ramifica com base em uma condição                                        |
   | **Loop** (repetição)      | Repete sobre uma coleção                                     |
   | **Note** (observação)     | Documenta seu fluxo                                       |

### 🎨 O designer de fluxos de trabalho {#🎨-the-workflow-designer}

O designer é uma **tela visual**. Você pode ampliar, ajustar à exibição, alternar entre layout horizontal/vertical e organizar nós. Um **Health Center** (central de integridade) verifica continuamente erros - você precisa resolvê-los antes de publicar ou testar. Cada salvamento cria uma **versão** que você pode restaurar em **Version history** (histórico de versões).

## 🔤 Expressões e funções {#expressions-and-functions}

Muitos parâmetros podem ser definidos como um valor estático, **conteúdo dinâmico** (uma saída do gatilho ou de uma ação anterior, inserida com o ícone de **raio ⚡**) ou uma **expressão/função** (inserida com o ícone **fx**).

Expressões são pequenas fórmulas que trabalham com seus dados - como funções do Excel, mas referenciando dados do fluxo em vez de células. Algumas comuns:

- `concat()` - une texto, por exemplo, `concat('Hello ', firstName)`
- `if()` - `if(condition, valueIfTrue, valueIfFalse)`
- `empty()` - verifica se um valor está vazio
- `coalesce()` - retorna o primeiro valor não vazio
- `length()` - conta caracteres ou itens

Para a lista completa, consulte o [guia de referência de funções](https://learn.microsoft.com/en-us/azure/logic-apps/expression-functions-reference).

## ⭐ Boas práticas {#best-practices}

1. **Comece simples e avance gradualmente** - faça uma ação básica funcionar e depois adicione etapas.
1. **Renomeie seus nós** - por exemplo, renomeie a ação _Get item_ do SharePoint para _Get Device_ para que a tela seja autodocumentada.
1. **Corrija erros antes de publicar** - use o **Health Center**; não é possível publicar com erros não resolvidos.
1. **Teste minuciosamente** - salvar e publicar não garante comportamento correto.
1. **Use o histórico de versões** - salve com frequência para poder reverter.
1. **Use conteúdo dinâmico e expressões** - torne parâmetros dinâmicos em vez de fixar valores no código.

## 🧪 Laboratório 07 - Crie um fluxo de solicitação de dispositivo e chame-o pelo agente {#lab-07-build-a-device-request-workflow-and-call-it-from-your-agent}

### ✨ Caso de uso {#use-case}

**Como** gerente de um funcionário

**Quero** receber solicitações de dispositivos por e-mail

**Para que eu** possa revisar o dispositivo solicitado pelo funcionário.

### Pré-requisitos {#prerequisites}

1. **Lista do SharePoint** - a lista **EmployeeAssets** da [Missão 00 - Configuração do curso](/pt-br/recruit-nextgen/00-course-setup/#step-5-create-new-sharepoint-site). Se ainda não a configurou, volte e crie-a.

1. **Agente Contoso IT Concierge** - o agente criado na [Missão 04 - Crie um agente com o Microsoft Copilot harness](/pt-br/recruit-nextgen/04-build-a-custom-agent/#lab-04-create-an-agent-with-the-github-copilot-harness).

### 7.1 Crie um fluxo de trabalho {#_7-1-create-a-new-workflow}

No Microsoft Copilot harness, fluxos de trabalho são adicionados ao agente como **ferramenta**.

1. Na navegação esquerda, selecione **Workflows** e **Create your first workflow** (criar seu primeiro fluxo) ou **New workflow** (novo fluxo).

   ![Seleção de um novo fluxo no Copilot Studio](/recruit-nextgen/07-automate-with-workflows/assets/07-select-a-new-workflow-in-copilot-studio.png)

   > [!TIP]
   > O hub Workflows lista todos os fluxos do ambiente e seus status (Draft / Published, rascunho/publicado).

1. Em seguida, o designer de fluxos é carregado. Reserve um momento para se familiarizar com ele.

   À esquerda:
   - Nome e status do fluxo
   - Painel com os nós disponíveis
   - Controles da tela para ampliar, reduzir e ajustar a exibição

   No centro:
   - Na parte superior, você pode alternar entre **Build** (criar), **Activity** (atividade) e **Monitor** (monitorar)
   - Tela mostrando os nós de gatilho e ação do fluxo

   À direita:
   - Controles para desfazer, refazer, histórico de versões, comentários, salvar, testar, revisar problemas e publicar
   - Painel de configuração do nó selecionado

   ![Fluxo carregado no designer](/recruit-nextgen/07-automate-with-workflows/assets/07-workflow-loads-in-the-designer.png)

1. Agora que você conhece o designer, renomeie o fluxo.

   Copie e cole o texto a seguir.

   ```text
   Send device request email
   ```

   ![Renomeação do fluxo de solicitação de dispositivo](/recruit-nextgen/07-automate-with-workflows/assets/07-rename-the-device-request-workflow.png)

1. No nó de gatilho **Start** (início), altere o tipo de **Manual** para **When an agent calls the workflow**.

   > [!NOTE]
   > Você adicionará um nó **Respond to the agent** (responder ao agente) após configurar as ações do fluxo. Esse nó funciona como a instrução de retorno de um fluxo de agente: envia as saídas de volta ao agente chamador para que ele continue a conversa ou tome decisões com base no resultado.

1. Em seguida, adicione três entradas `text` ao gatilho do fluxo:

   - `sharepointItemId` - armazena o ID de item do SharePoint mapeado a partir do dispositivo selecionado e confirmado pelo usuário durante o procedimento de solicitação.

   - `additionalComment` - armazena o comentário fornecido pelo usuário durante o procedimento de solicitação.

   - `requestorName` - armazena o nome do usuário autenticado, recuperado conforme a habilidade de procedimento de solicitação de dispositivo.

   Comece com `sharepointItemId`.

   Na primeira entrada, limpe o nome atual e substitua pelo texto a seguir.

   ```text
   sharepointItemId
   ```

1. No campo de detalhes correspondente, copie e cole o texto a seguir.

   ```text
   O ID do item da lista do SharePoint a recuperar
   ```

1. Adicione uma entrada de texto. Copie e cole o texto a seguir como nome da entrada.

   ```text
   additionalComment
   ```

1. No campo de detalhes correspondente, copie e cole o texto a seguir.

   ```text
   Comentário adicional do solicitante
   ```

1. Adicione uma entrada de texto. Copie e cole o texto a seguir como nome da entrada.

   ```text
   requestorName
   ```

1. No campo de detalhes correspondente, copie e cole o texto a seguir.

   ```text
   Nome do solicitante
   ```

   Essas entradas serão usadas como conteúdo dinâmico nos nós de ação do fluxo e referenciadas no arquivo `SKILL.md` mais adiante neste laboratório.

   ![Configuração de entradas de texto no gatilho do fluxo](/recruit-nextgen/07-automate-with-workflows/assets/07-configure-text-inputs-on-workflow-trigger.png)

1. Em seguida, adicione uma etapa ao fluxo. Selecione o ícone **+**.

   ![Adição de uma etapa de ação ao fluxo](/recruit-nextgen/07-automate-with-workflows/assets/07-add-a-new-workflow-action-step.png)

1. A caixa de diálogo **Add** (adicionar) é aberta. Ela contém ações que executam tarefas no fluxo, incluindo ações de mais de 1.400 conectores para serviços da Microsoft e de terceiros.

   No **campo de pesquisa**, insira:

   ```text
   Get item
   ```

   Selecione a ação **Get item** (obter item) do conector **SharePoint** nos resultados.

   ![Seleção da ação SharePoint Get item](/recruit-nextgen/07-automate-with-workflows/assets/07-select-sharepoint-get-item-action.png)

1. Configure a ação **Get item**. No campo de nome da ação, insira o texto a seguir.

   ```text
   Get Device
   ```

1. No campo **Site Address** (endereço do site), selecione **Enter custom value** (inserir valor personalizado) e cole a URL completa do site Contoso IT criado na [Missão 00 - Configuração do curso](/pt-br/recruit-nextgen/00-course-setup/#step-5-create-new-sharepoint-site). O seletor de sites pode estar vazio mesmo com a conexão conectada; inserir a URL exata permite que o conector recupere as listas.

1. No campo **List Name** (nome da lista), selecione a lista **EmployeeAssets** do SharePoint.

   ![Configuração da ação SharePoint Get item](/recruit-nextgen/07-automate-with-workflows/assets/07-configure-the-sharepoint-get-item-action.png)

1. No campo do parâmetro **Id**, adicionaremos conteúdo dinâmico.

   > [!TIP] O que é conteúdo dinâmico
   > Conteúdo dinâmico em fluxos de trabalho são dados passados por gatilhos e ações anteriores. Ele permite reutilizar valores como assuntos de e-mail, nomes ou IDs em etapas posteriores sem escrever código.

1. Adicione conteúdo dinâmico usando uma das opções:

   - Opção 1: selecione o ícone de **raio** e uma propriedade na caixa de diálogo de conteúdo dinâmico.

   - Opção 2: digite uma barra, `/`, e selecione uma propriedade da lista.

   Selecione a propriedade **sharepointItemId** do gatilho. Ela aparece no campo do parâmetro **Id**.

1. Selecione **Show all** (mostrar tudo) para ver os parâmetros avançados. Em **Limit Columns by View** (limitar colunas por exibição), selecione **All Items** (todos os itens) para limitar as colunas retornadas às incluídas nessa exibição do SharePoint.

   ![Atualização de Limit Columns by View](/recruit-nextgen/07-automate-with-workflows/assets/07-update-limit-columns-by-view.png)

1. Adicione outro nó. Selecione o ícone **+** após o nó **Get Device**.

   ![Adição de outra ação ao fluxo](/recruit-nextgen/07-automate-with-workflows/assets/07-add-another-action-to-the-workflow.png)

1. No **campo de pesquisa**, insira:

   ```text
   send an email
   ```

   Selecione a ação **Send an email** (enviar um e-mail) do conector **Office 365 Outlook**.

   ![Seleção da ação Send an email](/recruit-nextgen/07-automate-with-workflows/assets/07-select-send-an-email-action.png)

1. No campo de nome da ação, insira:

   ```text
   Send an email to manager
   ```

   ![Renomeação da ação Send an email](/recruit-nextgen/07-automate-with-workflows/assets/07-rename-the-send-an-email-action.png)

1. Em **Connection** (conexão), selecione **Create new connection** (criar conexão) e siga as instruções da caixa de diálogo.

1. Configure os parâmetros de entrada da ação.

   Em **To** (para), selecione seu próprio endereço de e-mail.

   > [!NOTE]
   > Em um fluxo de produção, você poderia usar o gerente do solicitante ou recuperá-lo do perfil do Microsoft Entra ID. Para este laboratório, use seu próprio endereço de e-mail.

   Em **Subject** (assunto), insira:

   ```text
   Tipo de solicitação: novo dispositivo
   ```

   ![Configuração dos parâmetros de entrada de Send an email](/recruit-nextgen/07-automate-with-workflows/assets/07-configure-send-an-email-input-parameters.png)

1. Em **Body** (corpo), insira:

    ```text
    Olá,

    Novo dispositivo solicitado por

    Fabricante:
    Modelo:
    Link para o item no SharePoint
    Comentário adicional:

    Este é um e-mail automático do agente Contoso IT Concierge
    ```

   ![Configuração do parâmetro de entrada do corpo do e-mail](/recruit-nextgen/07-automate-with-workflows/assets/07-configure-the-email-body-input-parameter.png)

1. Em seguida, adicione conteúdo dinâmico do gatilho e da ação **Get Device** ao corpo do e-mail. Insira um espaço após `Novo dispositivo solicitado por`.

   Adicione a propriedade **requestorName** do gatilho após o espaço.

   ![Inserção do token de conteúdo dinâmico requestorName](/recruit-nextgen/07-automate-with-workflows/assets/07-insert-requestorname-dynamic-content-token.png)

   O corpo do e-mail agora referencia conteúdo dinâmico do gatilho. Repita o processo nos campos restantes.

1. Posicione o cursor após `Fabricante:` e insira um espaço.

   Adicione a propriedade **Value** da propriedade de objeto **Manufacturer** da ação **Get item** do SharePoint após o espaço.

   ![Inserção do token de conteúdo dinâmico do valor de Manufacturer](/recruit-nextgen/07-automate-with-workflows/assets/07-insert-manufacturer-value-dynamic-content-token.png)

1. Posicione o cursor após `Modelo:` e insira um espaço.

   Adicione a propriedade **Model** da ação **Get item** do SharePoint após o espaço.

   ![Inserção do token de conteúdo dinâmico Model](/recruit-nextgen/07-automate-with-workflows/assets/07-insert-model-dynamic-content-token.png)

1. Posicione o cursor após `Link para o item no SharePoint` e insira um espaço.

   Adicione a propriedade **Link to item** (link para o item) da ação **Get item** do SharePoint após o espaço.

   ![Conteúdo dinâmico Link to item](/recruit-nextgen/07-automate-with-workflows/assets/07-link-to-item-dynamic-content.png)

1. Posicione o cursor após `Comentário adicional:` e insira um espaço.

   Adicione a propriedade **additionalComment** do **gatilho** após o espaço.

   ![Inserção do token de conteúdo dinâmico do comentário adicional](/recruit-nextgen/07-automate-with-workflows/assets/07-insert-additional-comment-dynamic-content-token.png)

1. Selecione o texto da última frase e o ícone **Italic** (itálico) para deixá-la em itálico.

   ![Aplicação de itálico à frase final do e-mail](/recruit-nextgen/07-automate-with-workflows/assets/07-italicize-the-final-email-sentence.png)

1. A URL **Link to item** aparece como texto simples no e-mail. Para torná-la um hiperlink clicável, alterne o campo **Body** para o editor HTML e adicione tags de âncora HTML.

   Selecione o ícone de **reticências** no editor e o ícone **HTML**.

   ![Alternância para a exibição do editor HTML](/recruit-nextgen/07-automate-with-workflows/assets/07-toggle-to-html-editor-view.png)

   > [!NOTE]
   > Você pode pular essas etapas opcionalmente e exibir o link como texto simples. A URL continuará visível no e-mail, mas não será clicável.

1. Selecione o conteúdo dinâmico **Link to item** e recorte-o pressionando `Ctrl + X` no Windows ou `Command + X` no macOS.

   ![Recorte do token de conteúdo dinâmico selecionado](/recruit-nextgen/07-automate-with-workflows/assets/07-cut-the-selected-dynamic-content-token.png)

1. Posicione o cursor antes do texto **Link para o item** e adicione uma tag de âncora HTML.

   Copie e cole o texto a seguir.

   ```text
   <a href="
   ```

   ![Adição de tag de parágrafo HTML ao redor do conteúdo](/recruit-nextgen/07-automate-with-workflows/assets/07-add-html-paragraph-tag-around-content.png)

1. Posicione o cursor após a tag de âncora HTML, `<a href="`, e cole o conteúdo dinâmico.

   ![Colagem de conteúdo dinâmico dentro de tags HTML](/recruit-nextgen/07-automate-with-workflows/assets/07-paste-dynamic-content-inside-html-tags.png)

1. Posicione o cursor após o conteúdo dinâmico **Link to item**.

   Copie e cole o texto a seguir.

   ```text
   ">
   ```

   ![Adição de tag de ênfase HTML ao redor do conteúdo](/recruit-nextgen/07-automate-with-workflows/assets/07-add-html-emphasis-tag-around-content.png)

1. Posicione o cursor após o texto **Link para o item**.

   Copie e cole o texto a seguir.

   ```text
   </a>
   ```

   Isso fecha a tag de âncora HTML, tornando o texto um hiperlink clicável no e-mail.

   ![Fechamento da tag de ênfase HTML ao redor do conteúdo](/recruit-nextgen/07-automate-with-workflows/assets/07-close-html-emphasis-tag-around-content.png)

1. Selecione o ícone de **olho** para alternar a exibição do editor.

   ![Retorno ao editor visual de e-mail](/recruit-nextgen/07-automate-with-workflows/assets/07-return-to-the-visual-email-editor.png)

1. Por fim, no parâmetro **Sensitivity** (confidencialidade), selecione o rótulo **General\All Employees (unrestricted)** (geral/todos os funcionários, sem restrições) na lista suspensa.

   > [!TIP] Entenda os rótulos de confidencialidade em e-mails do Outlook
   > Um rótulo de confidencialidade é uma classificação que ajuda a proteger e gerenciar e-mails e arquivos conforme as políticas de proteção de informações da organização. Ele ajuda usuários a identificar conteúdo confidencial e aplicar o nível de proteção adequado sem afetar a colaboração ou a produtividade.

1. Selecione o ícone **+** após o nó **Send an email to manager**.

1. Na paleta de nós, selecione **Agent** e **Respond to the agent**.

1. No nó **Respond to the agent**, limpe o nome da saída de texto atual e insira o texto a seguir.

   Copie e cole o texto a seguir.

   ```text
   ModelValue
   ```

1. No campo de detalhes, adicione a propriedade **Model** da ação **Get Device**.

   Esse valor do conteúdo dinâmico do SharePoint será enviado de volta ao agente para ser usado na resposta resumida ao usuário.

   ![Configuração da saída de texto do fluxo](/recruit-nextgen/07-automate-with-workflows/assets/07-configure-the-workflow-text-output.png)

1. O fluxo agora pode ser salvo e publicado. Selecione o ícone **Save** (salvar) no canto superior direito.

1. Quando a confirmação de salvamento aparecer, selecione **Publish** (publicar).

   ![Publicação do fluxo de solicitação de dispositivo](/recruit-nextgen/07-automate-with-workflows/assets/07-publish-the-device-request-workflow.png)

1. O fluxo agora exibirá o status **Published** (publicado).

   ![Confirmação da publicação do fluxo de solicitação de dispositivo](/recruit-nextgen/07-automate-with-workflows/assets/07-confirm-the-device-request-workflow-is-published.png)

Você criou e publicou seu primeiro fluxo. Em seguida, adicione-o ao agente como ferramenta.

### 7.2 Adicione o fluxo ao agente {#_7-2-add-the-workflow-to-your-agent}

Agora você pode adicionar o fluxo ao agente **Contoso IT Concierge**.

1. Na navegação esquerda, selecione **Agents** (agentes) e abra o agente **Contoso IT Concierge**.

   ![Abertura do agente Contoso IT Concierge](/recruit-nextgen/07-automate-with-workflows/assets/07-open-the-contoso-it-concierge-agent.png)

1. Na exibição **Build**, na seção **Tools** (ferramentas), selecione o ícone **+**.

   ![Adição de uma ferramenta ao agente](/recruit-nextgen/07-automate-with-workflows/assets/07-add-a-new-tool-to-agent.png)

1. A caixa de diálogo **Add a tool** (adicionar uma ferramenta) é carregada. Selecione **Workflows** e o fluxo **Send device request email**.

   ![Seleção do fluxo de solicitação de dispositivo](/recruit-nextgen/07-automate-with-workflows/assets/07-select-the-device-request-workflow.png)

O fluxo agora está disponível ao agente como ferramenta.

### 7.3 Atualize a habilidade de procedimento de solicitação de dispositivo e as instruções do agente {#_7-3-update-device-request-procedure-skill-and-agent-instructions}

Com o fluxo adicionado, atualize a habilidade e as instruções do agente para definir quando e como ele deve invocá-lo.

1. Selecione a habilidade **device-guidance-v1-0-3**.

   ![Seleção da habilidade instalada device-guidance-v1-0-3](/recruit-nextgen/07-automate-with-workflows/assets/07-select-the-device-guidance-v1-0-3-skill.png)

1. Selecione o ícone de **reticências** e **Replace** (substituir).

   ![Substituição da habilidade existente de orientação sobre dispositivos](/recruit-nextgen/07-automate-with-workflows/assets/07-replace-the-existing-device-guidance-skill.png)

1. Baixe o arquivo Markdown da habilidade usando o botão abaixo.

   <download-files path="recruit-nextgen/07-automate-with-workflows/assets/device-guidance-v1-0-4" />

   Salve `device-guidance-v1-0-4.md` e carregue esse arquivo no agente. Não é necessário extrair nem renomear.

1. Revise as instruções atualizadas da habilidade.

   A habilidade atualizada instrui o agente a:

   - confirmar que o usuário quer prosseguir após coletar requisitos adicionais

   ![Revisão da instrução de confirmação da solicitação](/recruit-nextgen/07-automate-with-workflows/assets/07-review-the-request-confirmation-instruction.png)

   - recuperar os detalhes do usuário autenticado

   ![Revisão das instruções para recuperar detalhes do usuário](/recruit-nextgen/07-automate-with-workflows/assets/07-review-instructions-for-retrieving-user-details.png)

   - passar o ID do item do SharePoint do dispositivo, os requisitos adicionais e o nome do usuário para o fluxo

   ![Revisão das instruções para passar detalhes da solicitação](/recruit-nextgen/07-automate-with-workflows/assets/07-review-instructions-for-passing-request-details.png)

   - confirmar a conclusão referenciando o modelo do dispositivo retornado pelo fluxo e encerrar a sessão

   ![Mensagem de confirmação e encerramento de sessão](/recruit-nextgen/07-automate-with-workflows/assets/07-confirmation-message-and-end-session.png)

1. Em seguida, atualize as instruções do agente para referenciar a habilidade atualizada. Substitua os itens sob o título `For device requests:` (ou `Para solicitações de dispositivos:`, se traduziu as instruções) pelo texto a seguir.

    ```text
    - Primeiro carregue e siga a habilidade `device-guidance-v1-0-4` em toda solicitação
      para encontrar, selecionar ou solicitar um dispositivo, antes de responder ou fazer perguntas.
    - Uma solicitação como 'Preciso de um laptop' já especifica o tipo de dispositivo.
      Siga a consulta ao catálogo da habilidade e apresente opções; não pergunte sobre
      o uso pretendido antes de carregar a habilidade.
    - Use somente Get Employee Assets para dados de dispositivos disponíveis, não pesquisa
      de conhecimento nem uma cópia do catálogo em planilha.
    ```

    Selecione **Save** no agente. Você pode testar a habilidade atualizada em **Preview** sem publicar.

    ![Atualização das instruções e salvamento do agente](/recruit-nextgen/07-automate-with-workflows/assets/07-instructions-updated-and-save-agent.png)

O agente e o fluxo agora estão prontos para testes de ponta a ponta.

### 7.4 Teste vários cenários {#_7-4-test-several-scenarios}

Agora você executará os seguintes casos de teste:

- Caso de teste 1: o usuário seleciona um dispositivo e fornece requisitos adicionais
- Caso de teste 2: o usuário seleciona um dispositivo e não fornece requisitos adicionais
- Caso de teste 3: o usuário não prossegue com a seleção de um dispositivo

Se a habilidade não carregar, atualize o navegador, selecione **New chat** em **Preview**
e tente novamente. Se ainda estiver indisponível, verifique se a habilidade atualizada foi salva.
Em cada cenário, verifique se a consulta de dispositivos usa **Get Employee Assets**.

> [!NOTE]
> **Skill incomplete** (habilidade incompleta) significa que o rastreamento não marcou a execução da habilidade como concluída, não que a habilidade em si esteja inacabada.

1. Selecione **Preview** e inicie um **New chat**.

1. Copie e cole o texto a seguir e envie-o ao agente.

   ```text
   Use a habilidade device-guidance-v1-0-4. Preciso de um novo laptop.
   ```

1. Quando o agente perguntar qual dispositivo deseja solicitar, insira o texto a seguir.

   Copie e cole o texto a seguir e envie-o ao agente.

   ```text
   A
   ```

1. Quando o agente perguntar sobre requisitos adicionais, insira o texto a seguir ou forneça seu próprio requisito.

   ```text
   16GB de RAM
   ```

1. Depois que o agente resumir a solicitação e pedir confirmação, insira:

   Copie e cole o texto a seguir e envie-o ao agente.

   ```text
   Sim, prossiga por favor
   ```

   ![Confirmação de que o usuário deseja prosseguir com a solicitação](/recruit-nextgen/07-automate-with-workflows/assets/07-confirm-user-wants-to-proceed-with-request.png)

1. O agente invoca o fluxo. Quando ele termina com sucesso, o agente confirma a solicitação, inclui o modelo do dispositivo selecionado, explica que o gerente a revisará e encerra a sessão. Esse comportamento segue as instruções atualizadas da habilidade.

   ![Resposta resumida do caso de teste 1](/recruit-nextgen/07-automate-with-workflows/assets/07-test-case-1-summarized-response.png)

1. Revise o e-mail enviado ao seu endereço. O assunto, o rótulo de confidencialidade e o corpo devem corresponder aos valores configurados anteriormente na ação **Send an email (V2)** do fluxo. O corpo também deve exibir os valores de conteúdo dinâmico recuperados do gatilho e da ação **Get item**.

   ![Revisão do e-mail gerado no primeiro caso de teste](/recruit-nextgen/07-automate-with-workflows/assets/07-review-email-generated-for-test-case-one.png)

1. Selecione o hiperlink **Link to Item** (ou **Link para o item**, se traduziu o corpo). O item da lista do SharePoint é aberto em uma nova guia do navegador.

   ![Revisão do dispositivo selecionado na lista do SharePoint](/recruit-nextgen/07-automate-with-workflows/assets/07-review-selected-device-in-sharepoint-list.png)

1. Em **Preview**, inicie um novo chat para testar uma solicitação sem requisitos adicionais.

   Copie e cole o texto a seguir e envie-o ao agente.

   ```text
   Use a habilidade device-guidance-v1-0-4. Preciso de um novo laptop.
   ```

   Em seguida, copie e cole o texto a seguir para a solicitação de dispositivo e envie-o ao agente.

   ```text
   B
   ```

   Copie e cole o texto a seguir e envie-o ao agente como requisitos adicionais.

   ```text
   Nenhum
   ```

   ![Envio da solicitação de dispositivo do segundo caso de teste](/recruit-nextgen/07-automate-with-workflows/assets/07-submit-device-request-test-case-two.png)

1. Revise o resumo da solicitação. Quando o agente perguntar se deve prosseguir, copie e cole a confirmação:

   ```text
   Sim, prossiga por favor
   ```

1. O agente invoca o fluxo e confirma a conclusão da solicitação, assim como no primeiro caso de teste.

   ![Resposta resumida do caso de teste 2](/recruit-nextgen/07-automate-with-workflows/assets/07-test-case-2-summarized-response.png)

1. Revise o e-mail. **Additional Comment** (comentário adicional) exibe `No additional requirements provided` (nenhum requisito adicional fornecido), conforme definido nas instruções atualizadas da habilidade.

   ![Revisão do e-mail do caso de teste 2](/recruit-nextgen/07-automate-with-workflows/assets/07-review-test-case-2-email.png)

1. No caso de teste final, inicie um **New chat** em **Preview** e insira:

   ```text
   Use a habilidade device-guidance-v1-0-4. Preciso de um novo laptop.
   ```

   Em seguida, copie e cole o texto a seguir para a solicitação de dispositivo e envie-o ao agente.

   ```text
   B
   ```

   Desta vez, cancele a solicitação inserindo:

   ```text
   Cancele a solicitação, não prossiga.
   ```

   O agente cancela a solicitação e encerra a sessão, conforme definido nas instruções atualizadas da habilidade.

   ![Envio do caso de teste de cancelamento da solicitação de dispositivo](/recruit-nextgen/07-automate-with-workflows/assets/07-submit-device-request-cancellation-test-case.png)

## ✅ Missão concluída {#mission-complete}

Missão cumprida, Recruit! Você criou e publicou um fluxo de solicitação de dispositivo que recupera detalhes do SharePoint, envia um e-mail com conteúdo dinâmico e retorna o modelo do dispositivo selecionado ao agente.

Agora você pode:

✅ **Criar e publicar um fluxo de trabalho**: criar um processo repetível de solicitação de dispositivo com ações de SharePoint e e-mail.

✅ **Retornar resultados do fluxo a um agente**: passar o modelo do dispositivo selecionado de volta ao agente chamador.

✅ **Adicionar um fluxo como ferramenta**: disponibilizar automação determinística ao orquestrador do agente.

✅ **Testar caminhos do fluxo**: validar solicitações com requisitos adicionais, sem requisitos adicionais e com cancelamento.

⏭️ [Avance para a missão **Publique seu agente**](/pt-br/recruit-nextgen/08-publish-your-agent/)

## 🪙 Estimativa de Copilot Credits {#copilot-credits-estimate}

Os **700 - 1.300 créditos** exibidos no topo desta missão são uma estimativa de planejamento, não uma cobrança. Veja de onde vem esse intervalo.

O [Guia de Copilot Credits](https://aka.ms/CopilotCredits/LicensingGuide) publica os valores usados, e duas de suas afirmações orientam toda esta missão:

- **Sem créditos para configuração manual.** O trabalho nas guias **Build** e **Monitor** é gratuito; portanto, colar instruções, conectar conhecimento, configurar ferramentas e alterar configurações não custa nada.
- **Preview e Evaluation são cobrados pelas taxas de execução.** As conversas que você executa durante os testes custam o mesmo que as conversas de um usuário real.

Assim, o custo desta missão é basicamente o custo das tarefas do agente executadas em **Preview**. O guia agrupa o uso em execução conforme a quantidade de trabalho envolvida em uma tarefa:

| Cenário do agente | Características da tarefa | Créditos estimados |
| -------------- | ----------------- | ------------ |
| Leve | Poucas fontes, raciocínio leve, uma ou nenhuma saída | 100 - 300 |
| Médio | Muitas fontes, raciocínio estruturado, duas ou mais saídas | 300 - 500 |
| Pesado | Agregação ampla, raciocínio profundo, muitas saídas | 500+ |

Classificamos cada tarefa solicitada nesta missão e somamos os limites inferior e superior de cada faixa. Por isso, a estimativa é um intervalo, e não um único valor.

| O que você executa | Classificação | Créditos estimados |
| ------------ | -------------- | ------------ |
| Criar o fluxo no designer e adicioná-lo como ferramenta | Configuração na guia Build | 0 |
| Teste um: solicitação de dispositivo com requisitos adicionais | Médio. Executa o fluxo, lê o SharePoint e envia um e-mail | 300 - 500 |
| Teste dois: solicitação de dispositivo sem requisitos adicionais | Médio. Mesmo caminho do fluxo, ramificação diferente | 300 - 500 |
| Teste três: cancelar a solicitação | Leve. O agente encerra a sessão sem executar o fluxo | 100 - 300 |
| **Total** | | **700 - 1.300** |

Sua posição nesse intervalo depende do trabalho real de cada tarefa. **Ultrapassar** o limite superior é perfeitamente possível: repetir um teste, fazer perguntas extras de acompanhamento ou refazer um laboratório após um erro de configuração adiciona outra tarefa às contadas aqui.

> [!IMPORTANT] Estimativas não são um compromisso
> Esses números aplicam as faixas publicadas no guia às etapas desta missão. Não foram medidos no seu locatário, e tanto as taxas quanto o comportamento do produto podem mudar. Use-os para decidir quanta capacidade de créditos disponibilizar antes de começar, não para prever uma fatura. A [Missão 09](/pt-br/recruit-nextgen/09-understanding-licensing/) explica o que impulsiona o consumo e como monitorá-lo.

## 📚 Recursos táticos {#tactical-resources}

🔗 [Visão geral dos fluxos de trabalho](https://learn.microsoft.com/en-us/microsoft-copilot-studio/workflows-experience/flows-overview)

🔗 [Adicionar um fluxo como ferramenta a um agente](https://learn.microsoft.com/en-us/microsoft-copilot-studio/workflows-experience/flow-agent)

🔗 [Lista de funções no guia de referência](https://learn.microsoft.com/en-us/azure/logic-apps/expression-functions-reference)

<analytics-tag section="recruit-nextgen" mission="07-automate-with-workflows" />
