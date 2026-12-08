---
hide: false
preview: false
prev:
  text: 'Automatize com fluxos de trabalho'
  link: '/pt-br/recruit-nextgen/07-automate-with-workflows'
next:
  text: 'Entenda o licenciamento'
  link: '/pt-br/recruit-nextgen/09-understanding-licensing'
short-description: 'Publique seu agente'
difficulty: 1
codename: OPERAÇÃO DISPONIBILIZAR
time: 15
harness: microsoft-copilot
credits: [200, 600]
tags:
  - publishing
products:
  - copilot-studio
  - microsoft-365
  - teams
industries:
  - it
created-date: 2026-08-05
last-edited-date: 2026-11-18
---

# 🚨 Missão 08: publique seu agente {#mission-08-publish-your-agent}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos da interface (UI) permanecem em inglês e são explicados em português.

<mission-meta />

<mission-credits />

## 🎯 Resumo da missão {#mission-brief}

Seu **Contoso IT Concierge** tem conhecimento, ferramentas, habilidades e um fluxo de trabalho, mas os funcionários só podem usá-lo depois que você o publicar em um canal. Nesta missão, você levará o agente da experiência de criação do Copilot Studio para os aplicativos onde os funcionários já trabalham.

Você publicará o agente em **Teams + Microsoft 365**, configurará a apresentação que os funcionários veem antes de adicioná-lo e o disponibilizará no Microsoft 365 Copilot. Por fim, instalará e testará o agente publicado no Teams e no Microsoft 365 Copilot para confirmar que ele se comporta como esperado fora da visualização do Copilot Studio.

Publicar é mais do que tornar o agente visível. Nome, descrição, ícone e detalhes do desenvolvedor ajudam os funcionários a entender o que o agente faz e se ele é adequado à tarefa. A configuração do canal determina onde podem descobri-lo e usá-lo, enquanto políticas da organização podem afetar a disponibilidade e a aprovação.

Os testes finais são igualmente importantes. Autenticação, acesso ao conhecimento, ferramentas e fluxos podem se comportar de modo diferente quando invocados por um canal real, em vez da visualização de criação. Você verificará a experiência do funcionário em cada destino e confirmará que a solução de problemas fundamentada continua funcionando após a implantação. Isso fornece uma linha de base de versão para atualizações futuras: revise o agente, publique uma nova versão e valide os canais novamente.

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. Como canais de publicação disponibilizam um agente fora do Copilot Studio
1. Como configurar a apresentação de um agente e as configurações do Teams
1. Como publicar um agente no Teams e no Microsoft 365 Copilot
1. Como instalar e testar um agente publicado nos dois canais

## 📡 Publicação e canais {#publishing-and-channels}

A publicação cria uma versão do agente que os usuários podem acessar pelos **canais** habilitados. Cada canal conecta o agente a um destino, como site, aplicativo Web personalizado, Teams ou Microsoft 365 Copilot.

Publicar e compartilhar são relacionados, mas não são a mesma coisa. Publicar disponibiliza a versão mais recente para um canal. As políticas de compartilhamento e administração da organização determinam quem pode descobrir, instalar ou usá-la. Quando atualizar o agente depois, publique-o novamente para que os usuários recebam a versão mais recente.

Publicar no Teams ou no Microsoft 365 Copilot muda onde os funcionários acessam o agente; não muda seu harness. O agente Contoso IT Concierge continua usando o Microsoft Copilot harness em cada canal.

> [!IMPORTANT]
> Teste o agente após a publicação. Uma visualização bem-sucedida no Copilot Studio não garante que autenticação, conhecimento, ferramentas e fluxos se comportem de modo idêntico em todos os canais.

## 🧪 Laboratório 08 - Publique seu agente {#lab-08-publish-your-agent}

Neste laboratório, você configurará a publicação no Teams e no Microsoft 365 Copilot, publicará o agente e verificará a experiência do funcionário nos dois destinos.

### Pré-requisitos {#prerequisites}

1. **Agente Contoso IT Concierge** - o agente criado na [Missão 07 - Automatize com fluxos de trabalho](/pt-br/recruit-nextgen/07-automate-with-workflows/).

### 8.1 Publique o agente {#_8-1-publish-the-agent}

1. Na página **Build** (criar) do agente, selecione **Publish** (publicar).

   ![Abertura das opções de publicação do agente](/recruit-nextgen/08-publish-your-agent/assets/08-open-publishing-options-for-the-agent.png)

1. Selecione **Publish agent** (publicar agente) na confirmação e aguarde a conclusão da publicação.

Em **Build**, seu agente mostrará **Triggers** (gatilhos) ou **Channels** (canais). As instruções abaixo diferem um pouco conforme a opção exibida. Siga a seção correspondente e continue em **Ambos os caminhos: configure a apresentação**.

#### Se você vir Triggers {#if-you-see-triggers}

1. Selecione **Add trigger** (adicionar gatilho), **Copilot** > **Chat with the agent** (conversar com o agente). Destinos de chat aparecem ao lado de gatilhos agendados e de evento.

   ![Provedores Copilot e Teams no seletor de gatilhos](/recruit-nextgen/08-publish-your-agent/assets/08-triggers-picker.png)

1. Revise **About info** (informações sobre) e selecione **Add trigger**.

   ![Adição do gatilho de chat pessoal do Copilot](/recruit-nextgen/08-publish-your-agent/assets/08-triggers-add-copilot.png)

1. Selecione **Add trigger** > **Microsoft Teams** > **Chat with the agent** > **Add trigger**. Não selecione **New channel message** (nova mensagem de canal) nem um evento **@mentioned** (mencionado).

   ![Adição do gatilho de chat pessoal do Teams](/recruit-nextgen/08-publish-your-agent/assets/08-triggers-add-teams.png)

1. Confirme que os dois gatilhos de chat estão presentes. Ambos exibem **Chat with the agent**; diferencie-os pelos ícones do Copilot e do Teams. Abra a entrada **Copilot**. Não há guia **Availability** (disponibilidade).

#### Se você vir Channels {#if-you-see-channels}

1. Selecione **Add channel** (adicionar canal) > **Teams + Microsoft 365**. Você também pode usar **Add channels** (adicionar canais) na confirmação da publicação.

1. Confirme com **Add channel**.

1. Abra **Teams + Microsoft 365** e selecione **Microsoft 365 Copilot and Microsoft Teams** (ou **Microsoft Copilot and Microsoft Teams**) em **Availability**. Leia o aviso de que **essa configuração não pode ser alterada após a publicação**.

   ![Seleção do canal Teams e Microsoft 365](/recruit-nextgen/08-publish-your-agent/assets/08-select-teams-and-microsoft-365-channel.png)

#### Ambos os caminhos: configure a apresentação {#both-paths-configure-the-listing}

Continue aqui independentemente de ter adicionado gatilhos de chat ou um canal.

1. Selecione **About info** para configurar a apresentação do agente.

1. Substitua **Short description** (descrição curta) pelo texto:

   ```text
   Resolva problemas de TI, encontre dispositivos e envie solicitações para aprovação.
   ```

   ![Atualização da descrição curta do agente](/recruit-nextgen/08-publish-your-agent/assets/08-update-the-agent-short-description.png)

1. Substitua **Long description** (descrição longa) pelo texto:

   ```text
   O Contoso IT Concierge ajuda funcionários a resolver problemas técnicos comuns e solicitar dispositivos para o trabalho. Ele usa fontes de conhecimento aprovadas da Contoso e da Microsoft para fornecer solução de problemas concisa e passo a passo, links de suporte relevantes e próximas etapas seguras. Se um problema não for resolvido, sugere caminhos adicionais, recomenda escalonamento e prepara um resumo claro para o chamado.

   Para solicitações de dispositivos, o agente verifica as opções atuais no SharePoint, ajuda funcionários a selecionar um dispositivo disponível, coleta requisitos como RAM e armazenamento e envia a solicitação ao gerente do funcionário para aprovação.

   O agente se limita a cenários aprovados da central de ajuda de TI. Não pedirá senhas ou códigos de acesso de uso único, não ajudará a contornar controles de segurança e não inventará orientações que não possa verificar.
   ```

1. Substitua **Developer name** (nome do desenvolvedor) pelo texto:

   ```text
   Contoso IT
   ```

1. Se você vir **Triggers**, selecione **Save** (salvar), repita as mesmas alterações de apresentação no gatilho de chat **Microsoft Teams** e selecione **Save** lá também.

   ![Salvamento da apresentação separada do gatilho de chat do Copilot](/recruit-nextgen/08-publish-your-agent/assets/08-triggers-listing.png)

1. Se você vir **Channels**, selecione **Save** uma vez para a apresentação combinada.

   ![Salvamento da apresentação atualizada do canal](/recruit-nextgen/08-publish-your-agent/assets/08-save-and-publish-the-updated-listing.png)

1. Feche a caixa de diálogo e selecione **Publish** > **Publish agent** para disponibilizar a apresentação atualizada. Aguarde a conclusão da publicação.

### 8.2 Teste o agente no Teams {#_8-2-test-the-agent-in-teams}

1. Se você vir **Triggers**, abra o gatilho de chat **Microsoft Teams** no Copilot Studio e selecione **Use and share** (usar e compartilhar) > **View in Microsoft Teams** (exibir no Microsoft Teams). Se **Use and share** estiver desabilitado, aguarde a conclusão da publicação.

   ![Gatilho do Teams com seu link publicado](/recruit-nextgen/08-publish-your-agent/assets/08-triggers-teams-link.png)

1. Se você vir **Channels**, abra **Teams + Microsoft 365** no Copilot Studio e selecione **Use and share** > **View in Teams** (ou **View in Microsoft Teams**).

1. Selecione **See more** (ver mais) na apresentação do agente e revise a descrição completa.

   ![Revisão da apresentação do agente no Teams](/recruit-nextgen/08-publish-your-agent/assets/08-review-the-agent-listing-in-teams.png)

1. Confirme que a apresentação identifica **Contoso IT** como desenvolvedor.

1. Selecione **Add** (adicionar).

1. Após adicionar o agente com sucesso, selecione **Open** (abrir).

   ![Abertura do agente instalado no Teams](/recruit-nextgen/08-publish-your-agent/assets/08-open-the-installed-agent-in-teams.png)

1. Insira a solicitação de solução de problemas a seguir e envie-a ao agente:

   ```text
   Recebo acesso negado ao tentar abrir este arquivo no SharePoint.
   ```

1. Confirme que o agente faz uma pergunta de acompanhamento focada e fornece etapas seguras de solução de problemas.

   ![Teste do agente publicado no Teams](/recruit-nextgen/08-publish-your-agent/assets/08-test-the-published-agent-in-teams.png)

### 8.3 Teste o agente no Microsoft 365 Copilot {#_8-3-test-the-agent-in-microsoft-365-copilot}

1. Se você vir **Triggers** no Copilot Studio, abra o gatilho de chat **Copilot** e selecione **Use and share**.

   ![Gatilho do Copilot com seu link separado](/recruit-nextgen/08-publish-your-agent/assets/08-triggers-copilot-link.png)

1. Se você vir **Channels**, abra **Teams + Microsoft 365** e selecione **Use and share**.

1. Selecione **View in Microsoft Copilot** (ou **View in Copilot**) para abrir o agente publicado no Microsoft 365 Copilot.

1. Insira a solicitação de solução de problemas:

   ```text
   Meu laptop fica congelando e travando
   ```

   ![Teste do agente no Microsoft 365 Copilot](/recruit-nextgen/08-publish-your-agent/assets/08-test-the-agent-in-microsoft-365-copilot.png)

1. Envie a solicitação e aguarde a resposta.

1. Revise as páginas da Web referenciadas em **Citations** (citações) abaixo da resposta, expandindo a seção se necessário. Confirme que a resposta inclui uma fonte relevante de **support.microsoft.com** e etapas de solução para o problema relatado.

   ![Revisão da resposta fundamentada de solução de problemas](/recruit-nextgen/08-publish-your-agent/assets/08-review-the-grounded-troubleshooting-response.png)

## ✅ Missão concluída {#mission-complete}

Missão cumprida, Recruit! Você levou o **Contoso IT Concierge** do ambiente de criação para os aplicativos onde os funcionários trabalham.

Agora você pode:

✅ **Configurar canais**: disponibilizar um agente no Teams e no Microsoft 365 Copilot

✅ **Criar uma apresentação de agente**: adicionar descrições claras, configurações do Teams e informações do desenvolvedor

✅ **Publicar atualizações**: disponibilizar a configuração mais recente do agente nos canais habilitados

✅ **Validar a experiência do funcionário**: instalar e testar o agente publicado no Teams e no Microsoft 365 Copilot

⏭️ [Avance para **Entenda o licenciamento**](/pt-br/recruit-nextgen/09-understanding-licensing/) para saber como o uso do Microsoft Copilot harness é cobrado e gerenciado.

## 🪙 Estimativa de Copilot Credits {#copilot-credits-estimate}

Os **200 - 600 créditos** exibidos no topo desta missão são uma estimativa de planejamento, não uma cobrança. Veja de onde vem esse intervalo.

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
| Publicar o agente e configurar canais | Configuração na guia Build | 0 |
| Teste no Teams na etapa 8.2 | Leve. Uma solicitação de solução de problemas | 100 - 300 |
| Teste no Microsoft 365 Copilot na etapa 8.3 | Leve. Uma solicitação de solução de problemas | 100 - 300 |
| **Total** | | **200 - 600** |

Sua posição nesse intervalo depende do trabalho real de cada tarefa. **Ultrapassar** o limite superior é perfeitamente possível: repetir um teste, fazer perguntas extras de acompanhamento ou refazer um laboratório após um erro de configuração adiciona outra tarefa às contadas aqui.

> [!IMPORTANT] Estimativas não são um compromisso
> Esses números aplicam as faixas publicadas no guia às etapas desta missão. Não foram medidos no seu locatário, e tanto as taxas quanto o comportamento do produto podem mudar. Use-os para decidir quanta capacidade de créditos disponibilizar antes de começar, não para prever uma fatura. A [Missão 09](/pt-br/recruit-nextgen/09-understanding-licensing/) explica o que impulsiona o consumo e como monitorá-lo.

## 📚 Recursos táticos {#tactical-resources}

- 🔗 [Visão geral da publicação de agentes](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/publication-fundamentals-publish-channels)

- 🔗 [Publicar um agente](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/publication-publish-agent)

- 🔗 [Canais disponíveis para agentes](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/publication-channels-overview)

<analytics-tag section="recruit-nextgen" mission="08-publish-your-agent" />
