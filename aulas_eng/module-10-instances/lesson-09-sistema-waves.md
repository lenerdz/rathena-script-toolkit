# Lesson 09: Wave System (Monster Waves)

## 🎯 Lesson Objective

Create progressive wave systems with increasing difficulty, performance bonuses and special mechanics.

**Estimated duration:** 2 hours  
**Level:** Advanced

---

## 📖 What Are Waves?

**Wave System** = Progressive monster wave system.

### Concept:

```
Wave 1: 10 Porings (easy)
    ↓ (all dead)
Wave 2: 15 Drops (medium)
    ↓ (all dead)
Wave 3: 20 Poporing (hard)
    ↓ (all dead)
Wave 4: FINAL BOSS
    ↓ (defeated)
VICTORY!
```

### Why Use Waves?

1. **Clear progression** - Player sees progress
2. **Increasing difficulty** - Gets more challenging
3. **Controlled rhythm** - Doesn't spawn everything at once
4. **Intermediate rewards** - Motivation
5. **Variety** - Different monster types

---

## 💡 Wave System Types

### 1. **Simple Linear**

```
Wave 1 → Wave 2 → Wave 3 → Boss
(always same sequence)
```

### 2. **Random**

```
Wave 1: Random monsters
Wave 2: Different random monsters
Wave 3: ...
```

### 3. **Mixed (Linear + Random)**

```
Wave 1-3: Random
Wave 4-6: Stronger random
Wave 7: BOSS (fixed)
```

### 4. **Infinite**

```
Wave 1, 2, 3, 4, 5, 6, 7, ...
(continues until player dies)
```

---

## 🎨 Basic Wave System

```javascript
//═══════════════════════════════════════════════════════════
// WAVE SYSTEM - BASIC
// 5 Waves + Final Boss
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	WaveController#basic	FAKE_NPC,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	
	// Initialize variables
	setinstancevar("current_wave", 0);
	setinstancevar("total_waves", 5);
	
	// Wait for players to be ready
	sleep 5000;
	
	mapannounce .@map$, "=== WAVE CHALLENGE ===", bc_map | bc_blue;
	sleep 2000;
	mapannounce .@map$, "Defeat 5 waves of monsters!", bc_map | bc_blue;
	sleep 2000;
	
	// Start Wave 1
	donpcevent instance_npcname("WaveController#basic") + "::OnStartWave";
	
	end;

// ────────────────────────────────────
// START NEXT WAVE
// ────────────────────────────────────

OnStartWave:
	.@wave = getinstancevar("current_wave") + 1;
	setinstancevar("current_wave", .@wave);
	
	.@total = getinstancevar("total_waves");
	.@map$ = instance_mapname("1@tower");
	
	// Announce wave
	mapannounce .@map$, "=== WAVE " + .@wave + "/" + .@total + " ===", bc_map | bc_yellow;
	sleep 2000;
	
	// Spawn wave monsters
	switch (.@wave) {
		case 1:
			mapannounce .@map$, "10 Porings!", bc_map;
			monster .@map$, 0, 0, "Poring", 1002, 10,
			        instance_npcname("WaveController#basic") + "::OnMonsterKilled";
			.monster_count = 10;
			break;
			
		case 2:
			mapannounce .@map$, "15 Drops!", bc_map;
			monster .@map$, 0, 0, "Drops", 1113, 15,
			        instance_npcname("WaveController#basic") + "::OnMonsterKilled";
			.monster_count = 15;
			break;
			
		case 3:
			mapannounce .@map$, "20 Poporings!", bc_map;
			monster .@map$, 0, 0, "Poporing", 1031, 20,
			        instance_npcname("WaveController#basic") + "::OnMonsterKilled";
			.monster_count = 20;
			break;
			
		case 4:
			mapannounce .@map$, "10 Deviling + 10 Angeling!", bc_map;
			monster .@map$, 0, 0, "Deviling", 1582, 10,
			        instance_npcname("WaveController#basic") + "::OnMonsterKilled";
			monster .@map$, 0, 0, "Angeling", 1096, 10,
			        instance_npcname("WaveController#basic") + "::OnMonsterKilled";
			.monster_count = 20;
			break;
			
		case 5:
			mapannounce .@map$, "FINAL WAVE: Mini Bosses!", bc_map | bc_red;
			monster .@map$, 0, 0, "Ghostring", 1120, 5,
			        instance_npcname("WaveController#basic") + "::OnMonsterKilled";
			.monster_count = 5;
			break;
	}
	
	end;

// ────────────────────────────────────
// MONSTER KILLED
// ────────────────────────────────────

OnMonsterKilled:
	.monster_count--;
	
	.@wave = getinstancevar("current_wave");
	.@map$ = instance_mapname("1@tower");
	
	// Announce progress
	if (.monster_count % 5 == 0 && .monster_count > 0) {
		mapannounce .@map$, .monster_count + " monsters remaining!", bc_map | bc_yellow;
	}
	
	// Wave complete?
	if (.monster_count <= 0) {
		donpcevent instance_npcname("WaveController#basic") + "::OnWaveComplete";
	}
	
	end;

// ────────────────────────────────────
// WAVE COMPLETE
// ────────────────────────────────────

OnWaveComplete:
	.@wave = getinstancevar("current_wave");
	.@total = getinstancevar("total_waves");
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "=== WAVE " + .@wave + " COMPLETE! ===", bc_map | bc_green;
	
	// Give wave reward
	.@exp_reward = 10000 * .@wave;
	getexp .@exp_reward, .@exp_reward / 2;
	
	mapannounce .@map$, "Reward: " + .@exp_reward + " EXP!", bc_map | bc_green;
	
	// Check if last wave
	if (.@wave >= .@total) {
		// All waves complete!
		sleep 5000;
		donpcevent instance_npcname("WaveController#basic") + "::OnSpawnBoss";
		end;
	}
	
	// Next wave in 15 seconds
	sleep 5000;
	mapannounce .@map$, "Next wave in 10 seconds...", bc_map | bc_cyan;
	sleep 5000;
	mapannounce .@map$, "Next wave in 5 seconds!", bc_map | bc_cyan;
	sleep 5000;
	
	// Start next wave
	donpcevent instance_npcname("WaveController#basic") + "::OnStartWave";
	
	end;

// ────────────────────────────────────
// SPAWN FINAL BOSS
// ────────────────────────────────────

OnSpawnBoss:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "=== ALL WAVES COMPLETE! ===", bc_map | bc_blue;
	sleep 2000;
	mapannounce .@map$, "FINAL BOSS WILL APPEAR!", bc_map | bc_red;
	sleep 3000;
	mapannounce .@map$, "PREPARE YOURSELF!", bc_map | bc_red;
	sleep 3000;
	
	// Spawn boss
	monster .@map$, 100, 100, "FINAL BOSS", 1039, 1,
	        instance_npcname("WaveController#basic") + "::OnBossKilled";
	
	mapannounce .@map$, "BOSS APPEARED!", bc_map | bc_red;
	
	end;

// ────────────────────────────────────
// BOSS DEFEATED
// ────────────────────────────────────

OnBossKilled:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "=== BOSS DEFEATED! ===", bc_map | bc_blue;
	sleep 2000;
	mapannounce .@map$, "CONGRATULATIONS! CHALLENGE COMPLETE!", bc_map | bc_blue;
	
	// Final reward
	getexp 100000, 50000;
	getitem 512, 100;
	
	// Close dungeon
	sleep 20000;
	mapannounce .@map$, "Closing in 10 seconds...", bc_map | bc_yellow;
	sleep 10000;
	
	mapwarp .@map$, "SavePoint", 0, 0;
	sleep 2000;
	instance_destroy(instance_id());
	
	end;
}
```

---

## 🔥 Advanced Wave System with Scalable Difficulty

```javascript
//═══════════════════════════════════════════════════════════
// ADVANCED WAVE SYSTEM
// - Scalable difficulty
// - Random monsters
// - Boss waves
// - Performance bonus
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	WaveController#adv	FAKE_NPC,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	
	// Settings
	setinstancevar("current_wave", 0);
	setinstancevar("max_waves", 10);
	setinstancevar("difficulty", 1);  // 1=Normal, 2=Hard, 3=Hell
	setinstancevar("start_time", gettimetick(2));
	setinstancevar("perfect_waves", 0);  // Waves without death
	
	// Intro
	mapannounce .@map$, "=== ADVANCED WAVE CHALLENGE ===", bc_map | bc_blue;
	sleep 2000;
	mapannounce .@map$, "10 Waves | Increasing difficulty", bc_map | bc_blue;
	sleep 3000;
	
	// Start
	donpcevent instance_npcname("WaveController#adv") + "::OnStartWave";
	
	end;

// ────────────────────────────────────
// START WAVE
// ────────────────────────────────────

OnStartWave:
	.@wave = getinstancevar("current_wave") + 1;
	setinstancevar("current_wave", .@wave);
	setinstancevar("wave_start_time", gettimetick(2));
	setinstancevar("wave_deaths", 0);  // Reset wave deaths
	
	.@max = getinstancevar("max_waves");
	.@diff = getinstancevar("difficulty");
	.@map$ = instance_mapname("1@tower");
	
	// Announce
	mapannounce .@map$, "╔═══════════════════╗", bc_map | bc_yellow;
	mapannounce .@map$, "║   WAVE " + .@wave + "/" + .@max + "        ║", bc_map | bc_yellow;
	mapannounce .@map$, "╚═══════════════════╝", bc_map | bc_yellow;
	
	sleep 2000;
	
	// Check if Boss Wave (every 5 waves)
	if (.@wave % 5 == 0) {
		donpcevent instance_npcname("WaveController#adv") + "::OnBossWave";
		end;
	}
	
	// Normal wave - random monsters
	donpcevent instance_npcname("WaveController#adv") + "::OnNormalWave";
	
	end;

// ────────────────────────────────────
// NORMAL WAVE (Random Monsters)
// ────────────────────────────────────

OnNormalWave:
	.@wave = getinstancevar("current_wave");
	.@diff = getinstancevar("difficulty");
	.@map$ = instance_mapname("1@tower");
	
	// Calculate quantity based on wave and difficulty
	.@base_count = 10 + (.@wave * 2);
	.@total_count = .@base_count * .@diff;
	
	// Monster pool by tier
	setarray .@tier1[0], 1002, 1113, 1031;  // Poring, Drops, Poporing
	setarray .@tier2[0], 1096, 1582, 1120;  // Angeling, Deviling, Ghostring
	setarray .@tier3[0], 1046, 1039, 1159;  // Orc Warrior, Baphomet Jr, Orc Hero
	
	// Choose tier based on wave
	if (.@wave <= 3) {
		// Waves 1-3: Tier 1
		.@mob_id = .@tier1[rand(getarraysize(.@tier1))];
	}
	else if (.@wave <= 7) {
		// Waves 4-7: Tier 2
		.@mob_id = .@tier2[rand(getarraysize(.@tier2))];
	}
	else {
		// Waves 8-9: Tier 3
		.@mob_id = .@tier3[rand(getarraysize(.@tier3))];
	}
	
	// Spawn
	mapannounce .@map$, getmonsterinfo(.@mob_id, MOB_NAME) + " x" + .@total_count, bc_map;
	
	monster .@map$, 0, 0, "--ja--", .@mob_id, .@total_count,
	        instance_npcname("WaveController#adv") + "::OnMonsterKilled";
	
	.monster_count = .@total_count;
	
	end;

// ────────────────────────────────────
// BOSS WAVE (Every 5 waves)
// ────────────────────────────────────

OnBossWave:
	.@wave = getinstancevar("current_wave");
	.@diff = getinstancevar("difficulty");
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "╔═════════════════════╗", bc_map | bc_red;
	mapannounce .@map$, "║   BOSS WAVE!      ║", bc_map | bc_red;
	mapannounce .@map$, "╚═════════════════════╝", bc_map | bc_red;
	
	sleep 3000;
	
	// Main boss
	.@boss_id = 1046;  // Orc Warrior (example)
	.@boss_count = 1;
	
	// Minions based on difficulty
	.@minion_count = 5 * .@diff;
	
	// Spawn boss
	monster .@map$, 100, 100, "BOSS OF WAVE " + .@wave, .@boss_id, .@boss_count,
	        instance_npcname("WaveController#adv") + "::OnMonsterKilled";
	
	// Spawn minions
	monster .@map$, 0, 0, "Minion", 1002, .@minion_count,
	        instance_npcname("WaveController#adv") + "::OnMonsterKilled";
	
	.monster_count = .@boss_count + .@minion_count;
	
	mapannounce .@map$, "Boss + " + .@minion_count + " Minions!", bc_map | bc_red;
	
	end;

// ────────────────────────────────────
// MONSTER KILLED
// ────────────────────────────────────

OnMonsterKilled:
	.monster_count--;
	
	.@map$ = instance_mapname("1@tower");
	
	// Warn when few remain
	if (.monster_count == 10 || .monster_count == 5 || .monster_count == 1) {
		mapannounce .@map$, .monster_count + " monsters remaining!", bc_map;
	}
	
	// Wave complete?
	if (.monster_count <= 0) {
		donpcevent instance_npcname("WaveController#adv") + "::OnWaveComplete";
	}
	
	end;

// ────────────────────────────────────
// WAVE COMPLETE
// ────────────────────────────────────

OnWaveComplete:
	.@wave = getinstancevar("current_wave");
	.@max = getinstancevar("max_waves");
	.@map$ = instance_mapname("1@tower");
	
	// Calculate wave time
	.@wave_time = gettimetick(2) - getinstancevar("wave_start_time");
	.@mins = .@wave_time / 60;
	.@secs = .@wave_time % 60;
	
	mapannounce .@map$, "WAVE " + .@wave + " COMPLETE!", bc_map | bc_green;
	mapannounce .@map$, "Time: " + .@mins + "m " + .@secs + "s", bc_map | bc_cyan;
	
	// Check perfect wave (no deaths)
	.@deaths = getinstancevar("wave_deaths");
	
	if (.@deaths == 0) {
		.@perfect = getinstancevar("perfect_waves") + 1;
		setinstancevar("perfect_waves", .@perfect);
		
		mapannounce .@map$, "PERFECT! (No deaths) [" + .@perfect + " perfect waves]", bc_map | bc_blue;
	}
	
	// Reward
	.@exp = 20000 * .@wave;
	
	// Speed bonus (less than 2 min)
	if (.@wave_time < 120) {
		.@exp = .@exp * 15 / 10;  // +50%
		mapannounce .@map$, "SPEED BONUS! +50% EXP", bc_map | bc_yellow;
	}
	
	// Perfect bonus
	if (.@deaths == 0) {
		.@exp = .@exp * 12 / 10;  // +20%
		mapannounce .@map$, "PERFECT BONUS! +20% EXP", bc_map | bc_yellow;
	}
	
	getexp .@exp, .@exp / 2;
	
	// Last wave?
	if (.@wave >= .@max) {
		sleep 5000;
		donpcevent instance_npcname("WaveController#adv") + "::OnFinalBoss";
		end;
	}
	
	// Next wave
	sleep 3000;
	mapannounce .@map$, "Next wave in 10 seconds...", bc_map;
	sleep 7000;
	mapannounce .@map$, "3...", bc_map;
	sleep 1000;
	mapannounce .@map$, "2...", bc_map;
	sleep 1000;
	mapannounce .@map$, "1...", bc_map;
	sleep 1000;
	
	donpcevent instance_npcname("WaveController#adv") + "::OnStartWave";
	
	end;

// ────────────────────────────────────
// FINAL BOSS (After all waves)
// ────────────────────────────────────

OnFinalBoss:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	mapannounce .@map$, "  FINAL BOSS APPROACHES  ", bc_map | bc_red;
	mapannounce .@map$, "════════════════════════", bc_map | bc_red;
	
	sleep 5000;
	
	// Spawn epic boss
	monster .@map$, 100, 100, "FINAL BOSS", 1039, 1,
	        instance_npcname("WaveController#adv") + "::OnFinalBossKilled";
	
	mapannounce .@map$, "FINAL BOSS APPEARED!", bc_map | bc_red;
	
	end;

// ────────────────────────────────────
// FINAL BOSS DEFEATED
// ────────────────────────────────────

OnFinalBossKilled:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	mapannounce .@map$, "    COMPLETE VICTORY!    ", bc_map | bc_blue;
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	
	// Calculate statistics
	.@total_time = gettimetick(2) - getinstancevar("start_time");
	.@mins = .@total_time / 60;
	.@secs = .@total_time % 60;
	.@perfect = getinstancevar("perfect_waves");
	
	sleep 2000;
	mapannounce .@map$, "Total time: " + .@mins + "m " + .@secs + "s", bc_map | bc_cyan;
	mapannounce .@map$, "Perfect waves: " + .@perfect + "/10", bc_map | bc_cyan;
	
	// Scaled final reward
	.@base_exp = 500000;
	.@final_exp = .@base_exp;
	
	// Perfect waves bonus
	.@final_exp = .@final_exp + (.@perfect * 50000);
	
	// Time bonus (less than 30 min)
	if (.@total_time < 1800) {
		.@final_exp = .@final_exp * 15 / 10;
		mapannounce .@map$, "SPEED CLEAR BONUS! +50%", bc_map | bc_yellow;
	}
	
	sleep 3000;
	mapannounce .@map$, "Final reward: " + .@final_exp + " EXP!", bc_map | bc_green;
	
	getexp .@final_exp, .@final_exp / 2;
	getitem 512, 500;
	getitem 607, 50;
	
	// Close
	sleep 20000;
	mapwarp .@map$, "SavePoint", 0, 0;
	sleep 2000;
	instance_destroy(instance_id());
	
	end;

// ────────────────────────────────────
// REGISTER DEATH (for perfect tracking)
// ────────────────────────────────────

OnPCDieEvent:
	// Check if died in instance
	if (instance_id() > 0) {
		.@deaths = getinstancevar("wave_deaths") + 1;
		setinstancevar("wave_deaths", .@deaths);
	}
	end;
}
```

---

## 📚 Lesson Summary

You learned:

✅ Wave system concept  
✅ Basic wave (linear)  
✅ Advanced wave (random + scalable)  
✅ Special boss waves  
✅ Performance system (time, perfect)  
✅ Scaled rewards  
✅ Progressive difficulty  
✅ Statistics tracking  

---

## 🔜 Next Lesson

In the next lesson: **Dynamic Boss Spawn** - bosses with complex mechanics!

---

**[→ Next Lesson: Dynamic Boss Spawn](lesson-10-boss-spawn.md)**

[← Previous Lesson](lesson-08-checkpoints.md) | [Back to Module](README.md)
