---
prev:
  text: Publique seu agente
  link: /pt-br/recruit/11-publish-your-agent
next:
  text: Conquiste seu badge Recruit
  link: /pt-br/recruit/course-completion-badges-recruit
short-description: Saiba como funcionam o licenciamento e a cobrança do Copilot Studio
difficulty: 1
codename: OPERAÇÃO SAIBA QUANTO DEVE
time: 15
harness: standard
tags:
  - licensing
products:
  - copilot-studio
  - microsoft-365
industries:
  - it
created-date: 2025-08-20
last-edited-date: 2026-08-06
---
# 🚨 Missão 12: entenda o licenciamento {#mission-12-understanding-licensing}

<mission-meta />

## 🎯 Resumo da missão {#mission-brief}

Boas-vindas, Recruit. Antes de implantar agentes em produção, você precisa de mais do que prompts funcionais e respostas bem elaboradas. Precisa entender claramente como esses agentes são medidos e cobrados. Surpresas de licenciamento costumam surgir *depois* que um agente entra em operação, quando o uso cresce e os custos sobem mais rápido que o esperado.

Esta missão existe para evitar esse momento. Você aprenderá como o uso do Copilot Studio é acompanhado, como as diferentes opções de implantação afetam o custo e por que planejar antes de publicar é importante. Acertando nisso, você projetará agentes não apenas eficazes, mas sustentáveis.

Pense nisso como seu resumo de controle de custos.

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. Como funciona o licenciamento do Copilot Studio com o modelo de consumo de Copilot Credits
1. Como adquirir Copilot Credits por pagamento conforme o uso, pacotes de capacidade e compromissos pré-pagos
1. O que as licenças de usuário do Microsoft 365 Copilot incluem e onde os créditos do Copilot Studio ainda são necessários
1. Como diferentes cenários de agente (internos, externos, automatizados e integrados) afetam o consumo de créditos
1. Como planejar, estimar e monitorar o uso para evitar custos inesperados ao implantar agentes em escala

## 🔎 O que são Copilot Credits? {#what-are-copilot-credits}

Copilot Credits são a **moeda usada para medir o uso** no Copilot Studio. Pense neles como um medidor de consumo: quanto mais trabalho seu agente faz, mais o medidor avança.

[Os Copilot Credits medem o tempo e o esforço de que o agente precisa para recuperar informações, responder a prompts e usar ações ou habilidades personalizadas.](https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing) Créditos são consumidos sempre que um agente consulta informações, responde a uma pergunta ou executa workflows e ações. Cada invocação de tópico, chamada de ferramenta, operação de fundamentação e habilidade personalizada usa Copilot Credits. Respostas simples custam menos que ações complexas de várias etapas.

Com exceção dos testes no chat de teste incorporado, sempre que seu agente faz trabalho real, usa Copilot Credits.

> **Observação:** [a partir de 1º de setembro de 2025, a moeda comum dos agentes mudou de *mensagens* para *Copilot Credits*. Não há mudança na quantidade por pacote pré-pago nem na tarifa de pagamento conforme o uso.](https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing)

## Como funciona o licenciamento do Copilot Studio {#how-copilot-studio-licensing-works}

[Os Copilot Credits estão disponíveis por medidores de pagamento conforme o uso, planos de compra antecipada e assinaturas de pacotes pré-pagos de Copilot Credits.](https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing)

### 1. Medidor de pagamento conforme o uso (PAYGO) do Copilot Studio {#_1-copilot-studio-pay-as-you-go-paygo-meter}

[Pagamento conforme o uso é uma forma de pagar pelo Copilot Studio usando uma assinatura do Azure, permitindo começar a criar agentes sem compromisso de licença nem compra antecipada.](https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing) Ao final de cada mês, sua organização paga apenas pelos Copilot Credits realmente usados pelos agentes.

- Sem compromisso antecipado
- Cobrança de **US$ 0,01 por Copilot Credit** pelo Azure
- Exige uma **assinatura ativa do Azure** vinculada ao ambiente da Power Platform por uma política de cobrança
- Adequado ao desenvolvimento inicial, uso variável ou quando você ainda não consegue prever o volume mensal

### 2. Licença do Copilot Studio (pacote de capacidade de Copilot Credits) {#_2-copilot-studio-license-copilot-credit-capacity-pack}

- Assinatura mensal: **25.000 Copilot Credits por pacote** a **US$ 200/pacote/mês**
- A capacidade é agrupada no nível do tenant; vários pacotes podem ser comprados e somados
- [Créditos não utilizados não são acumulados de um mês para outro](https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing)
- Funciona melhor para uso previsível em produção
- A Microsoft recomenda fortemente configurar também o PAYGO como reserva, para que os agentes continuem funcionando caso a capacidade do pacote acabe no meio do mês

### 3. Plano de compra antecipada de Copilot Credits (P3) {#_3-copilot-credit-pre-purchase-plan-p3}

[Esta é uma opção pré-paga de um ano para Copilot Credits. Um conjunto de Copilot Credit Commit Units (CCCUs) pode ser usado nos produtos Microsoft elegíveis.](https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing) Isso inclui Copilot Studio, agentes próprios do Dynamics 365 e Copilot Chat.

- Os créditos são comprados como **Copilot Credit Commit Units (CCCUs)**
- Cada CCCU vale **US$ 1 e se converte em 100 Copilot Credits**
- Descontos anuais por faixa tornam essa a opção mais econômica em escala
- CCCUs não utilizadas **expiram ao final do período anual** (diferentemente dos pacotes de capacidade, que expiram mensalmente)
- Melhor para grandes conjuntos de agentes ou organizações que querem governança simplificada em várias cargas de trabalho

## 📌 Licenças de usuário do Copilot Studio {#copilot-studio-user-licenses}

Mesmo com a capacidade disponível, os criadores precisam do acesso correto:

- **Copilot Studio Tenant License** (licença de tenant: pacote de capacidade ou pagamento conforme o uso) habilita o Copilot Studio no tenant
- **Copilot Studio User License** (licença de usuário, gratuita) deve ser atribuída a toda pessoa que criará ou gerenciará agentes

Essa separação permite aos administradores controlar a capacidade enquanto cada criador desenvolve agentes de forma independente.

> **Observação para clientes P3:** no plano de compra antecipada, o acesso dos criadores é concedido pela configuração **Copilot Studio Author** no centro de administração da Power Platform. Você cria um grupo de segurança no Azure/Entra, adiciona os criadores e atribui esse grupo à configuração Copilot Studio Author. Não são atribuídas licenças individuais de usuário.

## 🧠 O que as licenças do Microsoft 365 Copilot incluem {#what-microsoft-365-copilot-licenses-include}

O Microsoft 365 Copilot (US$ 30/usuário/mês) oferece aos usuários licenciados:

- Acesso ao Copilot no Word, Teams, Outlook, Excel e outros aplicativos do Microsoft 365
- [Recursos de agente no Copilot Studio quando usados no Microsoft 365 Copilot, Teams ou SharePoint](https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing) sem custo adicional, sujeitos a limites de uso justo

### Quando o uso é realmente gratuito para usuários licenciados do M365 Copilot? {#when-is-usage-actually-free-for-m365-copilot-licensed-users}

A tabela de tarifas do Microsoft Learn mostra “No charge” (sem cobrança) para todos os tipos de recursos — respostas clássicas, respostas generativas, ações de agente, fluxos de agente, ferramentas de IA, tudo. Pode parecer uma gratuidade irrestrita, mas há uma nota de rodapé importante nessa coluna.

[A tarifa “No charge” aplica-se a cenários voltados a funcionários (Business to Employee) quando **ambas** as condições são verdadeiras: o usuário que interage com o agente tem licença do Microsoft 365 Copilot e o agente opera usando a identidade autenticada desse usuário no Microsoft 365 Copilot.](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management) O uso também está sujeito aos limites de uso justo.

Portanto, a pergunta não é “qual recurso está sendo usado?”, mas “quem está usando o agente e sob qual identidade?”.

**Créditos do Copilot Studio são consumidos quando:**

- O usuário que interage com o agente **não** tem licença do M365 Copilot
- O agente é publicado em um **canal externo** (site, aplicativo ou plataforma social) onde não pode operar sob uma identidade autenticada de usuário do M365 Copilot
- O agente está executando **autonomamente** (não acionado pela interação de um usuário licenciado)

**Não são consumidos créditos do Copilot Studio quando:**

- Um usuário licenciado do M365 Copilot interage com o agente pelo Teams, SharePoint ou Microsoft 365 Copilot Chat, usando sua identidade autenticada — independentemente de o agente usar respostas clássicas, respostas generativas, fluxos de agente ou ferramentas de IA

### Regra prática simples {#simple-rule-of-thumb}

- **Usuário licenciado do M365 Copilot, autenticado, canal interno** → sem créditos do Copilot Studio (aplica-se uso justo)
- **Usuário sem licença, canal externo ou gatilho autônomo** → consome créditos do Copilot Studio

## 💰 Visão rápida das tarifas de créditos {#credit-billing-rates-at-a-glance}

[O número de Copilot Credits consumidos depende do projeto do agente, da frequência com que os clientes interagem e dos recursos utilizados.](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management) Veja o custo de cada tipo de recurso:

| Recurso do agente | Custo | Usuário licenciado do M365 Copilot |
| ------------- | ---- | -------------------------- |
| Resposta clássica | 1 crédito | Sem cobrança |
| Resposta generativa | 2 créditos | Sem cobrança |
| Ação de agente | 5 créditos | Sem cobrança |
| Fundamentação no grafo do tenant | 10 créditos | Sem cobrança |
| Ações de fluxo de agente (por 100 ações) | 13 créditos | Sem cobrança |
| Ferramentas de IA: básicas (por 10 respostas) | 1 crédito | Sem cobrança |
| Ferramentas de IA: padrão (por 10 respostas) | 15 créditos | Sem cobrança |
| Ferramentas de IA: premium / raciocínio (por 10 respostas) | 100 créditos | Sem cobrança |
| Ferramentas de processamento de conteúdo (por página) | 8 créditos | Sem cobrança |

Uma única interação pode atingir várias linhas de cobrança de uma vez. Por exemplo, [um agente fundamentado no grafo do tenant pode usar 12 Copilot Credits (10 para fundamentação no grafo e 2 para uma resposta generativa) para responder a um único prompt complexo.](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)

> **Observação sobre modelos de raciocínio:** quando um agente usa um modelo com capacidade de raciocínio, [a cobrança aplica dois medidores: a tarifa padrão do recurso para a ação realizada, mais a tarifa de ferramentas de IA premium (100 créditos por 10 respostas) para a computação adicional de raciocínio profundo e inferência em várias etapas.](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)
> **Observação sobre modelos próprios:** modelos personalizados do Azure Foundry são cobrados separadamente e não estão cobertos por essas tarifas.

## ⚠️ Aplicação dos limites de excedente {#overage-enforcement}

A capacidade é aplicada mensalmente. Se você exceder os créditos comprados:

- [A aplicação do limite é acionada quando o tenant atinge 125% da capacidade pré-paga.](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)
- Agentes personalizados são desabilitados. Conversas ativas terminam, mas todas as invocações seguintes são rejeitadas até que a capacidade seja aumentada ou redefinida.
- Os usuários finais veem uma mensagem como “This agent is currently unavailable. It has reached its usage limit.” (este agente está indisponível no momento; atingiu seu limite de uso).
- O administrador do tenant recebe uma notificação por e-mail e um aviso no centro de administração da Power Platform.

A solução: realoque a capacidade existente do tenant, compre mais pacotes ou configure PAYGO como proteção para que os excedentes sejam cobrados em vez de bloqueados.

## 📊 Dicas de planejamento de capacidade {#capacity-planning-tips}

Antes de lançar um agente:

- **Estime o consumo** usando o [Copilot Studio Agent Usage Estimator](https://aka.ms/copilotstudioestimator) para prever os créditos por agente por mês
- **Desabilite ferramentas não utilizadas**: ferramentas que você não usa ainda custam créditos se permanecerem habilitadas
- **Combine pacotes de créditos + PAYGO** para evitar interrupções caso um pacote acabe no meio do mês
- **Atribua Copilot Studio User Licenses** a todos os criadores antes que tentem acessar a ferramenta
- **Monitore o consumo** no centro de administração da Power Platform em Billing > Licenses > Copilot Studio (cobrança > licenças > Copilot Studio)

> [!TIP]
> ✅ Execute o Usage Estimator no início do planejamento e novamente após criar o agente para comparar uso projetado e real. A diferença costuma ser esclarecedora.

## 🧠 Cenários reais de licenciamento {#real-world-licensing-scenarios}

| Cenário | Licenciamento / créditos |
| -------- | ------------------- |
| Usuário licenciado do M365 Copilot interagindo com agente interno do Teams (respostas clássicas ou generativas, fundamentação no grafo do tenant) | Coberto pela licença do M365 Copilot (aplicam-se limites de uso justo) |
| Agente com ações do Power Automate/conectores, usado por usuário licenciado do M365 Copilot em canal interno | Sem cobrança (aplica-se uso justo) |
| Agente com ações do Power Automate/conectores, usado por usuário sem licença ou em canal externo | Usa Copilot Credits |
| Agentes autônomos (sem identidade autenticada de usuário do M365 Copilot) | Usa Copilot Credits |
| Publicado em web ou sistema externo | Usa Copilot Credits |
| Usuários sem licença do M365 Copilot interagindo com qualquer agente | Usa Copilot Credits |
| Agente usando modelo de raciocínio | Usa tarifa padrão do recurso + tarifa de ferramentas de IA premium |
| Criador desenvolvendo agentes | Exige Copilot Studio User License (gratuita) |

## 🏁 Missão concluída {#mission-complete}

Você concluiu com sucesso:

- **Copilot Credits**: explicou como o uso do agente é medido
- **Cobertura de licença**: identificou o que as licenças do Microsoft 365 Copilot incluem
- **Opções de compra**: comparou pacotes de capacidade, pagamento conforme o uso e compromissos pré-pagos
- **Planejamento de custos**: avaliou como recursos e cenários do agente afetam o consumo

Agora, continue na [Conclusão do curso Recruit](/pt-br/recruit/course-completion-badges-recruit/) para conquistar seu badge.

## 📚 Recursos táticos {#tactical-resources}

- [Licenciamento e cobrança do Copilot Studio](https://learn.microsoft.com/microsoft-copilot-studio/billing-licensing?WT.mc_id=power-170631-apdunnam)
- [Tarifas de cobrança e gerenciamento](https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management?WT.mc_id=power-170631-apdunnam)
- [Guia de licenciamento da Power Platform (novembro de 2025)](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/bizapps/Power-Platform-Licensing-Guide-November-2025.pdf?WT.mc_id=power-170631-apdunnam)
- [Gerenciamento de mensagens e monitoramento de capacidade](https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-messages-capacity?WT.mc_id=power-170631-apdunnam)

<analytics-tag section="recruit" mission="12-understanding-licensing" />
