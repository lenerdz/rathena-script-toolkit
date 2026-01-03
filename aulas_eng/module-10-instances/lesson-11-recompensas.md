# Lesson 11: Progressive Reward System

## 🎯 Lesson Objective

Create intelligent, scalable, and balanced reward systems based on performance, difficulty, and progress.

**Estimated Duration:** 1 hour and 30 minutes  
**Level:** Advanced

---

## 📖 What Are Progressive Rewards?

**Progressive Rewards** = System that adapts rewards based on multiple factors.

### Fixed Reward (Simple):

```
Completed dungeon → 100,000 EXP + 50 items
(always the same reward)
```

### Progressive Reward (Advanced):

```
Completed dungeon
    ↓
Analyze factors:
  - Time spent
  - Chosen difficulty
  - Performance (deaths, combos)
  - Floor reached
  - Bonus objectives
    ↓
Calculate final reward
    ↓
Deliver scaled rewards
```

---

## 💡 Scaling Factors

### 1. **Difficulty**

```javascript
// Normal: 1x
// Hard: 1.5x
// Hell: 2x
// Nightmare: 3x
```

### 2. **Clear Time**

```javascript
// Speed run (< 10 min): +50%
// Normal (10-20 min): +0%
// Slow (> 20 min): -25%
```

### 3. **Performance**

```javascript
// Perfect (0 deaths): +30%
// Good (1-2 deaths): +10%
// Normal (3-5 deaths): +0%
// Poor (5+ deaths): -20%
```

### 4. **Bonus Objectives**

```javascript
// Killed secret boss: +25%
// Found hidden treasure: +15%
// Completed without potions: +20%
// etc...
```

---

## 🎨 Basic Reward System

```javascript
//═══════════════════════════════════════════════════════════
// BASIC REWARD SYSTEM
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	RewardController#basic	FAKE_NPC,{
end;

OnDungeonComplete:
	// Called when dungeon is completed
	
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "=== CALCULATING REWARDS ===", bc_map | bc_blue;
	sleep 2000;
	
	// ────────────────────────────────────
	// FACTOR 1: DIFFICULTY
	// ────────────────────────────────────
	
	.@difficulty = getinstancevar("difficulty");  // 1, 2, or 3
	
	switch (.@difficulty) {
		case 1:
			.@diff_name$ = "Normal";
			.@diff_mult = 100;  // 100% (1.0x)
			break;
		case 2:
			.@diff_name$ = "Hard";
			.@diff_mult = 150;  // 150% (1.5x)
			break;
		case 3:
			.@diff_name$ = "Hell";
			.@diff_mult = 200;  // 200% (2.0x)
			break;
	}
	
	mapannounce .@map$, "Difficulty: " + .@diff_name$ + " (x" + (.@diff_mult / 100.0) + ")", bc_map | bc_cyan;
	
	// ────────────────────────────────────
	// FACTOR 2: TIME
	// ────────────────────────────────────
	
	.@start_time = getinstancevar("start_time");
	.@end_time = gettimetick(2);
	.@total_time = .@end_time - .@start_time;
	
	.@mins = .@total_time / 60;
	.@secs = .@total_time % 60;
	
	// Calculate time multiplier
	if (.@total_time < 600) {  // Less than 10 min
		.@time_mult = 150;  // +50%
		.@time_rank$ = "Speed Run";
	}
	else if (.@total_time < 1200) {  // 10-20 min
		.@time_mult = 100;  // Normal
		.@time_rank$ = "Normal";
	}
	else {  // More than 20 min
		.@time_mult = 75;  // -25%
		.@time_rank$ = "Slow";
	}
	
	sleep 1000;
	mapannounce .@map$, "Time: " + .@mins + "m " + .@secs + "s (" + .@time_rank$ + " x" + (.@time_mult / 100.0) + ")", bc_map | bc_cyan;
	
	// ────────────────────────────────────
	// FACTOR 3: PERFORMANCE (Deaths)
	// ────────────────────────────────────
	
	.@deaths = getinstancevar("total_deaths");
	
	if (.@deaths == 0) {
		.@perf_mult = 130;  // +30%
		.@perf_rank$ = "Perfect";
	}
	else if (.@deaths <= 2) {
		.@perf_mult = 110;  // +10%
		.@perf_rank$ = "Good";
	}
	else if (.@deaths <= 5) {
		.@perf_mult = 100;  // Normal
		.@perf_rank$ = "Normal";
	}
	else {
		.@perf_mult = 80;  // -20%
		.@perf_rank$ = "Poor";
	}
	
	sleep 1000;
	mapannounce .@map$, "Deaths: " + .@deaths + " (" + .@perf_rank$ + " x" + (.@perf_mult / 100.0) + ")", bc_map | bc_cyan;
	
	// ────────────────────────────────────
	// CALCULATE FINAL REWARD
	// ────────────────────────────────────
	
	sleep 2000;
	mapannounce .@map$, "──────────────────────", bc_map | bc_yellow;
	
	// Base
	.@base_exp = 100000;
	.@base_zeny = 10000;
	.@base_items = 10;
	
	// Apply multipliers
	// (diff_mult * time_mult * perf_mult) / 10000
	.@total_mult = (.@diff_mult * .@time_mult * .@perf_mult) / 10000;
	
	.@final_exp = (.@base_exp * .@total_mult) / 100;
	.@final_zeny = (.@base_zeny * .@total_mult) / 100;
	.@final_items = (.@base_items * .@total_mult) / 100;
	
	if (.@final_items < 1) .@final_items = 1;  // Minimum 1 item
	
	mapannounce .@map$, "Total Multiplier: x" + (.@total_mult / 100.0), bc_map | bc_green;
	sleep 1000;
	mapannounce .@map$, "EXP: " + .@final_exp, bc_map | bc_green;
	sleep 500;
	mapannounce .@map$, "Zeny: " + .@final_zeny, bc_map | bc_green;
	sleep 500;
	mapannounce .@map$, "Items: " + .@final_items + "x Apple", bc_map | bc_green;
	
	// ────────────────────────────────────
	// DELIVER REWARDS
	// ────────────────────────────────────
	
	sleep 2000;
	mapannounce .@map$, "Delivering rewards...", bc_map | bc_blue;
	
	// For EVERYONE on the map
	.@count = getmapusers(.@map$);
	
	for (.@i = 0; .@i < .@count; .@i++) {
		// Attach to player
		if (attachrid(getcharid(3, strcharinfo(0)))) {
			getexp .@final_exp, .@final_exp / 2;
			Zeny += .@final_zeny;
			getitem 512, .@final_items;  // Apple
			
			dispbottom "Rewards received!";
		}
	}
	
	sleep 3000;
	mapannounce .@map$, "Rewards delivered!", bc_map | bc_green;
	
	end;
}
```

---

## 🔥 Advanced System with Bonus Objectives

```javascript
//═══════════════════════════════════════════════════════════
// ADVANCED REWARD SYSTEM
// - Multiple factors
// - Bonus objectives
// - Reward tiers
// - Random rare drops
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	AdvRewardController	FAKE_NPC,{
end;

OnDungeonComplete:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	mapannounce .@map$, "  PERFORMANCE EVALUATION ", bc_map | bc_blue;
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	
	sleep 3000;
	
	// ═══════════════════════════════════════
	// COLLECT DATA
	// ═══════════════════════════════════════
	
	.@difficulty = getinstancevar("difficulty");
	.@time = gettimetick(2) - getinstancevar("start_time");
	.@deaths = getinstancevar("total_deaths");
	.@floors_cleared = getinstancevar("floors_cleared");
	.@total_floors = getinstancevar("total_floors");
	.@monsters_killed = getinstancevar("total_kills");
	
	// Bonus objectives
	.@found_secret = getinstancevar("found_secret_room");
	.@killed_secret_boss = getinstancevar("killed_secret_boss");
	.@no_potions = getinstancevar("used_potions") == 0;
	.@perfect_waves = getinstancevar("perfect_waves");
	.@total_waves = getinstancevar("total_waves");
	
	// ═══════════════════════════════════════
	// CALCULATE SCORES
	// ═══════════════════════════════════════
	
	// Difficulty Score (0-100)
	.@diff_score = .@difficulty * 25;  // 25, 50, 75, 100
	
	// Time Score (0-100)
	if (.@time < 600) .@time_score = 100;       // < 10 min
	else if (.@time < 900) .@time_score = 80;   // < 15 min
	else if (.@time < 1200) .@time_score = 60;  // < 20 min
	else if (.@time < 1800) .@time_score = 40;  // < 30 min
	else .@time_score = 20;                     // > 30 min
	
	// Survival Score (0-100)
	if (.@deaths == 0) .@surv_score = 100;
	else if (.@deaths <= 2) .@surv_score = 80;
	else if (.@deaths <= 5) .@surv_score = 60;
	else if (.@deaths <= 10) .@surv_score = 40;
	else .@surv_score = 20;
	
	// Completion Score (0-100)
	.@complete_score = (.@floors_cleared * 100) / .@total_floors;
	
	// Efficiency Score (0-100)
	.@expected_kills = .@floors_cleared * 10;  // Average 10 per floor
	if (.@monsters_killed >= .@expected_kills) .@eff_score = 100;
	else .@eff_score = (.@monsters_killed * 100) / .@expected_kills;
	
	// ═══════════════════════════════════════
	// BONUS FOR OBJECTIVES
	// ═══════════════════════════════════════
	
	.@bonus_score = 0;
	.@bonus_count = 0;
	
	if (.@found_secret) {
		.@bonus_score += 20;
		.@bonus_count++;
	}
	
	if (.@killed_secret_boss) {
		.@bonus_score += 30;
		.@bonus_count++;
	}
	
	if (.@no_potions) {
		.@bonus_score += 25;
		.@bonus_count++;
	}
	
	if (.@perfect_waves >= .@total_waves) {
		.@bonus_score += 40;
		.@bonus_count++;
	}
	
	// ═══════════════════════════════════════
	// FINAL SCORE (weighted average)
	// ═══════════════════════════════════════
	
	.@final_score = (.@diff_score * 2 +      // Weight 2
	                  .@time_score * 2 +      // Weight 2
	                  .@surv_score * 3 +      // Weight 3
	                  .@complete_score * 2 +  // Weight 2
	                  .@eff_score * 1) / 10;  // Weight 1
	
	// Add bonus
	.@final_score += .@bonus_score;
	
	// Cap at 100
	if (.@final_score > 100) .@final_score = 100;
	
	// ═══════════════════════════════════════
	// DISPLAY REPORT
	// ═══════════════════════════════════════
	
	mapannounce .@map$, "─── SCORES ───", bc_map | bc_yellow;
	sleep 500;
	mapannounce .@map$, "Difficulty: " + .@diff_score + "/100", bc_map | bc_cyan;
	sleep 500;
	mapannounce .@map$, "Time: " + .@time_score + "/100", bc_map | bc_cyan;
	sleep 500;
	mapannounce .@map$, "Survival: " + .@surv_score + "/100", bc_map | bc_cyan;
	sleep 500;
	mapannounce .@map$, "Completion: " + .@complete_score + "/100", bc_map | bc_cyan;
	sleep 500;
	mapannounce .@map$, "Efficiency: " + .@eff_score + "/100", bc_map | bc_cyan;
	
	if (.@bonus_count > 0) {
		sleep 500;
		mapannounce .@map$, "─── BONUS (" + .@bonus_count + ") ───", bc_map | bc_green;
		
		if (.@found_secret) {
			sleep 300;
			mapannounce .@map$, "✓ Secret Room (+20)", bc_map | bc_green;
		}
		if (.@killed_secret_boss) {
			sleep 300;
			mapannounce .@map$, "✓ Secret Boss (+30)", bc_map | bc_green;
		}
		if (.@no_potions) {
			sleep 300;
			mapannounce .@map$, "✓ No Potions (+25)", bc_map | bc_green;
		}
		if (.@perfect_waves >= .@total_waves) {
			sleep 300;
			mapannounce .@map$, "✓ All Perfect Waves (+40)", bc_map | bc_green;
		}
	}
	
	sleep 1000;
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	mapannounce .@map$, "  FINAL SCORE: " + .@final_score + "/100 ", bc_map | bc_blue;
	mapannounce .@map$, "════════════════════════", bc_map | bc_blue;
	
	// ═══════════════════════════════════════
	// DETERMINE RANK
	// ═══════════════════════════════════════
	
	if (.@final_score >= 90) {
		.@rank$ = "SSS";
		.@rank_color = bc_blue;
	}
	else if (.@final_score >= 80) {
		.@rank$ = "SS";
		.@rank_color = bc_cyan;
	}
	else if (.@final_score >= 70) {
		.@rank$ = "S";
		.@rank_color = bc_green;
	}
	else if (.@final_score >= 60) {
		.@rank$ = "A";
		.@rank_color = bc_yellow;
	}
	else if (.@final_score >= 50) {
		.@rank$ = "B";
		.@rank_color = bc_yellow;
	}
	else if (.@final_score >= 40) {
		.@rank$ = "C";
		.@rank_color = bc_yellow;
	}
	else {
		.@rank$ = "D";
		.@rank_color = bc_red;
	}
	
	sleep 2000;
	mapannounce .@map$, "╔═══════════════════╗", .@rank_color;
	mapannounce .@map$, "║   RANK: " + .@rank$ + "        ║", .@rank_color;
	mapannounce .@map$, "╚═══════════════════╝", .@rank_color;
	
	// ═══════════════════════════════════════
	// CALCULATE REWARDS BY RANK
	// ═══════════════════════════════════════
	
	sleep 3000;
	mapannounce .@map$, "─── REWARDS ───", bc_map | bc_green;
	
	// Base per rank
	switch (.@rank$) {
		case "SSS":
			.@exp_base = 2000000;
			.@zeny_base = 200000;
			.@item_tier = 5;
			break;
		case "SS":
			.@exp_base = 1500000;
			.@zeny_base = 150000;
			.@item_tier = 4;
			break;
		case "S":
			.@exp_base = 1000000;
			.@zeny_base = 100000;
			.@item_tier = 3;
			break;
		case "A":
			.@exp_base = 700000;
			.@zeny_base = 70000;
			.@item_tier = 2;
			break;
		case "B":
			.@exp_base = 500000;
			.@zeny_base = 50000;
			.@item_tier = 2;
			break;
		case "C":
			.@exp_base = 300000;
			.@zeny_base = 30000;
			.@item_tier = 1;
			break;
		default:  // D
			.@exp_base = 100000;
			.@zeny_base = 10000;
			.@item_tier = 1;
			break;
	}
	
	// Display
	sleep 500;
	mapannounce .@map$, "EXP: " + .@exp_base, bc_map | bc_green;
	sleep 500;
	mapannounce .@map$, "Zeny: " + .@zeny_base, bc_map | bc_green;
	sleep 500;
	mapannounce .@map$, "Item Tier: " + .@item_tier, bc_map | bc_green;
	
	// ═══════════════════════════════════════
	// DELIVER REWARDS
	// ═══════════════════════════════════════
	
	sleep 2000;
	mapannounce .@map$, "Delivering...", bc_map | bc_yellow;
	
	getexp .@exp_base, .@exp_base / 2;
	Zeny += .@zeny_base;
	
	// Items per tier
	switch (.@item_tier) {
		case 5:  // SSS
			getitem 512, 1000;  // Apples
			getitem 607, 200;   // Yggdrasil Berry
			getitem 985, 10;    // Elunium
			// Chance of rare item
			if (rand(100) < 50) getitem 1229, 1;  // Rare weapon
			break;
			
		case 4:  // SS
			getitem 512, 500;
			getitem 607, 100;
			getitem 985, 5;
			if (rand(100) < 30) getitem 1229, 1;
			break;
			
		case 3:  // S
			getitem 512, 300;
			getitem 607, 50;
			getitem 985, 3;
			if (rand(100) < 15) getitem 1229, 1;
			break;
			
		case 2:  // A/B
			getitem 512, 200;
			getitem 607, 20;
			getitem 985, 1;
			break;
			
		case 1:  // C/D
			getitem 512, 100;
			getitem 607, 10;
			break;
	}
	
	sleep 2000;
	mapannounce .@map$, "Rewards delivered!", bc_map | bc_blue;
	
	// Save best rank
	if (.@rank$ == "SSS" || .@rank$ == "SS" || .@rank$ == "S") {
		// Register achievement, etc
		#best_rank$ = .@rank$;
		#best_score = .@final_score;
	}
	
	end;
}
```

---

## 📚 Lesson Summary

You learned:

✅ Fixed vs progressive rewards  
✅ Scaling factors (difficulty, time, performance)  
✅ Multi-factor score system  
✅ Bonus objectives  
✅ Rank system (SSS-D)  
✅ Tiered rewards  
✅ Random rare drops  
✅ Performance reports  

---

## 🔜 Next Lesson

In the next lesson: **Ranking and Clear Time** - global leaderboards!

---

**[→ Next Lesson: Ranking and Clear Time](lesson-12-ranking.md)**

[← Previous Lesson](lesson-10-boss-spawn.md) | [Back to Module](README.md)
