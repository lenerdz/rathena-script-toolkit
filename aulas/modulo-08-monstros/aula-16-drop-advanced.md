# Aula 16: Drops Avançados - Loot Tables Inteligentes

## 🎯 Objetivo da Aula

Dominar técnicas avançadas de drop management: loot condicional, drops por rank, sistemas de luck e economia balanceada.

**Duração estimada:** 2h  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-15 completas

---

## 📖 Por Que Isso Importa?

**Loot inteligente** = **Engagement** e **Economia saudável**!

**Drops simples:**
- ❌ Todos ganham igual
- ❌ Sem recompensa por skill
- ❌ Economia inflacionada
- ❌ **Monótono!**

**Drops avançados:**
- ✅ Rewards por performance
- ✅ Sistema de luck
- ✅ Economia balanceada
- ✅ **Motivação constante!**

### Analogia do Mundo Real

```
LOTERIA FIXA:               LOTERIA INTELIGENTE:
┌──────────────────┐       ┌───────────────────────┐
│ Todos pagam R$5  │       │ Bilhetes VIP (R$10)   │
│ Todos ganham     │  VS   │ → Mais chances        │
│ igual            │       │ Bilhetes normais      │
│                  │       │ → Chances padrão      │
│ Sem estratégia   │       │ → RECOMPENSA SKILL!   │
└──────────────────┘       └───────────────────────┘
```

**Drops avançados** = Premiar esforço e estratégia!

---

## 💡 Técnicas de Drop Avançado

```
TÉCNICAS:
═════════

1. CONDITIONAL DROPS
   • Por level do player
   • Por classe
   • Por party size

2. PERFORMANCE DROPS
   • Por damage dealt
   • Por tempo de kill
   • Por combo chains

3. LUCK SYSTEM
   • Stat LUK influencia
   • Itens de luck
   • Buffs de luck

4. PITY SYSTEM
   • Garantir drop após N kills
   • Anti-frustração

5. LOOT SHARING
   • Party distribution
   • Fair share algorithm
```

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Drop Condicional por Performance

**Objetivo:** Recompensar kills rápidos com drops melhores.

```javascript
//═══════════════════════════════════════════════════════════
// PERFORMANCE-BASED DROP SYSTEM
//═══════════════════════════════════════════════════════════

-	script	PerformanceDrops	-1,{
end;

OnInit:
	// Spawn boss com tracking
	donpcevent "PerformanceDrops::OnSpawnBoss";
	end;

OnSpawnBoss:
	.@gid = monster("prontera", 150, 150, "[TIMED] Speed Boss", 1046, 1, "PerformanceDrops::OnBossDead");
	
	.boss_gid = .@gid;
	.boss_alive = 1;
	.boss_spawn_time = gettimetick(2);
	
	announce "━━ [TIMED] Speed Boss spawnado! ━━", bc_all | bc_yellow;
	announce "━━ Mate rápido para melhores drops! ━━", bc_all | bc_yellow;
	
	end;

OnBossDead:
	.boss_alive = 0;
	
	// ═══════════════════════════════════════
	// CALCULAR TEMPO DE KILL
	// ═══════════════════════════════════════
	
	.@kill_time = gettimetick(2) - .boss_spawn_time;
	.@killer$ = rid2name(killerrid);
	
	announce "━━ " + .@killer$ + " derrotou em " + .@kill_time + "s! ━━", bc_all | bc_green;
	
	if (!attachrid(killerrid)) end;
	
	// ═══════════════════════════════════════
	// DROPS POR RANK DE TEMPO
	// ═══════════════════════════════════════
	
	if (.@kill_time <= 30) {
		// ═══════════════════════════════════════
		// RANK S: < 30 segundos
		// ═══════════════════════════════════════
		
		mes "╔════════════════════════════════╗";
		mes "║  ★★★ RANK S! ★★★               ║";
		mes "╠════════════════════════════════╣";
		mes "║  Tempo: " + .@kill_time + " segundos            ║";
		mes "║  Drop: LENDÁRIO                ║";
		mes "╚════════════════════════════════╝";
		next;
		
		getexp 1000000, 500000;
		getitem 607, 3;  // 3 Yggdrasil Berry
		getitem 512, 100;
		Zeny += 100000;
		
		announce "━━ " + .@killer$ + " ganhou RANK S! ━━", bc_all | bc_red;
		
	} else if (.@kill_time <= 60) {
		// ═══════════════════════════════════════
		// RANK A: 30-60 segundos
		// ═══════════════════════════════════════
		
		mes "╔════════════════════════════════╗";
		mes "║  ★★ RANK A! ★★                 ║";
		mes "╠════════════════════════════════╣";
		mes "║  Tempo: " + .@kill_time + " segundos            ║";
		mes "║  Drop: ÉPICO                   ║";
		mes "╚════════════════════════════════╝";
		next;
		
		getexp 500000, 250000;
		getitem 607, 1;
		getitem 512, 50;
		Zeny += 50000;
		
		announce "━━ " + .@killer$ + " ganhou RANK A! ━━", bc_all | bc_blue;
		
	} else if (.@kill_time <= 120) {
		// ═══════════════════════════════════════
		// RANK B: 60-120 segundos
		// ═══════════════════════════════════════
		
		mes "╔════════════════════════════════╗";
		mes "║  ★ RANK B!                     ║";
		mes "╠════════════════════════════════╣";
		mes "║  Tempo: " + .@kill_time + " segundos            ║";
		mes "║  Drop: RARO                    ║";
		mes "╚════════════════════════════════╝";
		next;
		
		getexp 250000, 125000;
		getitem 512, 25;
		Zeny += 25000;
		
	} else {
		// ═══════════════════════════════════════
		// RANK C: > 120 segundos
		// ═══════════════════════════════════════
		
		mes "╔════════════════════════════════╗";
		mes "║  RANK C                        ║";
		mes "╠════════════════════════════════╣";
		mes "║  Tempo: " + .@kill_time + " segundos            ║";
		mes "║  Drop: COMUM                   ║";
		mes "╚════════════════════════════════╝";
		next;
		
		getexp 100000, 50000;
		getitem 512, 10;
		Zeny += 10000;
	}
	
	detachrid();
	
	// Respawn em 5 minutos
	sleep 300000;
	donpcevent "PerformanceDrops::OnSpawnBoss";
	
	end;
}
```

---

## 🔍 Análise Linha por Linha

```javascript
.boss_spawn_time = gettimetick(2);
```
**→** **TRACKING:** Registrar tempo de spawn  
**→** `gettimetick(2)` = Unix timestamp  
**→** Usado para calcular tempo de kill

```javascript
.@kill_time = gettimetick(2) - .boss_spawn_time;
```
**→** **PERFORMANCE:** Tempo decorrido  
**→** Diferença entre spawn e morte  
**→** Base para ranking

```javascript
if (.@kill_time <= 30) {
	getitem 607, 3;  // Rewards épicos
```
**→** **TIERED REWARDS:** Escala por performance  
**→** Quanto mais rápido, melhor o drop  
**→** Motiva players a melhorarem

---

### Exemplo 2: Sistema de Luck e Pity

**Objetivo:** Sistema que considera LUK stat e garante drops após N kills.

```javascript
//═══════════════════════════════════════════════════════════
// LUCK + PITY SYSTEM
//═══════════════════════════════════════════════════════════

-	script	LuckPitySystem	-1,{
end;

OnInit:
	// Spawn mobs
	monster "prontera", 0, 0, "Lucky Mob", 1002, 20, "LuckPitySystem::OnMobKilled";
	end;

OnMobKilled:
	.@killer$ = rid2name(killerrid);
	
	if (!attachrid(killerrid)) end;
	
	// ═══════════════════════════════════════
	// TRACKING DE KILLS SEM DROP RARO
	// ═══════════════════════════════════════
	
	if (#kills_without_rare == 0) {
		#kills_without_rare = 0;
	}
	
	#kills_without_rare++;
	#total_mob_kills++;
	
	// ═══════════════════════════════════════
	// CALCULAR CHANCE DE DROP
	// ═══════════════════════════════════════
	
	// Base chance: 1%
	.@base_chance = 100;
	
	// ═══════════════════════════════════════
	// BONUS POR LUK
	// ═══════════════════════════════════════
	
	.@player_luk = readparam(bLuk);
	.@luk_bonus = (.@player_luk / 10);  // +1% por 10 LUK
	
	// ═══════════════════════════════════════
	// PITY BONUS (após 50 kills sem rare)
	// ═══════════════════════════════════════
	
	.@pity_bonus = 0;
	
	if (#kills_without_rare >= 50) {
		.@pity_bonus = (#kills_without_rare - 50) * 2;  // +2% por kill extra
		
		// Cap em 50%
		if (.@pity_bonus > 5000) {
			.@pity_bonus = 5000;
		}
	}
	
	// ═══════════════════════════════════════
	// CHANCE FINAL
	// ═══════════════════════════════════════
	
	.@final_chance = .@base_chance + .@luk_bonus + .@pity_bonus;
	
	// ═══════════════════════════════════════
	// ROLL
	// ═══════════════════════════════════════
	
	.@roll = rand(1, 10000);
	
	if (.@roll <= .@final_chance) {
		// ═══════════════════════════════════════
		// RARE DROP!
		// ═══════════════════════════════════════
		
		getitem 607, 1;  // Yggdrasil Berry
		
		mes "╔════════════════════════════════╗";
		mes "║  ✨ RARE DROP! ✨              ║";
		mes "╠════════════════════════════════╣";
		mes "║  Item: Yggdrasil Berry         ║";
		mes "║  Chance: " + (.@final_chance / 100) + "%                   ║";
		mes "║  LUK Bonus: +" + .@luk_bonus + "%             ║";
		
		if (.@pity_bonus > 0) {
			mes "║  Pity Bonus: +" + (.@pity_bonus / 100) + "%           ║";
		}
		
		mes "╚════════════════════════════════╝";
		next;
		
		announce "━━ " + .@killer$ + " dropou um item RARO! ━━", bc_all | bc_yellow;
		
		// Reset pity counter
		#kills_without_rare = 0;
		
	} else {
		// ═══════════════════════════════════════
		// NO DROP - SHOW STATS
		// ═══════════════════════════════════════
		
		if (#kills_without_rare >= 50) {
			dispbottom "Kills sem rare: " + #kills_without_rare + " (Pity: +" + (.@pity_bonus / 100) + "%)";
		}
	}
	
	// ═══════════════════════════════════════
	// GUARANTEED DROP (pity cap)
	// ═══════════════════════════════════════
	
	if (#kills_without_rare >= 100) {
		getitem 607, 1;
		
		mes "╔════════════════════════════════╗";
		mes "║  🎁 PITY DROP GUARANTEED! 🎁   ║";
		mes "╠════════════════════════════════╣";
		mes "║  Você matou 100 mobs sem drop  ║";
		mes "║  Drop garantido!               ║";
		mes "╚════════════════════════════════╝";
		next;
		
		announce "━━ " + .@killer$ + " ganhou PITY DROP! ━━", bc_all | bc_blue;
		
		#kills_without_rare = 0;
	}
	
	detachrid();
	end;
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Não Resetar Pity Counter

```javascript
// ✗ PROBLEMA:
if (.@roll <= .@chance) {
	getitem 607, 1;
	// Não reseta #kills_without_rare!
}
```

```javascript
// ✓ CORRETO:
if (.@roll <= .@chance) {
	getitem 607, 1;
	#kills_without_rare = 0;  // Reset!
}
```

---

### Erro 2: Pity Sem Cap

```javascript
// ✗ PROBLEMA:
.@pity = #kills * 10;
// Pode chegar a 1000%+ = sempre dropa!
```

```javascript
// ✓ CORRETO:
.@pity = #kills * 10;
if (.@pity > 5000) .@pity = 5000;  // Cap em 50%
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **Performance-based drops** - rewards por tempo  
✅ **Luck system** - LUK influencia drops  
✅ **Pity system** - anti-frustração  
✅ **Tiered rewards** - ranks S/A/B/C  
✅ **Tracking** - variáveis permanentes  
✅ **Guaranteed drops** - após N kills  

### Checklist de Verificação

- [ ] Sistema de ranks implementado?
- [ ] LUK influencia drops?
- [ ] Pity system funciona?
- [ ] Caps implementados?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Spawn Patterns](aula-17-spawn-patterns.md)

Na próxima aula você aprenderá:
- Padrões de spawn avançados
- Waves dinâmicas
- Spawn inteligente

**Prepare-se para:** Spawn systems épicos!

---

**[→ Próxima Aula: Spawn Patterns](aula-17-spawn-patterns.md)**

[← Aula Anterior: areamobuseskill](aula-15-areamobuseskill.md) | [Voltar ao Módulo 8](README.md) | [📚 Índice Geral](../README.md)
