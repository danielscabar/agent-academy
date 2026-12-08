---
tags:
  - automation
difficulty: 1
time: 20
description: >-
  Use o Copilot Cowork para cuidar de toda a passagem de responsabilidades antes
  das férias — emails, reagendamento de reuniões e definição de substitutos — em uma conversa.
section: cowork-collective
badge: /cowork-collective/assets/Vacay-badge.png
products:
  - microsoft-365-copilot
  - copilot-cowork
  - outlook
  - teams
industries:
  - general
created-date: 2026-04-06
last-edited-date: 2026-10-21
---
# 🏖️ Passagem de responsabilidades antes das férias {#🏖️-out-of-office-vacation-handoff}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos reais da interface são mantidos em inglês e explicados em português.

<!-- markdownlint-disable MD033 -->
<mission-meta />
<!-- markdownlint-enable MD033 -->

<!-- markdownlint-disable-next-line MD033 -->
<p align="center"><img src="/cowork-collective/assets/Vacay-badge.png" alt="Distintivo Vacay" width="220" /></p>

**Boas-vindas, agente.** Sua missão — se decidir aceitá-la — é a **Operation Clean Getaway**: delegar toda a lista de preparação para sua ausência ao Copilot Cowork em uma única conversa e sair sabendo que nada ficará esquecido enquanto você estiver fora.

## 🔍 O problema {#the-problem}

Tirar uma folga deveria ser relaxante. A preparação é tudo, menos isso. A maioria das pessoas acaba escrevendo às pressas uma mensagem de ausência cinco minutos antes de sair, recusando reuniões pelo celular no aeroporto e deixando os colegas adivinharem quem está cobrindo cada coisa.

A preparação para uma ausência geralmente envolve:

- Redigir uma resposta automática de ausência nas configurações do Outlook
- Percorrer o calendário evento por evento para recusar ou delegar
- Escrever do zero um documento resumido de passagem de responsabilidades
- Enviar à equipe uma mensagem no Teams avisando “vou ficar ausente”
- Fazer tudo isso quando sua cabeça já está de férias

O Copilot Chat pode ajudar a *redigir* qualquer um desses itens. Mas você ainda precisa copiar e colar entre aplicativos, lembrar de cada etapa e fazer tudo por conta própria.

O Copilot Cowork cuida da sequência inteira. Você descreve o resultado (“vou sair de férias por uma semana, prepare tudo para mim”) e ele monta um plano, executa cada etapa e pede sua aprovação antes de enviar ou alterar qualquer coisa.

## 📋 O que você vai produzir {#what-youll-produce}

Ao final desta missão, o Copilot Cowork terá:

- ✅ Configurado sua resposta automática de ausência no Outlook (com sua aprovação)
- ✅ Proposto ações de calendário para as próximas reuniões (recusar, delegar ou reagendar)
- ✅ Redigido uma mensagem no Teams para sua equipe resumindo quem cobre cada responsabilidade
- ✅ Fornecido uma trilha de auditoria passo a passo de tudo o que fez

## ⚙️ Pré-requisitos {#prerequisites}

Antes de iniciar esta missão, confirme que você tem:

- **Licença do Microsoft 365 Copilot**: necessária para acessar o Copilot Cowork ([saiba mais (em inglês)](https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-licensing))
- **Licença do Microsoft 365**: necessária para integração com Outlook, Teams e Microsoft Planner
- **Cobrança e acesso ao Cowork**: cobrança baseada em uso habilitada e uma política de gastos que cubra sua conta e selecione **Cowork**
- **Um modelo permitido pela organização**: a Anthropic é opcional; modelos permitidos de outros fornecedores também podem ser usados

> [!NOTE]
> O Cowork para contas corporativas ou escolares está em disponibilidade geral. Esta missão não exige inscrição no Frontier. Conclua os [pré-requisitos compartilhados de acesso e cobrança](/pt-br/cowork-collective/#access-and-billing), incluindo a lista de preparação do administrador, antes de começar.

## 📝 Uma observação sobre dados reais e dados de exemplo {#real-data-vs-seed-data}

O Copilot Cowork funciona melhor quando lê seu ambiente M365 real (seus emails, tarefas e calendário reais). Se você executar este laboratório com trabalho em andamento, a saída será específica e imediatamente útil.

Se estiver em um locatário de demonstração ou ambiente vazio, os dados de exemplo da tarefa 1 dão ao Copilot Cowork algo realista com que trabalhar. As tarefas e os emails foram criados para incluir itens atrasados, prazos em risco e coisas fáceis de esquecer.

## 🎯 O cenário {#the-scenario}

Você é gerente de projetos na **Zava**, uma consultoria de tecnologia de médio porte. Vai tirar uma semana de férias, **de segunda a sexta-feira**. É quinta-feira à tarde e faltam cerca de 30 minutos para você encerrar o expediente. Você tem projetos ativos, reuniões no calendário na próxima semana e uma equipe que precisa saber o que acontecerá enquanto você estiver fora.

Você vai delegar toda a lista de preparação ao Copilot Cowork e ir embora.

## 🧪 Laboratório 1.1 — Preencha seu ambiente M365 com dados de exemplo {#lab-1-seed-environment}

> [!NOTE]
> **Pule esta tarefa e vá direto à tarefa 2 se tiver trabalho real em andamento e dados para usar.**

Esta tarefa configura dados realistas em quatro áreas do M365 (Planner, Outlook, Teams e calendário) que o Copilot Cowork descobrirá. Quanto mais você concluir, mais rica será a saída.

### ✅ 1.2 — Adicione tarefas ao Microsoft Planner (ou To Do) {#lab-1-2-add-tasks}

Adicione estas 8 tarefas a um plano do Planner chamado **Zava PM Tasks** (crie-o se não existir), ou ao Microsoft To Do se não tiver o Planner. Use os títulos e prazos exatos mostrados: eles foram pensados para que alguns caiam na sua semana de ausência, alguns já estejam atrasados e outros vençam logo após sua volta. Os títulos de dados de exemplo são mantidos em inglês.

> [!NOTE]
> Nos prazos: “OOO Monday” significa a segunda-feira em que você estará fora. “OOO Wednesday” é a quarta-feira dessa semana. “Return +1” é a terça-feira após sua volta. Defina as datas em relação à próxima semana.

| Título da tarefa | Prazo | Prioridade | Observações a adicionar |
| --- | --- | --- | --- |
| Send revised project timeline to Morgan Connors — Clearwater | OOO Monday | Urgent (urgente) | Morgan está esperando por isso. Deveria ter sido enviado na sexta-feira passada. |
| Review and approve Phase 3 kickoff deck — Northgate | OOO Tuesday | High (alta) | Priya precisa de aprovação antes de apresentar na quinta-feira |
| Submit Q4 resource forecast to finance | OOO Wednesday | High (alta) | Prazo do financeiro — não pode atrasar. |
| Follow up on open contract renewal — Summit Financial | OOO Thursday | Medium (média) | O jurídico espera meu email de aprovação para prosseguir |
| Compile UAT feedback summary — Summit Financial | OOO Friday | High (alta) | Jordan Lee está cuidando do UAT, mas precisa primeiro do meu modelo de resumo |
| Complete compliance training (annual) | OOO Wednesday | Medium (média) | Já está atrasado há 3 dias. O sistema sinalizará automaticamente aos 7 dias. |
| Draft agenda for May all-hands | Return +1 | Medium (média) | Priya precisa disso até o fim do primeiro dia após minha volta |
| Update project risk log — Clearwater | Return +2 | Low (baixa) | Adicione o alerta de estouro de orçamento antes do próximo comitê diretor |

> [!TIP]
> Você não precisa adicionar as 8. Mesmo 4 ou 5 tarefas dão ao Copilot Cowork o suficiente para destacar itens relevantes em risco.

### 📧 1.3 — Crie rascunhos de email no Outlook {#lab-1-3-draft-emails}

Crie estes 3 emails na **pasta Drafts** (rascunhos) do Outlook. Não os envie; deixe-os como rascunhos. O Copilot Cowork os encontrará e os sinalizará como “devem ser enviados antes da sua saída”. Os assuntos de identificação permanecem em inglês.

**Rascunho 1:**

- **To (para):** seu próprio email
- **Subject (assunto):** Revised Project Timeline — Clearwater Health Intranet
- **Body (corpo):** Olá, Sandra. Desculpe pela demora. Segue anexo o cronograma revisado do projeto refletindo a extensão de duas semanas após o congelamento do conteúdo. Datas principais: aprovações de conteúdo até 9 de maio, desenvolvimento concluído em 23 de maio, UAT de 26 a 30 de maio, entrada em produção em 6 de junho. Avise se tiver dúvidas. Atenciosamente, Alex

**Rascunho 2:**

- **To (para):** seu próprio email
- **Subject (assunto):** Contract Renewal — Approval to Proceed
- **Body (corpo):** Olá, Raj. Retomando a discussão sobre a renovação do contrato da semana passada. Confirmo a aprovação para prosseguir com os termos discutidos. Inclua o jurídico de ambos os lados para finalizar a documentação. Data-alvo para assinatura: 15 de maio. Obrigado, Alex

**Rascunho 3:**

- **To (para):** seu próprio email
- **Subject (assunto):** Q2 Resource Forecast — Draft for Review
- **Body (corpo):** Priya — segue anexa a previsão de recursos do Q2 para sua revisão antes de eu enviar ao financeiro. Destaquei dois itens que precisam da sua opinião: a extensão do contrato Clearwater adiciona 0,5 FTE até junho e previ uma nova contratação para o Q3, mas isso precisa de aprovação. Você pode revisar até o fim do dia de amanhã? Enviarei na quarta-feira. — Alex

### 💬 1.4 — Crie uma conversa no Teams {#lab-1-4-teams-thread}

Em qualquer canal do Teams que você use (ou crie um canal chamado **Zava PM Team** para este laboratório), publique a seguinte mensagem como você mesmo. Isso simula uma conversa não resolvida que precisa de resposta antes da sua saída.

**Publique esta mensagem no Teams:**

> Uma pergunta rápida para o grupo — conseguimos a aprovação final do orçamento da Phase 3? Achei que Dana confirmaria na semana passada, mas não vejo nada no meu email. Preciso saber antes da revisão de escopo de quinta-feira.

Deixe sem resposta. O Copilot Cowork a encontrará e a sinalizará como um item em aberto.

### 📅 1.5 — Adicione eventos ao calendário {#lab-1-5-add-events}

Adicione estas 5 reuniões ao calendário do Outlook de **segunda a sexta da próxima semana**. Substitua os nomes dos participantes por pessoas reais da organização, ou use seu próprio email para todos se estiver em um locatário de demonstração. Os títulos de identificação permanecem em inglês.

| Dia | Horário | Título | Quem |
| --- | --- | --- | --- |
| Segunda-feira | 10:00–10:30 AM | Clearwater Health — Weekly Check-In | Você + contato do cliente |
| Terça-feira | 9:00–9:30 AM | Phase 3 Scope Review | Você + Priya + Marcus |
| Quarta-feira | 3:00–3:30 PM | Summit Financial — UAT Review | Você + Jordan + contato do cliente |
| Quinta-feira | 2:00–3:00 PM | 1:1 with Priya Nair | Você + Priya |
| Sexta-feira | 11:00 AM–12:00 PM | Zava PM Team Retrospective | Você + toda a equipe de gerenciamento de projetos |

> [!WARNING]
> **Substitua todos os nomes e emails de participantes por pessoas reais da organização** antes de adicionar os eventos. O Copilot Cowork redigirá mensagens de recusa e delegação para esses participantes. Emails fictícios serão devolvidos.

### 🗓️ 1.6 — Adicione um bloco de férias ao calendário {#lab-1-6-add-calendar-block}

Este é o evento que a automação agendada do Copilot Cowork acabará detectando.

- **Title (título):** [Insert Your Name] PTO — Out of Office (substitua o espaço reservado pelo seu nome)
- **Date (data):** de segunda a sexta da próxima semana (dia inteiro, marcado como Out of Office — ausente)
- **Notes (observações):** Retorno na [segunda-feira seguinte]. Não terei acesso ao email.

## 🧪 Laboratório 2.1 — Descoberta com o Copilot Cowork {#lab-2-cowork-discovery}

Aqui, você não diz ao Copilot Cowork quais são seus projetos. Você pede que ele examine os dados do M365 e descubra. Comece identificando o que precisa encerrar antes de ficar ausente.

1. Abra o [Microsoft Copilot](https://copilot.cloud.microsoft) com sua conta corporativa ou escolar
1. Selecione **Cowork** no seletor superior ao lado de **Chat** (conversa)

    ![Selecionar Cowork](/cowork-collective/out-of-office-prep/assets/select-cowork.png)

    > [!NOTE]
    > A captura mostra um layout de navegação anterior. Se o Cowork não aparecer ou você vir uma solicitação de acesso, peça ao administrador para verificar a [lista de preparação do administrador](/pt-br/cowork-collective/#admin-readiness), não a inscrição no Frontier.

1. **Não** anexe arquivos. Você quer que o Copilot Cowork leia seus dados ativos do M365 (email, calendário, tarefas, Teams etc.). Copie e cole este prompt e envie:

```text
Vou sair de férias de segunda a sexta da próxima semana. Antes de configurar qualquer coisa,
preciso que você examine meu trabalho e me dê um panorama completo do que está em risco.

Pesquise em:
- Meu email do Outlook — conversas sem resposta, respostas pendentes ou emails
  na pasta Drafts que ainda não foram enviados
- Meu calendário — reuniões agendadas durante minha semana de ausência que precisam
  de uma decisão (recusar, delegar ou reagendar)
- Minhas tarefas do Planner e To Do — tarefas com prazo durante minha semana de ausência ou
  até 3 dias depois do meu retorno, especialmente as atrasadas ou sem responsável
- Minhas conversas recentes do Teams — perguntas em aberto ou conversas não resolvidas
  das quais participo e que podem se tornar problemas enquanto eu estiver fora

Organize o que encontrar em três categorias:
🔴 PRECISO RESOLVER ANTES DE SAIR — coisas que virarão problemas se não forem tratadas nas próximas 24 horas
🟡 PRECISA DE DELEGAÇÃO — coisas em andamento pelas quais alguém precisa se responsabilizar enquanto eu estiver fora
🟢 PODE ESPERAR — coisas que podem aguardar com segurança até meu retorno

Ainda não execute nenhuma ação. Primeiro, apenas me mostre o panorama completo.
```

  > [!NOTE]
  > A frase “Ainda não execute nenhuma ação” é importante. Ela mantém esta etapa como uma análise de descoberta: você vê tudo o que o Copilot Cowork encontrou antes de ele começar a executar qualquer coisa.

  ![Enviar prompt](/cowork-collective/out-of-office-prep/assets/send-first-prompt.png)

O Copilot Cowork retornará um relatório estruturado de riscos organizado nas três categorias. Revise e confirme que ele retornou todos os resultados relevantes (seus itens reais de trabalho ou os dados de exemplo adicionados na etapa anterior).

  ![Resposta](/cowork-collective/out-of-office-prep/assets/FirstPromptResponse.png)

> [!TIP]
> O Copilot Cowork encontrou algo de que você tinha esquecido? A análise de descoberta identifica coisas que passam despercebidas por estarem espalhadas em muitos lugares. Se faltar algo, peça ao Copilot Cowork para procurar novamente.

## 🧪 Laboratório 3.1 — Execução {#lab-3-execution}

Agora que você tem o panorama completo, é hora de delegar os itens de ação ao Copilot Cowork.

1. Envie o seguinte prompt:

    ```text
    Está correto. Pode cuidar de tudo. Mostre-me qualquer coisa antes de enviá-la e obtenha minha aprovação antes de enviar ou publicar qualquer coisa.
    ```

1. O Copilot Cowork mostrará um plano estruturado e executará etapa por etapa, pausando para sua aprovação antes de cada ação. Ele encontrará seus rascunhos de email e pedirá permissão para enviá-los. Selecione **Send as is** (enviar como está) para resolver isso.

    ![Enviar email](/cowork-collective/out-of-office-prep/assets/draftsignoff.png)

    > [!NOTE]
    > Se algo precisar mudar, faça a alteração no cartão ou rejeite e redirecione o Copilot Cowork explicando o que quer mudar. Ele fará as alterações e responderá com um novo cartão de aprovação.

1. Para as reuniões conflitantes encontradas, ele perguntará se você quer cancelar e reagendar, cancelar definitivamente ou delegar. Selecione **cancel outright** (cancelar definitivamente). Clique em **Next** (avançar).

    ![Opções de reunião](/cowork-collective/out-of-office-prep/assets/rescheduleretro.png)

1. Para as tarefas que vencem durante sua ausência, o Copilot Cowork perguntará a quem deseja delegar e apresentará opções de pessoas da equipe. Selecione alguém na lista e clique em **Next** (avançar).

    ![Delegar](/cowork-collective/out-of-office-prep/assets/delegateowner-next.png)

1. O Copilot Cowork usará a pessoa designada para cobrir sua ausência e redigirá um email listando todas as tarefas e seus prazos. Revise o email e pressione **Send** (enviar).

    ![Enviar email ao substituto](/cowork-collective/out-of-office-prep/assets/send-cover-email.png)

1. O Copilot Cowork percorrerá os itens e começará a cancelar os eventos conflitantes. Revise os rascunhos das mensagens e a justificativa de cancelamento redigida para você.

    ![Cancelar reunião](/cowork-collective/out-of-office-prep/assets/cancel-event.png)

1. Se clicar na lista suspensa ao lado de **Cancel** (cancelar), verá a opção “always allow cancel event” (sempre permitir cancelar evento). Isso permite autorizar o Copilot Cowork a realizar essa ação sem perguntar sobre eventos futuros encontrados neste processo.

    ![Sempre permitir](/cowork-collective/out-of-office-prep/assets/always-allow-cancel-event.png)

1. Agora o Copilot Cowork redigirá mensagens de ausência externa e interna para você revisar. Revise a mensagem, observando o nível de risco, e clique em **Approve** (aprovar) para configurar.

    ![Mensagem de ausência](/cowork-collective/out-of-office-prep/assets/setup-ooo-auto-reply-approve.png)

1. Ao terminar, o Copilot Cowork dará um resumo de tudo o que fez

    ![Visão geral das ações](/cowork-collective/out-of-office-prep/assets/overview-actions.png)

## 🧪 Laboratório extra — Configure a verificação automática com dois dias de antecedência {#bonus-lab-automated-check}

Agora você pode configurar a execução agendada. O Copilot Cowork verifica seu calendário toda segunda-feira de manhã. Se encontrar um bloco de férias começando em até dois dias úteis, inicia a análise de descoberta e traz o relatório.

1. Em uma **nova conversa do Copilot Cowork**, envie esta mensagem:

```text
Quero configurar uma verificação agendada recorrente. Toda segunda-feira de manhã,
às 8:00, examine meu calendário da próxima semana e
verifique se há blocos de PTO, férias ou ausência começando
nos próximos dois a três dias úteis.

Se encontrar um bloco de PTO começando em até dois dias úteis, examine meu trabalho e me dê um panorama completo do que está em risco.

Pesquise em:
- Meu email do Outlook — conversas sem resposta, respostas pendentes ou emails
  na pasta Drafts que ainda não foram enviados
- Meu calendário — reuniões agendadas durante minha semana de ausência que precisam
  de uma decisão (recusar, delegar ou reagendar)
- Minhas tarefas do Planner e To Do — tarefas com prazo durante minha semana de ausência ou
  até 3 dias depois do meu retorno, especialmente as atrasadas ou sem responsável
- Minhas conversas recentes do Teams — perguntas em aberto ou conversas não resolvidas
  das quais participo e que podem se tornar problemas enquanto eu estiver fora

Organize o que encontrar em três categorias:
🔴 PRECISO RESOLVER ANTES DE SAIR — coisas que virarão problemas se não forem tratadas nas próximas 24 horas
🟡 PRECISA DE DELEGAÇÃO — coisas em andamento pelas quais alguém precisa se responsabilizar enquanto eu estiver fora
🟢 PODE ESPERAR — coisas que podem aguardar com segurança até meu retorno

Se não encontrar férias próximas: não faça nada e não me notifique.

Configure isso como um prompt agendado recorrente.
```

  ![Segundo prompt](/cowork-collective/out-of-office-prep/assets/recurring-prompt.png)

1. O Copilot Cowork mostrará um painel de aprovação para revisar a automação agendada. Confira se contém tudo o que precisa e clique em **Activate and run** (ativar e executar). Isso executará a tarefa agendada agora para você verificar a saída.

  ![Executar automação](/cowork-collective/out-of-office-prep/assets/activate-run-weekly.png)

1. Observe o Copilot Cowork percorrer todos os itens para reunir a avaliação de riscos. No painel Details (detalhes), você verá um novo cabeçalho “Scheduled” (agendado), com Active (ativo) definido como On (ligado), indicando uma automação recorrente.
1. Como você quer que isso seja executado automaticamente, quando ele perguntar sobre enviar a avaliação no Teams, selecione “Always allow post message” (sempre permitir publicar mensagem), para que não continue perguntando antes de enviar.

  ![Sempre enviar](/cowork-collective/out-of-office-prep/assets/post-teams-message.png)

1. Revise os resultados. A partir de agora, sua tarefa agendada será executada toda segunda-feira de manhã.

## 🏆 Missão cumprida {#mission-accomplished}

**A Operation Clean Getaway está concluída!**

O que você criou:

✅ **Descoberta antes da execução**: o Copilot Cowork examinou seu ambiente M365 ativo e destacou itens em risco sem você compilar nada manualmente.

✅ **Aprovação em cada etapa**: nada foi enviado, publicado ou modificado sem seu aval.

✅ **Verificação automática de segunda-feira**: toda segunda de manhã, o Copilot Cowork verifica seu calendário. Se houver férias próximas, ele executa o relatório de descoberta por conta própria.

✅ **Um padrão reutilizável**: o prompt de descoberta inicial e a verificação agendada funcionam para qualquer fluxo pessoal recorrente, não apenas para preparação de ausência.

## 🏅 Solicite seu distintivo {#claim-your-badge}

Parabéns, agente — missão cumprida! Se quiser receber um distintivo, envie sua solicitação aqui:

[Formulário de solicitação (em inglês)](https://aka.ms/cowork-collective/ooo-prep/form)

## 📚 Conteúdo relacionado {#related-content}

- 📖 [Visão geral do Copilot Cowork — Microsoft Learn (em inglês)](https://learn.microsoft.com/copilot/microsoft-365/cowork/)
- 📖 [Gerenciar acesso, modelos e cobrança do Cowork (em inglês)](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-admin-governance)

<!-- markdownlint-disable-next-line MD033 -->
<analytics-tag section="cowork-collective" mission="out-of-office-prep" />
