---
prev:
  text: Adicione gatilhos de eventos
  link: /pt-br/operative/04-automate-triggers
next:
  text: Segurança de IA e moderação de conteúdo
  link: /pt-br/operative/06-ai-safety
short-description: Personalize os modelos de agentes para maximizar o impacto e o engajamento
difficulty: 2
codename: OPERATION ARCHETYPE
time: 45
tags:
  - models
products: [copilot-studio, azure, dataverse]
industries:
  - hr
created-date: 2026-01-14
last-edited-date: 2026-03-11
---
# 🚨 Missão 05: entenda os modelos de agentes e a formatação de respostas {#mission-05-understanding-agent-models-and-response-formatting}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos da interface permanecem em inglês e são explicados em português.

<mission-meta />

[![Seleção de modelos](/operative/05-model-selection/assets/05-model-selection_Thumbnail_PlayButton.png)](https://youtu.be/c5rqNQt2Mmc?si=zrJ7nQYoto9UlHFj "Assista ao passo a passo no YouTube (em inglês)")

## 🎯 Resumo da missão {#mission-brief}

Boas-vindas de volta, agente. Na [missão 02](/pt-br/operative/02-agent-instructions/), você aprendeu como instruções sólidas moldam o comportamento do agente.

Agora é hora de escolher o cérebro.

Na **Operation Archetype**, você aprenderá a selecionar o modelo de IA certo para seu agente e a testar mudanças de modelo para ver o impacto na qualidade, na estrutura e na profundidade das respostas. Diferentes modelos podem responder mais rápido ou mais devagar, ser mais concisos ou detalhados e lidar de maneiras diferentes com raciocínio complexo. Você também aprenderá a elaborar formatos de resposta que se conectem aos usuários de maneira humana.

Ao final desta missão, você poderá escolher um modelo com confiança com base no seu cenário e validar essa escolha comparando os resultados.

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. Como entender e selecionar o modelo de IA ideal para o caso de uso do agente
1. Como comparar diferentes recursos e características de desempenho dos modelos
1. Como trocar o modelo do agente
1. Como configurar a formatação das respostas para melhorar a legibilidade e a experiência do usuário
1. Como testar e avaliar diferenças na saída ao mudar de modelo

## 🤔 O que é o modelo do agente? {#what-is-the-agent-model}

O _modelo do agente_ é o mecanismo de IA generativa subjacente que produz as respostas do seu agente Copilot. O Copilot Studio permite selecionar qual modelo o agente usa, possibilitando aproveitar diferentes pontos fortes (velocidade, qualidade da saída, custo etc.) de acordo com o cenário. O modelo escolhido determina como o agente pensa e responde; por exemplo, um modelo pode responder mais rápido, outro pode produzir respostas mais detalhadas, enquanto outro pode se destacar em raciocínio complexo.

### 🎭 Por que isso importa {#why-it-matters}

Selecionar o modelo apropriado garante que o agente tenha o melhor desempenho no seu caso de uso. Cada modelo disponível tem recursos e especializações distintos; portanto, alinhar o modelo aos requisitos (como respostas rápidas versus análise profunda) pode melhorar a satisfação do usuário e gerenciar custos.

### 🪁 Modelos disponíveis {#available-models}

O Copilot Studio oferece suporte a modelos da OpenAI e da Anthropic. Cada modelo terá uma etiqueta de categoria e uma de disponibilidade.

#### Categorias de uso dos modelos {#model-use-categories}

Diferentes modelos são projetados para tarefas específicas. Selecionar o modelo certo melhora o desempenho do agente. Por exemplo, use um modelo Deep para tomada de decisões complexas ou um General para tópicos amplos de conversa.

A tabela abaixo apresenta as etiquetas dos modelos, seus pontos fortes e as principais considerações — [fonte (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/authoring-select-agent-model#model-use-categories).

| Etiqueta | Descrição | Pontos fortes | Latência | Custo | Profundidade de raciocínio |
| ------- | ---------- | ---------- | ------------- | ----------- | ----------- |
| **Deep** | Otimizado para raciocínio deliberado com várias etapas e fluxos de trabalho apoiados por ferramentas. | Análises complexas, raciocínio com múltiplos saltos, análise de políticas e contratos, solução de problemas com etapas em vários sistemas e síntese de documentos longos com citações | Mais alta | Mais alto | Várias etapas, uso intenso de ferramentas |
| **Auto** | Otimizado para cobrir cargas de trabalho mistas; encaminha consultas dinamicamente. | Agentes de suporte e de funcionários com intenções mistas, combinando conhecimento e ações, e suporte ao cliente de nível 0 com complexidade imprevisível | Variável | Variável | Várias etapas, uso intenso de ferramentas |
| **General** | Otimizado para velocidade e custo em conversas cotidianas e fundamentação leve. | Redação, reescrita, resumo e tradução, respostas fundamentadas no estilo de perguntas frequentes e automação simples de ações | Mais baixa | Mais baixo | Superficial a moderada |

#### Disponibilidade dos modelos {#model-availability}

Os modelos são lançados em etapas. Você pode explorar opções de ponta, como modelos Experimental ou Preview, ou continuar com um modelo estável, totalmente testado e de disponibilidade geral.

A tabela abaixo explica as etiquetas de disponibilidade — [fonte (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/authoring-select-agent-model#model-use-categories).

| Etiqueta | Descrição |
| ----- | ------------- |
| **Experimental** | Usado para experimentação e não recomendado para produção. Sujeito aos termos de versão prévia e pode ter limitações de disponibilidade e qualidade. Consulte [Limitações de modelos experimentais e de versão prévia (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/authoring-select-agent-model#limitations-of-experimental-and-preview-models). |
| **Preview** | Eventualmente se tornará um modelo de disponibilidade geral, mas atualmente não é recomendado para produção. Sujeito aos termos de versão prévia e pode ter limitações de disponibilidade e qualidade. Consulte [Limitações de modelos experimentais e de versão prévia (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/authoring-select-agent-model#limitations-of-experimental-and-preview-models). |
| **Sem etiqueta** | Disponibilidade geral. Você pode usar este modelo em escala e em produção. Na maioria dos casos, modelos de disponibilidade geral não têm limitações de disponibilidade e qualidade, mas alguns ainda podem ter limitações, como disponibilidade regional. |
| **Default** | O modelo padrão para todos os agentes e, em geral, o modelo de disponibilidade geral com melhor desempenho. O modelo padrão é atualizado periodicamente conforme novos modelos mais capazes se tornam disponíveis em geral. Os agentes também usam o modelo padrão como alternativa se o modelo selecionado estiver desativado ou indisponível. |
| **Retired** | Quando um novo modelo se torna o padrão, o antigo é desativado. Você ainda pode usar o modelo desativado por até um mês após a desativação. Para saber mais, consulte [Continue usando um modelo de IA desativado (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/authoring-retired-model). |

É sempre uma boa ideia revisar a [lista de disponibilidade pública dos modelos (em inglês)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-select-agent-model#public-availability) compatíveis com o Copilot Studio.

#### Modelos OpenAI {#openai-models}

Os recursos de IA evoluem rapidamente, e o Copilot Studio acompanha essa evolução oferecendo uma variedade de modelos Azure OpenAI. Em 2025, os principais modelos disponíveis para escolha incluem o GPT-4.1 da OpenAI e os modelos GPT-5 mais recentes. A tabela a seguir resume as principais opções e para que cada uma é mais adequada:

| Versão do modelo | Categoria | Disponibilidade (Estados Unidos) | Principais pontos fortes | Casos de uso ideais |
| ------- | ---------- | ---------- | ------------- | ----------- |
| **GPT-4.1** | General | Default | Maior precisão e raciocínio que o GPT-4o; excelente em análise de texto complexo (modelo somente de texto). | Análise de documentos detalhados (políticas, relatórios); perguntas e respostas complexas de bases de conhecimento; cenários em que a precisão é essencial. |
| **GPT‑5 Chat** | General | GA | Recursos avançados de conversa com forte retenção de contexto; produz diálogos semelhantes aos humanos. | Chatbots de autoatendimento de funcionários; assistentes de suporte de TI/RH; agentes interativos que exigem respostas naturais e humanas. |
| **GPT‑5 Auto** | Auto | Preview | Otimizado para orquestrar fluxos de trabalho com várias etapas; pode automatizar ações entre sistemas (não apenas conversar). | Automação de processos de ponta a ponta (por exemplo, da criação à resolução de chamados); sequências de tarefas com várias etapas entre aplicativos; cenários de "gerente de projetos digital". |
| **GPT‑5 Reasoning** | Deep | Preview | - Modelo mais recente otimizado para raciocínio complexo (treinado até outubro de 2024) - Altas pontuações em compreensão de documentos e precisão de respostas | Tarefas de raciocínio avançado que exigem capacidade analítica de ponta (como planejamento extenso e interpretação de dados complexos). Novamente, use com cautela nos testes, pois é um modelo de versão prévia. |
| **GPT‑5.2 Chat** | General | Experimental | Modelo experimental de conversa mais recente com percepção de contexto ainda melhor; ampla proficiência em tarefas. | Tarefas de perguntas, respostas e diálogo de uso geral que aproveitam os recursos do modelo mais recente; interações complexas de chatbot em que o desempenho aprimorado é benéfico. |
| **GPT‑5.2 Reasoning** | Deep | Experimental | Modelo experimental de raciocínio de ponta que oferece profundidade e precisão máximas para tarefas complexas. | Consultas analíticas ultracomplexas ou apoio à decisão que exigem a maior precisão (por exemplo, planejamento estratégico elaborado e análise de dados de alto risco). |

> [!WARNING]
>
> - Modelos experimentais/de versão prévia (como GPT-5 Auto) estão acessíveis para testar novos recursos antes de estarem prontos para produção. Podem ter testes limitados e maior variabilidade de desempenho.
> - Não são recomendados para produção devido à possível instabilidade (qualidade variável, latência ou até tempos limite). Sempre revise as limitações de qualquer modelo _Preview_ e considere usá-lo apenas em ambientes não críticos. Use-os em ambientes _Sandbox_ ou _Developer_. Se publicar um agente com um modelo experimental, o uso ainda será cobrado pela tarifa estabelecida para esse modelo.

#### Modelos Anthropic (externos) {#anthropic-models-external}

Há dois modelos Anthropic disponíveis.

- **Claude Sonnet 4.5** é o modelo mais recente da Anthropic, focado em programação e agentes.
- **Claude Opus 4.1** é um modelo focado em raciocínio.

A OpenAI continua sendo o modelo padrão dos novos agentes no Copilot Studio, e você tem flexibilidade para selecionar qualquer um desses modelos.

Ambos estão disponíveis no Microsoft Copilot Studio como modelos de versão prévia com adesão opcional (Frontier Program), e não de disponibilidade geral (GA), ou seja, são apenas para uso experimental antecipado. A tabela abaixo compara seu status, pontos fortes e casos de uso ideais no contexto do Copilot Studio:

| Versão do modelo | Categoria | Disponibilidade (Estados Unidos) | Principais pontos fortes | Casos de uso ideais |
| ------- | ---------- | ---------- | ------------- | ----------- |
| **Claude Sonnet 4.5** | General | Preview | Destaca-se em tarefas relacionadas a código e fluxos de trabalho complexos de "agentes"; forte no uso de ferramentas e raciocínio passo a passo. | Assistência avançada no desenvolvimento de software (geração de código e depuração); criação de agentes autônomos com várias etapas; tarefas que exigem integração com ferramentas ou sistemas externos. |
| **Claude Opus 4.1** | Deep | Experimental | Especializado em análise intensiva e solução estruturada de problemas. | Análise aprofundada de dados e projetos de pesquisa; cenários de raciocínio complexo (por exemplo, auditoria de conformidade e planejamento elaborado) nos quais o rigor é essencial. |

> [!WARNING]
>
> - É importante observar que estes são modelos externos. Os modelos Anthropic são hospedados fora da Microsoft e estão sujeitos aos termos e ao tratamento de dados da Anthropic, que precisam ser revisados e aceitos antes de os criadores poderem usá-los. Esses modelos estão disponíveis antes do lançamento oficial para que você tenha acesso antecipado e [forneça feedback (em inglês)](https://community.powerplatform.com/forums/thread/?groupid=db8f53c2-767d-47d6-a1ae-fe4c828a6553). Portanto, não é recomendado usar esses modelos em produção.
> - Você também pode enfrentar lentidão ou tempos limite devido à capacidade e disponibilidade limitadas, e esses modelos podem não ser compatíveis no futuro. Administradores podem controlar o acesso a esse recurso (mais sobre isso em breve!).

#### 🔢 Comprimento do contexto e dados de treinamento {#context-length-and-data-training}

Todos os modelos acima são capazes de trabalhar com grandes janelas de contexto. Por exemplo, o GPT-4.1 oferece suporte a até 128 mil tokens de contexto. Todos foram treinados com dados até meados de 2024 (o GPT-5, com dados um pouco posteriores). Isso significa que _conhecem_ informações até essas datas de corte, o que é útil para entender suas limitações de conhecimento ao gerar respostas.

### 🔧 Altere e atualize o modelo do agente {#changing-and-updating-the-model-of-your-agent}

Por padrão, um novo agente Copilot começa com o modelo GPT-4.1, otimizado como opção equilibrada para a maioria dos cenários.

Você pode trocar o modelo principal do agente a qualquer momento pela guia **Overview** (visão geral), usando uma lista suspensa simples para escolher entre os modelos disponíveis na seção **Select your agent's model** (selecione o modelo do agente).

![Modelos de agente disponíveis](/operative/05-model-selection/assets/5.0_01_AgentModels.png)

Essa flexibilidade permite experimentar diferentes modelos mesmo depois de criar o agente. Por exemplo, trocar para um modelo experimental para avaliar se ele melhora a qualidade das respostas no seu caso de uso.

## 📶 Atualizações de modelos e modelos desativados {#model-updates-and-retired-models}

A Microsoft atualiza periodicamente os modelos disponíveis para versões mais recentes. Em particular, em dezembro de 2025, vários modelos foram disponibilizados em ambientes de ciclo de lançamento antecipado:

- GPT-5.2 Chat
- GPT-5.2 Reasoning

Agentes que executavam o GPT-5.1 foram movidos automaticamente para o GPT-5.2. Para mais detalhes, consulte a [publicação de anúncio no blog (em inglês)](https://www.microsoft.com/en-us/microsoft-365/blog/2025/12/11/available-today-gpt-5-2-in-microsoft-365-copilot/).

> [!NOTE]
>
> Consulte [Atualizações de modelos (em inglês)](https://learn.microsoft.com/ai-builder/prompt-modelsettings#model-updates) periodicamente para entender as atualizações feitas pela Microsoft.

Se seu agente usava o modelo GPT-4o desativado, ele teria sido movido de forma transparente para o **GPT-4.1**, que é o modelo OpenAI padrão.

### 🧶 Por que continuar usando um modelo "Retired"? {#why-might-you-continue-using-a-retired-model}

Como as atualizações de modelos de IA acontecem automaticamente, o Copilot Studio fornece um mecanismo de segurança para a continuidade. Pode haver casos em que você precise permanecer no modelo anterior por um breve período, mesmo após uma atualização.

Por exemplo, para manter compatibilidade, atender a requisitos de conformidade ou simplesmente porque o comportamento da solução com o novo modelo precisa ser avaliado antes da migração completa. A Microsoft reconhece isso e permite que os criadores continuem usando um modelo desativado por até **30 dias** após uma atualização automática.

- **Compatibilidade**: talvez as saídas do novo modelo tenham formato ou conteúdo diferentes. Se seus sistemas posteriores ou prompts esperarem o estilo do modelo antigo, você poderá precisar de tempo para ajustar a lógica. O período de carência permite executar o modelo conhecido enquanto atualiza e testa o agente com o novo modelo de forma controlada. Você pode fazer ajustes sem interromper os usuários.

- **Conformidade e políticas de dados**: algumas organizações têm avaliação rigorosa de modelos de IA. Um novo modelo experimental talvez ainda não esteja aprovado para uso ou trate dados de maneira diferente (por exemplo, use datacenters em regiões diferentes). Se isso for uma preocupação, um administrador poderá adiar a troca até concluir as verificações de conformidade.

- **Necessidades específicas de negócios**: você pode ter um evento de missão crítica (lançamento de produto, demonstração) em que a estabilidade seja mais importante do que obter novos recursos rapidamente. Permanecer no modelo antigo evita surpresas nesse período.

### 🌳 Como usar um modelo desativado {#how-to-use-a-retired-model}

Na página **Settings** (configurações) do agente, na seção **Model** (modelo) da guia **Generative AI** (IA generativa), existe uma opção chamada **"Continue using retired models"** (continuar usando modelos desativados). Ela fica disponível quando uma atualização de modelo é distribuída.

![Configuração Continue using retired models](/operative/05-model-selection/assets/5.0_02_ContinueUsingRetiredModels.png)

Se você ativá-la, o agente permanecerá na versão anterior durante esse período de 30 dias. Nesse intervalo, é possível alternar entre o modelo antigo e o novo para comparar respostas e migrar gradualmente. Após 30 dias, o modelo antigo é totalmente removido do serviço; portanto, planeje migrar para o novo até lá. Na prática, esse recurso oferece uma margem para apoiar uma transição suave.

#### Exemplo {#example}

Suponha que seu agente usasse o GPT-4o e fosse atualizado para o GPT-4.1. Se perceber que o tom da IA mudou ou que ela usa expressões ligeiramente diferentes que não combinam com seu estilo de conversa estabelecido, você pode ativar "use retired model" (usar modelo desativado) para voltar temporariamente ao GPT-4o.

Você terá algumas semanas para atualizar os prompts/instruções de acordo com o estilo do GPT-4.1 (talvez adicionando uma instrução como "mantenha as respostas breves") e testar cuidadosamente. Teste o agente com GPT-4.1 em um ambiente seguro e desative a opção de modelo desativado quando estiver confiante. Assim, os usuários finais terão uma experiência consistente durante a transição.

## 🔐 Controles administrativos para seleção de modelos de IA {#admin-controls-for-ai-model-selection}

Vale observar que nem todo ambiente do Copilot permite todas as opções de modelos por padrão. Há configurações no nível da organização controladas pelos administradores do locatário. Isso é especialmente relevante para modelos experimentais. As organizações podem querer restringir quem pode usar modelos de IA de versão prévia (pois eles podem processar dados de maneiras não padronizadas ou fora de determinadas regiões).

Estes são os principais controles administrativos que afetam quais modelos um criador/desenvolvedor pode selecionar para um agente:

- **Enable Anthropic as a Microsoft subprocessor subject to the above terms** (habilitar a Anthropic como suboperadora da Microsoft sujeita aos termos acima): um administrador com a função **Global administrator** (administrador global) precisa habilitar a configuração [Enable Anthropic as a Microsoft subprocessor subject to the above terms (em inglês)](https://learn.microsoft.com/en-us/copilot/microsoft-365/connect-to-ai-subprocessor) no centro de administração do Microsoft 365. Se ela estiver desabilitada, somente os modelos OpenAI estarão disponíveis para seleção.

![Provedores de IA que operam como suboperadores da Microsoft](/operative/05-model-selection/assets/5.0_05_AIProvidersOperatingAsMicrosoftSubProcessors.png)

   Um administrador também pode alternar a disponibilidade de modelos externos em um ambiente específico no centro de administração do Power Platform.

![Configuração para habilitar modelos externos](/operative/05-model-selection/assets/5.0_03_EnableExternalModelsSetting.png)

- **Allow Preview (Experimental) models to be used in Copilot Studio environments** (permitir modelos de versão prévia/experimentais em ambientes do Copilot Studio): um administrador pode alternar a disponibilidade desses modelos de IA em um ambiente específico. Se a opção estiver **off** (desativada), os criadores/desenvolvedores verão apenas modelos de disponibilidade geral (como GPT-4.1) na lista suspensa.

    Para usar o GPT-5 ou qualquer versão prévia futura, o administrador deve ativar essa configuração como **on** para esse ambiente específico.

![Configuração para habilitar modelos externos](/operative/05-model-selection/assets/5.0_06_EnablePreviewAndExperimentalAIModelsSetting.png)

- **Move data across regions** (mover dados entre regiões): como os modelos experimentais podem não ser executados nos mesmos datacenters regionais dos modelos padrão, habilitá-los frequentemente exige permitir a movimentação de dados entre regiões. No centro de administração do Power Platform (configurações de ambiente), há uma opção chamada **Move data across regions**. Ela deve ser ativada pelo administrador para permitir o uso de modelos experimentais. Isso reconhece que os dados processados por esses modelos podem sair dos limites geográficos da organização.

    Por exemplo, se o ambiente estiver na _Europa_ e um modelo experimental for hospedado somente em datacenters dos _Estados Unidos_, essa configuração precisará ser habilitada para permitir o fluxo de dados. Se estiver desabilitada, o Copilot não usará esses modelos.

![Configurações de movimentação de dados entre regiões](/operative/05-model-selection/assets/5.0_04_MoveDataAcrossRegions.png)

Essas configurações administrativas garantem que **as organizações mantenham o controle** de aspectos sensíveis, como residência de dados e estabilidade dos recursos. Como desenvolvedor de um agente, se perceber que as opções de modelos GPT-5 de versão prévia estão ausentes ou vir um aviso de que a IA generativa não está disponível, pode ser que o administrador tenha desabilitado modelos experimentais ou não tenha habilitado a movimentação de dados entre regiões. Nesses casos, será necessário contatar o administrador do locatário para ajustar as configurações do ambiente, caso os recursos experimentais sejam desejados.

Para consulta rápida, veja um resumo dos controles administrativos relacionados à seleção de modelos:

| Configuração administrativa | Efeito na seleção de modelos | Local da configuração |
| ---------- | ------------ | ------------ |
| **Enable Anthropic as a Microsoft subprocessor** (habilitar a Anthropic como suboperadora da Microsoft) | Quando **Enabled** (habilitada), os usuários podem se conectar aos modelos externos Anthropic em agentes criados no Copilot Studio. Quando **disabled** (desabilitada), somente modelos OpenAI ficam disponíveis. | Centro de administração do Microsoft 365 |
| **Allow Preview & Experimental Models** (permitir modelos de versão prévia e experimentais) | Quando **ON** (ativada), criadores podem escolher modelos de IA de versão prévia/experimentais (por exemplo, GPT-5 Chat) para seus agentes. Quando **OFF** (desativada), somente modelos prontos para produção ficam disponíveis. | Centro de administração do Power Platform |
| **Move Data Across Regions** (mover dados entre regiões) | Precisa estar **ON** (ativada) se modelos experimentais estiverem habilitados. Permite que dados do agente sejam processados e armazenados fora da região de origem. Se estiver OFF, qualquer modelo que exija fluxo de dados entre regiões será bloqueado, tornando os recursos de IA generativa do agente indisponíveis. Gerenciada no centro de administração do Power Platform por um administrador do locatário. | Centro de administração do Power Platform |

> [!TIP]
>
> - Se você é **administrador** e se preocupa com a conformidade dos dados, desabilite o uso dos modelos Anthropic e mantenha desativados os modelos de versão prévia e a movimentação de dados entre regiões.
> - Se você é **desenvolvedor** em um setor altamente regulamentado, talvez precise usar apenas modelos de disponibilidade geral (GA), a menos que receba autorização para usar modelos de versão prévia (OpenAI) ou modelos externos de versão prévia (Anthropic).

## 🔠 Formatação de respostas {#response-formatting}

Depois de definir _o que_ o agente dirá, escolhendo o modelo certo e fornecendo boas instruções, o próximo foco é _como_ a resposta deve aparecer ao usuário.

**Response Formatting** (formatação de respostas) no Copilot Studio se refere à definição do estilo e da estrutura das respostas da IA — por exemplo, se o texto deve estar em negrito ou itálico, se links podem ser incluídos ou se algum conteúdo dinâmico/expressão deve ser inserido.

### 🖼️ Por que a formatação de respostas importa {#why-response-formatting-matters}

Tudo se resume à legibilidade e à experiência do usuário. Até a resposta mais correta pode confundir ou frustrar um usuário se for um bloco de texto sem estrutura. Ao aplicar formatação consistente, você garante que as informações principais se destaquem e que a resposta seja fácil de examinar.

Por exemplo:

- Texto em **negrito** pode destacar um número ou termo importante
- **Listas** podem dividir instruções complexas em etapas
- **Hiperlinks** podem direcionar o usuário a recursos adicionais sem sobrecarregar a resposta

Além disso, o estilo ou tom da marca deve se refletir nas escolhas de formatação. Por exemplo, um agente formal pode evitar emojis e usar negrito para dar ênfase, enquanto um agente descontraído pode usar itálico para destacar comentários leves ou bem-humorados.

No nó de respostas generativas do Copilot Studio, você pode permitir ou proibir determinadas formatações nas respostas. Vamos examinar as opções existentes e como usá-las de maneira eficaz.

## 🖌️ Opções de formatação disponíveis {#available-formatting-options}

As respostas generativas do Copilot Studio oferecem suporte a um subconjunto de Markdown para texto rico. Veja os principais elementos de formatação que você pode aproveitar nas respostas da IA e o que eles fazem:

| Opção de formatação | Finalidade e efeito | Exemplo de uso |
| ---------- | ------------ | --------- |
| **Negrito** | Destaca palavras ou frases importantes. Use negrito para destacar informações essenciais ou valores críticos. | **"O saldo da sua conta é $1,250."** — O valor está em negrito para ser percebido imediatamente. |
| _Itálico_ | Adiciona ênfase sutil ou indica termos especiais. Usado com frequência em títulos de documentos ou para destacar uma _frase_ de forma mais suave que o negrito. | _"Forneça detalhes adicionais para verificação."_ — As palavras "detalhes adicionais" ficam em itálico para indicar uma solicitação ou espaço reservado. |
| Hiperlinks | Insere links clicáveis no texto da resposta. Útil para direcionar usuários a artigos externos, bases de conhecimento internas ou qualquer referência detalhada. | "Consulte nossos [planos de garantia e proteção do Microsoft Surface (em inglês)](https://www.microsoft.com/surface/business/warranty-protection-plans-and-support) para mais detalhes." — O texto "planos de garantia e proteção do Microsoft Surface" é um hiperlink para a página. |
| Expressões Power Fx | Incorpora conteúdo dinâmico ou texto baseado em lógica à resposta. O Power Fx pode obter variáveis, fazer cálculos ou impor formatação (até com regex para validação). Isso permite que partes da resposta sejam determinadas por dados ou condições em tempo real. | "Hoje é `Text(Now(), "dddd, mmmm d, yyyy")`." — Isso usa uma fórmula Power Fx para inserir a data atual em formato longo, `Friday, October 3, 2025`. Você também pode usar expressões para formatar números ou garantir que uma saída siga um padrão (usando regex). |

> [!TIP]
> Sempre teste a formatação das respostas pelo painel de teste do Copilot Studio. Experimente perguntas de exemplo. Veja se a resposta do agente chega com a formatação esperada. Se algo estiver errado, como a resposta mostrar a sintaxe Markdown como texto em vez de aplicá-la, talvez seja necessário ajustar as instruções. Às vezes, o modelo pode não ter certeza de que tem permissão para usar formatação e "jogar pelo seguro", mostrando a sintaxe Markdown, como asteriscos brutos. Esclareça as instruções de formatação e repita os testes até ficar satisfeito.

## ⭐ Práticas recomendadas para formatar respostas {#best-practices-for-formatting-responses}

Agora que sabemos o que _podemos_ fazer, vamos falar sobre o que _devemos_ fazer para tornar as respostas da IA claras e eficazes. Veja práticas recomendadas voltadas a desenvolvedores que elaboram o comportamento do agente:

- **Mantenha a consistência de estilo**: estabeleça um formato consistente para tipos semelhantes de resposta.

    Por exemplo, você pode fornecer as seguintes instruções: `Termo em negrito, seguido de dois-pontos e depois a definição em texto normal.`

    Faça isso sempre que apresentar uma definição.

    Ou, se o agente listar várias opções, use sempre uma lista com marcadores, em vez de alternar entre marcadores e parágrafos.

    A consistência ajuda os usuários a entender rapidamente a estrutura da resposta. Você pode garanti-la nas instruções: `"Sempre responda com marcadores ao listar opções."`

- **Use ênfase com moderação e propósito**: aplique **negrito** somente às informações mais importantes — em geral, uma ou duas palavras ou uma frase curta que o usuário não deve perder. Evite colocar parágrafos inteiros ou grandes blocos em negrito, pois isso anula o objetivo.

    Use _itálico_ para ênfase secundária ou para indicar algo como uma entrada de exemplo ou uma observação. Por exemplo, colocar mensagens de erro ou texto fornecido pelo usuário em itálico pode diferenciá-los do restante da saída do agente.

- **Aproveite listas para dar estrutura**: quando uma resposta contiver várias informações ou um processo passo a passo, não esconda tudo em uma frase. Se for naturalmente uma sequência, use uma lista numerada (1, 2, 3, …). Se for um conjunto sem ordem, como recursos de um produto, use marcadores.

- **Considere o tom junto com o formato**: a formatação deve complementar o tom do agente. Se a persona do agente for muito formal, evite pontos de exclamação ou ênfase casual. Se for amigável, um ocasional "Ótima escolha!" em negrito pode funcionar. O tom é definido principalmente pela linguagem, mas a formatação pode ampliá-lo. Um agente amigável e conversador pode até usar emoticons ou emojis (se apropriado) — mas use-os com moderação e somente se combinarem com o caso de uso.

- **Verifique os textos dos hiperlinks**: ao incluir hiperlinks nas respostas, garanta que o texto descreva o destino. Isso não só parece mais profissional, como também ajuda na acessibilidade.

    Por exemplo, `"baixe o relatório aqui"` não é tão bom quanto `"baixe o Relatório Trimestral"`, em que _"Relatório Trimestral"_ é o hiperlink. Garanta que as URLs estejam corretas e que o usuário tenha permissão para acessá-las se forem sites internos.

- **Use Power Fx para formatação dinâmica**: um recurso poderoso para desenvolvedores é combinar a resposta generativa com expressões Power Fx para refinar a saída.

    Por exemplo, suponha que a resposta inicial seja `"O total do seu pedido é 1250 usd."` Você pode usar uma fórmula Power Fx para formatar esse número como moeda dos EUA e substituir `"usd"` pelo símbolo do dólar, resultando em `"$1,250.00"`.

    Você pode fazer isso com uma fórmula como: `"$" & Text(ThisItem.OrderTotal, "[$-en-US]#,##0.00")`

    Essa fórmula garante que o número seja formatado com vírgulas e duas casas decimais, seguindo as convenções dos EUA.

    Da mesma forma, se a IA generativa fornecer uma data em um formato indesejado, uma expressão Power Fx pode reformatá-la. Essencialmente, você pode pós-processar o texto da IA para impor quaisquer padrões rígidos.

- **Busque legibilidade**: depois de aplicar tudo isso, sempre se coloque na perspectiva do usuário e leia a saída. É fácil encontrar o ponto principal? A resposta é desnecessariamente longa? Muitas vezes, menos é mais. Se a IA tende a ser muito prolixa, considere instruí-la a ser concisa ou limitar o escopo das respostas.

    Por outro lado, se a resposta for curta demais ou não tiver detalhes, você pode adicionar instruções pedindo mais explicações ou exemplos.

    O formato tem seus limites — a qualidade do conteúdo precisa estar presente. Um bom equilíbrio é uma resposta curta que atenda à consulta, seguida por um hiperlink ou uma opção para obter mais informações. Por exemplo, `"Sua senha foi redefinida com êxito. Você receberá um email de confirmação em breve. Se não solicitou isso, acesse [https://support.example.com (em inglês)](https://support.microsoft.com)."` — Isso é claro, e a informação adicional (contatar o suporte) é fornecida por um hiperlink, em vez de um grande parágrafo sobre o que fazer.

Em resumo, use a formatação para aumentar a clareza, não para distrair. O usuário deve conseguir olhar rapidamente a resposta do agente e compreender as informações necessárias. Como desenvolvedor, use **Response Formatting** (formatação de respostas) na guia **Generative AI** (IA generativa), em **Settings** (configurações) do agente, para garantir uma saída bem-acabada. Sempre teste uma variedade de perguntas para ver como a formatação se comporta e ajuste as instruções conforme necessário.

## 🧪 Laboratório 5 — Seleção de modelos para o Interview Agent {#lab-05-model-selection-for-the-interview-agent}

Neste laboratório, você comparará respostas, incluindo a formatação, de três modelos diferentes, fazendo as mesmas perguntas e observando diferenças em:

     - Profundidade
     - Estrutura
     - Tom
     - Especificidade

### 🧪 Laboratório 5.1 — Formatação das respostas do Interview Agent {#🧪-lab-5-1-response-formatting-of-the-interview-agent}

1. Em **Settings** (configurações) do **Interview Agent**, role até a seção **Response formatting** (formatação de respostas) para atualizar as instruções. Use o seguinte como instruções de formatação.

    ```text
    Para todas as respostas do agente a perguntas, siga estas regras exatamente:

    # Datas

    - Todas as datas DEVEM sempre ser formatadas como 'MMM dd, yyyy'. Exemplo:

    # Informações de currículo

    - Para informações de currículo, comece com o Resume Number como cabeçalho em negrito, seguido de marcadores.
    - Todas as datas DEVEM sempre ser formatadas como 'MMM dd, yyyy'. Exemplo:
    ```

    ![Instruções de formatação das respostas do agente](/operative/05-model-selection/assets/5.1_01_SettingsResponses.png)

1. Para os dois exemplos de formato de data nas instruções, adicionaremos uma fórmula Power Fx. Clique após o primeiro `Exemplo:` e selecione o ícone **Power Fx**. Copie e cole a fórmula a seguir e selecione **Insert** (inserir).

    ```text
    Text(DateTimeValue("2026-01-06T13:45:54Z"), "MMM dd, yyyy")
    ```

    ![Inserir uma fórmula Power Fx](/operative/05-model-selection/assets/5.1_02_PowerFxFormula.png)

1. Você verá a fórmula adicionada às instruções do primeiro exemplo. Repita as mesmas etapas no segundo `Exemplo:`, copiando e colando a fórmula Power Fx, selecione **Insert** (inserir) e **Save** (salvar) para salvar as configurações de formatação de respostas.

    ![Fórmulas Power Fx adicionadas às instruções de formatação de respostas](/operative/05-model-selection/assets/5.1_03_PowerFxFormulasAdded.png)

1. Saia de **Settings** (configurações).

### 🧪 Laboratório 5.2 — Compare respostas e formatação dos modelos {#🧪-lab-5-2-compare-model-responses-and-formatting}

Vamos comparar as respostas do modelo padrão GPT-4.1 com as do modelo de versão prévia GPT-5 Chat e do modelo experimental Claude Sonnet 4.5.

> [!WARNING] As respostas podem variar entre sessões de teste
>
> Cada conversa em uma sessão de teste pode produzir respostas ligeiramente diferentes, pois o modelo de IA generativa selecionado cria respostas dinamicamente, em vez de retornar respostas fixas.

1. Inicie uma nova sessão de teste no **Interview Agent** e insira a pergunta abaixo. Use um valor de **Resume Number** dos currículos ativos existentes no aplicativo baseado em modelo **Hiring Hub**.

    ```text
    Resuma as principais qualificações, experiências e habilidades do candidato cujo currículo é identificado como R#####. Concentre-se na formação, no histórico profissional, nas habilidades relevantes e em quaisquer conquistas ou certificações notáveis.
    ```

    ![Primeira pergunta para o modelo GPT-4.1](/operative/05-model-selection/assets/5.2_01_GPT4.1Model.png)

    Você pode ver que o modelo pesquisa nas fontes de conhecimento do Dataverse configuradas na [missão 03: sistemas multiagente](/pt-br/operative/03-multi-agent/#_3-2-1-create-the-connected-interview-agent)

1. Em seguida, um resumo do currículo será exibido. Como ele se alinhou à formatação de respostas? Podemos ver que a saída começa com o Resume Number em negrito, seguido de marcadores.

    ![Resposta à pergunta 1 do modelo GPT-4.1](/operative/05-model-selection/assets/5.2_02_GPT4.1_FormatCheck.png)

    Também é bom verificar se a resposta do agente corresponde ao que está na linha do currículo no Dataverse e no arquivo PDF.

    ![Certificações retornadas pelo modelo](/operative/05-model-selection/assets/5.2_02_GPT4.1_Question1Response.png)

    As habilidades retornadas pelo modelo estão corretas ao revisar o arquivo Resume associado. Também podemos ver que as certificações estão corretas ao revisar o arquivo. Ótimo!

    ![Verificar certificações no arquivo Resume](/operative/05-model-selection/assets/5.2_02_GPT4.1_Question1ResponseCheck.png)

1. Em seguida, verificaremos se o agente segue a formatação de data. Insira a pergunta abaixo.

    ```text
    Qual foi a data de carregamento?
    ```

    ![Resposta à pergunta 2 do modelo GPT-4.1](/operative/05-model-selection/assets/5.2_04_GPT4.1_Question2Response.png)

    Você pode ver que o modelo não seguiu corretamente o formato de data.

1. Faremos outra pergunta pedindo sugestões de perguntas de entrevista com base nos critérios de avaliação de um cargo e suas possíveis respostas. Insira a pergunta abaixo.

    ```text
    Você pode sugerir perguntas para uma entrevista para o cargo Power Platform Developer (Job Role Number J1004) com base nos critérios de avaliação associados? Pode também fornecer as possíveis respostas para cada pergunta?
    ```

    A resposta retornada lista primeiro os critérios de avaliação do cargo Power Platform Developer (definidos pela linha Job Role no Dataverse). Cada critério inclui um peso percentual. Após os critérios, são listadas perguntas para cada um deles, seguidas de uma `Model Answer` (resposta modelo). Observe como a resposta está em _primeira pessoa_, descrevendo as respostas esperadas do candidato à pergunta feita.

    - A resposta é organizada em **critérios**, **pergunta** e **resposta**
        - **Critérios**:
            - Indica os critérios avaliados
        - **Pergunta**:
            - A pergunta de entrevista avaliada
        - **Model Answer** (resposta modelo):
            - Esta subseção lista pontos que o agente considera respostas fortes e aceitáveis na resposta de um candidato.

    ![Resposta à pergunta 3 do modelo GPT-4.1](/operative/05-model-selection/assets/5.2_05_GPT4.1_01_Question3Response.png)

    ![Resposta à pergunta 3 do modelo GPT-4.1](/operative/05-model-selection/assets/5.2_05_GPT4.1_02_Question3Response.png)

1. Agora vamos mudar o modelo do agente. Na guia **Overview** (visão geral), selecione o ícone de **divisa** e, na lista de modelos **OpenAI**, selecione **GPT-5 Chat**.

    Uma mensagem de confirmação aparecerá em breve para informar que o modelo do agente foi atualizado. Vamos testar as respostas desse modelo iniciando uma nova sessão de teste.

    Insira a pergunta abaixo. Use um valor de **Resume Number** dos currículos ativos existentes no aplicativo baseado em modelo **Hiring Hub**.

    ```text
    Resuma as principais qualificações, experiências e habilidades do candidato cujo currículo é identificado como R#####. Concentre-se na formação, no histórico profissional, nas habilidades relevantes e em quaisquer conquistas ou certificações notáveis.
    ```

    ![Pergunta 1 para o modelo GPT-5 Chat](/operative/05-model-selection/assets/5.2_06_GPT5Model.png)

1. Uma resposta com o currículo resumido é retornada. Observe como as informações são ligeiramente diferentes da resposta do modelo anterior e também sugerem como ele pode ajudar em seguida.

    ![Resposta à pergunta 1 do modelo GPT-5 Chat](/operative/05-model-selection/assets/5.2_07_GPT5_01_Question1Response.png)

    ![Resposta à pergunta 1 do modelo GPT-5 Chat](/operative/05-model-selection/assets/5.2_07_GPT5_02_Question1Response.png)  

1. Agora verificaremos se este modelo segue as instruções de formato de data melhor que o anterior. Insira a pergunta abaixo.

    ```text
    Qual foi a data de carregamento?
    ```

    ![Resposta à pergunta 2 do modelo GPT-5 Chat](/operative/05-model-selection/assets/5.2_08_GPT5_Question2Response.png)

    Você pode ver que o modelo seguiu corretamente o formato de data desta vez.

1. Faremos a mesma terceira pergunta para obter uma lista de perguntas de entrevista com base nos critérios de avaliação de um cargo e suas possíveis respostas. Insira a pergunta abaixo.

    ```text
    Você pode sugerir perguntas para uma entrevista para o cargo Power Platform Developer (Job Role Number J1004) com base nos critérios de avaliação associados? Pode também fornecer as possíveis respostas para cada pergunta?
    ```

    Assim como no modelo anterior, a resposta retornada lista primeiro os critérios de avaliação do cargo Power Platform Developer, incluindo o peso percentual, mas desta vez fornece algum tipo de explicação para o critério. Novamente, são listadas perguntas para cada critério, seguidas de uma `Model Answer` (resposta modelo). Observe como a resposta está em _primeira pessoa_, descrevendo as respostas esperadas do candidato à pergunta feita.

    Da mesma forma, o modelo sugere perguntas de entrevista por critério e as possíveis respostas que um candidato pode fornecer durante a entrevista.

    ![Resposta à pergunta 3 do modelo GPT-5 Chat](/operative/05-model-selection/assets/5.2_09_GPT5_01_Question3Response.png)

1. O modelo também sugere como personalizar perguntas para um currículo e inclui uma referência ao currículo.

    ![Sugestões de como o modelo pode ajudar em seguida](/operative/05-model-selection/assets/5.2_09_GPT5_02_Question3Response.png)

1. Agora vamos mudar o modelo do agente para um dos modelos externos.

    > [!IMPORTANT]
    >
    > Verifique se as configurações `Allow Preview & Experimental Models` (permitir modelos de versão prévia e experimentais) e `Allow External Models` (permitir modelos externos) estão habilitadas conforme [descrito anteriormente](#admin-controls-for-ai-model-selection) nesta missão.
    >
    > Se não tiver direitos administrativos e não puder habilitar as configurações, você pode pular as etapas práticas restantes deste exercício.

    Na guia **Overview** (visão geral), selecione o ícone de **divisa** e, na lista de modelos **Anthropic**, selecione **Claude Sonnet 4.5 (Experimental)**.

    Uma mensagem de confirmação aparecerá em breve para informar que o modelo do agente foi atualizado. Vamos testar as respostas desse modelo iniciando uma nova sessão de teste.

1. Insira a pergunta abaixo. Use um valor de **Resume Number** dos currículos ativos existentes no aplicativo baseado em modelo **Hiring Hub**.

    ```text
    Resuma as principais qualificações, experiências e habilidades do candidato cujo currículo é identificado como R#####. Concentre-se na formação, no histórico profissional, nas habilidades relevantes e em quaisquer conquistas ou certificações notáveis.
    ```

    ![Pergunta 1 para o modelo Claude Sonnet 4.5](/operative/05-model-selection/assets/5.2_10_ClaudeSonnet4.5Model.png)

    Também podemos ver o processo de raciocínio do modelo enquanto ele gera a resposta.

    ![Processo de raciocínio do modelo](/operative/05-model-selection/assets/5.2_11_ThoughtProcess.png)

1. Desta vez, a resposta é mais concisa e podemos ver que uma data foi incluída no resumo; observe como o formato de data foi seguido corretamente.

    ![Resposta à pergunta 1 do modelo Claude Sonnet 4.5](/operative/05-model-selection/assets/5.2_12_Question1Response.png)

1. Ainda faremos a mesma segunda pergunta para verificar se o formato de data é seguido corretamente, pois testamos isso com os dois modelos anteriores.

    ```text
    Qual foi a data de carregamento?
    ```

    ![Resposta à pergunta 2 do modelo Claude Sonnet 4.5](/operative/05-model-selection/assets/5.2_13_Question2Response.png)

    Você pode ver que o formato de data foi seguido corretamente.

1. Por fim, faremos a mesma terceira pergunta para obter uma lista de perguntas de entrevista com base nos critérios de avaliação de um cargo e suas possíveis respostas. Insira a pergunta abaixo.

    ```text
    Você pode sugerir perguntas para uma entrevista para o cargo Power Platform Developer (Job Role Number J1004) com base nos critérios de avaliação associados? Pode também fornecer as possíveis respostas para cada pergunta?
    ```

    Uma resposta com a lista sugerida de perguntas de entrevista é retornada, agrupada pelos critérios descritos na linha Job Role do Dataverse, junto com as possíveis respostas que um candidato pode fornecer durante a entrevista.

    ![Resposta à pergunta 3 do modelo Claude Sonnet 4.5](/operative/05-model-selection/assets/5.2_14_01_Question3Response.png)

    ![Resposta à pergunta 3 do modelo Claude Sonnet 4.5](/operative/05-model-selection/assets/5.2_14_02_Question3Response.png)

    E este é o fim do laboratório!

    > [!NOTE] EXPLORE OS MODELOS
    > Experimente diferentes modelos. Alguns têm melhor desempenho em raciocínio, outros em criatividade, e modelos como os da Anthropic se destacam ao seguir instruções detalhadas de resposta. Por isso, vale testar vários modelos para encontrar o mais adequado ao seu cenário específico.

## ✅ Missão concluída {#mission-complete}

Parabéns! 👏🏻 Excelente trabalho, Operative.

Você aprendeu sobre formatação de respostas, os pontos fortes dos diferentes modelos disponíveis e como essas escolhas afetam a saída do agente. Isso permite equipar o **Interview Agent** para responder a perguntas e consultas usando o poder do modelo selecionado.

Este é o fim do **laboratório 05 — Entenda os modelos de agentes**; selecione o link abaixo para avançar à próxima missão.

⏭️ Avance para a missão [**Segurança de IA e moderação de conteúdo**](/pt-br/operative/06-ai-safety/)

## 📚 Recursos táticos {#tactical-resources}

📖 [Orquestração multiagente e mais: anúncios do Copilot Studio (em inglês)](https://www.microsoft.com/microsoft-copilot/blog/copilot-studio/multi-agent-orchestration-maker-controls-and-more-microsoft-copilot-studio-announcements-at-microsoft-build-2025/#copilot-studio-enhancements)

📖 [Escolha um modelo externo como modelo de IA principal (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/authoring-select-external-response-model?WT.mc_id=power-188561-ebenitez)

📖 [Conecte-se aos modelos de IA da Anthropic (em inglês)](https://learn.microsoft.com/copilot/microsoft-365/connect-to-ai-models?WT.mc_id=power-188561-ebenitez)

📖 [Permita grandes modelos de linguagem (LLMs) externos para respostas generativas (em inglês)](https://learn.microsoft.com/power-platform/admin/allow-llm-generative-responses?WT.mc_id=power-188561-ebenitez)

📖 [Mova dados entre regiões para Copilots e recursos de IA generativa (em inglês)](https://learn.microsoft.com/power-platform/admin/geographical-availability-copilot?tabs=new#copilots-and-generative-ai-features-that-depend-on-data-movement-across-regions?WT.mc_id=power-188561-ebenitez)

📖 [Forneça feedback sobre os modelos Anthropic (em inglês)](https://community.powerplatform.com/forums/thread/?groupid=db8f53c2-767d-47d6-a1ae-fe4c828a6553)

<analytics-tag section="operative" mission="05-model-selection" />
