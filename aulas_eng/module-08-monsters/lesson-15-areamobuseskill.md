# Lesson 15: areamobuseskill - Force Skills in Area

## 🎯 Lesson Objective

Master `areamobuseskill` to create epic boss mechanics, forcing mobs to use specific skills at strategic moments.

**Estimated duration:** 1h 30min  
**Level:** Advanced  
**Prerequisite:** Lessons 01-14 completed

---

## 📖 Why Does This Matter?

**Skill control** = **Epic boss fights**!

**Mobs with standard AI:**
- ❌ Random skills
- ❌ No patterns
- ❌ Predictable
- ❌ **Monotonous!**

**Forced skills:**
- ✅ Attack patterns
- ✅ Boss phases
- ✅ Challenging mechanics
- ✅ **Memorable boss fights!**

### Real-World Analogy

```
RANDOM FIGHTER:            PROFESSIONAL FIGHTER:
┌──────────────────┐       ┌───────────────────────┐
│ Random punches   │       │ Planned combo:        │
│ No strategy      │  VS   │ 1. Jab                │
│ Predictable      │       │ 2. Cross              │
│                  │       │ 3. Uppercut           │
│                  │       │ → DEVASTATING!        │
└──────────────────┘       └───────────────────────┘
```

**areamobuseskill** = Choreograph boss combos!

---

## 💡 How It Works?

### Syntax

```javascript
areamobuseskill("map", x1, y1, x2, y2, mob_id, skill_id, skill_lv, casttime, cancel, emotion, target);
```

### Parameters Explained

```javascript
areamobuseskill("prontera", 100, 100, 200, 200, 1046, "NPC_FIREATTACK", 5, 3000, 1, e_omg, 0);
                 │          │    │    │    │    │     │                 │  │     │  │      │
                 │          │    │    │    │    │     │                 │  │     │  │      └─ 11. Target (0=self)
                 │          │    │    │    │    │     │                 │  │     │  └─ 10. Emotion
                 │          │    │    │    │    │     │                 │  │     └─ 9. Cancel other actions
                 │          │    │    │    │    │     │                 │  └─ 8. Cast time (ms)
                 │          │    │    │    │    │     │                 └─ 7. Skill level
                 │          │    │    │    │    │     └─ 6. Skill ID
                 │          │    │    │    │    └─ 5. Mob ID (or -1 for all)
                 │          │    │    │    └─ 4. Y2
                 │          │    │    └─ 3. X2
                 │          │    └─ 2. Y1
                 │          └─ 1. X1
                 └─ 0. Map
```

**Important Parameters:**
- **mob_id**: -1 = all mobs in area
- **cancel**: 1 = cancel current action, 0 = don't cancel
- **target**: 0 = self, 1 = current target, 2 = ground

---

## 🎓 Progressive Examples

### Example 1: Basic - Boss with Periodic AOE

**Objective:** Boss uses Fireball in area every 30 seconds.

```javascript
//═══════════════════════════════════════════════════════════
// BOSS WITH TIMED AOE
//═══════════════════════════════════════════════════════════

-	script	AOEBoss	-1,{
end;

OnInit:
	// Initial spawn
	donpcevent "AOEBoss::OnSpawnBoss";
	end;

OnSpawnBoss:
	// ═══════════════════════════════════════
	// SPAWN BOSS
	// ═══════════════════════════════════════
	
	.@gid = monster("prontera", 150, 150, "[AOE] Fire Lord", 1046, 1, "AOEBoss::OnBossDead");
	
	.boss_gid = .@gid;
	.boss_alive = 1;
	
	announce "━━ [BOSS] Fire Lord appeared! ━━", bc_all | bc_red;
	announce "━━ Beware of his Fireballs! ━━", bc_all | bc_yellow;
	
	// Start AOE timer
	donpcevent "AOEBoss::OnAOETimer";
	
	end;

OnAOETimer:
	if (!.boss_alive) end;
	
	// ═══════════════════════════════════════
	// PRE-CAST WARNING
	// ═══════════════════════════════════════
	
	announce "━━ [BOSS] Preparing FIREBALL in 5 seconds! ━━", bc_map | bc_red;
	
	sleep 5000;
	
	if (!.boss_alive) end;
	
	// ═══════════════════════════════════════
	// FORCE SKILL
	// ═══════════════════════════════════════
	
	announce "━━ [BOSS] FIREBALL! ━━", bc_map | bc_red;
	
	// All mobs ID 1046 in central area
	areamobuseskill("prontera", 100, 100, 200, 200, 1046, "NPC_FIREATTACK", 10, 1000, 1, e_an, 0);
	
	// Next AOE in 30 seconds
	sleep 30000;
	
	donpcevent "AOEBoss::OnAOETimer";
	
	end;

OnBossDead:
	.boss_alive = 0;
	
	announce "━━ [BOSS] Fire Lord defeated! ━━", bc_all | bc_green;
	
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

## 🔍 Line-by-Line Analysis

```javascript
announce "━━ [BOSS] Preparing FIREBALL in 5 seconds! ━━", bc_map | bc_red;
sleep 5000;
```
**→** **TELEGRAPHING:** Warn players beforehand  
**→** Gives time to react  
**→** Creates tension and engagement

```javascript
areamobuseskill("prontera", 100, 100, 200, 200, 1046, "NPC_FIREATTACK", 10, 1000, 1, e_an, 0);
```
**→** **AREA:** 100,100 → 200,200  
**→** **Mob ID:** 1046 = only Fire Lord  
**→** **Skill:** NPC_FIREATTACK level 10  
**→** **Cast:** 1000ms (1 second)  
**→** **Cancel:** 1 = cancel current action  
**→** **Emotion:** e_an (angry)

```javascript
sleep 30000;
donpcevent "AOEBoss::OnAOETimer";
```
**→** **LOOP:** Create repetitive pattern  
**→** 30s between each AOE  
**→** Players learn timing

---

### Example 2: Advanced - Boss with Phases and Combos

**Objective:** Boss changes skill patterns as HP decreases.

```javascript
//═══════════════════════════════════════════════════════════
// MULTI-PHASE BOSS SYSTEM
//═══════════════════════════════════════════════════════════

-	script	PhaseBoss	-1,{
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
	
	// Start phase checker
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
		// Phase 1
		.current_phase = 1;
		donpcevent "PhaseBoss::OnPhase1Start";
		
	} else if (.@hp_percent <= 66 && .@hp_percent > 33 && .current_phase != 2) {
		// Phase 2
		.current_phase = 2;
		donpcevent "PhaseBoss::OnPhase2Start";
		
	} else if (.@hp_percent <= 33 && .current_phase != 3) {
		// Phase 3
		.current_phase = 3;
		donpcevent "PhaseBoss::OnPhase3Start";
	}
	
	// Check every 2 seconds
	sleep 2000;
	donpcevent "PhaseBoss::OnPhaseCheck";
	
	end;

OnPhase1Start:
	announce "━━ [PHASE 1] Flame Mode! ━━", bc_map | bc_red;
	
	// Fire skills loop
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
	
	// Fast triple combo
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

## ⚠️ Common Errors and Solutions

### Error 1: Invalid Skill ID

```javascript
// ✗ PROBLEM:
areamobuseskill("map", 0, 0, 100, 100, 1002, "FIREBALL", 5, ...);
// Wrong skill name!
```

```javascript
// ✓ CORRECT:
// Use correct names from db/constants.conf
areamobuseskill("map", 0, 0, 100, 100, 1002, "NPC_FIREATTACK", 5, ...);
```

---

### Error 2: Area Too Small

```javascript
// ✗ PROBLEM:
areamobuseskill("map", 150, 150, 151, 151, 1002, ...);
// 1x1 area = might not catch the mob!
```

```javascript
// ✓ CORRECT:
// Generous area to guarantee
areamobuseskill("map", 100, 100, 200, 200, 1002, ...);
```

---

### Error 3: No Telegraphing

```javascript
// ✗ PROBLEM:
areamobuseskill(...);  // Instant skill without warning
```

```javascript
// ✓ CORRECT:
announce "━━ Preparing skill! ━━", bc_map;
sleep 3000;  // Time for players to react
areamobuseskill(...);
```

---

## 📚 Lesson Summary

You learned:

✅ **areamobuseskill** - force skills  
✅ **Boss phases** - change behavior by HP  
✅ **Skill combos** - attack patterns  
✅ **Telegraphing** - warn players  
✅ **Emotions** - visual feedback  
✅ **Looping** - repetitive patterns  

### Verification Checklist

- [ ] Can use areamobuseskill?
- [ ] Implement telegraphing?
- [ ] Use emotions?
- [ ] Phases based on HP?

---

## 🔗 Next Steps

**Next Lesson:** [Advanced Drops](lesson-16-drop-advanced.md)

In the next lesson you'll learn:
- Complex drop tables
- Conditional drops
- Per-player loot

**Get ready for:** Advanced loot systems!

---

**[→ Next Lesson: Drop Advanced](lesson-16-drop-advanced.md)**

[← Previous Lesson: mob_idleevent](lesson-14-mob-idleevent.md) | [Back to Module 8](README.md) | [📚 General Index](../README.md)
