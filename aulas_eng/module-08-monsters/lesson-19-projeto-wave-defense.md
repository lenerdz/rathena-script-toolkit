# Lesson 19: PROJECT - Wave Defense System

## 🎯 Project Objective

Create a **complete Wave Defense System** with multiple waves, progressive spawn patterns, scalable difficulty, and rewards.

**Estimated duration:** 4h  
**Level:** Advanced  
**Prerequisite:** Lessons 01-18 completed

---

## 📖 Project Scope

### Mandatory Features

```
WAVE DEFENSE v1.0:
══════════════════

✅ WAVE MANAGEMENT
   • 10+ progressive waves
   • Increasing difficulty
   • Boss waves (5, 10, 15)

✅ SPAWN PATTERNS
   • Circle
   • Line
   • Grid
   • Multiple circles

✅ PROGRESSION
   • Mob quantity increases
   • Mob strength increases
   • Spawn rate increases

✅ PLAYER TRACKING
   • Current wave
   • Total kills
   • Total time
   • Performance

✅ REWARDS
   • Per wave
   • Performance bonus
   • Final rewards

✅ FAIL CONDITIONS
   • Player death = reset
   • Optional timeout

✅ UI/FEEDBACK
   • Wave announcements
   • Countdown
   • Progress tracking
```

---

## 🎓 Complete Implementation

```javascript
//═══════════════════════════════════════════════════════════
// WAVE DEFENSE SYSTEM v1.0
//═══════════════════════════════════════════════════════════

-	script	WaveDefenseSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// WAVE CONFIGURATION
	// ═══════════════════════════════════════
	
	.max_waves = 15;
	.arena_map$ = "prontera";
	.arena_x = 150;
	.arena_y = 150;
	
	// Wave database
	setarray .wave_mob_ids[0],
		1002,  // Wave 1-3: Poring
		1113,  // Wave 4-6: Drops
		1031,  // Wave 7-9: Poporing
		1046,  // Wave 10-12: Drops
		1039;  // Wave 13-15: Poporing
	
	debugmes "[WAVE DEFENSE] System initialized";
	end;

OnPlayerStart:
	if (@wave_active) {
		dispbottom "You're already in wave defense!";
		end;
	}
	
	@wave_active = 1;
	@current_wave = 0;
	@total_kills = 0;
	@wave_start_time = gettimetick(2);
	
	// Teleport to arena
	warp .arena_map$, .arena_x, .arena_y;
	
	sleep 1000;
	
	announce "╔════════════════════════════════╗", bc_self | bc_blue;
	announce "║  🌊 WAVE DEFENSE STARTED!      ║", bc_self | bc_blue;
	announce "║  Survive 15 waves!             ║", bc_self | bc_blue;
	announce "╚════════════════════════════════╝", bc_self | bc_blue;
	
	sleep 3000;
	
	donpcevent "WaveDefenseSystem::OnNextWave";
	end;

OnNextWave:
	if (!@wave_active) end;
	
	@current_wave++;
	
	if (@current_wave > .max_waves) {
		donpcevent "WaveDefenseSystem::OnComplete";
		end;
	}
	
	killmonster .arena_map$, "WaveDefenseSystem::OnMobKilled";
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_yellow;
	announce "   🌊 WAVE " + @current_wave + "/" + .max_waves, bc_self | bc_yellow;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_yellow;
	
	// Boss waves
	if (@current_wave % 5 == 0) {
		announce "⚠️ BOSS WAVE! ⚠️", bc_self | bc_red;
		sleep 3000;
		donpcevent "WaveDefenseSystem::OnSpawnBossWave";
		end;
	}
	
	sleep 3000;
	
	donpcevent "WaveDefenseSystem::OnSpawnWave";
	end;

OnSpawnWave:
	.@wave = @current_wave;
	
	// Mob ID based on wave
	.@mob_index = (.@wave - 1) / 3;
	if (.@mob_index >= getarraysize(.wave_mob_ids)) {
		.@mob_index = getarraysize(.wave_mob_ids) - 1;
	}
	.@mob_id = .wave_mob_ids[.@mob_index];
	
	// Quantity grows with wave
	.@base_count = 5;
	.@count = .@base_count + (.@wave * 2);
	
	@wave_mobs_left = .@count;
	
	// Patterns per wave
	.@pattern = .@wave % 4;
	
	switch (.@pattern) {
		case 0:
			announce "Pattern: CIRCLE", bc_self | bc_green;
			donpcevent "WaveDefenseSystem::OnSpawnCircle";
			break;
		
		case 1:
			announce "Pattern: LINE", bc_self | bc_green;
			donpcevent "WaveDefenseSystem::OnSpawnLine";
			break;
		
		case 2:
			announce "Pattern: GRID", bc_self | bc_green;
			donpcevent "WaveDefenseSystem::OnSpawnGrid";
			break;
		
		case 3:
			announce "Pattern: MULTI-CIRCLE", bc_self | bc_green;
			donpcevent "WaveDefenseSystem::OnSpawnMultiCircle";
			break;
	}
	
	end;

OnSpawnCircle:
	.@wave = @current_wave;
	.@mob_id = .wave_mob_ids[(.@wave - 1) / 3];
	.@count = @wave_mobs_left;
	
	.@pi = 3.14159;
	.@radius = 10;
	.@angle_step = (2 * .@pi) / .@count;
	
	for (.@i = 0; .@i < .@count; .@i++) {
		.@angle = .@i * .@angle_step;
		.@x = .arena_x + (.@radius * cos(.@angle));
		.@y = .arena_y + (.@radius * sin(.@angle));
		
		monster .arena_map$, .@x, .@y, "Wave " + .@wave, .@mob_id, 1, "WaveDefenseSystem::OnMobKilled";
	}
	
	end;

OnSpawnLine:
	.@wave = @current_wave;
	.@mob_id = .wave_mob_ids[(.@wave - 1) / 3];
	.@count = @wave_mobs_left;
	
	.@start_x = .arena_x - 15;
	.@start_y = .arena_y;
	.@end_x = .arena_x + 15;
	.@end_y = .arena_y;
	
	for (.@i = 0; .@i < .@count; .@i++) {
		.@progress = .@i / (.@count - 1.0);
		.@x = .@start_x + ((.@end_x - .@start_x) * .@progress);
		.@y = .@start_y + ((.@end_y - .@start_y) * .@progress);
		
		monster .arena_map$, .@x, .@y, "Wave " + .@wave, .@mob_id, 1, "WaveDefenseSystem::OnMobKilled";
	}
	
	end;

OnSpawnGrid:
	.@wave = @current_wave;
	.@mob_id = .wave_mob_ids[(.@wave - 1) / 3];
	.@count = @wave_mobs_left;
	
	.@spacing = 5;
	.@grid_size = ceil(sqrt(.@count));
	.@spawned = 0;
	
	for (.@row = 0; .@row < .@grid_size && .@spawned < .@count; .@row++) {
		for (.@col = 0; .@col < .@grid_size && .@spawned < .@count; .@col++) {
			.@x = (.arena_x - ((.@grid_size - 1) * .@spacing / 2)) + (.@col * .@spacing);
			.@y = (.arena_y - ((.@grid_size - 1) * .@spacing / 2)) + (.@row * .@spacing);
			
			monster .arena_map$, .@x, .@y, "Wave " + .@wave, .@mob_id, 1, "WaveDefenseSystem::OnMobKilled";
			.@spawned++;
		}
	}
	
	end;

OnSpawnMultiCircle:
	.@wave = @current_wave;
	.@mob_id = .wave_mob_ids[(.@wave - 1) / 3];
	.@count = @wave_mobs_left;
	
	.@pi = 3.14159;
	.@count_per_circle = .@count / 2;
	
	// Inner circle
	.@radius1 = 7;
	.@angle_step1 = (2 * .@pi) / .@count_per_circle;
	
	for (.@i = 0; .@i < .@count_per_circle; .@i++) {
		.@angle = .@i * .@angle_step1;
		.@x = .arena_x + (.@radius1 * cos(.@angle));
		.@y = .arena_y + (.@radius1 * sin(.@angle));
		
		monster .arena_map$, .@x, .@y, "Inner", .@mob_id, 1, "WaveDefenseSystem::OnMobKilled";
	}
	
	// Outer circle
	.@radius2 = 15;
	.@count_outer = .@count - .@count_per_circle;
	.@angle_step2 = (2 * .@pi) / .@count_outer;
	
	for (.@i = 0; .@i < .@count_outer; .@i++) {
		.@angle = .@i * .@angle_step2;
		.@x = .arena_x + (.@radius2 * cos(.@angle));
		.@y = .arena_y + (.@radius2 * sin(.@angle));
		
		monster .arena_map$, .@x, .@y, "Outer", .@mob_id, 1, "WaveDefenseSystem::OnMobKilled";
	}
	
	end;

OnSpawnBossWave:
	.@wave = @current_wave;
	
	// Boss + minions
	monster .arena_map$, .arena_x, .arena_y, "[BOSS] Wave " + .@wave, 1046, 1, "WaveDefenseSystem::OnBossKilled";
	
	// 4 minions
	monster .arena_map$, .arena_x, .arena_y - 5, "Minion", 1031, 1, "WaveDefenseSystem::OnMobKilled";
	monster .arena_map$, .arena_x, .arena_y + 5, "Minion", 1031, 1, "WaveDefenseSystem::OnMobKilled";
	monster .arena_map$, .arena_x - 5, .arena_y, "Minion", 1031, 1, "WaveDefenseSystem::OnMobKilled";
	monster .arena_map$, .arena_x + 5, .arena_y, "Minion", 1031, 1, "WaveDefenseSystem::OnMobKilled";
	
	@wave_mobs_left = 5;
	
	end;

OnMobKilled:
	if (!@wave_active) end;
	
	@wave_mobs_left--;
	@total_kills++;
	
	dispbottom "Remaining: " + @wave_mobs_left + " mobs";
	
	if (@wave_mobs_left <= 0) {
		announce "✓ Wave " + @current_wave + " complete!", bc_self | bc_green;
		
		// Reward per wave
		.@reward = 10000 * @current_wave;
		getexp .@reward, .@reward / 2;
		
		// Heal between waves
		percentheal 100, 100;
		
		sleep 3000;
		donpcevent "WaveDefenseSystem::OnNextWave";
	}
	
	end;

OnBossKilled:
	announce "✓ BOSS DEFEATED!", bc_self | bc_red;
	
	// Boss bonus
	getexp 100000, 50000;
	getitem 607, 1;
	
	@wave_mobs_left = 0;
	
	sleep 3000;
	donpcevent "WaveDefenseSystem::OnNextWave";
	
	end;

OnComplete:
	@wave_active = 0;
	
	.@total_time = gettimetick(2) - @wave_start_time;
	.@minutes = .@total_time / 60;
	.@seconds = .@total_time % 60;
	
	announce "╔════════════════════════════════╗", bc_self | bc_green;
	announce "║  🏆 WAVE DEFENSE COMPLETE!     ║", bc_self | bc_green;
	announce "║  Time: " + .@minutes + "m " + .@seconds + "s", bc_self | bc_green;
	announce "║  Kills: " + @total_kills, bc_self | bc_green;
	announce "╚════════════════════════════════╝", bc_self | bc_green;
	
	// Final rewards
	getexp 500000, 250000;
	Zeny += 500000;
	getitem 512, 1000;
	
	end;

OnPlayerDied:
	if (!@wave_active) end;
	
	@wave_active = 0;
	
	announce "☠️ You were defeated on wave " + @current_wave + "!", bc_self | bc_red;
	
	// Clear mobs
	killmonster .arena_map$, "WaveDefenseSystem::OnMobKilled";
	killmonster .arena_map$, "WaveDefenseSystem::OnBossKilled";
	
	end;
}

// ═══════════════════════════════════════════════════════════
// ENTRANCE NPC
// ═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Wave Defense	4_F_SISTER	{
	mes "[Wave Defense]";
	mes "15 wave challenge!";
	next;
	
	if (@wave_active) {
		mes "You're already in wave defense!";
		mes " ";
		mes "Current wave: " + @current_wave + "/15";
		mes "Kills: " + @total_kills;
		close;
	}
	
	mes "╔════════════════════════════════╗";
	mes "║  WAVE DEFENSE";
	mes "║  ";
	mes "║  • 15 Progressive waves";
	mes "║  • Boss waves (5, 10, 15)";
	mes "║  • Varied patterns";
	mes "║  • Increasing difficulty";
	mes "║  ";
	mes "║  Rewards:";
	mes "║  • EXP per wave";
	mes "║  • 500k Zeny final";
	mes "║  • Rare items";
	mes "╚════════════════════════════════╝";
	next;
	
	if (select("Enter:Exit") == 2) {
		mes "See you!";
		close;
	}
	
	if (BaseLevel < 30) {
		mes "Minimum level: 30";
		close;
	}
	
	mes "Ready?";
	next;
	
	if (select("YES!:No") == 1) {
		mes "Good luck!";
		close2;
		
		donpcevent "WaveDefenseSystem::OnPlayerStart";
		end;
	}
	
	close;
}

// ═══════════════════════════════════════════════════════════
// DEATH HANDLER
// ═══════════════════════════════════════════════════════════

-	script	WaveDefense_DeathHandler	-1,{
end;

OnPCDieEvent:
	if (@wave_active) {
		donpcevent "WaveDefenseSystem::OnPlayerDied";
	}
	end;
}
```

---

## 📚 Project Summary

You created:

✅ **15 waves** progressive  
✅ **4 patterns** different spawns  
✅ **Boss waves** every 5 waves  
✅ **Scalable difficulty**  
✅ **Progressive rewards**  
✅ **Death handling**  
✅ **Complete UI**  

---

## 🔗 Next Steps

**Next Lesson:** [FINAL PROJECT - Dungeon Boss Rush](lesson-20-projeto-final.md)

In the last lesson you'll create:
- Complete dungeon
- Boss rush system
- Global ranking
- Integrated system

**Get ready for:** The module's final project!

---

**[→ Next Lesson: FINAL PROJECT](lesson-20-projeto-final.md)**

[← Previous Lesson: Boss System Project](lesson-18-projeto-boss-system.md) | [Back to Module 8](README.md) | [📚 General Index](../README.md)
