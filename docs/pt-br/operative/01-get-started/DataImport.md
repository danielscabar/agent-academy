# Instruções para importação de dados {#data-import-instructions}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos da interface permanecem em inglês e são explicados em português.

Se estiver importando uma das soluções iniciais dos módulos 2 ou posteriores, siga estas instruções para garantir que os dados de exemplo necessários sejam carregados na sua solução.

---

## 🧪 Laboratório 1.2 — Importe os dados de exemplo {#lab-12-import-sample-data}

Neste laboratório, você adicionará dados de exemplo a algumas das tabelas importadas na sua solução inicial.

### Baixe os arquivos para importar {#download-the-files-to-import}

<download-files path="operative/01-get-started/assets/sample-data" label="Baixar dados de exemplo" />

#### Importe os dados de exemplo de Job Role {#import-the-job-role-sample-data}

1. Volte à solução que acabou de importar
1. Selecione o aplicativo baseado em modelo **Hiring Hub** marcando a caixa de seleção no início da linha
1. Selecione o botão **Play** (executar) na parte superior

![Executar aplicativo](/operative/01-get-started/assets/01-playhiringhubapp.png)

    !!! warning
        Talvez seja solicitado que você entre novamente. Faça isso. Depois, você deverá ver o aplicativo Hiring Hub.

1. Selecione **Job Roles** (cargos) na navegação à esquerda
1. Selecione o ícone **More** (mais; três pontos na vertical) na barra de comandos
1. Selecione a **seta para a direita** ao lado de *Import from Excel* (importar do Excel)

    ![Importar do Excel](/operative/01-get-started/assets/import-from-excel.png)

1. Selecione **Import from CSV** (importar de CSV)

    ![Importar de CSV](/operative/01-get-started/assets/import-from-csv.png)

1. Selecione o botão **Choose File** (escolher arquivo), selecione o arquivo **job-roles.csv** que acabou de baixar e selecione **Open** (abrir)
1. Selecione **Next** (avançar)
1. Mantenha a próxima etapa como está e selecione **Review Mapping** (revisar mapeamento)

    ![Revisar mapeamento](/operative/01-get-started/assets/import-from-csv-job-roles.png)

1. Verifique se o mapeamento está correto e selecione **Finish Import** (concluir importação)

    !!! info
        Isso iniciará uma importação e você poderá acompanhar o progresso ou encerrar o processo imediatamente selecionando **Done** (concluído)

1. Selecione **Done** (concluído)

Isso pode demorar um pouco, mas você pode pressionar o botão **Refresh** (atualizar) para verificar se a importação foi concluída com êxito.

![Importação de Job Roles concluída com êxito](/operative/01-get-started/assets/job-roles-import-successful.png)

### Importe os dados de exemplo de Evaluation Criteria {#import-the-evaluation-criteria-sample-data}

1. Selecione **Evaluation Criteria** (critérios de avaliação) na navegação à esquerda
1. Selecione o ícone **More** (mais; três pontos na vertical) na barra de comandos
1. Selecione a **seta para a direita** ao lado de *Import from Excel* (importar do Excel)

    ![Importar do Excel](/operative/01-get-started/assets/import-from-excel.png)

1. Selecione **Import from CSV** (importar de CSV)

    ![Importar de CSV](/operative/01-get-started/assets/import-from-csv.png)

1. Selecione o botão **Choose File** (escolher arquivo), selecione o arquivo **evaluation-criteria.csv** que acabou de baixar e selecione **Open** (abrir)
1. Selecione **Next** (avançar)
1. Mantenha a próxima etapa como está e selecione **Review Mapping** (revisar mapeamento)

    ![Revisar mapeamento](/operative/01-get-started/assets/import-from-csv-evaluation-criteria.png)

1. Agora precisamos trabalhar um pouco mais no mapeamento. Selecione a lupa (ícone 🔎) ao lado do campo Job Role

![Campo Job Role](/operative/01-get-started/assets/01-jobrolemag.png)

1. Verifique se **Job Title** (título do cargo) está selecionado aqui; se não estiver, adicione-o
1. Selecione **OK**

![Campo Job Title](/operative/01-get-started/assets/01-jobtitle.png)

1. Verifique se o restante do mapeamento também está correto e selecione **Finish Import** (concluir importação)

    !!! info
        Isso iniciará outra importação e você poderá acompanhar o progresso ou encerrar o processo imediatamente selecionando **Done** (concluído)

1. Selecione **Done** (concluído)

Isso pode demorar um pouco, mas você pode pressionar o botão **Refresh** (atualizar) para verificar se a importação foi concluída com êxito.

![Importação de Evaluation Criteria concluída com êxito](/operative/01-get-started/assets/evaluation-criteria-import-successful.png)

Volte à sua missão para concluir o laboratório.

---
