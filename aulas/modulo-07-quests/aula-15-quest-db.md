# Aula 15: Quest Database - Configuração no Servidor

## 🎯 Objetivo da Aula

Dominar a configuração do `quest_db.yml` para definir quests no nível do servidor, organizando hunting targets, time limits e estruturas de dados.

**Duração estimada:** 1h 30min  
**Nível:** Intermediário  
**Pré-requisito:** Aulas 01-14 completas

---

## 📖 Por Que Isso Importa?

O `quest_db.yml` é a **espinha dorsal** do sistema de quests! Sem ele, tracking automático não funciona:

**Sem quest_db:**
- ❌ Sem tracking automático de HUNTING
- ❌ Sem aparecer em Alt+U
- ❌ Tracking manual complexo
- ❌ Mais trabalho

**Com quest_db configurado:**
- ✅ Tracking automático pelo servidor
- ✅ Aparece em Alt+U
- ✅ checkquest + HUNTING funciona
- ✅ TimeLimit automático
- ✅ Sistema profissional!

### Analogia do Mundo Real

```
SEM QUEST_DB:                COM QUEST_DB:
┌────────────────────┐      ┌──────────────────────────┐
│ Tracking manual    │      │ Servidor faz tracking    │
│ Variáveis @kills   │  VS  │ checkquest(ID, HUNTING)  │
│ Mais código        │      │ Automático!              │
│ Mais bugs          │      │ Profissional!            │
└────────────────────┘      └──────────────────────────┘
```

**quest_db.yml** = Fundação do sistema de quests!

---

## 💡 Estrutura do quest_db.yml (rAthena moderno)

```yaml
Header:
  Type: QUEST_DB
  Version: 1

Body:
  - Id: 60000                    # Quest ID (único)
    Title: "Quest Básica"        # Nome da quest (opcional)
    TimeLimit: 3600              # Tempo em segundos (0 = sem limite)
    Targets:                     # Lista de mobs para hunting
      - Mob: PORING              # Nome ou ID do mob
        Count: 20                # Quantidade a matar
      - Mob: DROP                # Segundo mob (opcional)
        Count: 15
      - Mob: POPPING             # Terceiro mob (opcional)
        Count: 10
    Drops:                       # Drops especiais (opcional)
      - Mob: PORING
        Item: Red_Potion
        Rate: 100                # Taxa (100 = 1%)
        Count: 1
```

### Campos Principais

```
CAMPOS DO QUEST_DB:
═══════════════════

Id                → Quest ID (obrigatório, único)
Title             → Nome da quest (opcional)
TimeLimit         → Tempo limite em SEGUNDOS (0 = sem limite)
Targets           → Lista de mobs para hunting
  - Mob           → Nome ou ID do mob
    Count         → Quantidade a matar
Drops             → Drops especiais (opcional)
  - Mob           → Mob que dropa
    Item          → Item que dropa
    Rate          → Taxa de drop
    Count         → Quantidade do item
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Quest de Caça Simples

**Objetivo:** Quest básica com 1 mob.

```yaml
Body:
  # ============================================
  # QUEST BÁSICA: 30 Porings
  # ============================================
  
  - Id: 60001
    Title: "Caçador de Porings"
    TimeLimit: 0                   # Sem limite de tempo
    Targets:
      - Mob: PORING
        Count: 30
```

**Como usar no script:**

```javascript
prontera,150,150,4	script	Quest Simples	4_M_BARBER	{
	mes "[Quest Simples]";
	
	.@status = checkquest(60001);
	
	if (.@status == -1) {
		// Oferecer quest
		setquest 60001;
		mes "^00FF00Quest aceita!^000000";
		close;
	}
	
	if (.@status == 0 || .@status == 1) {
		.@hunt = checkquest(60001, HUNTING);
		
		if (.@hunt == 2) {
			// ✓ Completo!
			getexp 10000, 5000;
			completequest 60001;
			mes "^00FF00Completo!^000000";
		} else {
			mes "Continue caçando!";
			mes "Veja progresso em Alt+U";
		}
		close;
	}
}
```

---

### Exemplo 2: Intermediário - Quest com Múltiplos Mobs

**Objetivo:** Quest com 3 tipos de mobs.

```yaml
Body:
  # ============================================
  # QUEST MULTI-MOB: Caça Variada
  # ============================================
  
  - Id: 60002
    Title: "Caça Variada"
    TimeLimit: 0
    Targets:
      - Mob: PORING
        Count: 20
      - Mob: DROP
        Count: 15
      - Mob: POPPING
        Count: 10
```

**Visual no Client (Alt+U):**

```
[Quest: Caça Variada]
━━━━━━━━━━━━━━━━━━━━
• Poring: 12/20 ○
• Drop: 5/15 ○
• Popping: 0/10 ○
━━━━━━━━━━━━━━━━━━━━
```

---

### Exemplo 3: Avançado - Quest com Time Limit

**Objetivo:** Quest timed com dailiy/weekly.

```yaml
Body:
  # ============================================
  # TIMED QUESTS
  # ============================================
  
  # Quest com 30 minutos
  - Id: 60003
    Title: "Desafio de 30min"
    TimeLimit: 1800                # 30 minutos
    Targets:
      - Mob: PORING
        Count: 50
  
  # Daily Quest (24 horas)
  - Id: 60004
    Title: "Daily Hunt"
    TimeLimit: 86400               # 24 horas
    Targets:
      - Mob: PORING
        Count: 30
  
  # Weekly Quest (7 dias)
  - Id: 60005
    Title: "Weekly Challenge"
    TimeLimit: 604800              # 7 dias
    Targets:
      - Mob: PORING
        Count: 200
      - Mob: DROP
        Count: 150
      - Mob: POPPING
        Count: 100
```

---

## 🔍 Análise Detalhada (TimeLimit)

```yaml
TimeLimit: 1800
```
**→** **IMPORTANTE:** SEMPRE em segundos!  
**→** 1800 segundos = 30 minutos  
**→** Usa checkquest(ID, PLAYTIME) para verificar

```yaml
TimeLimit: 86400
```
**→** 86400 segundos = 24 horas  
**→** **PADRÃO DAILY:** Usa com erasequest + setquest  
**→** Reset automático após 24h

```yaml
TimeLimit: 604800
```
**→** 604800 segundos = 7 dias  
**→** **PADRÃO WEEKLY:** Reset semanal  
**→** Ideal para quests de longo prazo

---

## 📊 Tabela de Conversão de Tempo

| Duração | Segundos | Uso Típico |
|---------|----------|------------|
| **1 minuto** | 60 | Teste rápido |
| **5 minutos** | 300 | Speedrun quest |
| **10 minutos** | 600 | Quest curta |
| **30 minutos** | 1800 | Quest média |
| **1 hora** | 3600 | Quest longa |
| **3 horas** | 10800 | Quest épica |
| **6 horas** | 21600 | Half-day cooldown |
| **12 horas** | 43200 | Twice daily |
| **1 dia (24h)** | 86400 | Daily quest |
| **3 dias** | 259200 | Cooldown médio |
| **7 dias** | 604800 | Weekly quest |
| **30 dias** | 2592000 | Monthly quest |

---

## 🎮 Exemplo Completo: Sistema Organizado

```yaml
# ═══════════════════════════════════════════════════════════
# rAthena Quest Database
# ═══════════════════════════════════════════════════════════

Header:
  Type: QUEST_DB
  Version: 1

Body:
  # ============================================
  # BASIC HUNTING QUESTS (60000-60099)
  # ============================================
  
  - Id: 60000
    Title: "Iniciante: 10 Porings"
    TimeLimit: 0
    Targets:
      - Mob: PORING
        Count: 10
  
  - Id: 60001
    Title: "Básico: 30 Porings"
    TimeLimit: 0
    Targets:
      - Mob: PORING
        Count: 30
  
  - Id: 60002
    Title: "Intermediário: 50 Porings"
    TimeLimit: 0
    Targets:
      - Mob: PORING
        Count: 50
  
  - Id: 60003
    Title: "Avançado: 100 Porings"
    TimeLimit: 0
    Targets:
      - Mob: PORING
        Count: 100
  
  # ============================================
  # MULTI-MOB QUESTS (60100-60199)
  # ============================================
  
  - Id: 60100
    Title: "Duo Hunt"
    TimeLimit: 0
    Targets:
      - Mob: PORING
        Count: 20
      - Mob: DROP
        Count: 20
  
  - Id: 60101
    Title: "Trio Hunt"
    TimeLimit: 0
    Targets:
      - Mob: PORING
        Count: 15
      - Mob: DROP
        Count: 15
      - Mob: POPPING
        Count: 15
  
  - Id: 60102
    Title: "Progressive Hunt"
    TimeLimit: 0
    Targets:
      - Mob: PORING
        Count: 30
      - Mob: DROP
        Count: 40
      - Mob: POPPING
        Count: 50
  
  # ============================================
  # TIMED QUESTS (60200-60299)
  # ============================================
  
  - Id: 60200
    Title: "5 Minutos: 20 Porings"
    TimeLimit: 300                 # 5 minutos
    Targets:
      - Mob: PORING
        Count: 20
  
  - Id: 60201
    Title: "10 Minutos: 30 Porings"
    TimeLimit: 600                 # 10 minutos
    Targets:
      - Mob: PORING
        Count: 30
  
  - Id: 60202
    Title: "30 Minutos: Mix"
    TimeLimit: 1800                # 30 minutos
    Targets:
      - Mob: PORING
        Count: 50
      - Mob: DROP
        Count: 30
  
  - Id: 60203
    Title: "1 Hora: 100 Mobs"
    TimeLimit: 3600                # 1 hora
    Targets:
      - Mob: PORING
        Count: 30
      - Mob: DROP
        Count: 30
      - Mob: POPPING
        Count: 40
  
  # ============================================
  # DAILY QUESTS (60300-60399)
  # ============================================
  
  - Id: 60300
    Title: "Daily Fácil"
    TimeLimit: 86400               # 24 horas
    Targets:
      - Mob: PORING
        Count: 20
  
  - Id: 60301
    Title: "Daily Médio"
    TimeLimit: 86400
    Targets:
      - Mob: DROP
        Count: 30
  
  - Id: 60302
    Title: "Daily Difícil"
    TimeLimit: 86400
    Targets:
      - Mob: PORING
        Count: 20
      - Mob: DROP
        Count: 15
      - Mob: POPPING
        Count: 15
  
  # ============================================
  # WEEKLY QUESTS (60400-60499)
  # ============================================
  
  - Id: 60400
    Title: "Weekly Básica"
    TimeLimit: 604800              # 7 dias
    Targets:
      - Mob: PORING
        Count: 100
  
  - Id: 60401
    Title: "Weekly Intermediária"
    TimeLimit: 604800
    Targets:
      - Mob: PORING
        Count: 50
      - Mob: DROP
        Count: 50
      - Mob: POPPING
        Count: 50
  
  - Id: 60402
    Title: "Weekly Avançada"
    TimeLimit: 604800
    Targets:
      - Mob: PORING
        Count: 60
      - Mob: DROP
        Count: 70
      - Mob: POPPING
        Count: 70
  
  # ============================================
  # QUEST CHAINS (60500-60599)
  # ============================================
  
  - Id: 60500
    Title: "Capítulo 1: O Começo"
    TimeLimit: 0
    Targets:
      - Mob: PORING
        Count: 10
  
  - Id: 60501
    Title: "Capítulo 2: O Desafio"
    TimeLimit: 0
    Targets:
      - Mob: DROP
        Count: 20
  
  - Id: 60502
    Title: "Capítulo 3: O Final"
    TimeLimit: 0
    Targets:
      - Mob: POPPING
        Count: 30
  
  # ============================================
  # PARTY QUESTS (60600-60699)
  # ============================================
  
  - Id: 60600
    Title: "Party Hunt: 100 Porings"
    TimeLimit: 0
    Targets:
      - Mob: PORING
        Count: 100
  
  - Id: 60601
    Title: "Party Hunt: Mix"
    TimeLimit: 0
    Targets:
      - Mob: PORING
        Count: 50
      - Mob: DROP
        Count: 50
      - Mob: POPPING
        Count: 50
  
  # ============================================
  # SPECIAL QUESTS (60800-60899)
  # ============================================
  
  - Id: 60800
    Title: "Boss Rush"
    TimeLimit: 3600
    Targets:
      - Mob: BAPHOMET_
        Count: 10
  
  - Id: 60801
    Title: "Speedrun"
    TimeLimit: 300
    Targets:
      - Mob: PORING
        Count: 50
  
  - Id: 60802
    Title: "Endurance"
    TimeLimit: 0
    Targets:
      - Mob: PORING
        Count: 1000
```

---

## 🔍 Análise de Organização

```yaml
# BASIC HUNTING QUESTS (60000-60099)
```
**→** **BOA PRÁTICA:** Organizar por ranges de IDs  
**→** Facilita manutenção  
**→** Documentação clara

```yaml
Title: "Daily Fácil"
```
**→** **IMPORTANTE:** Title é opcional mas recomendado  
**→** Aparece no client (Alt+U)  
**→** Facilita debug

```yaml
TimeLimit: 86400               # 24 horas
```
**→** **COMENTÁRIOS:** Sempre adicionar!  
**→** Facilita entender valores  
**→** Evita erros de conversão

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: IDs Duplicados

```yaml
# ✗ PROBLEMA:
- Id: 60000
  Targets:
    - Mob: PORING
      Count: 10

- Id: 60000  # Duplicado!
  Targets:
    - Mob: DROP
      Count: 10
```

```yaml
# ✓ CORRETO:
- Id: 60000
  Targets:
    - Mob: PORING
      Count: 10

- Id: 60001  # ID único
  Targets:
    - Mob: DROP
      Count: 10
```

---

### Erro 2: TimeLimit Errado

```yaml
# ✗ PROBLEMA:
TimeLimit: 30  # Pensa que é 30 min, mas é 30 SEGUNDOS!
```

```yaml
# ✓ CORRETO:
TimeLimit: 1800  # 30 minutos = 1800 segundos
# Sempre comentar para clareza
```

---

### Erro 3: Mob Name Inválido

```yaml
# ✗ PROBLEMA:
Targets:
  - Mob: Poring  # Nome errado (case-sensitive!)
    Count: 10
```

```yaml
# ✓ CORRETO:
Targets:
  - Mob: PORING  # Nome correto (UPPERCASE)
    Count: 10
# Ou usar ID do mob:
Targets:
  - Mob: 1002    # ID do Poring
    Count: 10
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Básico - 5 Quests Simples

**Objetivo:** Configurar quest_db básico

**Requisitos:**
- 5 quests de caça
- IDs organizados (60000-60004)
- Comentários claros
- Sem time limit

---

### Desafio 2: Intermediário - Daily/Weekly System

**Objetivo:** Sistema de repeatable

**Requisitos:**
- 3 dailies (60100-60102)
- 2 weeklies (60110-60111)
- TimeLimit correto
- Títulos descritivos

---

### Desafio 3: Avançado - Sistema Completo

**Objetivo:** quest_db profissional

**Requisitos:**
- 50+ quests
- 5+ categorias
- Organização por ranges
- Comentários completos
- Timed + Repeatable + Chains

---

## 📚 Resumo da Aula

Você aprendeu:

✅ Estrutura do **quest_db.yml**  
✅ Campo **TimeLimit** (em segundos)  
✅ **Targets** para hunting  
✅ Organização por **ranges de IDs**  
✅ Conversão de tempo  
✅ Mob names vs IDs  
✅ Comentários e documentação  
✅ Best practices de organização  

### Checklist de Verificação

- [ ] Entendo quest_db.yml?
- [ ] Sei configurar TimeLimit?
- [ ] IDs únicos e organizados?
- [ ] Uso Mob names corretos?
- [ ] Adiciono comentários?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Notifications - Sistema de Avisos](aula-16-notifications.md)

Na próxima aula você aprenderá:
- announce para quests
- dispbottom para progresso
- questinfo icons
- Sistemas de notificação
- UI feedback

**Prepare-se para:** Criar feedback visual rico!

---

**[→ Próxima Aula: Notifications](aula-16-notifications.md)**

[← Aula Anterior: Repeatable Quests](aula-14-repeatable.md) | [Voltar ao Módulo 7](README.md) | [📚 Índice Geral](../README.md)
