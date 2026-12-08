---
prev:
  text: 'Power Platform CLI MCP'
  link: '/pt-br/special-ops/pac-cli-mcp'
aside: false
created-date: 2026-02-20
last-edited-date: 2026-02-20
---
# 🎯 Plano estratégico de melhoria da governança do locatário da Power Platform {#power-platform-tenant-governance-strategic-improvement-plan}

> [!NOTE]
> As capturas de tela e os arquivos de apoio continuam em inglês. Os rótulos reais da interface permanecem em inglês e são explicados em português.

## 1. 📊 Avaliação da configuração atual do locatário {#1-current-tenant-configuration-assessment}

### Visão geral dos ambientes {#environment-overview}

Seu locatário mostra uma **organização focada em desenvolvimento** com:

- **16 ambientes no total** (1 Default, 2 Production, 3 Developer, 10 Sandbox)
- **Vários ambientes de usuários**, sugerindo uma comunidade ativa de desenvolvimento
- **Abordagem mista de governança**, com algumas restrições já aplicadas

### Análise das configurações atuais em relação às boas práticas {#current-settings-analysis-against-best-practices}

#### ✅ **Configurações positivas** {#positive-configurations}

- **Ambientes de desenvolvedor restritos** (`disableDeveloperEnvironmentCreationByNonAdminUsers: true`)
- **Compartilhamento com todos desabilitado** no Power Apps (`disableShareWithEveryone: true`)
- **App Insights habilitado** (`enableCanvasAppInsights: true`)
- **Feedback do Copilot desabilitado** (consideração de privacidade)
- **Criação por convidados desabilitada** (`enableGuestsToMake: false`)

#### ⚠️ **Áreas de preocupação** {#areas-of-concern}

- **Ambientes de avaliação sem restrição** - Qualquer pessoa pode criá-los
- **Criação geral de ambientes aberta** - Não administradores podem criar ambientes
- **Alocação de capacidade sem restrição** - Administradores de ambiente podem alocar capacidade
- **Compartilhamento permissivo de conexões** - Usuários podem compartilhar conexões amplamente
- **Criação de portais sem restrição** - Não administradores podem criar sites do Power Pages
- **Transparência limitada de relatórios** - Relatórios do locatário não habilitados para administradores de ambiente

---

## 2. 📋 Recomendações priorizadas de atualização de configurações {#2-prioritized-settings-update-recommendations}

### 🔴 **Prioridade CRÍTICA** (implementar em até 2 semanas) {#critical-priority-implement-within-2-weeks}

#### Segurança e controle de acesso {#security-access-control}

| Configuração | Atual | Recomendado | Nível de risco |
|---------|---------|-------------|------------|
| `disableTrialEnvironmentCreationByNonAdminUsers` | `false` | `true` | **Alto** |
| `disableEnvironmentCreationByNonAdminUsers` | `false` | `true` | **Alto** |
| `disableCapacityAllocationByEnvironmentAdmins` | `false` | `true` | **Médio** |
| `disablePortalsCreationByNonAdminUsers` | `false` | `true` | **Médio** |

### 🟠 **Prioridade ALTA** (implementar em 4 a 6 semanas) {#high-priority-implement-within-4-6-weeks}

#### Governança e monitoramento aprimorados {#enhanced-governance-monitoring}

| Configuração | Atual | Recomendado | Nível de risco |
|---------|---------|-------------|------------|
| `enableTenantCapacityReportForEnvironmentAdmins` | `false` | `true` | **Médio** |
| `enableTenantLicensingReportForEnvironmentAdmins` | `false` | `true` | **Médio** |
| `enableDefaultEnvironmentRouting` | `false` | `true` | **Baixo** |
| `disableConnectionSharingWithEveryone` | `false` | `true` | **Médio** |

### 🟡 **Prioridade MÉDIA** (implementar em 8 a 12 semanas) {#medium-priority-implement-within-8-12-weeks}

#### Gerenciamento de políticas e conformidade {#policy-management-compliance}

| Configuração | Atual | Recomendado | Nível de risco |
|---------|---------|-------------|------------|
| `enableDesktopFlowDataPolicyManagement` | `false` | `true` | **Baixo** |
| `disableBillingPolicyCreationByNonAdminUsers` | `false` | `true` | **Baixo** |
| `enableDeleteDisabledUserInAllEnvironments` | `false` | `true` | **Baixo** |

### 🟢 **Prioridade BAIXA** (implementar em 3 a 6 meses) {#low-priority-implement-within-3-6-months}

#### Experiência do usuário e análise {#user-experience-analytics}

| Configuração | Atual | Recomendado | Nível de risco |
|---------|---------|-------------|------------|
| `enableTenantSummaryReportForEnvironmentAdmins` | `false` | `true` | **Muito baixo** |
| `disableUnusedLicenseAssignment` | `false` | `true` | **Muito baixo** |

---

## 3. 🗓️ Roteiro de implementação em fases {#3-phased-implementation-roadmap}

### **Fase 1: fundamentos de segurança** (semanas 1–2) 🔴 {#phase-1-security-foundation-weeks-1-2}

**Objetivo**: estabelecer controles básicos de segurança

**Etapas de implementação**:

1. **Semana 1**: restrições de criação de ambientes
1. **Semana 2**: controles de criação de portais e alocação de capacidade

**Comunicação com as partes interessadas**:

- Notificação por e-mail 1 semana antes da implementação
- Anúncio no centro de administração
- Atualização da documentação interna de governança

### **Fase 2: monitoramento aprimorado** (semanas 3–6) 🟠 {#phase-2-enhanced-monitoring-weeks-3-6}

**Objetivo**: melhorar a visibilidade e os recursos de governança

**Etapas de implementação**:

1. **Semanas 3–4**: habilitar relatórios para administradores de ambiente
1. **Semanas 5–6**: implementar restrições de compartilhamento de conexões e roteamento padrão

**Comunicação com as partes interessadas**:

- Sessões de treinamento para administradores de ambiente
- Documentação atualizada de acesso a relatórios

### **Fase 3: otimização de políticas** (semanas 7–12) 🟡 {#phase-3-policy-optimization-weeks-7-12}

**Objetivo**: implementar gerenciamento avançado de políticas

**Etapas de implementação**:

1. **Semanas 7–9**: gerenciamento de políticas de dados de fluxos da área de trabalho
1. **Semanas 10–12**: restrições de políticas de cobrança e gerenciamento de usuários

### **Fase 4: análise e otimização** (semanas 13–24) 🟢 {#phase-4-analytics-optimization-weeks-13-24}

**Objetivo**: refinar a experiência do usuário e o gerenciamento de recursos

---

## 4. 🔧 Comandos específicos da CLI para implementação {#4-specific-cli-commands-for-implementation}

### **Comandos da fase 1** (crítica - semanas 1–2) {#phase-1-commands-critical-week-1-2}

```powershell
# Restrict trial environment creation
pac admin update-tenant-settings --setting-name "disableTrialEnvironmentCreationByNonAdminUsers" --setting-value "true"

# Restrict general environment creation
pac admin update-tenant-settings --setting-name "disableEnvironmentCreationByNonAdminUsers" --setting-value "true"

# Restrict capacity allocation by environment admins
pac admin update-tenant-settings --setting-name "disableCapacityAllocationByEnvironmentAdmins" --setting-value "true"

# Restrict portal creation by non-admins
pac admin update-tenant-settings --setting-name "disablePortalsCreationByNonAdminUsers" --setting-value "true"
```

### **Comandos da fase 2** (alta - semanas 3–6) {#phase-2-commands-high-week-3-6}

```powershell
# Enable capacity reporting for environment admins
pac admin update-tenant-settings --setting-name "powerPlatform.licensing.enableTenantCapacityReportForEnvironmentAdmins" --setting-value "true"

# Enable licensing reporting for environment admins
pac admin update-tenant-settings --setting-name "powerPlatform.licensing.enableTenantLicensingReportForEnvironmentAdmins" --setting-value "true"

# Enable default environment routing
pac admin update-tenant-settings --setting-name "powerPlatform.governance.enableDefaultEnvironmentRouting" --setting-value "true"

# Disable connection sharing with everyone
pac admin update-tenant-settings --setting-name "powerPlatform.powerApps.disableConnectionSharingWithEveryone" --setting-value "true"
```

### **Comandos da fase 3** (média - semanas 7–12) {#phase-3-commands-medium-week-7-12}

```powershell
# Enable desktop flow data policy management
pac admin update-tenant-settings --setting-name "powerPlatform.governance.policy.enableDesktopFlowDataPolicyManagement" --setting-value "true"

# Disable billing policy creation by non-admins
pac admin update-tenant-settings --setting-name "powerPlatform.licensing.disableBillingPolicyCreationByNonAdminUsers" --setting-value "true"

# Enable delete disabled users in all environments
pac admin update-tenant-settings --setting-name "powerPlatform.userManagementSettings.enableDeleteDisabledUserInAllEnvironments" --setting-value "true"
```

### **Comandos de verificação** {#verification-commands}

```powershell
# Export current settings for comparison
pac admin list-tenant-settings --settings-file "tenant-settings-$(Get-Date -Format 'yyyy-MM-dd').json"

# List all environments to monitor changes
pac admin list

# Check specific environment details
pac env list
```

---

## 5. 📈 Pontos-chave de monitoramento após a implementação {#5-key-monitoring-points-post-implementation}

### **Monitoramento imediato** (primeiros 30 dias) {#immediate-monitoring-first-30-days}

- **Solicitações de criação de ambientes**: acompanhe chamados de suporte para acesso a ambientes
- **Feedback dos usuários**: monitore chamados ao suporte e reclamações
- **Carga de trabalho administrativa**: acompanhe o tempo gasto no provisionamento de ambientes
- **Métricas de conformidade**: monitore a adesão às novas políticas

### **Monitoramento contínuo** (mensal) {#ongoing-monitoring-monthly}

- **Utilização de recursos**: consumo de capacidade nos ambientes
- **Uso de licenças**: acompanhe atribuições de licenças não utilizadas
- **Incidentes de segurança**: monitore tentativas de acesso não autorizado
- **Violações de políticas**: acompanhe a conformidade com políticas de dados

### **Revisões trimestrais** {#quarterly-reviews}

- **Eficácia da governança**: avalie o impacto das políticas na produtividade
- **Otimização de custos**: analise a eficiência de capacidade e licenciamento
- **Satisfação dos usuários**: pesquise criadores e administradores de ambiente
- **Ajustes de políticas**: revise e refine configurações com base nos padrões de uso

### **Comandos recomendados de monitoramento** {#recommended-monitoring-commands}

```powershell
# Monthly capacity review
pac admin list --type "Production" 
pac admin list --type "Sandbox"

# Quarterly settings audit
pac admin list-tenant-settings --settings-file "quarterly-audit-$(Get-Date -Format 'yyyy-MM-dd').json"

# Environment utilization tracking
pac env list --filter "dev"
```

---

## 🎯 Métricas de sucesso e KPIs {#success-metrics-kpis}

### **Métricas de segurança** {#security-metrics}

- Redução da criação não autorizada de ambientes: **meta >95%**
- Diminuição de incidentes de segurança: **meta de redução de 50% em 6 meses**
- Melhoria da pontuação de conformidade: **meta >90% de adesão às políticas**

### **Métricas de governança** {#governance-metrics}

- Eficiência da supervisão administrativa: **meta de redução de 30% na sobrecarga administrativa**
- Gerenciamento do ciclo de vida de ambientes: **meta de atendimento de solicitações de ambiente em <2 dias**
- Otimização de recursos: **meta de melhoria de 20% na utilização de capacidade**

### **Métricas de experiência do usuário** {#user-experience-metrics}

- Manutenção da produtividade dos desenvolvedores: **meta sem queda significativa**
- Volume de chamados de suporte: **meta de aumento <10% durante a transição**
- Pontuação de satisfação dos usuários: **meta >4,0/5,0 após 6 meses**

---

## ⚠️ Avaliação e mitigação de riscos {#risk-assessment-mitigation}

### **Itens de alto risco** {#high-risk-items}

1. **Resistência dos usuários** - Ofereça treinamento e comunicação clara
1. **Impacto na produtividade** - Implemente implantação gradual com ciclos de feedback
1. **Sobrecarga administrativa** - Garanta equipe adequada e automação de processos

### **Itens de médio risco** {#medium-risk-items}

1. **Dependências de ambientes legados** - Audite e documente os ambientes existentes
1. **Impactos nas integrações** - Teste as alterações primeiro em ambientes de desenvolvimento

### **Estratégias de mitigação** {#mitigation-strategies}

- **Programa piloto**: teste primeiro com um pequeno grupo de usuários
- **Plano de reversão**: documente procedimentos de reversão para cada configuração
- **Plano de comunicação**: abordagem multicanal para manter as partes interessadas informadas
- **Programa de treinamento**: treinamento abrangente para administradores e usuários avançados

---

## 📋 Lista de verificação da implementação {#implementation-checklist}

### **Antes da implementação** {#pre-implementation}

- [ ] Exportar as configurações atuais do locatário para backup
- [ ] Documentar dependências dos ambientes existentes
- [ ] Notificar as partes interessadas sobre as próximas alterações
- [ ] Preparar procedimentos de reversão
- [ ] Agendar sessões de treinamento

### **Fase 1: fundamentos de segurança** {#phase-1-security-foundation}

- [ ] Atualizar configurações de criação de ambientes de avaliação
- [ ] Atualizar configurações gerais de criação de ambientes
- [ ] Atualizar configurações de alocação de capacidade
- [ ] Atualizar configurações de criação de portais
- [ ] Verificar alterações e monitorar o impacto

### **Fase 2: monitoramento aprimorado** {#phase-2-enhanced-monitoring}

- [ ] Habilitar relatórios de capacidade do locatário
- [ ] Habilitar relatórios de licenciamento do locatário
- [ ] Habilitar roteamento de ambiente padrão
- [ ] Atualizar configurações de compartilhamento de conexões
- [ ] Treinar administradores de ambiente nos novos relatórios

### **Fase 3: otimização de políticas** {#phase-3-policy-optimization}

- [ ] Habilitar gerenciamento de políticas de dados de fluxos da área de trabalho
- [ ] Atualizar configurações de criação de políticas de cobrança
- [ ] Habilitar configurações de gerenciamento de usuários
- [ ] Revisar e ajustar políticas com base no feedback

### **Fase 4: análise e otimização** {#phase-4-analytics-optimization}

- [ ] Habilitar relatórios de resumo do locatário
- [ ] Configurar gerenciamento de atribuição de licenças não utilizadas
- [ ] Realizar revisão trimestral de todas as configurações
- [ ] Otimizar com base em padrões de uso e feedback

---

## 📚 Recursos adicionais {#additional-resources}

### **Documentação da Microsoft** {#microsoft-documentation}

- [Administração da Power Platform (em inglês)](https://docs.microsoft.com/power-platform/admin/)
- [Referência da Power Platform CLI (em inglês)](https://docs.microsoft.com/power-platform/developer/cli/introduction)
- [Referência de configurações do locatário (em inglês)](https://docs.microsoft.com/power-platform/admin/tenant-settings)

### **Guias de boas práticas** {#best-practices-guides}

- [Estrutura de governança da Power Platform (em inglês)](https://docs.microsoft.com/power-platform/guidance/adoption/governance)
- [Estratégia de ambientes (em inglês)](https://docs.microsoft.com/power-platform/guidance/adoption/environment-strategy)
- [Segurança e conformidade (em inglês)](https://docs.microsoft.com/power-platform/admin/security/)

### **Recursos de treinamento** {#training-resources}

- [Roteiro de aprendizagem de administração da Power Platform (em inglês)](https://docs.microsoft.com/learn/paths/power-plat-administrator/)
- [Treinamento da Power Platform CLI (em inglês)](https://docs.microsoft.com/learn/modules/power-platform-cli/)

---

*Este plano estratégico prepara seu locatário da Power Platform para governança de nível corporativo, mantendo a produtividade dos desenvolvedores e a satisfação dos usuários. A abordagem em fases garante interrupção mínima enquanto melhora sistematicamente a segurança, a conformidade e a eficiência operacional.*
