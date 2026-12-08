---
hide: false
preview: false
prev:
  text: Publique seu agente
  link: /pt-br/recruit-nextgen/08-publish-your-agent
next:
  text: Garanta seu selo Recruit NextGen
  link: /pt-br/recruit-nextgen/course-completion-badges-recruit
short-description: Saiba como funcionam o licenciamento e a cobrança baseada em uso do Microsoft Copilot harness
difficulty: 1
codename: OPERAÇÃO SAIBA QUANTO DEVE
time: 20
harness: microsoft-copilot
credits: 0
tags:
  - licensing
products:
  - copilot-studio
  - microsoft-365
industries:
  - it
created-date: 2026-08-05
last-edited-date: 2026-10-29
---

# 🚨 Missão 09: entenda o licenciamento {#mission-09-understanding-licensing}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos da interface (UI) permanecem em inglês e são explicados em português.

<mission-meta />

<mission-credits />

## 🎯 Resumo da missão {#mission-brief}

Você criou e publicou o `Contoso IT Concierge`. Agora é hora de se afastar um pouco da criação e considerar o que operá-lo pode significar para sua organização.

Esta missão não é outra etapa de implantação nem um exercício detalhado de preços. É um complemento conceitual que conecta as escolhas que você já fez — harness, modelo, contexto, ferramentas e fluxos de trabalho — às suas implicações de licenciamento e consumo.

O agente e o fluxo deste curso usam o **Microsoft Copilot harness**. Isso significa que experiências de criação com LLM e execução consomem **Copilot Credits**. A publicação pode ampliar o uso dos testes de um criador para interações reais de funcionários; portanto, responsáveis pela plataforma precisam entender o que impulsiona o consumo e como monitorá-lo.

Ao final, você poderá explicar por que a escolha do harness afeta a cobrança, reconhecer atividades e decisões de projeto que impulsionam o uso e discutir financiamento e monitoramento com administradores da plataforma. Você não calculará um orçamento de produção nem memorizará taxas.

> [!IMPORTANT] Use o guia atual como fonte oficial
> Licenciamento, taxas, opções de compra e direitos incluídos podem mudar. Use o [Guia de Copilot Credits](https://aka.ms/CopilotCredits/LicensingGuide) e os Termos de Produto da Microsoft aplicáveis ao tomar decisões reais de licenciamento. Esta missão explica os conceitos; não substitui essas fontes nem as orientações da equipe de conta ou do parceiro da Microsoft.

## 🔎 Objetivos {#objectives}

Nesta lição, você aprenderá:

1. Por que a escolha do harness muda o modelo de cobrança do Copilot Studio
1. Que tipos de uso podem consumir Copilot Credits no Microsoft Copilot harness
1. Como modelos, execução, contexto, ferramentas e complexidade da tarefa afetam o consumo
1. Como organizações financiam, governam e monitoram o uso de Copilot Credits

## 🧠 A escolha do harness determina a cobrança {#harness-choice-determines-billing}

Todo agente ou fluxo de trabalho no Copilot Studio é executado em um harness:

| Harness | Melhor para | Modelo de cobrança |
| --- | --- | --- |
| **Microsoft Copilot harness** | Processos de negócios de ponta a ponta e experiências agênticas | **Copilot Credits** durante a criação com LLM e a execução |
| **Harness Standard** | Agentes baseados em regras com tópicos e fluxos predefinidos | **Copilot Credits**; as taxas publicadas não se aplicam a usuários licenciados do Microsoft 365 Copilot em cenários autenticados de empresa para funcionário |
| **Harness Copilot chat** | Estender o Microsoft 365 Copilot Chat com conhecimento organizacional | **Copilot Credits**; as taxas publicadas não se aplicam a usuários licenciados do Microsoft 365 Copilot em cenários autenticados de empresa para funcionário |

> [!IMPORTANT]
> A exceção de cobrança de cenários autenticados de empresa para funcionário para usuários elegíveis do Microsoft 365 Copilot se aplica às taxas dos harnesses standard e Copilot chat. Não se aplica ao uso do Microsoft Copilot harness, que consome Copilot Credits durante a criação com LLM e a execução.

## 💳 O que impulsiona o consumo em execução {#what-drives-runtime-consumption}

Para agentes e fluxos do Microsoft Copilot harness, o consumo em execução aumenta com a complexidade do trabalho. O guia identifica quatro fatores de custo:

- **Modelos:** os modelos de IA selecionados para cada tarefa, que podem variar em qualidade, velocidade e custo.
- **Execução:** a orquestração gerenciada na nuvem que executa agentes, incluindo trabalhos de longa duração.
- **Contexto:** contexto organizacional obtido de fontes como e-mails, arquivos, reuniões e interações anteriores.
- **Ferramentas:** ações executadas pelo sistema, como recuperar dados, enviar e-mails, agendar reuniões ou atualizar documentos.

Como esses fatores interagem, use cenários representativos para estimar o consumo. O uso real varia com a complexidade da tarefa.

## 🛠️ A cobrança começa durante a criação {#billing-starts-while-you-build}

Agentes e fluxos do Microsoft Copilot harness consomem créditos durante experiências de criação com LLM e a execução. O uso na criação inclui:

- **Criação em linguagem natural:** o consumo é baseado nos turnos de conversa durante uma sessão de criação. Sessões com mais iterações geralmente usam mais créditos.
- **Preview e Evaluation:** o consumo equivale ao uso do agente em execução.

A configuração manual, incluindo o trabalho nas guias **Build** (criar) e **Monitor** (monitorar), não consome Copilot Credits. Agentes e fluxos publicados consomem créditos durante a execução.

> [!TIP]
> Estime o consumo com cenários representativos que reflitam os modelos, o contexto, as ferramentas e a complexidade de tarefa esperados em produção. Preview e Evaluation fornecem evidências úteis porque seu consumo equivale ao uso em execução.

## 🧾 Compra e gerenciamento de Copilot Credits {#purchasing-and-managing-copilot-credits}

O guia de agosto de 2026 identifica duas formas principais de financiar o uso:

- **Pagamento conforme o uso:** pague após o mês de cobrança pelos Copilot Credits consumidos, sem compromisso antecipado.
- **Copilot Credit Pre-Purchase Plan:** compre antecipadamente um conjunto anual de créditos e desconte desse saldo à medida que o uso ocorrer.

Copilot Credits são agrupados no nível do locatário. Organizações podem escolher uma abordagem de financiamento com base na demanda esperada, nas preferências de compra e nos requisitos de continuidade.

Não fixe taxas, descontos, nomes de planos ou procedimentos de portal em uma decisão de arquitetura. Confirme esses detalhes no Guia de Copilot Credits atual e na documentação de licenciamento do Copilot Studio.

## 📊 Monitoramento do uso {#monitoring-usage}

O uso e os gastos de Copilot Credits são governados centralmente pelo **centro de administração do Microsoft 365** entre cargas de trabalho, serviços e agentes com suporte. Administradores podem:

- Monitorar o uso e os gastos de toda a organização
- Configurar políticas de gastos
- Definir limites de uso
- Gerenciar a alocação de Copilot Credits em toda a organização

Para gerenciamento de capacidade específico do Copilot Studio, use o **centro de administração da Power Platform** para revisar o consumo por agente e ambiente, alocar créditos pré-pagos a ambientes, configurar o comportamento de excedentes e definir limites de agentes.

Revise o uso de criação em linguagem natural, Preview, Evaluation e execução para que as estimativas de produção reflitam o comportamento representativo do agente.

## 🧭 O que isso significa para seu agente publicado {#what-this-means-for-your-published-agent}

O `Contoso IT Concierge` usa o Microsoft Copilot harness porque ele combina orquestração orientada a metas com conhecimento, uma habilidade, ferramentas de conectores e um fluxo de trabalho.

Ao pensar em um piloto ou uma implantação em produção:

- Use tarefas representativas do cenário real de negócios ao estimar o consumo.
- Inclua atividades de criação, Preview, Evaluation e execução no panorama de uso.
- Monitore o uso real após a publicação em vez de depender apenas de uma estimativa inicial.
- Reavalie as escolhas de modelo, contexto e ferramentas se o consumo ou o desempenho diferirem do esperado.
- Lembre-se de que uma licença de usuário do Microsoft 365 Copilot não substitui a cobrança baseada em uso desse agente do Microsoft Copilot harness.

## ✅ Missão concluída {#mission-complete}

Agora você entende que o Copilot Studio não tem um único tratamento universal de cobrança. O Microsoft Copilot harness deste curso consome Copilot Credits durante a criação com LLM e a execução, enquanto a configuração manual em Build e Monitor não consome.

Agora você pode:

✅ **Comparar modelos de licenciamento de harnesses**: explicar por que cobrança e direitos de uso diferem entre os harnesses do Copilot Studio.

✅ **Identificar o uso de Copilot Credits**: reconhecer quais atividades de criação, teste e execução consomem créditos.

✅ **Planejar a cobrança baseada em uso**: descrever como o consumo do Microsoft Copilot harness é financiado e gerenciado.

✅ **Distinguir licenças de capacidade**: explicar por que uma licença de usuário do Microsoft 365 Copilot não substitui a capacidade de Copilot Credits.

⏭️ [Avance para **Garanta seu selo Recruit NextGen**](/pt-br/recruit-nextgen/course-completion-badges-recruit/) para concluir a trilha Recruit.

## 📚 Recursos táticos {#tactical-resources}

- 📘 [Guia de Copilot Credits](https://aka.ms/CopilotCredits/LicensingGuide)

- 🧭 [Escolher um harness no Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview)

- 💳 [Cobrança baseada em uso do Microsoft Copilot harness](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-credit-overview)

- 🧾 [Comprar e gerenciar Copilot Credits](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/billing-manage-buy-credits)

- 📊 [Gerenciar créditos e capacidade do Copilot Studio](https://learn.microsoft.com/en-us/power-platform/admin/manage-copilot-studio-messages-capacity)

- 📄 [Licenciamento e cobrança do harness Standard](https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing)

<analytics-tag section="recruit-nextgen" mission="09-understanding-licensing" />
