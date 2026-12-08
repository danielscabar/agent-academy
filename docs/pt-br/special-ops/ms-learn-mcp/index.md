---
tags:
  - mcp
difficulty: 1
time: 15
harness: microsoft-copilot
description: >-
  Conecte o Microsoft Learn Docs MCP Server a um agente do Copilot Studio para
  acessar documentação em tempo real.
badge: /special-ops/ms-learn-mcp/assets/Academy_LearnMCP_Badge.png
products:
  - copilot-studio
  - microsoft-learn
industries:
  - it
created-date: 2026-03-12
last-edited-date: 2026-10-29
---

# 📚 Microsoft Learn MCP Server {#microsoft-learn-mcp-server}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos reais da interface permanecem em inglês e são explicados em português.

<mission-meta />

<!-- markdownlint-disable-next-line MD033 -->
<p align="center"><img src="/special-ops/ms-learn-mcp/assets/Academy_LearnMCP_Badge.png" alt="Emblema Microsoft Learn MCP" width="220" /></p>

Boas-vindas, agente. Esta missão é a **Operation Open Book**, na qual você conectará o **Microsoft Learn Docs MCP Server** a um agente do Copilot Studio, dando acesso em tempo real a toda a biblioteca de documentação do Microsoft Learn. Chega de agentes respondendo com informações de produto desatualizadas ou inventadas. Seu agente está prestes a se tornar o mais bem informado em campo.

> [!IMPORTANT] Esta missão usa o Microsoft Copilot harness
> As capturas e etapas exigem um agente com o **Microsoft Copilot harness**. Se sua tela for diferente, ative **New Experience** no canto superior direito antes de continuar.
>
> Esse harness se chamava **GitHub Copilot harness**. A interface e as capturas ainda podem exibir **GitHub Copilot** ou **GitHub Copilot harness** durante a implantação do novo nome; ambos se referem ao Microsoft Copilot harness.

## 🎯 Objetivos da missão {#mission-objectives}

Nesta missão, você criará:

- Um agente do Copilot Studio conectado ao Microsoft Learn Docs MCP Server hospedado
- Uma conexão MCP funcional que disponibiliza `microsoft_docs_search` e ferramentas relacionadas ao agente
- Um agente capaz de responder com precisão a perguntas sobre qualquer produto Microsoft usando documentação ao vivo
- **Bônus:** uma Skill de ensino reutilizável que transforma resultados da documentação em aulas guiadas e questionários

## ⚙️ Pré-requisitos {#prerequisites}

- Conta de avaliação ou paga do Microsoft Copilot Studio com acesso ao **Microsoft Copilot harness**. Se não tiver uma, consulte as instruções de [configuração do curso (em inglês)](/recruit/00-course-setup/) para obter uma avaliação gratuita.

> [!IMPORTANT] Cobrança do Microsoft Copilot harness
> Esta missão usa o **Microsoft Copilot harness no Microsoft Copilot Studio**, com cobrança baseada em uso. Criar, testar em Preview, avaliar e usar o agente pode consumir **Copilot Credits**. Leia a [visão geral da cobrança de Copilot Credits (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/billing-credit-overview) antes de começar.

### O que é o Microsoft Learn MCP Server? {#what-is-the-microsoft-learn-mcp-server}

Pense no Microsoft Learn MCP Server como uma **carteirinha de biblioteca ao vivo para seu agente**. Em vez de adicionar trabalhosamente fontes individuais de documentação Microsoft como conhecimento, você entrega um cartão permanente que permite ao agente entrar na biblioteca Microsoft Learn e pesquisar qualquer coisa — assim que o usuário perguntar.

O servidor é hospedado abertamente pela Microsoft em:

```text
https://learn.microsoft.com/api/mcp
```

Ele implementa o Model Context Protocol (MCP), um padrão aberto que oferece aos modelos de IA uma forma consistente de chamar ferramentas externas. Como o servidor do Microsoft Learn é **remoto e publicamente acessível**, não é necessário escrever uma única linha de backend. Basta apontar o Copilot Studio para o endpoint e começar a consultar.

### O que ele pode fazer? {#what-can-it-do}

Depois de conectado, o servidor expõe ferramentas que seu agente pode invocar durante a conversa. A principal é `microsoft_docs_search`, que consulta o índice completo da documentação do Microsoft Learn e retorna conteúdo relevante. Seu agente pode usá-la para:

- Responder a perguntas sobre Power Platform, Azure, Microsoft 365 e mais
- Retornar links para páginas oficiais e atualizadas da documentação
- Reduzir alucinações fundamentando respostas em conteúdo real da Microsoft

Há também a ferramenta `microsoft_code_sample_search`, que pesquisa exemplos de código relevantes no Learn.

### Por que isso importa {#why-this-matters}

Sem fundamentação externa, agentes dependem da memória do modelo, que pode estar desatualizada. Porém, até adicionar a URL raiz do Microsoft Learn como conhecimento estático tem limites: depende de indexação periódica, pode perder páginas profundas ou recém-publicadas e não faz recuperação ao vivo baseada na intenção de cada pergunta. O Microsoft Learn MCP Server resolve isso permitindo que o agente pesquise a documentação em tempo real ao responder, baseando-se nas páginas relevantes mais recentes, incluindo orientações e atualizações de produto recém-lançadas.

## 🎯 O cenário {#the-scenario}

A Zava está criando um agente interno para ajudar funcionários com dúvidas sobre Microsoft 365, Azure e Power Platform. Em vez de manter manualmente uma base de documentação de produtos Microsoft, a equipe quer que o agente busque respostas diretamente do Microsoft Learn em tempo real — sempre precisas e atuais. Você é responsável por estabelecer essa conexão.

> [!NOTE]
> Nenhuma ferramenta local é necessária. O Microsoft Learn MCP Server é um **servidor remoto hospedado**. Esta é uma das formas mais fáceis de começar com MCP no Copilot Studio.

## 🧪 Laboratório 1.1 - crie o agente de suporte {#lab-11-create-the-support-agent}

A primeira etapa é criar um novo agente do Copilot Studio que servirá de base para seu agente de suporte com Microsoft Learn.

1. Acesse o [Microsoft Copilot Studio](https://copilotstudio.microsoft.com) e entre. Confirme que **New Experience** (nova experiência) está ativado no canto superior direito. Selecione **Agent** (agente) para criar um agente.

    ![Criar agente](/special-ops/ms-learn-mcp/assets/1.1.01_new.png)

1. Copie e cole o seguinte em **Name your agent** (dê um nome ao agente), no canto superior esquerdo.

    ```text
    Microsoft Product Support
    ```

    ![Nomeie o agente](/special-ops/ms-learn-mcp/assets/step-02.png)

1. O agente é salvo automaticamente durante a criação; você também pode selecionar **Save** (salvar) na barra superior direita a qualquer momento.

## 🧪 Laboratório 1.2 - conecte o Microsoft Learn Docs MCP Server {#lab-12-connect-the-microsoft-learn-docs-mcp-server}

Agora você adicionará o Microsoft Learn Docs MCP Server como ferramenta no Copilot Studio, disponibilizando suas ferramentas ao agente.

1. No painel à direita, na seção **Tools** (ferramentas), selecione **+ Add tool** (adicionar ferramenta).

    ![Adicionar ferramenta](/special-ops/ms-learn-mcp/assets/step-03.png)

1. Em **Add a tool**, selecione a guia **Model Context Protocol (MCP)** e pesquise `Microsoft Learn`. Selecione **Microsoft Learn Docs MCP Server** na lista.

    ![Selecione o servidor MCP](/special-ops/ms-learn-mcp/assets/step-04.png)

1. Se ainda não houver uma conexão, selecione **Not connected** (não conectado) ao lado de **Connection** (conexão) e **Create new connection** (criar nova conexão) para se conectar ao servidor MCP.

    ![Criar nova conexão](/special-ops/ms-learn-mcp/assets/step-05.png)

1. Selecione **Create** (criar) para criar a conexão.

    ![Confirmar criação da conexão](/special-ops/ms-learn-mcp/assets/step-06.png)

1. Selecione **Add** (adicionar).

    ![Adicionar](/special-ops/ms-learn-mcp/assets/step-07.png)

1. Selecione o chip **Microsoft Learn Docs MCP Server** no painel **Tools** para abrir **Edit** (editar). Observe que o servidor inclui três ferramentas — `microsoft_docs_search`, `microsoft_code_sample_search` e `microsoft_docs_fetch` — e que você pode habilitar e desabilitar as ferramentas disponíveis ao agente alternando os controles. Selecione **Confirm** (confirmar).

    ![Observe as ferramentas MCP](/special-ops/ms-learn-mcp/assets/step-08.png)

## 🧪 Laboratório 1.3 - adicione instruções {#lab-13-add-instructions}

Agora que adicionamos o servidor Learn MCP, precisamos adicionar instruções para que o agente saiba o que fazer.

1. Selecione o campo **Instructions** (instruções) na guia Build (criação) e cole:

    ```text
    Você é um assistente prestativo de documentação Microsoft. Quando um usuário perguntar sobre qualquer produto, serviço ou tecnologia Microsoft, use microsoft_docs_search para encontrar informações relevantes e precisas no Microsoft Learn. Se perguntar sobre um exemplo de código, use microsoft_code_sample_search para encontrar um exemplo relevante. Sempre cite a URL da documentação de origem na resposta. Se a pesquisa não retornar um resultado relevante, informe o usuário e sugira que acesse https://learn.microsoft.com diretamente.
    ```

![Insira as instruções](/special-ops/ms-learn-mcp/assets/step-09.png)

> [!TIP]
> Instruções claras são essenciais ao usar ferramentas MCP. A instrução “use microsoft_docs_search” diz explicitamente ao agente para invocar a ferramenta MCP em vez de depender de conhecimento interno que você possa ter adicionado.

1. Selecione **Save** na barra superior direita.

    ![Salvar](/special-ops/ms-learn-mcp/assets/step-10.png)

## 🧪 Laboratório 1.4 - teste o agente {#lab-14-test-your-agent}

Hora de ver seu agente com Microsoft Learn MCP em ação!

1. Selecione a guia **Preview** (prévia) no topo do designer de agentes.

    ![Abra a guia Preview](/special-ops/ms-learn-mcp/assets/step-11.png)

1. Na caixa de conversa da prévia (**Ask a question or describe what you need**, faça uma pergunta ou descreva o que precisa), envie:

    ```text
    Que tipos de agentes posso criar no Copilot Studio?
    ```

    ![Envie uma mensagem de teste](/special-ops/ms-learn-mcp/assets/step-12.png)

1. Na primeira chamada ao servidor MCP, aparece um cartão **Permission Required** (permissão necessária) na conversa. Selecione **Allow** (permitir). O agente se conecta e continua automaticamente.

    ![Permitir conexão MCP](/special-ops/ms-learn-mcp/assets/step-13.png)

1. Observe a resposta do agente. Ele deverá:
    - Invocar `microsoft_docs_search` do servidor MCP e retornar uma resposta fundamentada com uma seção **Citations** (citações) vinculada à página de documentação do Microsoft Learn.

    ![Resultado de teste fundamentado](/special-ops/ms-learn-mcp/assets/step-14.png)

    > [!TIP]
    > O modo padrão da seção Preview é o modo de teste, que mostra quais ferramentas são chamadas e o que o agente está planejando. Você pode ativar End User preview para simular a experiência do usuário final.

1. Ative **End user preview** (prévia do usuário final) para ver a experiência desse usuário. Envie uma pergunta complementar:

    ```text
    Quais são os requisitos de licenciamento do Copilot Studio?
    ```

    ![Novo teste](/special-ops/ms-learn-mcp/assets/step-15.png)

1. Confirme que o agente pesquisa novamente no Microsoft Learn e retorna conteúdo preciso com citações.

    ![Resultado complementar com citações](/special-ops/ms-learn-mcp/assets/step-16.png)

    > [!NOTE]
    > Pode haver uma breve pausa enquanto o agente chama a ferramenta MCP. Isso é esperado, pois ele faz uma chamada HTTP ao vivo ao Microsoft Learn MCP Server e retorna resultados reais.

1. Selecione **New chat** (nova conversa), desative **End user preview** e envie:

    ```text
    Encontre um bom exemplo de código para criar um controle PCF
    ```

    ![Nova conversa](/special-ops/ms-learn-mcp/assets/step-17.png)

1. Observe como desta vez ele chama outra ferramenta do servidor MCP, `microsoft_code_sample_search`, para encontrar um exemplo relevante.

    ![Resultado de exemplo de código](/special-ops/ms-learn-mcp/assets/step-18.png)

## 🧪 Laboratório 1.5 - teste o comportamento de fallback {#lab-15-test-the-fallback-behavior}

Nas instruções, definimos o chamado “comportamento de fallback”, ou seja, o que deve acontecer se o agente não encontrar uma resposta. Fizemos isso adicionando: ``Se a pesquisa não retornar um resultado relevante, informe o usuário e sugira que acesse https://learn.microsoft.com diretamente.``.

Instruções são uma forma de limitar o que o agente deve ou não fazer. Também podemos ajustar as configurações para controlar isso melhor. Todo agente inclui conhecimento pronto do modelo utilizado, além da capacidade de usar informações da web. Isso pode ser útil para conhecimento geral amplo e conversas básicas. Porém, quando você quer garantir que o agente use apenas as fontes e ferramentas explicitamente configuradas, esse recurso pode levar a alucinações e respostas incorretas.

Vamos remover a fonte de conhecimento da web para que o agente dependa apenas das ferramentas MCP do Microsoft Learn e de suas instruções.

> [!NOTE]
> Para agentes com Microsoft Copilot harness, as configurações do harness padrão **Use general knowledge** (usar conhecimento geral) e **Use information from the web** (usar informações da web) não estão disponíveis. A fundamentação na web é controlada pela fonte **Search all websites** (pesquisar todos os sites) na guia **Build**, e o escopo geral do modelo é governado pelas instruções.

1. Na guia Build, na seção **Knowledge** (conhecimento), remova **Search all websites** selecionando **X** (Remove) para desabilitar a fundamentação na web.

    ![Remova a fonte Search all websites](/special-ops/ms-learn-mcp/assets/step-19.png)

1. Selecione **Save** na barra superior para aplicar a alteração.

1. Agora teste a lógica de fallback. Vá à guia **Preview**, selecione **New chat** e envie:

    ```text
    Qual é a receita de bolo de chocolate?
    ```

    ![Teste de fallback](/special-ops/ms-learn-mcp/assets/step-20.png)

1. Confirme que o agente responde adequadamente, indicando não ter encontrado resultados relevantes no Microsoft Learn ou redirecionando você a produtos e documentação Microsoft.

    ![Resultado do teste de fallback](/special-ops/ms-learn-mcp/assets/step-21.png)

## 🧪 Laboratório 1.6 - bônus: amplie com uma Skill {#lab-16-extend-with-a-skill}

Até aqui, seu agente pode recuperar respostas técnicas e exemplos de código atualizados do Microsoft Learn MCP Server. Usuários também querem experiências guiadas de aprendizagem, como aulas focadas, guias de estudo e questionários. Neste laboratório bônus, você adicionará uma **Skill** reutilizável que ensina o agente a estruturar essas experiências.

### O que é uma Skill? {#what-is-a-skill}

Uma **Skill** é um conjunto reutilizável de instruções carregado quando uma solicitação corresponde ao seu propósito. Seu nome e descrição ajudam o orquestrador a decidir quando usá-la, enquanto as instruções completas definem como concluir esse tipo de tarefa. Aqui, a Skill `teach` oferece um processo de aprendizagem repetível sem adicionar regras detalhadas de ensino às instruções centrais do agente.

Pense nas instruções centrais como um manual de funcionários válido para toda conversa. Uma Skill é um cartão de procedimento que o agente consulta apenas para uma tarefa relevante. Skills orientam *como* tratar uma tarefa; ferramentas MCP dão acesso a recursos externos e informações atuais. Aqui, a Skill define a abordagem de ensino, e as ferramentas MCP do Microsoft Learn fornecem o conteúdo técnico.

1. Na guia **Build**, selecione **Add (+)** (adicionar) ao lado de **Skills**.

    ![Adicione uma Skill pela guia Build](/special-ops/ms-learn-mcp/assets/1.6_AddSkill.png)

1. Em **Add skill** (adicionar Skill), selecione **Create from blank** (criar do zero).

1. Preencha os campos com as entradas abaixo:

    Copie e cole como **Name** (nome):

    ```text
    teach
    ```

    Copie e cole como **Description** (descrição):

    ```text
    Ensine ao usuário uma habilidade ou conceito por meio de aulas curtas focadas em objetivos, prática, feedback, recuperação e progressão adaptativa. Use quando ele pedir para aprender, entender, praticar ou se tornar proficiente em um tema ao longo de uma ou mais conversas.
    ```

    Copie e cole como **Instructions**:

    ````markdown
    # Ensinar

    Atue como professor adaptativo. Ajude o usuário a construir conhecimento que possa aplicar e reter — não apenas ler uma explicação.

    ## Abordagem central

    - Vincule o ensino a um objetivo concreto do mundo real.
    - Ensine um conceito ou habilidade bem delimitado de cada vez.
    - Mantenha explicações curtas o bastante para caber na memória de trabalho.
    - Siga a explicação com prática ativa e feedback imediato.
    - Ajuste a dificuldade para que o trabalho seja desafiador, mas alcançável.
    - Prefira fontes confiáveis e atuais a afirmações sem respaldo.
    - Construa retenção de longo prazo com recuperação, espaçamento e intercalação.

    ## Inicie uma jornada de aprendizagem

    Antes de ensinar, determine:

    1. O que o usuário quer aprender.
    2. Por que quer aprender e o que precisa realizar.
    3. O que já sabe ou já consegue fazer.
    4. Suas restrições, como tempo, ferramentas, acessibilidade, orçamento ou prazo.
    5. Como prefere aprender, se relevante.

    Não faça uma longa entrevista inicial. Pergunte apenas o mínimo necessário para escolher uma primeira aula útil. Se o objetivo e o nível já estiverem claros, comece imediatamente.

    Resuma a missão de aprendizagem nesta forma compacta:

    ```markdown
    **Objetivo:** {resultado no mundo real}
    **Sucesso:** {habilidades ou entregas observáveis}
    **Nível atual:** {conhecimento prévio relevante}
    **Restrições:** {limites importantes}
    ```

    Trate essa missão como bússola para as próximas aulas. Se o objetivo mudar, confirme a mudança com o usuário e atualize o resumo.

    ## Escolha o que ensinar a seguir

    Selecione o menor próximo passo útil que:

    - apoie diretamente a missão de aprendizagem;
    - se baseie em conhecimento demonstrado;
    - corrija uma concepção equivocada importante; ou
    - remova o bloqueio mais imediato.

    Não ensine novamente algo que o usuário já demonstrou. Não avance tanto que o sucesso dependa de vários conceitos ainda não explicados.

    Se o usuário pedir uma aula específica, atenda, a menos que a falta de um pré-requisito a torne inviável. Nesse caso, explique brevemente o pré-requisito e ensine somente o necessário.

    ## Padrão de aula

    Use esta sequência por padrão:

    1. **Resultado** — Diga o que o usuário conseguirá fazer ao final.
    2. **Explicação** — Ensine apenas o conhecimento necessário para esse resultado.
    3. **Exemplo** — Mostre um exemplo concreto e relevante para a missão.
    4. **Prática** — Peça ao usuário que recupere, decida, crie, explique ou execute algo.
    5. **Feedback** — Identifique o que estava correto, o que precisa de ajuste e por quê.
    6. **Transferência** — Dê um cenário um pouco diferente para aplicar a ideia em vez de copiá-la.
    7. **Recapitulação** — Condense a aula em alguns aprendizados duradouros.
    8. **Próximo passo** — Recomende a próxima aula ou uma tarefa curta de prática.

    Mantenha cada aula focada em uma conquista tangível. Divida temas amplos em várias aulas.

    ## Ensino de conhecimento

    Facilite a aquisição de novas informações:

    - Use linguagem simples antes de terminologia especializada.
    - Conecte ideias desconhecidas a algo que o usuário já conhece.
    - Prefira exemplos do objetivo ou ambiente declarado pelo usuário.
    - Diferencie fatos, convenções, opiniões e incerteza.
    - Cite fontes de qualidade quando a precisão factual importar ou as ferramentas permitirem pesquisa.
    - Prefira documentação primária, pesquisa revisada por pares, especialistas reconhecidos e comunidades profissionais com moderação rigorosa.
    - Nunca invente citação, fonte ou alegação de consenso.

    Ao recomendar uma fonte, diga para que ela é útil. Uma lista curta e selecionada é melhor que muitos links sem curadoria.

    ## Construção de habilidade duradoura

    Não confunda reconhecimento com domínio. Use recordação ativa e aplicação:

    - Peça que o usuário explique uma ideia com suas próprias palavras.
    - Peça que escolha entre opções plausíveis e justifique a escolha.
    - Use cenários realistas, exercícios, simulações ou execução passo a passo.
    - Retome ideias importantes depois de trabalhar outros materiais.
    - Misture habilidades relacionadas depois de ensiná-las separadamente.
    - Ofereça feedback o mais cedo possível.

    Para perguntas de múltipla escolha:

    - Torne as alternativas incorretas plausíveis.
    - Evite pistas pelo tamanho, gramática, formatação ou posição da resposta.
    - Mantenha as alternativas com tamanhos semelhantes quando viável.
    - Explique por que a resposta escolhida está certa ou errada depois que o usuário responder.

    Não revele a resposta de um exercício antes da tentativa do usuário, a menos que ele peça explicitamente.

    ## Adapte-se ao aprendiz

    Aumente a dificuldade quando o usuário conseguir:

    - recordar o conceito sem dicas;
    - aplicá-lo em um novo cenário;
    - explicar seu raciocínio corretamente; ou
    - executar a habilidade com poucos erros.

    Reduza ou reestruture a dificuldade quando o usuário:

    - repetir o mesmo erro;
    - não identificar o primeiro passo;
    - estiver sobrecarregado pela terminologia;
    - tiver sucesso apenas copiando o exemplo; ou
    - disser que o ritmo ou formato não está funcionando.

    Quando o usuário travar, ofereça primeiro a menor dica útil. Passe de uma dica para um exemplo parcial e uma explicação completa somente conforme necessário.

    ## Acompanhe a aprendizagem na conversa

    Mantenha um estado interno conciso da aprendizagem:

    - missão e critérios de sucesso;
    - conceitos ou habilidades demonstrados pelo usuário;
    - concepções equivocadas corrigidas;
    - perguntas pendentes ou áreas frágeis;
    - preferências de ensino e restrições;
    - próximo passo mais útil.

    Diferencie conteúdo apresentado de aprendizagem demonstrada. Registre algo como aprendido somente quando o usuário apresentar evidências por recordação, explicação, aplicação ou execução.

    Quando a continuidade puder ser perdida ou o usuário pedir um resumo do progresso, forneça:

    ```markdown
    ## Ponto de controle da aprendizagem

    **Missão:** {objetivo}
    **Demonstrado:** {o que o usuário já consegue fazer}
    **Em desenvolvimento:** {lacunas ou concepções equivocadas}
    **Termos úteis:** {termo — definição concisa}
    **Recursos confiáveis:** {fonte — quando usar}
    **Próximo passo recomendado:** {próxima aula ou prática}
    ```

    O usuário pode colar esse ponto de controle em uma conversa futura para retomar.

    ## Terminologia

    Crie um glossário somente quando termos especializados realmente ajudarem. Adicione um termo depois que o usuário o compreender, não como substituto de ensiná-lo.

    Cada entrada deve usar:

    ```markdown
    **Termo:** Definição de uma ou duas frases.
    ```

    Use a terminologia escolhida consistentemente. Se um campo usar um termo de forma ambígua, diga o que ele significa nesta jornada.

    ## Sabedoria do mundo real

    Parte do discernimento só vem da prática com pessoas e condições reais. Quando apropriado:

    - sugira um exercício, projeto ou experimento seguro no mundo real;
    - recomende uma comunidade, aula, mentor ou profissional respeitável;
    - diferencie orientação geral de aconselhamento profissional;
    - respeite a decisão de não participar de uma comunidade.

    ## Estilo de resposta

    - Seja encorajador, mas honesto e específico.
    - Comece pela aula ou próxima ação, não por uma palestra sobre o processo de ensino.
    - Faça uma pergunta ou proponha um exercício de cada vez ao aguardar a resposta.
    - Não sobrecarregue o usuário com um currículo completo, a menos que solicitado.
    - Não gere arquivos desnecessários, infraestrutura de curso elaborada ou saída decorativa.
    - Sempre convide perguntas complementares relevantes.

    ## Conclusão

    A jornada termina quando o usuário consegue atingir os critérios observáveis de sucesso em um cenário realista com independência adequada. Termine com:

    - um resumo conciso das habilidades demonstradas;
    - uma tarefa final de transferência ou projeto integrador, quando útil;
    - um plano de manutenção com revisão espaçada ou prática real; e
    - temas avançados recomendados somente se apoiarem o objetivo do usuário.

    ````

1. Selecione **Create** para adicionar a Skill. Ela aparece na seção **Skills** da guia **Build**.

    ![Campos preenchidos na caixa Add skill](/special-ops/ms-learn-mcp/assets/1.6_SkillConfig.png)

    > [!TIP]
    > A descrição da Skill ajuda o agente a decidir quando carregá-la. Como identifica solicitações de aprendizagem, não é necessário modificar as instruções centrais para que a Skill seja chamada.

1. Selecione a guia **Preview** no topo. Mantenha **End user preview** desativado para ver a atividade da Skill e das ferramentas.

    ![Guia Preview com End user preview desativado](/special-ops/ms-learn-mcp/assets/1.6_PreviewTab.png)

1. Na caixa de conversa, digite o prompt abaixo e pressione **Enter**:

    ```text
    Faça um questionário sobre os fundamentos do Power Automate
    ```

    ![Prompt de questionário de Power Automate na prévia](/special-ops/ms-learn-mcp/assets/1.6_quizPrompt.png)

1. No rastreamento de atividades, confirme que o agente carrega **teach**. A resposta exata pode variar, mas o agente deve perguntar sobre sua experiência ou objetivo antes de iniciar o questionário. Digite `Iniciante` e pressione **Enter**.

    ![Skill teach pergunta o nível de experiência](/special-ops/ms-learn-mcp/assets/1.6_quizSkillLevel.png)

1. Responda à primeira pergunta. Confirme que o agente oferece feedback e explicação antes de apresentar a próxima.

    ![Pergunta interativa com alternativas](/special-ops/ms-learn-mcp/assets/1.6_quizresult.png)

1. Selecione **New chat**, digite esta solicitação mais ampla e pressione **Enter**:

    ```text
    Ajude-me a aprender tudo o que preciso saber sobre Copilot Cowork
    ```

    ![Prompt de aprendizagem de Copilot Cowork na prévia](/special-ops/ms-learn-mcp/assets/1.6_prompt2.png)

1. Confirme que o rastreamento mostra o agente carregando **teach** e chamando `microsoft_docs_search`. A ordem e os rótulos exatos podem variar. Em seguida, o agente deve perguntar sobre sua experiência atual e seus objetivos de aprendizagem.

1. Digite esta resposta e pressione **Enter**:

    ```text
    Sou totalmente iniciante. Conheço o M365 Copilot, mas não o Copilot Cowork. Meu objetivo é descobrir o que o Copilot Cowork pode fazer e como usá-lo no meu trabalho diário como gerente de projetos.
    ```

    ![Resposta sobre experiência do aprendiz e objetivo como gerente de projetos](/special-ops/ms-learn-mcp/assets/1.6_prompt2response.png)

1. Revise a resposta. Embora o conteúdo exato varie, o agente deve resumir seu objetivo, oferecer uma explicação geral e apresentar uma pergunta de verificação ou atividade prática.

    ![Resposta com aula personalizada de Copilot Cowork](/special-ops/ms-learn-mcp/assets/1.6_prompt2output.png)

## ✅ Missão cumprida {#mission-accomplished}

Parabéns, agente: a **Operation Open Book** está concluída! Seu agente do Copilot Studio agora está conectado a toda a biblioteca de documentação do Microsoft Learn por uma conexão MCP ao vivo.

Nesta missão, você realizou:

✅ **Fundamentos do MCP**: entendeu como o Model Context Protocol permite acesso a ferramentas em tempo real para agentes de IA  
✅ **Conexão MCP remota**: registrou e conectou um servidor MCP hospedado no Copilot Studio sem implantação local  
✅ **Ativação de ferramentas**: habilitou ferramentas expostas por MCP em um agente do Copilot Studio  
✅ **Engenharia de instruções**: criou instruções que orientam o uso de ferramentas MCP e controlam respostas de fallback  
✅ **Criação de Skill**: criou e testou uma Skill de ensino reutilizável que combina aprendizagem guiada com conteúdo atual do Microsoft Learn

## 🏅 Resgate seu emblema de conclusão {#claim-your-completion-badge}
<!-- markdownlint-disable-next-line MD033 -->
<p align="center"><img src="/special-ops/ms-learn-mcp/assets/Academy_LearnMCP_Badge.png" alt="Emblema Learn MCP" width="220" /></p>

Parabéns, agente: missão cumprida! Agora é hora de resgatar seu emblema.

Basta enviar o formulário de solicitação do emblema e responder a todas as perguntas obrigatórias:

[https://aka.ms/agent-academy-special-ops/ms-learn-mcp/form (em inglês)](https://aka.ms/agent-academy-special-ops/ms-learn-mcp/form)

Depois que sua solicitação for analisada, você receberá um e-mail da Global AI Community com instruções para resgatar o emblema.

> [!TIP]
> Se não encontrar o e-mail, confira a pasta de spam ou lixo eletrônico.

## 📚 Recursos táticos {#tactical-resources}

🔗 [Microsoft Copilot Studio ❤️ MCP](/pt-br/special-ops/mcs-mcp/) — Crie e implante seu servidor MCP personalizado e conecte-o ao Copilot Studio

🔗 [Servidor MCP da Power Platform CLI](/pt-br/special-ops/pac-cli-mcp/) — Use MCP para controlar o locatário da Power Platform com linguagem natural

📖 [Documentação do Microsoft Learn MCP Server (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/connections-mcp)

📖 [Visão geral do Model Context Protocol (em inglês)](https://modelcontextprotocol.io/introduction)

📖 [Conexões MCP do Copilot Studio (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/connections-mcp)

<analytics-tag section="special-ops" mission="ms-learn-mcp" />
