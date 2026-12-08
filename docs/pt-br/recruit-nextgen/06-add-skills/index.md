---
hide: false
preview: false
prev:
    text: 'Adicione ferramentas'
    link: '/pt-br/recruit-nextgen/05-add-tools'
next:
    text: 'Automatize com fluxos de trabalho'
    link: '/pt-br/recruit-nextgen/07-automate-with-workflows'
short-description: Use uma habilidade do Microsoft Copilot harness para criar um recurso reutilizável de orientação sobre dispositivos
difficulty: 1
codename: OPERAÇÃO IMPULSO DE HABILIDADES
time: 30
harness: microsoft-copilot
credits: [1000, 1800]
tags:
    - custom-skills
    - instructions
products:
  - copilot-studio
  - power-platform
industries:
  - it
created-date: 2026-08-05
last-edited-date: 2026-10-29

---

# 🚨 Missão 06: adicione habilidades {#mission-06-add-skills}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos da interface (UI) permanecem em inglês e são explicados em português.

<mission-meta />

<mission-credits />

> [!NOTE]
> **Skills (habilidades) são exclusivas de agentes com o Microsoft Copilot harness** no Copilot Studio. Não estão disponíveis para agentes com os harnesses standard ou Copilot chat.

🎥 **Assista ao passo a passo**

[![Vídeo passo a passo: adicionando ferramentas ao agente](/recruit-nextgen/06-add-skills/assets/video-thumbnail.png)](https://youtu.be/HHWRehWrnBY?si=wE0Yd7OEqLvFNBqR "Assista ao passo a passo no YouTube")

## 🎯 Resumo da missão {#mission-brief}

Seu agente Contoso IT Concierge pode responder a perguntas, mas uma central de ajuda confiável também precisa de comportamento focado e reutilizável para tarefas específicas. O **Microsoft Copilot harness** apresenta **Skills** para essa finalidade: recursos autocontidos que empacotam nome, descrição e instruções específicas de tarefa para que o harness possa ativar o comportamento certo quando necessário.

Nesta missão, você explorará esse recurso do Microsoft Copilot harness refinando iterativamente duas habilidades: uma para solução de problemas e outra para orientação sobre dispositivos. As habilidades orientarão o agente a chamar o SharePoint corretamente, recuperar-se de problemas de consulta, mapear opções selecionadas pelo usuário ao item correto e capturar requisitos adicionais.

Esse trabalho transforma um agente de uso geral em uma experiência de suporte mais confiável. Em vez de colocar todos os procedimentos nas instruções globais do agente, você manterá orientações específicas em pacotes focados que o harness pode ativar quando forem relevantes. Você examinará os arquivos de habilidade gerados, aprimorará suas instruções e testará como pequenas mudanças na redação afetam chamadas de ferramentas e respostas. O resultado é um comportamento mais fácil de revisar, reutilizar e refinar sem sobrecarregar o prompt principal do agente.

## 🔎 Objetivos {#objectives}

1. Entender por que **Skills** são exclusivas de agentes com o Microsoft Copilot harness
1. Entender como habilidades fornecem comportamento reutilizável e específico de tarefa sem caminhos de tópicos criados manualmente
1. Revisar e refinar uma habilidade gerada por IA para melhorar a qualidade das instruções
1. Validar o comportamento atualizado da habilidade em **Preview**, incluindo tratamento de entradas de ferramentas e requisitos de acompanhamento

## 🧠 O que é uma habilidade? {#what-is-a-skill}

Habilidades são recursos reutilizáveis disponíveis para **agentes do Microsoft Copilot harness** no Copilot Studio. Cada habilidade fornece orientações focadas para um cenário, processo de negócios ou tarefa específica, definindo quando deve ser usada, quais informações coletar, quais ferramentas chamar e como o agente deve responder.

Habilidades são parte do que distingue o Microsoft Copilot harness dos outros harnesses do Copilot Studio:

- O **harness standard** usa tópicos, prompts, regras e caminhos de conversa definidos para comportamento estruturado.
- O **harness Copilot chat** se concentra em estender o Microsoft 365 Copilot Chat com conhecimento corporativo.
- O **Microsoft Copilot harness** pode ativar Skills modulares enquanto raciocina sobre trabalhos complexos com várias etapas.

Habilidades fornecem comportamento repetível para tarefas focadas dentro de um agente. Também são reutilizáveis e compartilháveis: você pode empacotar uma habilidade em um arquivo `SKILL.md` ou pacote ZIP e adicioná-la a outros agentes com o Microsoft Copilot harness.

Um processo de solução de problemas definido em uma habilidade se encaixa perfeitamente: tem várias etapas, exige julgamento e deve se comportar da mesma maneira todas as vezes.

> [!IMPORTANT]
> Habilidades são executadas como parte do Microsoft Copilot harness. Criar, testar, avaliar e usar esses agentes pode consumir Copilot Credits por meio de cobrança baseada em uso.

## 📄 Criação de habilidades {#authoring-skills}

Habilidades usam um formato portátil baseado em Markdown. Um arquivo `SKILL.md` contém as seguintes seções:

| Seção | Finalidade | O que deve conter |
| --- | --- | --- |
| Name (nome) | A identidade da habilidade | Um título curto e descritivo que ajude o modelo a reconhecer quando a habilidade é relevante. Exemplo: `IT Troubleshooting Procedure`. |
| Description (descrição) | O gatilho e a intenção da habilidade | Um resumo conciso do que a habilidade faz e quando deve ser usada. Isso ajuda o modelo a decidir se deve invocá-la. Exemplo: `Orienta funcionários por etapas de diagnóstico, correção e escalonamento de problemas de TI, como entrada, Wi-Fi e problemas de dispositivos.` |
| Frontmatter opcional | Metadados e configuração da habilidade | Metadados YAML estruturados, como autor, versão, tags, exemplos, dependências ou outras configurações usadas para organização e governança. Normalmente não é usado para instruções procedimentais. |
| Instructions (instruções) | A lógica de execução da habilidade | Orientações detalhadas que o modelo segue após selecionar a habilidade. Podem incluir etapas do procedimento, lógica de decisão, instruções de uso de ferramentas, regras de validação, formatos de resposta, caminhos de escalonamento e critérios de sucesso. |

Quando um usuário envia uma solicitação, o Microsoft Copilot harness avalia as habilidades disponíveis e usa o nome e a descrição de cada uma para determinar qual é relevante. Quando o harness ativa uma habilidade, suas instruções guiam o agente pela tarefa. Ao separar recursos especializados em habilidades reutilizáveis, os criadores podem desenvolver agentes mais precisos, fáceis de manter e alinhados aos requisitos de negócios.

## 🧩 Princípios para instruções de habilidade eficazes {#principles}

### 1. Comece pela finalidade {#_1-start-with-the-purpose}

Comece explicando o que a habilidade faz e quando deve ser usada.

Exemplo:

```text
Procedimento de solução de problemas

Use este procedimento quando um funcionário relatar um problema técnico e precisar de ajuda para diagnosticá-lo ou resolvê-lo.
```

Isso fornece contexto antes de o modelo começar a executar as etapas.

### 2. Use ações claras passo a passo {#_2-use-clear-step-by-step-actions}

Divida o processo em etapas lógicas e ordenadas.

Exemplo:

```text
## Etapas

- **Entenda o problema** - Peça que o funcionário descreva o problema se ainda não houver informações suficientes.
  - Qual aplicativo ou dispositivo foi afetado?
  - Qual mensagem de erro você está vendo?
  - Quando o problema começou?
  - É possível reproduzir o problema?
```

Evite:

```text
Ajude o funcionário a resolver o problema.
```

Instruções específicas produzem resultados mais consistentes.

### 3. Defina pontos de decisão {#_3-define-decision-points}

Diga ao modelo o que fazer quando ocorrerem condições diferentes.

Exemplo:

```text
- **Regras de decisão para solução de problemas**
  - Se uma mensagem de erro for fornecida, use-a para identificar etapas relevantes de solução de problemas.
  - Se nenhuma mensagem de erro estiver disponível, faça perguntas de acompanhamento para coletar mais informações.
  - Se o problema for resolvido, confirme a solução e encerre o procedimento.
  - Se o problema não puder ser resolvido após as etapas disponíveis, recomende escalonamento.
```

Boas instruções definem:

- Se `X` acontecer, faça `Y`
- Caso contrário, faça `Z`

### 4. Especifique as entradas obrigatórias {#_4-specify-required-inputs}

Se informações forem necessárias, diga exatamente o que precisa ser coletado.

Exemplo:

```text
- **Informações de solução de problemas** - Antes de iniciar o diagnóstico, colete:
  - Tipo de dispositivo
  - Sistema operacional
  - Aplicativo ou serviço afetado
  - Mensagem de erro (se disponível)
  - Etapas para reproduzir o problema
```

Isso impede que o modelo pule a coleta de informações importantes.

### 5. Defina o uso de ferramentas {#_5-define-tool-usage}

Quando uma habilidade usa ações ou conectores, diga ao modelo quando e como usá-los.

Exemplo:

```text
- **Use a ferramenta `X`** - Use somente informações retornadas pela ferramenta; não invente etapas de solução de problemas
  - Recupere procedimentos de solução de problemas
  - Encontre problemas conhecidos
  - Identifique correções recomendadas
```

Seja explícito sobre parâmetros, nomes de campos e entradas esperadas.

### 6. Descreva a saída esperada {#_6-describe-the-expected-output}

Especifique como os resultados devem ser apresentados ao usuário.

Exemplo:

```text
Apresente as orientações de solução de problemas no seguinte formato.

| Etapa | Ação |
| --- | --- |
| 1 | Verificar a conectividade de rede |
| 2 | Reiniciar o aplicativo afetado |
| 3 | Confirmar se o problema persiste |
```

Inclua:

- Ações claras
- Resultados esperados
- Próximas etapas se a ação falhar

Sem instruções de saída, as respostas podem ficar inconsistentes.

### 7. Inclua regras de validação {#_7-include-validation-rules}

Defina o que constitui informação válida e conclusão bem-sucedida.

Exemplo:

```text
- Apresente somente etapas de solução de problemas retornadas por fontes aprovadas.
- Não recomende correções que não estejam documentadas.
- Verifique se cada etapa resolveu o problema antes de prosseguir.
- Não presuma que o problema foi resolvido sem confirmação do funcionário.
```

Regras de validação ajudam a evitar alucinações e recomendações incorretas.

### 8. Defina escopo e limites {#_8-define-scope-and-boundaries}

Diga ao modelo o que ele pode e não pode fazer.

Exemplo:

```text
Este procedimento dá suporte apenas à solução de problemas de aplicativos e dispositivos corporativos aprovados.
Não:
- Execute tarefas de administração de contas
- Redefina senhas
- Aprove solicitações de software
- Responda a perguntas não relacionadas sobre RH ou políticas
```

Limites de escopo ajudam a manter o agente focado e previsível.

### 9. Inclua caminhos de escalonamento {#_9-include-escalation-paths}

Diga ao modelo o que fazer quando não puder continuar.

Exemplo:

```text
Se o problema permanecer sem solução após todas as etapas disponíveis:
- Recomende escalonamento para a central de ajuda de TI.
- Forneça um resumo conciso incluindo:
  - Dispositivo ou aplicativo afetado
  - Sintomas relatados
  - Etapas de solução de problemas tentadas
  - Resultados de cada etapa
```

Isso garante uma transferência tranquila para as equipes de suporte.

### 10. Defina critérios de sucesso {#_10-define-success-criteria}

Explique quando o procedimento é considerado concluído.

Exemplo:

```text
O procedimento de solução de problemas está concluído quando:

- O problema foi resolvido e confirmado pelo funcionário, ou
- O problema foi escalonado com um resumo de suporte completo
```

Critérios de sucesso claros dizem ao modelo quando parar.

> [!TIP]
> Especificamente para habilidades do Copilot Studio, as instruções mais fortes geralmente respondem com clareza a quatro perguntas:
>
> - Quando esta habilidade deve ser usada?
> - Quais informações precisam ser coletadas?
> - Quais ações ou ferramentas devem ser chamadas?
> - Como deve ser a resposta final?
>
> Se essas quatro áreas estiverem bem definidas, a habilidade tende a se comportar de modo muito mais consistente.

## 🧪 Laboratório 06 - Adicione as habilidades {#lab-06-add-skills}

Neste laboratório, você ampliará o agente criado na [Missão 04 - Crie um agente com o Microsoft Copilot harness](/pt-br/recruit-nextgen/04-build-a-custom-agent/#lab-04-create-an-agent-with-the-github-copilot-harness) criando uma série de habilidades personalizadas.

### ✨ Caso de uso {#use-case}

**Como** funcionário

**Quero** obter suporte de TI rápido e preciso para problemas comuns e solicitações de dispositivos

**Para que eu possa** continuar produtivo e resolver problemas técnicos mais rapidamente

### Pré-requisitos {#prerequisites}

1. **Contoso IT Concierge** - o agente criado na [Missão 04 - Crie um agente com o Microsoft Copilot harness](/pt-br/recruit-nextgen/04-build-a-custom-agent/#lab-04-create-an-agent-with-the-github-copilot-harness).

1. **Get Employee Assets** - a ferramenta do SharePoint configurada na [Missão 05 - Adicione uma ferramenta](/pt-br/recruit-nextgen/05-add-tools/), conectada à lista **EmployeeAssets**.

### 6.1 Crie uma habilidade de solicitação de dispositivo e teste {#_6-1-create-a-device-request-skill-and-test}

A primeira habilidade que criaremos cuidará de solicitações de dispositivos. Usaremos uma abordagem iterativa para mostrar como testar e refinar uma habilidade.

1. Baixe o arquivo Markdown da habilidade usando o botão abaixo.

    <download-files path="recruit-nextgen/06-add-skills/assets/device-guidance-v1-0-1" />

    Salve `device-guidance-v1-0-1.md`. Não é necessário extrair nem renomear.

    > Cada download tem um nome de arquivo descritivo para distinguir as versões da habilidade. Os arquivos `SKILL.md` originais também estão disponíveis em **View source files on GitHub** (exibir arquivos de origem no GitHub).

1. Na guia **Build** (criar) do agente, selecione o botão **Add +** (adicionar) ao lado da seção **Skills** (habilidades).

    ![Adição de uma habilidade ao agente](/recruit-nextgen/06-add-skills/assets/06-add-a-new-skill-to-agent.png)

1. Selecione **Upload a skill** (carregar uma habilidade) no menu Skills. Na caixa de diálogo de carregamento, arraste e solte `device-guidance-v1-0-1.md` ou localize o arquivo baixado e carregue-o.

    ![Carregamento da habilidade selecionada de orientação sobre dispositivos](/recruit-nextgen/06-add-skills/assets/06-upload-the-selected-device-guidance-skill.png)

1. A habilidade será carregada. Selecione-a no painel direito para revisar as instruções.

    - A descrição referencia o nome da ferramenta
    - As instruções descrevem etapas incluindo
        - a finalidade e o gatilho
        - ações claras passo a passo, incluindo associar a opção de dispositivo selecionada ao SharePoint Item ID correspondente
        - uso da ferramenta, com referência a `Get Employee Assets`
        - saída esperada que descreve o formato da resposta
        - regras de validação
        - caminhos de exceção e escalonamento
        - critérios de sucesso

    Selecione o ícone **X** ao terminar a revisão para fechar a habilidade.

    ![Revisão das instruções importadas de orientação sobre dispositivos](/recruit-nextgen/06-add-skills/assets/06-review-the-imported-device-guidance-instructions.png)

    > [!NOTE] Lembrete da estrutura da habilidade
    >
    > Uma habilidade tem quatro componentes principais.
    > 1. O `Name` (nome) identifica a habilidade.
    > 1. A `Description` (descrição) informa ao modelo quando a habilidade é aplicável.
    > 1. O `Optional Frontmatter` (frontmatter opcional) armazena metadados e informações de configuração.
    > 1. As `Instructions` (instruções) contêm o fluxo operacional que o modelo segue para concluir a tarefa.
    >
    > Juntos, esses componentes ajudam o modelo a determinar quando usar a habilidade e como executá-la corretamente.

1. Em seguida, atualize as instruções do agente para referenciar explicitamente a habilidade em solicitações de dispositivos. Sob o título `For device requests:` (ou `Para solicitações de dispositivos:`, se traduziu as instruções), exclua os itens existentes.

1. Copie e cole os itens a seguir sob o título `For device requests:`.

    ```text
    - Primeiro carregue e siga a habilidade `device-guidance-v1-0-1` em toda solicitação
      para encontrar, selecionar ou solicitar um dispositivo, antes de responder ou fazer perguntas.
    - Uma solicitação como 'Preciso de um laptop' já especifica o tipo de dispositivo.
      Siga a consulta ao catálogo da habilidade e apresente opções; não pergunte sobre
      o uso pretendido antes de carregar a habilidade.
    - Use somente Get Employee Assets para dados de dispositivos disponíveis, não pesquisa
      de conhecimento nem uma cópia do catálogo em planilha.
    ```

    Selecione **Save** (salvar) no agente.

    > [!NOTE]
    > Você pode testar alterações salvas em **Preview** (visualizar) sem publicar. Se a habilidade não carregar, atualize o navegador, selecione **New chat** (novo chat) e tente novamente. Se ainda estiver indisponível, verifique se a habilidade pretendida foi carregada e salva.
    >
    > **Skill incomplete** (habilidade incompleta) significa que o rastreamento não marcou a execução da habilidade como concluída, não que a habilidade em si esteja inacabada.

1. Selecione **Preview** na parte superior central do agente e **New chat** para testar a habilidade atualizada.

    Copie e cole o texto a seguir e envie-o ao agente.

    ```text
    Use a habilidade device-guidance-v1-0-1. Preciso de um laptop.
    ```

    Verifique se o agente usa **Get Employee Assets** para consultar laptops disponíveis.

    ![Teste da habilidade importada de orientação sobre dispositivos](/recruit-nextgen/06-add-skills/assets/06-test-the-imported-device-guidance-skill.png)

1. Se o modelo adivinhar um nome de coluna do SharePoint que não existe, a ferramenta pode retornar um erro de consulta. O modelo pode se recuperar tentando novamente com o nome interno correto, como `field_4` para a coluna **Asset Type**, mas o caminho exato de recuperação pode variar entre conversas.

1. O agente exibe os laptops disponíveis na lista do SharePoint.

    ![Revisão dos dispositivos retornados da lista do SharePoint](/recruit-nextgen/06-add-skills/assets/06-review-devices-returned-from-sharepoint-list.png)

1. Independentemente de ter ocorrido um erro, refine as entradas da habilidade. Como você aprendeu no princípio **Defina o uso de ferramentas**, instruções eficazes de habilidade devem definir explicitamente parâmetros, nomes de campos e entradas esperadas.

    Baixe o arquivo Markdown atualizado da habilidade usando o botão abaixo.

    <download-files path="recruit-nextgen/06-add-skills/assets/device-guidance-v1-0-2" />

    Salve `device-guidance-v1-0-2.md`. Não é necessário extrair nem renomear.

1. Na guia **Build**, selecione a habilidade `device-guidance-v1-0-1`, as **reticências** e **Replace** (substituir)

    ![Substituição da habilidade existente de orientação sobre dispositivos](/recruit-nextgen/06-add-skills/assets/06-replace-the-existing-device-guidance-skill.png)

1. Carregue `device-guidance-v1-0-2.md` no agente.

    A habilidade atualizada agora mapeia explicitamente os nomes de exibição do SharePoint aos nomes internos das colunas. Isso impede o modelo de adivinhar nomes de campos e garante que os filtros OData usem colunas válidas, como `field_4` para **Asset Type**. Também inclui um exemplo de construção correta de filtro.

    ![Substituição da habilidade e revisão das instruções de entrada](/recruit-nextgen/06-add-skills/assets/06-replace-skill-and-review-input-instructions.png)

    > [!NOTE] Como encontrar o nome de esquema da coluna do SharePoint
    >
    > 1. Na lista do SharePoint, selecione o ícone **Settings** (configurações) e **List settings** (configurações da lista).
    > 1. Em **Columns** (colunas), selecione a coluna cujo nome interno deseja encontrar, como **Asset Type**.
    > 1. Na URL da página de edição da coluna, localize o parâmetro de consulta `Field`. Por exemplo:
    >
    >     ```text
    >     .../FldEdit.aspx?List={LIST-ID}&Field=field%5F4
    >     ```
    >
    > O valor de `Field` é o nome de esquema interno da coluna. O SharePoint codifica `_` na URL como `%5F`; portanto, `Field=field%5F4` corresponde ao nome interno `field_4`. Use esse nome interno ao construir a consulta de filtro OData.

1. Em seguida, atualize as instruções do agente para referenciar a habilidade atualizada. Substitua os itens sob o título `For device requests:` pelo texto a seguir.

    ```text
    - Primeiro carregue e siga a habilidade `device-guidance-v1-0-2` em toda solicitação
      para encontrar, selecionar ou solicitar um dispositivo, antes de responder ou fazer perguntas.
    - Uma solicitação como 'Preciso de um laptop' já especifica o tipo de dispositivo.
      Siga a consulta ao catálogo da habilidade e apresente opções; não pergunte sobre
      o uso pretendido antes de carregar a habilidade.
    - Use somente Get Employee Assets para dados de dispositivos disponíveis, não pesquisa
      de conhecimento nem uma cópia do catálogo em planilha.
    ```

    Selecione **Save** no agente.

1. Teste a habilidade atualizada navegando até **Preview** e selecionando **New chat**.

    Copie e cole o texto a seguir e envie-o ao agente.

    ```text
    Use a habilidade device-guidance-v1-0-2. Preciso de um laptop.
    ```

    Expanda os detalhes da habilidade nesta conversa e confirme que `device-guidance-v1-0-2` é referenciada. Verifique também se a consulta usou **Get Employee Assets**, não uma cópia do inventário em uma fonte de conhecimento.

1. O erro não deve mais aparecer, pois as instruções atualizadas orientam o modelo a usar as entradas corretas da ferramenta ao construir a consulta de filtro.

1. Neste teste, responda ao agente informando a opção de dispositivo com a qual deseja prosseguir.

    Copie e cole o texto a seguir e envie-o ao agente.

    ```text
    A
    ```

    ![Confirmação do dispositivo selecionado pelo usuário](/recruit-nextgen/06-add-skills/assets/06-confirm-the-device-selected-by-user.png)

1. Seguindo as instruções da habilidade, o agente resume a seleção do dispositivo na resposta.

    Ainda não terminamos de refinar a habilidade. Se um usuário quiser fornecer um comentário adicional como parte da solicitação, esse comportamento também precisa ser capturado nas instruções. Vamos atualizar a habilidade novamente.

1. Baixe o arquivo Markdown atualizado da habilidade usando o botão abaixo.

    <download-files path="recruit-nextgen/06-add-skills/assets/device-guidance-v1-0-3" />

    Salve `device-guidance-v1-0-3.md`. Não é necessário extrair nem renomear.

    Repita as mesmas etapas para substituir a habilidade:

    - Em **Build**, selecione a habilidade `device-guidance`
    - Selecione o ícone de **reticências** e **Replace**
    - Carregue `device-guidance-v1-0-3.md` no agente

    A habilidade atualizada agora instrui o agente a perguntar sobre requisitos adicionais após o usuário selecionar uma opção. Ela captura especificações como RAM ou capacidade de armazenamento e as inclui na solicitação de dispositivo. Na próxima missão, você passará essas informações para um fluxo de trabalho do agente `Contoso IT Concierge`.

    ![Substituição da habilidade e revisão das instruções sobre requisitos adicionais](/recruit-nextgen/06-add-skills/assets/06-replace-skill-and-review-additional-requirements-instructions.png)

1. Em seguida, atualize as instruções do agente para referenciar a habilidade atualizada. Substitua os itens sob o título `For device requests:` pelo texto a seguir.

    ```text
    - Primeiro carregue e siga a habilidade `device-guidance-v1-0-3` em toda solicitação
      para encontrar, selecionar ou solicitar um dispositivo, antes de responder ou fazer perguntas.
    - Uma solicitação como 'Preciso de um laptop' já especifica o tipo de dispositivo.
      Siga a consulta ao catálogo da habilidade e apresente opções; não pergunte sobre
      o uso pretendido antes de carregar a habilidade.
    - Use somente Get Employee Assets para dados de dispositivos disponíveis, não pesquisa
      de conhecimento nem uma cópia do catálogo em planilha.
    ```

    Selecione **Save** no agente.

1. Teste a habilidade atualizada navegando até **Preview** e selecionando **New chat**.

    Copie e cole o texto a seguir e envie-o ao agente.

    ```text
    Use a habilidade device-guidance-v1-0-3. Preciso de um laptop.
    ```

    Expanda os detalhes da habilidade nesta conversa e confirme que `device-guidance-v1-0-3` é referenciada. Verifique também se a consulta usou **Get Employee Assets**.

    ![Habilidade device-guidance-v1-0-3 invocada](/recruit-nextgen/06-add-skills/assets/06-device-guidance-v1-0-3-invoked.png)

1. Na resposta, copie e cole o texto a seguir e envie-o ao agente.

    ```text
    A
    ```

    O agente responde perguntando ao usuário quais requisitos adicionais ele tem para o dispositivo.

1. Copie e cole o texto a seguir e envie-o ao agente.

    ```text
    16GB de RAM
    ```

1. O agente responde resumindo o dispositivo selecionado e o requisito adicional.

    ![Resumo do dispositivo inclui requisitos adicionais do usuário](/recruit-nextgen/06-add-skills/assets/06-device-summary-includes-additional-user-requirements.png)

Observe que o agente não pode concluir a solicitação de dispositivo porque não foi configurado para enviá-la. Na próxima missão, você adicionará um fluxo de trabalho que permite ao agente prosseguir com o envio da solicitação.

### 6.2 Crie uma habilidade de solução de problemas e teste {#_6-2-create-a-troubleshooting-skill-and-test}

Agora trabalharemos em uma habilidade separada, especializada em solução de problemas.

1. Para usar a habilidade de solução de problemas, baixe o arquivo Markdown usando o botão abaixo.

    <download-files path="recruit-nextgen/06-add-skills/assets/it-troubleshooting-procedure" />

    Salve `it-troubleshooting-procedure.md`. Não é necessário extrair nem renomear.

1. Na guia **Build** do agente, selecione o botão **Add +** ao lado da seção **Skills**.

    ![Adição de outra habilidade ao agente](/recruit-nextgen/06-add-skills/assets/06-add-another-skill-to-the-agent.png)

1. Selecione **Upload a skill** no menu Skills. Na caixa de diálogo, arraste e solte `it-troubleshooting-procedure.md` ou localize o arquivo baixado e carregue-o.

    ![Carregamento da habilidade de solução de problemas de TI](/recruit-nextgen/06-add-skills/assets/06-upload-the-it-troubleshooting-skill.png)

1. A habilidade será carregada. Selecione-a no painel direito para revisar as instruções.

    ![Revisão das instruções da habilidade de solução de problemas de TI](/recruit-nextgen/06-add-skills/assets/06-review-the-it-troubleshooting-skill-instructions.png)

1. Role em **Instructions** para revisar as etapas restantes e o resumo de escalonamento. Selecione o ícone **X** ao terminar para fechar a habilidade.

    ![Etapas restantes de solução de problemas, resumo de escalonamento e botão de fechar](/recruit-nextgen/06-add-skills/assets/06-review-the-it-troubleshooting-skill-instructions-continued.png)

    > [!NOTE] Lembrete da estrutura da habilidade
    >
    > Uma habilidade tem quatro componentes principais.
    > 1. O `Name` identifica a habilidade.
    > 1. A `Description` informa ao modelo quando a habilidade é aplicável.
    > 1. O `Optional Frontmatter` armazena metadados e informações de configuração.
    > 1. As `Instructions` contêm o fluxo operacional que o modelo segue para concluir a tarefa.
    >
    > Juntos, esses componentes ajudam o modelo a determinar quando usar a habilidade e como executá-la corretamente.

1. Em seguida, atualize as instruções do agente para referenciar a habilidade de solução de problemas. Substitua todos os itens sob o título `For troubleshooting:` (ou `Para solução de problemas:`, se traduziu as instruções) pelo item a seguir. Mantenha as outras seções de instruções inalteradas.

    ```text
    - Consulte a habilidade `troubleshooting-procedure`
    ```

    Selecione **Save** no agente.

    ![Atualização das instruções do agente para referenciar a habilidade `troubleshooting-procedure` e salvamento](/recruit-nextgen/06-add-skills/assets/06-Reference-troubleshooting-procedure-skill.png)

1. Selecione **Preview** e inicie um **New chat** para testar a habilidade de solução de problemas.

    Copie e cole o texto a seguir e envie-o ao agente.

    ```text
    Não estou mais recebendo novos e-mails
    ```

    O agente invoca a habilidade. Expanda os detalhes e confirme que a habilidade `troubleshooting-procedure` é referenciada.

    ![Teste da habilidade de solução de problemas de TI](/recruit-nextgen/06-add-skills/assets/06-test-the-it-troubleshooting-skill.png)

1. O agente faz uma pergunta de acompanhamento.

    ![Revisão da resposta inicial de solução de problemas](/recruit-nextgen/06-add-skills/assets/06-review-the-initial-troubleshooting-response.png)

1. Neste teste, responda com o seguinte:

    ```text
    Está acontecendo no Outlook no Windows e no Outlook móvel no meu dispositivo iOS
    ```

    ![Resposta à pergunta de solução de problemas](/recruit-nextgen/06-add-skills/assets/06-reply-to-the-troubleshooting-question.png)

1. Seguindo as instruções da habilidade, verifique se o agente responde com uma lista numerada de etapas para tentar e faz outra pergunta de acompanhamento. Responda com:

    ```text
    A barra de status do Outlook no Windows está mostrando Working Offline
    ```

    ![Revisão da segunda resposta de solução de problemas](/recruit-nextgen/06-add-skills/assets/06-review-the-second-troubleshooting-response.png)

1. Verifique se ele responde com uma correção sugerida e responda com:

    ```text
    Isso resolveu, estou recebendo e-mails agora!
    ```

    ![Revisão da resposta de resolução do problema](/recruit-nextgen/06-add-skills/assets/06-review-the-troubleshooting-resolution-response.png)

1. Verifique se o agente reconhece a resolução confirmada e encerra a conversa sem sugerir novos diagnósticos ou alterações de configuração.

    ![Confirmação do encerramento bem-sucedido da habilidade de solução de problemas](/recruit-nextgen/06-add-skills/assets/06-confirm-the-troubleshooting-skill-closes-successfully.png)

## ✅ Missão concluída {#mission-complete}

Missão cumprida, Recruit! Você usou um recurso exclusivo do Microsoft Copilot harness e refinou iterativamente uma habilidade reutilizável para que o agente `Contoso IT Concierge` possa mapear entradas de ferramentas com confiabilidade, recuperar-se de erros de filtro OData, associar opções selecionadas pelo usuário a IDs de itens do SharePoint e capturar requisitos adicionais de dispositivos.

Agora você pode:

✅ **Criar uma habilidade reutilizável de agente**: empacotar instruções focadas e arquivos de apoio para uma tarefa definida.

✅ **Orientar o uso de ferramentas**: mapear entradas da habilidade à ferramenta do SharePoint e tratar erros de filtro OData.

✅ **Validar seleções do usuário**: associar opções de dispositivos selecionadas a IDs de itens do SharePoint e coletar requisitos adicionais.

✅ **Definir resultados confiáveis**: adicionar regras de validação, caminhos de escalonamento e critérios de sucesso que melhorem a consistência.

⏭️ [Avance para **Automatize com fluxos de trabalho**](/pt-br/recruit-nextgen/07-automate-with-workflows/) para começar.

## 🪙 Estimativa de Copilot Credits {#copilot-credits-estimate}

Os **1.000 - 1.800 créditos** exibidos no topo desta missão são uma estimativa de planejamento, não uma cobrança. Veja de onde vem esse intervalo.

O [Guia de Copilot Credits](https://aka.ms/CopilotCredits/LicensingGuide) publica os valores usados, e duas de suas afirmações orientam toda esta missão:

- **Sem créditos para configuração manual.** O trabalho nas guias **Build** e **Monitor** é gratuito; portanto, colar instruções, conectar conhecimento, configurar ferramentas e alterar configurações não custa nada.
- **Preview e Evaluation são cobrados pelas taxas de execução.** As conversas que você executa durante os testes custam o mesmo que as conversas de um usuário real.

Assim, o custo desta missão é basicamente o custo das tarefas do agente executadas em **Preview**. O guia agrupa o uso em execução conforme a quantidade de trabalho envolvida em uma tarefa:

| Cenário do agente | Características da tarefa | Créditos estimados |
| -------------- | ----------------- | ------------ |
| Leve | Poucas fontes, raciocínio leve, uma ou nenhuma saída | 100 - 300 |
| Médio | Muitas fontes, raciocínio estruturado, duas ou mais saídas | 300 - 500 |
| Pesado | Agregação ampla, raciocínio profundo, muitas saídas | 500+ |

Classificamos cada tarefa solicitada nesta missão e somamos os limites inferior e superior de cada faixa. Por isso, a estimativa é um intervalo, e não um único valor.

| O que você executa | Classificação | Créditos estimados |
| ------------ | -------------- | ------------ |
| Carregar pacotes de habilidade e editar instruções | Configuração na guia Build | 0 |
| Primeiro teste de orientação sobre dispositivos, antes de refinar a habilidade | Leve. Uma chamada da ferramenta SharePoint retornando uma lista de dispositivos | 100 - 300 |
| Segundo teste de orientação sobre dispositivos, incluindo a seleção do dispositivo | Médio. Chamada de ferramenta e um resumo estruturado da seleção | 300 - 500 |
| Terceiro teste de orientação sobre dispositivos, incluindo o requisito adicional | Médio. Chamada de ferramenta e um resumo que inclui o requisito extra | 300 - 500 |
| Teste da habilidade de solução de problemas na etapa 6.2 | Médio. Quatro turnos de diagnóstico estruturado e fundamentado em conhecimento | 300 - 500 |
| **Total** | | **1.000 - 1.800** |

Sua posição nesse intervalo depende do trabalho real de cada tarefa. **Ultrapassar** o limite superior é perfeitamente possível: repetir um teste, fazer perguntas extras de acompanhamento ou refazer um laboratório após um erro de configuração adiciona outra tarefa às contadas aqui.

> [!IMPORTANT] Estimativas não são um compromisso
> Esses números aplicam as faixas publicadas no guia às etapas desta missão. Não foram medidos no seu locatário, e tanto as taxas quanto o comportamento do produto podem mudar. Use-os para decidir quanta capacidade de créditos disponibilizar antes de começar, não para prever uma fatura. A [Missão 09](/pt-br/recruit-nextgen/09-understanding-licensing/) explica o que impulsiona o consumo e como monitorá-lo.

## 📚 Recursos táticos {#tactical-resources}

🔗 [Habilidades no Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/skills-overview)

🔗 [Escrever instruções eficazes](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/skills-create#write-effective-skill-instructions)

<analytics-tag section="recruit-nextgen" mission="06-add-skills" />
