# Aula 15: areamobuseskill - Forçar Skills em Área

## 🎯 Objetivo da Aula

Dominar `areamobuseskill` para criar boss mechanics épicos, forçando mobs a usar skills específicas em momentos estratégicos.

**Duração estimada:** 1h 30min  
**Nível:** Avançado  
**Pré-requisito:** Aulas 01-14 completas

---

## 📖 Por Que Isso Importa?

**Controle de skills** = **Boss fights épicos**!

**Mobs com IA padrão:**
- ❌ Skills aleatórias
- ❌ Sem padrões
- ❌ Previsível
- ❌ **Monótono!**

**Skills forçadas:**
- ✅ Padrões de ataque
- ✅ Fases de boss
- ✅ Mechanics desafiadoras
- ✅ **Boss fights memoráveis!**

### Analogia do Mundo Real

```
LUTADOR ALEATÓRIO:          LUTADOR PROFISSIONAL:
┌──────────────────┐       ┌───────────────────────┐
│ Golpes aleatórios│       │ Combo planejado:      │
│ Sem estratégia   │  VS   │ 1. Jab                │
│ Previsível       │       │ 2. Cross              │
│                  │       │ 3. Uppercut           │
│                  │       │ → DEVASTADOR!         │
└──────────────────┘       └───────────────────────┘
```

**areamobuseskill** = Coreografar combos de boss!

---

## 💡 Como Funciona?

### Sintaxe

```javascript
areamobuseskill("mapa", x1, y1, x2, y2, mob_id, skill_id, skill_lv, casttime, cancel, emotion, target);
```

### Parâmetros Explicados

```javascript
areamobuseskill("prontera", 100, 100, 200, 200, 1046, "NPC_FIREATTACK", 5, 3000, 1, e_omg, 0);
                 │          │    │    │    │    │     │                 │  │     │  │      │
                 │          │    │    │    │    │     │                 │  │     │  │      └─ 11. Target (0=self)
                 │          │    │    │    │    │     │                 │  │     │  └─ 10. Emotion
                 │          │    │    │    │    │     │                 │  │     └─ 9. Cancela outras ações
                 │          │    │    │    │    │     │                 │  └─ 8. Cast time (ms)
                 │          │    │    │    │    │     │                 └─ 7. Skill level
                 │          │    │    │    │    │     └─ 6. Skill ID
                 │          │    │    │    │    └─ 5. Mob ID (ou -1 para todos)
                 │          │    │    │    └─ 4. Y2
                 │          │    │    └─ 3. X2
                 │          │    └─ 2. Y1
                 │          └─ 1. X1
                 └─ 0. Mapa
```

**Parâmetros Importantes:**
- **mob_id**: -1 = todos os mobs na área
- **cancel**: 1 = cancela ação atual, 0 = não cancela
- **target**: 0 = self, 1 = current target, 2 = ground

---

## 🎓 Exemplos Progressivos

### Exemplo 1: Básico - Boss com AOE Periódico

**Objetivo:** Boss usa Fireball em área a cada 30 segundos.

```javascript
//═══════════════════════════════════════════════════════════
// BOSS COM AOE TIMED
//═══════════════════════════════════════════════════════════

-	script	AOEBoss	-1,{
end;

OnInit:
	// Spawn inicial
	donpcevent "AOEBoss::OnSpawnBoss";
	end;

OnSpawnBoss:
	// ═══════════════════════════════════════
	// SPAWNAR BOSS
	// ═══════════════════════════════════════
	
	.@gid = monster("prontera", 150, 150, "[AOE] Fire Lord", 1046, 1, "AOEBoss::OnBossDead");
	
	.boss_gid = .@gid;
	.boss_alive = 1;
	
	announce "━━ [BOSS] Fire Lord apareceu! ━━", bc_all | bc_red;
	announce "━━ Cuidado com suas Fireballs! ━━", bc_all | bc_yellow;
	
	// Iniciar timer de AOE
	donpcevent "AOEBoss::OnAOETimer";
	
	end;

OnAOETimer:
	if (!.boss_alive) end;
	
	// ═══════════════════════════════════════
	// AVISO PRÉ-CAST
	// ═══════════════════════════════════════
	
	announce "━━ [BOSS] Preparando FIREBALL em 5 segundos! ━━", bc_map | bc_red;
	
	sleep 5000;
	
	if (!.boss_alive) end;
	
	// ═══════════════════════════════════════
	// FORÇAR SKILL
	// ═══════════════════════════════════════
	
	announce "━━ [BOSS] FIREBALL! ━━", bc_map | bc_red;
	
	// Todos os mobs ID 1046 na área central
	areamobuseskill("prontera", 100, 100, 200, 200, 1046, "NPC_FIREATTACK", 10, 1000, 1, e_an, 0);
	
	// Próximo AOE em 30 segundos
	sleep 30000;
	
	donpcevent "AOEBoss::OnAOETimer";
	
	end;

OnBossDead:
	.boss_alive = 0;
	
	announce "━━ [BOSS] Fire Lord derrotado! ━━", bc_all | bc_green;
	
	.@killer$ = rid2name(killerrid);
	
	if (attachrid(killerrid)) {
		getexp 1000000, 500000;
		getitem 607, 1;
		
		mes "╔════════════════════════════════╗";
		mes "║  ★ BOSS DEFEATED! ★            ║";
		mes "╠════════════════════════════════╣";
		mes "║  EXP: +1,000,000               ║";
		mes "║  Item: Yggdrasil Berry         ║";
		mes "╚════════════════════════════════╝";
		next;
		
		detachrid();
	}
	
	end;
}
```

---

## 🔍 Análise Linha por Linha

```javascript
announce "━━ [BOSS] Preparando FIREBALL em 5 segundos! ━━", bc_map | bc_red;
sleep 5000;
```
**→** **TELEGRAPHING:** Avisar players antes  
**→** Dá tempo para reagir  
**→** Cria tensão e engajamento

```javascript
areamobuseskill("prontera", 100, 100, 200, 200, 1046, "NPC_FIREATTACK", 10, 1000, 1, e_an, 0);
```
**→** **ÁREA:** 100,100 → 200,200  
**→** **Mob ID:** 1046 = apenas Fire Lord  
**→** **Skill:** NPC_FIREATTACK level 10  
**→** **Cast:** 1000ms (1 segundo)  
**→** **Cancel:** 1 = cancela ação atual  
**→** **Emotion:** e_an (angry)

```javascript
sleep 30000;
donpcevent "AOEBoss::OnAOETimer";
```
**→** **LOOP:** Criar padrão repetitivo  
**→** 30s entre cada AOE  
**→** Players aprendem timing

---

### Exemplo 2: Avançado - Boss com Fases e Combos

**Objetivo:** Boss muda padrões de skill conforme HP diminui.

```javascript
//═══════════════════════════════════════════════════════════
// MULTI-PHASE BOSS SYSTEM
//═══════════════════════════════════════════════════════════

-	script	PhaseB Boss	-1,{
end;

OnInit:
	donpcevent "PhaseBoss::OnSpawn";
	end;

OnSpawn:
	.@gid = monster("prontera", 150, 150, "[PHASE] Elemental Lord", 1039, 1, "PhaseBoss::OnBossDead");
	
	.boss_gid = .@gid;
	.boss_alive = 1;
	.current_phase = 1;
	
	announce "╔════════════════════════════════╗", bc_all | bc_red;
	announce "║  ☠️ ELEMENTAL LORD AWAKENS!    ║", bc_all | bc_red;
	announce "╚════════════════════════════════╝", bc_all | bc_red;
	
	// Iniciar phase checker
	donpcevent "PhaseBoss::OnPhaseCheck";
	
	end;

OnPhaseCheck:
	if (!.boss_alive) end;
	
	// ═══════════════════════════════════════
	// CHECK BOSS HP
	// ═══════════════════════════════════════
	
	.@max_hp = getmobdata(.boss_gid, MOB_MAXHP);
	.@current_hp = getmobdata(.boss_gid, MOB_HP);
	.@hp_percent = (.@current_hp * 100) / .@max_hp;
	
	// ═══════════════════════════════════════
	// PHASE TRANSITIONS
	// ═══════════════════════════════════════
	
	if (.@hp_percent > 66 && .current_phase != 1) {
		// Fase 1
		.current_phase = 1;
		donpcevent "PhaseBoss::OnPhase1Start";
		
	} else if (.@hp_percent <= 66 && .@hp_percent > 33 && .current_phase != 2) {
		// Fase 2
		.current_phase = 2;
		donpcevent "PhaseBoss::OnPhase2Start";
		
	} else if (.@hp_percent <= 33 && .current_phase != 3) {
		// Fase 3
		.current_phase = 3;
		donpcevent "PhaseBoss::OnPhase3Start";
	}
	
	// Check a cada 2 segundos
	sleep 2000;
	donpcevent "PhaseBoss::OnPhaseCheck";
	
	end;

OnPhase1Start:
	announce "━━ [PHASE 1] Flame Mode! ━━", bc_map | bc_red;
	
	// Loop de fire skills
	donpcevent "PhaseBoss::OnPhase1Loop";
	end;

OnPhase1Loop:
	if (!.boss_alive || .current_phase != 1) end;
	
	// Fire Attack
	areamobuseskill("prontera", 100, 100, 200, 200, 1039, "NPC_FIREATTACK", 5, 2000, 1, e_an, 0);
	
	sleep 10000;
	donpcevent "PhaseBoss::OnPhase1Loop";
	end;

OnPhase2Start:
	announce "━━ [PHASE 2] Ice & Fire Mode! ━━", bc_map | bc_blue;
	
	donpcevent "PhaseBoss::OnPhase2Loop";
	end;

OnPhase2Loop:
	if (!.boss_alive || .current_phase != 2) end;
	
	// Combo: Fire + Ice
	announce "━━ [COMBO] Fire Attack! ━━", bc_map | bc_red;
	areamobuseskill("prontera", 100, 100, 200, 200, 1039, "NPC_FIREATTACK", 7, 1500, 1, e_an, 0);
	
	sleep 3000;
	
	announce "━━ [COMBO] Ice Attack! ━━", bc_map | bc_blue;
	areamobuseskill("prontera", 100, 100, 200, 200, 1039, "NPC_COLDATTACK", 7, 1500, 1, e_an, 0);
	
	sleep 7000;
	donpcevent "PhaseBoss::OnPhase2Loop";
	end;

OnPhase3Start:
	announce "╔════════════════════════════════╗", bc_map | bc_red;
	announce "║  ⚠️ ENRAGE MODE! ⚠️            ║", bc_map | bc_red;
	announce "╚════════════════════════════════╝", bc_map | bc_red;
	
	donpcevent "PhaseBoss::OnPhase3Loop";
	end;

OnPhase3Loop:
	if (!.boss_alive || .current_phase != 3) end;
	
	// Triple combo rápido
	announce "━━ [ENRAGE] METEOR STORM! ━━", bc_map | bc_red;
	areamobuseskill("prontera", 100, 100, 200, 200, 1039, "NPC_FIREATTACK", 10, 1000, 1, e_omg, 0);
	
	sleep 2000;
	
	areamobuseskill("prontera", 100, 100, 200, 200, 1039, "NPC_COLDATTACK", 10, 1000, 1, e_omg, 0);
	
	sleep 2000;
	
	areamobuseskill("prontera", 100, 100, 200, 200, 1039, "NPC_THUNDERSTORM", 10, 1000, 1, e_omg, 0);
	
	sleep 4000;
	donpcevent "PhaseBoss::OnPhase3Loop";
	end;

OnBossDead:
	.boss_alive = 0;
	
	announce "╔════════════════════════════════╗", bc_all | bc_green;
	announce "║  ✓ ELEMENTAL LORD DEFEATED!    ║", bc_all | bc_green;
	announce "╚════════════════════════════════╝", bc_all | bc_green;
	
	end;
}
```

---

## ⚠️ Erros Comuns e Soluções

### Erro 1: Skill ID Inválido

```javascript
// ✗ PROBLEMA:
areamobuseskill("map", 0, 0, 100, 100, 1002, "FIREBALL", 5, ...);
// Skill name errado!
```

```javascript
// ✓ CORRETO:
// Use nomes corretos do db/constants.conf
areamobuseskill("map", 0, 0, 100, 100, 1002, "NPC_FIREATTACK", 5, ...);
```

---

### Erro 2: Área Muito Pequena

```javascript
// ✗ PROBLEMA:
areamobuseskill("map", 150, 150, 151, 151, 1002, ...);
// Área 1x1 = pode não pegar o mob!
```

```javascript
// ✓ CORRETO:
// Área generosa para garantir
areamobuseskill("map", 100, 100, 200, 200, 1002, ...);
```

---

### Erro 3: Sem Telegraphing

```javascript
// ✗ PROBLEMA:
areamobuseskill(...);  // Skill instantânea sem aviso
```

```javascript
// ✓ CORRETO:
announce "━━ Preparando skill! ━━", bc_map;
sleep 3000;  // Tempo para players reagirem
areamobuseskill(...);
```

---

## 📚 Resumo da Aula

Você aprendeu:

✅ **areamobuseskill** - forçar skills  
✅ **Boss phases** - mudar comportamento por HP  
✅ **Skill combos** - padrões de ataque  
✅ **Telegraphing** - avisar players  
✅ **Emotions** - feedback visual  
✅ **Looping** - padrões repetitivos  

### Checklist de Verificação

- [ ] Sei usar areamobuseskill?
- [ ] Implements telegraphing?
- [ ] Uso emotions?
- [ ] Fases baseadas em HP?

---

## 🔗 Próximos Passos

**Próxima Aula:** [Drops Avançados](aula-16-drop-advanced.md)

Na próxima aula você aprenderá:
- Drop tables complexos
- Conditional drops
- Loot por player

**Prepare-se para:** Sistemas de loot avançados!

---

**[→ Próxima Aula: Drop Advanced](aula-16-drop-advanced.md)**

[← Aula Anterior: mob_idleevent](aula-14-mob-idleevent.md) | [Voltar ao Módulo 8](README.md) | [📚 Índice Geral](../README.md)
