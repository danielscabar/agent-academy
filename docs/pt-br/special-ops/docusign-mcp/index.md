---
tags:
    - mcp
    - Docusign
difficulty: 2
time: 90
harness: microsoft-copilot
description: >-
    Crie um agente do Copilot Studio que se conecta ao servidor Docusign MCP Demo
    para acionar a automação de contratos do Workflow Builder.
badge: /special-ops/assets/Academy-Docusign_Badge.png
products: [copilot-studio, docusign, power-platform, sharepoint]
industries:
    - hr
created-date: 2026-06-16
last-edited-date: 2026-10-29
---
# 📄 Microsoft Copilot Studio + Docusign MCP {#mcs-docusign-mcp}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos reais da interface permanecem em inglês e são explicados em português.

<mission-meta />

<!-- markdownlint-disable-next-line MD033 -->
<p align="center"><img src="/special-ops/assets/Academy-Docusign_Badge.png" alt="Emblema Docusign MCP" width="220" /></p>

Boas-vindas, agente. Seu objetivo é reutilizar o que já funciona: conectar o servidor Docusign MCP Demo ao agente do Copilot Studio e acionar um fluxo existente do Workflow Builder. Seu agente coleta entradas. O Workflow Builder executa o processo de contrato.

> [!IMPORTANT] Esta missão usa o Microsoft Copilot harness
> As etapas do Copilot Studio exigem um agente com o **Microsoft Copilot harness**. Ative **New Experience** antes de criar o agente.
>
> Esse harness se chamava **GitHub Copilot harness**. A interface e as capturas ainda podem exibir **GitHub Copilot** ou **GitHub Copilot harness** durante a implantação do novo nome; ambos se referem ao Microsoft Copilot harness.

## 🎯 Objetivos da missão {#mcs-docusign-mcp-objectives}

Nesta missão, você aprenderá:

- como criar Web Forms, Document Templates e um fluxo no Workflow Builder do Docusign
- como adicionar a ferramenta Docusign MCP Demo ao agente
- como invocar o fluxo do Workflow Builder pelo agente
- como fornecer entradas em linguagem natural para a etapa inicial do fluxo ao testar o agente
- _bônus_: adicionar uma ferramenta MCP própria da Microsoft (Work IQ Calendar) para ampliar o agente com recursos multi-MCP

## ❓ O que é Docusign? {#what-is-docusign}

[Docusign](https://www.docusign.com) é seu mecanismo de execução de contratos.

Ele permite criar, enviar, assinar e gerenciar contratos digitalmente, reduzindo trabalho manual e em papel. Além de assinaturas eletrônicas, Docusign é uma [plataforma Intelligent Agreement Management (IAM) (em inglês)](https://www.docusign.com/intelligent-agreement-management) que oferece suporte ao ciclo completo, da criação ao acompanhamento e armazenamento.

### 💼 Por que isso importa {#why-it-matters}

Contratos são essenciais aos negócios, mas o tratamento manual causa atrasos e inconsistência. Docusign torna os processos mais rápidos, rastreáveis e escaláveis.

## 🏗️ O que é Docusign Workflow Builder? {#what-is-docusign-workflow-builder}

Workflow Builder é onde contratos se tornam fluxos automatizados.

Ele define como os contratos avançam da coleta de dados à geração de documentos e assinatura, sem coordenação manual. Você projeta o fluxo uma vez e o executa consistentemente.

### 💡 Casos de uso comuns {#common-use-cases}

- Integração de funcionários
- Contratos de vendas
- Aprovações de compras
- Acordos de confidencialidade e fluxos de conformidade

### ⚙️ O que o Workflow Builder faz {#what-workflow-builder-does}

O Workflow Builder ajuda a automatizar processos de contrato:

- Estruturando fluxos de várias etapas
- Coletando entradas por formulários web
- Gerando contratos a partir de modelos e dados
- Encaminhando documentos entre participantes na ordem correta
- Conectando aplicativos e serviços de terceiros
- Dando visibilidade ao progresso do fluxo

### 🧩 Principais recursos do Workflow Builder {#key-workflow-builder-capabilities}

#### Verificação de identidade {#identity-verification}
Confirme a identidade do signatário antes de concluir o contrato, aumentando a segurança de processos sensíveis ou regulamentados.

#### Formulários web {#web-forms}
Colete entradas estruturadas no navegador antes de gerar o contrato. Os dados capturados podem preencher documentos automaticamente.

#### Geração de documentos {#document-generation}
Gere contratos e documentos automaticamente usando dados coletados e modelos reutilizáveis.

#### Assinatura eletrônica {#esignature}
Habilite assinaturas eletrônicas legalmente reconhecidas diretamente nos fluxos.

#### App Center {#app-center}
Conecte o Workflow Builder a aplicativos e serviços de terceiros para integrá-lo a processos existentes.

#### Modelos de fluxo {#workflow-templates}
Use modelos pré-criados para cenários comuns e implante fluxos padronizados de contratos mais rápido.

#### Agreement Desk {#agreement-desk}
Centralize preparação, revisão e colaboração de contratos entre equipes.

### 🚀 Como isso funciona com seu agente {#how-this-works-with-your-agent}

Seu agente do Copilot Studio _não_ substitui o fluxo — ele o aciona. Você não reinventa a roda nem recria a lógica de contratos do zero; reutiliza um fluxo já criado no Docusign. O agente coleta entradas em linguagem natural, e o Workflow Builder executa o processo de ponta a ponta.

## 🛡️ Destaque de MCP certificado: Docusign MCP Demo {#certified-mcp-docusign-mcp-demo}

Antes do laboratório, aqui está a informação-chave: o servidor Docusign MCP Demo tem suporte no Copilot Studio e é publicado como integração MCP certificada no ecossistema de conectores Microsoft.

Por que isso importa:

- **Sinal de confiança corporativa**: servidores MCP certificados passam por validação e revisão da Microsoft antes da disponibilidade ampla.
- **Alinhamento de segurança e conformidade**: a certificação verifica qualidade do empacotamento, comportamento e prontidão de segurança/conformidade.
- **Expectativas de IA responsável**: a revisão inclui avaliação de segurança, mas o uso seguro no locatário ainda depende de boas decisões de implementação.

Na prática, você não conecta um endpoint desconhecido. Integra um servidor MCP revisado que pode expor recursos Docusign ao agente por linguagem natural.

### 🔐 Orientações de segurança e governança para esta missão {#security-and-governance-guidance-for-this-mission}

Trate como seguro por projeto, não seguro por padrão:

- Use a combinação correta de conta e conector
  - Docusign MCP Demo com conta de desenvolvedor Docusign (também chamada conta demo ou sandbox)
  - Docusign MCP com conta de produção Docusign
- Use OAuth e contas com privilégios mínimos sempre que possível.
- Mantenha uma pessoa no processo para ações de alto impacto.
- Valide prompts e saídas antes de expandir para produção.

> [!WARNING] A governança continua sendo responsabilidade da organização
> A certificação não elimina a responsabilidade de configurar e governar o uso com segurança. Continue aplicando privilégio mínimo, monitorando uso e mantendo revisão humana em fluxos de alto impacto.

### ✍🏻 Notas do conector Docusign MCP Demo {#docusign-mcp-demo-connector-notes}

O conector Docusign MCP Demo destina-se a testes em sandbox. É separado do conector Docusign MCP de produção, e os fluxos não são migrados automaticamente entre Demo e Production.

É exatamente o que queremos neste Special Ops: um espaço seguro de desenvolvimento para testar fluxos de contratos orientados por prompts antes de qualquer implantação em produção. Usaremos o conector Docusign MCP Demo como ferramenta no agente criado no Copilot Studio.

### 📚 Saiba mais sobre Docusign MCP e certificação de servidores MCP Microsoft {#learn-more-about-docusign-mcp-and-microsoft-mcp-server-certification}

- [Certificação de servidores MCP Microsoft (em inglês)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-certification)
- [Conector Docusign MCP Demo (Microsoft Learn) (em inglês)](https://learn.microsoft.com/en-us/connectors/docusignmcpdemo/)
- [Visão geral do Docusign MCP (em inglês)](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=con1438e5dd-ae84-435f-8b2e-028117782a6d.html&_LANG=enus)
- [Conecte uma conta Docusign ao Copilot Studio (em inglês)](https://support.docusign.com/s/document-item?language=en_US&elqTrackId=92dab223e52c434bb4d719365ec42701&elqTrack=true&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tsk6894353c-47ad-4dc9-8867-8a26ea379a65.html&_LANG=enus)

## 🧪 Laboratório Docusign MCP {#docusign-mcp-lab}

Nesta missão Special Ops, você trabalhará dois casos práticos:

- Primeiro, automatizar um fluxo completo de contratação no Docusign.
- Segundo, opcionalmente ampliar o fluxo com acompanhamento de calendário usando outra ferramenta MCP.

### ✨ Cenário do caso de uso {#use-case-scenario}

#### Caso de uso 1: fluxo central de contratação (Laboratórios 1.1 a 1.5) {#use-case-1}

**Como** recrutador,

**Quero** entregar um contrato de trabalho e uma carta de oferta digitalmente,

**Para que** o candidato possa revisar e concluir a assinatura rapidamente.

Para realizar este cenário, você concluirá:

- 1.1 Criar um Docusign Web Form
- 1.2 Criar Document Templates
- 1.3 Criar um fluxo do Docusign Workflow Builder
- 1.4 Testar o fluxo
- 1.5 Criar um agente personalizado no Microsoft Copilot Studio, conectar Docusign MCP Demo e acionar o fluxo

**Resultado**: o agente coleta entradas e aciona um fluxo Docusign Workflow Builder já criado de ponta a ponta.

#### Caso de uso 2: extensão multi-MCP (Laboratório 1.6) {#use-case-2}

Para o laboratório 1.6, o caso é:

**Como** recrutador,

**Quero** agendar automaticamente uma reunião preparatória antes da data de início da nova contratação,

**Para que** eu tenha um horário reservado no calendário para concluir tarefas de integração.

Para ampliar o primeiro cenário, você pode concluir:

- 1.6 BÔNUS - Adicionar Work IQ Calendar (programa Frontier) para recursos multi-MCP

**Resultado**: o mesmo agente ganha uma segunda ferramenta MCP para agendamento de acompanhamento.

### 🪾 Como tudo se conecta {#how-this-fits-together}

Este diagrama mostra como o agente conecta usuários a fluxos reais de contratos.

![Diagrama da solução mostrando um agente do Copilot Studio acionando Docusign Workflow Builder via MCP e ampliando tarefas com Work IQ Calendar](/special-ops/docusign-mcp/assets/0.0_02_SolutionDiagram.png)

Seu agente é a camada de controle.

- Usuários interagem com o agente do Copilot Studio, que coleta entradas e aciona fluxos Docusign Workflow Builder por MCP.
- Docusign trata o processo de contrato de ponta a ponta, enquanto ferramentas como Work IQ Calendar ampliam o fluxo com tarefas de apoio.

Um prompt. Vários sistemas. Execução coordenada.

## ⚙️ Pré-requisitos {#docusign-mcp-lab-prerequisites}

Para concluir esta missão, você precisará dos pré-requisitos abaixo.

### Docusign {#docusign}

- Cadastre uma **conta gratuita de desenvolvedor Docusign**, se ainda não tiver
  - Acesse [https://developers.docusign.com (em inglês)](https://developers.docusign.com) e selecione **Create Account** (criar conta) no canto superior direito.

    ![Selecione Create Account](/special-ops/docusign-mcp/assets/0.0_01_CreateDeveloperAccount.png)

### Microsoft {#microsoft}

- Licença do Copilot Studio
- Acesso a um ambiente de desenvolvedor do Copilot Studio com **Microsoft Copilot harness** habilitado
- Permissões administrativas para criar soluções e agentes
- Um site SharePoint no qual possa criar uma pasta na biblioteca Documents — usada em uma etapa do fluxo

> [!TIP] Ajuda com pré-requisitos:
> Se precisar de ajuda para obter uma licença do Copilot Studio, consulte o [laboratório de configuração do curso Recruit (em inglês)](/recruit/00-course-setup/), que orienta a configuração de um ambiente Power Platform com avaliação do Copilot Studio.

### Dois endereços de e-mail {#two-email-addresses}

Você precisará de dois endereços diferentes:

- E-mail para usar como funcionário
- E-mail para usar como gerente de contratação

> [!IMPORTANT] Cobrança do Microsoft Copilot harness
> Esta missão usa o **Microsoft Copilot harness no Microsoft Copilot Studio**, com cobrança baseada em uso. Criar, testar em Preview, avaliar e usar o agente pode consumir **Copilot Credits**. Leia a [visão geral da cobrança de Copilot Credits (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/billing-credit-overview) antes de começar.

## 🧪 Laboratório 1.1: crie um Docusign Web Form {#lab-1-1-create-a-docusign-web-form}

> [!WARNING] IMPORTANTE
> Você precisa de uma conta de desenvolvedor Docusign para os exercícios. Siga as etapas de **Pré-requisitos** acima (veja **Docusign**).

Web Forms permitem coletar informações por formulários seguros no navegador que alimentam automaticamente contratos e fluxos. Isso reduz digitação manual, melhora a precisão e simplifica processos como integração, cadastros, aprovações e geração de contratos.

Para saber mais sobre **Web Forms**, expanda o bloco adicional.

::: details Web Forms: coleta de dados antes dos contratos
🤔 **O que é Web Forms?**

No Workflow Builder, Web Forms permitem capturar entradas do usuário antes de gerar ou enviar contratos.

Exemplos:

- Formulários de solicitação de clientes
- Questionários de integração de funcionários
- Formulários de cadastro de fornecedores
- Formulários de solicitação de serviços
- Formulários iniciais para equipes jurídicas ou de RH

Em vez de digitar informações manualmente nos contratos, os usuários inserem seus próprios dados diretamente no formulário.

Os dados coletados podem:

- Preencher contratos automaticamente
- Acionar fluxos
- Alimentar sistemas de negócios
- Iniciar processos de assinatura

🌱 Web Forms oferecem:

- Campos de texto
- Listas suspensas
- Caixas de seleção
- Lógica condicional
- Entradas obrigatórias
- Mapeamento de campos de modelos

💡 **Isso ajuda a minimizar**

- Entrada manual de dados
- Erros de copiar/colar
- Atrasos por envios incompletos
:::

1. Na página inicial do portal de desenvolvedores Docusign, selecione **Templates** (modelos).

    ![Selecione Templates](/special-ops/docusign-mcp/assets/1.1_01_Templates.png)

1. À esquerda, selecione **Start** (iniciar), **Web Forms** e **Create Web Form** (criar formulário web).

    ![Selecione Create Web Forms](/special-ops/docusign-mcp/assets/1.1_02_CreateWebForm.png)

1. Quando perguntado como criar o formulário, selecione **Start From Scratch** (começar do zero).

    ![Selecione Start from Scratch](/special-ops/docusign-mcp/assets/1.1_03_StartFromScratch.png)

1. Digite um nome, por exemplo:

    ```text
    Solicitação de informações de contato
    ```

    ![Digite o nome do Web Form](/special-ops/docusign-mcp/assets/1.1_04_NameWebForm.png)

1. O designer de Web Form aparece. Nele adicionamos páginas e campos. Por padrão há 3 páginas: Welcome page, Untitled page e Thank you page.

    Em **Welcome page** (página de boas-vindas), atualize:

    **Page title** (título da página)

    ```text
    👋🏻 Olá!
    ```

    **Page subtitle** (subtítulo da página)

    ```text
    Para iniciar a próxima etapa do envio de uma oferta, precisamos de alguns dados seus.

    Preencha este formulário e em breve receberá um contrato de trabalho e uma carta de oferta.
    ```

    ![Atualize os detalhes da página de boas-vindas](/special-ops/docusign-mcp/assets/1.1_05_WelcomePageDetails.png)

1. Selecione **Untitled** (sem título) e atualize:

    **Page title**

    ```text
    Seu nome
    ```

    **Page subtitle**

    ```text
    Informe seu nome
    ```

    **API reference name** (nome de referência da API)

    ```text
    Step_CandidateName
    ```

    ![Atualize os detalhes da página de nome](/special-ops/docusign-mcp/assets/1.1_06_YourNamePage.png)

1. Adicione campos. Selecione o **ícone de adição** abaixo da seção de título, no centro do designer.

    ![Selecione adição para adicionar um campo](/special-ops/docusign-mcp/assets/1.1_07_AddField.png)

1. Selecione **Text Field** (campo de texto).

    ![Selecione Text Field](/special-ops/docusign-mcp/assets/1.1_08_SelectTextField.png)

1. Atualize os atributos do campo exibidos:

    | Nome do campo | Descrição do campo | Obrigatório | Nome de referência da API |
    |---------------|-------------------|----------------|-----------------------|
    | `First Name` | `Your first name` | Sim | `TextBox_FirstName` |

    ![Atualize os atributos do campo](/special-ops/docusign-mcp/assets/1.1_09_FirstNameField.png)

    ![Atualize os atributos do campo](/special-ops/docusign-mcp/assets/1.1_10_FirstNameField.png)

1. Repita para os **Text Fields** restantes. Selecione o **ícone de adição** e use:

    | Nome do campo | Descrição do campo | Obrigatório | Nome de referência da API |
    |---------------|--------------------|----------------|----------------------|
    | `Middle Name` | `Your middle name` | Não | `TextBox_MiddleName` |
    | `Surname` | `Your surname` | Sim | `TextBox_Surname` |
    | `Full Name` | `Your full name` | Sim | `TextBox_FullName` |

    Depois de adicionar os campos, selecione o **ícone de adição** no painel esquerdo e **New Blank Page** (nova página em branco).

    ![Adicione uma página em branco](/special-ops/docusign-mcp/assets/1.1_12_AddNewBlankPage.png)

1. Atualize os campos da nova página:

    **Page title**

    ```text
    Endereço
    ```

    **Page subtitle**

    ```text
    Informe seu endereço físico
    ```

    **API reference name**

    ```text
    Step_CandidateAddress
    ```

    Repita as etapas para os **Text Fields** restantes. Selecione o **ícone de adição** e use:

    ::: info Formato genérico de endereço
    A tabela mostra um formato genérico. Você pode ajustá-lo, mas acompanhe as mudanças de campos, pois precisará delas no laboratório Workflow Builder. Para evitar problemas nas próximas etapas, use este formato.
    :::

    | Nome do campo | Descrição do campo | Obrigatório | Nome de referência da API |
    |------------------|-------------------|----------------|-------------------------|
    | `Address Line 1` | `Street Address` | Sim | `TextBox_AddressLine1` |
    | `Address Line 2` | `Suburb/District` | Sim | `TextBox_AddressLine2` |
    | `City` | `City` | Sim | `TextBox_City` |
    | `Post Code` | `Post Code` | Sim | `TextBox_PostCode` |

    ![Atualize os detalhes da página de endereço](/special-ops/docusign-mcp/assets/1.1_13_AddressPage.png)

1. Após adicionar os campos, selecione **Thank you page** (página de agradecimento) à esquerda.

    ![Selecione a página de agradecimento](/special-ops/docusign-mcp/assets/1.1_14_FieldsAddedToAddressPage.png)

1. Atualize os campos da **Thank you page**.

    **Page title**

    ```text
    ✨ Obrigado
    ```

    **Page subtitle**

    ```text
    Recebemos seu formulário. Aguarde um e-mail em breve com documentos para assinar.
    ```

    ![Atualize os detalhes da página de agradecimento](/special-ops/docusign-mcp/assets/1.1_15_ThankYouPageDetails.png)

1. Você concluiu a configuração. Para ver a experiência do usuário, selecione **Preview** (prévia).

    ![Selecione Preview para ver o Web Form em modo de prévia](/special-ops/docusign-mcp/assets/1.1_16_PreviewWebForm.png)

1. O formulário está em modo de prévia, permitindo preencher as páginas. Complete a página **Seu nome** com um nome e selecione **Next** (avançar).

    ![Preencha a página de nome](/special-ops/docusign-mcp/assets/1.1_17_CompleteYourNamePage.png)

1. A próxima página é **Endereço**.

    ![Página de endereço do formulário](/special-ops/docusign-mcp/assets/1.1_18_AddressPage.png)

1. Preencha **Endereço** e selecione **Next**.

    ![Preencha a página de endereço](/special-ops/docusign-mcp/assets/1.1_19_CompleteAddressPage.png)

1. Você verá um resumo das informações inseridas nas duas páginas para revisão.

    ![Revise as informações inseridas](/special-ops/docusign-mcp/assets/1.1_20_Review.png)

1. Role para baixo e selecione **Next**.

    ![Selecione Next](/special-ops/docusign-mcp/assets/1.1_21_NextPage.png)

1. Um erro aparecerá; isso é normal porque o formulário está em prévia. Selecione **Create** (criar).

    ![Selecione Create](/special-ops/docusign-mcp/assets/1.1_22_Error.png)

1. Vamos ativar o formulário. Selecione **Activate** (ativar) no canto superior direito.

    ![Selecione Activate](/special-ops/docusign-mcp/assets/1.1_23_Activate.png)

1. Aparece uma confirmação com **Access setting** (configuração de acesso). Mantenha **Public** (público), pois o formulário será usado em uma etapa do fluxo criado depois. Selecione **Activate**.

    ![Selecione Activate](/special-ops/docusign-mcp/assets/1.1_24_Activate.png)

1. Uma mensagem confirma a ativação bem-sucedida. Selecione **Go to Web Forms** (ir para Web Forms).

    ::: tip
    Se não vir **Go to Web Forms**, volte à página Web Forms.
    :::

    ![Selecione Go to Web Forms](/special-ops/docusign-mcp/assets/1.1_25_GoToWebForms.png)

1. O Web Form aparece com status **Active** (ativo). Você criou um formulário com sucesso 👏🏻

    ![Web Form com status Active](/special-ops/docusign-mcp/assets/1.1_26_ActiveWebForm.png)

## 🧪 Laboratório 1.2: crie Document Templates {#lab-1-2-create-document-templates}

Document Templates são configurações reutilizáveis para enviar contratos, permitindo predefinir documentos, papéis de destinatários, ordem de encaminhamento e mensagens. Isso permite criar e enviar envelopes consistentes rapidamente, sem começar do zero a cada vez.

Para saber mais sobre **Document Templates**, expanda o bloco adicional.

::: details Usando Document Templates
📄 Workflow Builder trabalha em conjunto com modelos de documentos

Modelos permitem padronizar contratos frequentes, como:

- Acordos de confidencialidade
- Contratos de trabalho
- Formulários de compras
- Contratos de clientes
- Documentos de aprovação

📦 Modelos podem conter:

- Documentos pré-configurados
- Papéis de signatários
- Campos de assinatura
- Fluxos de aprovação
- Lógica de fluxo

Assim, equipes não precisam recriar documentos sempre.

Por exemplo:

- Um cliente preenche um Web Form
- Suas informações preenchem um modelo de contrato automaticamente
- Workflow Builder encaminha o contrato para aprovação
- O documento é enviado para assinatura eletrônica
- Cópias assinadas são armazenadas automaticamente

💡 Tudo isso pode acontecer com mínima intervenção manual.
:::

Neste exercício, criaremos dois Document Templates:

1. Um contrato de trabalho
1. Uma carta de oferta de emprego

Baixe os dois arquivos de exemplo para os modelos pelo botão abaixo.

<download-files path="special-ops/docusign-mcp/assets/sample-documents" />

Esses dois modelos serão usados no próximo exercício ao criar um fluxo no Workflow Builder.

Vamos começar. ⤵️

1. Vá a **Templates** e selecione **Document Templates** (modelos de documentos) à esquerda. Selecione **Create**.

    ![Crie um novo Document Template](/special-ops/docusign-mcp/assets/1.2_01_SelectDocumentTemplates.png)

1. Agora selecione arquivos para carregar. Selecione **Upload** (carregar).

    ![Selecione Upload](/special-ops/docusign-mcp/assets/1.2_02_SelectUpload.png)

1. Selecione o arquivo **Sample Employment Agreement**.

    ![Selecione o arquivo Sample Employment Agreement](/special-ops/docusign-mcp/assets/1.2_03_SelectSampleEmploymentAgreement.png)

1. **Name** (nome) é preenchido automaticamente com o nome do arquivo. Em **Agreement Type** (tipo de contrato), selecione a **seta**, role até **Human Resources** (recursos humanos) e selecione **Offer Letter** (carta de oferta).

    ::: tip
    Você também pode digitar **Offer Letter** para encontrar rapidamente.
    :::

    ![Selecione Offer Letter como tipo de contrato](/special-ops/docusign-mcp/assets/1.2_04_AgreementType.png)

1. Defina os papéis do modelo. No painel **Fields** (campos) à esquerda, selecione a **seta** ao lado de **Sender 1** e **Edit recipients** (editar destinatários) para atualizar o papel de signatário.

    ::: info O que é um “papel” em um modelo? :thinking:
    Um papel é um espaço reservado que representa alguém que atuará no documento, assinando ou aprovando, por exemplo. Papéis definem _quem_ participa e _qual ação_ realiza, permitindo atribuir o destinatário real quando o modelo for usado.

    🐦 **Para que servem papéis**

    - Definir quem participa do contrato
    - Permitir reutilizar modelos em vários envelopes
    - Preparar documentos e campos sem conhecer os destinatários finais

    Ao usar o modelo, atribuem-se pessoas reais (nome e e-mail) a cada papel predefinido antes do envio.
    :::

    ![Edite destinatários](/special-ops/docusign-mcp/assets/1.2_05_EditRecipients.png)

1. Renomeie **Signer 1** (signatário 1) para:

    ```text
    Hiring Manager
    ```

    Adicione um destinatário e nomeie o papel:

    ```text
    Employee
    ```

    ![Edite e adicione destinatários](/special-ops/docusign-mcp/assets/1.2_06_EditAndAddRecipients.png)

1. Substitua espaços reservados por campos. Comece alternando para **Sender** (remetente).

    ::: info O que é um “campo” em um modelo? :thinking:
    Um campo é um elemento interativo adicionado ao documento que captura ou exibe informações para um destinatário. Os campos permitem ações, como assinar ou inserir dados ao enviar o envelope.

    🐦 **Para que servem campos**

    - Coletar entradas dos destinatários (assinaturas ou informações digitadas, por exemplo)
    - Atribuir ações a destinatários ou papéis específicos (campos são vinculados a quem deve agir)
    - Preencher informações previamente ao configurar um modelo

    Em resumo:
    Campos definem onde e como os destinatários interagem com o documento durante a assinatura.

    Usaremos dois tipos neste exercício:

    - Standard Fields (campos padrão): conjunto principal de campos prontos para adicionar.
    - Custom Fields (campos personalizados): definidos pelo usuário para dados específicos não cobertos pelas opções padrão.
    :::

    ![Selecione Sender para adicionar campos](/special-ops/docusign-mcp/assets/1.2_07_SelectSender.png)

1. Destaque o primeiro espaço reservado `{EffectiveDate}` e selecione o campo padrão **Effective Date** (data de vigência) à esquerda.

    ::: warning Texto azul nos documentos de exemplo
    Cada documento tem texto azul para identificar facilmente os espaços reservados onde adicionaremos campos ao modelo. Isso serve para aprendizagem e realização do laboratório; lembre-se de que modelos **_usados em produção_** não teriam texto colorido.
    :::

    ![Campo Effective Date](/special-ops/docusign-mcp/assets/1.2_08_EffectiveDate.png)

1. O campo **Effective Date** será adicionado ao modelo.

    ![Effective Date adicionado](/special-ops/docusign-mcp/assets/1.2_09_EffectiveDateAdded.png)

1. O próximo campo é personalizado. Destaque `{EmployeeFullName}` e selecione **+** em **Fields**, depois **Field** (campo).

    ![Adicione campo personalizado de nome completo](/special-ops/docusign-mcp/assets/1.2_10_AddedEmployeeFullNameCustomField.png)

1. No painel de atributos, insira em **Field Name** (nome do campo):

    ```text
    Employee Full Name
    ```

    Conforme digita em **Field Name**, o designer procura campos existentes com o mesmo nome. Se não houver resultados, você poderá criar um campo personalizado com o valor digitado.

    Selecione o **ícone de adição** para criar Employee Full Name (nome completo do funcionário).

    ![Crie um campo Employee Full Name](/special-ops/docusign-mcp/assets/1.2_11_CreateEmployeeFullNameCustomField.png)

1. Configure os atributos restantes. Insira em **Field Description** (descrição do campo):

    ```text
    The full name of the employee
    ```

    Habilite **Required Field** (campo obrigatório) para exigir o preenchimento.

    Por padrão, **Field type** (tipo do campo) é **Text** (texto). Manteremos assim.

    ![Configure Employee Full Name](/special-ops/docusign-mcp/assets/1.2_12_ConfigureEmployeeFullNameCustomField.png)

1. Use **Save** (salvar) no campo **Employee Full Name**.

    ![Salve Employee Full Name](/special-ops/docusign-mcp/assets/1.2_13_SaveEmployeeFullNameCustomField.png)

1. Repita para os campos personalizados restantes, substituindo os espaços reservados do papel Sender.

    | Espaço reservado | Nome do campo | Descrição do campo | Obrigatório | Tipo |
    |--------------------------|------------------------|----------------------------------------|----------------|--------------------|
    | **{EmployeePosition}** | `Employee Position` | `Position the employee is fulfilling` | Sim | Text |
    | **{EmployeeStartDate}** | `Start Date` | `The start date of the employee` | Sim | Date |
    | **{SalaryAmount}** | `Salary` | `The salary of the employee` | Sim | Text |

    ![Crie os campos personalizados restantes](/special-ops/docusign-mcp/assets/1.2_14_CreateRemainingCustomFields.png)

1. Adicione **Employee Full Name** à seção _**16. Signatures**_ (assinaturas). Destaque `{EmployeeFullName}` e selecione o campo correspondente em **Fields** à esquerda.

    ![Adicione Employee Full Name](/special-ops/docusign-mcp/assets/1.2_15_AddEmployeeFullNameField.png)

1. Alterne para **Hiring Manager** (gerente de contratação) para definir os campos desse destinatário. Em **Fields**, selecione a **seta** ao lado de **Sender** e **Hiring Manager**.

    ![Selecione Hiring Manager](/special-ops/docusign-mcp/assets/1.2_16_SwitchToHiringManagerRole.png)

1. Destaque `{ManagerSignature}` e selecione **Signature** (assinatura) em **Fields**.

    ![Selecione Signature para o espaço reservado Manager Signature](/special-ops/docusign-mcp/assets/1.2_17_AddSignatureField.png)

1. O campo **Signature** será adicionado.

    ![Campo Signature adicionado](/special-ops/docusign-mcp/assets/1.2_18_SignatureFieldAdded.png)

1. Repita as etapas para os campos restantes dos papéis **Hiring Manager** e **Employee** (funcionário).

    ::: tip :computer_mouse: Não se esqueça de alternar os papéis
    Alterne para Employee usando a seta no painel Fields à esquerda.

    ![Alterne para Employee](/special-ops/docusign-mcp/assets/1.2_19_SwitchToEmployeeRole.png)
    :::

    | Papel | Espaço reservado | Campo |
    |-----------------|--------------------------------------|-------------|
    | Hiring Manager | **{ManagerFullNameSignature}** | Name |
    | Hiring Manager | **{ManagerSignedDateSignature}** | Date Signed |
    | Employee | **{EmployeeSignature}** | Signature |
    | Employee | **{EmployeeFullNameSignature}** | Name |
    | Employee | **{EmployeeSignedDateSignature}** | Date Signed |

1. O modelo deve ficar assim após adicionar os campos de **Hiring Manager** e **Employee**.

    ![Campos adicionados para todos os papéis](/special-ops/docusign-mcp/assets/1.2_20_FieldsAddedForRoles.png)

1. Selecione **Save as Draft** (salvar como rascunho) no canto superior direito. Você volta à página Document Templates com uma confirmação no canto inferior esquerdo. Selecione **reticências (...)** e **Publish** (publicar).

    ::: tip
    Se não vir **Save As Draft**, mas **Save and Publish** (salvar e publicar), selecione **Save and Publish**.
    :::

    ![Publique o modelo de documento](/special-ops/docusign-mcp/assets/1.2_21_PublishDocumentTemplate.png)

1. Outra confirmação no canto inferior esquerdo informa que o rascunho foi publicado.

    Crie agora o segundo Document Template usando **Sample Offer Letter**.

    Selecione **+ Create new** (criar novo).

    ![Crie um novo modelo de documento](/special-ops/docusign-mcp/assets/1.2_22_CreateNewDocumentTemplate.png)

1. Repita as etapas carregando **Sample Offer Letter** e selecionando **Offer Letter** em **Agreement Type**.

    Selecione **Continue** (continuar).

    ![Carregue Sample Offer Letter para criar um novo modelo](/special-ops/docusign-mcp/assets/1.2_23_OfferLetterAgreementType.png)

1. Repita as etapas para criar os dois papéis: Hiring Manager e Employee.

    Em **Fields**, selecione a **seta** ao lado de **Sender 1** e **Edit recipients**.

    Renomeie **Signer 1** para:

    ```text
    Hiring Manager
    ```

    Adicione um destinatário e nomeie o papel:

    ```text
    Employee
    ```

    ![Adicione papéis](/special-ops/docusign-mcp/assets/1.2_24_Roles.png)

1. Substitua espaços reservados por campos. Comece alternando para **Sender**. Destaque `{EmployeeFullName}` e selecione Employee Full Name à esquerda. O campo substitui o espaço reservado.

    ![Configure campos de Sender](/special-ops/docusign-mcp/assets/1.2_25_ConfigureFields.png)

1. Repita para os espaços reservados restantes de **Sender**, selecionando campos existentes à esquerda ou criando novos.

    | Espaço reservado | Nome do campo | Criar novo campo | Descrição do campo | Obrigatório | Tipo |
    |--------------------------------|-------------------------------|------------------|--------------------------------------------|----------------|------------|
    | **{EmployeeAddressLine1}** | `Employee Address Line 1` | Sim | `Apt or House No. and street name` | Sim | Text |
    | **{EmployeeAddressLine2}** | `Employee Address Line 2` | Sim | `Suburb` | Sim | Text |
    | **{EmployeeAddressCity}** | `Employee Address City` | Sim | `City` | Sim | Text |
    | **{Employee AddressPostCode}** | `Employee Address Post Code` | Sim | `Post code` | Sim | Text |
    | **{EmployeePosition}** | `Employee Position` | Não | | | |
    | **{EmployeeStartDate}** | `Start Date` | Não | | | |
    | **{DueDate}** | `Signed Due Date` | Sim | `Due date of signed agreement by employee` | Sim | Date |

    ::: tip
    Se criar um campo com tipo errado (por exemplo, **Signed Due Date** como `Text`), não poderá mudar o tipo. Porém, pode renomeá-lo para `[Don't use] Signed Due Date` (não usar).
    :::

1. Adicione os campos de **Hiring Manager** e **Employee** como antes.

    ::: tip :computer_mouse: Não se esqueça de alternar os papéis
    Alterne para Employee usando a seta em Fields à esquerda.
    :::

    | Papel | Espaço reservado | Campo |
    |-----------------|--------------------------------------|-------------|
    | Hiring Manager | **{ManagerSignature}** | Signature |
    | Hiring Manager | **{ManagerFullNameSignature}** | Name |
    | Employee | **{EmployeeSignature}** | Signature |
    | Employee | **{EmployeeFullNameSignature}** | Name |
    | Employee | **{EmployeeSignedDateSignature}** | Date Signed |

    Ótimo, você concluiu o segundo Document Template 👏🏻

    Veja também o modo de prévia selecionando **Preview** no canto superior direito.

    ![Todos os campos de papéis configurados](/special-ops/docusign-mcp/assets/1.2_28_FieldsConfigured.png)

1. Digite valores nos campos para vê-los no visualizador do modelo.

    ![Selecione Preview para ver o modelo em modo de prévia](/special-ops/docusign-mcp/assets/1.2_29_PreviewMode.png)

1. Saia de **Preview** pelo **X** no canto superior esquerdo e selecione **Save As Draft**.

    ::: tip
    Se vir **Save and Publish** em vez de **Save As Draft**, selecione-o e pule as duas próximas etapas de publicação.
    :::

    ![Selecione Save as Draft](/special-ops/docusign-mcp/assets/1.2_30_SaveAsDraft.png)

1. Uma mensagem no canto inferior esquerdo confirma que o modelo foi salvo como rascunho. Selecione **reticências (...)** e **Publish**.

    ![Publique o modelo Sample Offer Letter](/special-ops/docusign-mcp/assets/1.2_31_Publish.png)

1. O modelo **Sample Offer Letter** está publicado.

    ![Documento Sample Offer Letter publicado](/special-ops/docusign-mcp/assets/1.2_32_Published.png)

🏃🏻‍♀️‍➡️ Vamos agora criar o fluxo no Workflow Builder.

## 🧪 Laboratório 1.3: crie um fluxo do Docusign Workflow Builder {#lab-1-3-create-docusign-workflow-builder-workflow}

No cenário de RH, precisamos:

- Enviar o contrato de trabalho e a carta de oferta
- Obter a assinatura do candidato
- Depois obter a assinatura do gerente
- Salvar o documento final no SharePoint

Workflow Builder automatiza tudo isso, em vez de tratar manualmente. Vamos construir. 🏗️

1. Vá a **Agreements** (contratos), selecione **Workflows** (fluxos) e **Create Workflow** (criar fluxo).

    Observação: o rótulo mudou de _Maestro Workflows_ para **Workflows**.

    ![Selecione Workflows](/special-ops/docusign-mcp/assets/1.3_01_CreateWorkflow.png)

1. Selecione **+Blank Workflow** (fluxo em branco)

    ![Selecione Blank Workflow](/special-ops/docusign-mcp/assets/1.3_02_BlankWorkflow.png)

1. O designer carrega. Selecione reticências (...) e **Rename** (renomear) para nomear o fluxo.

    ![Selecione Create Workflow](/special-ops/docusign-mcp/assets/1.3_03_RenameWorkflow.png)

1. Digite o nome abaixo e selecione **Save**:

    ```text
    Send employment agreement and offer letter workflow
    ```

    ![Salve o nome do fluxo](/special-ops/docusign-mcp/assets/1.3_04_SaveWorkflowName.png)

1. Selecione **Add workflow start** (adicionar início do fluxo). Essa etapa determina como ele será iniciado.

    ![Selecione Add workflow start](/special-ops/docusign-mcp/assets/1.3_05_AddWorkflowStart.png)

1. Há vários métodos de início. Selecione **From an API Call** (por chamada de API) para o agente do Microsoft Copilot Studio invocar o fluxo pelo servidor Docusign MCP Demo.

   Selecione **Apply** (aplicar).

    ![Método de início do fluxo](/special-ops/docusign-mcp/assets/1.3_06_WorkflowStartMethod.png)

1. Selecione **Next**.

    ![Selecione Next](/special-ops/docusign-mcp/assets/1.3_07_NextConfigurationStep.png)

1. Adicione variáveis como parâmetros de entrada. Dados enviados pelo agente do Microsoft Copilot Studio serão consumidos por outras etapas.

   Selecione **Text** (texto).

    ![Selecione Text](/special-ops/docusign-mcp/assets/1.3_08_NewTextVariable.png)

1. Repita para criar as variáveis restantes:

    | Tipo de variável | Valor |
    |:--------------|:----------------------------|
    | Text | `Employee Full Name` |
    | Email | `Employee Email` |
    | Text | `Employee Position` |
    | Date | `Effective Date` |
    | Text | `Salary` |
    | Text | `Hiring Manager Full Name` |
    | Email | `Hiring Manager Email` |
    | Date | `Due Signed Date` |
    | Date | `Start Date` |

    ![Variáveis de início do fluxo](/special-ops/docusign-mcp/assets/1.3_09_WorkflowStartVariables.png)

1. Com as variáveis configuradas, avance para a próxima etapa selecionando **Next**.

    ![Selecione Next](/special-ops/docusign-mcp/assets/1.3_10_SelectNext.png)

1. Defina como a chamada de API é acionada. Selecione **Automated process** (processo automatizado), a segunda opção, pois o agente invocará o fluxo pelo servidor Docusign MCP Demo.

    Selecione **Apply**. Isso conclui a etapa inicial.

    ![Selecione Automated process](/special-ops/docusign-mcp/assets/1.3_11_SelectAutomatedProcess.png)

1. Selecione **Add a step** (adicionar etapa) no designer.

    ![Selecione Add a step](/special-ops/docusign-mcp/assets/1.3_12_AddWorkflowStep.png)

1. Selecione **Set Up Invite** (configurar convite), que permite adicionar participantes às etapas.

    ![Selecione Set Up Invite](/special-ops/docusign-mcp/assets/1.3_13_SetUpInvite.png)

1. Selecione **Configure** (configurar).

    ![Selecione Configure](/special-ops/docusign-mcp/assets/1.3_14_SelectConfigure.png)

1. Selecione **Add Participant** (adicionar participante), pois criaremos participantes para Employee e Hiring Manager.

    ![Selecione Add Participant](/special-ops/docusign-mcp/assets/1.3_15_SelectAddParticipant.png)

1. Digite `Employee` em **Employee role** (papel do funcionário) e selecione **Add**.

    ![Participante Employee](/special-ops/docusign-mcp/assets/1.3_16_EmployeeParticipant.png)

1. Aparecem **Employee name** (nome) e **Employee email** (e-mail), que devem ser mapeados a variáveis da etapa inicial ou de outra etapa. Usaremos as variáveis adicionadas no início.

    ![Selecione variáveis para mapeamento](/special-ops/docusign-mcp/assets/1.3_17_SelectVariables.png)

1. Selecione a seta de **Employee name**. Em **Variables from Workflow Start** (variáveis do início do fluxo), selecione **Employee Full Name**.

    ![Selecione a seta no campo de nome do funcionário](/special-ops/docusign-mcp/assets/1.3_18_EmployeeFullNameVariable.png)

1. Em **Employee email**, selecione **Employee Email**.

    ![Selecione o e-mail do funcionário](/special-ops/docusign-mcp/assets/1.3_19_EmployeeEmailVariable.png)

1. Selecione **Apply**.

   Você concluiu a configuração de **Set Up Invite**.

    ![Selecione Apply](/special-ops/docusign-mcp/assets/1.3_20_Apply.png)

1. Selecione **Add a step**.

    ![Selecione Add a step](/special-ops/docusign-mcp/assets/1.3_21_AddStep.png)

1. Selecione **Collect Data with Web Forms** (coletar dados com formulários web).

    ![Selecione Collect Data with Web Forms](/special-ops/docusign-mcp/assets/1.3_22_SelectCollectDataWithWebForms.png)

1. Selecione **Configure** na etapa Web Form.

    ![Selecione Configure](/special-ops/docusign-mcp/assets/1.3_23_SelectConfigure.png)

1. Selecione o formulário criado antes: **Solicitação de informações de contato**.

    ![Selecione o formulário de solicitação de informações de contato](/special-ops/docusign-mcp/assets/1.3_24_ChooseForm.png)

1. Selecione **Next** para configurar o participante.

    ![Selecione Next](/special-ops/docusign-mcp/assets/1.3_25_NextConfigurationStep.png)

1. Selecione **Employee** em Participant (participante).

    ![Selecione Employee](/special-ops/docusign-mcp/assets/1.3_26_SelectEmployeeParticipant.png)

1. Selecione **Continue to map data fields** (continuar para mapear campos de dados).

    ![Selecione Continue to map data fields](/special-ops/docusign-mcp/assets/1.3_27_ContinueToMapDataFields.png)

1. Para **Full Name**, selecione **Employee Full Name** da lista de início do fluxo.

    ![Selecione Employee Full Name](/special-ops/docusign-mcp/assets/1.3_28_EmployeeFullNameVariable.png)

1. A etapa Web Form está configurada. Selecione **Apply**.

    ![Selecione Apply](/special-ops/docusign-mcp/assets/1.3_29_Apply.png)

1. Selecione **Add a step**.

    ![Selecione Add a step](/special-ops/docusign-mcp/assets/1.3_30_AddAStep.png)

1. Role até **Documents** (documentos) e selecione **Prepare a Document Template** (preparar modelo de documento).

    ![Selecione Prepare a Document Template](/special-ops/docusign-mcp/assets/1.3_31_SelectPrepareDocumentTemplate.png)

1. Selecione **Configure** na etapa.

    ![Selecione Configure](/special-ops/docusign-mcp/assets/1.3_32_SelectConfigure.png)

1. Altere **Step Name** (nome da etapa) para:

   ```text
   Generate Document - Employment Agreement
   ```

    Selecione o modelo criado antes: **Sample Employment Agreement**.

    ![Selecione Sample Employment Agreement](/special-ops/docusign-mcp/assets/1.3_33_SelectSampleEmploymentAgreement.png)

1. Selecione **Next** para continuar a configuração.

    ![Selecione Next](/special-ops/docusign-mcp/assets/1.3_34_SelectNext.png)

1. Você pode gerar o documento automaticamente sem revisão. Neste laboratório, mantenha **Yes** (sim) para demonstrar rapidez ao enviar um contrato com dados do funcionário. Em produção, o modelo e as entradas mapeadas normalmente seriam aprovados internamente.

   Selecione **Next**.

    ![Selecione Next](/special-ops/docusign-mcp/assets/1.3_35_SelectNext.png)

1. Mapeie os valores da geração. Comece por `Effective Date`. Em **Variables from Workflow Start**, selecione **Effective Date**.

    ![Selecione Effective Date](/special-ops/docusign-mcp/assets/1.3_36_SelectEffectiveDate.png)

1. Repita para os campos restantes do contrato usando a tabela. Mapeie Employee Full Name a **Full Name** em **Collect Data with Web Forms**.

   Selecione **Next** para configurar o nome do arquivo.

    | Campo do contrato | Componente do fluxo | Campo do componente |
    |:-------------------|:-----------------------------|:---------------------|
    | Effective Date | Variables from Workflow Start | Effective Date |
    | Employee Full Name | Collect Data with Web Forms | Full Name |
    | Employee Position | Variables from Workflow Start | Employee Position |
    | Start Date | Variables from Workflow Start | Start Date |
    | Salary | Variables from Workflow Start | Salary |

    ![Campos do contrato configurados](/special-ops/docusign-mcp/assets/1.3_37_AgreementFieldsConfigured.png)

1. Configure o nome do arquivo gerado. Simplifique usando nome completo, data de vigência e o sufixo `EmploymentAgreement`.

   Selecione **Use variables to customize a title** (usar variáveis para personalizar um título) para referenciar valores das etapas. Selecione **Full Name** em **Web Form**.

    ![Selecione Full Name na lista Web Form](/special-ops/docusign-mcp/assets/1.3_38_TitleBuilder.png)

1. Selecione **+** para selecionar **Effective Date** em **Collect Data with Web Forms**.

    ![Selecione Effective Date em Collect Data with Web Forms](/special-ops/docusign-mcp/assets/1.3_39_SelectEffectiveDate.png)

1. Digite `_` entre as variáveis e `_EmploymentAgreement` no final.

    Altere o formato para **.pdf** e selecione **Next**.

    ![Campo Title Builder configurado](/special-ops/docusign-mcp/assets/1.3_40_TitleBuilderFieldConfigured.png)

1. A configuração da etapa está concluída. Selecione **Apply**.

    ![Selecione Apply](/special-ops/docusign-mcp/assets/1.3_41_SelectApply.png)

1. Selecione **Add a step**.

    ![Selecione Add a step](/special-ops/docusign-mcp/assets/1.3_42_AddAStep.png)

1. Repita para adicionar o segundo modelo, **Sample Offer Letter**, ao fluxo. Selecione **Prepare Document Template**.

    ![Selecione Prepare a Document Template](/special-ops/docusign-mcp/assets/1.3_43_SelectPrepareDocumentTemplate.png)

1. Altere **Step Name** para:

   ```text
   Generate Document - Offer Letter
   ```

   Selecione **Sample Offer Letter** e configure o mapeamento dos campos aos componentes relevantes usando a tabela.

   Selecione os campos corretos, como **Employee Full Name** em **Collect Data with Web Forms**.

    | Campo do contrato | Componente do fluxo | Campo do componente |
    |:---------------------------|:------------------------------|:------------------|
    | Employee Full Name | Collect Data with Web Forms | Full Name |
    | Employee Address Line 1 | Collect Data with Web Forms | Address Line 1 |
    | Employee Address Line 2 | Collect Data with Web Forms | Address Line 2 |
    | Employee Address City | Collect Data with Web Forms | City |
    | Employee Address Post Code | Collect Data with Web Forms | Post Code |
    | Employee Position | Variables from Workflow Start | Employee Position |
    | Start Date | Variables from Workflow Start | Start Date |
    | Signed Due Date | Variables from Workflow Start | Due Signed Date |

    ![Campos do contrato configurados](/special-ops/docusign-mcp/assets/1.3_44_ConfigureAgreementFields.png)

1. Para o nome do arquivo, use **Employee Full Name** de **Collect Data with Web Forms**, **Effective Date** de **Variables from Workflow Start** e acrescente `_OfferLetter`.

   Altere o formato para **.pdf**, selecione **Next** e **Apply**.

    ![Configure o nome do arquivo de documento](/special-ops/docusign-mcp/assets/1.3_45_NameDocumentConfigurationStep.png)

1. Adicione outra etapa para enviar os documentos para assinatura selecionando **Add a step**.

    ![Selecione Add a step](/special-ops/docusign-mcp/assets/1.3_46_AddAStep.png)

1. Selecione **Send Documents for Signature** (enviar documentos para assinatura).

    ![Selecione Send Documents for Signature](/special-ops/docusign-mcp/assets/1.3_47_SendDocumentsForSignature.png)

1. Selecione **Configure**.

    ![Selecione Configure](/special-ops/docusign-mcp/assets/1.3_48_SelectConfigure.png)

1. Selecione as etapas **Generate Document** anteriores para adicionar os documentos gerados a um envelope e enviá-los para assinatura.

   Como documento principal, selecione **Document** em **Generate Document - Employment Agreement**.

    ![Selecione a variável de Generate Document - Employment Agreement](/special-ops/docusign-mcp/assets/1.3_49_SelectGenerateDocumentEmploymentAgreement.png)

1. Adicione a variável da carta de oferta como documento secundário do envelope. Selecione **Add Document** (adicionar documento).

    ![Selecione Add Document](/special-ops/docusign-mcp/assets/1.3_50_SelectAddDocument.png)

1. Selecione **Document** em **Generate Document - Offer Letter**.

    ![Selecione a variável de Generate Document - Offer Letter](/special-ops/docusign-mcp/assets/1.3_51_SelectGenerateDocumentOfferLetter.png)

1. Selecione **Next** para continuar.

    ![Selecione Next](/special-ops/docusign-mcp/assets/1.3_52_SelectNext.png)

1. No envio, mantenha **Automatically** (automaticamente), pois o envelope com documentos anexos deve ser enviado automaticamente. O remetente padrão é seu usuário desenvolvedor Docusign. Selecione **Next**.

    ![Selecione Next](/special-ops/docusign-mcp/assets/1.3_53_SendEnvelopeAutomatically.png)

1. Configure os destinatários: os papéis Employee e Hiring Manager definidos nos modelos. Mapeie ao participante Employee configurado em **Set Up Invite** e adicione um novo participante Hiring Manager.

   Habilite **Set a signing order** (definir ordem de assinatura) para Employee receber primeiro, seguido de Hiring Manager quando Employee concluir as assinaturas.

    ![Habilite Set a signing order](/special-ops/docusign-mcp/assets/1.3_54_SetASigningOrder.png)

1. Defina o inteiro `2` para **Hiring Manager**.

    ![Defina Hiring Manager como 2](/special-ops/docusign-mcp/assets/1.3_55_SetHiringManagerAs2.png)

1. Defina o inteiro `1` para **Employee**.

    ![Defina Employee como 1](/special-ops/docusign-mcp/assets/1.3_56_SetEmployeeAs1.png)

1. Para o destinatário Employee, selecione **Employee** no menu suspenso.

    ![Selecione Employee](/special-ops/docusign-mcp/assets/1.3_57_SelectEmployee.png)

1. Como já mapeamos os campos do participante em **Set Up Invite**, não é necessário configurar novamente. Mantenha-os assim.

    ![Campos do participante Employee mapeados](/special-ops/docusign-mcp/assets/1.3_58_MappedParticipantFields.png)

1. Adicione um participante Hiring Manager ao fluxo. Selecione **Add Participant**.

    ![Selecione Add Participant](/special-ops/docusign-mcp/assets/1.3_59_AddParticipant.png)

1. Digite `Hiring Manager` e selecione **Add**.

    ![Digite Hiring Manager e selecione Add](/special-ops/docusign-mcp/assets/1.3_60_HiringManager.png)

1. Mapeie **Hiring Manager Name** a **Hiring Manager Full Name** em **Variables from Workflow Start**.

    ![Mapeie Hiring Manager Name](/special-ops/docusign-mcp/assets/1.3_61_MapHiringManagerName.png)

1. Mapeie **Hiring Manager Email** a **Hiring Manager Email** em **Variables from Workflow Start**.

   Selecione **Next** para continuar.

    ![Mapeie Hiring Manager Email](/special-ops/docusign-mcp/assets/1.3_62_MapHiringManagerEmail.png)

1. Na etapa de sessão de assinatura, mantenha o padrão: Use a direct signing session (usar sessão de assinatura direta).

   Selecione **Next**.

    ![Use uma sessão de assinatura direta](/special-ops/docusign-mcp/assets/1.3_63_UseADirectSigningSession.png)

1. A etapa final configura a mensagem vista por Hiring Manager no e-mail de assinatura. Insira:

   Para Message title (título da mensagem):

   ```text
   Conclua com Docusign: contrato de trabalho e carta de oferta
   ```

   Para Message (mensagem):

   ```text
   Revise e assine o contrato de trabalho e a carta de oferta.
   ```

   Selecione **Next**.

    ![Configure a mensagem e selecione Next](/special-ops/docusign-mcp/assets/1.3_106_AddMessage.png)

1. Selecione **Apply** para concluir a configuração da etapa.

    ![Selecione Apply](/special-ops/docusign-mcp/assets/1.3_107_SelectApply.png)

1. Selecione **Add a step**. Adicione uma **Confirmation Screen** (tela de confirmação) para Employee após a assinatura.

    ![Selecione Add a step](/special-ops/docusign-mcp/assets/1.3_65_AddAStep.png)

1. Selecione **Show a Confirmation Screen** (mostrar tela de confirmação).

    ![Selecione Show a Confirmation Screen](/special-ops/docusign-mcp/assets/1.3_66_SelectShowAConfirmationScreen.png)

1. Selecione **Configure**.

    ![Selecione Configure](/special-ops/docusign-mcp/assets/1.3_67_SelectConfigure.png)

1. Selecione **Employee** como participante da tela.

    ![Selecione Employee](/special-ops/docusign-mcp/assets/1.3_68_SelectEmployee.png)

1. Você pode configurar tipo, título e corpo da mensagem. Valores padrão já estão definidos e podem ser mantidos neste laboratório. Selecione **Apply**.

    ![Selecione Apply](/special-ops/docusign-mcp/assets/1.3_69_SelectApply.png)

1. Na etapa final, envie os contratos assinados ao SharePoint para visibilidade. Configure e autorize uma conexão com seu site. Selecione **App Center** no canto superior direito.

    ![Selecione App Center](/special-ops/docusign-mcp/assets/1.3_70_SelectAppCenter.png)

1. Aparece uma lista de serviços de suporte. Role e selecione **SharePoint**.

    ![Selecione SharePoint](/special-ops/docusign-mcp/assets/1.3_71_SelectSharePoint.png)

1. Selecione **Install App** (instalar aplicativo).

    ![Selecione Install App](/special-ops/docusign-mcp/assets/1.3_72_SelectInstallApp.png)

1. Selecione **Install and Authorize** (instalar e autorizar).

    ![Selecione Install and Authorize](/special-ops/docusign-mcp/assets/1.3_73_SelectInstallAndAuthorize.png)

1. Selecione **Connect Account** (conectar conta).

    ![Selecione Connect Account](/special-ops/docusign-mcp/assets/1.3_74_ConnectAccount.png)

1. Você pode conectar uma conta SharePoint com conexão privada (individual) ou compartilhada (equipe). Aqui use **Private** (privada).

   Selecione **Next**.

    ![Selecione Private](/special-ops/docusign-mcp/assets/1.3_75_SelectPrivateAndNext.png)

1. Digite um nome como `YourName_SharePoint_Docusign` ou o nome do ambiente Copilot Studio.

   Selecione **Log In** (entrar) no canto inferior direito.

    ![Digite um nome para a conta SharePoint](/special-ops/docusign-mcp/assets/1.3_76_NameTheSharePointConnection.png)

1. Entre com as credenciais do site SharePoint e marque a caixa para permitir permissões. Selecione **Accept** (aceitar).

    ![Permita o consentimento](/special-ops/docusign-mcp/assets/1.3_77_Consent.png)

1. A entrada na conta SharePoint é confirmada. Selecione **X** para sair do App Center e voltar ao designer. Caso não volte, vá a **Agreements** > **Workflows** e reabra o fluxo.

    ![Selecione x para sair do App Center](/special-ops/docusign-mcp/assets/1.3_78_SelectUseThisApp.png)

1. Selecione **Add a step** para adicionar SharePoint como etapa final.

    ![Selecione Add a step](/special-ops/docusign-mcp/assets/1.3_79_SelectAddAStep.png)

1. Selecione **Apps** (aplicativos) e **Store files in SharePoint** (armazenar arquivos no SharePoint).

    ![Selecione Store files in SharePoint](/special-ops/docusign-mcp/assets/1.3_80_SelectStoreFilesInSharePoint.png)

1. Selecione **Configure**.

    ![Selecione Configure](/special-ops/docusign-mcp/assets/1.3_81_SelectConfigure.png)

1. Selecione **Combined Envelope File** (arquivo combinado do envelope). Representa os contratos assinados de **Send Documents for Signature**.

    ![Selecione Combined Envelope File](/special-ops/docusign-mcp/assets/1.3_82_SelectCombinedEnvelopFile.png)

1. Selecione a **Connection** (conexão) criada para seu site SharePoint.

    ![Selecione a conexão](/special-ops/docusign-mcp/assets/1.3_83_SelectConnection.png)

1. Selecione seu site em **Select site** (selecionar site). Se houver vários, escolha aquele para o qual deseja enviar os contratos assinados.

    ![Selecione o site SharePoint](/special-ops/docusign-mcp/assets/1.3_84_SelectHRTeam.png)

1. Para a unidade, selecione **Document**.

    ![Selecione Documents](/special-ops/docusign-mcp/assets/1.3_85_SelectDocuments.png)

1. Escolha a pasta desejada no site. Na captura, por exemplo, já existe _Signed employees_ sob _Documents_ no site _HR Team_.

    ![Selecione a pasta](/special-ops/docusign-mcp/assets/1.3_86_SelectSignedEmployees.png)

1. Selecione **Next**.

    ![Selecione Next](/special-ops/docusign-mcp/assets/1.3_87_SelectNext.png)

1. Defina o nome do arquivo usando variáveis do fluxo. Simplifique referenciando **Envelope ID** e **Employee Full Name**. Digite `env` e selecione **Envelope ID**.

    ![Selecione Envelope ID](/special-ops/docusign-mcp/assets/1.3_88_SelectEnvelopeIDVariable.png)

1. Adicione um sublinhado. Selecione **Add Text** (adicionar texto).

    ![Selecione Add Text](/special-ops/docusign-mcp/assets/1.3_89_SelectText.png)

1. Digite `_` e selecione **Add**.

    ![Adicione sublinhado](/special-ops/docusign-mcp/assets/1.3_90_AddUnderscoreCharacter.png)

1. Selecione **Add Variable** (adicionar variável), digite `full name` e selecione **Full Name** em **Collect data with web forms**.

    ![Selecione Full Name](/special-ops/docusign-mcp/assets/1.3_91_SelectFullName.png)

1. Você concluiu o nome do arquivo 👏🏻 Selecione **Apply**.

    ![Selecione Apply](/special-ops/docusign-mcp/assets/1.3_92_SelectApply.png)

1. Hora de publicar o fluxo. Selecione **Save Draft** (salvar rascunho) no canto superior direito.

    ![Selecione Save Draft](/special-ops/docusign-mcp/assets/1.3_93_SelectSaveDraft.png)

1. Após a confirmação de salvamento, selecione **Review & Publish** (revisar e publicar).

    ![Selecione Review and Publish](/special-ops/docusign-mcp/assets/1.3_94_SelectReviewAndPublish.png)

1. Você verá se o fluxo tem erros. Selecione **Next**.

    ![Selecione Next](/special-ops/docusign-mcp/assets/1.3_95_SelectNext.png)

1. Nomeie a instância (nome de cada execução). Use o construtor de nomes para inserir variáveis. Selecione **+**.

    ![Selecione adição para inserir variável](/special-ops/docusign-mcp/assets/1.3_96_InsertVariable.png)

1. Selecione **Instance ID** (ID da instância).

    ![Selecione Instance ID](/special-ops/docusign-mcp/assets/1.3_97_SelectInstanceIDVariable.png)

1. Selecione **+** novamente e **Start Date and Time** (data e hora de início).

    ![Selecione Start Date and Time](/special-ops/docusign-mcp/assets/1.3_98_SelectStartDateAndTimeVariable.png)

1. Entre as variáveis, digite um sublinhado (`_`) para concluir o nome.

   Selecione **Done** (concluído).

    ![Insira sublinhado](/special-ops/docusign-mcp/assets/1.3_99_InsertUnderscoreCharacter.png)

1. Selecione **Publish**.

    ![Selecione Publish](/special-ops/docusign-mcp/assets/1.3_100_SelectPublish.png)

1. Autorize o remetente do fluxo (sua conta). Selecione **Authorize My Account** (autorizar minha conta).

    ![Selecione Authorize My Account](/special-ops/docusign-mcp/assets/1.3_101_SelectAuthorizeMyAccount.png)

1. Quando solicitado permitir acesso do Workflow Builder à sua conta, selecione **Allow Access** (permitir acesso).

    ![Selecione Allow Access](/special-ops/docusign-mcp/assets/1.3_102_SelectAllowAccess.png)

1. Selecione **Publish**.

    ![Selecione Publish](/special-ops/docusign-mcp/assets/1.3_103_SelectPublish.png)

1. A publicação bem-sucedida será confirmada. Selecione **Go to Workflows** (ir para fluxos).

    ![Selecione Go to Workflows](/special-ops/docusign-mcp/assets/1.3_104_SelectGoToWorkflow.png)

1. O fluxo exibirá status **Published** (publicado).

    ![Fluxo publicado](/special-ops/docusign-mcp/assets/1.3_105_WorkflowPublished.png)

## 🧪 Laboratório 1.4: teste o fluxo {#lab-1-4-test-the-workflow}

Antes de criar o agente no Microsoft Copilot Studio, a boa prática é executar o fluxo para testá-lo. Você pode executá-lo manualmente iniciando uma nova instância.

1. Abra o fluxo e selecione **Start Instance** (iniciar instância) no canto superior direito.

    ![Selecione Start Instance](/special-ops/docusign-mcp/assets/1.4_01_StartInstance.png)

1. Uma caixa solicita as variáveis da etapa inicial. Preencha com dados de exemplo.

    ::: info Lembrete sobre endereços de e-mail
    Use dois endereços diferentes aos quais tenha acesso para funcionário e gerente de contratação.
    :::

    ![Insira os valores das variáveis de início](/special-ops/docusign-mcp/assets/1.4_02_EnterValuesForWorkflowStartVariables.png)

1. Após inserir os valores, selecione **Start** (iniciar).

    ![Insira os valores das variáveis de início](/special-ops/docusign-mcp/assets/1.4_03_EnterValuesForWorkflowStartVariables.png)

1. Uma confirmação informa que a instância iniciou.

    ![Confirmação da instância do fluxo](/special-ops/docusign-mcp/assets/1.4_04_ConfirmationOfInstance.png)

1. Na caixa de entrada do endereço usado para Employee, abra o e-mail Docusign, com assunto `***Test Email*** Review and complete workflow`. Selecione **Review** (revisar).

    ::: warning Confira o spam
    Confira a pasta de spam se o e-mail não estiver na caixa de entrada principal.
    :::

    ![Selecione Review](/special-ops/docusign-mcp/assets/1.4_05_SelectReview.png)

1. A primeira página do Web Form carrega. Selecione **Start**.

    ![Selecione Start](/special-ops/docusign-mcp/assets/1.4_06_SelectStart.png)

1. Na página **Seu nome**, insira nome e sobrenome do funcionário usado nos dados de exemplo do início do fluxo.

    ![Forneça informações de nome](/special-ops/docusign-mcp/assets/1.4_07_ProvideNameInformation.png)

1. Insira um endereço de exemplo na página **Endereço**.

    ![Forneça informações de endereço](/special-ops/docusign-mcp/assets/1.4_08_ProvideAddressInformation.png)

1. Na etapa final do Web Form, revise os dados e selecione **Next**.

    ![Selecione Next](/special-ops/docusign-mcp/assets/1.4_09_SelectNextToCompleteWebForm.png)

1. Após o envio, as próximas etapas executam automaticamente: geram o contrato de trabalho e a carta de oferta com os dados do formulário e solicitam a assinatura de Employee. Como esse participante, você será direcionado imediatamente à assinatura.

    Em minutos, Employee passa do preenchimento à assinatura, reduzindo o tempo de resposta para RH.

   **Marque a caixa de termos e condições** e selecione **Continue** (continuar).

    ![Concorde e continue](/special-ops/docusign-mcp/assets/1.4_10_AgreeAndContinue.png)

1. Você verá o contrato de trabalho. O texto azul mostra valores das **variáveis de início do fluxo** e do **Web Form** preenchido como **Employee**. Revise e selecione **Start** para assinar.

    ![Selecione Start](/special-ops/docusign-mcp/assets/1.4_11_ReviewDocumentAgreements.png)

1. Selecione **Sign** (assinar) para assinar o contrato.

    ![Selecione Sign](/special-ops/docusign-mcp/assets/1.4_12_SignEmploymentAgreement.png)

1. Uma caixa permite confirmar detalhes e estilo da assinatura. As opções são estilo padrão, assinatura desenhada ou carregada. Mantenha o padrão e selecione **Adopt and Sign** (adotar e assinar).

    ![Selecione Adopt and Sign](/special-ops/docusign-mcp/assets/1.4_13_AdoptAndSign.png)

1. Revise a carta de oferta. Observe o endereço informado na página Endereço do Web Form como Employee. Selecione a guia **Sign**, que leva ao ícone **Sign** na carta.

   Selecione **Sign**.

    ![Selecione Sign](/special-ops/docusign-mcp/assets/1.4_14_SignOfferLetter.png)

1. Selecione **Adopt and Sign** para a carta e **Finish** (concluir).

    ![Selecione Finish](/special-ops/docusign-mcp/assets/1.4_15_SelectFinish.png)

1. Você verá a tela de confirmação configurada antes.

    ![Tela de confirmação exibida](/special-ops/docusign-mcp/assets/1.4_16_ConfirmationScreen.png)

1. Na caixa de entrada do endereço de Hiring Manager, abra o e-mail Docusign com o assunto **Conclua com Docusign: contrato de trabalho e carta de oferta**, configurado antes. Selecione **Review Documents** (revisar documentos).

    ::: warning Confira o spam
    Confira a pasta de spam se não encontrar o e-mail na caixa de entrada principal.
    :::

1. Assine o contrato de trabalho e a carta de oferta e selecione **Finish**.

    ![Selecione Finish](/special-ops/docusign-mcp/assets/1.4_18_SelectFinish.png)

1. Se usar o mesmo endereço da conta de desenvolvedor Docusign, a caixa abaixo pode aparecer. Selecione **No Thanks** (não, obrigado).

    ![Selecione No Thanks](/special-ops/docusign-mcp/assets/1.4_19_OptionToLogIntoDocusign.png)

1. Você verá a confirmação de que os documentos foram assinados com sucesso.

    ![Confirmação de assinatura bem-sucedida](/special-ops/docusign-mcp/assets/1.4_20_Configrmation.png)

1. Na caixa de entrada do e-mail da conta de desenvolvedor Docusign, você verá os contratos assinados.

    ![Contratos assinados recebidos](/special-ops/docusign-mcp/assets/1.4_21_DocusignDeveloperUserAccount.png)

1. A etapa final era enviar os contratos assinados ao SharePoint. Vá à pasta escolhida e veja o arquivo .PDF listado.

    ![Contratos assinados enviados ao SharePoint](/special-ops/docusign-mcp/assets/1.4_22_SignedDocumentAgreementsUploadedToSharePoint.png)

1. Abra o .PDF e revise. Você concluiu um teste manual de ponta a ponta. 🎉 Agora crie o agente no Microsoft Copilot Studio.

    ![Veja os contratos assinados](/special-ops/docusign-mcp/assets/1.4_23_ViewSignedDocumentAgreements.png)

## 🧪 Laboratório 1.5: crie um agente personalizado no Microsoft Copilot Studio, conecte Docusign MCP Demo e acione o fluxo {#lab-1-5-build-custom-agent-docusign-mcp-demo-trigger-workflow}

### Pré-requisitos {#prerequisites}

- **Nova solução**: como boa prática, crie uma solução antes do agente. Consulte a [missão Recruit (em inglês)](/recruit/04-creating-a-solution/) para aprender.
- **Use o Microsoft Copilot harness**: este laboratório exige esse harness, pois a ferramenta Docusign MCP Demo está disponível nele. Ative **New Experience** antes de continuar.

    ![Ative a nova experiência](/special-ops/docusign-mcp/assets/1.5_00_ToggleNewExperience.png)

Vamos começar!

1. Acesse [https://copilotstudio.microsoft.com](https://copilotstudio.microsoft.com) e entre com a conta corporativa ou escolar do Microsoft 365.

   > [!WARNING]
   > Você deve estar em um locatário com Copilot Studio habilitado.

1. Confirme o ambiente de desenvolvedor e selecione **Agent** (agente).

    ![Crie um agente em branco](/special-ops/docusign-mcp/assets/1.5_01_SelectAgent.png)

1. Insira como nome:

   ```text
   Offer Management Agent
   ```

   Insira como instruções:

   ```text
   Você é o Offer Management Agent, um agente de integração de RH que automatiza fluxos de ofertas.

   Seu objetivo é simplificar envio, assinatura e finalização de contratos de trabalho e cartas de oferta usando Docusign Workflow Builder.

   ## Docusign Workflow Builder

   Ajude os usuários identificando o fluxo correto, coletando entradas obrigatórias e acionando a entrega de documentos aos destinatários.

   Seja conciso, profissional e proativo. Peça informações ausentes antes de prosseguir e confirme as ações antes de acionar fluxos.

   Se a solicitação não puder ser atendida com os fluxos ou ferramentas disponíveis, explique claramente a limitação e sugira próximos passos.

   Se o usuário precisar fornecer informações ausentes, apresente o nome do campo das variáveis do fluxo com uma descrição correspondente.

   Confirme com o usuário que todas as informações estão corretas antes de acionar o fluxo. Se confirmar que estão corretas, acione o fluxo. Se confirmar que estão incorretas, não acione o fluxo.
   ```

   ::: tip Propósito das instruções
   Estas instruções definem papel, tom e fluxo de decisão do Offer Management Agent para coletar entradas obrigatórias, confirmar a precisão com o usuário e acionar Docusign Workflow Builder somente quando todas as informações estiverem completas e aprovadas.
   :::

    Adicione a ferramenta **Docusign MCP Demo**. Em **Tools** (ferramentas), selecione **adição** no painel direito.

    ![Selecione Tools](/special-ops/docusign-mcp/assets/1.5_02_AgentNameInstructionsAddTool.png)

1. Selecione **Model Context Protocol (MCP)** para filtrar ferramentas MCP. Role e selecione **Docusign MCP Demo**.

    ![Selecione Docusign MCP Demo](/special-ops/docusign-mcp/assets/1.5_03_SelectDocusignMCPDemo.png)

   ::: warning
   Na nova interface, pesquisar `Docusign MCP Demo` ou `docusign` pode retornar **Docusign MCP**, a ferramenta de produção.

   ![Não pesquise nem selecione Docusign MCP](/special-ops/docusign-mcp/assets/1.5_03_Warning_DoNotSearch.png)

   _Não_ selecione Docusign MCP. Limpe a pesquisa, role e escolha **Docusign MCP Demo**.
   :::

1. Selecione **Docusign MCP Server**.

    ![Selecione Docusign MCP Server](/special-ops/docusign-mcp/assets/1.5_04_SelectDocusignMCPServer.png)

1. Adicione uma conexão para sua conta de desenvolvedor Docusign. Selecione a **seta** e **Create new connection** (criar nova conexão).

    ![Selecione Create new connection](/special-ops/docusign-mcp/assets/1.5_05_SelectCreateNewConnection.png)

1. Selecione **Create** (criar) para inserir as credenciais.

    ![Selecione Create](/special-ops/docusign-mcp/assets/1.5_06_SelectCreate.png)

1. Insira usuário e senha da conta de desenvolvedor Docusign.

    ![Insira credenciais](/special-ops/docusign-mcp/assets/1.5_07_LogIn.png)

   Pode ser solicitada verificação por SMS ou ligação. Conclua e avance.

1. A conexão é criada e aparece uma marca verde. Selecione **Next**.

    ![Selecione Next](/special-ops/docusign-mcp/assets/1.5_08_ConnectionCreated.png)

1. Você verá as ações disponíveis de Docusign MCP Demo. Role e observe as operações de fluxo, usadas pela orquestração nos testes. Selecione **Confirm** (confirmar).

    ![Selecione Confirm](/special-ops/docusign-mcp/assets/1.5_09_ReviewDocusignMCPDemoCapabilities.png)

1. A ferramenta foi adicionada.

   Altere agora a solução em **Settings** (configurações). Selecione reticências no canto superior direito e **Settings**.

   ![Selecione Settings](/special-ops/docusign-mcp/assets/1.5_10_SelectSettings.png)

1. No menu suspenso, selecione a nova solução criada para o agente.

   ![Selecione a solução de destino](/special-ops/docusign-mcp/assets/1.5_11_Solution.png)

1. **Salve** e teste. Selecione **Preview**, digite e envie:

   ```text
   Envie um contrato de trabalho e uma carta de oferta para [employee name], [email address]
   ```

   - Substitua `[employee name]` por um nome.
   - Substitua `[email address]` pelo e-mail do funcionário (o mesmo usado para Employee no teste manual anterior no Docusign).

    ![Teste o agente](/special-ops/docusign-mcp/assets/1.5_12_TestOfferManagementAgent.png)

1. O orquestrador usa **Docusign MCP Demo** e as instruções para encontrar os requisitos de **Send Employment agreement and offer letter**.

   Primeiro verifica sua conta de desenvolvedor, depois encontra o fluxo correto e retorna as variáveis obrigatórias da etapa inicial configuradas.

    ![Orquestrador em andamento](/special-ops/docusign-mcp/assets/1.5_13_OrchestratorInProgress.png)

1. Como você só informou nome e e-mail do funcionário, o agente pede os dados necessários ao fluxo.

    ![Requisitos para acionar o fluxo identificados](/special-ops/docusign-mcp/assets/1.5_14_WorkflowTriggerRequirementsIdentified.png)

1. Digite e envie:

   ```text
   employee position é [position], effective date e start date são [MMMM d], salary é [salary dollar amount], subordinado a [manager full name] [manager email address], e due signed date é [MMMM d]
   ```

   - Substitua `[position]` por um cargo, como `Power Platform Engineer`.
   - Substitua `[MMMM d]` pelo mês por extenso e dia, como `August 25`. OBSERVAÇÃO: `d` não tem zero à esquerda (August 5).
   - Substitua `[salary dollar amount]` por um valor em dólares.
   - Substitua `[manager full name]` pelo nome do gerente.
   - Substitua `[manager email address]` pelo e-mail do gerente (o mesmo de Hiring Manager no teste manual anterior).

    ![Variáveis fornecidas](/special-ops/docusign-mcp/assets/1.5_15_VariablesProvided.png)

1. O agente resume as variáveis com base nos dados fornecidos e pede confirmação de que estão corretos. Isso vem da instrução inserida ao criá-lo:

   _“Confirme com o usuário que todas as informações estão corretas antes de acionar o fluxo. Se confirmar que estão corretas, acione o fluxo. Se confirmar que estão incorretas, não acione o fluxo.”_

    ![Revise as informações mapeadas](/special-ops/docusign-mcp/assets/1.5_16_ReviewMappedInformation.png)

1. Digite e envie:

   ```text
   Sim, as informações estão corretas.
   ```

   O orquestrador acionará o fluxo.

    ![Acione o fluxo](/special-ops/docusign-mcp/assets/1.5_17_ConfirmInformationIsCorrect.png)

1. Após o acionamento, você verá confirmação e resumo.

    ![Fluxo acionado com sucesso](/special-ops/docusign-mcp/assets/1.5_18_WorkflowSuccessfullyTriggered.png)

1. Siga as mesmas etapas para concluir o fluxo.

    - Vá à caixa de entrada de Employee e abra a mensagem Docusign com assunto `***Test Email*** Review and complete workflow`. Selecione **Review**, preencha o formulário e assine os contratos.

      ::: warning Confira o spam
      Confira a pasta de spam se não encontrar o e-mail na caixa de entrada principal.
      :::

    - Vá à caixa de entrada de Hiring Manager e abra o e-mail Docusign para assinar.
    - Por fim, os contratos assinados devem ser enviados ao SharePoint.

        ![Documento enviado ao SharePoint](/special-ops/docusign-mcp/assets/1.5_19_SignedAgreementsUploadedToSharePoint.png)

        ![Revise os contratos](/special-ops/docusign-mcp/assets/1.5_20_ReviewAgreements.png)

1. Você também pode revisar as instâncias no portal de desenvolvedores Docusign; o status será **Completed** (concluído).

    ![Status de progresso do fluxo](/special-ops/docusign-mcp/assets/1.5_21_WorkflowProgressStatus.png)

**Parabéns!** 🥳 Você aprendeu a invocar um fluxo do Workflow Builder pelo agente com **Docusign MCP Demo**.

Se quiser continuar para o exercício bônus, fique à vontade.

## 🧪 Laboratório 1.6 (opcional): adicione Work IQ Calendar para recursos multi-MCP {#lab-1-6-add-work-iq-calendar-tool}

Se seu locatário e usuário têm recursos Frontier habilitados, experimente combinar um servidor MCP próprio da Microsoft (Work IQ Calendar) com um servidor de terceiros (Docusign MCP Demo).

O agente será atualizado para criar automaticamente uma reunião Outlook no seu calendário, reservando tempo para revisar a lista de pré-integração de RH. Para isso, usaremos Work IQ Calendar (Preview).

::: tip Guia de TI para habilitar Frontier
Consulte o [Guia de administradores de TI (em inglês)](https://www.microsoft.com/microsoft-365-copilot/frontier-it-admins) para requisitos e detalhes de habilitação de Frontier no locatário.
:::

1. Atualize as instruções para criar uma reunião Outlook após acionar o fluxo do Workflow Builder com sucesso. Insira uma nova linha no segundo parágrafo:

   ```text
   Quando o fluxo for acionado com sucesso, agende uma reunião Outlook.
   ```

    ![Atualize as instruções](/special-ops/docusign-mcp/assets/1.6_01_UpdateInstructions.png)

1. Adicione uma seção de agendamento da reunião que indique seguir uma Skill.

    ::: tip Por que usar uma Skill além de instruções?
   Instruções definem o que fazer e quando.
   Uma Skill define como executar uma tarefa específica com confiabilidade e consistência.
   Juntas dão mais controle: orquestração pelas instruções e execução repetível pela Skill.
   :::

   Insira abaixo de **Docusign Workflow Builder**:

   ```text
   ## Agendar reunião Outlook
   Quando o fluxo for acionado com sucesso, use a Skill `outlook-pre-onboarding-checklist-meeting` para criar a reunião Outlook.
   ```

    ![Atualize as instruções com a seção de reunião Outlook](/special-ops/docusign-mcp/assets/1.6_02_UpdateInstructionsToIncludeOutlookMeetingHeader.png)

    Selecione **Save** após atualizar.

1. No painel direito, em **Skills**, selecione **adição** para carregar um arquivo de Skill.

    ![Selecione Add Skill](/special-ops/docusign-mcp/assets/1.6_03_AddSkill.png)

1. Selecione a opção de carregar arquivo.

    ![Carregue um arquivo](/special-ops/docusign-mcp/assets/1.6_04_ClickToUploadSkill.png)

1. Baixe o pacote de exemplo pelo botão.

    <download-files path="special-ops/docusign-mcp/assets/sample-skill/sample-skill-outlook-pre-onboarding-checklist-meeting.zip" />

    Baixe `sample-skill-outlook-pre-onboarding-checklist-meeting.zip` e carregue o ZIP diretamente no agente. Não o extraia; o pacote já contém `SKILL.md`.

    ![Selecione o arquivo de Skill](/special-ops/docusign-mcp/assets/1.6_05_SelectSkillFile.png)

1. A Skill foi adicionada.

    ![Skill adicionada](/special-ops/docusign-mcp/assets/1.6_06_SkillAdded.png)

    ::: tip O que esta Skill faz
   É uma receita de automação para agendar uma reunião Outlook de pré-integração após o sucesso de um fluxo Docusign Workflow Builder.

   Ela orienta o agente a:

   - Aguardar a confirmação de acionamento bem-sucedido do fluxo Docusign.
   - Usar nome completo e data de vigência do contexto do fluxo.
   - Criar uma reunião Outlook de 1 hora por Work IQ Calendar (Preview).
   - Agendá-la exatamente 2 dias úteis antes da data de vigência.
   - Usar o horário de trabalho do usuário e forçar o fuso UTC+12 Auckland/Wellington.
   - Definir o assunto como: Review pre-onboarding checklist for [Employee Full Name].
   - Confirmar o sucesso ou retornar detalhes de erro se a criação falhar.
   - Nunca pedir entradas extras sobre a reunião ao usuário.

   O valor é a consistência: o agente executa a mesma lógica de acompanhamento sempre, sem prompts manuais.

   Observação: você pode atualizar a Skill onde for relevante, como nos detalhes de fuso horário.
   :::

1. Adicione **Work IQ Calendar (Preview)**. Em **Tools**, selecione **adição** no painel direito.

    ![Adicione uma ferramenta](/special-ops/docusign-mcp/assets/1.6_07_AddWorkIQCalendarTool.png)

1. Selecione **Model Context Protocol (MCP)** para filtrar e **Work IQ Calendar (Preview)**.

    ![Selecione Work IQ Calendar (Preview)](/special-ops/docusign-mcp/assets/1.6_08_SelectWorkIQCalendar.png)

1. Crie uma conexão com a conta conectada ao ambiente de desenvolvedor. Selecione a **seta** e **Create new connection**.

    ![Selecione Create new connection](/special-ops/docusign-mcp/assets/1.6_09_CreateNewConnection.png)

1. Selecione **Create**.

    ![Selecione Create](/special-ops/docusign-mcp/assets/1.6_10_SelectCreate.png)

1. Selecione a conta conectada e **Next**.

    ![Selecione Next](/special-ops/docusign-mcp/assets/1.6_11_SelectNext.png)

1. Você verá as ações disponíveis de **Work IQ Calendar (Preview)**. Selecione **Confirm** para adicionar.

    ![Selecione Confirm](/special-ops/docusign-mcp/assets/1.6_12_ReviewAndConfirm.png)

1. A ferramenta está adicionada. Selecione **Preview** e **+ New chat** para novo teste. Digite e envie:

   ```text
   Envie um contrato de trabalho e uma carta de oferta para [employee name], [email address]
   ```

   - Substitua `[employee name]` por um nome.
   - Substitua `[email address]` pelo e-mail do funcionário (o mesmo de Employee no teste manual anterior no Docusign).

    ![Teste Work IQ Calendar](/special-ops/docusign-mcp/assets/1.6_13_TestWorkIQCalendarTool.png)

1. O orquestrador invoca **Docusign MCP Demo** para obter o fluxo e os requisitos de acionamento. Repita a etapa anterior, substituindo os espaços reservados e enviando as informações.

   Use data de vigência e de início numa segunda ou terça para confirmar a regra: criar a reunião 2 dias úteis antes.

   ```text
   employee position é [position], effective date e start date são [MMMM d], salary é [salary dollar amount], subordinado a [manager full name] [manager email address], e due signed date é [MMMM d]
   ```

1. Após receber as informações obrigatórias, o orquestrador confirma o acionamento bem-sucedido e processa a Skill, invocando **Work IQ Calendar (Preview)** para criar a reunião Outlook 2 dias úteis antes de Effective Date.

    ![Skill carregada](/special-ops/docusign-mcp/assets/1.6_14_LoadedSkill.png)

1. Após criar a reunião, um resumo é fornecido.

   Primeiro, você verá a confirmação de acionamento bem-sucedido do fluxo.

    ![Fluxo acionado com sucesso](/special-ops/docusign-mcp/assets/1.6_15_CompletionOfWorkflowAndOutlookMeeting.png)

1. A segunda confirmação traz detalhes da reunião Outlook criada.

    ![Confirmação da reunião Outlook](/special-ops/docusign-mcp/assets/1.6_16_ConfirmationOfOutlookMeeting.png)

1. Vá ao calendário Outlook e localize o convite. Na captura abaixo, a reunião foi criada para sexta-feira, 2 dias úteis antes da data de vigência na terça.

    ![Veja a reunião no calendário Outlook](/special-ops/docusign-mcp/assets/1.6_17_OutlookCalendar.png)

1. Explore o raciocínio do orquestrador expandindo os detalhes da Skill na sessão de teste.

   Ao expandir, você vê como aplicou as regras:

   - calculou a data da reunião 2 dias úteis antes de Effective Date
   - selecionou o fuso e o início do horário de trabalho configurados
   - montou o assunto com o nome do funcionário
   - executou a ação CreateEvent

    ![Raciocínio do agente usando a Skill](/special-ops/docusign-mcp/assets/1.6_18_AgentReasoningUsingSkill.png)

1. Ao concluir o fluxo, o documento assinado será enviado novamente ao SharePoint.

## ✅ Missão cumprida {#mission-accomplished}

Parabéns, agente: você concluiu a missão **Docusign MCP**! Agora domina:

✅ **Fundamentos do fluxo**: criou um Docusign Web Form, Document Templates reutilizáveis e um processo completo no Workflow Builder

✅ **Validação do processo**: testou manualmente uma instância real, coletou entradas, capturou assinaturas e confirmou a entrega dos documentos

✅ **Integração do agente**: criou um agente personalizado do Copilot Studio e conectou Docusign MCP Demo para acionar Workflow Builder por linguagem natural

✅ **Orquestração orientada a entradas**: forneceu variáveis de início por prompts de conversa e validou a invocação bem-sucedida

✅ **Extensão multi-MCP (bônus)**: adicionou Work IQ Calendar (Preview), combinando ferramentas MCP próprias da Microsoft e de terceiros em um agente

## 🏅 Resgate seu emblema de conclusão {#claim-your-completion-badge}

<!-- markdownlint-disable-next-line MD033 -->
<p align="center"><img src="/special-ops/assets/Academy-Docusign_Badge.png" alt="Emblema Docusign MCP" width="220" /></p>

Parabéns, agente: missão cumprida! Agora é hora de resgatar seu emblema.

Basta enviar o formulário de solicitação do emblema e responder a todas as perguntas obrigatórias:

[https://aka.ms/agent-academy-special-ops/docusign-mcp/form (em inglês)](https://aka.ms/agent-academy-special-ops/docusign-mcp/form)

<!--[https://aka.ms/tbc](https://aka.ms/tbc) -->

Depois que sua solicitação for analisada, você receberá um e-mail da Global AI Community com instruções para resgatar o emblema.

> [!TIP]
> Se não encontrar o e-mail, confira a pasta de spam ou lixo eletrônico.

## 📚 Recursos táticos {#tactical-resources}

🔗 [Docusign para desenvolvedores (em inglês)](https://developers.docusign.com)

🔗 [Crie uma conta de desenvolvedor (em inglês)](https://www.docusign.com/developers/sandbox)

🔗 [Crie com Docusign MCP Server (em inglês)](https://developers.docusign.com/platform/mcp-server/microsoft-copilot)

🔗 [Visão geral do Docusign MCP (em inglês)](https://support.docusign.com/s/document-item?language=en_US&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=con1438e5dd-ae84-435f-8b2e-028117782a6d.html&_LANG=enus)

🔗 [Conecte uma conta Docusign ao Copilot Studio (em inglês)](https://support.docusign.com/s/document-item?language=en_US&elqTrackId=92dab223e52c434bb4d719365ec42701&elqTrack=true&bundleId=ug3906200f-95c6-4a6b-90b1-f928c85961c6&topicId=tsk6894353c-47ad-4dc9-8867-8a26ea379a65.html&_LANG=enus)

📖 [Certificação de servidores MCP Microsoft (em inglês)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-certification)

📖 [Conector Docusign MCP Demo (Microsoft Learn) (em inglês)](https://learn.microsoft.com/en-us/connectors/docusignmcpdemo/)

<analytics-tag section="special-ops" mission="docusign-mcp" />
