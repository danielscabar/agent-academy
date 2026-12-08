---
prev:
  text: Integre com servidores MCP
  link: /pt-br/operative/10-mcp
next:
  text: Garanta seu selo Operative
  link: /pt-br/operative/course-completion-badges-operative
short-description: Colete e processe o feedback dos usuários para melhoria contínua
difficulty: 2
codename: OPERATION ECHO
time: 45
tags:
  - feedback
  - adaptive-cards
products: [copilot-studio, dataverse, teams]
industries:
  - hr
created-date: 2026-01-14
last-edited-date: 2026-03-11
---
# 🚨 Missão 11: colete feedback dos usuários {#mission-11-collecting-feedback-from-users}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos da interface permanecem em inglês e são explicados em português.

<mission-meta />

[![Feedback](/operative/11-obtain-user-feedback/assets/11-collecting-feedback_Thumbnail_PlayButton.png)](https://youtu.be/QRBimOsgKEQ?si=05sjJwz6tv4MO6Z6 "Assista ao passo a passo no YouTube (em inglês)")

## 🎯 Resumo da missão {#mission-brief}

Boas-vindas de volta, agente. Na [missão 10](/pt-br/operative/10-mcp/), você aprendeu a integrar servidores MCP para estender seu agente.

Sua tarefa, se decidir aceitá-la, é a **Operation Echo**, uma missão essencial de coleta de inteligência focada em extrair feedback acionável dos agentes de IA implantados. No mundo da inteligência conversacional, os dados de satisfação dos usuários são valiosos. Esta missão ensinará dois métodos principais de coleta de inteligência:

**Fase 1: vigilância** — Implante mecanismos de reação integrados (👍🏻/👎🏻) para monitorar o sentimento dos usuários.

**Fase 2: engajamento ativo** — Implemente sistemas personalizados de feedback com Adaptive Cards para coleta direcionada de inteligência quando forem necessárias informações mais profundas.

*Ouvir, analisar, adaptar* — esse é o lema do Operative ao processar a inteligência dos usuários.

> [!NOTE]
> As capturas de tela desta missão mostram o **harness padrão** do Copilot Studio. Se a interface estiver diferente, confira qual harness o agente usa e consulte o [guia para acessar agentes no harness padrão](https://learn.microsoft.com/pt-br/microsoft-copilot-studio/agents-experience/switch-experiences).

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. Como usar as reações integradas de polegar para cima/baixo para coletar feedback dos usuários
1. Como analisar dados de feedback usando o painel Analytics do Copilot Studio
1. Como criar uma coleta personalizada de feedback usando Adaptive Cards
1. Como implementar fluxos condicionais de feedback com base em avaliações CSAT
1. Como registrar eventos de telemetria personalizados no Azure Application Insights para acompanhamento avançado de feedback

## 🐿️ A importância do feedback dos usuários {#the-importance-of-user-feedback}

Coletar feedback dos usuários é fundamental para melhorar o desempenho de um agente conversacional e a satisfação dos usuários. No Microsoft Copilot Studio, existem dois mecanismos principais para obter feedback após os usuários receberem uma resposta gerada por IA:

- **Reações integradas de polegar para cima/baixo** — um recurso padrão, pronto para uso, no qual os usuários podem clicar em 👍🏻 ou 👎🏻 em cada resposta.
- **Feedback personalizado por Adaptive Cards** — uma abordagem personalizável na qual os desenvolvedores inserem um Adaptive Card na conversa para solicitar feedback (por exemplo, uma avaliação ou comentário).

### Por que coletar feedback? {#why-gather-feedback}

Coletar feedback após as respostas do agente é importante para a melhoria contínua. Isso ajuda a quantificar a satisfação, identificar lacunas de conhecimento e orientar diretamente o refinamento das respostas do agente Copilot. Ao analisar tendências e comentários de feedback, você pode priorizar aprimoramentos que levem a uma experiência melhor para o usuário.

## 💬 Reações integradas de polegar para cima/baixo {#built-in-thumbs-updown-reactions}

O Copilot Studio fornece um recurso integrado de reações que permite aos usuários finais reagir a cada resposta do agente com um polegar para cima ou para baixo. Esse recurso é habilitado por padrão para todos os agentes personalizados novos e existentes do Copilot Studio e aparece nos canais comuns em que seu agente é usado:

- Conversa de teste (na tela de criação do Copilot Studio)
- Web (site de demonstração ou incorporado)
- Microsoft Teams (se o agente for implantado como aplicativo do Teams)
- Integrações personalizadas com o SDK de Web Chat
- Canais Power Apps/Dynamics 365 (por exemplo, um widget de chat ao vivo)

Após cada resposta da IA, os usuários verão uma pequena interface com ícones 👍🏻/👎🏻. Basta clicar em um deles para fornecer feedback. Opcionalmente, após reagir, o usuário é convidado a adicionar um comentário explicando a avaliação (por exemplo, por que deu um polegar para baixo). Esses comentários fornecem informações qualitativas e são armazenados nas transcrições das conversas (Dataverse) para revisão.

- A página Analytics do Copilot Studio agrega o total de reações e a divisão entre feedback positivo e negativo.
- Se um usuário fornecer um comentário com a avaliação, ele será salvo na transcrição da conversa. Você pode ver esses comentários para obter contexto (por exemplo, o que "não foi útil") pela interface de análise ou diretamente nos registros do Dataverse (pela tabela `conversationtranscript`).

## 🪣 Finalidade e valor das reações de polegar {#purpose-and-value-of-thumbs-reactions}

A finalidade principal do sistema de polegar para cima/baixo é medir a satisfação no nível da resposta. Ele fornece feedback imediato e detalhado sobre se cada resposta atendeu ou não às necessidades do usuário. Os principais benefícios incluem:

- **Sinal rápido de sentimento**: um polegar para cima significa que o usuário ficou satisfeito, enquanto um polegar para baixo sinaliza insatisfação. Esse sinal binário é fácil de fornecer e de interpretar em escala pelos desenvolvedores.
- **Métrica agregada de "satisfação"**: em *Copilot Studio Analytics*, a seção "Reactions" (reações), dentro da análise mais ampla de satisfação, contabiliza todo o feedback recebido. Você pode ver rapidamente quantas respostas foram marcadas como positivas ou negativas ao longo do tempo. Isso funciona como um painel de satisfação das respostas do agente.
- **Identificação de áreas de melhoria**: filtrando ou revisando as ocorrências de polegar para baixo e seus comentários, os desenvolvedores podem identificar padrões. Por exemplo, tópicos ou perguntas específicos que frequentemente recebem feedback negativo. São candidatos prioritários para melhorar a base de conhecimento ou refinar os prompts.
- **Sem necessidade de programação**: como o recurso é integrado, os criadores não precisam configurar nada para começar a coletar esse feedback (a opção vem ativada por padrão). Os dados ficam disponíveis automaticamente no painel de análise do Copilot Studio.

### Por que isso importa {#why-it-matters}

Esse mecanismo de reação oferece uma visão imediata e objetiva do desempenho do agente na perspectiva do usuário. Revisar o feedback ajuda a identificar novos cenários e problemas de uso e a fazer melhorias com base no que os usuários solicitam. Em resumo, o feedback de polegar para cima/baixo é uma verificação rápida da utilidade de cada resposta.

## 📊 Visualize e interprete a análise de feedback {#viewing-and-interpreting-feedback-analytics}

O Copilot Studio fornece uma visão dedicada de análise para interpretar as reações coletadas:

- **Gráfico Reactions**: na guia **Analytics** (análise) do agente, a seção **Satisfaction** (satisfação) inclui um gráfico **Reactions** (reações) que conta quantas vezes os usuários clicaram em 👍🏻 ou 👎🏻 no período selecionado. Isso mostra rapidamente a proporção de feedback positivo e negativo. Por exemplo, de 100 reações totais, 78 podem ter sido positivas e 22 negativas, indicando uma taxa de satisfação por resposta de 78%.
- **Filtros e detalhes**: você pode aprofundar a análise selecionando "See details" (ver detalhes) no gráfico Reactions. Em geral, isso permite filtrar o feedback por tipo (todos/positivo/negativo) e ver a lista de comentários associados a cada feedback. Os comentários são extremamente úteis — um polegar para baixo sozinho sinaliza um problema, mas o comentário pode explicar por quê: `"A resposta estava incorreta"`, `"Não respondeu à minha pergunta"` etc.
- **Tendência ao longo do tempo**: a análise pode ser vista em diferentes intervalos de datas (últimos 7 dias, 30 dias etc., até 90 dias). Monitorar tendências ajuda a ver se alterações recentes no agente melhoraram a satisfação — por exemplo, um aumento na porcentagem de reações positivas após adicionar uma fonte de conhecimento.
- **CSAT da sessão versus reações por resposta**: a análise de **Satisfaction** também inclui a seção **Survey results** (resultados da pesquisa) para pesquisas de satisfação do cliente (CSAT) ao final da sessão. Não confunda isso com as reações de polegar por resposta:
      - *Reactions*: feedback sobre respostas individuais (nosso foco aqui)
      - *Survey Results*: uma avaliação geral opcional ao final de uma conversa (pesquisa de 1 a 5 estrelas). Ambas aparecem na análise de **Satisfaction**, mas as reações de polegar alimentam especificamente o gráfico **Reactions**.

Interpretação dos dados: uma proporção alta de 👍🏻 em relação a 👎🏻 significa que a maioria das respostas está adequada. Um pico de 👎🏻 em determinadas perguntas pode revelar uma lacuna de conhecimento ou um mal-entendido da IA. Por exemplo, se muitos usuários derem polegar para baixo após perguntar sobre "preços", isso indica que a resposta sobre preços é insatisfatória — talvez desatualizada ou incompleta. Os desenvolvedores devem investigar essas transcrições e melhorar o conteúdo desse tópico.

> [!TIP] Prática recomendada
> Revise regularmente os comentários de feedback negativo. Eles costumam conter pistas diretas, como `"O agente deu a definição errada"` ou `"Não citou uma fonte"`, que você pode resolver atualizando a base de conhecimento ou refinando os prompts.

## 📒 Gerencie o recurso de reações {#managing-the-reactions-feature}

Como o recurso vem ativado por padrão, os criadores devem saber como gerenciá-lo:

- Você pode desabilitar as reações de feedback se não quiser coletar esses dados (ou durante fases de teste). Nas **Generative AI Settings** (configurações de IA generativa) do agente, em **User feedback** (feedback do usuário), há a opção `Collect user reactions to agent messages` (coletar reações dos usuários às mensagens do agente), que pode ser definida como `Off` (desativada) ou `On` (ativada). Por padrão, está `On`.
- Você também pode fornecer um **aviso** aos usuários sobre o uso do feedback. Por exemplo, adicionar uma nota como `"Seu feedback será usado para melhorar o serviço. Não inclua informações sensíveis nos comentários."` Isso é especialmente importante em um agente voltado ao público para garantir transparência e conformidade.

    ![Configurações de feedback do usuário](/operative/11-obtain-user-feedback/assets/11.0_01_UserFeedbackSettings.png)

- **Armazenamento de dados**: todos os registros de feedback, incluindo comentários dos usuários, ficam armazenados no ambiente Dataverse do agente, vinculados às sessões de conversa. Se necessário, usuários avançados podem consultar diretamente a tabela `conversationtranscript` — por exemplo, para exportar todos os dados de feedback e analisá-los offline. Para a maioria das finalidades, porém, a interface de análise integrada é suficiente.

> [!TIP] Prática recomendada
> Se seu agente for público ou voltado a clientes, mantenha o recurso de feedback `On` — ele fornece informações valiosas. Se estiver em uma avaliação limitada ou for apenas interno, você pode desativá-lo temporariamente para evitar confundir os testadores e depois reativá-lo para usuários reais. Sempre siga as diretrizes de privacidade de feedback dos usuários (daí o aviso opcional).

## 📇 Colete feedback por Adaptive Cards — abordagem personalizada {#collecting-feedback-via-adaptive-cards-custom-approach}

Uma alternativa ao recurso integrado é criar uma solicitação personalizada de feedback usando um Adaptive Card. Abordamos Adaptive Cards anteriormente em [Recruit](/pt-br/recruit/10-add-event-triggers/). Como lembrete: Adaptive Cards são basicamente painéis de interface definidos em JSON que você pode incorporar à conversa de um agente para coletar entradas ou exibir informações. Neste contexto, você projeta um cartão que pede feedback — por exemplo, `"Avalie esta resposta"` com um **elemento Input.ChoiceSet** que exibe uma lista suspensa ou botões de opção com valores de feedback para o usuário selecionar; a resposta volta ao agente como dados estruturados.

Diferentemente das reações integradas, esse método exige que o desenvolvedor ou criador configure os tópicos do agente para inserir o cartão e lidar com as respostas. O Copilot Studio permite adicionar um Adaptive Card nos seguintes nós de um tópico:

- **Ask a question** (fazer uma pergunta)
- **Ask with adaptive card** (perguntar com Adaptive Card)
- **Send a message** (enviar uma mensagem)

Isso significa que, depois que o agente gera uma resposta, você pode apresentar imediatamente um Adaptive Card personalizado pedindo feedback antes que a conversa continue.

### Como funciona {#how-it-works}

1. **Gere a resposta e armazene-a**: primeiro, garanta que a resposta do agente esteja disponível para ser incluída no cartão. Por exemplo, a orientação do Copilot Studio sugere usar um nó **Generative Answers** (respostas generativas) para produzir a resposta e salvá-la em uma variável (exemplo: `Global.VarStoreAnswer`). Essa variável pode conter o texto da resposta da IA.

1. **Mostre um Adaptive Card com opções de feedback**: imediatamente após a resposta, adicione um nó compatível com Adaptive Cards para exibir o texto da resposta e pedir feedback. O JSON do cartão define o que o usuário vê — o texto da resposta, uma pergunta como `"Esta resposta foi útil?"` e dois botões de ação (talvez 👍🏻 "Útil" e 👎🏻 "Não foi útil"). Você também pode projetar outros tipos de entrada, como uma avaliação de 5 estrelas, uma caixa de texto para comentários ou opções de múltipla escolha. Adaptive Cards são muito flexíveis, permitindo adaptar o formato da pergunta às suas necessidades.

1. **O usuário seleciona uma opção**: quando o usuário clica em um botão ou envia o cartão, essa ação retorna uma carga de dados ao agente. Normalmente, os botões usam `Action.Submit` com dados personalizados. Por exemplo, um botão pode retornar `{ "Feedback": "Useful" }` e o outro `{ "Feedback": "NotUseful" }`. Um padrão comum é definir valores explícitos na carga de envio, como `"This generated answer was useful"` ou `"This generated answer wasn't useful"`, para que a lógica do tópico possa ramificar de forma confiável. Esses dados retornam como resposta do usuário.

1. **O agente lida com os dados de feedback**: agora cabe à lógica do agente fazer algo com o feedback. Isso pode ser feito usando um tópico ou gatilho para capturar a resposta enviada. Por exemplo, configurar a conversa para que, se a entrada do usuário (do Adaptive Card) for igual a "This generated answer wasn't useful", um tópico específico seja acionado — talvez fazendo outra pergunta, como `"Sinto muito por isso. Você pode dizer o que estava errado?"`. Ou, de forma mais simples, apenas registrar o feedback em uma fonte de dados e confirmar com `"Obrigado pelo feedback!"`, sem interação adicional.

1. **(Opcional) Armazene ou encaminhe o feedback**: o feedback coletado por Adaptive Card não é salvo automaticamente no Analytics como as reações integradas. Se quiser persistir esses dados para análise, armazene-os explicitamente. Por exemplo, chame um fluxo do Power Automate ou uma API para registrar o feedback em um banco de dados ou lista do SharePoint, incluindo contexto, como a pergunta à qual se refere. Alternativamente, como o feedback aparece como parte da transcrição (a seleção é essencialmente uma mensagem do usuário), será salvo nas conversas do Dataverse. Mas estará em formato bruto de texto/JSON e precisará ser extraído para relatórios.

> [!TIP] Prática recomendada
> Adaptive Cards no Copilot Studio são compatíveis com todos os canais suportados pelo agente, mas considere as diferenças de versão do esquema. O Copilot Studio usa Adaptive Cards v1.6 na conversa de teste da Web, mas o Microsoft Teams e alguns outros canais suportam até **v1.5**. Na prática, se você criar um cartão com recursos exclusivos da versão 1.6, ele *poderá não* ser renderizado no Teams. A prática recomendada é usar recursos da v1.5 para compatibilidade ampla ou testar o cartão em cada canal. A boa notícia é que o cartão típico de feedback (texto, botões) é básico e funciona bem em todos os canais.

## 🦜 Por que usar Adaptive Cards para feedback {#why-use-adaptive-cards-for-feedback}

Usar um Adaptive Card para feedback exige esforço adicional de configuração, mas oferece maior flexibilidade e controle. Veja motivos para escolher essa abordagem:

- **Perguntas e interface personalizadas**: você não está limitado a um simples polegar para cima/baixo. Pode pedir uma avaliação de 1 a 5, uma categoria para explicar por que a pessoa gostou ou não da resposta, oferecer uma variedade de respostas (múltipla escolha) ou até fazer uma pergunta aberta para comentários detalhados. Você projeta o conteúdo do cartão de acordo com o cenário.
- **Feedback contextual ou condicional**: talvez você não queira solicitar feedback após cada resposta (para não incomodar o usuário). Com sua própria lógica, pode decidir perguntar apenas após determinados tipos de resposta — por exemplo, após uma explicação longa ou quando a sessão estiver prestes a terminar. Também pode adaptar o texto: se a resposta for uma mensagem de erro, o cartão pode perguntar especificamente `"Desculpe por não conseguir ajudar — esta explicação do erro foi útil?"`. Esse nível de nuance não é possível na interface genérica de polegares.
- **Fluxos de trabalho integrados**: com dados personalizados de feedback, você pode integrar diretamente outros processos. Por exemplo, se um usuário indicar que uma resposta não foi útil, criar automaticamente um chamado para um especialista humano revisar a consulta depois. Ou registrar o feedback na **telemetria do Azure Application Insights** para análise avançada. Essencialmente, o feedback de Adaptive Cards pode se conectar mais facilmente ao seu próprio ciclo de análise ou DevOps. Os dados integrados de polegares ficam um pouco isolados no painel de análise do Copilot, enquanto os dados personalizados podem ser encaminhados para onde você quiser.
- **Marca e tom**: você pode formatar o cartão de acordo com a personalidade do agente ou a identidade visual da organização (dentro dos limites de design dos Adaptive Cards). Até o texto pode ser alterado — por exemplo, `"Avalie esta resposta"` — ou podem ser usados emojis nos botões, oferecendo uma experiência consistente.
- **Coleta adicional de feedback**: o cartão pode pedir mais que um sentimento. Por exemplo, um único cartão pode perguntar `"Isso foi útil? (Sim/Não)"` e, se `"Não"`, incluir uma caixa de texto rápida com `"O que faltou?"`. Tudo pode ser enviado junto. Isso é mais avançado, mas ilustra a flexibilidade.

Em resumo, Adaptive Cards para feedback são ideais quando você precisa de mais que um sinal binário ou quer lidar com o feedback de formas personalizadas. Essa abordagem é frequentemente usada por desenvolvedores que querem experimentar uma coleta além do básico.

## ⭐ Práticas recomendadas para feedback com Adaptive Cards {#best-practices-for-adaptive-card-feedback}

1. **Seja breve e discreto**: os usuários podem se irritar se precisarem preencher uma pesquisa após cada mensagem. Torne o cartão simples — geralmente uma pergunta rápida com dois botões ou uma pequena escala de avaliação. Um padrão prático é mostrar a resposta gerada e adicionar uma solicitação sutil, como `"Resposta gerada, por favor avalie."`. Mantenha o texto curto e educado. Evite cartões muito grandes ou complexos para feedback rotineiro.

1. **Trate a resposta com naturalidade**: quando o usuário clicar no feedback, você pode simplesmente agradecer silenciosamente (não é necessário sempre dizer `"Obrigado pelo feedback"`). Em um cenário de suporte, se alguém disser que a resposta não foi útil, você pode continuar ajudando: `"Sinto muito. Vou esclarecer ou encaminhar sua pergunta."` Isso transforma um feedback negativo em uma oportunidade de recuperar a satisfação.

1. **Tratamento de dados e privacidade**: em termos de armazenamento, os dados de feedback do Adaptive Card são apenas parte da conversa. Eles *não* aparecerão no painel Analytics do Copilot Studio (que acompanha somente o mecanismo integrado de reações). Também não aparecerão automaticamente em auditorias de conformidade (elas normalmente registram que uma mensagem do usuário foi enviada, mas não especificamente o conteúdo de um envio de Adaptive Card). Portanto, se analisar esse feedback for importante, planeje capturá-lo. Você pode criar um fluxo de agente acionado pela conversa para gravar cada entrada de feedback em uma tabela separada do Dataverse ou armazenamento externo, junto de informações relevantes (ID do usuário, pergunta feita etc.). Assim, poderá criar seus próprios relatórios.

1. **Desabilite as reações integradas para evitar duplicação**: se depender totalmente de um cartão personalizado para cada resposta, pode ser sensato desativar o feedback padrão de polegares nas configurações do agente. Caso contrário, os usuários verão duas solicitações de feedback (a interface de polegares e seu cartão) para a mesma resposta, o que é confuso e excessivo. A maioria das implementações escolhe um método ou outro em produção. Você ainda pode usar ambos em contextos diferentes — por exemplo, manter os polegares habilitados para usuários do Teams, mas usar um cartão personalizado em um site próprio. Em qualquer caso, evite bombardear o usuário com solicitações redundantes.

1. **Teste em todos os canais**: como os Adaptive Cards podem ser renderizados de modo ligeiramente diferente no Teams e no chat da Web, teste o ciclo de feedback em cada canal implantado. Verifique se o cartão aparece como esperado e se o envio é recebido pelo agente. Por exemplo, no Teams, garanta que o esquema seja *menor ou igual a 1.5*, como observado anteriormente. Verifique também se o cartão continua fácil de usar nas versões móveis do Teams ou do chat da Web.

> [!NOTE]
> Um padrão útil de implementação é encaminhar valores de Adaptive Cards como "útil/não útil" a um tópico específico de tratamento. Trate os valores de feedback como sinais de intenção que podem acionar uma continuação (por exemplo, recuperação ou encaminhamento) ou simplesmente concluir a interação. Na prática, isso significa editar os tópicos (ou código) do agente para capturar e processar essas respostas JSON.

## 🧇 Resumo comparativo: reações de polegar versus feedback com Adaptive Cards {#comparison-summary-thumbs-reactions-vs-adaptive-card-feedback}

Ambos os métodos buscam melhorar o agente Copilot por meio de entradas dos usuários, mas atendem a necessidades diferentes. Veja uma comparação lado a lado para entender quando usar cada um:

| Recurso/aspecto | Reações integradas de polegar para cima/baixo | Feedback personalizado por Adaptive Card |
| ---------- | ------------ | --------- |
| **Configuração e esforço** | Nenhuma configuração necessária — habilitado por padrão para todos os agentes. Basta implantar o agente, e os usuários verão 👍🏻/👎🏻 em cada resposta. | Exige configuração: você deve adicionar um nó de Adaptive Card aos tópicos, definir seu JSON e tratar os dados enviados. Esforço moderado para desenvolvedores. |
| **Formato do feedback** | Sentimento binário (positivo ou negativo). Os usuários podem adicionar opcionalmente um comentário de texto à avaliação | Totalmente personalizável. Pode ser binário, múltipla escolha, escala de avaliação, entrada de texto ou qualquer combinação. O JSON do cartão define o formato |
| **Experiência do usuário** | Simples e discreta: um clique para polegar para cima/baixo. A opção é apresentada uniformemente em todos os canais (botões de ícones). | Potencial para interação mais rica, mas pode ser intrusiva se usada em excesso. Você controla o texto e a aparência. Mantenha o cartão conciso para não sobrecarregar a interface de conversa |
| **Dados capturados** | Reação (+ comentário opcional). Exemplo: `"polegar para baixo (com comentário: 'resposta irrelevante')"`. Nenhuma categoria estruturada além de positivo/negativo. | Os dados que você projetar. Exemplo: capturar `"Rating: 3 stars"` ou `"FeedbackChoice: NotUseful + Reason: Outdated info"`. O envio do cartão é recebido como carga JSON (pares chave-valor), que você pode analisar |
| **Análise e visibilidade** | Agregadas automaticamente em **Analytics** do Copilot Studio, na seção **Satisfaction**. Mostra o total de 👍🏻 e 👎🏻 e permite filtrar/ver comentários | Não aparece no Analytics do Copilot Studio por padrão. Essas respostas fazem parte do fluxo de conversa (armazenadas em transcrições) e não alimentam os painéis prontos. Você precisa criar seu próprio mecanismo de relatórios para resumir esse feedback. |
| **Extensibilidade** | Limitada (a interface de polegares é fixa). Não é possível alterar a pergunta nem adicionar opções ao mecanismo integrado. Você só pode ativá-lo ou desativá-lo. | Extensível. Você cria o cartão e pode evoluí-lo. Por exemplo, adicionar uma terceira opção `"Parcialmente útil"` ou fazer uma pergunta adicional se a resposta for negativa. Você também decide quando invocá-lo (não precisa ser a cada interação). |
| **Casos de uso ideais** | Monitoramento geral de satisfação com as respostas do agente. Ideal para medir rapidamente a qualidade de cada resposta e acompanhar uma métrica simples de sucesso ao longo do tempo. Ótimo para implantações iniciais, coletando feedback amplo com esforço mínimo. | Feedback profundo ou fluxos personalizados. Útil quando são necessárias informações específicas, por exemplo, qual de várias respostas é melhor, ou ao integrar feedback a outros sistemas (como criar relatórios de bugs ou acionar revisão humana). Também é valioso para coletar feedback em formatos específicos, como *etiquetas de categoria*, não suportados pelas reações integradas. |

Como regra prática (sem trocadilho com o polegar 😆), **comece com o feedback integrado de polegares** em qualquer novo agente — é fácil e oferece valor imediato para entender a satisfação. Conforme a solução amadurecer, se precisar de feedback mais detalhado, experimente a abordagem com Adaptive Cards.

Algumas implementações avançadas usam ambos: por exemplo, mantêm os polegares *habilitados*, mas também fazem uma pergunta direcionada por Adaptive Card ao final da sessão (como uma pequena pesquisa). Assim, você obtém sentimento por resposta (pelas reações) e uma avaliação ou comentário geral da sessão (pelo cartão). No entanto, lembre-se de que o CSAT integrado também é coberto pelo Analytics do Copilot Studio, como destacado anteriormente. Portanto, como aprendemos nesta missão, registre as respostas dos Adaptive Cards para criar relatórios personalizados.

Por fim, para a maioria dos cenários, usar um método de cada vez é mais claro. Se optar por cartões personalizados, geralmente faz sentido desabilitar as reações padrão para fornecer ao usuário um único canal coeso de feedback.

## 🎀 Conclusão (resumo) {#wrapping-it-up-summary}

| ⚡ **Reações integradas: ganhos rápidos** | 🛠️ **Adaptive Cards: solução sob medida** |
| ------------ | ------------ |
| Habilite as reações integradas 👍🏻/👎🏻 para medir rapidamente a satisfação em cada resposta. Isso gera análise instantânea (sem programação) e ajuda a identificar problemas cedo. | Use Adaptive Cards para feedback quando precisar de mais que `sim/não`. Você pode fazer perguntas personalizadas e encaminhar o feedback aos seus próprios repositórios de dados ou fluxos para análises e ações mais profundas. |

## 🧪 Laboratório 11 — Forneça feedback usando interações integradas versus Adaptive Cards (personalizados) {#lab-11-provide-feedback-using-built-in-interactions-vs-adaptive-cards-custom}

Agora forneceremos feedback como usuários pelos seguintes métodos:

1. Interações integradas de usuário e sua revisão na página Analytics do agente.
1. Criação de um Adaptive Card personalizado para coletar feedback quando o usuário indicar insatisfação com 1 ou 2 estrelas na pesquisa CSAT. Exercício bônus de registro desse feedback como evento de telemetria no Azure Application Insights.

### ✨ Pré-requisitos para concluir esta missão {#prerequisites-to-complete-this-mission}

Para que as interações integradas sejam capturadas na página Analytics do agente, ele deve estar publicado. Verifique se o **Interview Agent** está publicado.

### 11.1 Feedback do usuário por interações integradas {#_11-1-user-feedback-through-built-in-interactions}

1. No Microsoft Teams, carregue o Interview Agent e comece a fazer perguntas.

1. Nas respostas, selecione o ícone de **polegar para cima** ao lado da mensagem para fornecer feedback positivo com um comentário ou **polegar para baixo** para fornecer feedback negativo com um comentário.

    1. Exemplos de comentários de feedback positivo

        ```text
        Clara e concisa: a resposta foi fácil de entender e bem estruturada.
        ```

        ```text
        Precisa e relevante: as informações fornecidas estavam corretas e respondiam diretamente à pergunta.
        ```

        ```text
        Útil e acionável: a resposta incluiu etapas práticas ou exemplos que eu poderia aplicar.
        ```

        ```text
        Abrangente: a resposta cobriu todos os aspectos da pergunta sem deixar lacunas.
        ```

        ```text
        Tom envolvente e profissional: a resposta foi amigável, respeitosa e apropriada ao contexto.
        ```

        ```text
        Adaptada ao contexto: a resposta considerou o cenário específico e forneceu orientações personalizadas.
        ```

    1. Exemplos de comentários de feedback negativo

        ```text
        Incompleta ou vaga: a resposta não tinha detalhes ou não respondeu totalmente à pergunta.
        ```

        ```text
        Imprecisa ou enganosa: as informações fornecidas estavam incorretas ou não eram relevantes para a consulta.
        ```

        ```text
        Complexa demais ou difícil de acompanhar: a explicação era confusa ou usava jargões desnecessários.
        ```

    ![Enviar feedback positivo com comentário escrito](/operative/11-obtain-user-feedback/assets/11.1_01_SubmitPositiveFeedback.png)

1. Repita até enviar várias reações com feedback escrito.

### 11.2 Revise a análise integrada {#_11-2-reviewing-built-in-analytics}

Agora revisaremos o feedback enviado na página **Analytics** (análise) do agente.

> [!NOTE]
> As reações e os comentários escritos podem demorar um pouco para aparecer na página Analytics; se não os vir imediatamente, verifique de tempos em tempos.

1. Navegue até a guia **Analytics** do agente e role até **Satisfaction** (satisfação). Na seção **Reactions** (reações), selecione **See details** (ver detalhes). Isso carregará o painel **Reactions**, onde você poderá ver todas as reações positivas e negativas do período e o feedback escrito.

    ![Reações e feedback escrito enviados](/operative/11-obtain-user-feedback/assets/11.2_01_Reactions.png)

### 11.3 Crie um Adaptive Card para coletar feedback personalizado {#_11-3-build-adaptive-card-to-collect-custom-feedback}

Neste exercício, implementaremos um processo no **Hiring Agent** para coletar feedback personalizado em resposta à pesquisa CSAT integrada. Quando o usuário responder com 1 ou 2 estrelas, queremos coletar feedback adicional para entender sua insatisfação. Isso também oferecerá aprendizado prático sobre como modificar tópicos de sistema existentes.

Você aprenderá a:

1. Criar um tópico personalizado com o Adaptive Card personalizado para capturar feedback.
1. Modificar um tópico de sistema existente, **End of conversation** (fim da conversa), no qual uma condição encaminhará ao novo tópico que lida com o feedback personalizado.

Vamos lá!

#### 11.3.1 Crie um tópico personalizado {#_11-3-1-create-a-new-custom-topic}

1. No **Hiring Agent**, acesse a guia **Topics** (tópicos). Selecione **+Add a topic** (adicionar um tópico) e **From blank** (em branco).

    ![Adicionar tópico em branco](/operative/11-obtain-user-feedback/assets/11.3.1_01_AddTopicFromBlank.png)

1. Nomeie o tópico assim:

    ```text
    Capture CSAT dissatisfied feedback
    ```

    No nó Trigger (gatilho), selecione o ícone de setas **Change trigger** (alterar gatilho) e **It's redirected to** (é redirecionado para). Esse novo tópico será acionado quando for explicitamente chamado por um tópico existente pelo nó **Go to another topic** (ir para outro tópico).

    ![Renomear tópico e configurar gatilho](/operative/11-obtain-user-feedback/assets/11.3.1_02_RenameTopicAndConfigureTrigger.png)

1. Em seguida, adicionaremos um nó que exibirá o Adaptive Card personalizado ao usuário. Esse cartão coletará o feedback de insatisfação com base na resposta CSAT. Selecione o **ícone +** e o nó **Ask with adaptive card** (perguntar com Adaptive Card).

    ![Adicionar nó Ask with Adaptive Card](/operative/11-obtain-user-feedback/assets/11.3.1_03_AskWithAdaptiveCardNode.png)

1. Agora é hora de configurar o cartão 😊 Selecione o nó, e o painel **Adaptive Card Node properties** (propriedades do nó de Adaptive Card) aparecerá. Editaremos o JSON. Selecione **Edit adaptive card** (editar Adaptive Card).

    ![Editar Adaptive Card](/operative/11-obtain-user-feedback/assets/11.3.1_04_EditAdaptiveCard.png)

1. Este é o **Adaptive Card Designer** (designer de Adaptive Cards), onde você pode projetar o cartão e ver o design em tempo real. Clique no **Card payload editor** (editor da carga do cartão), selecione todas as linhas usando *Ctrl + A* no Windows ou *Command + A* no Mac e exclua-as. **Cole** o JSON do [arquivo JSON CSAT Feedback (em inglês)](https://raw.githubusercontent.com/microsoft/agent-academy/refs/heads/main/docs/operative/11-obtain-user-feedback/assets/11.3.1_CSATFeedback.json).

    ![Limpar JSON padrão e colar do arquivo CSATFeedback.json](/operative/11-obtain-user-feedback/assets/11.3.1_05_UpdateJSON.png)

1. Observe que **Card Preview** (visualização do cartão) agora inclui elementos que exibem texto e uma lista de dispositivos disponíveis. Selecione **Save** (salvar).

    ![Cartão atualizado](/operative/11-obtain-user-feedback/assets/11.3.1_06_CardUpdated.png)

1. Selecione **Preview** (visualizar) para ver o cartão em diferentes larguras. A visualização será carregada com diferentes saídas conforme a largura. O JSON considera o design responsivo, de modo que larguras estreitas mostrarão um layout diferente do padrão.

    ![Visualizar larguras do cartão](/operative/11-obtain-user-feedback/assets/11.3.1_08_PreviewCardWidths.png)

1. Saia de **Preview** selecionando o **ícone x** ou **Close** (fechar). Depois feche o painel **Adaptive Card Node properties** selecionando **X Close**.

1. Na tela de criação do tópico, você verá o cartão. Role até o final do nó para ver as variáveis de saída. `notesId` e `ratingId` foram definidos nas propriedades dos elementos. Essas duas variáveis armazenarão valores dos elementos do cartão com os quais os usuários interagirem. Esses valores serão usados no exercício bônus deste laboratório.

    ![Saídas do cartão](/operative/11-obtain-user-feedback/assets/11.3.1_09_CardOutputs.png)

#### 11.3.2 Modifique o tópico de sistema End of Conversation {#_11-3-2-modify-end-of-conversation-system-topic}

Agora atualizaremos o tópico de sistema **End of Conversation** para redirecionar ao tópico personalizado **Capture CSAT dissatisfied feedback** criado anteriormente.

1. Navegue até a guia **Topics** (tópicos). Selecione **System** (sistema) e o tópico de sistema **End of Conversation**.

    ![Selecionar tópico de sistema End of Conversation](/operative/11-obtain-user-feedback/assets/11.3.2_01_SelectEndOfConversationTopic.png)

1. Role até o nó **Condition** (condição) que verifica a variável `SurveyResponse`. Selecione o **ícone +** abaixo do nó e **Add node** (adicionar nó).

    ![Adicionar nó](/operative/11-obtain-user-feedback/assets/11.3.2_02_AddNode.png)

1. Selecione **Variable management** (gerenciamento de variáveis) e **Set a variable value** (definir valor de variável).

    ![Selecionar nó Set a variable value](/operative/11-obtain-user-feedback/assets/11.3.2_03_SelectSetAVariableValue.png)

1. Selecione **Create a new variable** (criar uma variável). Isso declara uma variável que armazenará a resposta do usuário ao nó de pergunta CSAT.

    ![Selecionar criação de variável](/operative/11-obtain-user-feedback/assets/11.3.2_04_SelectCreateANewVariable.png)

1. Selecione a variável e atualize seu nome no painel **Variable properties** (propriedades da variável) para:

    ```text
    VarCSATRating
    ```

    No campo **To value** (para valor), insira `0`.

    > [!NOTE] Finalidade do campo To value
    > Esta é uma variável numérica que armazenará a avaliação CSAT.

    ![Configurar propriedades da variável](/operative/11-obtain-user-feedback/assets/11.3.2_05_ConfigureVariableProperties.png)

1. No nó **CSAT Question** (pergunta CSAT), selecione o ícone de **reticências ...** e **Properties** (propriedades).

    ![Selecionar propriedades do nó CSAT Question](/operative/11-obtain-user-feedback/assets/11.3.2_06_CSATQuestionProperties.png)

1. No painel **CSAT Question properties** (propriedades da pergunta CSAT), haverá um campo para referenciar a variável que salvará a avaliação selecionada pelo usuário final. Insira o seguinte, que referencia a variável criada anteriormente:

    ```text
    Topic.VarCSATRating
    ```

    ![Referenciar variável nas propriedades de CSAT Question](/operative/11-obtain-user-feedback/assets/11.3.2_07_CSATQuestionProperties.png)

1. Em seguida, adicionaremos lógica ao tópico para redirecionar ao tópico personalizado **Capture CSAT dissatisfied feedback** quando o usuário responder com 1 ou 2 estrelas. Selecione o **ícone +** abaixo do nó **CSAT Question** e **Add a condition** (adicionar uma condição).

    ![Adicionar nó de condição](/operative/11-obtain-user-feedback/assets/11.3.2_08_AddAConditionNode.png)

1. O nó **Condition** foi adicionado ao tópico de sistema.

    > [!NOTE] Lógica a aplicar ao nó Condition
    > - Se a avaliação CSAT do usuário for `3`, `4` ou `5`, o fluxo de conversa seguirá a ramificação ligada a essa condição. Esse será o caminho de feedback positivo (satisfeito) para avaliações `3` ou superiores.
    > - Se a avaliação for `1` ou `2`, o fluxo seguirá a ramificação **All other conditions** (todas as outras condições). Esse será o caminho de feedback negativo (insatisfeito) para avaliações inferiores a `3`.

    No nó **Condition**, selecione o ícone de **maior que** para definir a variável.

    ![Selecionar uma variável](/operative/11-obtain-user-feedback/assets/11.3.2_09_SelectAVariable.png)

1. Selecione a variável **VarCSATRating**.

    ![Selecionar variável VarCSATRating](/operative/11-obtain-user-feedback/assets/11.3.2_10_SelectVarCSATRating.png)

1. Para o **operador** da condição, selecione `is greater or equal to` (é maior ou igual a).

    > [!NOTE] Importância do operador em uma condição
    > Isso verifica se VarCSATRating atinge ou ultrapassa um limite especificado.

    Em **Value** (valor), insira o inteiro:

    ```text
    3
    ```

    > [!NOTE] Importância de Value
    > Este é o número limite. A condição será `true` se VarCSATRating for maior ou igual a `3`.

    ![Adicionar valor inteiro](/operative/11-obtain-user-feedback/assets/11.3.2_11_AddIntegerValue.png)

1. Agora vamos concluir a lógica para quando a avaliação for inferior a `3` (quando o usuário responder com 1 ou 2 estrelas). Na ramificação **All other conditions**, selecione o **ícone +** para adicionar um nó. Selecione **Topic management** (gerenciamento de tópicos) e **Go to another topic >** (ir para outro tópico).

    ![Adicionar nó no caminho de outras condições](/operative/11-obtain-user-feedback/assets/11.3.2_12_AddNodeInOtherConditionsPath.png)

1. Selecione o tópico personalizado **Capture CSAT dissatisfied** criado anteriormente.

    ![Selecionar tópico personalizado Capture CSAT dissatisfied](/operative/11-obtain-user-feedback/assets/11.3.2_13_SelectCaptureCSATDissatisfiedFeedbackTopic.png)

1. O tópico será adicionado à ramificação. Agora o tópico **End of Conversation** chamará explicitamente o tópico personalizado **Capture CSAT dissatisfied** quando o usuário responder à pergunta CSAT com 1 ou 2 estrelas.

    ![Redirecionar ao tópico personalizado Capture CSAT dissatisfied](/operative/11-obtain-user-feedback/assets/11.3.2_14_RedirectNodeAdded.png)

1. **Salve** o tópico.

1. Vamos testar o agente selecionando o ícone de **nova sessão de teste** e inserindo uma pergunta. Pode ser qualquer pergunta; o objetivo é enviar uma resposta CSAT para coletar feedback de uma avaliação inferior a 3 estrelas.

    ![Nova sessão de teste e pergunta](/operative/11-obtain-user-feedback/assets/11.3.2_15_NewTestAndAskQuestion.png)

1. O agente retornará uma resposta.

    ![Resposta do agente](/operative/11-obtain-user-feedback/assets/11.3.2_16_AgentResponse.png)

1. Para acionar o tópico de sistema **End of Conversation**, insira:

    ```text
    end conversation
    ```

    ![Acionar o tópico de sistema de fim da conversa](/operative/11-obtain-user-feedback/assets/11.3.2_17_EndConversation.png)

1. O tópico **End of Conversation** será acionado, como vemos pelo texto (pergunta) do nó **Ask a question** (fazer uma pergunta). Selecione **Yes** (sim) na pergunta sobre encerrar a conversa.

    ![Sim, encerrar a conversa](/operative/11-obtain-user-feedback/assets/11.3.2_18_YesEndConversation.png)

1. Em seguida, veremos a próxima pergunta do tópico de sistema, sobre se nossa pergunta foi respondida. Selecione **Yes** (sim).

    ![Sim, a pergunta foi respondida](/operative/11-obtain-user-feedback/assets/11.3.2_19_YesToAnsweringQuestion.png)

1. Agora veremos a pergunta CSAT. Selecione 1 ou 2 estrelas como avaliação.

    ![Avaliação CSAT](/operative/11-obtain-user-feedback/assets/11.3.2_20_CSATSurvey.png)

1. Como a avaliação enviada é inferior a 3, veremos que o tópico **End of Conversation** redirecionou ao tópico personalizado **Capture CSAT dissatisfied feedback**. Selecione uma das opções.

    ![Redirecionar ao tópico personalizado Capture CSAT dissatisfied](/operative/11-obtain-user-feedback/assets/11.3.2_21_RedirectToTopicForCustomFeedback.png)

1. Selecione **Add comment** (adicionar comentário) ou o **ícone de acento circunflexo ^** para adicionar feedback escrito. Veja exemplos de comentários para cada motivo selecionado.

    - The agent didn't understand my responses or questions accurately (o agente não entendeu minhas respostas ou perguntas corretamente)

        ```text
        Tentei explicar minha situação claramente, mas o agente continuou dando respostas irrelevantes. Parecia que não estava interpretando minha entrada corretamente.
        ```

    - The process was confusing or difficult to navigate (o processo era confuso ou difícil de navegar)

        ```text
        Eu não sabia o que fazer em seguida durante a interação. O fluxo da conversa não era intuitivo, e precisei adivinhar como continuar.
        ```

    - I had technical issues during the interaction (e.g., errors, delays) (tive problemas técnicos durante a interação, como erros ou atrasos)

        ```text
        O agente travou no meio e ficou um tempo sem responder. Também houve atrasos, e precisei atualizar a página para continuar.
        ```

    - All of the above (todas as opções acima)

        ```text
        A experiência foi frustrante em geral. O agente entendeu mal minhas perguntas, a interface era difícil de acompanhar e encontrei vários problemas técnicos.
        ```

    Em seguida, selecione **Submit** (enviar).

    ![Feedback escrito e envio](/operative/11-obtain-user-feedback/assets/11.3.2_22_WrittenFeedbackAndSubmit.png)

1. O agente retomará o tópico **End of Conversation**, pois a atividade de **Capture CSAT dissatisfied** foi concluída. Ele continuará perguntando se pode ajudar em mais alguma coisa. Selecione **No** (não).

    ![Retomada do tópico de sistema End of Conversation](/operative/11-obtain-user-feedback/assets/11.3.2_23_ResumesEndOfConversationTopic.png)

1. O último nó envia uma mensagem final, e o tópico **End of Conversation** é concluído.

    ![Tópico de sistema End of Conversation concluído](/operative/11-obtain-user-feedback/assets/11.3.2_24_EndOfConversationTopicCompleted.png)

Ótimo trabalho! 🙌🏻 Você adicionou um tópico personalizado com Adaptive Card que lida com feedback escrito para avaliações CSAT inferiores a `3`. Vamos avançar registrando isso como um evento no **Azure Application Insights**.

### 11.4 BÔNUS: registre telemetria no Azure Application Insights {#_11-4-bonus-logging-telemetry-to-azure-application-insights}

Neste exercício, você aprenderá a usar o nó **Log custom telemetry event** (registrar evento de telemetria personalizado) para registrar um evento no **Azure Application Insights**.

#### Pré-requisito {#prerequisite}

- Você precisa ter um [recurso do Application Insights (em inglês)](https://learn.microsoft.com/azure/azure-monitor/app/create-workspace-resource?tabs=portal#create-an-application-insights-resource) configurado no **Azure**.
- Você também precisa acessar esse recurso para obter o valor de **Connection string** (cadeia de conexão).

Vamos começar!

1. Navegue até o tópico personalizado **Capture CSAT dissatisfied** e selecione o **ícone +** abaixo do nó **Ask with adaptive card**.

    Selecione **Advanced** (avançado) e **Log a custom telemetry event** (registrar um evento de telemetria personalizado).

    ![Adicionar nó Log a Custom Telemetry Event](/operative/11-obtain-user-feedback/assets/11.4_01_AddLogACustomTelemetryEvent.png)

1. Selecione as **reticências ...** e **Properties** (propriedades).

    ![Selecionar propriedades](/operative/11-obtain-user-feedback/assets/11.4_02_SelecProperties.png)

1. Agora definiremos Event name (nome do evento) como:

    ```text
    CSAT Dissatisfied
    ```

    Para Properties (propriedades), usaremos uma fórmula Power Fx que referencia a avaliação e o feedback escrito. Selecione o ícone de **reticências ...**.

      Para saber mais, expanda o bloco de aprendizado adicional a seguir.

    ::: details Aprendizado adicional: Event name e Properties

    🏷️ **Event name** (nome do evento)

    - Este é o **identificador** do evento de telemetria que você quer registrar.
    - Pense nele como o "rótulo" do evento para reconhecê-lo e filtrá-lo facilmente depois nas ferramentas de análise ou monitoramento.

    🦋 **Exemplo**

    - Se quiser acompanhar quando um usuário envia feedback negativo, pode nomear o evento como `CSAT Dissatisfied`.

    🌿 **Properties** (propriedades)

    - As propriedades a acompanhar — dados específicos relacionados ao evento, como variáveis, entradas do usuário ou detalhes de erros.

    🦋 **Exemplo**

    - Pode ser uma combinação de valores enviados pelo Adaptive Card.

    ![Propriedades do evento de telemetria personalizado](/operative/11-obtain-user-feedback/assets/11.4_03_EnterEventName.png)

    :::

1. Selecione a guia **Formula** (fórmula) e insira a seguinte fórmula Power Fx.

    ```text
    "Feedback: " & Text(Topic.ratingId) & ", " & "Comment: " & If(IsBlank(Topic.notesId), "NA", Topic.notesId)
    ```

    > [!NOTE] Entenda a fórmula
    > 1. `"Feedback: "`
    >     - Adiciona o rótulo `"Feedback: "` no início.
    > 1. `Text(Topic.ratingId):`
    >     - Converte o valor de `Topic.ratingId` (a avaliação do usuário, por exemplo, um número de 1 a 5) para texto e o acrescenta.
    > 1. `", "`
    >     - Adiciona uma vírgula e um espaço para separação.
    > 1. `"Comment: "`
    >     - Adiciona o rótulo "Comment: ".
    > 1. `If(IsBlank(Topic.notesId), "NA", Topic.notesId)`
    >     - Verifica se `Topic.notesId` (o comentário escrito pelo usuário) está em branco. Se estiver, adiciona `"NA"` (não disponível); caso contrário, adiciona o comentário real.
    >
    > **Exemplo**
    >
    > - Se o usuário der avaliação 2 e escrever "Too slow", o resultado será `Feedback: 2, Comment: Too slow`

    **Resumo**

    - Esta fórmula é usada para registrar ou exibir tanto o feedback numérico quanto qualquer comentário escrito em um formato claro e combinado, tratando casos em que o comentário esteja ausente.

    ![Inserir fórmula](/operative/11-obtain-user-feedback/assets/11.4_04_EnterFormula.png)

1. **Salve** o tópico.

1. Em seguida, vincularemos o agente ao recurso do Application Insights. Selecione **Settings** (configurações).

    ![Configurações do agente](/operative/11-obtain-user-feedback/assets/11.4_05_AgentSettings.png)

1. Selecione **Advanced** (avançado) e **Application Insights**.

    ![Configurações do Application Insights](/operative/11-obtain-user-feedback/assets/11.4_06_ApplicationInsightSettings.png)

1. Abra o recurso do Application Insights em um novo navegador e, em **Overview** (visão geral), selecione o ícone de cópia no campo **Connection string** (cadeia de conexão). Isso copiará o valor da cadeia de conexão.

    ![Copiar valor da cadeia de conexão](/operative/11-obtain-user-feedback/assets/11.4_07_CopyConnectionStringValue.png)

1. Volte ao Copilot Studio e cole o valor copiado no campo **Connection string**.

    **Salve** as configurações atualizadas.

    ![Colar cadeia de conexão e salvar](/operative/11-obtain-user-feedback/assets/11.4_08_PasteConnectionStringAndSave.png)

1. Agora podemos testar se o evento de telemetria é registrado no Application Insights quando a avaliação CSAT é 1 ou 2 estrelas. Repetiremos as etapas anteriores fazendo uma pergunta ao agente e, após sua resposta, inserindo o seguinte para acionar o tópico **End of conversation**:

    ```text
    end conversation
    ```

    ![Acionar tópico de sistema de fim da conversa](/operative/11-obtain-user-feedback/assets/11.3.2_17_EndConversation.png)

1. Selecione **Yes** (sim) na pergunta sobre encerrar a conversa.

    ![Sim, encerrar a conversa](/operative/11-obtain-user-feedback/assets/11.3.2_18_YesEndConversation.png)

1. Em seguida, veremos a próxima pergunta do tópico de sistema, sobre se nossa pergunta foi respondida. Selecione **Yes** (sim).

    ![Sim, a pergunta foi respondida](/operative/11-obtain-user-feedback/assets/11.3.2_19_YesToAnsweringQuestion.png)

1. Agora veremos a pergunta CSAT. Selecione 1 ou 2 estrelas como avaliação.

    ![Avaliação CSAT](/operative/11-obtain-user-feedback/assets/11.3.2_20_CSATSurvey.png)

1. O tópico **End of Conversation** redirecionou ao tópico personalizado **Capture CSAT dissatisfied feedback**.

    Selecione uma das opções e adicione feedback escrito selecionando **Add comment** (adicionar comentário) ou o **ícone de acento circunflexo ^**.

    Depois, selecione **Submit** (enviar).

    ![Feedback escrito e envio](/operative/11-obtain-user-feedback/assets/11.4_14_SubmitFeedback.png)

1. O agente retomará o tópico **End of Conversation**, pois a atividade de **Capture CSAT dissatisfied** foi concluída. Ele continuará perguntando se pode ajudar em mais alguma coisa. Selecione **No** (não).

    ![Retomada do tópico de sistema End of Conversation](/operative/11-obtain-user-feedback/assets/11.3.2_23_ResumesEndOfConversationTopic.png)

1. O último nó envia uma mensagem final, e o tópico **End of Conversation** é concluído.

    ![Tópico de sistema End of Conversation concluído](/operative/11-obtain-user-feedback/assets/11.3.2_24_EndOfConversationTopicCompleted.png)

1. Agora vamos verificar o evento personalizado registrado no Application Insights!

    Volte ao navegador com o recurso do Application Insights e selecione **Events** (eventos) no menu à esquerda. Selecione `Any Custom Event` (qualquer evento personalizado) no campo suspenso **Who used** (quem usou) e, no campo suspenso **Events**, selecione o evento **CSAT Dissatisfied** criado no Copilot Studio. Isso mostrará somente eventos personalizados com esse nome.

    ![Eventos do Application Insights](/operative/11-obtain-user-feedback/assets/11.4_17_Events.png)

1. Role para baixo e selecione **View More Insights** (ver mais insights).

    ![Ver mais insights](/operative/11-obtain-user-feedback/assets/11.4_18_ViewMoreInsights.png)

1. Aqui você pode ver mais informações sobre o evento personalizado registrado pelo agente.

    > [!NOTE] Como esse evento personalizado se vincula ao agente
    > Nosso evento **CSAT Dissatisfied** corresponde a um sinal de telemetria que indica que o usuário relatou insatisfação na pesquisa CSAT após enviar feedback pelo Adaptive Card. Registrar um evento personalizado no Application Insights ajuda a acompanhar ações específicas ou sinais de feedback dos usuários em agentes criados no Copilot Studio.

    Role até **Event Statistics** (estatísticas de eventos) e selecione **CSAT Dissatisfied**.

    ![Ver insights do evento](/operative/11-obtain-user-feedback/assets/11.4_19_ViewEventInsights.png)

1. Agora visualizamos os **detalhes da transação de ponta a ponta**, que aprofundam a telemetria do evento. Eles mostram que 1 evento foi registrado na guia Traces & events (rastreamentos e eventos).

    - O painel **Event Summary** (resumo do evento), à esquerda, exibe a hora local, o tipo e os detalhes. A coluna Details (detalhes) normalmente referencia o `event name` e suas `customDimensions` associadas (metadados).
    - O painel **Event Properties** (propriedades do evento), à direita, exibe a composição do evento. As **Custom properties** (propriedades personalizadas) são dimensões personalizadas enviadas com o evento.
        - A propriedade `SerializedData` armazena a mensagem real de feedback, que inclui problemas técnicos e comentários dos usuários.
        - Outras propriedades, como `DesignMode`, `channelId` e `conversationId`, fornecem contexto sobre onde e como o evento ocorreu.

    ![Informações do evento personalizado](/operative/11-obtain-user-feedback/assets/11.4_20_CustomEventInformation.png)

1. Vamos aprender outra forma de consultar eventos registrados no Application Insights. Com o tempo, você pode ter um grande conjunto de eventos de diferentes serviços. Para consultá-los, podemos executar uma consulta Kusto (uma linguagem de consulta) nos dados do Application Insights.

    No menu à esquerda, selecione **Logs**, e a caixa de diálogo **Queries hub** (central de consultas) será carregada automaticamente. Saia selecionando o **ícone X**.

    ![Sair da caixa de diálogo Queries hub](/operative/11-obtain-user-feedback/assets/11.4_21_QueryLogs.png)

1. Por padrão, você verá uma lista de consultas executadas anteriormente. Para consultar dados, selecione **Select a table** (selecionar uma tabela).

    ![Selecionar tabela para consulta](/operative/11-obtain-user-feedback/assets/11.4_22_SelectATable.png)

1. Selecione a tabela `customEvents` e **Run** (executar). Isso executará uma consulta nessa tabela.

    ![Executar consulta customEvents](/operative/11-obtain-user-feedback/assets/11.4_23_RunCustomEvents.png)

1. Os resultados da consulta serão exibidos. Por padrão, serão mostrados eventos das últimas *24 horas*, limitados a *1000 resultados*.

    ![Resultados de customEvents](/operative/11-obtain-user-feedback/assets/11.4_24_customEventsResults.png)

1. A exibição atual é **Simple mode** (modo simples). Vamos alterá-la para **KQL mode** (modo KQL) para aplicar uma consulta Kusto.

    ![Selecionar modo KQL](/operative/11-obtain-user-feedback/assets/11.4_25_SelectKQLmode.png)

1. Para a consulta Kusto, insira:

    ```text
    customEvents
    | extend FeedbackData = customDimensions['SerializedData']
    | where name == "CSAT Dissatisfied"
    ```

    **Execute** a consulta.

    > [!NOTE] Explicação
    > - `customEvents`
    >   - Refere-se à tabela do Application Insights que armazena todos os eventos de telemetria personalizados.
    >
    > - `| extend FeedbackData = customDimensions['SerializedData']`
    >   - Adiciona uma coluna chamada `FeedbackData` a cada linha, extraindo o valor do campo `SerializedData` dentro de `customDimensions` (um dicionário de dados personalizados anexado ao evento).
    >
    > - `| where name == "CSAT Dissatisfied"`
    >   - Filtra os resultados para incluir apenas eventos cujo nome seja exatamente "CSAT Dissatisfied" (ou seja, somente eventos de feedback de avaliações CSAT insatisfeitas).
    >
    > **Resumo**
    >
    > Essa consulta recupera todos os eventos personalizados chamados "CSAT Dissatisfied" e extrai os dados de feedback serializados para análise posterior. É útil para revisar o feedback negativo enviado pelos usuários.

    ![Consulta Kusto](/operative/11-obtain-user-feedback/assets/11.4_26_KustoQuery.png)

1. Os resultados serão exibidos. Expanda um deles.

    ![Resultados da consulta](/operative/11-obtain-user-feedback/assets/11.4_27_Results.png)

1. Role para baixo e verá a nova coluna FeedbackData definida na consulta Kusto.

    ![Coluna FeedbackData](/operative/11-obtain-user-feedback/assets/11.4_28_ExtendSerializedData.png)

## ✅ Missão concluída {#mission-complete}

Parabéns! 👏🏻 Excelente trabalho, Operative.

Nesta missão final, você aprendeu a fechar o ciclo de feedback dos agentes:

**✅ Feedback integrado**
Você aprendeu a fornecer feedback como usuário e onde revisar a análise de feedback.

**✅ Adaptive Cards (personalizados)**
Você aprendeu a coletar feedback usando um Adaptive Card e registrar telemetria no Azure Application Insights.

O feedback é fundamental para melhorias iterativas nos agentes! Não é opcional. É assim que bons agentes se tornam excelentes.

## 🎯 Próximos passos {#whats-next}

Agora você tem tudo de que precisa para levar o agente **do protótipo à produção**.

Não repetiremos a orientação de publicação aqui, pois você já dominou essa habilidade no curso **Recruit**. As mesmas etapas se aplicam:

- Publique o agente no **Microsoft Teams**
- Compartilhe com usuários reais
- Comece a coletar feedback
- Itere

Se precisar revisar, visite novamente o [módulo de publicação de Recruit](/pt-br/recruit/11-publish-your-agent/) e volte para terminar com êxito.

> [!IMPORTANT]
> Se estiver usando uma licença de avaliação, a publicação fica desabilitada por padrão. Siga a [etapa 4 da configuração do curso Recruit](/pt-br/recruit/00-course-setup/#step-4-enable-ability-to-publish-with-the-copilot-studio-trial) para habilitá-la. Não é necessário publicar para obter um selo por este laboratório.

## 🏁 Etapa final: implante e conquiste seu selo {#final-step-deploy-earn-your-badge}

🚀 **Publique seu agente**  
📊 **Verifique se o feedback está sendo coletado**  
🏅 **Solicite seu selo Operative**

Você concluiu Agent Academy: Operative e sabe criar um sistema multiagente para o mundo real.

O campo é seu.

👉 **[Solicite](/pt-br/operative/course-completion-badges-operative/) seu selo Operative**  

## 📚 Recursos táticos {#tactical-resources}

📖 [Colete feedback de polegar para cima/baixo e comentários para seus agentes (em inglês)](https://learn.microsoft.com/power-platform/release-plan/2025wave1/microsoft-copilot-studio/collect-thumbs-up-or-down-feedback-comments-agents?source=recommendations?WT.mc_id=power-188561-ebenitez)

📖 [Habilite feedback aprimorado do usuário para o Copilot e experiências relacionadas (em inglês)](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/copilot/enable-copilot-feedback?WT.mc_id=power-188561-ebenitez)

📖 [Analise a eficácia de agentes conversacionais (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/analytics-improve-agent-effectiveness?WT.mc_id=power-188561-ebenitez)

📖 [Telemetria do Application Insights com Microsoft Copilot Studio (em inglês)](https://learn.microsoft.com/dynamics365/guidance/resources/copilot-studio-appinsights?WT.mc_id=power-188561-ebenitez)

📖 [Pergunte com Adaptive Cards (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/authoring-ask-with-adaptive-card?WT.mc_id=power-188561-ebenitez)

<analytics-tag section="operative" mission="11-obtain-user-feedback" />
