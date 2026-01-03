# Lesson 01: OnInit - Automatic System Initialization

## 🎯 Lesson Objective

Master the OnInit event completely, understanding its critical role in system initialization, when and how to use it, and best practices for creating robust and well-structured servers.

**Estimated duration:** 2h  
**Level:** Intermediate  
**Prerequisite:** Modules 1-5 complete

---

## 📖 Why Does This Matter?

Imagine you open a physical store. Before opening the doors to customers, you need to:
- Turn on the lights
- Set up the cash register
- Organize products on shelves
- Check inventory
- Prepare the staff

**OnInit is exactly that for your server!**

Without OnInit, your server would be like a store that opens with lights off, cash register turned off, and products disorganized. The "customers" (players) would enter a confusing and broken environment.

### Real World Analogy

```
STORE OPENING:                SERVER rAthena:
┌─────────────────────┐       ┌──────────────────────┐
│ 1. Open the door    │       │ 1. Server starts     │
│ 2. Turn on lights   │  ←→   │ 2. OnInit executes   │
│ 3. Prepare register │       │ 3. Variables defined │
│ 4. Organize store   │       │ 4. Systems ready     │
│ 5. Receive customers│       │ 5. Players connect   │
└─────────────────────┘       └──────────────────────┘
```

**OnInit** = The preparation that happens **BEFORE** players enter!

---

## 💡 What is OnInit?

OnInit is a **special label** (tag/event) that is executed automatically when:

1. **The server starts** for the first time
2. **Scripts are reloaded** (command `@reloadscript`)
3. **A specific NPC is loaded** individually

### How Does It Work Internally?

```
SERVER LIFECYCLE
=========================

┌────────────────────────────┐
│ Server Starting...         │
│ (map-server.exe)           │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ 1. Load .txt files         │
│    from scripts_custom.conf│
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ 2. Process each script     │
│    Register NPCs           │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ 3. EXECUTE OnInit OF ALL   │  ← Critical moment!
│    loaded scripts          │
└──────────┬─────────────────┘
           ↓
┌────────────────────────────┐
│ 4. Server becomes ACTIVE   │
│    Accepts connections     │
└────────────────────────────┘
           ↓
┌────────────────────────────┐
│ Main Loop:                 │
│ • OnClock (schedules)      │
│ • OnTimer (continuous)     │
│ • OnLogin (players)        │
│ • Various events           │
└────────────────────────────┘
```

**Important point:** OnInit executes **ONCE** when loading, **BEFORE** any player connects!

---

## 🔧 When to Use OnInit?

### ✅ Use OnInit For:

1. **Initialize global and NPC variables**
   ```javascript
   $server_name$ = "My Server";
   .healer_cost = 500;
   ```

2. **Spawn permanent monsters**
   ```javascript
   monster "prontera", 0, 0, "Poring", 1002, 50;
   ```

3. **Start automatic timers**
   ```javascript
   initnpctimer;
   ```

4. **Load configurations from database**
   ```javascript
   query_sql("SELECT config FROM settings", .@config$);
   ```

5. **Prepare complex systems**
   ```javascript
   donpcevent "EventSystem::OnPrepare";
   ```

### ❌ DON'T Use OnInit For:

1. **Interact with specific players**
   - There are no players online yet!

2. **Create infinite loops**
   ```javascript
   // ✗ NEVER DO THIS:
   OnInit:
       while(1) { }  // Freezes the server!
       end;
   ```

3. **Very slow operations**
   - OnInit blocks server initialization

4. **Process chat commands**
   - No one is online yet!

---

## 📝 Syntax and Structure

### Basic Structure of an NPC with OnInit

```javascript
// Visual format:

prontera,150,150,4    script    NPC Name    SPRITE_ID    {
    // ┌─────────────────────────────────────┐
    // │ INTERACTION CODE (when clicked)     │
    // └─────────────────────────────────────┘
    
    mes "[NPC]";
    mes "Hello!";
    close;

OnInit:
    // ┌──────────────────────────────────────┐
    // │ INITIALIZATION CODE (when loading)   │
    // └──────────────────────────────────────┘
    
    .variable = value;
    debugmes "NPC initialized!";
    end;
}
```

### Anatomy of OnInit

```javascript
OnInit:
  │    └─ Colon required
  └─ Exact label name (case-sensitive!)

    // Initialization code
    .config = 100;
    
    end;
    └─ end; required at the end!
```

**Important:** The label `OnInit:` must be written EXACTLY like this (with 'O' and 'I' uppercase).

---

## 🎓 Progressive Examples

### Example 1: Basic - Initialize Simple Variable

**Objective:** Create an NPC that counts how many times it was initialized.

```javascript
prontera,150,150,4	script	Init Counter	4_M_SAGE_C	{
	mes "[Counter]";
	mes "This NPC has been initialized!";
	mes " ";
	mes "Total initializations: " + $init_counter;
	close;

OnInit:
	// Increment global counter
	$init_counter++;
	
	// Log in server console
	debugmes "[INIT] Counter initialized. Total: " + $init_counter;
	
	end;
}
```

**Test:**
1. Load the script
2. Use `@reloadscript` in game
3. See the counter increase!

---

### Example 2: Intermediate - NPC Configurations

**Objective:** Healer NPC with configurable price via OnInit.

```javascript
prontera,155,150,4	script	Healer Pro	1_F_PRIEST	{
	mes "[Healer]";
	mes "Full heal for " + .heal_cost + " Zeny!";
	next;
	
	// Check Zeny
	if (Zeny < .heal_cost) {
		mes "[Healer]";
		mes "You don't have enough Zeny!";
		mes " ";
		mes "Required: ^FF0000" + .heal_cost + "z^000000";
		mes "You have: ^00FF00" + Zeny + "z^000000";
		close;
	}
	
	// Charge and heal
	Zeny -= .heal_cost;
	percentheal 100, 100;
	
	mes "[Healer]";
	mes "You have been healed!";
	close;

OnInit:
	// ═══════════════════════════════════════
	// HEALER CONFIGURATIONS
	// ═══════════════════════════════════════
	
	.heal_cost = 500;        // Heal cost
	.min_level = 1;          // Minimum level
	.enabled = 1;            // 1 = active, 0 = disabled
	
	// Initialization log
	debugmes "════════════════════════════════";
	debugmes "[INIT] Healer Pro loaded";
	debugmes "       Cost: " + .heal_cost + "z";
	debugmes "       Min level: " + .min_level;
	debugmes "       Status: " + (.enabled ? "Active" : "Disabled");
	debugmes "════════════════════════════════";
	
	end;
}
```

**Why is this better?**
- Centralized configurations in OnInit
- Easy to modify price without touching logic
- Clear initialization logs
- Organized code

---

### Example 3: Advanced - Boss Spawn System

**Objective:** Complete system that spawns bosses at specific times.

```javascript
-	script	BossSpawnSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// SYSTEM CONFIGURATIONS
	// ═══════════════════════════════════════
	
	debugmes "════════════════════════════════════════";
	debugmes "  BOSS SPAWN SYSTEM - INITIALIZING";
	debugmes "════════════════════════════════════════";
	
	// Global variables
	$boss_active = 0;           // Is boss alive?
	$boss_kills = 0;            // Total kills since boot
	$last_killer$ = "";         // Last player who killed
	
	// System configurations
	.boss_id = 1046;            // Mob ID (Doppelganger)
	.boss_name$ = "World Boss"; // Boss name
	.spawn_map$ = "prontera";   // Spawn map
	.spawn_x = 150;             // X coordinate
	.spawn_y = 150;             // Y coordinate
	.respawn_time = 7200;       // 2 hours in seconds
	
	// Schedule of times (hours when boss spawns)
	setarray .spawn_hours[0], 12, 18, 21;  // Noon, 6PM, 9PM
	
	debugmes "[1/3] Configurations loaded";
	debugmes "      Boss: " + .boss_name$ + " (ID " + .boss_id + ")";
	debugmes "      Map: " + .spawn_map$ + " (" + .spawn_x + "," + .spawn_y + ")";
	debugmes "      Times: 12:00, 18:00, 21:00";
	
	// ═══════════════════════════════════════
	// INITIAL SPAWN
	// ═══════════════════════════════════════
	
	// Spawn boss immediately on start
	callsub(S_SpawnBoss);
	
	debugmes "[2/3] Initial boss spawned";
	
	// ═══════════════════════════════════════
	// REGISTER TIME EVENTS
	// ═══════════════════════════════════════
	
	// OnClock doesn't need to be registered, just exist
	
	debugmes "[3/3] Schedule system registered";
	debugmes "";
	debugmes "════════════════════════════════════════";
	debugmes "  BOSS SPAWN SYSTEM ACTIVE!";
	debugmes "════════════════════════════════════════";
	
	end;

// ═══════════════════════════════════════
// SUBROUTINE: SPAWN BOSS
// ═══════════════════════════════════════

S_SpawnBoss:
	// Check if boss already exists
	if ($boss_active) {
		debugmes "[BOSS] Spawn attempt ignored - boss already exists";
		return;
	}
	
	// Spawn boss with death event
	monster .spawn_map$, .spawn_x, .spawn_y, .boss_name$, .boss_id, 1, 
	        "BossSpawnSystem::OnBossDead";
	
	$boss_active = 1;
	
	// Global announcement
	announce "═════════════════════════════════", bc_all | bc_blue;
	announce "  ⚔ " + .boss_name$ + " HAS APPEARED! ⚔", bc_all | bc_blue;
	announce "  Location: " + .spawn_map$ + " (" + .spawn_x + "," + .spawn_y + ")", bc_all | bc_blue;
	announce "═════════════════════════════════", bc_all | bc_blue;
	
	debugmes "[BOSS] " + .boss_name$ + " spawned at " + .spawn_map$;
	
	return;

// ═══════════════════════════════════════
// EVENT: BOSS DIED
// ═══════════════════════════════════════

OnBossDead:
	$boss_active = 0;
	$boss_kills++;
	$last_killer$ = strcharinfo(0);
	
	// Death announcement
	announce "═════════════════════════════════", bc_all | bc_yellow;
	announce "  ⚔ " + .boss_name$ + " HAS BEEN DEFEATED! ⚔", bc_all | bc_yellow;
	announce "  By: " + $last_killer$, bc_all | bc_yellow;
	announce "  Total deaths: " + $boss_kills, bc_all | bc_yellow;
	announce "  Next spawn in " + (.respawn_time/60) + " minutes", bc_all | bc_yellow;
	announce "═════════════════════════════════", bc_all | bc_yellow;
	
	debugmes "[BOSS] Killed by " + $last_killer$ + ". Respawn in " + .respawn_time + "s";
	
	// Special reward for killer
	getitem 674, 1;  // Mithril Coin
	getexp 100000, 50000;
	
	announce "You received a special reward!", bc_self | bc_blue;
	
	// Schedule respawn
	sleep .respawn_time * 1000;  // Convert seconds to milliseconds
	callsub(S_SpawnBoss);
	
	end;

// ═══════════════════════════════════════
// AUTOMATIC TIME EVENTS
// ═══════════════════════════════════════

OnClock1200:  // Noon
OnClock1800:  // 6 PM
OnClock2100:  // 9 PM
	callsub(S_SpawnBoss);
	end;
}
```

**What this system does:**
- Initializes complete configurations in OnInit
- Spawns boss automatically when server starts
- Registers all time events
- Automatic respawn system
- Detailed debug logs
- Formatted global announcements
- Automatic rewards

---

## 🔍 Line-by-Line Analysis

Let's analyze **Example 2** (Healer Pro) in detail:

```javascript
prontera,155,150,4	script	Healer Pro	1_F_PRIEST	{
```
**→** Defines NPC header: location (prontera 155,150), direction (4=south), name, sprite

```javascript
	mes "[Healer]";
	mes "Full heal for " + .heal_cost + " Zeny!";
```
**→** Uses `.heal_cost` (NPC variable) that will be defined in OnInit  
**→** If OnInit didn't execute, `.heal_cost` will be 0!

```javascript
	if (Zeny < .heal_cost) {
```
**→** Compares player's Zeny with configured cost  
**→** `Zeny` is built-in variable (character's money)

```javascript
		mes "Required: ^FF0000" + .heal_cost + "z^000000";
```
**→** `^FF0000` = red color, `^000000` = default color  
**→** Visual formatting to highlight cost

```javascript
OnInit:
```
**→** Special label executed automatically when loading  
**→** Exact name, case-sensitive!

```javascript
	.heal_cost = 500;
```
**→** **NPC variable** (`.` at the beginning)  
**→** Belongs to this NPC, shared among all players  
**→** Persists throughout the NPC's lifetime

```javascript
	.enabled = 1;
```
**→** Boolean flag: 1 = true, 0 = false  
**→** Can be checked to temporarily disable NPC

```javascript
	debugmes "════════════════════════════════";
```
**→** `debugmes` = message in server console (not in game)  
**→** Useful for logs and debugging  
**→** Players DON'T see these messages

```javascript
	debugmes "       Cost: " + .heal_cost + "z";
```
**→** Formatted log with configuration information  
**→** Appears in `map-server` console on start

```javascript
	debugmes "       Status: " + (.enabled ? "Active" : "Disabled");
```
**→** Ternary operator: `condition ? if_true : if_false`  
**→** Converts number to readable string

```javascript
	end;
```
**→** **Required** at the end of OnInit!  
**→** Without `end;` the script would continue and cause errors

---

## 🎯 Real Use Cases

### When to Use OnInit?

**1. PvP Server:**
```javascript
OnInit:
    $pvp_kills = 0;
    $pvp_deaths = 0;
    $top_killer$ = "";
    announce "PvP System initialized!", bc_all;
    end;
```

**2. Server with Automatic Events:**
```javascript
OnInit:
    .event_schedule$[0] = "12:00";
    .event_schedule$[1] = "18:00";
    .event_schedule$[2] = "21:00";
    debugmes "Events scheduled for: " + implode(.event_schedule$, ", ");
    end;
```

**3. Server with Ranking System:**
```javascript
OnInit:
    // Load ranking from database
    query_sql("SELECT name, kills FROM ranking ORDER BY kills DESC LIMIT 10", 
              $ranking_name$, $ranking_kills);
    debugmes "Ranking loaded: " + getarraysize($ranking_name$) + " players";
    end;
```

### When NOT to Use OnInit?

**❌ For player interaction:**
```javascript
// WRONG:
OnInit:
    mes "Hello!";  // DOESN'T WORK - no player online yet!
    end;
```

**❌ To process commands:**
```javascript
// WRONG:
OnInit:
    if (strcharinfo(0) == "Admin") { }  // ERROR - no active player!
    end;
```

**✓ Use another event:**
```javascript
// CORRECT:
OnPCLoginEvent:  // Executes when player logs in
    if (strcharinfo(0) == "Admin") {
        announce "Admin connected!", bc_all;
    }
    end;
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Forgetting `end;` in OnInit

```javascript
// ✗ WRONG:
OnInit:
    .cost = 500;
    // Forgot end;!

// Result: Script continues executing unintended code
```

```javascript
// ✓ CORRECT:
OnInit:
    .cost = 500;
    end;  // Always finish with end;
```

**How to debug:** If the NPC behaves strangely when loading, check if it has `end;` in OnInit.

---

### Error 2: Using temporary variable (.@) in OnInit

```javascript
// ✗ WRONG:
OnInit:
    .@cost = 500;  // LOCAL variable - disappears!
    end;

// Later in code:
    mes "Cost: " + .@cost;  // EMPTY! Variable doesn't exist anymore!
```

```javascript
// ✓ CORRECT:
OnInit:
    .cost = 500;  // NPC variable - persists!
    end;

// Code works:
    mes "Cost: " + .cost;  // OK!
```

**Why does this happen?**  
Local variables (`.@`) only exist during immediate execution. OnInit ends, the variable disappears.

---

### Error 3: Infinite loop in OnInit

```javascript
// ✗ WRONG - NEVER DO THIS:
OnInit:
    while(1) {
        debugmes "Loop!";  // FREEZES THE SERVER!
    }
    end;
```

**Result:** Server never finishes initializing and freezes completely!

```javascript
// ✓ CORRECT - Use timer if you need a loop:
OnInit:
    initnpctimer;  // Start NPC timer
    end;

OnTimer5000:  // Every 5 seconds
    debugmes "Timer running!";
    initnpctimer;  // Restart
    end;
```

---

### Error 4: Confusing variable scope

```javascript
// ✗ PROBLEM:
OnInit:
    $global = 100;   // Global - entire server
    .npc = 200;      // NPC - this specific NPC
    @temp = 300;     // Temporary - doesn't make sense in OnInit!
    #perm = 400;     // Permanent - doesn't make sense in OnInit!
    end;
```

**Why don't @ and # make sense in OnInit?**
- `@temp` and `#perm` are **character variables**
- In OnInit, **there is no active character**!
- These variables simply won't exist when you try to use them

```javascript
// ✓ CORRECT:
OnInit:
    $global = 100;   // OK - entire server
    .npc = 200;      // OK - NPC configuration
    end;

// In interaction code (when player clicks):
    @temp = 300;     // OK - active player
    #perm = 400;     // OK - save player progress
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - NPC with Configuration

**Objective:** Create a Warper NPC that teleports with configurable cost.

**Requirements:**
- Use OnInit to define `.warp_cost = 100`
- NPC must check if player has enough Zeny
- Teleport to Geffen (120, 100)
- Debug log when initializing

**Hint:** Base on Example 2 (Healer Pro).

---

### Challenge 2: Intermediate - Global Counter

**Objective:** Create system that counts how many players have visited the NPC.

**Requirements:**
- Use `$total_visitors` (global) initialized in OnInit to 0
- Each click, increment `$total_visitors++`
- Show message: "You are visitor number X!"
- Debug log showing total

**Hint:** Combine global variable with increment in interaction code.

---

### Challenge 3: Advanced - Multiple Spawn System

**Objective:** Create system that spawns different types of monsters in OnInit.

**Requirements:**
- Spawn 10 Porings randomly in Prontera
- Spawn 5 Drops in Geffen
- Spawn 1 special Boss at fixed coordinate
- Use arrays to store monster IDs
- Detailed logs for each spawn
- Global announcement when complete

**Hint:** Use `setarray` for IDs, `for` loop to spawn multiple.

---

## 📚 Lesson Summary

You learned:

✅ **OnInit** = event executed when loading server  
✅ Executes **ONCE**, **BEFORE** players connect  
✅ Used to **initialize** variables, spawn, timers, systems  
✅ NPC variables (`.variable`) are perfect for configurations  
✅ Global variables (`$variable`) for server state  
✅ **Always** finish OnInit with `end;`  
✅ **Never** create infinite loops in OnInit  
✅ `debugmes` for logs in server console  
✅ OnInit doesn't have access to specific players  

### Verification Checklist

Before continuing, answer:

- [ ] Do I understand when OnInit is executed?
- [ ] Do I know the difference between `.variable` and `$variable`?
- [ ] Do I know I must always use `end;` in OnInit?
- [ ] Do I understand why I can't use `mes` in OnInit?
- [ ] Can I create an OnInit that initializes configurations?

---

## 🔗 Next Steps

**Next Lesson:** [OnClock - Events at Specific Times](lesson-02-onclock.md)

In the next lesson you will learn:
- OnClock for events at real times
- OnMinute for events every minute
- How to create daily automatic event systems
- Difference between OnClock and timers

**Get ready to:** Create systems that execute at specific times of day!

---

**[→ Next Lesson: OnClock](lesson-02-onclock.md)**

[← Back to Module 6](README.md) | [📚 General Index](../README.md)
