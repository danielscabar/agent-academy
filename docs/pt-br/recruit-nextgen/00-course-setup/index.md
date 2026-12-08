---
hide: false
preview: false
prev:
  text: Visão geral de Recruit
  link: /pt-br/recruit-nextgen
next:
  text: Introdução aos agentes
  link: /pt-br/recruit-nextgen/01-introduction-to-agents
short-description: 'Configure seu ambiente de desenvolvimento, a avaliação do Copilot Studio e o site do SharePoint'
difficulty: 1
codename: OPERAÇÃO PRONTO PARA IMPLANTAR
time: 30
harness: microsoft-copilot
credits: 0
tags:
  - setup
products:
  - copilot-studio
  - sharepoint
  - microsoft-365
industries:
  - it
created-date: 2026-08-05
last-edited-date: 2026-10-29
---

# 🚨 Missão 00: configuração do curso {#mission-00-course-setup}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos da interface (UI) permanecem em inglês e são explicados em português.

<mission-meta />

<mission-credits />

## 🎯 Resumo da missão {#mission-brief}

Boas-vindas à primeira missão do seu treinamento como agente do Copilot Studio.  
Antes de começar a criar seu primeiro agente de IA, você precisa estabelecer seu **ambiente de desenvolvimento pronto para o campo**.

Este resumo descreve os sistemas, as credenciais de acesso e as etapas de configuração necessárias para operar com sucesso no ecossistema Microsoft 365.

## 🔎 Objetivos {#objectives}

Sua missão inclui:

1. Obter uma conta do Microsoft 365  
1. Obter acesso ao Microsoft Copilot Studio  
1. (Opcional) Obter uma licença do Microsoft 365 Copilot para publicação em produção
1. Criar um ambiente de desenvolvedor como ambiente do Copilot Studio para criar seus projetos  
1. Criar um site do SharePoint para servir como fonte de dados nas próximas missões

> [!IMPORTANT]
> **Já tem acesso ao Microsoft 365, à Power Platform e ao Copilot Studio?**
> As etapas 1–4 abaixo orientam a criação de um **novo ambiente de avaliação do zero**. Se você já tem um locatário empresarial do Microsoft 365 com acesso à Power Platform e ao Copilot Studio, pode **ir diretamente para a [Etapa 5: criar um site do SharePoint](#step-5-create-new-sharepoint-site)**. As etapas 1–4 só são necessárias se você quiser configurar um ambiente de avaliação dedicado para testar esses recursos.

## 🔍 Pré-requisitos {#prerequisites}

Antes de começar, verifique se você tem:

1. Um **endereço de e-mail corporativo ou de estudante** (endereços pessoais @outlook.com, @gmail.com etc. não são aceitos).
1. Acesso à internet e um navegador moderno (recomendamos Edge, Chrome ou Firefox).  
1. Familiaridade básica com o Microsoft 365 (por exemplo, entrar nos aplicativos do Office ou no Teams).  
1. (Opcional) Um cartão de crédito ou método de cobrança se planeja comprar licenças pagas.

## 🧪 Configuração do ambiente de avaliação (etapas 1–4) {#trial-environment-setup-steps-14}

## Etapa 1: obter uma conta do Microsoft 365 {#step-1-get-a-microsoft-365-account}

O Copilot Studio faz parte do Microsoft 365, por isso você precisa de uma conta do Microsoft 365 para acessá-lo. Você pode usar uma conta existente ou seguir estas etapas para obter uma licença apropriada:

1. **Adquira uma assinatura paga do Microsoft 365 Business**  
   1. Acesse a [página de planos e preços do Microsoft 365 Business](https://www.microsoft.com/microsoft-365/business/microsoft-365-plans-and-pricing)
   1. A opção mais econômica para começar é o plano Microsoft 365 Business Basic. Selecione `Try for free` (experimentar gratuitamente) e siga o formulário guiado para preencher os detalhes da assinatura, da conta e as informações de pagamento.
    ![Página de inscrição no programa Microsoft 365 Developer](/recruit-nextgen/00-course-setup/images/00-microsoft-365-developer-program-signup-page.png)
   1. Depois de obter sua nova conta, entre nela.

> [!TIP]
> Se planeja publicar agentes no Microsoft 365 Copilot Chat ou conectar dados organizacionais (SharePoint, OneDrive, Dataverse), é necessária uma licença do Microsoft 365 Copilot. Essa é uma licença complementar; saiba mais [no site de licenciamento](https://www.microsoft.com/microsoft-365/copilot#plans)

## Etapa 2: iniciar uma avaliação do Copilot Studio {#step-2-start-a-copilot-studio-trial}

Depois de obter seu locatário Microsoft 365, você precisa acessar o Copilot Studio. Obtenha uma avaliação gratuita de 30 dias seguindo estas etapas:

1. Acesse [aka.ms/TryCopilotStudio](https://aka.ms/TryCopilotStudio).
1. Insira o endereço de e-mail da nova conta configurada na etapa anterior e selecione `Next` (avançar).  

    ![Tela de boas-vindas da avaliação gratuita do Copilot Studio](/recruit-nextgen/00-course-setup/images/00-copilot-studio-free-trial-welcome-screen.png)

1. Sua conta deve ser reconhecida. Selecione `Sign In` (entrar).

    ![Entrada com conta Microsoft no Copilot Studio](/recruit-nextgen/00-course-setup/images/00-microsoft-account-sign-in-for-copilot-studio.png)

1. Selecione `Start Free Trial` (iniciar avaliação gratuita).

    ![Página para iniciar a avaliação gratuita do Copilot Studio](/recruit-nextgen/00-course-setup/images/00-start-free-copilot-studio-trial-page.png)

> [!INFO] Observações sobre a avaliação
>
> 1. A avaliação gratuita oferece **todos os recursos do Copilot Studio**.
> 1. Você receberá notificações por e-mail sobre o término da avaliação. É possível prorrogá-la em incrementos de 30 dias (até 90 dias de execução de agentes).  
> 1. Se o administrador do locatário desabilitou a inscrição por autoatendimento, aparecerá um erro — entre em contato com o administrador do Microsoft 365 para reabilitá-la.

## Etapa 3: criar um ambiente de desenvolvedor {#step-3-create-new-developer-environment}

### Inscreva-se em um Power Apps Developer Plan {#sign-up-for-a-power-apps-developer-plan}

Usando o mesmo locatário Microsoft 365 da etapa 1, inscreva-se em um Power Apps Developer Plan para criar um ambiente de desenvolvimento gratuito para criar e testar com o Copilot Studio.

1. Inscreva-se no [site do Power Apps Developer Plan](https://aka.ms/PowerAppsDevPlan).

    - Insira seu endereço de e-mail
    - Marque a caixa de seleção
    - Selecione **Start free** (começar gratuitamente)

    ![Inscrição no Power Apps Developer Plan](/recruit-nextgen/00-course-setup/images/00-sign-up-for-power-apps-developer-plan.png)

1. Após a inscrição no Developer Plan, você será redirecionado ao [Power Apps](https://make.powerapps.com/). O ambiente usa seu nome, por exemplo, **Adele Vance's environment**. Se já existir um ambiente com esse nome, o novo ambiente de desenvolvedor se chamará **Adele Vance's (1)** environment.

    Use esse ambiente de desenvolvedor no Copilot Studio ao realizar os laboratórios.

> [!NOTE]
> Se você está usando uma conta existente do Microsoft 365 e não criou uma na etapa 1, por exemplo, sua conta na organização em que trabalha, a equipe de administração de TI (ou equivalente) que gerencia seu locatário/ambientes pode ter desativado a inscrição. Nesse caso, entre em contato com o administrador ou crie um locatário de teste conforme a etapa 1.
>
> Se estiver usando um ambiente existente da organização, verifique se ele **não** é um ambiente gerenciado. As restrições de ambientes gerenciados podem impedir o funcionamento correto de determinados recursos — como adicionar fluxos do Power Automate como ferramentas de agente.

## Etapa 4: habilitar a publicação com a avaliação do Copilot Studio {#step-4-enable-ability-to-publish-with-the-copilot-studio-trial}

A avaliação do Copilot Studio mudou recentemente e não permite publicar agentes por padrão. Para habilitar a publicação, você precisa se adicionar à função Copilot Studio Authors no centro de administração da Power Platform.

Primeiro, você precisa de um grupo de segurança que contenha todas as pessoas que poderão publicar. Esse grupo será associado à função Copilot Studio Authors.

1. Acesse [admin.cloud.microsoft](https://admin.cloud.microsoft)
1. Expanda a guia **Teams & groups** (equipes e grupos) e selecione **Active teams & groups** (equipes e grupos ativos)

    ![Equipes e grupos no centro de administração](/recruit-nextgen/00-course-setup/images/00-teams-and-groups-in-admin-center.png)

1. Selecione a guia **Security groups** (grupos de segurança) e **Add a security group** (adicionar um grupo de segurança)

    ![Guia de grupos de segurança no centro de administração](/recruit-nextgen/00-course-setup/images/00-security-groups-tab-in-admin-center.png)

1. Dê ao grupo de segurança um nome como **AgentCreators** e selecione o botão **Next** (avançar).

    ![Inserção de um nome para o grupo de segurança](/recruit-nextgen/00-course-setup/images/00-enter-a-name-for-security-group.png)

1. Verifique o nome e selecione **Create group** (criar grupo)

    ![Criação do grupo de segurança configurado](/recruit-nextgen/00-course-setup/images/00-create-the-configured-security-group.png)

1. Selecione na lista o grupo de segurança recém-criado

    ![Seleção do grupo de segurança recém-criado](/recruit-nextgen/00-course-setup/images/00-select-the-newly-created-security-group.png)

1. Selecione a guia **members** (membros) e **view all and manage members** (exibir todos e gerenciar membros)

    ![Abertura dos membros do grupo de segurança](/recruit-nextgen/00-course-setup/images/00-open-members-for-the-security-group.png)

1. Selecione **add members** (adicionar membros)

    ![Adição de membros ao grupo de segurança](/recruit-nextgen/00-course-setup/images/00-add-members-to-the-security-group.png)

1. Selecione seu nome na lista e selecione **Add** (adicionar), depois **Add** novamente

    ![Seleção da sua conta como membro do grupo](/recruit-nextgen/00-course-setup/images/00-select-your-account-as-group-member.png)

1. Acesse **admin.powerplatform.com**
1. Selecione a guia **manage** (gerenciar)

    ![Guia de gerenciamento no centro de administração da Power Platform](/recruit-nextgen/00-course-setup/images/00-manage-tab-in-power-platform-admin-center.png)

1. Selecione a guia **tenant settings** (configurações do locatário)

    ![Configurações do locatário no centro de administração da Power Platform](/recruit-nextgen/00-course-setup/images/00-tenant-settings-in-power-platform-admin-center.png)

1. Selecione a opção **Copilot Studio authors** (autores do Copilot Studio)

    ![Configurações de segurança dos autores do Copilot Studio](/recruit-nextgen/00-course-setup/images/00-copilot-studio-authors-security-settings.png)

1. Selecione o **ícone de lápis**

    ![Edição das configurações de segurança dos autores do Copilot Studio](/recruit-nextgen/00-course-setup/images/00-edit-copilot-studio-author-security-settings.png)

1. Selecione seu grupo de segurança na lista e **Done** (concluído)

    ![Seleção do grupo de segurança para autores do Copilot Studio](/recruit-nextgen/00-course-setup/images/00-select-security-group-for-copilot-studio-authors.png)

1. Verifique se seu grupo de segurança está presente e selecione **Save** (salvar)

    ![Salvamento das configurações de segurança dos autores do Copilot Studio](/recruit-nextgen/00-course-setup/images/00-save-copilot-studio-author-security-settings.png)

## 🔧 Configuração obrigatória (para todos) {#required-setup-everyone}

As etapas a seguir são obrigatórias, independentemente de você usar um ambiente de avaliação ou existente.

## Etapa 5: criar um site do SharePoint {#step-5-create-new-sharepoint-site}

Um novo site do SharePoint é necessário para concluir a `Missão 04 - Criar um agente com o Microsoft Copilot harness`. Nesta etapa, você também criará uma lista nesse site para armazenar os dispositivos disponíveis.

1. Selecione o ícone de grade no canto superior esquerdo do [Power Apps](https://make.powerapps.com/) ou do [centro de administração do Microsoft 365](https://admin.cloud.microsoft) para abrir o menu de aplicativos e selecione **SharePoint**.

    ![Seleção do SharePoint no Power Apps](/recruit-nextgen/00-course-setup/images/00-select-sharepoint-in-power-apps.png)

    ![Seleção do SharePoint no centro de administração do Microsoft 365](/recruit-nextgen/00-course-setup/images/00-select-sharepoint-in-microsoft-365-admin-center.png)

1. Depois que o SharePoint carregar, selecione **Build** (criar) no menu de navegação esquerdo e **Site** para criar um site do SharePoint.

    ![Criação de um site do SharePoint](/recruit-nextgen/00-course-setup/images/00-create-a-new-sharepoint-site.png)

1. Uma caixa de diálogo orientará a criação do site. Na opção **Team site** (site de equipe), selecione **IT help desk** (central de ajuda de TI).

    ![Seleção do modelo de site IT help desk](/recruit-nextgen/00-course-setup/images/00-select-it-help-desk-site-template.png)

> [!NOTE]
> Sua tela pode ser um pouco diferente. Os modelos aparecem na ordem de uso mais frequente.

1. Selecione **Use template** (usar modelo) para criar um site do SharePoint com base no modelo IT help desk.

    ![Uso do modelo IT help desk](/recruit-nextgen/00-course-setup/images/00-use-the-it-help-desk-template.png)

1. Insira os detalhes do site. Exemplo:

    | Campo            | Valor                        |
    | ---------------- | ---------------------------- |
    | Site name (nome do site) | Contoso IT             |
    | Site description (descrição do site) | Copilot Studio Agent Academy |
    | Site address (endereço do site) | ContosoIT          |

    Selecione **Create site** (criar site).

    ![Configuração dos detalhes do novo site do SharePoint](/recruit-nextgen/00-course-setup/images/00-configure-the-new-sharepoint-site-details.png)

1. Depois de selecionar **Create site**, o SharePoint pode levar alguns segundos para concluir o provisionamento. Enquanto isso, você pode adicionar usuários opcionalmente inserindo endereços de e-mail no campo **Add members** (adicionar membros).

    Quando a confirmação de que o site está pronto aparecer, selecione **Go to site** (ir para o site).

    ![Abertura do site do SharePoint recém-criado](/recruit-nextgen/00-course-setup/images/00-open-the-newly-created-sharepoint-site.png)

1. Em seguida, crie uma lista para armazenar informações dos dispositivos. Na guia **Home** (início) do site, selecione **+ New** (novo) e **List** (lista).

    ![Criação de uma lista do SharePoint](/recruit-nextgen/00-course-setup/images/00-create-a-new-sharepoint-list.png)

1. Na seção **Import from** (importar de), selecione **Excel**.

    ![Criação de lista do SharePoint a partir do Excel](/recruit-nextgen/00-course-setup/images/00-create-sharepoint-list-from-excel.png)

1. Selecione **Upload file** (carregar arquivo).

    ![Carregamento do arquivo Excel EmployeeAssets](/recruit-nextgen/00-course-setup/images/00-upload-the-employeeassets-excel-file.png)

1. Baixe o arquivo ZIP a seguir, extraia-o e carregue `EmployeeAssets.xlsx` na lista selecionando **Open** (abrir).

    <download-files path="recruit-nextgen/00-course-setup/assets/employee-assets" label="Baixar arquivo Excel .zip para a lista" />

    ![Seleção do arquivo EmployeeAssets carregado](/recruit-nextgen/00-course-setup/images/00-select-the-uploaded-employeeassets-file.png)

1. Em seguida, na etapa **Customize** (personalizar), selecione a tabela `EmployeeAssets` e revise os tipos de coluna detectados. A maioria das colunas é detectada automaticamente como `Single line of text` (linha única de texto), o que é comum ao importar um arquivo Excel. Alguns tipos de coluna precisam de ajustes, que faremos a seguir.

    ![Personalização dos tipos de dados das colunas importadas](/recruit-nextgen/00-course-setup/images/00-customize-the-imported-column-data-types.png)

1. Altere manualmente as colunas a seguir de `Single line of text` para campos `Choice` (escolha).

    | Coluna       | Tipo atualizado |
    | ------------ | ------------ |
    | Status       | Choice       |
    | Manufacturer | Choice       |
    | Asset Type   | Choice       |

    ![Alteração dos tipos de coluna para Choice](/recruit-nextgen/00-course-setup/images/00-change-column-types-to-choice.png)

1. Role para a direita e altere manualmente as colunas a seguir de `Single line of text` para campos `Choice`, `Date and time` (data e hora) e `Number` (número), respectivamente. Depois, selecione **Next** (avançar).

    | Coluna         | Tipo atualizado |
    | -------------- | ------------- |
    | Color          | Choice        |
    | Purchase Date  | Date and time |
    | Purchase Price | Number        |

    ![Alteração dos tipos de coluna para Choice](/recruit-nextgen/00-course-setup/images/00-change-column-types-to-choice-2.png)

1. Insira `EmployeeAssets` como nome da lista, marque **Show list in site navigation** (mostrar lista na navegação do site) e selecione **Create** (criar).

    ![Criação da lista EmployeeAssets configurada](/recruit-nextgen/00-course-setup/images/00-create-the-configured-employeeassets-list.png)

1. Adicione uma coluna do tipo `Hyperlink` (hiperlink). Role pela lista, selecione **+ Add column** (adicionar coluna), **Hyperlink** e **Next** (avançar).

    ![Adição de uma coluna de hiperlink](/recruit-nextgen/00-course-setup/images/00-add-a-new-hyperlink-column.png)

1. Insira as informações a seguir para a coluna e selecione **Save** (salvar).

    | Campo       | Valor                               |
    | ----------- | ----------------------------------- |
    | Name (nome) | Image URL                           |
    | Description (descrição) | The image URL of the employee asset |

    ![Criação da coluna de hiperlink configurada](/recruit-nextgen/00-course-setup/images/00-create-the-configured-hyperlink-column.png)

1. Copie cada valor da coluna **Image** para a coluna **Image URL**. Selecione **Edit in grid view** (editar no modo de exibição de grade).

    ![Seleção de Edit in Grid View](/recruit-nextgen/00-course-setup/images/00-select-edit-in-grid-view.png)

1. Na primeira linha (o primeiro item da lista), clique duas vezes na coluna **Image** e copie o valor. Pressione a tecla `Esc` para sair da edição.

    ![Abertura do editor da coluna de URL da imagem](/recruit-nextgen/00-course-setup/images/00-open-the-image-url-column-editor.png)

1. Clique duas vezes na coluna **Image URL** correspondente, cole o valor no campo **Link** e selecione o ícone de marca de seleção para salvar.

    ![Colagem do valor na coluna de URL da imagem](/recruit-nextgen/00-course-setup/images/00-paste-value-into-image-url-column.png)

1. Repita as mesmas etapas nas três linhas restantes da lista.

1. Por fim, exclua a coluna Image do tipo `Single line of text`. Selecione a coluna, **Column settings** (configurações da coluna) e **Edit** (editar).

    ![Edição da coluna indesejada do SharePoint](/recruit-nextgen/00-course-setup/images/00-edit-the-unwanted-sharepoint-column.png)

1. Selecione **Delete** (excluir).

    ![Seleção de exclusão nas configurações da coluna](/recruit-nextgen/00-course-setup/images/00-select-delete-in-column-settings.png)

1. Uma caixa de diálogo de confirmação aparecerá. Selecione **Delete** para confirmar a remoção da coluna da lista.

    ![Confirmação da exclusão da coluna do SharePoint](/recruit-nextgen/00-course-setup/images/00-confirm-deletion-of-the-sharepoint-column.png)

## ✅ Missão concluída {#mission-complete}

Você concluiu com sucesso:

- A configuração de um ambiente de desenvolvimento do Microsoft 365  
- A ativação da avaliação do Copilot Studio  
- A criação de um site do SharePoint para fundamentar agentes  
- O preenchimento da lista EmployeeAssets para uso nas próximas missões

Você está oficialmente autorizado a iniciar seu **treinamento de agentes no nível Recruit** na [Lição 01](/pt-br/recruit-nextgen/01-introduction-to-agents/).  

<analytics-tag section="recruit-nextgen" mission="00-course-setup" />
