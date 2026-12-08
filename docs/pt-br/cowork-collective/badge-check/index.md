---
tags:
  - custom-skills
difficulty: 1
time: 25
description: >-
  Use o Copilot Cowork para analisar dados de leitura de crachás, identificar quem
  esquece de registrar a saída e enviar por email um relatório HTML estilizado.
section: cowork-collective
badge: /cowork-collective/assets/BadgeBandit-badge.png
products: [microsoft-365-copilot, copilot-cowork, onedrive, outlook]
industries:
  - facilities
  - security
created-date: 2026-04-06
last-edited-date: 2026-10-21
---
# 🏢 Badge Check {#🏢-badge-check}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos reais da interface são mantidos em inglês e explicados em português.

<mission-meta />

<!-- markdownlint-disable-next-line MD033 -->
<p align="center"><img src="/cowork-collective/assets/BadgeBandit-badge.png" alt="Distintivo Badge Bandit" width="220" /></p>

**Boas-vindas, agente.** Sua missão — se decidir aceitá-la — é a **Operation Badge Bandit**: identificar funcionários que sempre esquecem de registrar a saída com o crachá e receber os resultados na sua caixa de entrada usando o Copilot Cowork. 🔍

## 🔍 O problema {#the-problem}

A segurança dos edifícios depende de dados precisos de crachás, mas os funcionários esquecem de registrar a saída o tempo todo. Encontrar reincidentes em um CSV, formatar um relatório e enviá-lo por email leva mais tempo do que deveria.

## 📋 O que você vai produzir {#what-youll-produce}

Ao final desta missão, o Copilot Cowork terá:

- ✅ Analisado um CSV de leituras de crachá e identificado funcionários que esqueceram de registrar a saída
- ✅ Enviado a você um relatório resumido por email
- ✅ (Com uma habilidade personalizada) Enviado um relatório HTML estilizado com tabelas codificadas por cores que destacam os maiores reincidentes

## ⚙️ Pré-requisitos {#prerequisites}

- **Licença do Microsoft 365 Copilot**: necessária para acessar o Copilot Cowork ([saiba mais (em inglês)](https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-licensing))
- **Licença do Microsoft 365**: necessária para o Outlook (para receber o relatório por email) e o OneDrive (para armazenar habilidades personalizadas)
- **Cobrança e acesso ao Cowork**: cobrança baseada em uso habilitada e uma política de gastos que cubra sua conta e selecione **Cowork**
- **Um modelo permitido pela organização**: o Anthropic é opcional; modelos que não sejam da Anthropic e sejam permitidos também podem ser usados

> [!NOTE]
> O Cowork para contas corporativas ou escolares está em disponibilidade geral. Esta missão não exige inscrição no Frontier. Conclua os [pré-requisitos compartilhados de acesso e cobrança](/pt-br/cowork-collective/#access-and-billing), incluindo a lista de verificação de preparação do administrador, antes de começar.

## 🤝 O que é o Copilot Cowork? {#what-is-copilot-cowork}

O Copilot Cowork é uma nova maneira de delegar trabalho ao Copilot. Você descreve o que precisa e ele trabalha em todo o seu ambiente Microsoft 365 para realizar a tarefa.

Ele vem com 13 habilidades integradas:

- **Comunicação**: redigir e enviar emails, publicar em canais do Teams, gerenciar sua caixa de entrada
- **Documentos**: criar documentos do Word, planilhas do Excel, apresentações do PowerPoint e PDFs
- **Calendário**: agendar reuniões usando linguagem natural, gerenciar conflitos de calendário, receber resumos diários
- **Pesquisa**: encontrar informações e pessoas em toda a organização, realizar pesquisas aprofundadas
- **Automação**: executar prompts agendados para tarefas recorrentes

Você também pode adicionar habilidades personalizadas armazenadas no OneDrive. Ele solicita sua aprovação antes de executar a maioria das ações.

> [!NOTE]
> Mudanças recentes no Copilot Cowork introduziram a aprovação automática de emails enviados para você mesmo. Você não receberá mais uma solicitação para aprovar o envio de email quando o destinatário for sua própria conta.

## 🎯 O cenário {#the-scenario}

Você trabalha na segurança das instalações de uma empresa com escritórios em várias cidades. Todos os funcionários registram a entrada e a saída do prédio com o crachá, mas algumas pessoas esquecem de registrar a saída no fim do dia. Seu gerente quer um relatório que identifique reincidentes para a equipe de segurança fazer o acompanhamento. Você recebeu uma exportação CSV do sistema de crachás e precisa descobrir quem sempre esquece de registrar a saída e enviar os resultados por email.

## 📁 Arquivos do laboratório {#lab-assets}

Esta missão usa um arquivo de origem.

| Arquivo | Conteúdo |
| --- | --- |
| `badge_check.csv` | Registros de acesso ao prédio com nomes de funcionários, IDs de crachá, locais de escritórios e datas e horas de entrada/saída. Um `ExitDateTime` ausente significa que o funcionário esqueceu de registrar a saída. |

<download-files path="cowork-collective/badge-check/assets/badge_check.csv" />

## 🧪 Laboratório 1.1 — Encontre os reincidentes {#lab1-find-the-offenders}

Neste primeiro laboratório, carregue o arquivo de leituras de crachá e peça ao Copilot Cowork para identificar quem não registrou a saída.

1. Abra o [Microsoft Copilot](https://copilot.cloud.microsoft) com sua conta corporativa ou escolar

1. Selecione **Cowork** no seletor superior ao lado de **Chat** (conversa). Se o Cowork não aparecer ou você vir uma solicitação de acesso, peça ao administrador para verificar a [lista de preparação do administrador](/pt-br/cowork-collective/#admin-readiness)

    ![Barra lateral esquerda do Microsoft 365 Copilot mostrando a seção Agents com Cowork (Frontier) destacado em uma caixa vermelha](/cowork-collective/badge-check/assets/select-cowork.png)

    Você chegará à página inicial do Copilot Cowork. Nela, pode digitar uma nova tarefa na parte superior, experimentar um dos exemplos de “Get to work” (começar a trabalhar) ou retomar de onde parou na lista de tarefas recentes.

    ![Página inicial do Cowork com campo de entrada, quatro cartões de exemplo Get to work (Organize my inbox, Organize my week, Prep for a meeting, Research a company) e uma seção Tasks vazia com No recent tasks](/cowork-collective/badge-check/assets/cowork-home.png)

    > [!NOTE]
    > Estas capturas mostram uma interface anterior, incluindo o antigo rótulo de navegação **Cowork (Frontier)**. Siga as etapas de entrada atuais acima; o rótulo não significa que esta missão exige inscrição no Frontier.

1. Arraste e solte o arquivo **badge_check.csv** na conversa

    ![Campo de entrada do Cowork com badge_check.csv anexado como um arquivo do Excel, pronto para enviar](/cowork-collective/badge-check/assets/attachment-added.png)

1. Adicione algumas linhas após o anexo usando **Shift + Enter** para criar espaço e digite a seguinte mensagem:

    ```text
    Anexei um arquivo CSV com dados de leitura de crachás dos nossos escritórios. Um ExitDateTime ausente significa que o funcionário esqueceu de registrar a saída. Você pode me dizer quais funcionários não registraram a saída e me enviar um relatório resumido por email?
    ```

    ![Campo de entrada do Cowork com badge_check.csv anexado e o prompt digitado, pronto para enviar](/cowork-collective/badge-check/assets/full-prompt.png)

1. Se estiver parecido com a captura acima, pressione o círculo branco com a seta preta para cima no canto inferior direito para enviar.

1. Revise as etapas executadas pelo Copilot Cowork. Ele analisará o arquivo, identificará quem não registrou a saída e enviará um email com os resultados.

    ![Saída do Cowork mostrando 164 ocorrências de saída não registrada entre 12 funcionários em uma tabela ordenada por quantidade, com John Doe (38) no topo e Ian Wright (2) no final. O painel Details à direita mostra progresso 1/1 concluído e badge_check.csv na pasta Input](/cowork-collective/badge-check/assets/cowork-output-first-email.png)

1. Acesse [outlook.office.com](https://outlook.office.com) e confira sua caixa de entrada. Você deve ter um email do Copilot Cowork com uma tabela resumida de todos os funcionários, seus IDs de crachá, quantidades de saídas não registradas e quais escritórios foram afetados.

    ![Email do Outlook intitulado Badge Checkout Summary Report com uma tabela Summary by Employee mostrando 12 funcionários, seus IDs de crachá, saídas não registradas e escritórios afetados (modo escuro)](/cowork-collective/badge-check/assets/first-email-dark.png){.dark-only}
    ![Email do Outlook intitulado Badge Checkout Summary Report com uma tabela Summary by Employee mostrando 12 funcionários, seus IDs de crachá, saídas não registradas e escritórios afetados (modo claro)](/cowork-collective/badge-check/assets/first-email-light.png){.light-only}

    Verifique se o email contém:

    - **12 funcionários** na tabela resumida
    - **164 ocorrências no total** de saída não registrada
    - **John Doe** no topo com a maior quantidade (38)
    - Colunas para Badge ID (ID do crachá) e Offices Affected (escritórios afetados)

    > [!TIP]
    > Se faltarem funcionários no relatório ou as contagens parecerem erradas, não recomece. Envie uma mensagem de acompanhamento na mesma conversa, como: *“Falta Ian Wright no relatório — você pode verificar novamente e reenviar?”* O Copilot Cowork corrigirá e reenviará sem gerar tudo de novo.

Agora você tem um relatório funcional na sua caixa de entrada. O laboratório 2 amplia isso com um relatório HTML formatado usando uma habilidade personalizada.

## 🧪 Laboratório 1.2 — Aprimore com uma habilidade personalizada {#lab2-upgrade-with-a-custom-skill}

O Copilot Cowork oferece suporte a habilidades personalizadas armazenadas no seu OneDrive. Uma habilidade é um arquivo `SKILL.md` com instruções para uma tarefa específica. O Copilot Cowork descobre suas habilidades personalizadas automaticamente no início de cada conversa e as carrega conforme necessário.

> [!NOTE]
> Você pode criar até 20 habilidades personalizadas. Cada arquivo `SKILL.md` pode ter até 1 MB.

### Como funcionam as habilidades personalizadas {#how-custom-skills-work}

Cada habilidade personalizada fica em sua própria subpasta em `/Documents/Cowork/Skills/` no OneDrive. O arquivo `SKILL.md` tem duas partes:

1. Um **bloco de frontmatter YAML** com `name` e `description`. O Copilot Cowork usa a descrição para decidir quando carregar a habilidade
1. **Instruções em Markdown**: o comportamento que você quer que o Copilot Cowork siga quando a habilidade estiver ativa

```yaml
---
name: My Skill Name
description: A short description of when and why Cowork should use this skill.
---
Your skill instructions go here in plain Markdown.
Tell Cowork exactly how you want it to behave when this skill is active.
```

### Adicione a habilidade {#add-the-skill}

Nesta missão, você criará uma habilidade **frontend-design** que instrui o Copilot Cowork a produzir emails HTML refinados e autocontidos sempre que gerar um relatório.

> [!NOTE]
> A habilidade **frontend-design** usada nesta missão se baseia em uma habilidade de código aberto criada pela Anthropic, disponível no [skills.sh (em inglês)](https://skills.sh/anthropics/skills/frontend-design). Ela foi ligeiramente modificada para incluir requisitos de design responsivo para a saída de email.
> O [Skills.sh (em inglês)](https://skills.sh) é um site da comunidade com habilidades que você pode usar com ferramentas de IA como o Copilot Cowork. A maioria é focada em desenvolvimento, mas há outras que vale a pena explorar. Cada habilidade passa por verificações de segurança, para que você possa conferir se foi aprovada antes de usá-la.

1. Baixe `frontend-design.md` e salve no seu dispositivo. Não é necessário extrair.

    <download-files path="cowork-collective/badge-check/assets/SKILL.md" filename="frontend-design.md" />

    A habilidade explica ao Copilot Cowork como formatar a saída HTML: escolher fontes reais em vez das padrões do sistema, usar um esquema de cores consistente e fazer os layouts funcionarem em computadores e dispositivos móveis. Ela também tem proteções contra resultados de aparência genérica (sem gradientes roxos sobre branco nem tabelas padronizadas). O resultado é um relatório que realmente parece ter sido projetado por alguém.

1. Abra o **OneDrive** e navegue até `Documents`

1. Crie a seguinte estrutura de pastas (crie cada pasta caso não exista):

    ```text
    Documents/Cowork/skills/frontend-design/
    ```

1. Carregue `frontend-design.md` na pasta `frontend-design` e renomeie para **`SKILL.md`** no OneDrive. O nome descritivo do download ajuda a identificar o arquivo no dispositivo; a pasta de habilidades do Cowork ainda precisa do nome canônico `SKILL.md`.

1. O Copilot Cowork descobrirá automaticamente essa habilidade no início da sua próxima conversa

### Execute a missão aprimorada {#run-the-enhanced-mission}

1. Abra o [Microsoft Copilot](https://copilot.cloud.microsoft) e selecione **Cowork** no seletor superior ao lado de **Chat** (conversa)

1. Inicie uma **nova conversa**

1. Adicione o seguinte prompt à caixa de texto (ainda não envie):

    ```text
    [file] contém registros de acesso a prédios de funcionários em vários escritórios globais.
    Cada linha representa um evento de leitura de crachá com estas colunas: PersonName, BadgeId, City,
    BuildingName, EntryDateTime e ExitDateTime.

    Um ExitDateTime ausente significa que o funcionário esqueceu de registrar a saída.

    Faça o seguinte:

    1. Analise o arquivo e calcule, por pessoa, o total de entradas e quantas vezes ela esqueceu
       de registrar a saída (ExitDateTime vazio).
    2. Classifique os 10 maiores reincidentes por quantidade de saídas não registradas, incluindo nome, ID do crachá,
       total de entradas, saídas não registradas e taxa de falhas em porcentagem.
    3. Use a habilidade frontend-design para gerar um relatório HTML autocontido (responsivo) com um cabeçalho resumido,
       uma tabela estilizada dos 10 principais resultados em ordem decrescente de saídas não registradas e destaque
       em vermelho qualquer pessoa com taxa de falhas acima de 50%.
    4. Envie o relatório HTML para mim por email com o assunto Building Access – Top 10 Checkout Offenders e
       o relatório incorporado ao corpo do email.
    ```

    > [!NOTE]
    > Ao colar o prompt, a formatação pode parecer um pouco estranha. Você pode ajustá-la adicionando ou removendo quebras de linha extras.

    <!-- markdownlint-disable-next-line MD028 -->

    > [!TIP]
    > Este prompt usa um padrão que pode ser reutilizado em qualquer análise de dados: (1) descrever o formato e as colunas dos dados, (2) definir a análise, (3) especificar o formato de saída e a habilidade, (4) definir o método de entrega. Troque o arquivo e a análise e a mesma estrutura funciona para qualquer conjunto de dados.

1. Remova o espaço reservado `[file]`

1. Adicione o arquivo **badge_check.csv** usado anteriormente selecionando `+` > `Upload images and files` (carregar imagens e arquivos) > `select the file on your computer` (selecione o arquivo no computador)

    ![Campo de entrada do Cowork com badge_check.csv anexado e o prompt aprimorado digitado, pronto para enviar](/cowork-collective/badge-check/assets/full-prompt-lab1-2.png)

1. Envie o prompt pressionando o círculo branco com a seta preta para cima no canto inferior direito

1. Observe a habilidade **frontend-design** ser carregada no painel lateral. O Copilot Cowork agora aplicará suas regras de formatação HTML

1. Acesse [outlook.office.com](https://outlook.office.com) e confira sua caixa de entrada. Agora você deve ter um relatório HTML estilizado com os 10 principais resultados, taxas de falhas e destaques vermelhos para quem estiver acima de 50%.

![Email do Cowork no Outlook com relatório HTML estilizado dos 10 maiores reincidentes em não registrar a saída (modo escuro)](/cowork-collective/badge-check/assets/second-email-dark.png){.dark-only}
![Email do Cowork no Outlook com relatório HTML estilizado dos 10 maiores reincidentes em não registrar a saída (modo claro)](/cowork-collective/badge-check/assets/second-email-light.png){.light-only}

### O que mudou? {#what-changed}

Abra os dois emails lado a lado. O primeiro é uma tabela de texto simples com os 12 funcionários. O segundo tem linhas estilizadas, tipografia de verdade e cores para os maiores reincidentes. Mesmo CSV, mesmo agente. A única diferença é o arquivo de habilidade que você adicionou ao OneDrive.

> [!TIP]
> Quer ajustar o relatório? Na mesma conversa, tente: *“Altere o limite do destaque vermelho de 50% para 30% e adicione uma coluna com o escritório mais frequente de cada pessoa.”* O Copilot Cowork atualizará o relatório e o reenviará.

## 🏆 Missão cumprida {#mission-accomplished}

**A Operation Badge Bandit está concluída.** Um CSV, dois relatórios, uma habilidade personalizada.

O que você viu em ação:

✅ **Uma conversa, fluxo completo**: você descreveu o trabalho. O Copilot Cowork analisou os dados, criou o relatório e o enviou por email.

✅ **Habilidades personalizadas mudam a saída**: o mesmo CSV passou de uma tabela de texto simples a um relatório HTML estilizado por causa de um arquivo de habilidade.

✅ **Aprovação automática para emails enviados a você mesmo**: agora o Copilot Cowork aprova automaticamente emails enviados para sua própria conta, então o relatório chega à sua caixa de entrada sem uma etapa de aprovação manual. Ações com outros destinatários ainda exigem sua aprovação.

## 🏅 Solicite seu distintivo Badge Bandit {#claim-your-badge}

<!-- markdownlint-disable-next-line MD033 -->
<p align="center"><img src="/cowork-collective/assets/BadgeBandit-badge.png" alt="Distintivo Badge Bandit" width="220" /></p>

Parabéns, agente — missão cumprida! Se quiser receber seu distintivo por concluir esta missão, envie sua solicitação:

[Formulário de solicitação (em inglês)](https://aka.ms/cowork-collective/badge-check/form)

Após a análise, você receberá um email da Global AI Community com instruções para resgatar seu distintivo.

## 📚 Conteúdo relacionado {#related-content}

- 📖 [Visão geral do Copilot Cowork — Microsoft Learn (em inglês)](https://learn.microsoft.com/copilot/microsoft-365/cowork/)
- 📖 [Introdução ao Copilot Cowork (em inglês)](https://learn.microsoft.com/copilot/microsoft-365/cowork/get-started)
- 📖 [Habilidades e habilidades personalizadas do Copilot Cowork (em inglês)](https://learn.microsoft.com/copilot/microsoft-365/cowork/use-cowork#cowork-skills)
- 📖 [Gerenciar acesso, modelos e cobrança do Cowork (em inglês)](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-admin-governance)
- 📖 [Habilidade Frontend Design (skills.sh) (em inglês)](https://skills.sh/anthropics/skills/frontend-design)

<analytics-tag section="cowork-collective" mission="badge-check" />
