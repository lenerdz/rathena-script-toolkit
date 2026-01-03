# Lesson 16: Advanced Drops - Intelligent Loot Tables

## 🎯 Lesson Objective

Master advanced drop management techniques: conditional loot, rank-based drops, luck systems, and balanced economy.

**Estimated duration:** 2h  
**Level:** Advanced  
**Prerequisite:** Lessons 01-15 completed

---

## 📖 Why Does This Matter?

**Intelligent loot** = **Engagement** and **Healthy economy**!

**Simple drops:**
- ❌ Everyone gets equal
- ❌ No reward for skill
- ❌ Inflated economy
- ❌ **Monotonous!**

**Advanced drops:**
- ✅ Rewards for performance
- ✅ Luck system
- ✅ Balanced economy
- ✅ **Constant motivation!**

### Real-World Analogy

```
FIXED LOTTERY:             INTELLIGENT LOTTERY:
┌──────────────────┐       ┌───────────────────────┐
│ Everyone pays $5 │       │ VIP tickets ($10)     │
│ Everyone wins    │  VS   │ → More chances        │
│ equally          │       │ Normal tickets        │
│                  │       │ → Standard chances    │
│ No strategy      │       │ → REWARD SKILL!       │
└──────────────────┘       └───────────────────────┘
```

**Advanced drops** = Reward effort and strategy!

---

## 💡 Advanced Drop Techniques

```
TECHNIQUES:
═══════════

1. CONDITIONAL DROPS
   • By player level
   • By class
   • By party size

2. PERFORMANCE DROPS
   • By damage dealt
   • By kill time
   • By combo chains

3. LUCK SYSTEM
   • LUK stat influences
   • Luck items
   • Luck buffs

4. PITY SYSTEM
   • Guarantee drop after N kills
   • Anti-frustration

5. LOOT SHARING
   • Party distribution
   • Fair share algorithm
```

---

## 🎓 Progressive Examples

### Example 1: Performance-Based Conditional Drops

**Objective:** Reward fast kills with better drops.

```javascript
//═══════════════════════════════════════════════════════════
// PERFORMANCE-BASED DROP SYSTEM
//═══════════════════════════════════════════════════════════

-	script	PerformanceDrops	-1,{
end;

OnInit:
	// Spawn boss with tracking
	donpcevent "PerformanceDrops::OnSpawnBoss";
	end;

OnSpawnBoss:
	.@gid = monster("prontera", 150, 150, "[TIMED] Speed Boss", 1046, 1, "PerformanceDrops::OnBossDead");
	
	.boss_gid = .@gid;
	.boss_alive = 1;
	.boss_spawn_time = gettimetick(2);
	
	announce "━━ [TIMED] Speed Boss spawned! ━━", bc_all | bc_yellow;
	announce "━━ Kill fast for better drops! ━━", bc_all | bc_yellow;
	
	end;

OnBossDead:
	.boss_alive = 0;
	
	// ═══════════════════════════════════════
	// CALCULATE KILL TIME
	// ═══════════════════════════════════════
	
	.@kill_time = gettimetick(2) - .boss_spawn_time;
	.@killer$ = rid2name(killerrid);
	
	announce "━━ " + .@killer$ + " defeated in " + .@kill_time + "s! ━━", bc_all | bc_green;
	
	if (!attachrid(killerrid)) end;
	
	// ═══════════════════════════════════════
	// DROPS BY TIME RANK
	// ═══════════════════════════════════════
	
	if (.@kill_time <= 30) {
		// ═══════════════════════════════════════
		// RANK S: < 30 seconds
		// ═══════════════════════════════════════
		
		mes "╔════════════════════════════════╗";
		mes "║  ★★★ RANK S! ★★★               ║";
		mes "╠════════════════════════════════╣";
		mes "║  Time: " + .@kill_time + " seconds            ║";
		mes "║  Drop: LEGENDARY               ║";
		mes "╚════════════════════════════════╝";
		next;
		
		getexp 1000000, 500000;
		getitem 607, 3;  // 3 Yggdrasil Berry
		getitem 512, 100;
		Zeny += 100000;
		
		announce "━━ " + .@killer$ + " got RANK S! ━━", bc_all | bc_red;
		
	} else if (.@kill_time <= 60) {
		// ═══════════════════════════════════════
		// RANK A: 30-60 seconds
		// ═══════════════════════════════════════
		
		mes "╔════════════════════════════════╗";
		mes "║  ★★ RANK A! ★★                 ║";
		mes "╠════════════════════════════════╣";
		mes "║  Time: " + .@kill_time + " seconds            ║";
		mes "║  Drop: EPIC                    ║";
		mes "╚════════════════════════════════╝";
		next;
		
		getexp 500000, 250000;
		getitem 607, 1;
		getitem 512, 50;
		Zeny += 50000;
		
		announce "━━ " + .@killer$ + " got RANK A! ━━", bc_all | bc_blue;
		
	} else if (.@kill_time <= 120) {
		// ═══════════════════════════════════════
		// RANK B: 60-120 seconds
		// ═══════════════════════════════════════
		
		mes "╔════════════════════════════════╗";
		mes "║  ★ RANK B!                     ║";
		mes "╠════════════════════════════════╣";
		mes "║  Time: " + .@kill_time + " seconds            ║";
		mes "║  Drop: RARE                    ║";
		mes "╚════════════════════════════════╝";
		next;
		
		getexp 250000, 125000;
		getitem 512, 25;
		Zeny += 25000;
		
	} else {
		// ═══════════════════════════════════════
		// RANK C: > 120 seconds
		// ═══════════════════════════════════════
		
		mes "╔════════════════════════════════╗";
		mes "║  RANK C                        ║";
		mes "╠════════════════════════════════╣";
		mes "║  Time: " + .@kill_time + " seconds            ║";
		mes "║  Drop: COMMON                  ║";
		mes "╚════════════════════════════════╝";
		next;
		
		getexp 100000, 50000;
		getitem 512, 10;
		Zeny += 10000;
	}
	
	detachrid();
	
	// Respawn in 5 minutes
	sleep 300000;
	donpcevent "PerformanceDrops::OnSpawnBoss";
	
	end;
}
```

---

## 🔍 Line-by-Line Analysis

```javascript
.boss_spawn_time = gettimetick(2);
```
**→** **TRACKING:** Record spawn time  
**→** `gettimetick(2)` = Unix timestamp  
**→** Used to calculate kill time

```javascript
.@kill_time = gettimetick(2) - .boss_spawn_time;
```
**→** **PERFORMANCE:** Elapsed time  
**→** Difference between spawn and death  
**→** Base for ranking

```javascript
if (.@kill_time <= 30) {
	getitem 607, 3;  // Epic rewards
```
**→** **TIERED REWARDS:** Scale by performance  
**→** Faster = better drops  
**→** Motivates players to improve

---

### Example 2: Luck and Pity System

**Objective:** System that considers LUK stat and guarantees drops after N kills.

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
	// TRACKING KILLS WITHOUT RARE DROP
	// ═══════════════════════════════════════
	
	if (#kills_without_rare == 0) {
		#kills_without_rare = 0;
	}
	
	#kills_without_rare++;
	#total_mob_kills++;
	
	// ═══════════════════════════════════════
	// CALCULATE DROP CHANCE
	// ═══════════════════════════════════════
	
	// Base chance: 1%
	.@base_chance = 100;
	
	// ═══════════════════════════════════════
	// BONUS FROM LUK
	// ═══════════════════════════════════════
	
	.@player_luk = readparam(bLuk);
	.@luk_bonus = (.@player_luk / 10);  // +1% per 10 LUK
	
	// ═══════════════════════════════════════
	// PITY BONUS (after 50 kills without rare)
	// ═══════════════════════════════════════
	
	.@pity_bonus = 0;
	
	if (#kills_without_rare >= 50) {
		.@pity_bonus = (#kills_without_rare - 50) * 2;  // +2% per extra kill
		
		// Cap at 50%
		if (.@pity_bonus > 5000) {
			.@pity_bonus = 5000;
		}
	}
	
	// ═══════════════════════════════════════
	// FINAL CHANCE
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
		
		announce "━━ " + .@killer$ + " dropped a RARE item! ━━", bc_all | bc_yellow;
		
		// Reset pity counter
		#kills_without_rare = 0;
		
	} else {
		// ═══════════════════════════════════════
		// NO DROP - SHOW STATS
		// ═══════════════════════════════════════
		
		if (#kills_without_rare >= 50) {
			dispbottom "Kills without rare: " + #kills_without_rare + " (Pity: +" + (.@pity_bonus / 100) + "%)";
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
		mes "║  You killed 100 mobs no drop   ║";
		mes "║  Guaranteed drop!              ║";
		mes "╚════════════════════════════════╝";
		next;
		
		announce "━━ " + .@killer$ + " got PITY DROP! ━━", bc_all | bc_blue;
		
		#kills_without_rare = 0;
	}
	
	detachrid();
	end;
}
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Not Resetting Pity Counter

```javascript
// ✗ PROBLEM:
if (.@roll <= .@chance) {
	getitem 607, 1;
	// Doesn't reset #kills_without_rare!
}
```

```javascript
// ✓ CORRECT:
if (.@roll <= .@chance) {
	getitem 607, 1;
	#kills_without_rare = 0;  // Reset!
}
```

---

### Error 2: Pity Without Cap

```javascript
// ✗ PROBLEM:
.@pity = #kills * 10;
// Can reach 1000%+ = always drops!
```

```javascript
// ✓ CORRECT:
.@pity = #kills * 10;
if (.@pity > 5000) .@pity = 5000;  // Cap at 50%
```

---

## 📚 Lesson Summary

You learned:

✅ **Performance-based drops** - rewards by time  
✅ **Luck system** - LUK influences drops  
✅ **Pity system** - anti-frustration  
✅ **Tiered rewards** - ranks S/A/B/C  
✅ **Tracking** - permanent variables  
✅ **Guaranteed drops** - after N kills  

### Verification Checklist

- [ ] Rank system implemented?
- [ ] LUK influences drops?
- [ ] Pity system working?
- [ ] Caps implemented?

---

## 🔗 Next Steps

**Next Lesson:** [Spawn Patterns](lesson-17-spawn-patterns.md)

In the next lesson you'll learn:
- Advanced spawn patterns
- Dynamic waves
- Intelligent spawning

**Get ready for:** Epic spawn systems!

---

**[→ Next Lesson: Spawn Patterns](lesson-17-spawn-patterns.md)**

[← Previous Lesson: areamobuseskill](lesson-15-areamobuseskill.md) | [Back to Module 8](README.md) | [📚 General Index](../README.md)
