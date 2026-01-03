# Lesson 04: Advanced Solo Instances

## 🎯 Lesson Objective

Master individual instances with progression systems, save points and re-entry.

**Estimated duration:** 1 hour and 30 minutes  
**Level:** Intermediate-Advanced

---

## 📖 What Makes a Solo Instance "Advanced"?

We saw simple solo instances in Lesson 02. Now let's go beyond:

### Advanced Features:

1. **Save/Checkpoint System** - Save progress
2. **Re-entry** - Return where you left off
3. **Stage Progression** - Different phases
4. **Smart Cooldown** - Limit entries
5. **Achievements and Ranking** - Solo competition
6. **Difficulty Choice** - Choose difficulty

---

## 💡 Fundamental Concepts

### 1. Persistent Instance Variables

```javascript
// Save progress IN INSTANCE (not on player)
setinstancevar("checkpoint", 1, instance_id());

// Read progress
.@checkpoint = getinstancevar("checkpoint", instance_id());
```

**Important difference:**

```javascript
// PLAYER variable
#checkpoint = 1;  // Permanent on char

// INSTANCE variable
setinstancevar("checkpoint", 1);  // Only exists in instance
```

**When to use each:**
- **Player:** Permanent progress (unlocks, achievements)
- **Instance:** Temporary progress (which phase, kills, etc)

### 2. Re-entry System

```javascript
OnInstanceInit:
	// Check if player already had progress
	.@checkpoint = getinstancevar("checkpoint");
	
	if (.@checkpoint > 0) {
		// Had progress! Restore
		mapannounce .@map$, "Welcome back! Restoring progress...", bc_map;
		
		// Teleport to checkpoint
		switch (.@checkpoint) {
			case 1: warp .@map$, 50, 50; break;
			case 2: warp .@map$, 100, 100; break;
			case 3: warp .@map$, 150, 150; break;
		}
	} else {
		// First time! Start from beginning
		mapannounce .@map$, "Welcome! Good luck!", bc_map;
	}
end;
```

### 3. Daily Cooldown

```javascript
// Check last clear
if (#last_solo_clear > 0) {
	// How long ago?
	.@time_passed = gettimetick(2) - #last_solo_clear;
	
	// 24h cooldown (86400 seconds)
	if (.@time_passed < 86400) {
		.@remaining = 86400 - .@time_passed;
		.@hours = .@remaining / 3600;
		.@mins = (.@remaining % 3600) / 60;
		
		mes "You already completed today!";
		mes "Time remaining: " + .@hours + "h " + .@mins + "m";
		close;
	}
}
```

---

## 🎨 Complete Script: Solo Tower Challenge

A progressive tower with checkpoints and ranking!

```javascript
//═══════════════════════════════════════════════════════════
// SOLO TOWER CHALLENGE
// 10 Floors | Checkpoints | Ranking | 24h Cooldown
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Tower Master	4_M_SAGE_A	{
	
	// ────────────────────────────────────
	// INTRODUCTION
	// ────────────────────────────────────
	
	mes "[Tower Master]";
	mes "Welcome to ^FF0000Solo Tower Challenge^000000!";
	mes " ";
	mes "A tower with 10 floors";
	mes "progressively more difficult!";
	next;
	
	// ────────────────────────────────────
	// MAIN MENU
	// ────────────────────────────────────
	
	switch (select("Enter Tower:View Ranking:View My Record:About")) {
		case 1: goto L_Enter;
		case 2: goto L_Ranking;
		case 3: goto L_Record;
		case 4: goto L_About;
	}
	
L_Enter:
	// ────────────────────────────────────
	// ENTRY CHECKS
	// ────────────────────────────────────
	
	// Minimum level
	if (BaseLevel < 99) {
		mes "[Tower Master]";
		mes "You need Base Level 99!";
		mes "Your level: " + BaseLevel;
		close;
	}
	
	// Check daily cooldown
	.@now = gettimetick(2);
	.@last_clear = #tower_last_clear;
	.@time_passed = .@now - .@last_clear;
	
	// 24 hours = 86400 seconds
	if (.@last_clear > 0 && .@time_passed < 86400) {
		mes "[Tower Master]";
		mes "^FF0000You already completed today!^000000";
		mes " ";
		
		.@remaining = 86400 - .@time_passed;
		.@hours = .@remaining / 3600;
		.@mins = (.@remaining % 3600) / 60;
		
		mes "Time remaining: ^0000FF" + .@hours + "h " + .@mins + "m^000000";
		mes " ";
		mes "Come back tomorrow!";
		close;
	}
	
	// Check if already in instance
	if (instance_id() > 0) {
		mes "[Tower Master]";
		mes "You're already in the tower!";
		mes " ";
		mes "Do you want to return?";
		next;
		
		if (select("Yes:No") == 1) {
			mes "Returning...";
			close2;
			instance_enter("1@tower");
			end;
		}
		close;
	}
	
	// ────────────────────────────────────
	// CHOOSE DIFFICULTY
	// ────────────────────────────────────
	
	mes "[Tower Master]";
	mes "Choose difficulty:";
	next;
	
	.@diff = select("Normal (100% EXP):Hard (150% EXP):Hell (200% EXP)");
	
	mes "[Tower Master]";
	
	switch (.@diff) {
		case 1:
			mes "^00FF00Normal^000000 selected!";
			.@difficulty = 1;
			break;
		case 2:
			mes "^FFD700Hard^000000 selected!";
			.@difficulty = 2;
			break;
		case 3:
			mes "^FF0000Hell^000000 selected!";
			.@difficulty = 3;
			break;
	}
	
	next;
	
	// ────────────────────────────────────
	// CREATE INSTANCE
	// ────────────────────────────────────
	
	mes "[Tower Master]";
	mes "Creating your private tower...";
	
	.@instance_id = instance_create("Solo Tower - " + strcharinfo(0), 0);
	
	if (.@instance_id < 0) {
		next;
		mes "^FF0000Error creating tower!^000000";
		close;
	}
	
	if (instance_attachmap("1@tower", .@instance_id) == "") {
		mes "^FF0000Error preparing map!^000000";
		instance_destroy(.@instance_id);
		close;
	}
	
	// Timeout: 1 hour
	instance_set_timeout(3600, 300, .@instance_id);
	
	// Save chosen difficulty
	setinstancevar("difficulty", .@difficulty, .@instance_id);
	
	// Save start time
	setinstancevar("start_time", gettimetick(2), .@instance_id);
	
	next;
	mes "[Tower Master]";
	mes "^00FF00Tower created!^000000";
	mes " ";
	mes "Good luck!";
	mes "Use checkpoints to save progress!";
	close2;
	
	instance_enter("1@tower");
	end;

L_Ranking:
	// ────────────────────────────────────
	// SHOW RANKING
	// ────────────────────────────────────
	
	mes "[Tower Master]";
	mes "^FFD700=== TOP 10 FASTEST CLEARS ===^000000";
	mes " ";
	
	// Here you would implement a ranking system
	// using SQL or arrays
	// Simplified example:
	
	mes "1st - PlayerName - 15m 32s";
	mes "2nd - OtherPlayer - 18m 45s";
	mes "3rd - ProGamer - 20m 12s";
	mes "...";
	
	close;

L_Record:
	// ────────────────────────────────────
	// YOUR PERSONAL RECORD
	// ────────────────────────────────────
	
	mes "[Tower Master]";
	mes "^FFD700Your Personal Record^000000";
	mes " ";
	
	if (#tower_best_time == 0) {
		mes "You haven't completed the tower yet!";
	} else {
		.@mins = #tower_best_time / 60;
		.@secs = #tower_best_time % 60;
		
		mes "Best time: ^00FF00" + .@mins + "m " + .@secs + "s^000000";
		mes "Difficulty: " + (#tower_best_diff == 1 ? "Normal" : (#tower_best_diff == 2 ? "Hard" : "Hell"));
		mes "Max floor: " + #tower_max_floor;
	}
	
	close;

L_About:
	mes "[Tower Master]";
	mes "^FFD700=== ABOUT THE TOWER ===^000000";
	mes " ";
	mes "- 10 progressive floors";
	mes "- Checkpoints every 3 floors";
	mes "- 24h cooldown";
	mes "- Time ranking";
	mes "- 3 difficulties";
	mes " ";
	mes "Rewards based on:";
	mes "• Difficulty";
	mes "• Time";
	mes "• Floor reached";
	close;
}

// ═══════════════════════════════════════
// TOWER CONTROLLER
// ═══════════════════════════════════════

1@tower,50,50,4	script	Tower Controller#solo	-1,{
end;

OnInstanceInit:
	.@map$ = instance_mapname("1@tower");
	
	// Check if has saved progress
	.@checkpoint = getinstancevar("current_floor");
	
	if (.@checkpoint > 0) {
		// Restore progress
		mapannounce .@map$, "Progress restored! Floor " + .@checkpoint, bc_map | bc_blue;
		
		// Start from checkpoint
		donpcevent instance_npcname("Tower Controller#solo") + "::OnFloor" + .@checkpoint;
	} else {
		// Start from floor 1
		mapannounce .@map$, "=== SOLO TOWER CHALLENGE ===", bc_map | bc_blue;
		sleep 2000;
		mapannounce .@map$, "Defeat all monsters to advance!", bc_map | bc_blue;
		sleep 2000;
		
		// Start floor 1
		donpcevent instance_npcname("Tower Controller#solo") + "::OnFloor1";
	}
	
	end;

// ────────────────────────────────────
// FLOOR 1
// ────────────────────────────────────
OnFloor1:
	.@map$ = instance_mapname("1@tower");
	.@diff = getinstancevar("difficulty");
	
	mapannounce .@map$, "=== FLOOR 1 ===", bc_map | bc_yellow;
	
	// Monster multiplier by difficulty
	.@count = 10 * .@diff;
	
	monster .@map$, 0, 0, "Poring", 1002, .@count,
	        instance_npcname("Tower Controller#solo") + "::OnFloor1Clear";
	
	.floor1_count = .@count;
	end;

OnFloor1Clear:
	.floor1_count--;
	if (.floor1_count > 0) end;
	
	// Floor completed!
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "FLOOR 1 completed! Next in 10s...", bc_map | bc_green;
	
	// Save progress
	setinstancevar("current_floor", 1);
	
	sleep 10000;
	donpcevent instance_npcname("Tower Controller#solo") + "::OnFloor2";
	end;

// ────────────────────────────────────
// FLOOR 2
// ────────────────────────────────────
OnFloor2:
	.@map$ = instance_mapname("1@tower");
	.@diff = getinstancevar("difficulty");
	
	mapannounce .@map$, "=== FLOOR 2 ===", bc_map | bc_yellow;
	
	.@count = 12 * .@diff;
	
	monster .@map$, 0, 0, "Drops", 1113, .@count,
	        instance_npcname("Tower Controller#solo") + "::OnFloor2Clear";
	
	.floor2_count = .@count;
	end;

OnFloor2Clear:
	.floor2_count--;
	if (.floor2_count > 0) end;
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "FLOOR 2 completed! Next in 10s...", bc_map | bc_green;
	
	setinstancevar("current_floor", 2);
	
	sleep 10000;
	donpcevent instance_npcname("Tower Controller#solo") + "::OnFloor3";
	end;

// ────────────────────────────────────
// FLOOR 3 - CHECKPOINT
// ────────────────────────────────────
OnFloor3:
	.@map$ = instance_mapname("1@tower");
	.@diff = getinstancevar("difficulty");
	
	mapannounce .@map$, "=== FLOOR 3 - CHECKPOINT ===", bc_map | bc_cyan;
	
	// Create checkpoint NPC
	monster .@map$, 100, 100, "Mini Boss", 1046, 1,
	        instance_npcname("Tower Controller#solo") + "::OnFloor3Clear";
	
	end;

OnFloor3Clear:
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "=== CHECKPOINT REACHED! ===", bc_map | bc_green;
	sleep 2000;
	mapannounce .@map$, "Progress saved! You can exit and return here.", bc_map | bc_green;
	
	setinstancevar("current_floor", 3);
	setinstancevar("checkpoint", 1);  // Checkpoint 1
	
	// Give checkpoint reward
	getmapxy(.@m$, .@x, .@y, UNITTYPE_PC);
	getexp 50000 * getinstancevar("difficulty"), 25000 * getinstancevar("difficulty");
	
	sleep 10000;
	
	// Continue or exit?
	mapannounce .@map$, "Continue when ready! 7 more floors!", bc_map | bc_yellow;
	
	// Here you would continue with other floors...
	// For brevity, let's skip to final floor
	
	sleep 30000;
	donpcevent instance_npcname("Tower Controller#solo") + "::OnFloor10";
	end;

// ────────────────────────────────────
// FLOOR 10 - FINAL
// ────────────────────────────────────
OnFloor10:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "=== FLOOR 10 - FINAL BOSS ===", bc_map | bc_red;
	sleep 2000;
	mapannounce .@map$, "Prepare for the final challenge!", bc_map | bc_red;
	
	sleep 5000;
	
	// Final boss scaled by difficulty
	.@diff = getinstancevar("difficulty");
	
	monster .@map$, 100, 100, "Tower Lord", 1039, 1,
	        instance_npcname("Tower Controller#solo") + "::OnTowerComplete";
	
	// Minions
	monster .@map$, 0, 0, "Minion", 1031, 5 * .@diff;
	
	end;

// ────────────────────────────────────
// TOWER COMPLETE!
// ────────────────────────────────────
OnTowerComplete:
	.@map$ = instance_mapname("1@tower");
	
	mapannounce .@map$, "=== TOWER COMPLETE! ===", bc_map | bc_blue;
	sleep 2000;
	mapannounce .@map$, "Congratulations on completing all 10 floors!", bc_map | bc_blue;
	
	// Calculate time
	.@start = getinstancevar("start_time");
	.@end = gettimetick(2);
	.@total_time = .@end - .@start;
	
	.@mins = .@total_time / 60;
	.@secs = .@total_time % 60;
	
	sleep 3000;
	mapannounce .@map$, "Total time: " + .@mins + "m " + .@secs + "s", bc_map | bc_yellow;
	
	// Save personal record
	.@diff = getinstancevar("difficulty");
	
	// If first clear OR beat record
	if (#tower_best_time == 0 || .@total_time < #tower_best_time) {
		attachrid(getmapusers(.@map$, 0));
		#tower_best_time = .@total_time;
		#tower_best_diff = .@diff;
		#tower_max_floor = 10;
		
		sleep 2000;
		mapannounce .@map$, "=== NEW PERSONAL RECORD! ===", bc_map | bc_green;
	}
	
	// Mark last clear (cooldown)
	#tower_last_clear = gettimetick(2);
	
	// Give final reward
	sleep 5000;
	mapannounce .@map$, "Distributing rewards...", bc_map | bc_yellow;
	
	.@multiplier = .@diff;  // 1x, 2x, 3x
	
	getexp 1000000 * .@multiplier, 500000 * .@multiplier;
	getitem 512, 500 * .@multiplier;
	getitem 607, 50 * .@multiplier;
	
	// Speed bonus (less than 30 min)
	if (.@total_time < 1800) {
		mapannounce .@map$, "SPEED BONUS! (+50% rewards)", bc_map | bc_green;
		getitem 607, 25;
	}
	
	// Close tower
	sleep 20000;
	mapannounce .@map$, "Tower will close in 10 seconds...", bc_map | bc_yellow;
	
	sleep 10000;
	mapwarp .@map$, "SavePoint", 0, 0;
	
	sleep 2000;
	instance_destroy(instance_id());
	
	end;
}

// ═══════════════════════════════════════
// CHECKPOINT NPC (INSIDE TOWER)
// ═══════════════════════════════════════

1@tower,50,100,4	script	Checkpoint NPC#tower	4_F_TELEPORTER	{
	mes "[Checkpoint]";
	mes "Progress saved!";
	mes " ";
	mes "You can exit safely.";
	mes "When returning, you'll start here!";
	next;
	
	mes "[Checkpoint]";
	mes "What do you want to do?";
	next;
	
	switch (select("Heal HP/SP:View Progress:Exit Tower:Continue")) {
		case 1:
			percentheal 100, 100;
			mes "Recovered!";
			close;
			
		case 2:
			.@floor = getinstancevar("current_floor");
			.@diff = getinstancevar("difficulty");
			
			mes "Current floor: " + .@floor + "/10";
			mes "Difficulty: " + (.@diff == 1 ? "Normal" : (.@diff == 2 ? "Hard" : "Hell"));
			close;
			
		case 3:
			mes "Exiting... Progress saved!";
			close2;
			warp "SavePoint", 0, 0;
			end;
			
		case 4:
			mes "Good luck!";
			close;
	}
}
```

---

## 🔍 Implemented Features

### ✅ 1. Checkpoint System

```javascript
setinstancevar("current_floor", 3);
setinstancevar("checkpoint", 1);

// On re-entry:
if (checkpoint > 0) {
	// Restore!
}
```

### ✅ 2. Daily Cooldown

```javascript
#tower_last_clear = gettimetick(2);

// Next entry:
if (now - #tower_last_clear < 86400) {
	// Blocked!
}
```

### ✅ 3. Difficulty Scaling

```javascript
.@count = base_count * difficulty;
// Normal: 1x
// Hard: 2x
// Hell: 3x
```

### ✅ 4. Ranking System

```javascript
if (#tower_best_time == 0 || time < #tower_best_time) {
	#tower_best_time = time;
	// New record!
}
```

### ✅ 5. Smart Re-entry

```javascript
OnInstanceInit:
	.@checkpoint = getinstancevar("current_floor");
	
	if (.@checkpoint > 0) {
		// Continue from where left off!
	}
```

---

## 📚 Lesson Summary

You learned:

✅ Instance vs player variables  
✅ Checkpoint systems  
✅ Re-entry with saved progress  
✅ Smart daily cooldown  
✅ Difficulty scaling  
✅ Personal ranking  
✅ Performance bonus  
✅ Complete progressive tower  

---

## 🔜 Next Lesson

In the next lesson: **Instance Variables** in depth - all the secrets!

---

**[→ Next Lesson: Instance Variables](lesson-05-instance-variables.md)**

[← Previous Lesson](lesson-03-party-instances.md) | [Back to Module](README.md)
