# Aula 09: Boss Announcements - Comunicação Épica

## 🎯 Objetivo da Aula

Dominar sistemas avançados de anúncios para bosses: countdowns, broadcasts épicos e comunicação profissional com players.

**Duração estimada:** 1h 30min  
**Nível:** Intermediário-Avançado  
**Pré-requisito:** Aulas 01-08 completas

---

## 📖 Por Que Isso Importa?

**Comunicação** = **Hype** e **Engajamento**!

**Anúncios fracos:**
- ❌ Players não sabem
- ❌ Sem hype
- ❌ Boss morre sozinho
- ❌ **Desperdício de content!**

**Anúncios épicos:**
- ✅ Hype máximo
- ✅ Players se mobilizam
- ✅ Comunidade engajada
- ✅ **Experiência memorável!**

### Analogia do Mundo Real

```
SEM ANÚNCIOS:               COM ANÚNCIOS:
┌──────────────────┐       ┌───────────────────────┐
│ Show começa      │       │ "Show em 5min!"       │
│ Plateia vazia    │  VS   │ "3... 2... 1..."      │
│                  │       │ "COMEÇA AGORA!"       │
│ Desperdício      │       │ Plateia LOTADA!       │
└──────────────────┘       └───────────────────────┘
```

**Announcements** = Marketing interno do servidor!

---

## 💡 Tipos de Anúncios

```
HIERARQUIA DE ANÚNCIOS:
═══════════════════════

bc_all:      Todos os players (server-wide)
bc_map:      Apenas no mapa
bc_area:     Área específica
bc_self:     Apenas o player

CORES:
bc_blue:     Informativo
bc_green:    Sucesso
bc_yellow:   Atenção
bc_red:      Urgente/Épico
```

### Padrões Profissionais

```
COUNTDOWN:
══════════
5min → bc_yellow
3min → bc_yellow
1min → bc_yellow
30s  → bc_red
10s  → bc_red
5s   → bc_red
"NOW!" → bc_red

SPAWN:
══════
Frame com ═══ → bc_red
Boss name
Map
Rewards preview

DEATH:
══════
Frame com ═══ → bc_green
Killer name
Kill time
Rewards
```

---

## 🎓 Exemplo Completo: Sistema de Anúncios Avançado

```javascript
//═══════════════════════════════════════════════════════════
// ADVANCED ANNOUNCEMENT SYSTEM
//═══════════════════════════════════════════════════════════

-	script	BossAnnouncementSystem	-1,{
end;

OnCountdownStart:
	// ═══════════════════════════════════════
	// COUNTDOWN DE 5 MINUTOS
	// ═══════════════════════════════════════
	
	.@boss_name$ = "[BOSS] Epic Dragon";
	.@map$ = "prontera";
	
	// 5 minutos
	announce "╔════════════════════════════════╗", bc_all | bc_yellow;
	announce "║  ⚠️ BOSS SPAWN EM 5 MINUTOS!   ║", bc_all | bc_yellow;
	announce "║  " + .@boss_name$, bc_all | bc_yellow;
	announce "║  Prepare-se!                   ║", bc_all | bc_yellow;
	announce "╚════════════════════════════════╝", bc_all | bc_yellow;
	
	sleep 120000;  // 2min
	
	// 3 minutos
	announce "━━ " + .@boss_name$ + " em 3 minutos! ━━", bc_all | bc_yellow;
	
	sleep 120000;  // 2min
	
	// 1 minuto
	announce "━━ " + .@boss_name$ + " em 1 MINUTO! ━━", bc_all | bc_red;
	
	sleep 30000;  // 30s
	
	// 30 segundos
	announce "━━ " + .@boss_name$ + " em 30 SEGUNDOS! ━━", bc_all | bc_red;
	
	sleep 20000;  // 20s
	
	// 10 segundos
	announce "━━ " + .@boss_name$ + " em 10 SEGUNDOS! ━━", bc_all | bc_red;
	
	sleep 5000;  // 5s
	
	// Countdown final
	announce "5...", bc_all | bc_red;
	sleep 1000;
	announce "4...", bc_all | bc_red;
	sleep 1000;
	announce "3...", bc_all | bc_red;
	sleep 1000;
	announce "2...", bc_all | bc_red;
	sleep 1000;
	announce "1...", bc_all | bc_red;
	sleep 1000;
	
	// ═══════════════════════════════════════
	// SPAWN!
	// ═══════════════════════════════════════
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
	announce "★★★ BOSS SPAWN NOW! ★★★", bc_all | bc_red;
	announce .@boss_name$ + " @ " + .@map$, bc_all | bc_red;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
	
	monster .@map$, 150, 150, .@boss_name$, 1046, 1, "BossAnnouncementSystem::OnBossDead";
	
	end;

OnBossDead:
	.@killer$ = rid2name(killerrid);
	
	// ═══════════════════════════════════════
	// ANÚNCIO DE VITÓRIA ÉPICO
	// ═══════════════════════════════════════
	
	announce "╔════════════════════════════════╗", bc_all | bc_green;
	announce "║                                ║", bc_all | bc_green;
	announce "║  ✓ BOSS DEFEATED!              ║", bc_all | bc_green;
	announce "║                                ║", bc_all | bc_green;
	announce "║  Hero: " + .@killer$, bc_all | bc_green;
	announce "║                                ║", bc_all | bc_green;
	announce "╚════════════════════════════════╝", bc_all | bc_green;
	
	// Rewards
	if (attachrid(killerrid)) {
		getexp 1000000, 500000;
		
		mes "★★★ BOSS REWARD! ★★★";
		mes "+1,000,000 EXP!";
		next;
		
		detachrid();
	}
	
	end;
}

// NPC para iniciar countdown
prontera,150,150,4	script	Boss Countdown	4_M_SAGE_C	{
	if (getgmlevel() < 90) {
		mes "Acesso restrito!";
		close;
	}
	
	mes "[Boss Countdown]";
	mes "Iniciar countdown de 5min?";
	next;
	
	if (select("Sim:Não") == 2) {
		mes "Ok!";
		close;
	}
	
	mes "Iniciando countdown...";
	close2;
	
	donpcevent "BossAnnouncementSystem::OnCountdownStart";
	end;
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Countdown Sem sleep

```javascript
// ✗ PROBLEMA:
announce "5min";
announce "3min";
announce "1min";
// Tudo de uma vez!
```

```javascript
// ✓ CORRETO:
announce "5min";
sleep 120000;
announce "3min";
sleep 120000;
announce "1min";
```

---

### Erro 2: Anúncios Sem Contexto

```javascript
// ✗ PROBLEMA:
announce "Spawn!", bc_all;
// O que spawnow?
```

```javascript
// ✓ CORRETO:
announce "[BOSS] Dragon @ prontera", bc_all;
```

---

### Erro 3: Cores Erradas

```javascript
// ✗ PROBLEMA:
announce "BOSS MORREU!", bc_all | bc_red;
// Vermelho = urgência, não sucesso!
```

```javascript
// ✓ CORRETO:
announce "BOSS MORREU!", bc_all | bc_green;
// Verde = sucesso!
```

---

## 🎮 Exercícios Práticos

### Desafio 1: Countdown Básico

**Objetivo:** Countdown de 3 minutos

**Requisitos:**
- 3min → 1min → 30s → spawn
- Cores apropriadas

---

### Desafio 2: Múltiplos Anúncios

**Objetivo:** Sistema rico de comunicação

**Requisitos:**
- Pre-spawn (5min)
- Spawn
- Status updates
- Death announcement

---

### Desafio 3: Broadcast Personalizado

**Objetivo:** Anúncios por player

**Requisitos:**
- bc_area para próximos
- bc_all para todos
- Mensagens customizadas

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Countdown systems**  
✅ **bc_all/map/area/self**  
✅ **Cores** apropriadas  
✅ **sleep** para timing  
✅ **Frames** épicos (╔═══╗)  
✅ **Comunicação clara**  

### Checklist de Verificação

- [ ] Countdowns funcionam?
- [ ] Cores apropriadas?
- [ ] Timing correto?
- [ ] Comunicação clara?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Multi-Boss Systems](aula-10-multi-boss.md)

Na próxima aula você aprenderá:
- Gerenciar múltiplos bosses
- Load balancing
- Sistemas escaláveis

**Prepare-se para:** Gerenciar múltiplos bosses!

---

**[→ Próxima Aula: Multi-Boss](aula-10-multi-boss.md)**

[← Aula Anterior: MVP Mechanics](aula-08-mvp.md) | [Voltar ao Módulo 8](README.md) | [📚 Índice Geral](../README.md)
