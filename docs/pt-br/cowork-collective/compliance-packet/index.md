---
tags:
  - compliance
  - finance
  - document-generation
difficulty: 1
time: 25
description: >-
  Use o Copilot Cowork para transformar quatro documentos de conformidade em um
  pacote completo de auditoria com análise de lacunas e resumo executivo.
section: cowork-collective
badge: /cowork-collective/assets/AuditAce-badge.png
products:
  - microsoft-365-copilot
  - copilot-cowork
  - excel
  - outlook
  - word
industries:
  - financial-services
created-date: 2026-04-06
last-edited-date: 2026-10-21
---
# 🔒 O pacote de conformidade {#🔒-the-compliance-packet}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos reais da interface são mantidos em inglês e explicados em português.

<mission-meta />

<!-- markdownlint-disable-next-line MD033 -->
<p align="center"><img src="/cowork-collective/assets/AuditAce-badge.png" alt="Distintivo Audit Ace" width="220" /></p>

**Boas-vindas, agente.** Sua missão — se decidir aceitá-la — é a **Operation By the Book**.

A Zava Financial Services receberá um auditor externo em duas semanas. Você tem quatro documentos internos: dois arquivos de políticas, um registro de riscos com constatações em aberto e uma lista de verificação de auditoria. Você precisa de um pacote completo de auditoria com resumo executivo, análise de lacunas e carta de apresentação ao auditor, além de um email de briefing redigido e pronto para revisar e enviar.

Normalmente, isso exige um dia inteiro de trabalho. Aqui, basta um prompt e um envio deliberado.

## 🔍 O problema {#the-problem}

A preparação de conformidade envolve muitos documentos e referências cruzadas. Você precisa conciliar informações de vários arquivos, escrever para diferentes públicos e produzir saídas em formatos específicos sem introduzir erros que um auditor identificará.

## 📋 O que você vai produzir {#what-youll-produce}

Ao final desta missão, o Copilot Cowork terá criado:

- ✅ Um **resumo executivo** (Word) sintetizando a situação de conformidade da Zava nos quatro arquivos de origem
- ✅ Uma **análise de lacunas** (Excel) mapeando as constatações em aberto do registro de riscos aos itens da lista de auditoria, ordenadas por nível de risco
- ✅ Uma **carta de apresentação ao auditor** (Word) endereçada à Hartwell & Associates e assinada pela liderança
- ✅ Um **email de briefing para a liderança**, redigido, revisado por você e enviado pelo Outlook com sua aprovação

## ⚙️ Pré-requisitos {#prerequisites}

- Licença ativa do **Microsoft 365 Copilot** atribuída à sua conta corporativa ou escolar
- **Serviços do Microsoft 365**: acesso ao Word, Excel e Outlook para o pacote de auditoria e o email de briefing
- **Cobrança e acesso ao Cowork**: cobrança baseada em uso habilitada e uma política de gastos que cubra sua conta e selecione **Cowork**
- **Um modelo permitido pela organização**: a Anthropic é opcional; modelos permitidos de outros fornecedores também podem ser usados
- Os quatro arquivos de exemplo da pasta `/assets/sample-files` deste laboratório baixados no dispositivo

> [!NOTE]
> O Cowork para contas corporativas ou escolares está em disponibilidade geral. Esta missão não exige inscrição no Frontier. Conclua os [pré-requisitos compartilhados de acesso e cobrança](/pt-br/cowork-collective/#access-and-billing), incluindo a lista de preparação do administrador, antes de começar.
>
> Antes de começar, abra e leia rapidamente os quatro arquivos de exemplo para saber com o que o Copilot Cowork trabalhará.

## 🎯 O cenário {#the-scenario}

Você é analista de conformidade da **Zava Financial Services**, uma empresa de serviços financeiros de médio porte sediada em Chicago. Uma auditoria externa da **Hartwell & Associates LLP** está agendada para **14 a 18 de outubro de 2026**, cobrindo controles ISO 27001 e SOC 2 Type II. Seu CISO (diretor de segurança da informação) precisa de um pacote completo de auditoria pronto para revisão da liderança até o fim da semana. Você tem quatro documentos internos que descrevem a situação atual de conformidade da Zava. Seu trabalho: transformá-los em um pacote de auditoria profissional em uma única sessão do Copilot Cowork para apresentar à liderança.

## 📁 Arquivos do laboratório {#lab-assets}

Esta missão fornece os quatro documentos de origem.

<download-files path="cowork-collective/compliance-packet/assets/sample-files" label="Baixar arquivos do laboratório (em inglês)" />

| Arquivo | Conteúdo |
|------|------------------|
| `data-retention-policy.docx` | Política de retenção de dados da Zava, versão 2.3, cobrindo cronogramas de retenção e procedimentos de preservação legal |
| `access-control-policy.docx` | Política de controle de acesso da Zava, versão 3.1, cobrindo IAM, MFA e acesso privilegiado |
| `zava-risk-register.csv` | 12 constatações de risco em aberto/parciais (R-001 a R-012), cada uma com Risk Level, Owner, Status e observações de remediação |
| `zava-audit-checklist.csv` | 15 itens de auditoria mapeados a controles ISO 27001 e SOC 2, cada um com Readiness Status (Ready / In Progress / Not Ready) |

## 🧪 Laboratório 1.1 — Abra o Copilot Cowork e anexe seus arquivos {#lab-1-1}

Um hábito que vale desenvolver desde cedo: **anexe os arquivos antes de enviar sua primeira mensagem**. Arquivos anexados no início ficam disponíveis em todas as etapas da conversa. Arquivos adicionados depois só se aplicam a partir daquele ponto.

1. Abra o [Microsoft Copilot](https://copilot.cloud.microsoft) com sua conta corporativa ou escolar
1. Selecione **Cowork** no seletor superior ao lado de **Chat** (conversa)

    ![Selecionar Cowork](/cowork-collective/compliance-packet/assets/select-cowork.png)

1. Antes de digitar qualquer coisa, anexe os quatro arquivos de exemplo:
   - Selecione **Upload images and files** (carregar imagens e arquivos) para carregar do dispositivo, OU
   - Selecione **Attach cloud files** (anexar arquivos da nuvem) se você já os moveu para o OneDrive ou SharePoint

    ![Carregar arquivos](/cowork-collective/compliance-packet/assets/add-files.png)

> [!NOTE]
> A captura mostra um layout de navegação anterior. Se o Cowork não aparecer ou você vir uma solicitação de acesso, peça ao administrador para verificar a [lista de preparação do administrador](/pt-br/cowork-collective/#admin-readiness), não a inscrição no Frontier.

## 🧪 Laboratório 1.2 — Envie o prompt {#lab-1-2}

Com os quatro arquivos anexados, descreva o trabalho completo em uma mensagem. Diga ao Copilot Cowork o que você quer e deixe que ele descubra como fazer.

1. Copie e cole o seguinte prompt e envie:

```text
Sou analista de conformidade na Zava Financial Services e estou preparando uma auditoria externa da Hartwell & Associates LLP, agendada para 14 a 18 de outubro de 2026. A auditoria cobre ISO 27001 e SOC 2 Type II. Meu CISO precisa de um pacote completo de auditoria pronto para revisão da liderança até o fim da semana.

Anexei quatro documentos que descrevem nossa situação atual de conformidade.
Use-os como sua única fonte da verdade — não adicione constatações, responsáveis ou detalhes de políticas que não estejam nos arquivos anexados.

Produza três documentos e um rascunho de email:

1. RESUMO EXECUTIVO (Word, salvar como: zava-audit-executive-summary.docx)
   Público: CISO e alta administração. Tom: direto e profissional, sem alarmismo.
   Inclua:
   - Avaliação geral da situação de conformidade com base nos arquivos anexados
   - As constatações em aberto de maior risco com seus Risk IDs reais do registro
   - Distribuição da preparação para auditoria por quantidade de cada status na lista
   - Os domínios de controle com maior exposição
   - Um plano de ação priorizado de duas semanas

2. ANÁLISE DE LACUNAS (Excel, salvar como: zava-gap-analysis.xlsx)
   Mapeie cada constatação em aberto ou parcial do Risk Register ao item correspondente
   da lista de auditoria. Inclua estas colunas:
   Risk ID | Risk Description | Risk Level | Related Audit Checklist Item |
   Audit Readiness Status | Gap Summary | Recommended Action Before Audit | Owner
   Ordene por Risk Level decrescente (Critical primeiro).
   Adicione uma linha de resumo no final com as contagens por nível de risco.

3. CARTA DE APRESENTAÇÃO AO AUDITOR (Word, salvar como: zava-audit-cover-letter.docx)
   Endereçada a: Hartwell & Associates LLP, Attention: Lead Auditor
   Assinada por: Dana Olufsen (CCO) e Priya Nair (VP Information Security)
   Inclua:
   - Apresentação formal do pacote de auditoria anexo
   - Confirmação do escopo (ISO 27001 + SOC 2 Type II, 14 a 18 de outubro de 2026)
   - Reconhecimento de que certos itens de remediação estão em andamento,
     com detalhes no resumo executivo
   Formato: carta comercial formal, data de hoje, encerramento: "Respectfully submitted"

4. EMAIL DE BRIEFING PARA A LIDERANÇA
   Assunto: Audit Package Ready for Review — October 14 Engagement
   Inclua:
   - Referência à data de auditoria de 14 de outubro e à Hartwell & Associates
   - As 3 lacunas de conformidade mais urgentes que exigem atenção executiva
     (cite os Risk IDs reais do registro)
   - Uma observação de que o resumo executivo completo está anexado
   - Uma solicitação de chamada de alinhamento de 30 minutos nesta semana
   Tom: conciso — no máximo 3 parágrafos curtos

```

![Prompt](/cowork-collective/compliance-packet/assets/send-prompt.png)

> [!TIP]
> A frase “Use-os como sua única fonte da verdade — não adicione constatações ou responsáveis que não estejam nos arquivos anexados” é importante. É a instrução que impede o Copilot Cowork de recorrer a conteúdo genérico de conformidade por associação de padrões. Use esse padrão sempre que a precisão for inegociável.

## 🧪 Laboratório 1.3 — Observe o painel lateral e revise os documentos {#lab-1-3}

Após enviar, abra o **painel lateral** e observe a seção **Progress** (progresso) ser atualizada em tempo real. Você verá as habilidades ativadas pelo Copilot Cowork como marcadores na seção **Skills** (habilidades).

Conforme o Copilot Cowork concluir cada documento, ele os mostrará na pasta Outputs (saídas).

![Saídas](/cowork-collective/compliance-packet/assets/details-panel-shown.png)

1. Clique na saída **Executive Summary** (resumo executivo) para abrir uma prévia diretamente no Copilot Cowork e revisar. Compare com os arquivos de origem e confirme:

    - Ela faz referência a Risk IDs específicos (R-001 a R-012)?
    - As contagens de preparação estão corretas?
    - Os números de versão das políticas estão corretos? (Data Retention v2.3, Access Control v3.1)

    ![Resumo executivo](/cowork-collective/compliance-packet/assets/exec-summary-doc.png)

1. Abra a saída **Gap Analysis** (análise de lacunas) para visualizar e revisar diretamente no Copilot Cowork. Compare com os arquivos de origem e confirme:

    - Todas as constatações do registro de riscos estão representadas?
    - Ela está ordenada como Critical → High → Medium?
    - Os responsáveis de cada linha estão corretos? (Confira no registro de riscos)
    - A linha de resumo no final mostra as contagens corretas por nível de risco?

    ![Análise de lacunas](/cowork-collective/compliance-packet/assets/gap-analysis-doc.png)

1. Abra a saída **Cover Letter** (carta de apresentação) para visualizar e revisar diretamente no Copilot Cowork. Compare com os arquivos de origem e confirme:

    - Destinatário correto (Hartwell & Associates LLP)
    - Ambos os signatários presentes (Dana Olufsen e Priya Nair)
    - Datas corretas da auditoria (14 a 18 de outubro de 2026)
    - Formato de carta comercial formal com a data de hoje

    ![Carta de apresentação](/cowork-collective/compliance-packet/assets/cover-letter-doc.png)

> [!NOTE]
> Se algo estiver errado, corrija na mesma conversa, sem recomeçar. Use uma correção direcionada como: `"Falta R-012 na análise de lacunas. Adicione-o mapeado ao item #7 da lista de auditoria, Risk Level High"` O Copilot Cowork atualizará o arquivo e mostrará a versão revisada.

## 🧪 Laboratório 1.4 — Revise e aprove o email {#lab-1-4}

Após concluir os três documentos, o Copilot Cowork apresentará o rascunho do email de briefing para a liderança para sua revisão.

1. Leia o email com cuidado antes de fazer qualquer outra coisa:

    - Os **Risk IDs** citados correspondem às constatações de maior gravidade do registro?
    - O **tom** é conciso, profissional e sem alarmismo?
    - A **chamada para ação** está clara (uma chamada de alinhamento de 30 minutos nesta semana)?
    - Ele menciona a **data correta da auditoria** (14 de outubro)?

1. Se o email estiver correto, digite o seguinte prompt pedindo ao Copilot Cowork para enviá-lo:

    ```text
    Você pode enviar este email e os arquivos para <insira seu email aqui>
    ```

    > [!NOTE]
    > Se algo precisar mudar, selecione **Cancel** (cancelar) e diga ao Copilot Cowork o que corrigir

1. O Copilot Cowork redigirá um novo email na própria conversa com os arquivos anexados, para você revisar antes de enviar. Revise e pressione **Send** (enviar)

    ![Revisar email](/cowork-collective/compliance-packet/assets/send-email-card.png)

    > [!WARNING]
    > Ao pressionar **Send**, o email será enviado da sua conta do Outlook para esses destinatários. Para testar, instrua o Copilot Cowork a enviar o email para você mesmo para ver a saída e verificar o envio.

1. Você receberá uma confirmação no Copilot Cowork de que o email foi enviado

    ![Confirmação do email](/cowork-collective/compliance-packet/assets/email-sent.png)

1. Confira seu email e revise a mensagem enviada. Para fins de IA responsável, ela inclui a assinatura **Sent by Copilot Cowork** (enviado pelo Copilot Cowork). Também inclui todos os anexos e marca o email como de alta importância.

    ![Email](/cowork-collective/compliance-packet/assets/email.png)

## 🏆 Missão cumprida {#mission-accomplished}

**A Operation By the Book está concluída.** Quatro entregáveis de auditoria a partir de uma conversa do Copilot Cowork.

O que você viu em ação:

✅ **Saída fundamentada**: o Copilot Cowork citou Risk IDs reais, versões reais de políticas e partes nomeadas nos arquivos.

✅ **Um prompt, vários documentos**: você descreveu o trabalho uma vez. O Copilot Cowork cuidou da coerência entre documentos.

✅ **Você aprova antes de qualquer envio**: o email não foi enviado até você lê-lo, verificar os Risk IDs, confirmar os destinatários e autorizar.

✅ **Corrija no lugar, não reinicie**: se algo estivesse errado, uma mensagem direcionada corrigia sem gerar tudo de novo.

## 🏅 Solicite seu distintivo {#claim-your-badge}

Parabéns, agente — missão cumprida! Se quiser receber seu distintivo por concluir esta missão, envie sua solicitação:

[Formulário de solicitação (em inglês)](https://aka.ms/cowork-collective/compliance-packet/form)

Após a análise, você receberá um email da Global AI Community com instruções para resgatar seu distintivo.

## 📚 Conteúdo relacionado {#related-content}

- 📖 [Visão geral do Copilot Cowork — Microsoft Learn (em inglês)](https://learn.microsoft.com/copilot/microsoft-365/cowork/)
- 📖 [Gerenciar acesso, modelos e cobrança do Cowork (em inglês)](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-admin-governance)

<!-- markdownlint-disable-next-line MD033 -->
<analytics-tag section="cowork-collective" mission="compliance-packet" />
