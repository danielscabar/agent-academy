---
tags:
    - custom-skills
    - instructions
difficulty: 2
time: 60
harness: microsoft-copilot
description: >-
  Crie um único agente de conteúdo de marketing com uma série de Skills focadas
  em vez de um bloco de instruções inchado — e veja o orquestrador carregar
  o procedimento certo sob demanda.
badge: /special-ops/assets/ghostwriter-badge.png
products:
  - copilot-studio
industries: [marketing, retail]
created-date: 2026-07-23
last-edited-date: 2026-10-29
hide: false
---

# ✍️ Crie um agente de conteúdo de marketing com Skills {#operation-ghostwriter}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos reais da interface permanecem em inglês e são explicados em português.

<mission-meta />

<!-- markdownlint-disable-next-line MD033 -->
<p align="center"><img src="/special-ops/assets/ghostwriter-badge.png" alt="Emblema Operation Ghostwriter" width="220" /></p>

Boas-vindas, agente. Sua missão é a **Operation Ghostwriter**: criar um agente de conteúdo de marketing **sem** afogá-lo em um mural de instruções. Você ensinará quatro procedimentos distintos usando **Skills** e deixará o orquestrador escolher o certo sob demanda. Um agente. Uma série de Skills. Nada de excesso. ✍️🎯

> [!NOTE]
> Esta missão exige um agente com o **Microsoft Copilot harness**. Skills não estão disponíveis para agentes com o harness padrão. Ative **New experience** no canto superior esquerdo da página inicial do Copilot Studio antes de começar.
>
> Esse harness se chamava **GitHub Copilot harness**. A interface e as capturas ainda podem exibir **GitHub Copilot** ou **GitHub Copilot harness** durante a implantação do novo nome; ambos se referem ao Microsoft Copilot harness.

## 🎯 Objetivos da missão {#mission-objectives}

Nesta missão, você aprenderá:

- A separar **Instructions** sempre ativas de **Skills** sob demanda
- A escrever metadados de roteamento que ajudem o orquestrador a selecionar a Skill certa
- A criar Skills do zero, adaptar Skills existentes e rascunhar uma Skill com IA
- A testar os limites de Skills individuais e a orquestração de várias Skills
- Como Memory pode aplicar as preferências do usuário entre conversas

## 🔧 O que você criará {#what-youll-build}

- Um único **Marketing Content Agent** com Instructions enxutas e sempre ativas
- Quatro **Skills** centrais: `draft-blog-post`, `seo-audit`, `repurpose-to-social` e `brand-voice-check`
- Uma quinta Skill opcional, `video-script`, criada com IA no laboratório adicional
- Uma demonstração funcional do orquestrador ativando e combinando várias Skills para uma solicitação

## ❓ O que é uma Skill? {#what-is-a-skill}

Uma **Skill** é uma capacidade reutilizável disponível a agentes com o Microsoft Copilot harness. Ela define um procedimento em Markdown simples que o orquestrador pode ativar quando necessário. Uma Skill tem **nome** e **descrição** que atuam como metadados de roteamento, além de instruções e arquivos de apoio opcionais que se tornam relevantes após a ativação.

As **Instructions** do agente são como seu manual do funcionário, mostrando seu propósito, comportamento e o que deve ou não fazer. Em toda conversa, o agente consulta seu manual (Instructions) antes de responder. Essas instruções devem ser curtas, úteis e verdadeiras em *toda* conversa para evitar excesso.

Uma **Skill**, por outro lado, é como um cartão de procedimento plastificado retirado da parede somente quando *aquela* situação surge. Você não cola os quarenta cartões na testa de cada funcionário. Você os pendura na parede, identifica claramente e confia que as pessoas pegarão o certo.

Isso importa porque tudo que você coloca em Instructions é carregado a **cada** turno. Um prompt de 1.500 palavras sobre redação de blogs *e* SEO *e* adaptação para redes sociais *e* voz da marca faz o modelo considerar os quatro conjuntos de regras em toda solicitação. Isso pode gerar respostas mais lentas, caras e frequentemente menos precisas, pois orientações irrelevantes competem por atenção. Skills invertem isso: o modelo vê um menu curto de *para que serve* cada Skill e carrega o procedimento completo apenas ao escolhê-la.

> [!NOTE]
> Uma Skill orienta comportamento. É um procedimento, não um repositório de fatos. Se o agente precisa de *fatos* (catálogo de produtos ou preços), eles pertencem a **Knowledge** (conhecimento), não a uma Skill. Se precisa *fazer* algo externo (como publicar em um CMS), isso pertence a uma **Tool** (ferramenta). A Skill é o manual de “como fazemos isso aqui”.

### 🗝️ Termos-chave {#key-terms}

| Termo | Definição |
| --- | --- |
| **Instructions** | Comportamento global carregado em cada turno. O que é verdadeiro em *toda* conversa. |
| **Skill** | Procedimento reutilizável carregado sob demanda. O que é verdadeiro apenas *às vezes*. |
| **Metadados de roteamento** | `name` + `description` de uma Skill. É assim que o orquestrador decide usá-la. |
| **Arquivo de Skill** | Arquivo Markdown com metadados, instruções e exemplos de uma Skill. Um pacote ZIP deve conter esse arquivo com o nome `SKILL.md`. |
| **Carregamento sob demanda** | O orquestrador carrega o corpo completo de uma Skill somente quando a tarefa corresponde à descrição. |

### Instructions versus uma série de Skills {#instructions-vs-skills}

Vamos comparar duas opções para criar um agente: uma com instruções longas e outra usando Skills.

#### Opção A — uma instrução longa que faz tudo {#option-a-—-one-long-instruction-that-does-everything}

Cada procedimento é escrito diretamente, e tudo é carregado a cada turno:

```text
Você é o assistente de conteúdo de marketing da Fabrikam Fitness.

Quando o usuário pedir um post de blog: escreva de 600 a 900 palavras com um gancho nas
duas primeiras frases, três ou quatro subtítulos descritivos, apresente o benefício
ao cliente antes dos detalhes do produto e feche com uma chamada para ação. Retorne
Markdown com um título sugerido.

Quando pedir uma verificação de SEO: confirme que a tag de título tem menos de 60
caracteres e começa com a palavra-chave principal; proponha uma meta descrição de 140
a 160 caracteres se ausente; confirme um H1 com palavras-chave em pelo menos um H2;
verifique a palavra-chave principal nas primeiras 100 palavras sem excesso. Retorne
uma lista de verificação com correções.

Quando pedir posts sociais: produza uma versão LinkedIn (~1.300 caracteres, gancho
narrativo, três aprendizados, CTA), uma versão X (≤280 caracteres, uma hashtag) e
uma legenda Instagram (primeira linha marcante, 3 a 5 hashtags). Reescreva para cada
canal, nunca trunque.

Quando perguntar sobre voz: energética, confiante, nunca apelativa; frases curtas;
palavras simples; sem jargões como "sinergia" ou "alavancar"; segunda pessoa, voz ativa.
Retorne um veredito e as três principais correções.
```

Tecnicamente isso deve funcionar, mas o modelo lê os quatro procedimentos em cada turno, mesmo quando o usuário só diz “deixe mais curto”. As regras de SEO competem por atenção enquanto alguém pergunta sobre redes sociais. E quando o limite de caracteres do LinkedIn muda, você edita esse mural e testa novamente as quatro tarefas para garantir que não quebrou as outras.

#### Opção B — uma instrução restrita que apenas encaminha e Skills com os detalhes {#option-b-—-a-narrow-instruction-that-only-routes-plus-skills-that-hold-the-detail}

A instrução do agente se reduz a uma central de encaminhamento:

```text
Você é o assistente de conteúdo de marketing da Fabrikam Fitness. Seja conciso,
energético e nunca apelativo. Encaminhe cada solicitação à Skill certa.
```

> [!NOTE]
> O orquestrador moderno consegue corresponder uma solicitação à própria descrição de uma Skill, portanto não é necessário explicitar o roteamento nas instruções.

## ⚙️ Pré-requisitos {#prerequisites}

- Um ambiente **Microsoft Copilot Studio** com **Microsoft Copilot harness** habilitado — [copilotstudio.microsoft.com](https://copilotstudio.microsoft.com). Se não tiver conta, consulte a [configuração do curso](/pt-br/recruit/00-course-setup/) para uma avaliação gratuita.
- Um agente com **Microsoft Copilot harness**. Ative **New experience**, crie ou abra um agente e confirme que **Skills** aparece na guia **Build** (criação). Caso contrário, contate o administrador para confirmar a disponibilidade do harness no ambiente.
- Um editor Markdown de sua preferência

> [!IMPORTANT] Cobrança do Microsoft Copilot harness
> Esta missão usa o **Microsoft Copilot harness no Microsoft Copilot Studio**, com cobrança baseada em uso. Criar, testar em Preview, avaliar e usar o agente pode consumir **Copilot Credits**. Leia a [visão geral da cobrança de Copilot Credits (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/billing-credit-overview) antes de começar.

## 🏢 O cenário {#the-scenario}

**Fabrikam Fitness** é uma marca de roupas esportivas que vende diretamente ao consumidor. Sua equipe de marketing de duas pessoas lança uma atualização de produto quase toda semana e está sobrecarregada com as tarefas de cada lançamento: transformar notas em post de blog, verificar SEO, adaptar para posts sociais e garantir que tudo tenha a voz da Fabrikam. Eles querem **um agente** para as quatro tarefas, mas o primeiro rascunho era um prompt monstruoso, lento, que ignorava metade das próprias regras e era impossível de manter. Você foi chamado para recriá-lo de forma moderna: Instructions enxutas e uma série de Skills.

## 🧬 Anatomia de uma Skill {#anatomy-of-a-skill}

Antes de criar uma, veja o que ela realmente *é*. Internamente, uma Skill é Markdown simples com um pequeno bloco YAML no topo. Você pode carregar um arquivo `.md` independente. Se empacotar a Skill e arquivos de apoio em ZIP, o arquivo principal deve se chamar `SKILL.md`. O formato tem duas partes:

```markdown
---
name: seo-audit
description: Use when the user asks to check or improve the SEO of a draft — title
  tags, meta description, keywords, headings. Do NOT use to write new content.
---

# SEO audit for Fabrikam content

Given a piece of content, review and report on:

1. Title tag: under 60 characters and leads with the primary keyword?
2. Meta description: 140–160 characters?
3. ...the rest of the procedure...
```

**O frontmatter (entre as linhas `---`) são os metadados de roteamento.** Ao avaliar qual Skill ativar, o orquestrador usa `name` e `description` para decidir se ela corresponde à solicitação. Pense na etiqueta de uma gaveta: o orquestrador lê a etiqueta para decidir qual abrir. Por isso, `description` é a linha mais importante do arquivo. Escreva como **“use quando… / NÃO use para…”**, não como um vago “ajuda com conteúdo”. Use apenas letras minúsculas, números e hífens em `name`, sem começar ou terminar com hífen. Mantenha-o curto e orientado à ação (`draft-blog-post`, `seo-audit`), pois é um identificador, não uma frase.

**Tudo abaixo do frontmatter é o corpo**, o procedimento real e os exemplos. Essas instruções orientam o agente após a ativação da Skill. Mantenha o procedimento focado e inclua apenas etapas, restrições, exemplos e referências de ferramentas relevantes à tarefa.

Ao adicionar uma Skill no Copilot Studio, as duas partes correspondem claramente aos três campos da caixa:

| No `SKILL.md` | Na caixa do Copilot Studio | Quando é visto |
| --------------------------- | ---------------------------- | ------------------------- |
| YAML `name` | Campo **Name** (nome) | Sempre (metadados de roteamento) |
| YAML `description` | Campo **Description** (descrição) | Sempre (metadados de roteamento) |
| Corpo abaixo do frontmatter | Campo **Instructions** (instruções) | Só quando a Skill é ativada |

Tenha em mente nome, descrição e corpo, pois todos os métodos abaixo produzem exatamente esse arquivo. Só muda *quem o escreve*.

## 🏗️ Três formas de criar uma Skill {#build-a-skill}

A anatomia não muda, então a questão é de onde vêm as palavras. Há três opções, com diferentes equilíbrios entre esforço e controle.

### ✍️ 1. Do zero {#build-from-scratch}

Abra um arquivo vazio e escreva tudo: nome, descrição e procedimento completo. Isso dá controle total e compreensão profunda do formato. Mas é o caminho mais lento e, para a maioria dos trabalhos, é exagerado: você escreve manualmente um procedimento que alguém provavelmente já escreveu melhor. Ótimo para aprender e para procedimentos realmente novos; não será onde passará a maior parte do tempo.

### 📋 2. A partir de um exemplo {#build-from-example}

Uma Skill é Markdown portátil, então raramente é preciso começar em branco. Bibliotecas da comunidade como [skills.sh (em inglês)](https://www.skills.sh/) contêm procedimentos de redação, SEO, e-mails de prospecção, estratégia de conteúdo e outras tarefas. Use-os como ponto de partida: revise cada linha, verifique o comportamento e adapte nome, `description` e procedimento ao seu cenário antes do upload.

> [!WARNING]
> Trate qualquer Skill que você não escreveu como **código não confiável**. Ela orienta o comportamento do agente: leia cada linha antes de adicioná-la, como faria ao revisar um pull request. Nunca cole sem revisar.

### 🤖 3. Com IA {#build-with-ai}

Muitos ignoram essa opção, que costuma ser a melhor. Como uma Skill é apenas Markdown estruturado, assistentes modernos de IA são excelentes em escrevê-la. Descreva o necessário em linguagem natural e deixe o modelo produzir um `SKILL.md` de qualidade, com frontmatter e tudo. Algumas formas:

- **Um assistente de uso geral** — Microsoft Copilot, ChatGPT ou Claude. Use algo como *“Escreva um SKILL.md para um agente do Copilot Studio que audite posts de blog para SEO. Inclua frontmatter YAML com `name` e `description` no formato 'use quando… / NÃO use para…', seguido do procedimento em Markdown.”*
- **Um espaço de trabalho de agentes como Copilot Cowork**, onde você pode iterar no arquivo, pedir críticas e exportar Markdown limpo para upload.
- **O painel Preview do próprio agente que está criando.** Seu agente do Copilot Studio é um modelo capaz: peça *em Preview* um rascunho da Skill e copie a saída para uma nova Skill. O mecanismo que executa as Skills também pode ajudar a escrevê-las.

Salve o rascunho da IA como `.md` e faça upload. O mesmo truque potencializa a opção 2: encontre uma Skill em skills.sh (ou outro site de compartilhamento), cole em uma dessas ferramentas e peça *“adapte para uma marca de roupas esportivas que vende diretamente ao consumidor e refine a descrição”*. Em segundos, você obtém um primeiro rascunho personalizado para revisar e testar.

> [!WARNING]
> Skills escritas por IA seguem a mesma regra das emprestadas: **leia cada linha antes de confiar.** O modelo entrega um primeiro rascunho rápido, não um produto pronto para aprovação automática. Você é o revisor.

## 🚪 Duas formas de inserir uma Skill no Copilot Studio {#add-a-skill}

Independentemente da autoria, o conteúdo entra no agente por uma de **duas portas** na caixa **Add skill** (adicionar Skill):

- **Create from blank** (criar do zero) — digite ou cole `name`, `description` e instruções no formulário. Melhor ao escrever do zero ou colar uma Skill curta.
- **Upload a skill** (carregar uma Skill) — arraste um arquivo Markdown pronto, e o Copilot Studio preenche os três campos. Melhor quando você já *tem* um arquivo de exemplo, da IA ou de um colega.

## 🧪 Laboratório 1.1: crie o agente com instruções enxutas {#lab-11-create-the-agent}

Comece pela estrutura do agente com *apenas* as instruções válidas em toda conversa. Resista à vontade de descrever regras de blog, SEO ou qualquer coisa específica de tarefa aqui.

1. Acesse o [Microsoft Copilot Studio](https://copilotstudio.microsoft.com) e entre. Confirme que **New experience** no topo da página inicial está ativado.

1. Na página inicial, selecione **Agent** (agente).

    ![Opção Agent na página inicial do Copilot Studio](/special-ops/ghostwriter/assets/1.1_01_CreateAgent.png)

1. Você entra diretamente no editor **Build**. Selecione **Name your agent** (dê um nome ao agente) e cole como **Name**:

    ```text
    Fabrikam Content Agent
    ```

1. Selecione **Instructions** e cole apenas o comportamento global:

    ```text
    Você é o assistente de conteúdo de marketing da Fabrikam Fitness.
    Ajuda a equipe a transformar atualizações de produtos em conteúdo alinhado à marca.
    Seja conciso, energético e nunca apelativo. Quando uma solicitação corresponder
    a uma de suas Skills, use-a. Faça uma pergunta de esclarecimento somente se a
    solicitação for realmente ambígua.
    ```

    ![Prompt enxuto inserido em Instructions](/special-ops/ghostwriter/assets/1.1_02_Instructions-annotated.png)

1. Selecione **Save** (salvar) na barra superior.

> [!WARNING]
> Observe o que **não** está aqui: contagens de palavras, lista de SEO ou regras de voz da marca. São procedimentos e pertencem às Skills. Se sentir vontade de colar uma lista em Instructions, esse é o sinal para criar uma Skill.

## 🧪 Laboratório 1.2: crie a Skill `draft-blog-post` do zero {#lab-12-draft-blog-post}

Exploraremos várias formas de criar e integrar Skills em agentes do Copilot Studio, começando do zero. Uma tarefa importante do nosso agente é rascunhar posts de blog; criaremos uma Skill focada em redação.

1. No editor **Build**, encontre o cartão **Skills** à direita e selecione **Add skill**.

    ![Cartão Add skill no painel de configuração do agente](/special-ops/ghostwriter/assets/1.2_01_AddSkill-annotated.png)

1. A caixa **Add skill** oferece **Upload a skill** (arrastar um arquivo Markdown) e **Create from blank** (preencher os campos diretamente). Selecione **Create from blank**.

    ![Guia Create from blank na caixa Add skill](/special-ops/ghostwriter/assets/1.2_03_CreateFromBlank.png)

1. Preencha os campos com estas entradas:

    Copie e cole como **Name**:

    ```text
    draft-blog-post
    ```

    Copie e cole como **Description**:

    ```text
    Use quando o usuário quiser transformar notas de produto, um changelog ou uma ideia inicial em um post de blog ou artigo completo. NÃO use para posts sociais, verificações de SEO ou apenas edição — essas tarefas têm suas próprias Skills.
    ```

    Copie e cole como **Instructions**:

    ```markdown
    # Rascunhe um post de blog da Fabrikam

    Ao rascunhar um post a partir do material fornecido:

    1. Abra com um gancho nas duas primeiras frases — uma dor do cliente ou uma afirmação ousada.
    2. Mire de 600 a 900 palavras com três ou quatro subtítulos descritivos.
    3. Apresente o benefício ao cliente antes de qualquer detalhe do produto.
    4. Feche com uma chamada clara para ação.
    5. Retorne o rascunho em Markdown com título sugerido e subtítulos como `##`.

    ## Exemplo
    Entrada: "Novos shorts de corrida Trailburst — elasticidade em 4 direções, bolso oculto com zíper, lançamento sexta."
    Saída: post com título, abrindo com a frustração de bolsos que balançam, três
    subtítulos (Mova-se livremente, Leve o essencial, Garanta o seu na sexta) e uma CTA.
    ```

1. Selecione **Create** (criar) para adicionar a Skill

    ![Configuração concluída da Skill de rascunho de blog](/special-ops/ghostwriter/assets/1.2_04_CreateBlogSKill.png)

> [!TIP]
> Uma boa prática ao criar agentes é testar cedo e frequentemente conforme adiciona recursos. As etapas de teste ficam no final, mas você também pode testar agora antes de avançar.

## 🧪 Laboratório 1.3: crie a Skill `seo-audit` a partir de um exemplo {#lab-13-seo-audit}

Neste laboratório, você revisará e carregará um arquivo de Skill existente em vez de escrevê-lo do zero. Esse padrão permite reutilizar um procedimento confiável, fácil de inspecionar e manter.

Baixe os três arquivos preparados antes de continuar:

<download-files path="special-ops/ghostwriter/assets/skills" filename="ghostwriter-skills.zip" label="Baixar os arquivos de Skill preparados" />

1. Extraia `ghostwriter-skills.zip`, que contém três Skills Markdown separadas, e abra e revise [`seo-audit.md` (em inglês)](https://github.com/microsoft/agent-academy/blob/main/docs/special-ops/ghostwriter/assets/skills/seo-audit.md).

    > [!WARNING]
    > Antes de carregar *qualquer* Skill, leia-a. Abra `seo-audit.md` e percorra cada linha. Uma Skill orienta o comportamento do agente: revise-a como um pull request. (Esta é segura; o importante é criar o hábito.)

1. De volta à guia **Build**, encontre **Skills** e selecione o **botão de adição**.

    ![Botão de adição ao lado de Skills no painel Build](/special-ops/ghostwriter/assets/1.3_addskill.png)

1. Desta vez escolha **Upload a skill**.

    ![Guia Upload a skill na caixa Add skill](/special-ops/ghostwriter/assets/1.3_uploadskill.png)

1. Arraste `seo-audit.md` para a área de upload (ou procure o arquivo). O Copilot Studio o lê e preenche **Name**, **Description** e **Instructions**. `name` e `description` do YAML viram metadados de roteamento; tudo abaixo do frontmatter vira Instructions. Selecione o chip `seo-audit` em **Skills** para revisar.

## 🧪 Laboratório 1.4: crie a Skill `repurpose-to-social` {#lab-14-repurpose-to-social}

Agora repita o padrão de upload com uma Skill que adapta conteúdo longo para canais sociais individuais.

1. Abra `repurpose-to-social.md` dos arquivos extraídos e leia-o rapidamente. Também pode [visualizar o arquivo online (em inglês)](https://github.com/microsoft/agent-academy/blob/main/docs/special-ops/ghostwriter/assets/skills/repurpose-to-social.md).

1. Selecione **Add skill → Upload a skill**.
1. Arraste `repurpose-to-social.md` para a área de upload. Selecione-o em **Skills** e confirme que todas as propriedades foram mapeadas corretamente.

    ![Campos importados da Skill repurpose-to-social no painel Build](/special-ops/ghostwriter/assets/1.4_skillfilled.png)

## 🧪 Laboratório 1.5: crie a Skill `brand-voice-check` {#lab-15-brand-voice-check}

Complete o conjunto central de Skills adicionando um procedimento reutilizável de revisão da voz da marca.

1. Abra e leia `brand-voice-check.md` dos arquivos extraídos. Também pode [visualizar o arquivo online (em inglês)](https://github.com/microsoft/agent-academy/blob/main/docs/special-ops/ghostwriter/assets/skills/brand-voice-check.md).

1. Selecione **Add skill → Upload a skill**.
1. Arraste `brand-voice-check.md` para a área de upload. Selecione-o em **Skills** e confirme que todas as propriedades foram mapeadas corretamente.

    ![Cartão Skills mostrando as quatro Skills de marketing](/special-ops/ghostwriter/assets/1.5_skillfilled.png)

## 🧪 Laboratório 1.6: teste a orquestração de várias Skills {#lab-16-prove-it}

Esta é a recompensa. Você fará uma solicitação composta e observará como o orquestrador ativa e combina várias Skills para produzir um resultado.

1. Selecione a guia **Preview** (prévia) no topo do agente.

    ![Guia Preview do Fabrikam Content Agent](/special-ops/ghostwriter/assets/1.5_previewtab.png)

1. Cole o prompt abaixo e pressione **Enter**:

    ```text
    Crie um pacote completo de conteúdo de lançamento com estas notas de produto:

    Os shorts de corrida Trailburst têm elasticidade em quatro direções, bolso
    oculto com zíper e serão lançados nesta sexta-feira.

    Produza um post de blog pronto para publicação, audite seu SEO, documente as
    verificações e correções recomendadas, aplique as melhorias adequadas, adapte
    o post final para LinkedIn e X e garanta que todas as entregas sigam a voz
    da marca Fabrikam.
    ```

    ![Prompt composto de pacote de lançamento em Preview](/special-ops/ghostwriter/assets/1.6.01_prompt.png)

1. Revise o rastreamento de atividades. O esperado é carregar as quatro Skills: `draft-blog-post`, `seo-audit`, `repurpose-to-social` e `brand-voice-check`.

    A ordem pode variar, pois o orquestrador planeja dinamicamente. Se faltar uma, confirme que as quatro estão anexadas, revise as descrições, inicie nova conversa e repita a solicitação. O plano e a saída exatos podem variar entre execuções.

    ![Rastreamento mostrando quatro Skills carregadas](/special-ops/ghostwriter/assets/1.6.02_chaining.png)

1. Revise a resposta. Ela pode fornecer um arquivo Markdown ou exibir os artefatos na conversa. Se criar um arquivo, selecione-o para revisar.

    ![Arquivo gerado de pacote de lançamento Trailburst na prévia](/special-ops/ghostwriter/assets/1.6.03_file.png)

1. Revise o arquivo e confirme que inclui:

    - O post de blog concluído
    - Uma auditoria de SEO com cada verificação, seus achados e correções aplicadas
    - Posts LinkedIn e X adaptados do blog final
    - Uma revisão da voz da marca Fabrikam

    Se faltar uma entrega, confirme que as quatro Skills estão anexadas em **Build**. Inicie nova conversa em Preview e repita.

    ![Post gerado com metadados de SEO](/special-ops/ghostwriter/assets/1.6.04_filereview.png)

    ![Auditoria de SEO com verificações e correções aplicadas](/special-ops/ghostwriter/assets/1.6.04_filereview2.png)

### Teste os limites das Skills {#test-skill-boundaries}

Uma boa descrição ajuda o orquestrador a decidir quando ativar uma Skill e quando deixá-la na prateleira. Teste os dois lados desse limite antes de considerar o roteamento pronto.

1. Em **Preview**, selecione **New chat** (nova conversa) para que a solicitação anterior não influencie o teste.

    ![Botão New chat na barra Preview](/special-ops/ghostwriter/assets/1.6.06_newchat.png)

1. Digite:

    ```text
    Sugira cinco nomes para um novo tênis de corrida em trilha da Fabrikam.
    ```

    ![Solicitação de nomes de produto em nova conversa de prévia](/special-ops/ghostwriter/assets/1.6.07_newprompt.png)

1. Revise a resposta. Nenhuma das quatro Skills deve ser ativada, pois nomear produtos não faz parte de suas tarefas. O agente pode responder usando as Instructions gerais.

    ![Resposta geral de nomes de produto sem Skills de marketing ativadas](/special-ops/ghostwriter/assets/1.6.08_response.png)

> [!TIP]
> Se uma Skill não relacionada ativar, revise **Description** para esclarecer quando deve ou não ser usada. Inicie nova conversa e repita até o rastreamento mostrar o roteamento desejado. A qualidade depende tanto de ficar inativa na solicitação errada quanto de ativar na certa.

Imagine manter isso em um prompt de 1.500 palavras. Mudar o limite de caracteres do LinkedIn exigiria editar um mural de texto não relacionado e testar tudo. Com Skills, abra `repurpose-to-social`, altere uma linha e os outros três procedimentos ficam intactos. Esse é o ganho de manutenção.

> [!TIP]
> Se uma Skill ativa quando não deve (ou não ativa), a correção quase sempre é a **descrição**, não suas instruções internas. Refine “use quando… / NÃO use para…” e teste novamente. Roteamento é um problema de descrição.

## 🧪 Laboratório 1.7 (opcional): crie uma Skill com IA {#lab-17-stretch}

Você criou Skills do zero e a partir de exemplos. A terceira forma (frequentemente a melhor) é deixar a IA rascunhá-las. Uma Skill é Markdown portátil, então um modelo é perfeitamente capaz de escrevê-la. Nessa abordagem, seu papel muda de *autor* para *editor*.

Uma capacidade ausente no agente de marketing é escrever roteiros de vídeo alinhados à marca para conteúdo promocional. Vamos criar uma Skill personalizada para isso dentro do próprio agente do Copilot Studio.

1. Vá à guia **Preview**. Se houver conversa existente, selecione **New chat**.

1. Digite o prompt abaixo e pressione **Enter**:

    ````text
    Escreva um arquivo de Skill (SKILL.md) para um agente do Microsoft Copilot Studio.

    Sobre o agente:
    É o Fabrikam Content Agent da Fabrikam Fitness, uma marca de roupas esportivas
    que vende diretamente ao consumidor. Sua voz é energética e confiante, nunca
    apelativa: frases curtas, palavras simples, segunda pessoa e sem jargão corporativo.

    Ele já tem estas Skills, então a nova não deve se sobrepor:
    draft-blog-post, seo-audit, repurpose-to-social (escreve legendas sociais) e
    brand-voice-check.

    O que criar:
    Uma Skill chamada video-script que transforma notas de produto em roteiro de
    vídeo. Ela trata dois formatos e escolhe conforme o pedido do usuário.

    1. Curto (TikTok, Reels ou YouTube Shorts, cerca de 15 a 55 segundos):
       gancho forte nos primeiros 2 segundos, fluxo plano a plano, indicações de
       texto na tela, uma fala para cada plano e uma chamada para ação.
    2. Longo (YouTube, cerca de 4 a 8 minutos): abertura com gancho, 3 a 5 segmentos
       com título, ideias de B-roll e planos para cada segmento, roteiro falado ou
       tópicos de fala e chamada final para inscrição e compra.

    Se o usuário não disser qual formato deseja, pergunte uma vez e use o curto
    como padrão.

    Como formatar a resposta:
    Forneça um arquivo SKILL.md em um único bloco de código Markdown, com duas partes.

    1. Frontmatter YAML no topo com dois campos:
       name: identificador curto em minúsculas com hífens, por exemplo video-script.
       description: uma ou duas frases dizendo quando usar a Skill e quando não
       usar. Seja específico para que o agente escolha esta Skill em vez de
       repurpose-to-social, que escreve legendas, não roteiros.
    2. Corpo abaixo do frontmatter com título curto, etapas numeradas que primeiro
       decidem curto ou longo e depois listam as regras de cada um, e uma seção
       Exemplo com um roteiro curto e um longo.

    Mantenha tudo na voz da Fabrikam. Use números reais e estrutura clara.
    Responda apenas com o bloco de código SKILL.md, sem mais nada.
    ````

    ![Prompt de geração da Skill video-script em Preview](/special-ops/ghostwriter/assets/1.7_skillprompt.png)

1. **Revise o Markdown fornecido.** Confirme segurança e precisão, faça alterações necessárias e selecione **Copy** (copiar) no canto superior direito.

    ![Markdown de video-script gerado pronto para copiar](/special-ops/ghostwriter/assets/1.7_reviewcopy.png)

> [!NOTE]
> Sua resposta será diferente, pois a saída gerada por IA varia a cada vez.

1. Selecione **Build** para voltar à configuração.

    ![Guia Build após voltar de Preview](/special-ops/ghostwriter/assets/1.7-addskill.png)

1. Selecione o **botão de adição** ao lado de **Skills**.

    ![Botão de adição ao lado de Skills no painel Build](/special-ops/ghostwriter/assets/1.7_plusskill.png)

1. Selecione **Create from blank**. Preencha **Name**, **Description** e **Instructions** conforme o Markdown criado na etapa anterior e selecione **Create**.

    ![Campos Create from blank da Skill video-script](/special-ops/ghostwriter/assets/1.7_createskill.png)

1. Volte a **Preview**. Selecione **New Chat** para iniciar nova sessão de teste. Digite e pressione **Enter**:

    ```text
    Ajude-me a escrever um roteiro de vídeo curto sobre o lançamento dos nossos novos shorts de corrida Trailburst com elasticidade em 4 direções e bolso oculto com zíper. O lançamento é sexta-feira.
    ```

    ![Prompt de teste de roteiro curto em Preview](/special-ops/ghostwriter/assets/1.7_testprompt.png)

1. Revise a resposta, confirmando que chama video-script e produz um bom roteiro.

    ![Resposta gerada usando a Skill video-script](/special-ops/ghostwriter/assets/1.7-test.png)

## 🧠 Bônus: personalize o agente com Memory {#bonus-memory}

Memory permite reter preferências úteis de um usuário entre conversas. Não substitui Instructions, Knowledge ou Skills; regras compartilhadas da marca continuam nesses componentes gerenciados pelo criador.

> [!IMPORTANT]
> Memory é um recurso em prévia para agentes com Microsoft Copilot harness e está sujeito a alterações. Cada agente mantém uma memória separada por usuário. As memórias são privadas; criadores e outros usuários não podem vê-las. O sistema exclui memórias de um usuário após 28 dias sem interação com o agente. Memory fica desabilitado em conversas em grupo e canais do Microsoft Teams. Desativá-lo impede o uso de memórias armazenadas, mas não as exclui. Usar um agente com memória pode consumir Copilot Credits.

1. Abra a guia **Build**.
1. Ative **Memory** (memória) no painel de componentes.

    ![Memory ativado no painel Build do agente](/special-ops/ghostwriter/assets/1.8.01_memorytoggle.png)

1. Abra **Preview** e **New chat**. Uma mensagem informará que memórias estão habilitadas. Cole o prompt e pressione **Enter**:

    ```text
    Lembre-se de que prefiro posts de LinkedIn com menos de 700 caracteres, sem emojis e com uma chamada direta para ação.
    ```

    ![Pedido para lembrar preferências pessoais de posts no LinkedIn](/special-ops/ghostwriter/assets/1.8.02_memoryprompt.png)

1. O agente confirmará que salvou a memória.

    ![Confirmação do agente de preferências LinkedIn salvas](/special-ops/ghostwriter/assets/1.8.03_memoryconfirm.png)

1. Inicie nova conversa. Cole o prompt para pedir um post de LinkedIn e testar a memória:

    ```text
    Crie um post de LinkedIn sobre uma nova cor roxa dos nossos shorts de corrida Trailburst com elasticidade em quatro direções e bolso oculto com zíper. O lançamento é sexta-feira.
    ```

    ![Pedido de post LinkedIn sem repetir as preferências salvas](/special-ops/ghostwriter/assets/1.8.05_memorytest.png)

1. Confirme que a resposta ativa `brand-voice-check` e aplica a preferência: menos de 700 caracteres, sem emojis e uma chamada direta para ação.

    ![Resposta LinkedIn aplicando a Skill de voz da marca e preferências salvas](/special-ops/ghostwriter/assets/1.8.06_memorytestresponse.png)

1. Peça ao agente que mostre o que lembra:

    ```text
    O que você lembra sobre minhas preferências de conteúdo?
    ```

1. Confirme que inclui a preferência de LinkedIn. Depois remova-a para completar o ciclo de vida:

    ```text
    Esqueça minhas preferências de conteúdo do LinkedIn.
    ```

    Você pode atualizar ou excluir uma memória específica na conversa. Para revisar ou limpar todas, abra o portal de memória pelo link fornecido pelo agente em uma conversa com memória habilitada.

## ✅ Missão cumprida {#mission-accomplished}

Parabéns, agente: a **Operation Ghostwriter** está concluída! Você criou um agente real de conteúdo de marketing da forma moderna — Instructions enxutas, Skills focadas e um orquestrador que escolhe a certa sob demanda.

Nesta missão, você realizou:

- ✅ **Instructions versus Skills**: sabe o que pertence às instruções sempre ativas ou a uma Skill sob demanda.
- ✅ **Metadados de roteamento**: consegue escrever `name` + `description` para ativar uma Skill no momento certo.
- ✅ **Orquestração de várias Skills**: criou quatro Skills focadas em vez de um prompt inchado e viu o orquestrador combiná-las em uma solicitação composta.
- ✅ **Reutilização e adaptação**: sabe obter um procedimento da comunidade e reforçá-lo antes de confiar.
- ✅ **Preferências pessoais com Memory**: no bônus opcional, salvou, reutilizou, revisou e removeu uma preferência específica do usuário.

## 🏅 Resgate seu emblema de conclusão {#claim-your-completion-badge}

<!-- markdownlint-disable-next-line MD033 -->
<p align="center"><img src="/special-ops/assets/ghostwriter-badge.png" alt="Emblema Operation Ghostwriter" width="200" /></p>

Parabéns, agente: missão cumprida! Agora é hora de resgatar seu emblema.

Basta enviar o formulário de solicitação do emblema e responder a todas as perguntas obrigatórias:

[https://aka.ms/agent-academy-special-ops/ghostwriter/form (em inglês)](https://aka.ms/agent-academy-special-ops/ghostwriter/form)

Depois que sua solicitação for analisada, você receberá um e-mail da Global AI Community com instruções para resgatar o emblema.

> [!TIP]
> Se não encontrar o e-mail, confira a pasta de spam ou lixo eletrônico.

## 📚 Recursos táticos {#tactical-resources}

- 📖 [Documentação do Microsoft Copilot Studio (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/)
- 📖 [Visão geral de Skills para agentes com Microsoft Copilot harness (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/skills-overview)
- 📖 [Adicione uma Skill existente (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/skills-add-existing)
- 📖 [Escreva instruções para um agente com Microsoft Copilot harness (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/authoring-instructions)
- 📖 [Visão geral da cobrança de Copilot Credits (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/billing-credit-overview)
- 📖 [Visão geral de Memory (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/memory-overview)
- 🔗 [skills.sh — Skills de agentes da comunidade (em inglês)](https://www.skills.sh/)

<analytics-tag section="special-ops" mission="ghostwriter" />
