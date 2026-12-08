---
title: Guia do facilitador
---

## Guia do facilitador {#facilitator-guide}

Tudo de que você precisa para apresentar a Agent Academy como workshop ao vivo: planos de tempo, configuração do ambiente, problemas comuns e dicas profissionais de facilitadores que já estiveram na sala.

**Revisão de produto e licenciamento: 13 de novembro de 2026.** Confira novamente as [fontes da Microsoft](#product-and-licensing-sources) antes de cada apresentação. Disponibilidade, licenciamento, opções de modelos e recursos em versão prévia podem mudar.

::: tip Antes de facilitar
Percorra todo o currículo por conta própria antes de apresentá-lo ao vivo. Nada substitui ter enfrentado pessoalmente os pontos de dificuldade que os participantes enfrentarão.
:::

## Usando as apresentações de slides {#using-the-slide-decks}

Escolha uma [apresentação para palestrantes](/pt-br/events/workshops/presentationMaterials) e o currículo correspondente antes de planejar seu evento:

| Workshop | Harness e componentes de construção | Currículo |
|---|---|---|
| Recruit (curso standard) | Harness standard: tópicos, conhecimento, ferramentas, instruções e fluxos de agente. A missão 03 apresenta separadamente um agente declarativo para o Microsoft 365 Copilot. | [Curso Recruit standard (em inglês)](/recruit/standard/) |
| Operative (curso standard) | Harness standard: agentes filhos e conectados, prompts, fluxos de agente e fundamentação no Dataverse. | [Curso Operative standard (em inglês)](/operative/standard/) |
| Recruit NextGen | Harness Microsoft Copilot: instruções, conhecimento, ferramentas, habilidades e fluxos de trabalho. | [Recruit NextGen (em inglês)](/recruit-nextgen/) |
| Operative NextGen | Harness Microsoft Copilot: um Hiring Agent, Interview Agent conectado, Dataverse MCP, habilidades Python, fluxos de trabalho e avaliações. | [Operative NextGen (em inglês)](/operative-nextgen/) |

Use **Microsoft Copilot harness** para o ambiente de execução e **Microsoft Copilot harness experience** para a interface de criação. O produto ainda pode mostrar **GitHub Copilot** durante a implantação do novo nome; cite o rótulo que os participantes realmente precisam selecionar. Isso não renomeia o assistente de programação GitHub Copilot.

O harness standard continua com suporte. Ele pode usar **orquestração clássica ou generativa**; a orquestração generativa não o transforma no harness Microsoft Copilot. Tópicos e agentes filhos criados por makers pertencem ao curso standard; não os substitua por habilidades NextGen ao apresentar esse curso. Consulte a [visão geral dos harnesses (em inglês)][harnesses] e as [perguntas frequentes do harness Microsoft Copilot (em inglês)][harness-faq].

::: info Abra a interface de criação correta
Nos cursos standard, abra o menu **…** da página inicial e selecione **Open classic experience** (abrir experiência clássica), ou use **Other ways to build** (outras maneiras de criar) para criar um agente do harness standard ou um fluxo de agente. Não existe um botão de ativar/desativar New Experience para orientar os participantes a usar. Consulte [Acessar agentes e fluxos de agente do harness standard (em inglês)][standard-access].
:::

::: info Vai apresentar um workshop NextGen?
Use a agenda de dia inteiro da apresentação NextGen correspondente, não os cronogramas do curso standard abaixo. Revise a [configuração do Recruit NextGen (em inglês)](/recruit-nextgen/00-course-setup/) ou os [pré-requisitos do Operative NextGen (em inglês)](/operative-nextgen/#prerequisites) e a [configuração do Hiring Hub (em inglês)](/operative-nextgen/01-get-started/) antes de apresentar. Operative NextGen se baseia em Recruit NextGen. Confirme acesso ao Microsoft 365 Copilot e Copilot Credits antes da chegada dos participantes.
:::

Cada apresentação contém: slide de título, boas-vindas/agenda/configuração/cenário e, para cada módulo: um **slide separador**, um **slide conceitual** (a “breve apresentação”) e um **slide de orientação** (objetivos + etapas do laboratório).

**Como usá-los:**

- Abra o slide separador enquanto os participantes se acomodam após um intervalo
- Mostre o slide conceitual como sua introdução expositiva (3–5 min)
- Deixe o slide de orientação em um monitor lateral durante o laboratório
- Use os slides de recapitulação e recursos no encerramento

## Quando demonstrações do instrutor fazem sentido {#when-instructor-demos-make-sense}

| Demonstre quando… | Pule a demonstração quando… |
|---|---|
| A interface exige > 5 cliques antes da primeira ação significativa | O laboratório é curto (< 15 min) e autoexplicativo |
| Um modo de falha não é óbvio (por exemplo, conflitos de nomes de esquema, consentimento de conexão ou capacidade de créditos) | Os participantes conseguem se recuperar de um clique errado em < 30 s |
| A saída é invisível (fluxos em segundo plano, gatilhos disparando) | O laboratório é principalmente redação de texto (instruções, prompts) |
| > 25% dos participantes ficaram presos na mesma etapa em edições anteriores | O slide conceitual já mostra claramente o estado final |

**Regra prática:** demonstre os *primeiros 90 segundos* de qualquer laboratório em que o ponto de entrada seja ambíguo (onde clico primeiro?). Depois, deixe que trabalhem.

## Pré-requisitos de ambiente {#environment-prerequisites}

Esta é a seção mais importante. Problemas de ambiente são a principal causa de paralisações em workshops. Resolva isso antes que qualquer pessoa chegue.

### O que cada participante precisa {#what-every-participant-needs}

| Requisito | Observações |
|-------------|-------|
| Conta corporativa ou escolar do Microsoft 365 | Contas pessoais @outlook.com e @gmail.com **não funcionam** |
| Acesso ao Copilot Studio e permissões de ambiente | Peça ao administrador para confirmar o acesso de criação e as funções adequadas do Dataverse para o curso escolhido. A configuração Copilot Studio authors controla o acesso dos makers; ela não atualiza uma licença de avaliação. |
| Um ambiente de laboratório com Dataverse aprovado pelo administrador | Use uma área restrita (sandbox), um ambiente de avaliação apropriado ou um ambiente de desenvolvedor gerenciado devidamente licenciado. Confirme permissões para criar/importar soluções, agentes, conexões e fluxos. Não use dados de contratação de produção. |
| Licenças apropriadas e capacidade de créditos | Valide separadamente os direitos de criação, publicação, serviços de dados e execução. Use as orientações de licenciamento abaixo em vez de presumir que uma avaliação cobre todos os laboratórios. |
| Navegador com suporte e atualizado | Edge ou Chrome facilitam o suporte do facilitador; Firefox e Safari atuais também têm [suporte (em inglês)][access]. |
| Acesso aos serviços necessários | SharePoint para Recruit; Dataverse, Outlook e Teams para Operative. Verifique antecipadamente o consentimento dos conectores e as políticas de dados do locatário. |

::: warning Mudanças nos ambientes de desenvolvedor
Não exija um novo ambiente de desenvolvedor não gerenciado nem apresente o Power Apps Developer Plan como uma rota universal de configuração. A Microsoft descontinuou os ambientes de desenvolvedor não gerenciados: a criação de novos termina em **15 de novembro de 2026**, a suspensão começa em **15 de dezembro de 2026** e a exclusão começa em **15 de janeiro de 2027**. Peça ao administrador uma alternativa aprovada e exporte as soluções existentes dos laboratórios antes da suspensão. Consulte as [orientações do Developer Plan (em inglês)][developer-plan].

Managed Environments **não** bloqueiam categoricamente os fluxos de agente. Eles têm requisitos de licenciamento e governança; o Developer Plan sozinho não inclui direitos de uso de Managed Environments. Siga o [licenciamento de Managed Environments (em inglês)][managed-licensing] em vez de desabilitar controles de governança.
:::

### Licenciamento e Copilot Credits {#licensing-and-copilot-credits}

| Cenário | O que providenciar antes do workshop |
|---|---|
| Criação no harness standard e chat de teste integrado | Uma avaliação do Copilot Studio permite criar e testar agentes, mas **uma licença de avaliação sozinha não permite publicar**. Não prometa duração fixa de avaliação; verifique a oferta exibida na inscrição. |
| Publicação e laboratórios de agentes conectados | Confirme com o administrador um direito de publicação que não seja de avaliação e a capacidade ou configuração de cobrança do locatário/ambiente. A configuração de autores sozinha não é um direito de publicação. Se indisponível, demonstre a publicação e quaisquer testes dependentes de agentes conectados no ambiente licenciado do facilitador. |
| Chat de teste integrado do harness standard | A atividade do próprio chat de teste do agente não é cobrada em Copilot Credits. Fluxos e ferramentas de prompt ainda podem consumir créditos; verifique seus medidores separadamente. |
| Interações publicadas de funcionários no harness standard | Usuários autenticados elegíveis do Microsoft 365 Copilot têm uso incluído, sujeito a uso justo. Para fluxos de agente, a inclusão exige **When an agent calls the flow** (quando um agente chama o fluxo) e a interação autenticada do usuário elegível. Outros gatilhos e atividades autônomas consomem créditos. |
| Harness Microsoft Copilot (ambos os cursos NextGen) | Providencie acesso ao Microsoft 365 Copilot e saldo de Copilot Credits. Criação com LLM, Preview, testes, avaliações, ferramentas e execução consomem créditos. Não aplique a exceção de cobrança de funcionários do harness standard a estes laboratórios. |
| SharePoint, Teams, Outlook e aplicativo baseado em modelo Hiring Hub | Verifique os direitos dos serviços subjacentes, o provisionamento da caixa de correio, o acesso ao Dataverse e os direitos de uso do aplicativo. Copilot Credits não substituem todas as licenças de serviço. |

Fontes: [acesso e restrições de avaliação (em inglês)][access], [perguntas frequentes sobre publicação e cobrança do chat de teste (em inglês)][licensing-faq], [cobrança do harness standard (em inglês)][standard-billing], [taxas e condições de inclusão (em inglês)][rates] e [cobrança baseada em uso do harness Microsoft Copilot (em inglês)][harness-billing]. O [Guia de Copilot Credits (em inglês)][credits-guide] e os Termos de Produto aplicáveis regem as decisões de licenciamento. Evite prometer um custo universal por interação ou um “workshop gratuito”.

### Pré-requisitos do Recruit por harness {#recruit-prerequisites-by-harness}

| Requisito | Observações |
|-------------|-------|
| Recruit standard | Prepare o site IT Help Desk do SharePoint, as listas **Devices** e **Tickets**, as linhas de dispositivos de exemplo e a coluna de hiperlink **Image** da [configuração standard (em inglês)](/recruit/00-course-setup/). A missão 07 recupera dispositivos; a missão 08 os usa em Adaptive Cards. Planeje o acesso adequado para o exercício de agente declarativo da missão 03 e o exercício de publicação da missão 11. |
| Recruit NextGen | Conclua a [configuração NextGen (em inglês)](/recruit-nextgen/00-course-setup/), incluindo a lista **EmployeeAssets** e os arquivos do curso. Confirme acesso ao Microsoft 365 Copilot e Copilot Credits. Não substitua os arquivos NextGen pelo esquema da lista Devices do curso standard. |

### Pré-requisitos do Operative por harness {#operative-prerequisites-by-harness}

| Requisito | Observações |
|-------------|-------|
| Operative standard | Conclua Recruit standard ou tenha experiência equivalente. Baixe a [solução e os dados de exemplo da missão 01 (em inglês)](/operative/01-get-started/) e confirme as permissões de importação. Verifique previamente publicação de agentes conectados, ferramentas de prompt, Outlook, Teams e acesso ao aplicativo baseado em modelo. |
| Missão 10 de Operative standard | Trate o exercício antigo de MCP User/Calendar como um **laboratório opcional de compatibilidade**. A Microsoft agora desaconselha essas ferramentas de versão prévia específicas de aplicativos para produção ou novos projetos. Verifique disponibilidade, consentimento, um gerente configurado, caixas de correio de teste provisionadas e dados de calendário antes de apresentar. |
| Operative NextGen | Conclua Recruit NextGen e a [configuração do Hiring Hub (em inglês)](/operative-nextgen/01-get-started/). Verifique servidor MCP do Dataverse, publicação de agentes conectados, habilidades Python, conexões Outlook/Teams, acesso ao Work IQ e saldo de créditos para avaliações. Use currículos sintéticos. |

O suporte a MCP por si só não é um requisito geral de Frontier. MCP no harness standard exige **orquestração generativa**; o acesso a um serviço específico em versão prévia depende dos requisitos atuais e da política do locatário. A antiga missão 10 standard ainda descreve inscrição no Frontier, portanto não garanta que a inscrição disponibilizará esses servidores. Se estiverem ausentes, pule esse laboratório opcional. Para novas integrações do Microsoft 365, use [Work IQ no harness Microsoft Copilot (em inglês)][work-iq] e o curso NextGen em vez de substituí-lo silenciosamente nas etapas do laboratório standard. Consulte os avisos de compatibilidade de [User (em inglês)][user-tools] e [Calendar (em inglês)][calendar-tools].

## Lista de preparação antes do workshop {#pre-workshop-setup-checklist}

Providencie ambientes aprovados de laboratório com o administrador do locatário, se possível. Envie a lista **com pelo menos 3–5 dias de antecedência**; provisionamento, licenciamento, consentimento e disponibilidade de recursos exigem tempo para resolver. Ensaie com as mesmas permissões dos participantes, não apenas com uma conta de administrador do locatário.

```plaintext
□ Criar ou confirmar uma conta corporativa/escolar do Microsoft 365
□ Confirmar curso, harness, apresentação do palestrante e URL do currículo
□ Confirmar acesso ao Copilot Studio, funções de ambiente e permissões de soluções
□ Confirmar o ambiente aprovado e quaisquer licenças de Managed Environments
□ Confirmar o direito de publicação; uma avaliação sozinha não permite publicar
□ Disponibilizar e monitorar Copilot Credits para os laboratórios selecionados
□ Verificar direitos de SharePoint, Outlook, Teams, Dataverse e uso de aplicativo conforme necessário
□ Preparar Devices/Tickets (Recruit standard) ou EmployeeAssets (Recruit NextGen)
□ Baixar/importar a solução de contratação e dados de exemplo correspondentes (Operative)
□ Verificar previamente consentimento de conectores, políticas de dados, modelos e ferramentas em versão prévia
□ Executar um fluxo, um prompt e uma chamada de agente conectado representativos
□ Testar publicação e canal de destino ou planejar uma demonstração licenciada do facilitador
□ Usar dados sintéticos; desabilitar gatilhos do workshop e limpar depois
```

::: warning Páginas de configuração podem descrever comportamentos antigos do produto
Algumas páginas de configuração e missões standard vinculadas ainda mencionam o botão New Experience removido, ambientes de desenvolvedor não gerenciados ou a habilitação de publicação de avaliação pela configuração de autores. Use a verificação prévia atual e as fontes Microsoft acima para esses requisitos. Mantenha o esquema e o harness reais do laboratório consistentes; não peça aos participantes que contornem políticas do locatário para reproduzir uma captura antiga.
:::

## Formatos de workshop Recruit {#recruit-workshop-formats}

Estes cronogramas opcionais são para o **curso standard**. Recruit tem as missões 00–12 e sua página de distintivo. A apresentação standard lista a agenda sem tempos fixos; trate os tempos do guia como metas de facilitação, não uma garantia de que todos terminarão. Reserve tempo extra para configuração e fluxos de agente. Para Recruit NextGen, use a agenda separada da apresentação.

### Dia inteiro (7,5 horas) {#full-day-7-5-hours}

Ideal para: workshops de introdução ao Copilot Studio em conferências, dias de treinamento de equipes corporativas.

Abrange: missões 01–12, com a missão 00 concluída como preparação. A ordem das missões corresponde à apresentação Recruit standard. Se tiver menos tempo, selecione missões explicitamente ou use demonstrações para exercícios dependentes de publicação em vez de prometer a trilha completa.

| Tempo | Atividade | Módulo(s) |
|------|----------|-----------|
| 0:00 | Boas-vindas, logística, verificação do ambiente | — |
| 0:15 | Apresentação: introdução aos agentes | [01 (em inglês)](/recruit/01-introduction-to-agents/) |
| 0:30 | Apresentação: fundamentos do Copilot Studio | [02 (em inglês)](/recruit/02-copilot-studio-fundamentals/) |
| 0:50 | **Laboratório: criar um agente declarativo + prompt** | [03 (em inglês)](/recruit/03-create-a-declarative-agent-for-M365Copilot/) |
| 1:35 | Intervalo | — |
| 1:50 | **Laboratório: criar uma solução** | [04 (em inglês)](/recruit/04-creating-a-solution/) |
| 2:10 | **Laboratório: personalizar o modelo Safe Travels** | [05 (em inglês)](/recruit/05-using-prebuilt-agents/) |
| 2:45 | Almoço | — |
| 3:30 | **Laboratório: criar o agente personalizado + conhecimento** | [06 (em inglês)](/recruit/06-create-agent-from-conversation/) |
| 4:10 | **Laboratório: adicionar o tópico Available Devices + ferramenta** | [07 (em inglês)](/recruit/07-add-new-topic-with-trigger/) |
| 4:45 | Intervalo | — |
| 5:00 | **Laboratório: adicionar o cartão Device Request** | [08 (em inglês)](/recruit/08-add-adaptive-card/) |
| 5:30 | **Laboratório: adicionar o fluxo de agente Device Request** | [09 (em inglês)](/recruit/09-add-an-agent-flow/) |
| 6:05 | **Laboratório: adicionar o gatilho de evento de ticket do SharePoint** | [10 (em inglês)](/recruit/10-add-event-triggers/) |
| 6:35 | **Laboratório: publicar seu agente** | [11 (em inglês)](/recruit/11-publish-your-agent/) |
| 7:00 | Discussão: licenciamento e Copilot Credits | [12 (em inglês)](/recruit/12-understanding-licensing/) |
| 7:15 | Encerramento, perguntas e respostas, orientação sobre distintivo | — |
| 7:30 | Fim | — |

::: tip Dica para dia inteiro
A missão 09 (Agent Flows) é a mais complexa tecnicamente do Recruit e a mais propensa a ultrapassar o tempo. Reserve 15 minutos extras ao redor desse laboratório se a agenda permitir.
:::

## Formatos de workshop Operative {#operative-workshop-formats}

Estes cronogramas opcionais são para **Operative standard**, que tem 11 missões práticas e sua página de distintivo. A apresentação standard omite tempos fixos. Use o formato de dois dias para cobrir a trilha completa; o dia acelerado abaixo deixa a missão 11 para depois. Para Operative NextGen, use a agenda separada da apresentação.

### Dia acelerado (6,5 horas) {#accelerated-day-6-5-hours}

Ideal para: workshops de Copilot Studio de nível 200–300

Abrange: missões 01–09, uma demonstração opcional de compatibilidade da missão 10 e encerramento. Conclua a missão 11 depois ou no formato de dois dias. Não prometa prontidão para produção a partir de um protótipo de workshop.

| Tempo | Atividade | Módulo(s) |
|------|----------|-----------|
| 0:00 | Boas-vindas, verificação do ambiente, importação da solução | — |
| 0:20 | **Laboratório: primeiros passos com o Hiring Agent** | [01 (em inglês)](/operative/01-get-started/) |
| 0:50 | **Laboratório: redigir instruções do agente** | [02 (em inglês)](/operative/02-agent-instructions/) |
| 1:20 | **Laboratório: multiagente com agentes conectados** | [03 (em inglês)](/operative/03-multi-agent/) |
| 2:00 | Intervalo | — |
| 2:15 | **Laboratório: automatizar com gatilhos** | [04 (em inglês)](/operative/04-automate-triggers/) |
| 2:55 | **Laboratório: entender modelos de agente** | [05 (em inglês)](/operative/05-model-selection/) |
| 3:20 | **Laboratório: segurança de IA e moderação de conteúdo** | [06 (em inglês)](/operative/06-ai-safety/) |
| 3:50 | Almoço | — |
| 4:20 | **Laboratório: extrair conteúdo de currículos** | [07 (em inglês)](/operative/07-multimodal-prompts/) |
| 4:50 | **Laboratório: fundamentação no Dataverse** | [08 (em inglês)](/operative/08-dataverse-grounding/) |
| 5:20 | Intervalo | — |
| 5:35 | **Laboratório: gerar um documento de preparação para entrevista** | [09 (em inglês)](/operative/09-document-generation/) |
| 6:00 | **Demonstração opcional: laboratório de compatibilidade MCP** | [10 (em inglês)](/operative/10-mcp/) |
| 6:20 | Encerramento, perguntas e respostas, solicitação de distintivo | — |
| 6:30 | Fim | — |

### Dois dias (Operative completo) {#two-day-full-operative}

Ideal para: treinamento aprofundado em que os participantes querem concluir toda a trilha com tempo para discussão.

#### Dia 1 — Fundamentos do Operative {#day-1-—-operative-core}

| Tempo | Atividade | Módulo(s) |
|------|----------|-----------|
| 0:00 | Boas-vindas, verificação do ambiente | — |
| 0:20 | **Laboratório: primeiros passos com o Hiring Agent** | [01 (em inglês)](/operative/01-get-started/) |
| 0:50 | **Laboratório: redigir instruções do agente** | [02 (em inglês)](/operative/02-agent-instructions/) |
| 1:30 | **Laboratório: multiagente com agentes conectados** | [03 (em inglês)](/operative/03-multi-agent/) |
| 2:20 | Intervalo | — |
| 2:35 | **Laboratório: automatizar com gatilhos** | [04 (em inglês)](/operative/04-automate-triggers/) |
| 3:25 | **Laboratório: entender modelos de agente** | [05 (em inglês)](/operative/05-model-selection/) |
| 4:00 | Almoço | — |
| 4:30 | **Laboratório: segurança de IA e moderação de conteúdo** | [06 (em inglês)](/operative/06-ai-safety/) |
| 5:10 | **Laboratório: extrair conteúdo de currículos** | [07 (em inglês)](/operative/07-multimodal-prompts/) |
| 5:50 | Encerramento do dia 1 | — |
| 6:00 | Fim | — |

#### Dia 2 — Operative avançado {#day-2-—-operative-advanced}

| Tempo | Atividade | Módulo(s) |
|------|----------|-----------|
| 0:00 | Boas-vindas do dia 2, recapitulação | — |
| 0:15 | **Laboratório: fundamentação no Dataverse** | [08 (em inglês)](/operative/08-dataverse-grounding/) |
| 0:55 | **Laboratório: gerar um documento de preparação para entrevista** | [09 (em inglês)](/operative/09-document-generation/) |
| 1:35 | Intervalo | — |
| 1:50 | **Laboratório opcional: exercício de compatibilidade MCP**, ou recuperação supervisionada se indisponível | [10 (em inglês)](/operative/10-mcp/) |
| 2:40 | **Laboratório: obter feedback do usuário com Adaptive Cards** | [11 (em inglês)](/operative/11-obtain-user-feedback/) |
| 3:20 | Laboratório aberto / tempo de recuperação | — |
| 4:20 | Discussão: padrões de produção, próximos passos | — |
| 5:00 | Solicitação de distintivo, encerramento | — |
| 5:30 | Fim | — |

## Problemas comuns e como lidar com eles {#common-issues-and-how-to-handle-them}

Estes são os problemas mais frequentes em apresentações ao vivo. Tenha estas respostas prontas antes que alguém pergunte.

### Ambiente e configuração {#environment-and-setup}

::: details A inscrição na avaliação falha ou mostra um erro
**Verifique:** elegibilidade da conta corporativa/escolar, direitos existentes e política de inscrição de autoatendimento do locatário.
**Ação:** peça ao administrador do locatário para provisionar acesso aprovado. Não contorne a política da organização pedindo aos participantes que criem outro locatário. Contas de email pessoais não são aceitas nesta avaliação.
:::

::: details A avaliação do Copilot Studio é ativada, mas não permite publicar agentes
**Verifique:** uma licença de avaliação sozinha não permite publicação. Verifique também o direito do maker, funções de ambiente e capacidade disponível do locatário/ambiente.
**Ação:** peça ao administrador para validar a configuração de publicação com suporte nas [perguntas frequentes de licenciamento (em inglês)][licensing-faq]. A configuração de autores controla o acesso; não remove a restrição de publicação da avaliação. Use uma demonstração licenciada do facilitador se não for possível provisionar a publicação.
:::

::: details O acesso ao ambiente ou fluxo está bloqueado
**Verifique:** licenças apropriadas para Managed Environments, associação ao ambiente, funções do Dataverse, conexões de conectores e políticas de dados do locatário.
**Ação:** resolva o erro específico com o administrador. Não desative Managed Environments nem políticas de dados como solução genérica. Se estiver usando um ambiente legado de desenvolvedor não gerenciado, providencie a migração antes das datas de desativação acima.
:::

::: details Não é possível importar uma solução
**Verifique:** ambiente de destino correto, Dataverse provisionado, privilégios de importação, capacidade e dependências da solução.
**Ação:** leia o erro de importação e resolva com o administrador o problema de dependência ou permissão indicado. Confirme que o pacote da solução corresponde ao curso selecionado.
:::

### Específicos do Recruit (curso standard) {#recruit-specific-standard-course}

::: details A URL do site do SharePoint não funciona como fonte de conhecimento (missão 06)
**Verifique:** URL do site, status de processamento da fonte, autenticação, acesso do usuário e políticas de dados do locatário. Não prometa um tempo fixo de indexação.
**Ação:** use a URL correta e verifique o acesso com a identidade usada pelo agente. Prepare e teste o site antes do dia do workshop; use uma fonte preparada ou uma demonstração enquanto o processamento termina.
:::

::: details O Adaptive Card da lista Devices não mostra imagens (missão 08)
**Causa:** a URL de hiperlink da coluna Image está malformada ou as URLs das imagens dos dispositivos não foram copiadas corretamente.
**Correção:** confira se a coluna Image foi criada com o tipo Hyperlink (hiperlink) e se foram usadas as URLs completas raw do GitHub para as imagens. A URL direta da imagem deve terminar em `.png`.
:::

::: details O fluxo de agente não aparece como ferramenta no agente (missão 09)
**Verifique:** o fluxo deve estar no ambiente correto, publicado e configurado com **When an agent calls the flow** (quando um agente chama o fluxo) e **Respond to the agent** (responder ao agente). As respostas devem ser síncronas e retornar dentro do limite de 100 segundos da ação.
**Ação:** verifique gatilho, configurações de resposta, conexões e histórico de execução. **Asynchronous response** (resposta assíncrona) deve estar **Off** (desativado). Consulte [Adicionar um fluxo de agente como ferramenta (em inglês)][flow-tool]; Managed Environments por si só não é o diagnóstico.
:::

### Específicos do Operative {#operative-specific}

::: details Não é possível encontrar a solução inicial do Operative para importar
**Causa:** estão procurando no lugar errado ou não baixaram a solução inicial.
**Correção:** indique o download da missão 01 de **Operative_1_0_0_0.zip**. A importação é feita por Power Apps → Solutions → Import (soluções → importar). **Hiring Hub** é o aplicativo baseado em modelo dentro dessa solução, não o nome do pacote.
:::

::: details O servidor MCP User/Calendar está ausente ou falha (missão 10 standard)
**Verifique:** este exercício usa ferramentas antigas de versão prévia específicas de aplicativos, agora documentadas apenas para compatibilidade com versões anteriores. Verifique disponibilidade, orquestração generativa, autenticação/consentimento e políticas do locatário; não diagnostique todo erro MCP como falta de inscrição no Frontier.
**Ação:** pule o laboratório opcional de compatibilidade se estiver indisponível. Para novos projetos, direcione os participantes ao Work IQ no harness Microsoft Copilot e ao Operative NextGen. Nunca sugira que um exercício de versão prévia esteja pronto para produção.
:::

::: details A fundamentação no Dataverse não retorna resultados (missão 08 standard)
**Verifique:** a missão 08 standard fundamenta o **prompt Summarize Resume**, não a guia Knowledge (conhecimento) do agente. Verifique conexão do prompt com o Dataverse, tabelas, seleção de relacionamentos, filtros e linhas de exemplo.
**Ação:** teste o prompt com um registro conhecido antes de chamar o fluxo de agente. Confira as permissões da identidade da conexão configurada; não presuma que uma ferramenta pertencente ao maker usa automaticamente a identidade do usuário da conversa.
:::

::: details As alterações de um agente conectado não estão visíveis
**Verifique:** o especialista deve ser publicado antes que o agente chamador possa usar a versão mais recente. Verifique compartilhamento, autenticação e se ambos usam uma combinação de harnesses com suporte.
**Ação:** republique o especialista e teste novamente o agente pai. Agentes dos harnesses standard e Microsoft Copilot atualmente não podem chamar uns aos outros diretamente como agentes conectados. Consulte as [perguntas frequentes de harnesses (em inglês)][harness-faq].
:::

::: details A geração ou o download do documento de entrevista falha (missão 09 standard)
**Verifique:** este laboratório usa a saída **Document (preview)** (documento em versão prévia) do construtor de prompts, um modelo com suporte e o layout do Word fornecido, não uma ação de fluxo separada “Generate Word doc”. Carregue o layout novamente após importar uma solução; ele não é transferido com o prompt. A orientação atual de espaços reservados usa `{{FieldName}}` sem espaços.
**Ação:** teste o prompt salvo, depois o fluxo intermediário **Doc Prep** e então o tópico **Interview Agent** e o canal de destino. O laboratório retorna um arquivo do fluxo; se o host não puder entregá-lo, o artigo atual da Microsoft também documenta salvar a saída e retornar um link de download com controle de acesso. Ensaie essa alternativa com o administrador em vez de criar documentos de currículos acessíveis publicamente. Consulte [Saída de documento (em inglês)][document-output].
:::

::: details Preview ou avaliações do NextGen não conseguem executar
**Verifique:** Copilot Credits, permissões de acesso, disponibilidade do modelo, conexões e o erro da execução que falhou.
**Ação:** peça ao administrador para verificar a capacidade e quaisquer limites de consumo. Comece com um caso de avaliação e dados sintéticos antes de executar um conjunto completo. Testes e avaliações repetidos no harness Microsoft Copilot podem consumir créditos.
:::

## Dicas para facilitadores {#facilitator-tips}

**Verifique o ambiente antes de começar.** Reserve os primeiros 15–20 minutos para confirmar que todos acessam o Copilot Studio e estão no ambiente correto. Esse investimento retorna em tempo economizado depois.

**Forme duplas sem compartilhar credenciais.** Se o ambiente de alguém não funcionar, deixe essa pessoa observar ou cocriar com alguém cujo ambiente funcione enquanto o administrador resolve o acesso.

**A missão 09 de Recruit standard (Agent Flows) precisa de margem de tempo.** Participantes novos no Power Automate precisam de tempo para conexões, expressões e testes. Os fluxos de trabalho NextGen têm uma interface de criação diferente; ensaie o curso correspondente.

**A missão 10 de Operative standard é conteúdo opcional de compatibilidade.** Pule ferramentas legadas indisponíveis em versão prévia em vez de paralisar o workshop. Dataverse MCP e Work IQ no NextGen são dependências diferentes; verifique-as separadamente.

**Crie o site do SharePoint na noite anterior.** Se tiver uma conta de demonstração, crie o site Contoso IT do SharePoint, preencha a lista Devices e mostre aos participantes uma versão funcional. Eles podem acompanhar enquanto o site deles é provisionado.

**Tenha pronto o caminho correto para os distintivos.** Use o [processo de distintivos de workshop](/pt-br/events/workshops/#how-to-get-badges-for-your-event) para Live Graduate e Live Instructor. Os distintivos dos cursos no seu ritmo têm requisitos e formulários separados na página de distintivo de cada curso.

**Defina expectativas sobre a dificuldade progressiva.** Avise os participantes desde o início: é completamente normal não terminar todos os módulos. O currículo foi feito para desafiar. É melhor se aprofundar em menos módulos do que correr por todos.

**Encerre o laboratório com segurança.** Desabilite gatilhos de evento e fluxos de trabalho agendados, remova convites de calendário de teste e dados sintéticos de contratação conforme apropriado, revise o uso de créditos e preserve as soluções antes da expiração da avaliação ou desativação do ambiente.

## Recursos {#resources}

- [Currículo da Agent Academy](/pt-br/)
- [Curso Recruit standard (em inglês)](/recruit/standard/) e [Recruit NextGen (em inglês)](/recruit-nextgen/)
- [Curso Operative standard (em inglês)](/operative/standard/) e [Operative NextGen (em inglês)](/operative-nextgen/)
- [Apresentações para palestrantes](/pt-br/events/workshops/presentationMaterials)
- [Processo de distintivos de workshops ao vivo](/pt-br/events/workshops/#how-to-get-badges-for-your-event)
- [Conta da Global AI Community (em inglês)](https://globalai.community/auth/login) — necessária para receber distintivos
- [GitHub Issues (em inglês)](https://github.com/microsoft/agent-academy/issues) — relate bugs ou problemas de conteúdo

## Fontes de produto e licenciamento {#product-and-licensing-sources}

Revisadas em 13 de novembro de 2026. Estas páginas da Microsoft, os Termos de Produto aplicáveis e seu contrato de licenciamento prevalecem sobre uma apresentação ou captura antiga de laboratório.

- [Visão geral dos harnesses (em inglês)][harnesses], [acesso de criação standard (em inglês)][standard-access] e [perguntas frequentes do harness Microsoft Copilot (em inglês)][harness-faq]
- [Acesso ao Copilot Studio e restrições de avaliação (em inglês)][access] e [perguntas frequentes de licenciamento de publicação e chat de teste (em inglês)][licensing-faq]
- [Licenciamento do harness standard (em inglês)][standard-billing] e [taxas de cobrança e condições de uso incluído (em inglês)][rates]
- [Cobrança baseada em uso do harness Microsoft Copilot (em inglês)][harness-billing] e [Guia de Copilot Credits (em inglês)][credits-guide]
- [Mudanças do Developer Plan (em inglês)][developer-plan] e [licenciamento de Managed Environments (em inglês)][managed-licensing]
- [Requisitos da ferramenta de fluxo de agente (em inglês)][flow-tool] e [requisitos de MCP do harness standard (em inglês)][mcp]
- [Aviso de compatibilidade das ferramentas User (em inglês)][user-tools], [aviso de compatibilidade das ferramentas Calendar (em inglês)][calendar-tools] e [Work IQ no harness Microsoft Copilot (em inglês)][work-iq]
- [Disponibilidade de modelos e status de lançamento (em inglês)][models]
- [Saída de documento de prompt, limites de layout e entrega mediada por fluxo (em inglês)][document-output]

[harnesses]: https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview
[standard-access]: https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/switch-experiences
[harness-faq]: https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/faqs-copilot-harness
[access]: https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-licensing-subscriptions
[licensing-faq]: https://learn.microsoft.com/en-us/microsoft-copilot-studio/faq-billing-licensing
[standard-billing]: https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing
[rates]: https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management
[harness-billing]: https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview
[credits-guide]: https://aka.ms/CopilotCredits/LicensingGuide
[developer-plan]: https://learn.microsoft.com/en-us/power-platform/developer/plan
[managed-licensing]: https://learn.microsoft.com/en-us/power-platform/admin/managed-environment-licensing
[flow-tool]: https://learn.microsoft.com/en-us/microsoft-copilot-studio/flow-agent
[mcp]: https://learn.microsoft.com/en-us/microsoft-copilot-studio/agent-extend-action-mcp
[user-tools]: https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-user-tools
[calendar-tools]: https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-calendar-tools
[work-iq]: https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/add-work-iq
[models]: https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-select-agent-model
[document-output]: https://learn.microsoft.com/en-us/microsoft-copilot-studio/generate-document-output-prompt

---

*Tem dicas da sua própria apresentação? [Abra uma issue (em inglês)](https://github.com/microsoft/agent-academy/issues) ou envie um PR — este guia melhora a cada workshop.*
