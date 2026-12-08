---
prev:
  text: Adicione gatilhos de evento
  link: /pt-br/recruit/10-add-event-triggers
next:
  text: Entenda o licenciamento
  link: /pt-br/recruit/12-understanding-licensing
short-description: Implante seu agente no Microsoft Teams e no Microsoft 365 Copilot
difficulty: 1
codename: OPERAÇÃO PUBLICAR PUBLICAR PUBLICAR
time: 30
harness: standard
tags:
  - publishing
products:
  - copilot-studio
  - microsoft-365
  - teams
industries:
  - it
created-date: 2025-08-20
last-edited-date: 2026-08-06
---
# 🚨 Missão 11: publique seu agente {#mission-11-publish-your-agent}

<mission-meta />

> [!NOTE]
> As capturas de tela e os arquivos de apoio permanecem em inglês. Use os controles conforme os rótulos fornecidos nas instruções.

🎥 **Assista ao passo a passo**

[![Vídeo de passo a passo: publique seu agente](/recruit/11-publish-your-agent/assets/video-thumbnail.jpg)](https://www.youtube.com/watch?v=eVZmljhYlSI "Assista ao passo a passo no YouTube")

## 🎯 Resumo da missão {#mission-brief}

Boas-vindas de volta, Recruit. Após criar e testar seu agente, você está pronto para publicá-lo para usuários no Microsoft Teams e no Microsoft 365 Copilot.

Seu agente — equipado com uma missão clara, ferramentas poderosas e acesso a fontes de conhecimento essenciais — está pronto para servir. Usando o Microsoft Copilot Studio, você o implanta para que comece a ajudar usuários reais, onde eles trabalham.

Vamos colocar seu agente em ação.

> [!IMPORTANT] Esta missão usa a experiência clássica do Copilot Studio
> As capturas de tela desta missão mostram o **harness padrão** do Copilot Studio. Se a interface estiver diferente, confira qual harness o agente usa e consulte o [guia para acessar agentes no harness padrão](https://learn.microsoft.com/pt-br/microsoft-copilot-studio/agents-experience/switch-experiences).

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. Por que publicar é necessário para disponibilizar atualizações do agente
1. O que acontece quando você publica um agente
1. Como adicionar Microsoft Teams e Microsoft 365 Copilot como canal
1. Como adicionar o agente no Microsoft Teams
1. Como disponibilizar o agente para toda a organização

## 🚀 Publicar um agente {#publish-an-agent}

Sempre que trabalha em um agente no Copilot Studio, você pode atualizá-lo adicionando conhecimento ou ferramentas. Quando terminar todas as alterações e tiver testado completamente, estará pronto para publicar. A publicação garante que as atualizações mais recentes estejam em uso. Quando você atualiza o agente com ferramentas novas e não seleciona o botão de publicação, elas ainda não ficam disponíveis aos usuários finais.

Sempre selecione o botão de publicação quando quiser disponibilizar atualizações aos usuários do agente. Seu agente pode ter canais adicionados e, ao publicar, as atualizações ficam disponíveis em todos eles.

> [!IMPORTANT]
> ❗ Ambientes de avaliação do Copilot Studio não permitem publicação por padrão. Você pode reabilitá-la adicionando a si mesmo à configuração de tenant **Copilot Studio authors**, como explicado na [Etapa 4 da configuração do curso](/pt-br/recruit/00-course-setup/#step-4-enable-ability-to-publish-with-the-copilot-studio-trial). Essa etapa exige direitos de administrador do tenant; se não puder alterar a configuração, crie seu próprio tenant de avaliação usando a Etapa 1 do mesmo laboratório. Publicar não é obrigatório para receber um badge.

## ⚙️ Configurar canais {#configure-channels}

Os canais determinam onde os usuários podem acessar e interagir com seu agente. Depois de publicá-lo, você pode disponibilizá-lo em vários canais. Cada canal pode exibir o conteúdo de maneira diferente.

Você pode adicionar seu agente aos seguintes canais:

- **Microsoft Teams and Microsoft 365 Copilot** — disponibilize o agente em chats e reuniões do Teams e nas experiências do Microsoft 365 Copilot. Veja [publicar um agente no Teams e no Microsoft 365 Copilot](https://learn.microsoft.com/microsoft-copilot-studio/publication-add-bot-to-microsoft-teams).
- **Demo website** (site de demonstração) — teste o agente em um site de demonstração fornecido pelo Copilot Studio. Veja [conectar um agente a canais web](https://learn.microsoft.com/microsoft-copilot-studio/publication-connect-bot-to-web-channels).
- **Custom website** (site personalizado) — incorpore o agente diretamente no seu site. Veja [conectar um agente a um site personalizado](https://learn.microsoft.com/microsoft-copilot-studio/publication-connect-bot-to-web-channels).
- **Mobile app** (aplicativo móvel) — integre o agente a um aplicativo móvel personalizado. Veja [conectar um agente a um aplicativo móvel](https://learn.microsoft.com/microsoft-copilot-studio/publication-connect-bot-to-custom-application).
- **SharePoint** — adicione o agente a sites do SharePoint para assistência com documentos e sites. Veja [adicionar um agente ao SharePoint](https://learn.microsoft.com/microsoft-copilot-studio/publication-add-bot-to-sharepoint).
- **Facebook Messenger** — conecte-se aos usuários pela plataforma de mensagens do Facebook. Veja [adicionar um agente ao Facebook](https://learn.microsoft.com/microsoft-copilot-studio/publication-add-bot-to-facebook).
- **Power Pages** — integre o agente a sites do Power Pages. Veja [adicionar um agente ao Power Pages](https://learn.microsoft.com/microsoft-copilot-studio/publication-add-bot-to-power-pages).
- **Azure Bot Service channels** (canais do Azure Bot Service) — acesse canais adicionais, como Slack, Telegram, Twilio SMS e outros. Veja [conectar um agente a canais do Azure Bot Service](https://learn.microsoft.com/microsoft-copilot-studio/publication-connect-bot-to-azure-bot-service-channels).

Para adicionar um canal, acesse a guia **Channels** (canais) do agente e selecione o que deseja configurar. Cada canal tem requisitos específicos e pode exigir autenticação ou etapas adicionais de configuração.

![Guia Channels no agente](/recruit/11-publish-your-agent/assets/channels.png)

## 📺 Experiências dos canais {#channel-experiences}

Canais diferentes oferecem experiências de usuário diferentes. Ao criar um agente para vários canais, conheça as diferenças entre eles. É sempre uma boa estratégia testar o agente em vários canais para conferir se faz o que você pretendia.

| Experiência | Site | Teams e Microsoft 365 Copilot | Facebook | Dynamics Omnichannel for Customer Service |
| :-- | :-- | :-- | :-- | :-- |
| Pesquisa de satisfação do cliente | Adaptive Card | Somente texto | Somente texto | Somente texto |
| Opções de múltipla escolha | Com suporte | [Suporte para até seis (como hero card)][1] | [Suporte para até 13][3] | [Com suporte parcial][5] |
| Markdown | Com suporte | [Com suporte parcial][2] | [Com suporte parcial][4] | [Com suporte parcial][6] |
| Mensagem de boas-vindas | Com suporte | Com suporte | Sem suporte | Com suporte para [Chat][7]. Sem suporte para outros canais. |
| Did-You-Mean (você quis dizer) | Com suporte | Com suporte | Com suporte | Com suporte para [Microsoft Teams][8], [Chat][7], Facebook e canais somente de texto (serviço de mensagens curtas (SMS) via [TeleSign][9] e [Twilio][10], [WhatsApp][11], [WeChat][12] e [Twitter][13]). As ações sugeridas são apresentadas como lista somente de texto; os usuários precisam redigitar uma opção para responder. |

[1]: https://learn.microsoft.com/microsoftteams/platform/concepts/cards/cards-reference#hero-card
[2]: https://learn.microsoft.com/microsoftteams/platform/bots/how-to/format-your-bot-messages#text-only-messages
[3]: https://developers.facebook.com/docs/messenger-platform/send-messages/quick-replies/
[4]: https://www.facebook.com/help/147348452522644?helpref=related
[5]: https://learn.microsoft.com/dynamics365/customer-service/asynchronous-channels#suggested-actions-support
[6]: https://learn.microsoft.com/dynamics365/customer-service/asynchronous-channels#preview-support-for-formatted-messages
[7]: https://learn.microsoft.com/dynamics365/customer-service/set-up-chat-widget
[8]: https://learn.microsoft.com/dynamics365/customer-service/configure-microsoft-teams
[9]: https://learn.microsoft.com/dynamics365/customer-service/configure-sms-channel
[10]: https://learn.microsoft.com/dynamics365/customer-service/configure-sms-channel-twilio
[11]: https://learn.microsoft.com/dynamics365/customer-service/configure-whatsapp-channel
[12]: https://learn.microsoft.com/dynamics365/customer-service/configure-wechat-channel
[13]: https://learn.microsoft.com/dynamics365/customer-service/configure-twitter-channel

> [!NOTE]
> Há exemplos de como usar lógicas diferentes para canais diferentes. Um deles está no repositório Power Platform Snippets:
>
> Henry Jammes compartilhou um [exemplo de lógica de canal para Adaptive Cards](https://github.com/pnp/powerplatform-snippets/blob/main/copilot-studio/multiple-topics-matched-topic/source/multiple-topics-matched.yaml#L40) que mostra um cartão diferente quando o canal é Microsoft Teams.

## 🧪 Laboratório 11: publique seu agente no Teams e no Microsoft 365 Copilot {#lab-11-publish-your-agent-to-teams-and-microsoft-365-copilot}

### 🎯 Caso de uso {#use-case}

Seu agente de suporte Contoso IT está totalmente configurado com recursos poderosos: pode acessar fontes de conhecimento do SharePoint, criar chamados de suporte, enviar notificações proativas e responder de forma inteligente às consultas. Porém, esses recursos só estão disponíveis no ambiente de desenvolvimento em que você os criou.

**O desafio:** usuários finais não podem aproveitar os recursos até que o agente seja publicado corretamente e disponibilizado nos canais em que trabalham.

**A solução:** publicar o agente garante que a versão mais recente — com todas as atualizações recentes, novos tópicos, fontes de conhecimento aprimoradas e fluxos configurados — esteja disponível aos usuários reais. Sem publicar, eles continuariam interagindo com uma versão antiga que poderia não ter funcionalidades essenciais.

Adicionar o canal Teams e Microsoft 365 Copilot é igualmente fundamental porque:

- **Integração com o Teams**: os funcionários da organização passam grande parte do dia no Microsoft Teams para colaboração, reuniões e comunicação. Ao adicionar o agente ao Teams, eles obtêm suporte de TI sem sair do ambiente principal de trabalho.

- **Microsoft 365 Copilot**: os usuários podem acessar seu agente especializado de suporte de TI diretamente na experiência do Microsoft 365 Copilot, integrando-o ao trabalho diário nos aplicativos do Office.

- **Acesso centralizado**: em vez de lembrar sites ou aplicativos separados, os usuários acessam suporte pelas plataformas que já usam, reduzindo atrito e aumentando a adoção.

Esta missão transforma seu trabalho de desenvolvimento em uma solução pronta para produção que entrega valor real aos usuários finais da organização.

### Pré-requisitos {#prerequisites}

Antes de começar, confira se você tem:

- ✅ Concluído os laboratórios anteriores e um Contoso Helpdesk Agent totalmente configurado
- ✅ Um agente testado e pronto para uso em produção
- ✅ Permissões para publicar agentes no ambiente do Copilot Studio
- ✅ Acesso ao Microsoft Teams na organização

### 11.1 Publicar seu agente {#_11-1-publish-your-agent}

Agora que concluímos o trabalho no agente, precisamos disponibilizá-lo aos usuários finais. Para garantir que o conteúdo esteja disponível para todos, precisamos publicar o agente.

1. Acesse Contoso Helpdesk Agent no Copilot Studio (pelo [portal do criador do Copilot Studio](https://copilotstudio.microsoft.com))

    É fácil publicar no Copilot Studio. Basta selecionar o botão de publicação no topo da visão geral do agente.

    ![Visão geral do agente com o botão Publish](/recruit/11-publish-your-agent/assets/publish.png)

1. Selecione **Publish** (publicar) no agente

    Isso abre a janela de publicação para confirmar que você realmente quer publicar.

    ![Confirmação de publicação](/recruit/11-publish-your-agent/assets/publish-popup.png)

1. Selecione **Publish** para confirmar

    Uma mensagem mostra que o agente está sendo publicado. Você não precisa manter a janela aberta. Receberá uma notificação quando terminar.

    ![Agente sendo publicado](/recruit/11-publish-your-agent/assets/publishing.png)

    Quando a publicação terminar, você verá a notificação no topo da página do agente.

    ![Notificação de publicação concluída](/recruit/11-publish-your-agent/assets/publish-notification.png)

O agente está publicado, mas ainda não está disponível por um canal. Vamos resolver isso.

### 11.2 Adicionar o canal Teams e Microsoft 365 Copilot {#_11-2-add-the-teams-and-microsoft-365-copilot-channel}

1. Selecione **Channels** na navegação do agente.

    ![Guia Channels](/recruit/11-publish-your-agent/assets/channels-tab.png)

    Aqui vemos todos os canais que podemos adicionar.

1. Selecione **Teams and Microsoft 365**

    ![Seleção de Teams and Microsoft 365](/recruit/11-publish-your-agent/assets/teams-m365-copilot.png)

1. Selecione **Add channel** (adicionar canal) para concluir o assistente e adicionar o canal ao agente

    ![Seleção de Add channel](/recruit/11-publish-your-agent/assets/add-channel.png)

    Pode levar algum tempo. Quando estiver pronto, uma notificação de sucesso aparecerá no topo da barra lateral.

    ![Canal adicionado](/recruit/11-publish-your-agent/assets/channel-added.png)

1. Selecione **See agent in Teams** (ver agente no Teams) para abrir uma nova guia

    ![Visualização do agente no Teams](/recruit/11-publish-your-agent/assets/see-agent-teams.png)

1. Selecione **Add** (adicionar) para adicionar Contoso Helpdesk Agent ao Teams

    ![Adição do agente ao Teams](/recruit/11-publish-your-agent/assets/add-teams.png)

    Isso deve levar algum tempo. Depois, deverá aparecer a tela:

    ![Agente adicionado com sucesso](/recruit/11-publish-your-agent/assets/teams-added.png)

1. Selecione **Open** (abrir) para abrir o agente no Teams

    Ele será aberto no Teams como um aplicativo do Teams

    ![Agente aberto no Microsoft Teams](/recruit/11-publish-your-agent/assets/agent-teams-open.png)

Publicamos o agente para funcionar para você no Microsoft Teams, mas talvez você queira disponibilizá-lo a mais pessoas.

### 11.3 Disponibilizar o agente para todos os usuários do tenant {#_11-3-make-the-agent-available-for-all-users-in-the-tenant}

1. Feche a guia do navegador em que o Contoso Helpdesk Agent está aberto

    Você voltará ao Copilot Studio, onde o painel lateral Teams e Microsoft 365 Copilot ainda está aberto. Apenas abrimos o agente no Teams, mas podemos fazer muito mais aqui: editar os detalhes, implantá-lo para mais usuários e muito mais.

1. Selecione **Edit details** (editar detalhes)

    ![Edição de detalhes](/recruit/11-publish-your-agent/assets/m365-teams-edit-details.png)

    Isso abre um painel no qual podemos mudar vários detalhes e configurações. Podemos alterar detalhes básicos como ícone, cor de fundo do ícone e descrições. Também é possível alterar configurações do Teams (por exemplo, permitir que o usuário adicione o agente a uma equipe ou o use em chats de grupo e reunião). Ao selecionar *more* (mais), você também pode alterar detalhes do desenvolvedor, como nome, site, declaração de privacidade e termos de uso.

    ![Painel de edição de detalhes](/recruit/11-publish-your-agent/assets/edit-details.png)

1. Selecione **Cancel** (cancelar) para fechar o painel

1. Selecione **Availability options** (opções de disponibilidade)

    ![Opções de disponibilidade](/recruit/11-publish-your-agent/assets/m365-teams-availability-options.png)

    Isso abre o painel de opções, onde você pode copiar um link para enviar aos usuários (atenção: também precisa compartilhar o agente com eles) e baixar um arquivo para adicionar o agente à loja do Microsoft Teams ou Microsoft 365. Há outras opções para exibi-lo na loja: mostrar aos seus colegas de equipe e usuários compartilhados (na seção *Built with Power Platform*) ou mostrar a todos da organização (exige aprovação do administrador).

1. Selecione **Show to everyone in my org** (mostrar a todos da organização)

    ![Opções de disponibilidade](/recruit/11-publish-your-agent/assets/availability-options.png)

1. Selecione **Submit for admin approval** (enviar para aprovação do administrador)

    ![Envio para aprovação](/recruit/11-publish-your-agent/assets/submit-for-approval.png)

    Agora o administrador precisa aprovar o envio do agente. Ele pode fazer isso acessando o Teams Admin Center e procurando Contoso Helpdesk Agent em Apps. A captura mostra o que o administrador veria no centro de administração do Teams.

    ![Aplicativo do Teams aguardando aprovação](/recruit/11-publish-your-agent/assets/pending-approval.png)

    O administrador precisa selecionar Contoso Helpdesk Agent e *Publish* para publicá-lo para todos.

    ![Publicação do aplicativo do Teams](/recruit/11-publish-your-agent/assets/teams-apps-publish.png)

    Após a publicação pelo administrador, atualize o Copilot Studio: o banner *available in app store* (disponível na loja de aplicativos) deverá aparecer nas opções de disponibilidade.

    ![Disponível na loja de aplicativos](/recruit/11-publish-your-agent/assets/available-in-app-store.png)

Há ainda mais possibilidades. O administrador pode alterar a política de configuração global e instalar automaticamente Contoso Helpdesk Agent para todos no tenant. Além disso, é possível fixá-lo na barra lateral esquerda para facilitar o acesso de todos.

## ✅ Missão concluída {#mission-complete}

Você concluiu com sucesso:

- **Publicação**: publicou a versão mais recente do agente
- **Canais**: adicionou Microsoft Teams e Microsoft 365 Copilot
- **Instalação no Teams**: adicionou e testou o agente no Microsoft Teams
- **Disponibilidade organizacional**: preparou o agente para aprovação do administrador e distribuição

Agora, continue na [Missão 12: entenda o licenciamento](/pt-br/recruit/12-understanding-licensing/).

## 📚 Recursos táticos {#tactical-resources}

- [Publicar agentes e gerenciar canais](https://learn.microsoft.com/microsoft-copilot-studio/publication-fundamentals-publish-channels)

<analytics-tag section="recruit" mission="11-publish-your-agent" />
