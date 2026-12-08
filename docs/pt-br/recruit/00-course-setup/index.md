---
prev:
  text: Visão geral do Recruit
  link: /pt-br/recruit
next:
  text: Introdução aos agentes
  link: /pt-br/recruit/01-introduction-to-agents
short-description: 'Configure seu ambiente de desenvolvimento, a avaliação do Copilot Studio e o site do SharePoint'
difficulty: 1
codename: OPERAÇÃO PRONTO PARA IMPLANTAR
time: 30
harness: standard
tags:
  - setup
products:
  - copilot-studio
  - sharepoint
  - microsoft-365
industries:
  - it
created-date: 2025-08-20
last-edited-date: 2026-08-06
---

# 🚨 Missão 00: configuração do curso {#mission-00-course-setup}

<mission-meta />

> [!NOTE]
> As capturas de tela e os arquivos de apoio permanecem em inglês. Use os controles conforme os rótulos fornecidos nas instruções.

## 🎯 Resumo da missão {#mission-brief}

Boas-vindas, Recruit. Antes de começar a criar seu primeiro agente de IA, você precisa preparar seu **ambiente de desenvolvimento pronto para o campo**.

Este resumo apresenta os sistemas, as credenciais de acesso e as etapas de configuração necessários para atuar com sucesso no ecossistema Microsoft 365.

> [!IMPORTANT] Esta missão usa a interface clássica do Copilot Studio
> As capturas de tela desta missão mostram o **harness padrão** do Copilot Studio. Se a interface estiver diferente, confira qual harness o agente usa e consulte o [guia para acessar agentes no harness padrão](https://learn.microsoft.com/pt-br/microsoft-copilot-studio/agents-experience/switch-experiences).

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. Como obter uma conta do Microsoft 365
1. Como obter acesso ao Microsoft Copilot Studio
1. Quando uma licença do Microsoft 365 Copilot é necessária para publicar em produção
1. Como criar um ambiente de desenvolvedor para o Copilot Studio
1. Como criar um site do SharePoint que as missões seguintes usarão como fonte de dados

> [!IMPORTANT]
> **Já tem acesso ao Microsoft 365, à Power Platform e ao Copilot Studio?**
> As etapas 1–4 abaixo orientam a criação de um **novo ambiente de avaliação do zero**. Se você já tem um tenant empresarial do Microsoft 365 com acesso à Power Platform e ao Copilot Studio, pode **ir diretamente para a [Etapa 5: criar um novo site do SharePoint](#step-5-create-new-sharepoint-site)**. As etapas 1–4 só são necessárias se você quiser configurar um ambiente de avaliação dedicado para testar esses recursos.

## 🔍 Pré-requisitos {#prerequisites}

Antes de começar, confira se você tem:

1. Um **endereço de e-mail corporativo ou escolar** (contas pessoais @outlook.com, @gmail.com etc. não são aceitas).
1. Acesso à internet e um navegador moderno (recomenda-se Edge, Chrome ou Firefox).  
1. Familiaridade básica com o Microsoft 365 (por exemplo, entrar nos aplicativos do Office ou no Teams).  
1. (Opcional) Um cartão de crédito ou uma forma de pagamento, se pretende comprar licenças pagas.

## 🧪 Configuração do ambiente de avaliação (etapas 1–4) {#trial-environment-setup-steps-14}

## Etapa 1: obter uma conta do Microsoft 365 {#step-1-get-a-microsoft-365-account}

O Copilot Studio faz parte do Microsoft 365, então você precisa de uma conta do Microsoft 365 para acessá-lo. Você pode usar uma conta existente ou seguir estas etapas para obter uma licença adequada:

**Adquira uma assinatura paga do Microsoft 365 Business:**

1. Acesse a [página de planos e preços do Microsoft 365 Business](https://www.microsoft.com/microsoft-365/business/microsoft-365-plans-and-pricing).
1. Selecione o plano Microsoft 365 Business Basic e depois **Try for free** (experimentar gratuitamente). Preencha o formulário guiado com suas informações de assinatura, conta e pagamento.

    ![Página de inscrição na avaliação do Microsoft 365 Business Basic](/recruit/00-course-setup/images/m365-freetrial.png)

1. Entre com sua nova conta após concluir a configuração.

> [!TIP]
> Se você pretende publicar agentes no Microsoft 365 Copilot Chat ou conectar dados organizacionais (SharePoint, OneDrive, Dataverse), é necessária uma licença do Microsoft 365 Copilot. Saiba mais sobre essa licença complementar na [página de planos do Microsoft 365 Copilot](https://www.microsoft.com/microsoft-365/copilot#plans).

## Etapa 2: iniciar uma avaliação do Copilot Studio {#step-2-start-a-copilot-studio-trial}

Depois de ter seu tenant do Microsoft 365, você precisa obter acesso ao Copilot Studio. Você pode obter uma avaliação gratuita de 30 dias seguindo estas etapas:

1. Acesse a [página de inscrição na avaliação do Copilot Studio](https://aka.ms/TryCopilotStudio).
1. Digite o endereço de e-mail da nova conta configurada na etapa anterior e selecione **Next** (avançar).

    ![Tela de boas-vindas da avaliação gratuita do Copilot Studio](/recruit/00-course-setup/images/mcs-trial-screen.png)

1. Confirme se o Copilot Studio reconhece sua conta e selecione **Sign in** (entrar).

    ![Entrada com conta Microsoft no Copilot Studio](/recruit/00-course-setup/images/mcs-trial-signin.png)

1. Selecione **Start free trial** (iniciar avaliação gratuita).

    ![Página para iniciar a avaliação gratuita do Copilot Studio](/recruit/00-course-setup/images/mcs-start-trial.png)

> [!INFO] Observações sobre a avaliação
>
> 1. A avaliação gratuita oferece **todos os recursos do Copilot Studio**.
> 1. Você receberá notificações por e-mail sobre o término da avaliação. É possível estender a avaliação em períodos de 30 dias (até 90 dias de execução de agentes).  
> 1. Se o administrador do tenant desabilitou a inscrição por autoatendimento, você verá um erro — entre em contato com o administrador do Microsoft 365 para reabilitá-la.

## Etapa 3: criar um novo ambiente de desenvolvedor {#step-3-create-new-developer-environment}

### Inscrever-se em um Power Apps Developer Plan {#sign-up-for-a-power-apps-developer-plan}

Usando o mesmo tenant do Microsoft 365 da Etapa 1, inscreva-se em um Power Apps Developer Plan para criar um ambiente de desenvolvimento gratuito no qual criar e testar com o Copilot Studio.

1. Inscreva-se no [site do Power Apps Developer Plan](https://aka.ms/PowerAppsDevPlan).

    - Digite seu endereço de e-mail
    - Marque a caixa de seleção
    - Selecione **Start free** (começar gratuitamente)

    ![Inscrição no Power Apps Developer Plan](/recruit/00-course-setup/images/0.3_01_SignUp.png)

1. Após se inscrever no Developer Plan, você será redirecionado ao [Power Apps](https://make.powerapps.com/). O ambiente usa seu nome, por exemplo, **Adele Vance's environment**. Se já existir um ambiente com esse nome, o novo ambiente de desenvolvedor será chamado **Adele Vance's (1)** environment.

    Use esse ambiente de desenvolvedor no Copilot Studio ao realizar os laboratórios.

> [!NOTE]
> Se você estiver usando uma conta existente do Microsoft 365 e não tiver criado uma na Etapa 1 — por exemplo, sua própria conta na organização em que trabalha —, o administrador de TI (ou equipe equivalente) que gerencia seu tenant/ambientes pode ter desativado a inscrição. Nesse caso, entre em contato com o administrador ou crie um tenant de teste conforme a Etapa 1.
>
> Se estiver usando um ambiente existente da sua organização, confira se ele **não** é um ambiente gerenciado. As restrições de ambientes gerenciados podem impedir que certos recursos — como adicionar fluxos do Power Automate como ferramentas de agente — funcionem corretamente.

## Etapa 4: habilitar a publicação com a avaliação do Copilot Studio {#step-4-enable-ability-to-publish-with-the-copilot-studio-trial}

A avaliação do Copilot Studio mudou recentemente e não permite publicar agentes por padrão. Para habilitar a publicação, você precisa adicionar a si mesmo à função Copilot Studio Authors no centro de administração da Power Platform.

Primeiro, você precisa de um grupo de segurança que inclua todas as pessoas que poderão publicar. Você associará esse grupo à função Copilot Studio Authors.

1. Acesse o [centro de administração do Microsoft 365](https://admin.cloud.microsoft).
1. Expanda a guia **Teams & groups** (equipes e grupos) e selecione **Active teams & groups** (equipes e grupos ativos)

    ![Equipes e grupos no centro de administração](/recruit/00-course-setup/images/admin-teams-groups.png)

1. Selecione a guia **Security groups** (grupos de segurança) e **Add a security group** (adicionar um grupo de segurança)

    ![Guia de grupos de segurança no centro de administração](/recruit/00-course-setup/images/admin-securitygroup-tab.png)

1. Dê ao grupo de segurança um nome como **AgentCreators** e selecione o botão **Next**.

    ![Inserção de um nome para o grupo de segurança](/recruit/00-course-setup/images/admin-securitygroup-name.png)

1. Verifique o nome e selecione **Create group** (criar grupo)

    ![Criação do grupo de segurança configurado](/recruit/00-course-setup/images/admin-creategroup.png)

1. Selecione o grupo de segurança recém-criado na lista

    ![Seleção do grupo de segurança recém-criado](/recruit/00-course-setup/images/admin-selectgroup.png)

1. Selecione a guia **members** (membros) e **view all and manage members** (exibir todos e gerenciar membros)

    ![Abertura dos membros do grupo de segurança](/recruit/00-course-setup/images/admin-viewmembers.png)

1. Selecione **add members** (adicionar membros)

    ![Adição de membros ao grupo de segurança](/recruit/00-course-setup/images/admin-addmember.png)

1. Selecione seu nome na lista e selecione **Add** (adicionar), depois **Add** novamente

    ![Seleção da sua conta como membro do grupo](/recruit/00-course-setup/images/admin-selectname.png)

1. Acesse o [centro de administração da Power Platform](https://admin.powerplatform.com).
1. Selecione a guia **manage** (gerenciar)

    ![Guia de gerenciamento no centro de administração da Power Platform](/recruit/00-course-setup/images/pp-admin-managetab.png)

1. Selecione a guia **tenant settings** (configurações do tenant)

    ![Configurações do tenant no centro de administração da Power Platform](/recruit/00-course-setup/images/pp-admin-tenantsettings.png)

1. Selecione a opção **Copilot Studio authors** (autores do Copilot Studio)

    ![Configurações de segurança dos autores do Copilot Studio](/recruit/00-course-setup/images/pp-authors.png)

1. Selecione **Edit** (editar, ícone de lápis) na configuração **Copilot Studio authors**.

    ![Edição das configurações de segurança dos autores do Copilot Studio](/recruit/00-course-setup/images/pp-pencil.png)

1. Selecione seu grupo de segurança na lista e selecione **Done** (concluído)

    ![Seleção do grupo de segurança para autores do Copilot Studio](/recruit/00-course-setup/images/pp-securitygroup.png)

1. Verifique se seu grupo de segurança está presente e selecione **Save** (salvar)

    ![Salvamento das configurações de segurança dos autores do Copilot Studio](/recruit/00-course-setup/images/pp-save.png)

## 🔧 Configuração obrigatória (para todos) {#required-setup-everyone}

As etapas a seguir são obrigatórias, independentemente de você usar uma avaliação ou um ambiente existente.

## Etapa 5: criar um novo site do SharePoint {#step-5-create-new-sharepoint-site}

É necessário criar um novo site do SharePoint, que será usado na [Missão 06](/pt-br/recruit/06-create-agent-from-conversation/) quando você adicionar uma fonte de conhecimento do SharePoint.

1. No [Power Apps](https://make.powerapps.com/) ou no [centro de administração do Microsoft 365](https://admin.cloud.microsoft), selecione **App launcher** (inicializador de aplicativos, ícone de grade) para abrir o menu de aplicativos e selecione **SharePoint**.

    ![Seleção do SharePoint no Power Apps](/recruit/00-course-setup/images/00-select-sharepoint-in-power-apps.png)

    ![Seleção do SharePoint no centro de administração do Microsoft 365](/recruit/00-course-setup/images/00-select-sharepoint-in-microsoft-365-admin-center.png)

1. Após o SharePoint carregar, selecione **Build** (criar) no menu de navegação esquerdo e **Site** para criar um novo site do SharePoint.

    ![Criação de um novo site do SharePoint](/recruit/00-course-setup/images/00-create-a-new-sharepoint-site.png)

1. Uma caixa de diálogo orienta a criação do site. Na opção **Team site** (site de equipe), selecione **IT help desk** (central de suporte de TI).

    ![Seleção do modelo de site IT help desk](/recruit/00-course-setup/images/00-select-it-help-desk-site-template.png)

1. Selecione **Use template** (usar modelo) para criar um novo site do SharePoint a partir do modelo IT help desk.

    ![Uso do modelo IT help desk](/recruit/00-course-setup/images/00-use-the-it-help-desk-template.png)

1. Insira os detalhes do site. Exemplo:

    | Campo            | Valor                        |
    | ---------------- | ---------------------------- |
    | Site name        | Contoso IT                   |
    | Site description | Copilot Studio Agent Academy |
    | Site address     | ContosoIT                    |

    Selecione **Create site** (criar site).

    ![Configuração dos detalhes do novo site do SharePoint](/recruit/00-course-setup/images/00-configure-the-new-sharepoint-site-details.png)

1. Após selecionar **Create site**, o SharePoint pode levar alguns segundos para concluir o provisionamento. Enquanto isso, você pode adicionar usuários opcionalmente, digitando endereços de e-mail no campo **Add members**.

    Quando aparecer a confirmação de que o site está pronto, selecione **Go to site** (ir para o site).

    ![Abertura do site do SharePoint recém-criado](/recruit/00-course-setup/images/00-open-the-newly-created-sharepoint-site.png)

1. Depois que a página inicial do site do SharePoint carregar, **copie** a URL do site.

1. Esse modelo fornece páginas com dados de exemplo sobre várias políticas de TI e duas listas de exemplo (Tickets e Devices).

### Usar a lista Devices do SharePoint {#use-devices-sharepoint-list}

Usaremos a lista **Devices** na Missão 07.

![Lista Devices](/recruit/00-course-setup/images/devices-list.png)

### Adicionar uma nova coluna {#add-new-column}

Na lista **Devices**, vá até o final das colunas e selecione **+ Add column** (adicionar coluna).

![Adição de coluna](/recruit/00-course-setup/images/add-column.png)

Escolha o tipo **hyperlink** (hiperlink), digite **Image** como nome da coluna e selecione **Add** (adicionar).

### Criar dados de exemplo na lista Devices do SharePoint {#create-sample-data-in-devices-sharepoint-list}

Você precisa preencher essa lista com pelo menos 4 itens de dados de exemplo e adicionar uma coluna extra à lista.  

Ao adicionar dados de exemplo, confira se os campos a seguir estão preenchidos:

- Device photo — use as imagens de dispositivos abaixo
- Title
- Status
- Manufacturer
- Model
- Asset Type
- Color
- Serial Number
- Purchase Date
- Purchase Price,
- Order #
- Image — use os links a seguir

<download-files path="recruit/00-course-setup/assets/device-images" label="Baixar imagens dos dispositivos" />

| Dispositivo | URL |
| ------ | --- |
| Surface Laptop 13 | [Imagem do Surface Laptop 13](https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/recruit/00-course-setup/images/device-images/Surface-Laptop-13.png) |
| Surface Laptop 15 | [Imagem do Surface Laptop 15](https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/recruit/00-course-setup/images/device-images/Surface-Laptop-15.png) |
| Surface Pro | [Imagem do Surface Pro](https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/recruit/00-course-setup/images/device-images/Surface-Pro-12.png) |
| Surface Studio | [Imagem do Surface Studio](https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/recruit/00-course-setup/images/device-images/Surface-Studio.png) |

## ✅ Missão concluída {#mission-complete}

Você concluiu com sucesso:

- **Ambiente de desenvolvimento**: configurou um ambiente de desenvolvedor do Microsoft 365
- **Acesso ao Copilot Studio**: ativou uma avaliação do Copilot Studio
- **Site do SharePoint**: criou um site para fundamentar agentes
- **Dados de dispositivos**: preencheu a lista Devices para uso nas próximas missões

Agora, continue na [Missão 01: introdução aos agentes](/pt-br/recruit/01-introduction-to-agents/).

## 📚 Recursos táticos {#tactical-resources}

- [Power Apps Developer Plan](https://learn.microsoft.com/power-platform/developer/plan)
- [Licenciamento do Copilot Studio](https://learn.microsoft.com/microsoft-copilot-studio/requirements-licensing-subscriptions)
- [Criar um site de equipe no SharePoint](https://support.microsoft.com/office/create-a-team-site-in-sharepoint-ef10c1e7-15f3-42a3-98aa-b5972711777d)

<analytics-tag section="recruit" mission="00-course-setup" />
