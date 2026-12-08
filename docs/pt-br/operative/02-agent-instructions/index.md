---
prev:
  text: Comece com o Hiring Agent
  link: /pt-br/operative/01-get-started
next:
  text: Sistemas multiagente
  link: /pt-br/operative/03-multi-agent
short-description: Domine a comunicação precisa e o controle de comportamento dos agentes
difficulty: 2
codename: OPERATION SECRET DIRECTIVE
time: 20
tags:
  - instructions
  - prompting
products:
  - copilot-studio
industries:
  - hr
created-date: 2026-01-14
last-edited-date: 2026-03-11
---
# 🕵️‍♂️ Missão 02: criação de instruções de agentes {#mission-02-authoring-agent-instructions}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos da interface permanecem em inglês e são explicados em português.

<mission-meta />

🎥 **Assista ao passo a passo**

[![Miniatura do vídeo sobre criação de instruções de agentes](/operative/02-agent-instructions/assets/02-instructions-thumbnail_PlayButton.png)](https://www.youtube.com/watch?v=h_pgKSKHlIU "Assista ao passo a passo no YouTube (em inglês)")

## 🎯 Resumo da missão {#mission-brief}

Agente, sua próxima tarefa é a **Operation Secret Directive**, uma missão de treinamento focada na comunicação e no controle de agentes.

Esta missão não é um laboratório prático. Em vez disso, ela fornece o conhecimento fundamental necessário para escrever instruções claras e eficazes para seus agentes nos próximos exercícios. Você aprenderá como instruções bem escritas influenciam o comportamento dos agentes, a tomada de decisões e o uso de ferramentas, e por que pequenas escolhas de palavras podem mudar drasticamente os resultados.

Seu objetivo é entender como criar instruções precisas e acionáveis e descrições de alta qualidade que ajudem os agentes a interpretar sua função, selecionar as ferramentas e fontes de conhecimento corretas e responder com precisão às consultas dos usuários. Essas habilidades são a espinha dorsal de todo agente bem-sucedido que você criará daqui em diante.

Pense nisto como um treinamento avançado para moldar o comportamento e a intenção dos agentes. Assim como um agente de campo depende de parâmetros claros de missão, os agentes de IA dependem de instruções cuidadosamente elaboradas para agir com clareza, consistência e propósito em cenários reais.

## 🔎 Objetivos {#objectives}

Nesta missão, você aprenderá:

1. A arte e a ciência de escrever instruções de agentes no Copilot Studio
1. Como orientar agentes a usar ferramentas, fontes de conhecimento e colaborar com outros agentes
1. Como garantir que seus agentes atuem com precisão, transparência e eficiência

## 📝 Escreva instruções de agentes {#writing-agent-instructions}

Escrever instruções eficazes é a chave para um comportamento bem-sucedido dos agentes. Os agentes usam instruções para:

- Decidir qual ferramenta, tópico ou fonte de conhecimento usar para uma consulta do usuário ou um gatilho autônomo
- Preencher as entradas de qualquer ferramenta com base no contexto disponível
- Gerar uma resposta para o usuário final

### Como as instruções funcionam {#how-instructions-work}

As instruções devem estar fundamentadas nas ferramentas, nos tópicos e nas fontes de conhecimento configurados para o agente. Agentes não podem seguir instruções para recursos que não possuem. Por exemplo, se você instruir o agente a pesquisar as perguntas frequentes de um site, deverá adicionar essas perguntas frequentes como fonte de conhecimento.

Você pode referenciar ferramentas, tópicos, variáveis ou expressões Power Fx específicos usando `/` nas instruções. Isso ajuda o agente a saber exatamente o que usar e quando.

### O que incluir nas instruções {#what-to-include-in-instructions}

- Adicione instruções para situações em que deseja orientar as escolhas do agente, especialmente quando houver possibilidade de ambiguidade.
- Use instruções para definir proteções, como restringir tópicos ou especificar formatos de resposta.
- Dê dicas para preencher as entradas das ferramentas, por exemplo: "Use o endereço de email do campo de contato do cliente potencial ao ajudar o usuário a redigir um email."
- Especifique como as respostas devem ser formatadas, por exemplo: "Sempre apresente as respostas sobre o status do pedido em formato de tabela."
- Use restrições para limitar as ações do agente, por exemplo: "Responda apenas a solicitações sobre benefícios dos funcionários."

### Exemplos práticos {#practical-examples}

- "Use os documentos de perguntas frequentes somente se a pergunta não estiver relacionada a Horários, Agendamentos ou Cobrança."
- "Use o tópico de criação de chamados somente para criar chamados; para outras solicitações relacionadas à correção de problemas, use o tópico de solução de problemas."
- "Sempre apresente as respostas sobre o status do pedido em formato de tabela."

### Teste e refine {#testing-and-refining}

- Depois de editar as instruções, use o painel de teste para validar o comportamento do agente.
- Atualize e publique as alterações conforme necessário.

### Orientações avançadas {#advanced-guidance}

- Organize suas instruções em listas numeradas ou com marcadores e especifique que devem ser seguidas na ordem.
- Use a formatação Markdown para facilitar a leitura e ajudar a IA generativa a processar suas instruções.
- Se quiser que o agente seja altamente específico, considere criar um tópico para esse caso de uso.
- Use os nomes exatos das ferramentas e dos tópicos nas instruções para evitar confusão.

### Segurança e moderação {#safety-and-moderation}

- Limite quais ferramentas o agente deve usar ao consultar fontes de conhecimento.
- Limite quais parâmetros devem ser usados nas ferramentas (por exemplo, enviar email somente para uma lista específica de pessoas).
- Use instruções para se proteger contra comportamentos indesejados ou problemas de filtragem de conteúdo.

## ✍️ Crie descrições para ferramentas, tópicos e agentes {#authoring-descriptions-for-tools-topics-and-agents}

Descrições de alta qualidade são essenciais para a orquestração generativa. Seu agente usa essas descrições para selecionar as ferramentas, os tópicos e os agentes corretos para responder às consultas e aos gatilhos dos usuários. Siga estas práticas recomendadas:

- **Use linguagem simples e direta**: evite jargões, gírias ou termos excessivamente técnicos. Escreva na voz ativa e no presente.
- **Seja específico e relevante**: inclua palavras-chave relacionadas à funcionalidade e à intenção do usuário. Garanta que as descrições diferenciem claramente ferramentas ou tópicos semelhantes para evitar ambiguidade.
- **Seja breve e informativo**: limite as descrições a uma ou duas frases. Resuma o que a ferramenta, o tópico ou o agente faz e como beneficia o usuário.
- **Use nomes exclusivos e descritivos**: evite nomes genéricos. Por exemplo, use "Previsão do tempo para amanhã" em vez de apenas "Tempo".
- **Liste ações ou considerações**: use listas com marcadores ou numeradas para dar clareza ao descrever vários recursos ou etapas.
- **Teste a sobreposição**: se vários tópicos tiverem descrições semelhantes, o agente poderá invocar todos eles. Teste e revise para evitar sobreposição.

> [!NOTE] Exemplos de descrições boas e ruins
> **Boa:** Este tópico fornece informações sobre o tempo para qualquer local do mundo no dia seguinte. Ele fornece a temperatura. Não obtém as condições atuais do tempo de hoje.
>
> **Ruim:** Esta ferramenta pode responder a perguntas. *(Vago demais)*

## 🛠️ Práticas recomendadas para instruções e descrições {#best-practices-for-instructions-and-descriptions}

Para tornar suas instruções e descrições realmente eficazes, tenha estes princípios em mente:

- Use voz ativa e tempo presente (por exemplo, "Esta ferramenta fornece informações sobre o tempo").
- Evite jargões, gírias ou termos técnicos desnecessários, a menos que sejam necessários para o público.
- Use listas com marcadores ou numeradas para separar ações, recursos ou considerações.
- Inclua palavras-chave que correspondam à intenção do usuário e à funcionalidade da ferramenta ou do tópico.
- Garanta nomes e descrições distintos para recursos semelhantes para evitar confusão e sobreposição.

## 🗂️ Exemplo de estrutura de instruções {#example-instruction-structure}

Ao escrever instruções, considere a seguinte estrutura para garantir clareza e completude:

1. **Visão geral**: descreva brevemente a missão e a função do agente
1. **Etapas do processo**: liste as principais etapas que o agente deve seguir
1. **Pontos de colaboração**: indique quando chamar outros agentes ou usar ferramentas específicas
1. **Segurança e moderação**: inclua todos os requisitos de conformidade ou segurança
1. **Ciclo de feedback**: especifique como o agente deve coletar feedback ou encaminhar problemas

## 🎉 Missão concluída {#mission-complete}

A missão 02 foi concluída! Agora você:

✅ **Domina as instruções**: aprendeu a escrever instruções de agentes claras e acionáveis  
✅ **Oferece orientação estratégica**: orientou agentes a usar ferramentas e colaborar de forma eficaz  
✅ **Garante clareza operacional**: assegurou que os agentes atuem com precisão e transparência

Você colocará suas novas habilidades de instrução em prática nas próximas lições.

A seguir, a [missão 03](/pt-br/operative/03-multi-agent/): criação de sistemas multiagente.

## 📚 Recursos táticos {#tactical-resources}

📖 [Microsoft Copilot Studio — Criação de instruções (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/authoring-instructions)
  
📖 [Orientações para o modo generativo (em inglês)](https://learn.microsoft.com/microsoft-copilot-studio/guidance/generative-mode-guidance)

<analytics-tag section="operative" mission="02-agent-instructions" />
