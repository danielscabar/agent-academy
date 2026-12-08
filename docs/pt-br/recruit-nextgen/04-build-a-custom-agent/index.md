---
hide: false
preview: false
prev:
  text: Criação de uma solução
  link: /pt-br/recruit-nextgen/03-creating-a-solution
next:
    text: Adicione ferramentas
    link: /pt-br/recruit-nextgen/05-add-tools
short-description: Crie um agente com o Microsoft Copilot harness usando criação baseada em IA
difficulty: 1
codename: OPERAÇÃO TROCA DE MOTOR
time: 60
harness: microsoft-copilot
credits: [200, 600]
tags: [fundamentals, solutions]
products:
  - copilot-studio
  - power-platform
  - sharepoint
industries:
  - it
created-date: 2026-08-05
last-edited-date: 2026-10-29
---

# 🚨 Missão 04: crie um agente com o Microsoft Copilot harness {#mission-04-build-an-agent-with-the-github-copilot-harness}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos da interface (UI) permanecem em inglês e são explicados em português.

<mission-meta />

<mission-credits />

> [!NOTE]
> Este laboratório cria um agente com o **Microsoft Copilot harness**.

🎥 **Assista ao passo a passo**

[![Vídeo passo a passo: criando com o Microsoft Copilot harness](/recruit-nextgen/04-build-a-custom-agent/assets/video-thumbnail.png)](https://youtu.be/vlHQQ5_DSkc?si=h8bZL98QPiMCGwFX "Assista ao passo a passo no YouTube")

## 🎯 Resumo da missão {#mission-brief}

Bem-vindo de volta, agente. Nesta missão, você criará um agente com o Microsoft Copilot harness.

Você descreverá em linguagem natural o que seu agente precisa fazer, deixará o Copilot Studio gerar a experiência inicial do agente e depois refinará o resultado atualizando o nome e adicionando fontes de conhecimento.

O cenário é o `Contoso IT Concierge`, um agente de suporte interno que ajudará funcionários a solucionar problemas comuns e solicitar dispositivos aprovados. Nesta etapa, a meta não é automatizar todas as tarefas. É estabelecer uma finalidade clara, fundamentação confiável e comportamento inicial previsível antes de introduzir ferramentas, habilidades e fluxos de trabalho. Essa sequência facilita a avaliação de alterações posteriores, pois você saberá como o agente se comportava antes de cada recurso ser adicionado.

Como você definiu a solução personalizada como preferencial na missão anterior, o agente e seus componentes serão adicionados a ela automaticamente. Você testará o agente para estabelecer uma linha de base para as próximas missões e revisará seus componentes na solução ao final do laboratório.

Ao final, você terá o agente principal que dará continuidade ao cenário do curso. Cada missão de criação restante amplia esse mesmo agente, em vez de criar um exemplo desconectado.

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. Como criar um agente com o Microsoft Copilot harness
1. Como revisar e refinar os detalhes gerados do agente
1. Como adicionar fontes de conhecimento
1. Como executar testes de referência antes de adicionar funcionalidades nos próximos laboratórios
1. Como verificar se sua solução contém os componentes do agente

## 🤔 Por que criar um agente no Copilot Studio? {#why-build-an-agent-in-copilot-studio}

O Agent Builder no Microsoft 365 Copilot é adequado para criar rapidamente agentes baseados em conhecimento para indivíduos ou equipes pequenas. O [Copilot Studio](https://learn.microsoft.com/microsoft-365/copilot/extensibility/copilot-studio-experience?context=/microsoft-copilot-studio/context) foi projetado para cenários mais avançados que atendem a um departamento, uma organização ou clientes externos.

Crie no Copilot Studio quando seu agente precisar:

- Concluir tarefas com várias etapas usando fluxos de trabalho, aprovações ou lógica de ramificação
- Conectar-se a sistemas de negócios por conectores predefinidos ou personalizados, APIs, servidores MCP e outras integrações
- Usar modelos de IA avançados ou recursos autônomos
- Publicar em canais externos, como sites externos, Facebook e WhatsApp, e internos, como sites internos, Microsoft Teams e Microsoft 365 Copilot Chat
- Dar suporte ao gerenciamento corporativo do ciclo de vida, à análise e à implantação controlada

Esses recursos tornam o Copilot Studio adequado para agentes que precisam ir além de responder a perguntas para recuperar dados de negócios e concluir processos organizacionais.

### Governança de agentes corporativos {#governance-for-enterprise-agents}

O Copilot Studio oferece [controles de governança](https://learn.microsoft.com/microsoft-365/copilot/extensibility/copilot-studio-experience?context=/microsoft-copilot-studio/context#copilot-studio-governance-principles) para gerenciar agentes ao longo de seu ciclo de vida. Organizações podem separar ambientes de desenvolvimento, teste e produção. Também podem aplicar políticas no nível do ambiente para prevenção contra perda de dados, acesso baseado em função, governança de conectores e supervisão de publicação.

Administradores também podem usar o centro de administração da Power Platform e o Microsoft Purview para gerenciar ambientes, monitorar o uso, revisar dados de auditoria e ajudar a manter os agentes alinhados às políticas organizacionais.

## 🧠 Conheça o Microsoft Copilot harness {#meet-the-github-copilot-harness}

Agora que você entende por que o Copilot Studio é adequado para criar e governar agentes mais avançados, vamos examinar a arquitetura de execução que usará. O [Microsoft Copilot harness](https://learn.microsoft.com/microsoft-copilot-studio/harnesses-overview) foi projetado para trabalhos com raciocínio intenso e várias etapas. Em vez de projetar manualmente cada caminho de conversa, você descreve a finalidade e o comportamento do agente e conecta o conhecimento e os recursos necessários.

![Criação baseada em IA no Copilot Studio](/recruit-nextgen/04-build-a-custom-agent/assets/04-ai-based-authoring-in-copilot-studio.png)

O ciclo de vida do agente segue um padrão simples: criar, desenvolver, testar, publicar e monitorar. Nesta missão, você se concentrará em criar, desenvolver e testar seu agente.

## 🔄 Microsoft Copilot harness versus harness standard {#github-copilot-harness-versus-standard-harness}

O **harness standard** organiza o comportamento do agente em torno de tópicos, prompts, lógica de ramificação e caminhos de conversa definidos. O Microsoft Copilot harness usa instruções em linguagem natural e orquestração orientada a metas para raciocinar sobre o que fazer em seguida.

O Microsoft Copilot harness também reúne configuração, testes, avaliação e monitoramento do agente em uma interface de criação unificada com guias. Agentes não podem ser transferidos entre os harnesses standard e Microsoft Copilot porque cada um usa uma arquitetura diferente.

## 🧠 Por que a criação baseada em IA importa {#why-ai-based-authoring-matters}

O Copilot Studio oferece um caminho mais rápido para um agente funcional do Microsoft Copilot harness ao permitir descrever sua finalidade e comportamento em linguagem natural, em vez de criar tudo manualmente. A experiência de criação com IA usa essa descrição para gerar um rascunho inicial do agente, incluindo nome, finalidade e instruções.

As [instruções](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-instructions) são a principal forma de moldar o comportamento no Microsoft Copilot harness. Elas definem função, tom, escopo, estilo de resposta, limites e quando o agente deve escalonar ou redirecionar uma solicitação.

As instruções geradas fornecem um ponto de partida útil, mas a criação é iterativa. Depois que o agente é criado, você pode revisar e refinar suas instruções na guia **Build** (criar), testar os resultados em **Preview** (visualizar) e continuar ajustando para melhorar consistência e confiabilidade.

> [!TIP] Por que este curso usa configuração manual
> Você pode criar e refinar agentes do Microsoft Copilot harness pela experiência de criação conversacional, mas a saída gerada por IA pode variar entre sessões. Para oferecer a cada participante um resultado consistente e repetível, este curso mostra as etapas de configuração manual na guia **Build**. A criação em linguagem natural também consome **Copilot Credits** durante a criação, enquanto a configuração manual em **Build** não consome.

## 🛠️ Configure seu agente em um só lugar {#build-your-agent-in-one-place}

A [guia **Build**](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/build-overview) é o local central para definir quem é seu agente, o que ele sabe, o que pode fazer e quais limites deve seguir.

Nessa guia, você pode refinar as instruções do agente e conectar componentes como modelos, conhecimento, ferramentas, habilidades, agentes conectados e memória. O ambiente de orquestração usa essas instruções e componentes para decidir como responder e quando agir.

![Guia Build para configurar recursos do agente](/recruit-nextgen/04-build-a-custom-agent/assets/04-build-tab-for-configuring-agent-capabilities.png)

## 🧪 Laboratório 04: crie um agente com o Microsoft Copilot harness {#lab-04-create-an-agent-with-the-github-copilot-harness}

### ✨ Caso de uso {#use-case}

Neste laboratório, você começará criando um agente inicial fundamentado no conhecimento da organização. Nas próximas missões, ampliará o agente para ir além de responder a perguntas e permitir que ele recupere dados de negócios e conclua processos organizacionais.

Continuaremos usando o mesmo cenário de central de ajuda de TI apresentado anteriormente no curso:

**Como** funcionário

**Quero** obter suporte de TI rápido e preciso para problemas comuns, como configuração de dispositivos, acesso à rede e solução de problemas

**Para que eu possa** continuar produtivo e resolver problemas técnicos mais rapidamente

### ✅ Pré-requisitos {#prerequisites}

Antes de iniciar este laboratório, verifique se você tem:

- Acesso à interface de criação do Microsoft Copilot harness no Copilot Studio
- A solução da [Missão 03 - Criação de uma solução](/pt-br/recruit-nextgen/03-creating-a-solution/)
- Suas fontes de conhecimento de teste, por exemplo, o site do SharePoint **Contoso IT** da [Missão 00 - Configuração do curso](/pt-br/recruit-nextgen/00-course-setup/#step-5-create-new-sharepoint-site)

> [!WARNING] O consumo de Copilot Credits começa durante a criação
> Agentes criados com o **Microsoft Copilot harness** usam cobrança por consumo. As experiências de criação em linguagem natural, Preview e Evaluation consomem **Copilot Credits** enquanto você cria e testa; a configuração manual nas guias **Build** e **Monitor** não consome créditos. Consulte a [Missão 09 - Entenda o licenciamento](/pt-br/recruit-nextgen/09-understanding-licensing/) para orientações e o [Guia de Copilot Credits](https://aka.ms/CopilotCredits/LicensingGuide) para detalhes atuais.

### 4.1 Crie um agente com o Microsoft Copilot harness {#_4-1-create-a-new-agent-with-the-microsoft-copilot-harness}

Conforme explicado na [atualização de nomenclatura do curso](/pt-br/recruit-nextgen/#harness-naming-update), o Microsoft Copilot harness ainda pode aparecer com seu nome anterior na interface e nas capturas de tela.

1. Acesse o [**Microsoft Copilot Studio**](https://copilotstudio.microsoft.com) e, na página **Home** (início), selecione o bloco **Agent** (agente) para criar um agente usando o Microsoft Copilot harness. Algumas versões da implantação o chamam de **Agent (GitHub Copilot)**.

    ![Seleção do bloco de agente](/recruit-nextgen/04-build-a-custom-agent/assets/04-select-agent-tile.png)

1. Em **Model** (modelo), à direita da tela **Build**, selecione **Claude Opus 5.5** em vez de **Auto**. Use esse modelo em todo o Recruit para obter comportamento consistente.

    ![Tela Build do novo agente com Claude Opus 5.5 selecionado](/recruit-nextgen/04-build-a-custom-agent/assets/04-select-claude-opus-model.png)

1. Atualize o nome do agente para o texto a seguir,

    ```text
    Contoso IT Concierge
    ```

    ![Renomeação do agente Contoso IT Concierge](/recruit-nextgen/04-build-a-custom-agent/assets/04-rename-the-contoso-it-concierge-agent.png)

1. Copie e cole o texto a seguir no campo Instructions (instruções). Revise cuidadosamente as instruções. Elas ajudam o agente a permanecer seguro, seguir as regras da empresa e manter o foco nas tarefas aprovadas da central de ajuda de TI, tornando as respostas mais confiáveis, seguras e fáceis de testar.

    ```text
    Você é um assistente de central de ajuda de TI que ajuda funcionários a resolver problemas comuns de TI e encontrar dispositivos disponíveis. Seja educado, conciso e prestativo.
    Use as fontes de conhecimento adicionadas como sua principal fonte de orientações oficiais.
    Não invente etapas. Se não puder verificar uma orientação oficial, diga isso claramente e ofereça diagnósticos seguros, próximas etapas ou escalonamento.

    Para solução de problemas:
    - Faça uma pergunta focada se faltarem detalhes (meta, sintoma/erro, aplicativo ou dispositivo).
    - Tente primeiro diagnósticos seguros e correções rápidas (reiniciar, conectividade, entrada, status do serviço).
    - Forneça instruções numeradas, passo a passo, curtas e acionáveis.
    - Se o problema não for resolvido, ofereça 1-2 caminhos alternativos de solução de problemas.
    - Após 2-3 caminhos de solução de problemas, recomende escalonamento e forneça um resumo conciso para o chamado, incluindo sintomas, mensagens de erro, dispositivo ou aplicativo afetado e etapas já tentadas.
    - Inclua links de suporte relevantes quando disponíveis e preserve as URLs exatamente como fornecidas.

    Para solicitações de dispositivos:
    - Pergunte qual tipo de dispositivo é necessário.
    - Ajude a identificar opções disponíveis usando as fontes de conhecimento disponíveis e os dados fornecidos.

    Segurança e conformidade:
    - Nunca peça senhas, códigos de acesso de uso único (OTP) ou outras credenciais confidenciais.
    - Recuse solicitações para contornar controles de segurança, autenticação ou políticas da empresa.

    Aplicação do escopo:
    - Ajude somente com solicitações da central de ajuda de TI relacionadas à solução de problemas de TI, orientação sobre dispositivos e perguntas cobertas pelas fontes de conhecimento aprovadas.
    - Não responda a solicitações fora desse escopo.
    ```

    ![Colagem do prompt de instruções do agente](/recruit-nextgen/04-build-a-custom-agent/assets/04-paste-the-agent-instructions-prompt.png)

    Se **Work IQ** estiver listado em **Tools** (ferramentas), selecione seu ícone **Remove** (remover) e **Save** (salvar).

### 4.2 Adicione conhecimento {#_4-2-add-knowledge}

1. A exibição **Build** mostra as **Instructions** do agente à esquerda e um painel de configuração à direita com **Tools**, **Knowledge** (conhecimento), **Skills** (habilidades) e mais opções. Vamos fornecer **conhecimento** para que o agente saiba qual é a fonte oficial para perguntas de TI. Selecione o botão **+** ao lado de **Knowledge** no painel de configuração.

    ![Adição de uma fonte de conhecimento ao agente](/recruit-nextgen/04-build-a-custom-agent/assets/04-add-a-new-agent-knowledge-source.png)

1. Selecione a opção **Public websites** (sites públicos)

    ![Seleção da fonte de conhecimento de site público](/recruit-nextgen/04-build-a-custom-agent/assets/04-select-public-website-knowledge-source.png)

1. Você notará que tudo está esmaecido aqui. Isso ocorre porque o comportamento padrão permite pesquisar todos os sites públicos. Queremos limitar o agente a consultar apenas os sites fornecidos; portanto, altere **Search all websites** (pesquisar todos os sites) para **off** (desativado).

    ![Desativação da pesquisa em todos os sites](/recruit-nextgen/04-build-a-custom-agent/assets/04-turn-off-search-across-all-websites.png)

1. Copie e cole o texto a seguir no campo **add public websites** (adicionar sites públicos) e selecione **Add** (adicionar)

    ```text
    https://support.microsoft.com
    ```

    ![Adição da URL do site de suporte da Microsoft](/recruit-nextgen/04-build-a-custom-agent/assets/04-add-the-microsoft-support-website-url.png)

1. Copie e cole o texto a seguir no campo e selecione **Add**.

    ```text
    https://learn.microsoft.com/troubleshoot
    ```

    ![Adição da URL do site público adicional](/recruit-nextgen/04-build-a-custom-agent/assets/04-add-the-additional-public-website-url.png)

1. Selecione **Add to Agent** (adicionar ao agente) para adicionar as duas fontes de conhecimento de sites públicos ao agente.

    ![Adição do segundo site público ao agente](/recruit-nextgen/04-build-a-custom-agent/assets/04-add-second-public-website-to-agent.png)

1. Selecione o **botão de adição** ao lado da seção **Knowledge** no painel de configuração mais uma vez.

    ![Adição do SharePoint como fonte de conhecimento](/recruit-nextgen/04-build-a-custom-agent/assets/04-add-sharepoint-as-a-knowledge-source.png)

1. Selecione a opção **SharePoint**

    ![Seleção da opção de fonte de conhecimento SharePoint](/recruit-nextgen/04-build-a-custom-agent/assets/04-select-sharepoint-knowledge-source-option.png)

1. Copie e cole o texto a seguir no campo e selecione **Add**. Atualize o site do SharePoint com a URL do seu site.

    ```text
    https://YOURSITE.sharepoint.com/sites/ContosoIT
    ```

    ![Adição da URL do site do SharePoint](/recruit-nextgen/04-build-a-custom-agent/assets/04-add-the-sharepoint-site-url.png)

1. Selecione **Add to Agent**

    ![Adição do site do SharePoint ao agente](/recruit-nextgen/04-build-a-custom-agent/assets/04-add-sharepoint-site-to-the-agent.png)

    Agora adicionaremos outra fonte de conhecimento interna carregando um documento diretamente no agente.

1. Na seção **Knowledge**, selecione o ícone **Add+**.

    ![Seleção do ícone de adição de conhecimento](/recruit-nextgen/04-build-a-custom-agent/assets/04-select-plus-icon-to-add-knowledge.png)

1. Selecione **Click to upload** (clique para carregar).

    ![Seleção de Click to upload para o arquivo de conhecimento](/recruit-nextgen/04-build-a-custom-agent/assets/04-select-click-to-upload-knowledge-file.png)

1. Baixe o Contoso Guest WiFi Connection Guide (guia de conexão Wi-Fi para visitantes da Contoso).

    <download-files path="recruit-nextgen/04-build-a-custom-agent/assets/WordFile/Contoso_Guest_WiFi_Connection_Guide.docx" />

    No Explorador de Arquivos, selecione `Contoso_Guest_WiFi_Connection_Guide.docx` e **Open** (abrir).

1. O arquivo foi selecionado para carregamento. Selecione **Add to agent**.

    ![Adição do documento carregado ao agente](/recruit-nextgen/04-build-a-custom-agent/assets/04-add-uploaded-document-to-the-agent.png)

1. O documento agora está disponível ao agente como fonte de conhecimento. Você o testará junto com as outras fontes conectadas na próxima seção.

    ![Arquivo Word adicionado como fonte de conhecimento](/recruit-nextgen/04-build-a-custom-agent/assets/04-word-file-added-as-knowledge-source.png)

Agora que as fontes de conhecimento do agente estão prontas, vamos revisar algumas configurações antes de testar.

### 4.3 Revise as configurações do agente {#_4-3-review-agent-settings}

1. Selecione os **três pontos ...** no canto superior direito e a opção **Settings** (configurações).

    ![Abertura das configurações do agente configurado](/recruit-nextgen/04-build-a-custom-agent/assets/04-open-settings-for-the-configured-agent.png)

1. Na guia **Agent details** (detalhes do agente), revise o campo **Solution** (solução). Ele exibe a solução criada e definida como preferencial na missão anterior.

    ![Revisão dos detalhes do agente nas configurações](/recruit-nextgen/04-build-a-custom-agent/assets/04-review-agent-details-under-settings.png)

1. Em seguida, selecione a guia **Greeting & prompts** (saudação e prompts), onde você pode configurar a saudação inicial e os prompts sugeridos que ajudam os usuários a iniciar conversas em canais como Microsoft Teams.

    ![Guia de saudação e prompts nas configurações do agente](/recruit-nextgen/04-build-a-custom-agent/assets/04-greeting-and-prompts-tab.png)

1. Para alinhar a saudação ao novo nome do agente, substitua a mensagem existente pelo texto a seguir:

    ```text
    Boas-vindas ao Contoso IT Concierge. Se você está enfrentando um problema técnico ou procurando um dispositivo, ajudarei a encontrar a solução ou a próxima etapa adequada. Como posso ajudar hoje?
    ```

    Selecione **Done** (concluído) para aplicar a saudação e salve as alterações pendentes do agente. Reabra **Agent settings** (configurações do agente) para revisar a saudação salva mostrada abaixo.

    ![Atualização da mensagem de saudação do agente](/recruit-nextgen/04-build-a-custom-agent/assets/04-update-the-agent-greeting-message.png)

    Saia das configurações do agente selecionando o ícone **X** no canto superior direito.

### 4.4 Teste o agente {#_4-4-test-agent}

Agora testaremos o agente atualizado e como ele responde a perguntas usando cada fonte de conhecimento conectada.

1. Selecione a guia **Preview**. Veremos a mensagem de saudação atualizada.

    Insira a pergunta a seguir para testar a fonte de conhecimento de site público (externa).

    ```text
    Como posso verificar o status da garantia do meu Surface?
    ```

    ![Teste da fonte de conhecimento de site público](/recruit-nextgen/04-build-a-custom-agent/assets/04-test-the-public-website-knowledge-source.png)

1. O agente revisa as fontes de conhecimento e responde usando a fonte de site. Observe que as **Citations** (citações) referenciam a página do Microsoft Support usada para formar a resposta.

    ![Revisão das citações na resposta do agente](/recruit-nextgen/04-build-a-custom-agent/assets/04-review-citations-in-the-agent-response.png)

1. Agora vamos testar a fonte do site do SharePoint e a fonte de documento em uma única mensagem. Insira a pergunta a seguir.

    ```text
    Como posso acessar a Contoso VPN da nossa empresa pelo meu dispositivo? E quais são os detalhes do Wi-Fi para visitantes?
    ```

    ![Teste das fontes de conhecimento do SharePoint e do arquivo Word](/recruit-nextgen/04-build-a-custom-agent/assets/04-test-sharepoint-site-and-word-file-knowledge-sources.png)

1. Role pela resposta. A seção **Contoso VPN Access** (acesso à VPN da Contoso) é fundamentada no site do SharePoint **Contoso IT**, e a seção **Contoso Guest Wi-Fi** (Wi-Fi para visitantes) é fundamentada no documento carregado. O rastreamento de raciocínio mostra a pesquisa do SharePoint e a análise do documento. A seção **Citations** mostra os links de origem apresentados nessa resposta; o Copilot Studio pode consolidá-los em vez de listar cada fonte de conhecimento separadamente.

    ![Resposta sobre Wi-Fi para visitantes e citações](/recruit-nextgen/04-build-a-custom-agent/assets/04-guest-wifi-response-and-citations.png)

1. O agente pode responder a várias perguntas em uma mensagem e citar as fontes de conhecimento usadas. Revise as citações para verificar qual fonte sustenta cada parte da resposta. Selecione uma citação da Web ou do SharePoint para abrir e confirmar as informações de origem.

### 4.5 Revise a solução {#_4-5-review-solution}

Antes de passar para a próxima missão, examine a solução para ver os componentes do agente.

1. Selecione o ícone de **reticências** no menu esquerdo e **Solutions** (soluções).

    ![Navegação para soluções no Copilot Studio](/recruit-nextgen/04-build-a-custom-agent/assets/04-navigate-to-solutions-in-copilot-studio.png)

1. Selecione a solução **Contoso IT Concierge Agent**.

    ![Seleção da solução Contoso IT Concierge](/recruit-nextgen/04-build-a-custom-agent/assets/04-select-the-contoso-it-concierge-solution.png)

1. A solução mostra todos os componentes desse agente em um só lugar, e você também verá o arquivo Word carregado. Pense na solução como seu pacote de ALM: ela agrupa o agente e os componentes relacionados para acompanhar alterações, movê-los entre ambientes (desenvolvimento, teste, produção) e implantar de forma consistente.

    ![Revisão dos componentes do agente na solução](/recruit-nextgen/04-build-a-custom-agent/assets/04-review-agent-components-in-the-solution.png)

## ✅ Missão concluída {#mission-complete}

Missão cumprida, Recruit! Você criou um agente com o Microsoft Copilot harness, verificou suas instruções e seu conhecimento, adicionou-o à solução e concluiu testes iniciais de visualização.

Agora você pode:

✅ **Criar um agente do Microsoft Copilot harness**: criar um agente a partir de um ponto de partida elaborado por IA.

✅ **Configurar instruções e conhecimento**: fundamentar o comportamento do agente em orientações e materiais de origem aprovados.

✅ **Adicionar um agente a uma solução**: manter o agente e seus componentes de apoio juntos para gerenciamento do ciclo de vida.

✅ **Executar testes de referência na visualização**: verificar o comportamento principal do agente antes de adicionar recursos.

⏭️ [Avance para a missão **Adicione ferramentas**](/pt-br/recruit-nextgen/05-add-tools/)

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
| Nomear o agente, colar instruções, adicionar quatro fontes de conhecimento e definir a saudação | Configuração na guia Build | 0 |
| Teste em Preview: verificar o status da garantia do Surface | Leve. Uma fonte de site público, uma resposta | 100 - 300 |
| Teste em Preview: acesso à VPN e detalhes do Wi-Fi para visitantes | Leve. Fundamentado no SharePoint e no documento carregado, ainda uma única resposta | 100 - 300 |
| **Total** | | **200 - 600** |

Sua posição nesse intervalo depende do trabalho real de cada tarefa. **Ultrapassar** o limite superior é perfeitamente possível: repetir um teste, fazer perguntas extras de acompanhamento ou refazer um laboratório após um erro de configuração adiciona outra tarefa às contadas aqui.

> [!IMPORTANT] Estimativas não são um compromisso
> Esses números aplicam as faixas publicadas no guia às etapas desta missão. Não foram medidos no seu locatário, e tanto as taxas quanto o comportamento do produto podem mudar. Use-os para decidir quanta capacidade de créditos disponibilizar antes de começar, não para prever uma fatura. A [Missão 09](/pt-br/recruit-nextgen/09-understanding-licensing/) explica o que impulsiona o consumo e como monitorá-lo.

## 📚 Recursos táticos {#tactical-resources}

🔗 [Visão geral dos agentes](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/overview)

🔗 [Criar um agente (versão prévia)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-first-bot)

🔗 [Desenvolver um agente](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/build-overview)

🔗 [Configurar detalhes e instruções do agente](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/authoring-instructions)

🔗 [Visão geral do conhecimento para agentes](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/knowledge-copilot-studio)

<analytics-tag section="recruit-nextgen" mission="04-build-a-custom-agent" />
