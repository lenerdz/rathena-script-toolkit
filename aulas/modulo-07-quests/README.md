# Módulo 05: Sistema de Quests

## Visão Geral

Dominar o sistema de quests do rAthena, desde quests simples até chains complexas com múltiplas etapas e recompensas.

**Duração Total**: 28-32 horas  
**Nível**: Intermediário-Avançado  
**Pré-requisito**: Módulos 1, 2, 3 e 4 completos

---

## Objetivos

- Criar quests com múltiplas etapas
- Usar questinfo e quest log
- Implementar quest chains
- Criar sistemas de tracking
- Trabalhar com quest timers
- Integrar quests com outros sistemas
- Criar quests épicas complexas

---

## Estrutura do Módulo (22 Aulas)

### Bloco 1: Fundamentos de Quests (Aulas 1-6)
1. [Introdução a Quests](aula-01-introducao-quests.md) - Conceitos básicos
2. [Variáveis de Quest](aula-02-variaveis-quest.md) - Armazenamento de progresso
3. [Quest Log Básico](aula-03-quest-log.md) - setquest, completequest
4. [questinfo e Indicadores](aula-04-questinfo.md) - Marcadores visuais
5. [checkquest Avançado](aula-05-checkquest.md) - Verificações complexas
6. [Primeira Quest Completa](aula-06-primeira-quest.md) - Projeto prático

### Bloco 2: Quests Multi-Etapas (Aulas 7-12)
7. [Quests com Etapas](aula-07-multi-etapas.md) - Progressão linear
8. [Quests Ramificadas](aula-08-ramificadas.md) - Múltiplos caminhos
9. [Quest Chains](aula-09-quest-chains.md) - Séries de quests
10. [Requisitos Complexos](aula-10-requisitos.md) - Condições avançadas
11. [Recompensas Dinâmicas](aula-11-recompensas.md) - Rewards variados
12. [Projeto: Quest Chain](aula-12-projeto-chain.md) - Chain completa

### Bloco 3: Sistemas Avançados (Aulas 13-17)
13. [Quest Timers](aula-13-timers.md) - Limite de tempo
14. [Daily/Weekly Quests](aula-14-daily-weekly.md) - Quests repetíveis
15. [Quest Tracking System](aula-15-tracking.md) - Acompanhamento
16. [Quest Achievements](aula-16-achievements.md) - Conquistas
17. [Quest Database](aula-17-database.md) - Organização

### Bloco 4: Integração e Projeto (Aulas 18-22)
18. [Quests + Eventos](aula-18-quests-eventos.md) - Integração com eventos
19. [Quests + Instances](aula-19-quests-instances.md) - Quests em instâncias
20. [Sistema de Reputação](aula-20-reputacao.md) - Fações e reputação
21. [Quest Editor/Manager](aula-21-manager.md) - Ferramentas de gestão
22. [Projeto Final](aula-22-projeto-final.md) - Quest épica completa

---

## Projeto Integrado

**"A Saga dos Cinco Reinos"** - Quest épica incluindo:
- 5 quest chains principais
- 20+ quests individuais
- Sistema de reputação com 3 facções
- Recompensas progressivas
- Multiple endings
- Achievement system
- Daily/Weekly repetíveis
- Integração com instâncias

---

## Conceitos-Chave

### Quest Variables
```javascript
#quest_status = 0;  // Não iniciada
#quest_status = 1;  // Em progresso
#quest_status = 2;  // Completa
```

### Quest Log
```javascript
setquest <quest_id>;           // Adicionar quest
completequest <quest_id>;      // Completar quest
erasequest <quest_id>;         // Remover quest
checkquest(<quest_id>);        // Verificar status
```

### Quest Info
```javascript
questinfo <quest_id>, <icon>;
questinfo_refresh;
```

---

[→ Começar: Aula 1](aula-01-introducao-quests.md) | [← Voltar](../README.md)
