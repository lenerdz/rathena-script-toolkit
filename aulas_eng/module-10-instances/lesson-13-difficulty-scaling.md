# Lesson 13: Difficulty Scaling

## 🎯 Lesson Objective

Implement systems that dynamically adjust difficulty based on party size, player levels, and user choice.

**Estimated Duration:** 1 hour and 30 minutes  
**Level:** Advanced

---

## 📖 What Is Difficulty Scaling?

**Difficulty Scaling** = Automatically adjust difficulty to balance the challenge.

### Problem Without Scaling:

```
Party of 1 player: Too difficult ❌
Party of 12 players: Too easy ❌
```

### With Scaling:

```
Party of 1: Few monsters, low HP ✅
Party of 12: Many monsters, high HP ✅
```

---

## 💡 Types of Scaling

### 1. **Party Size Scaling**
Adjusts based on the number of players.

### 2. **Level Scaling**
Adjusts based on the party's average level.

### 3. **Manual Difficulty**
Player chooses (Normal/Hard/Hell).

### 4. **Dynamic Scaling**
Adjusts in real-time during the dungeon.

---

## 🎨 Party Size Scaling

```javascript
//═══════════════════════════════════════════════════════════
// PARTY SIZE SCALING
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	PartySizeScaling	FAKE_NPC,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	
	// Count players
	.@party_id = getinstancevar("party_id");
	.@party_size = getpartymember(.@party_id, 0);
	
	// Save
	setinstancevar("party_size", .@party_size);
	
	mapannounce .@map$, "Party size: " + .@party_size + " players", bc_map | bc_blue;
	mapannounce .@map$, "Difficulty will be adjusted!", bc_map | bc_blue;
	
	sleep 3000;
	
	// Start dungeon
	donpcevent instance_npcname("PartySizeScaling") + "::OnSpawnWave";
	
	end;

OnSpawnWave:
	.@map$ = instance_mapname("1@tower");
	.@party_size = getinstancevar("party_size");
	
	// ═══════════════════════════════════════
	// CALCULATE SCALING
	// ═══════════════════════════════════════
	
	// Base: For 1 player
	.@base_mob_count = 10;
	.@base_mob_hp_mult = 100;  // 100% (1.0x)
	
	// Scaling:
	// - Quantity: Linear (10 per player)
	// - HP: Logarithmic (less than linear)
	
	.@scaled_count = .@base_mob_count * .@party_size;
	
	// HP scaling: 100% + (party_size - 1) * 30%
	// 1 player = 100%
	// 2 players = 130%
	// 3 players = 160%
	// etc...
	.@scaled_hp_mult = 100 + ((.@party_size - 1) * 30);
	
	// Save to apply to monsters
	setinstancevar("mob_hp_mult", .@scaled_hp_mult);
	
	mapannounce .@map$, "Monsters: " + .@scaled_count, bc_map | bc_yellow;
	mapannounce .@map$, "HP Scaling: " + .@scaled_hp_mult + "%", bc_map | bc_yellow;
	
	sleep 2000;
	
	// Spawn monsters
	monster .@map$, 0, 0, "Scaled Monster", 1002, .@scaled_count,
	        instance_npcname("PartySizeScaling") + "::OnMonsterSpawned";
	
	end;

OnMonsterSpawned:
	// Adjust HP of newly spawned monster
	
	.@mob_gid = killedrid;  // Get monster GID that triggered
	.@hp_mult = getinstancevar("mob_hp_mult");
	
	// Get max HP
	.@max_hp = getunitdata(.@mob_gid, UMOB_MAXHP);
	
	// Apply scaling
	.@new_max_hp = (.@max_hp * .@hp_mult) / 100;
	
	// Set new HP
	setunitdata .@mob_gid, UMOB_MAXHP, .@new_max_hp;
	setunitdata .@mob_gid, UMOB_HP, .@new_max_hp;
	
	end;
}
```

---

## 🔥 Level-Based Scaling

```javascript
//═══════════════════════════════════════════════════════════
// LEVEL-BASED SCALING
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	LevelScaling	FAKE_NPC,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	.@party_id = getinstancevar("party_id");
	
	// ═══════════════════════════════════════
	// CALCULATE PARTY AVERAGE LEVEL
	// ═══════════════════════════════════════
	
	.@party_count = getpartymember(.@party_id, 0);
	.@total_level = 0;
	
	for (.@i = 0; .@i < .@party_count; .@i++) {
		.@member_aid = getpartymember(.@party_id, 1, .@i);
		.@member_name$ = getpartymember(.@party_id, 2, .@i);
		
		// Temporarily attach to get level
		if (attachrid(.@member_aid)) {
			.@total_level += BaseLevel;
			detachrid();
		}
	}
	
	.@avg_level = .@total_level / .@party_count;
	
	setinstancevar("party_avg_level", .@avg_level);
	
	mapannounce .@map$, "Party average level: " + .@avg_level, bc_map | bc_blue;
	
	// ═══════════════════════════════════════
	// DETERMINE MONSTER TIER
	// ═══════════════════════════════════════
	
	if (.@avg_level < 50) {
		// Tier 1: Low level
		setinstancevar("mob_tier", 1);
		setarray .@mob_pool[0], 1002, 1113, 1031;  // Poring, Drops, Poporing
		.@tier_name$ = "Beginner";
	}
	else if (.@avg_level < 80) {
		// Tier 2: Mid level
		setinstancevar("mob_tier", 2);
		setarray .@mob_pool[0], 1046, 1096, 1582;  // Orc Warrior, Angeling, Deviling
		.@tier_name$ = "Intermediate";
	}
	else {
		// Tier 3: High level
		setinstancevar("mob_tier", 3);
		setarray .@mob_pool[0], 1039, 1159, 1120;  // Baphomet Jr, Orc Hero, Ghostring
		.@tier_name$ = "Advanced";
	}
	
	// Save pool
	copyarray $@instance_mob_pool[0], .@mob_pool[0], getarraysize(.@mob_pool);
	setinstancevar("mob_pool_size", getarraysize(.@mob_pool));
	
	mapannounce .@map$, "Monster tier: " + .@tier_name$, bc_map | bc_yellow;
	
	sleep 3000;
	
	// Spawn
	donpcevent instance_npcname("LevelScaling") + "::OnSpawnMobs";
	
	end;

OnSpawnMobs:
	.@map$ = instance_mapname("1@tower");
	.@pool_size = getinstancevar("mob_pool_size");
	
	// Choose random monster from pool
	.@mob_id = $@instance_mob_pool[rand(.@pool_size)];
	
	// Spawn 20 monsters
	monster .@map$, 0, 0, "--ja--", .@mob_id, 20;
	
	end;
}
```

---

## 🎮 Manual Difficulty Selection

```javascript
//═══════════════════════════════════════════════════════════
// MANUAL DIFFICULTY SELECTION
//═══════════════════════════════════════════════════════════

prontera,165,155,4	script	Difficulty Dungeon	4_M_KNIGHT_SILVER	{
	
	mes "[Difficulty Master]";
	mes "Choose difficulty:";
	next;
	
	// ═══════════════════════════════════════
	// DIFFICULTY MENU
	// ═══════════════════════════════════════
	
	mes "[Difficulty Master]";
	mes "^00FF00Normal^000000";
	mes "  - Monsters: 100%";
	mes "  - HP: 100%";
	mes "  - Reward: 100%";
	mes " ";
	mes "^FFD700Hard^000000";
	mes "  - Monsters: 150%";
	mes "  - HP: 200%";
	mes "  - Reward: 200%";
	mes " ";
	mes "^FF0000Hell^000000";
	mes "  - Monsters: 200%";
	mes "  - HP: 300%";
	mes "  - Reward: 300%";
	next;
	
	.@choice = select("Normal:Hard:Hell:Cancel");
	
	if (.@choice == 4) close;
	
	// ═══════════════════════════════════════
	// CREATE INSTANCE WITH DIFFICULTY
	// ═══════════════════════════════════════
	
	.@instance_id = instance_create("Difficulty Dungeon", 0);
	
	if (.@instance_id < 0) {
		mes "Error!";
		close;
	}
	
	instance_attachmap("1@tower", .@instance_id);
	
	// Save chosen difficulty
	setinstancevar("difficulty", .@choice, .@instance_id);
	
	// Apply multipliers
	switch (.@choice) {
		case 1:  // Normal
			setinstancevar("mob_count_mult", 100, .@instance_id);
			setinstancevar("mob_hp_mult", 100, .@instance_id);
			setinstancevar("reward_mult", 100, .@instance_id);
			.@diff_name$ = "Normal";
			break;
			
		case 2:  // Hard
			setinstancevar("mob_count_mult", 150, .@instance_id);
			setinstancevar("mob_hp_mult", 200, .@instance_id);
			setinstancevar("reward_mult", 200, .@instance_id);
			.@diff_name$ = "Hard";
			break;
			
		case 3:  // Hell
			setinstancevar("mob_count_mult", 200, .@instance_id);
			setinstancevar("mob_hp_mult", 300, .@instance_id);
			setinstancevar("reward_mult", 300, .@instance_id);
			.@diff_name$ = "Hell";
			break;
	}
	
	mes "[Difficulty Master]";
	mes "Difficulty: ^FF0000" + .@diff_name$ + "^000000";
	mes "Good luck!";
	close2;
	
	instance_enter("1@tower");
	end;
}

// Inside the instance
1@tower,1,1,0	script	DiffController	FAKE_NPC,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	
	// Get multipliers
	.@mob_count_mult = getinstancevar("mob_count_mult");
	.@mob_hp_mult = getinstancevar("mob_hp_mult");
	.@reward_mult = getinstancevar("reward_mult");
	
	mapannounce .@map$, "Active multipliers:", bc_map | bc_blue;
	mapannounce .@map$, "Monsters: " + .@mob_count_mult + "%", bc_map | bc_cyan;
	mapannounce .@map$, "HP: " + .@mob_hp_mult + "%", bc_map | bc_cyan;
	mapannounce .@map$, "Rewards: " + .@reward_mult + "%", bc_map | bc_green;
	
	sleep 3000;
	
	// Spawn with multipliers
	.@base_count = 10;
	.@scaled_count = (.@base_count * .@mob_count_mult) / 100;
	
	monster .@map$, 0, 0, "Scaled Monster", 1002, .@scaled_count,
	        instance_npcname("DiffController") + "::OnMobSpawn";
	
	end;

OnMobSpawn:
	// Apply HP scaling
	.@mob_hp_mult = getinstancevar("mob_hp_mult");
	
	// Get the monster that just spawned
	.@mob_gid = $@mobid[0];  // Last spawned monster
	
	.@max_hp = getunitdata(.@mob_gid, UMOB_MAXHP);
	.@new_max_hp = (.@max_hp * .@mob_hp_mult) / 100;
	
	setunitdata .@mob_gid, UMOB_MAXHP, .@new_max_hp;
	setunitdata .@mob_gid, UMOB_HP, .@new_max_hp;
	
	end;

OnComplete:
	// Give rewards with multiplier
	.@reward_mult = getinstancevar("reward_mult");
	
	.@base_exp = 100000;
	.@final_exp = (.@base_exp * .@reward_mult) / 100;
	
	getexp .@final_exp, .@final_exp / 2;
	
	end;
}
```

---

## ⚡ Dynamic Real-Time Scaling

```javascript
//═══════════════════════════════════════════════════════════
// DYNAMIC SCALING IN REAL-TIME
// Adjusts if players leave/enter
//═══════════════════════════════════════════════════════════

1@tower,1,1,0	script	DynamicScaling	FAKE_NPC,{
end;

OnInstanceInit:
	// Start monitoring
	initnpctimer;
	end;

OnTimer10000:  // Every 10 seconds
	.@map$ = instance_mapname("1@tower");
	
	// Count CURRENT players on map
	.@current_players = getmapusers(.@map$);
	.@previous_players = getinstancevar("player_count");
	
	// Changed?
	if (.@current_players != .@previous_players) {
		mapannounce .@map$, "Player count changed! (" + .@previous_players + " → " + .@current_players + ")", bc_map | bc_yellow;
		
		// Adjust difficulty
		donpcevent instance_npcname("DynamicScaling") + "::OnAdjustDifficulty";
		
		// Save new count
		setinstancevar("player_count", .@current_players);
	}
	
	// Continue monitoring
	initnpctimer;
	end;

OnAdjustDifficulty:
	.@map$ = instance_mapname("1@tower");
	.@player_count = getmapusers(.@map$);
	
	// If reduced a lot, reduce HP of current monsters
	if (.@player_count < getinstancevar("player_count")) {
		mapannounce .@map$, "Difficulty REDUCED!", bc_map | bc_green;
		
		// Reduce HP of all living monsters
		// (Loop through all mobs on map)
		// Simplified implementation
	}
	// If increased, spawn more monsters
	else {
		mapannounce .@map$, "Difficulty INCREASED!", bc_map | bc_red;
		
		.@extra_mobs = (.@player_count - getinstancevar("player_count")) * 5;
		monster .@map$, 0, 0, "Reinforcement", 1002, .@extra_mobs;
	}
	
	end;
}
```

---

## 📊 Recommended Scaling Table

| Players | Mob Count | Mob HP | Mob ATK | Rewards |
|---------|-----------|--------|---------|---------|
| 1 | 100% | 100% | 100% | 100% |
| 2 | 150% | 130% | 110% | 120% |
| 3 | 200% | 160% | 120% | 140% |
| 4 | 250% | 190% | 130% | 160% |
| 5 | 300% | 220% | 140% | 180% |
| 6+ | 350%+ | 250%+ | 150%+ | 200%+ |

---

## 📚 Lesson Summary

You learned:

✅ Party size scaling  
✅ Level-based scaling  
✅ Manual difficulty selection  
✅ Dynamic real-time scaling  
✅ HP/ATK/Count multipliers  
✅ Reward scaling  
✅ Monster tier systems  

---

## 🔜 Next Lesson

In the next lesson: **Multi-Floor Dungeons** - dungeons with multiple floors!

---

**[→ Next Lesson: Multi-Floor Dungeons](lesson-14-multi-floor.md)**

[← Previous Lesson](lesson-12-ranking.md) | [Back to Module](README.md)
