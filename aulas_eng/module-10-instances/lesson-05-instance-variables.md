# Lesson 05: Instance Variables

## 🎯 Lesson Objective

Completely master the instance variable system, understanding scope, persistence and use cases.

**Estimated duration:** 1 hour and 30 minutes  
**Level:** Intermediate-Advanced

---

## 📖 What Are Instance Variables?

**Instance Variables** are data saved INSIDE the instance, shared by everyone in it.

### Analogy:

```
Imagine a MEETING ROOM:

PERSONAL VARIABLE:
- Each person has their own cell phone
- Data is individual

INSTANCE VARIABLE:
- Whiteboard in the room
- EVERYONE sees and can write
- When room closes, erases everything
```

---

## 💡 Main Commands

### 1. `setinstancevar()`

**Sets a variable in the instance**

```javascript
setinstancevar("name", value, [instance_id]);
```

**Parameters:**
- `"name"` = Variable name (string)
- `value` = Value to save (int or string)
- `instance_id` = Instance ID (optional, uses current if omitted)

**Examples:**

```javascript
// Save number
setinstancevar("kills", 10);

// Save checkpoint
setinstancevar("checkpoint", 3);

// Save boss name
setinstancevar("boss_name$", "Baphomet");

// Save in specific instance
setinstancevar("stage", 2, .@instance_id);
```

### 2. `getinstancevar()`

**Reads a variable from the instance**

```javascript
.@value = getinstancevar("name", [instance_id]);
```

**Returns:**
- Saved value (int)
- 0 if doesn't exist
- String if ends with `$`

**Examples:**

```javascript
// Read kill count
.@kills = getinstancevar("kills");

// Read checkpoint
.@checkpoint = getinstancevar("checkpoint");

// Read string
.@boss$ = getinstancevar("boss_name$");

// Read from specific instance
.@stage = getinstancevar("stage", .@instance_id);
```

---

## 🔍 Scope and Persistence

### Variable Comparison:

```javascript
// ═══════════════════════════════════════
// 1. LOCAL VARIABLE (.@)
// ═══════════════════════════════════════
.@local = 10;
// Scope: Only this NPC/function
// Duration: Until script ends
// Sharing: None

// ═══════════════════════════════════════
// 2. TEMPORARY VARIABLE (@)
// ═══════════════════════════════════════
@temp = 20;
// Scope: Player (session)
// Duration: Until logout
// Sharing: None

// ═══════════════════════════════════════
// 3. PERMANENT VARIABLE (#)
// ═══════════════════════════════════════
#permanent = 30;
// Scope: Player (permanent)
// Duration: Forever (saved in database)
// Sharing: None

// ═══════════════════════════════════════
// 4. INSTANCE VARIABLE
// ═══════════════════════════════════════
setinstancevar("shared", 40);
// Scope: Entire instance
// Duration: Until instance destroyed
// Sharing: EVERYONE in instance!
```

### Visualization:

```
PLAYER A in Instance #1234:
    .@local = 5          ← Only he sees
    @temp = 10           ← Only he sees
    #permanent = 15      ← Only he sees (permanent)
    instancevar = 20     ← EVERYONE in #1234 sees!

PLAYER B in Instance #1234:
    .@local = 99         ← Different from A
    @temp = 88           ← Different from A
    #permanent = 77      ← Different from A
    instancevar = 20     ← SAME as A! (shared)
```

---

## 🎨 Practical Use Cases

### Case 1: Shared Kill Counter

```javascript
// ═══════════════════════════════════════
// PARTY NEEDS TO KILL 100 MONSTERS TOGETHER
// ═══════════════════════════════════════

OnMonsterKilled:
	// Get current counter
	.@kills = getinstancevar("total_kills");
	
	// Increment
	.@kills++;
	
	// Save back
	setinstancevar("total_kills", .@kills);
	
	// Announce to party
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Kills: " + .@kills + "/100", bc_map;
	
	// Check if completed
	if (.@kills >= 100) {
		mapannounce .@map$, "100 kills! Boss spawned!", bc_map | bc_green;
		donpcevent instance_npcname("Controller") + "::OnSpawnBoss";
	}
	
	end;
```

**Why use instancevar here?**
- ✅ EVERYONE sees same counter
- ✅ Any member can kill and counts
- ✅ Shared progress

### Case 2: Phase System

```javascript
// ═══════════════════════════════════════
// DUNGEON WITH 5 PROGRESSIVE PHASES
// ═══════════════════════════════════════

OnPhaseComplete:
	// Get current phase
	.@phase = getinstancevar("current_phase");
	
	// Advance
	.@phase++;
	setinstancevar("current_phase", .@phase);
	
	// Announce
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "=== PHASE " + .@phase + " ===", bc_map | bc_blue;
	
	// Execute phase
	switch (.@phase) {
		case 1:
			donpcevent instance_npcname("Controller") + "::OnPhase1";
			break;
		case 2:
			donpcevent instance_npcname("Controller") + "::OnPhase2";
			break;
		case 3:
			donpcevent instance_npcname("Controller") + "::OnPhase3";
			break;
		case 4:
			donpcevent instance_npcname("Controller") + "::OnPhase4";
			break;
		case 5:
			donpcevent instance_npcname("Controller") + "::OnPhase5";
			break;
	}
	
	end;
```

### Case 3: Checkpoint System

```javascript
// ═══════════════════════════════════════
// SAVE PROGRESS AT CHECKPOINTS
// ═══════════════════════════════════════

// When player reaches checkpoint
OnCheckpointReached:
	// Save position
	setinstancevar("checkpoint_x", 150);
	setinstancevar("checkpoint_y", 150);
	setinstancevar("checkpoint_floor", 3);
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "Checkpoint saved!", bc_map | bc_green;
	
	end;

// When player dies or re-enters
OnPlayerRespawn:
	// Load checkpoint
	.@x = getinstancevar("checkpoint_x");
	.@y = getinstancevar("checkpoint_y");
	.@floor = getinstancevar("checkpoint_floor");
	
	// Teleport
	.@map$ = instance_mapname("1@tower");
	warp .@map$, .@x, .@y;
	
	dispbottom "Returning to checkpoint on floor " + .@floor + "...";
	
	end;
```

### Case 4: Time Limit

```javascript
// ═══════════════════════════════════════
// DUNGEON WITH 30 MINUTE LIMIT
// ═══════════════════════════════════════

OnInstanceInit:
	// Save start time
	setinstancevar("start_time", gettimetick(2));
	
	// Start check timer
	initnpctimer;
	
	end;

OnTimer60000:  // Every 1 minute
	// Calculate elapsed time
	.@start = getinstancevar("start_time");
	.@now = gettimetick(2);
	.@elapsed = .@now - .@start;
	
	// Limit: 1800 seconds (30 minutes)
	.@remaining = 1800 - .@elapsed;
	
	if (.@remaining <= 0) {
		// Time's up!
		.@map$ = instance_mapname("1@tower");
		mapannounce .@map$, "TIME'S UP! Dungeon will close...", bc_map | bc_red;
		
		sleep 5000;
		mapwarp .@map$, "SavePoint", 0, 0;
		
		sleep 2000;
		instance_destroy(instance_id());
		
		end;
	}
	
	// Warnings
	.@mins = .@remaining / 60;
	
	if (.@mins == 10 || .@mins == 5 || .@mins == 1) {
		.@map$ = instance_mapname("1@tower");
		mapannounce .@map$, "Time remaining: " + .@mins + " minutes!", bc_map | bc_yellow;
	}
	
	// Continue timer
	initnpctimer;
	end;
```

### Case 5: Switches and Puzzles

```javascript
// ═══════════════════════════════════════
// PUZZLE: ACTIVATE 4 SWITCHES IN ORDER
// ═══════════════════════════════════════

1@tower,100,100,4	script	Switch 1#ins	CLEAR_NPC,{
	// Check if first
	.@activated = getinstancevar("switches_activated");
	
	if (.@activated != 0) {
		mes "This switch is already activated!";
		close;
	}
	
	// Activate
	setinstancevar("switches_activated", 1);
	
	mapannounce instance_mapname("1@tower"), 
	            "Switch 1 activated! (1/4)", 
	            bc_map | bc_green;
	
	close;
}

1@tower,120,100,4	script	Switch 2#ins	CLEAR_NPC,{
	.@activated = getinstancevar("switches_activated");
	
	if (.@activated != 1) {
		mes "You need to activate Switch 1 first!";
		close;
	}
	
	setinstancevar("switches_activated", 2);
	
	mapannounce instance_mapname("1@tower"), 
	            "Switch 2 activated! (2/4)", 
	            bc_map | bc_green;
	
	close;
}

1@tower,140,100,4	script	Switch 3#ins	CLEAR_NPC,{
	.@activated = getinstancevar("switches_activated");
	
	if (.@activated != 2) {
		mes "You need to activate Switch 2 first!";
		close;
	}
	
	setinstancevar("switches_activated", 3);
	
	mapannounce instance_mapname("1@tower"), 
	            "Switch 3 activated! (3/4)", 
	            bc_map | bc_green;
	
	close;
}

1@tower,160,100,4	script	Switch 4#ins	CLEAR_NPC,{
	.@activated = getinstancevar("switches_activated");
	
	if (.@activated != 3) {
		mes "You need to activate Switch 3 first!";
		close;
	}
	
	setinstancevar("switches_activated", 4);
	
	.@map$ = instance_mapname("1@tower");
	mapannounce .@map$, "All switches activated! Door unlocked!", bc_map | bc_blue;
	
	// Unlock door
	donpcevent instance_npcname("Door") + "::OnUnlock";
	
	close;
}
```

---

## ⚠️ Common Pitfalls

### Pitfall 1: Forgetting to Initialize

```javascript
// ❌ WRONG:
.@kills = getinstancevar("kills");
.@kills++;  // If doesn't exist, 0 + 1 = 1 (ok!)
setinstancevar("kills", .@kills);

// ✅ BETTER (clearer):
.@kills = getinstancevar("kills");
if (.@kills == 0) {
	// First time, initialize
	.@kills = 0;
}
.@kills++;
setinstancevar("kills", .@kills);
```

### Pitfall 2: Confusing Scope

```javascript
// ❌ WRONG:
OnMonsterKilled:
	@kills++;  // Only for this player!
	
	if (@kills >= 100) {
		// Will only trigger for who killed 100 alone!
	}
	end;

// ✅ CORRECT:
OnMonsterKilled:
	.@kills = getinstancevar("kills");
	.@kills++;
	setinstancevar("kills", .@kills);
	
	if (.@kills >= 100) {
		// Party total! ✅
	}
	end;
```

### Pitfall 3: Not Cleaning on Exit

```javascript
// ❌ WRONG:
// Instance destroyed
// Variables are automatically cleaned
// But if creating NEW instance and not initializing...

OnInstanceInit:
	// Assume "kills" exists...
	.@kills = getinstancevar("kills");
	// May have garbage from previous instance!

// ✅ CORRECT:
OnInstanceInit:
	// ALWAYS initialize at start
	setinstancevar("kills", 0);
	setinstancevar("phase", 1);
	setinstancevar("start_time", gettimetick(2));
	
	// Now yes!
	end;
```

---

## 📊 Comparison Table

| Aspect | Local Variable (.@) | Temp Variable (@) | Permanent Variable (#) | Instance Var |
|---------|---------------------|-------------------|------------------------|--------------|
| **Scope** | Only current script | Player (session) | Player (permanent) | Entire instance |
| **Duration** | Until script ends | Until logout | Forever | Until destroy instance |
| **Shared** | No | No | No | YES (all in instance) |
| **Persistence** | No | No | Yes (database) | No (memory) |
| **Performance** | Very fast | Fast | Slow (I/O) | Fast |
| **Typical Use** | Calculations | Temporary data | Progression | Shared progress |

---

## 🎯 Practical Exercise

Create a **Boss Phases** system using instance variables:

**Requirements:**
1. Boss has 3 phases (HP: 100%, 75%, 50%, 25%)
2. In each phase, he summons different minions
3. Party needs to kill all minions to continue
4. Save current phase in instance variable
5. If party dies, can resume from same phase

**Useful commands:**
- `setinstancevar("boss_phase", phase)`
- `getinstancevar("boss_phase")`
- `getmobhp()`
- `monster()` with event label

---

## 📚 Lesson Summary

You learned:

✅ What instance variables are  
✅ setinstancevar() and getinstancevar()  
✅ Differences between variable types  
✅ Scope and persistence  
✅ Practical use cases (counter, phases, checkpoint, timer, puzzles)  
✅ Common pitfalls and how to avoid  
✅ When to use each variable type  

---

## 🔜 Next Lesson

In the next lesson: **Timers and Limitations** - control time and cooldowns!

---

**[→ Next Lesson: Timers and Limitations](lesson-06-timers-limitacoes.md)**

[← Previous Lesson](lesson-04-solo-instances.md) | [Back to Module](README.md)
