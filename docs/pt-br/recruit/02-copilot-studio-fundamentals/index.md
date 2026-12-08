---
prev:
  text: Introdução aos agentes
  link: /pt-br/recruit/01-introduction-to-agents
next:
  text: Implante um agente declarativo para o Microsoft 365 Copilot
  link: /pt-br/recruit/03-create-a-declarative-agent-for-M365Copilot
short-description: 'Entenda o mapa do produto Copilot Studio e os blocos de construção de agentes padrão'
difficulty: 1
codename: OPERAÇÃO PROTOCOLO CENTRAL
time: 30
harness: standard
tags:
  - fundamentals
products:
  - copilot-studio
industries:
  - it
created-date: 2025-08-20
last-edited-date: 2026-10-29
---
# 🚨 Missão 02: fundamentos do Copilot Studio {#mission-02-copilot-studio-fundamentals}

<mission-meta />

> [!NOTE]
> As capturas de tela e os arquivos de apoio permanecem em inglês. Use os controles conforme os rótulos fornecidos nas instruções.

🎥 **Assista ao passo a passo**

[![Vídeo de passo a passo: fundamentos do Copilot Studio](/recruit/02-copilot-studio-fundamentals/assets/video-thumbnail.jpg)](https://www.youtube.com/watch?v=x4OCwDRGeLE "Assista ao passo a passo no YouTube")

## 🎯 Resumo da missão {#mission-brief}

Boas-vindas, Recruit. Esta missão fornecerá informações fundamentais para entender como o Copilot Studio funciona e como criar agentes inteligentes que entregam valor real para os negócios.

Antes de criar seu primeiro agente no **harness padrão**, você explorará conhecimento, ferramentas, tópicos e instruções. Você aprenderá como esses componentes trabalham juntos por meio da orquestração clássica ou generativa. Outros harnesses do Copilot Studio organizam seus recursos de maneira diferente.

> [!IMPORTANT] Esta missão usa a experiência clássica do Copilot Studio
> O Microsoft Copilot Studio está disponibilizando uma nova experiência de criação. Os conceitos desta missão continuam válidos, mas as capturas de tela e os caminhos de navegação do curso usam a **experiência clássica**. Se as missões seguintes parecerem diferentes na sua tela, desative **New Experience** no canto superior direito para acompanhar.

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. O que é o Copilot Studio e quando usá-lo
1. Por que as organizações criam agentes para cenários de conhecimento e automação
1. Como conhecimento, ferramentas, tópicos e instruções moldam um agente
1. Como o orquestrador do Copilot Studio reúne esses componentes

## Onde este curso se encaixa no Copilot Studio {#where-this-course-fits-in-copilot-studio}

O Copilot Studio oferece suporte a **agentes**, **workflows e fluxos de agente** e **criação de aplicativos em versão prévia**. Um aplicativo fornece uma interface interativa, um agente lida com solicitações usando seus recursos configurados e um workflow ou fluxo de agente coordena etapas definidas de um processo.

Para agentes, existem quatro harnesses:

| Harness | Quando é adequado |
| --- | --- |
| **Microsoft Copilot** | Trabalho de várias etapas que exige raciocínio intenso entre ferramentas e arquivos |
| **Copilot chat** | Extensão do Microsoft Copilot Chat com conhecimento empresarial |
| **Customer Conversation (versão prévia)** | **Customer Assist Agents** para conversas de atendimento ao cliente por chat e voz, com encaminhamento a representantes humanos |
| **standard** | Conversas estruturadas e tópicos criados pelo autor, usando orquestração clássica ou generativa |

Esta missão ensina o **harness padrão**. Os quatro blocos de construção abaixo descrevem a arquitetura de agente personalizado deste curso, não uma lista universal para todos os aplicativos ou agentes do Copilot Studio. A missão separada de agente declarativo apresenta a extensão do Microsoft 365 Copilot; ela não altera o harness usado para o agente personalizado que você criará depois.

Os aplicativos criados na nova experiência de aplicativos são executados no **Copilot Managed Runtime (versão prévia)**. Eles não são o **canal App** dos agentes nem os **aplicativos de tela** e **aplicativos baseados em modelo** do Power Apps, e não usam as etapas de criação de agentes deste curso.

> [!NOTE] Orientação, não pré-requisitos extras
> Você não precisa de acesso à criação de aplicativos nem ao Customer Conversation para concluir este curso. O harness padrão continua com suporte. Use o [caminho Recruit com o harness Microsoft Copilot (em inglês)](/recruit-nextgen/) se preferir sua abordagem prática de criação de agentes.

Veja a [visão geral do Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio), a [comparação de harnesses](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview) e a [visão geral dos aplicativos](https://learn.microsoft.com/en-us/microsoft-copilot-studio/apps-experience/apps-overview).

## O que são agentes no Copilot Studio? {#what-are-agents-in-copilot-studio}

Um **agente** é um assistente de IA especializado que você projeta para lidar com tarefas específicas. Ao contrário de um chatbot de uso geral, seu agente:

- **Conhece dados específicos da empresa** (políticas, documentos, bancos de dados)  
- **Executa tarefas do mundo real** (enviar mensagens, criar eventos no calendário, atualizar registros)  
- **Mantém o contexto da conversa** para dar continuidade a perguntas anteriores  

Como o Copilot Studio é low-code, você pode arrastar e soltar componentes prontos para criar seu agente sem precisar saber programar. Depois de criado, é possível usá-lo no Teams, no Slack ou até em uma página da web personalizada para obter respostas ou disparar workflows automaticamente.

## Quando e por que usar o Copilot Studio {#when-and-why-to-use-copilot-studio}

Embora o Microsoft 365 Copilot ofereça assistência geral de IA nos aplicativos do Office, você precisará de um agente personalizado quando:

### Precisar combinar conhecimento de várias fontes {#you-need-to-mix-and-match-knowledge-from-multiple-sources}

- O M365 Copilot é excelente para recuperar contexto do M365 (SharePoint, Outlook etc.), mas pode haver situações em que você queira que seu agente pesquise em mais fontes de conhecimento, o que é um bom caso de uso para um agente.

### Quiser automatizar workflows de várias etapas {#you-want-to-automate-multi-step-workflows}

- Por exemplo: “Quando alguém enviar uma despesa, encaminhe-a para aprovação, atualize o controle financeiro e notifique o gerente”. Um agente personalizado pode lidar com cada etapa, acionado por um único comando ou evento.  

### Precisar de uma experiência contextual dentro da ferramenta {#you-need-a-contextual-in-tool-experience}

- Imagine um agente de integração de novos funcionários no Teams que orienta a equipe de RH sobre cada política, envia os formulários necessários e agenda reuniões de orientação — tudo dentro da sua plataforma de colaboração atual.  

## Quatro blocos de construção de um agente {#four-building-blocks-of-an-agent}

Para o agente com harness padrão deste curso, concentre-se em quatro blocos de construção:

1. **Conhecimento**  
1. **Ferramentas (ações)**  
1. **Tópicos**  
1. **Instruções**

A seguir, definiremos cada bloco e mostraremos como trabalham juntos para criar um agente eficaz.

### 1. Conhecimento {#_1-knowledge}

**Conhecimento** são os dados e o contexto que seu agente usa para responder a perguntas com precisão. Ele tem duas partes:

#### Instruções personalizadas e contexto {#custom-instructions-context}

- Você escreve uma breve descrição do propósito e do tom do agente. Por exemplo:  

    ```text
    Você é um agente de suporte de TI. Você ajuda os funcionários a solucionar problemas comuns de software, fornece etapas de solução de problemas e encaminha chamados urgentes.
    ```

- Durante uma conversa, o agente lembra os turnos anteriores para fazer referência ao que já foi discutido (por exemplo, se o usuário primeiro disser “Minha impressora está offline” e depois perguntar “Você verificou o nível de tinta?”, o agente se lembrará do contexto da impressora).

#### Fontes de conhecimento (dados de fundamentação) {#knowledge-sources-grounding-data}

- Você conecta seu agente a várias fontes de dados — bibliotecas do SharePoint, sites de documentação, wikis ou outros bancos de dados.  
- Quando um usuário faz uma pergunta, o agente obtém trechos relevantes dessas fontes para que as respostas sejam **fundamentadas** nas políticas reais, nos manuais de produtos ou em qualquer informação proprietária da organização.  
- Você pode até obrigar o agente a responder somente com informações dessas fontes, impedindo que ele adivinhe ou “alucine” respostas.

> [!NOTE] Exemplo
> Um agente “Assistente de políticas” pode se conectar ao site de RH do SharePoint. Se um usuário perguntar “Qual é a nossa taxa de acúmulo de folgas remuneradas?”, o agente recupera o texto exato do documento de políticas de RH em vez de depender de uma resposta genérica de IA.

### 2. Ferramentas (ações) {#_2-tools-actions}

**Ferramentas (ações)** definem o que o agente pode fazer além de conversar. Cada ação é uma tarefa que o agente executa programaticamente, como:

- Enviar um e-mail ou uma mensagem do Teams  
- Criar ou atualizar um evento de calendário  
- Adicionar ou editar um registro em um banco de dados (por exemplo, uma lista do SharePoint ou tabela do Dataverse)  
- Chamar um fluxo do Power Automate ou uma API REST  

#### Como as ações funcionam {#how-actions-work}

- **Definir entradas e saídas**  
      - Por exemplo, uma ação de envio de e-mail pode exigir:  
        - `RecipientEmailAddress`  
        - `SubjectLine`  
        - `EmailBody`  

- **Combinar ações em workflows**  
      - Muitas vezes, atender a uma solicitação exige várias etapas.  
      - Você pode sequenciar ações para que:  
             1. O agente recupere dados de uma lista do SharePoint.  
             2. Ele gere um resumo usando o LLM.  
             3. Ele envie uma mensagem do Teams com esse resumo.  

- **Conectar-se a sistemas externos**  
      - Se você precisa atualizar um CRM ou chamar uma API interna, crie uma ação personalizada para isso.  
      - O Copilot Studio pode se integrar à Power Platform ou a qualquer endpoint baseado em HTTP.

> [!NOTE] Um agente “Assistente de despesas” poderia:
>
> 1. Aguardar uma solicitação “Enviar despesa”.  
> 1. Obter os detalhes da despesa do usuário em um formulário.  
> 1. Usar uma ação “Adicionar à lista do SharePoint” para armazenar os dados.  
> 1. Disparar uma ação “Enviar e-mail” para notificar o aprovador.  

### 3. Tópicos {#_3-topics}

**Tópicos** definem os gatilhos conversacionais ou pontos de entrada do seu agente. Cada tópico corresponde a uma funcionalidade ou categoria de perguntas.

#### Gatilhos conversacionais {#conversational-triggers}

- Um tópico pode ser “Enviar chamado de TI”, “Consultar saldo de férias” ou “Criar relatório de vendas”.  
- Nos bastidores, o Copilot Studio usa **orquestração generativa**: em vez de depender de palavras-chave exatas, a IA interpreta a intenção do usuário e escolhe o tópico correto com base em uma breve descrição fornecida por você.  

#### Descrições de tópicos {#topic-descriptions}

- Em cada tópico, você escreve uma descrição clara e concisa do que ele abrange.

> [!NOTE] Exemplo de descrição de tópico
> Este tópico ajuda os usuários a enviar um chamado de suporte de TI coletando os detalhes do problema, a prioridade e as informações de contato.

- A IA usa essa descrição para decidir quando ativar o tópico, mesmo que a formulação do usuário não corresponda exatamente.

#### Mapeamento de tópicos para ações {#mapping-topics-to-actions}

- Cada tópico é conectado a uma ou mais ações ou etapas de recuperação de dados.  
- Quando a IA escolhe um tópico, ela conduz a conversa pela sequência definida por você (fazer perguntas complementares, chamar ações, retornar resultados).

> [!NOTE] Exemplo
> Se um usuário disser “Preciso de ajuda para configurar meu notebook novo”, a IA pode associar essa intenção ao tópico “Enviar chamado de TI”. O agente então pergunta o modelo do notebook e os dados do usuário e cria automaticamente um chamado no sistema de suporte

### 4. Instruções {#_4-instructions}

As **instruções** (às vezes chamadas de “prompts” ou “mensagens do sistema”) orientam o tom, o estilo e os limites do LLM. Elas moldam a resposta do agente em qualquer situação.

#### Papel e persona {#role-persona}

- Você diz à IA quem ela é (por exemplo, “Você é um agente de atendimento ao cliente da Contoso Retail”).  
- Isso define o tom — amigável, conciso, formal ou casual — de acordo com o caso de uso.

#### Diretrizes de resposta {#response-guidelines}

- Especifique as regras que o agente deve seguir, como:  
      - “Sempre resuma informações de políticas em tópicos.”  
      - “Se não souber a resposta, diga ‘Desculpe, não tenho essa informação’.”  
      - “Nunca inclua dados confidenciais fora de contexto.”

#### Regras de memória e contexto {#memory-context-rules}

- Você pode instruir o agente sobre quantos turnos da conversa deve lembrar.  
- Por exemplo: “Lembre os detalhes das solicitações deste usuário por até três perguntas complementares.”

> [!NOTE] Em um agente “Consultor de benefícios”, você pode incluir:
> “Sempre consulte o manual de RH mais recente ao responder a perguntas. Se perguntarem sobre prazos de inscrição, forneça as datas específicas da política. Mantenha as respostas abaixo de 150 palavras.”

## Como os quatro blocos de construção trabalham juntos {#how-the-four-building-blocks-work-together}

Quando você reúne **conhecimento**, **ferramentas**, **tópicos** e **instruções**, o orquestrador de IA do Copilot Studio cria um agente que:

1. **Aguarda um tópico relevante** (orientado pelas descrições dos tópicos).  
1. **Aplica instruções** para definir seu tom, decidir quando fazer perguntas complementares e impor regras.  
1. **Usa fontes de conhecimento** para fundamentar suas respostas nos dados da organização.  
1. **Chama ferramentas (ações)** conforme necessário para executar tarefas — enviar mensagens, atualizar registros ou invocar APIs.  

Nos bastidores, o orquestrador usa uma abordagem de **planejamento generativo**: decide quais etapas executar e em que ordem para atender a uma solicitação. Se uma ação falhar (por exemplo, não for possível enviar um e-mail), o agente segue suas diretrizes de tratamento de exceções (faz uma pergunta de esclarecimento ou informa o erro). Como o LLM se adapta ao contexto da conversa, o agente pode manter a memória ao longo de vários turnos e incorporar novas informações conforme a conversa avança.

**Exemplo de fluxo visual:**  
<!--
1. **Usuário:** "Mostre meu saldo de folgas remuneradas."
1. **IA (Tópicos):** Corresponde ao tópico "Consultar saldo de folgas remuneradas".
1. **IA (Instruções):** Usa um tom amigável e conciso.
1. **Agente (Conhecimento):** Consulta a lista do SharePoint de RH para obter o saldo do usuário.
1. **Agente (Ações):** Recupera o valor e envia uma mensagem do Teams:
   > "Seu saldo atual de folgas remuneradas é de 12 dias."
-->

``` mermaid
sequenceDiagram
    participant User as Usuário
    participant AI as IA
    participant Agent as Agente

    User->>AI: "Mostre meu saldo de folgas remuneradas."
    AI->>AI: Associar tópico: "Consultar saldo de folgas"
    Note over AI: Instruções: aplicar tom amigável e conciso
    AI->>Agent: Solicitar saldo de folgas do usuário
    Note right of Agent: Conhecimento: consultar lista de RH no SharePoint
    Agent-->>AI: Saldo de folgas = 12 dias
    AI->>Agent: Enviar mensagem ao usuário (Teams)
    Note right of Agent: Ação: entregar notificação
    Agent-->>User: "Seu saldo atual de folgas remuneradas é de 12 dias."
```

## ✅ Missão concluída {#mission-complete}

Você concluiu com sucesso:

- **Conhecimento**: identificou onde um agente encontra informações factuais
- **Ferramentas**: explicou como um agente executa tarefas e se conecta a outros sistemas
- **Tópicos**: descreveu como um agente lida com caminhos de conversa definidos
- **Instruções**: explicou como regras, tom e limites orientam as respostas

Agora, continue na [Missão 03: implante um agente declarativo para o Microsoft 365 Copilot](/pt-br/recruit/03-create-a-declarative-agent-for-M365Copilot/).

## 📚 Recursos táticos {#tactical-resources}

- [Visão geral do Microsoft Copilot Studio](https://learn.microsoft.com/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)
- [Criar um agente no Copilot Studio](https://learn.microsoft.com/microsoft-copilot-studio/authoring-first-bot)

<analytics-tag section="recruit" mission="02-copilot-studio-fundamentals" />
