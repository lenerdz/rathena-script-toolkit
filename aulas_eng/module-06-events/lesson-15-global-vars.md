# Lesson 15: Global Variables in Events

## 🎯 Lesson Objective

Master the use of global variables to synchronize state between NPCs, create server-wide configurations, shared cache, and global statistics.

**Estimated duration:** 2h  
**Level:** Intermediate-Advanced  
**Prerequisite:** Lessons 01-14 complete

---

## 📖 Why Does This Matter?

Global variables are **essential for coordination**! They allow sharing state between systems:

**Without global state:**
- ❌ Each NPC has its own data
- ❌ No synchronization
- ❌ Duplicated data
- ❌ Inconsistencies

**With global variables:**
- ✅ Shared state
- ✅ Automatic synchronization
- ✅ Centralized data
- ✅ Guaranteed consistency
- ✅ Perfect coordination!

### Real World Analogy

```
LOCAL DATA:                  GLOBAL DATA:
┌────────────────────┐      ┌──────────────────────────┐
│ Each store has its │      │ Central database         │
│ Excel spreadsheet  │  VS  │ • Everyone connected     │
│ No synchronization │      │ • Real-time updates      │
│ Conflicting data   │      │                          │
└────────────────────┘      │ • Consistent data        │
                            └──────────────────────────┘
```

**Global Variables** = Shared database!

---

## 💡 Global Variable Types

### Complete Hierarchy

```
VARIABLE SCOPE
===================

.@local        → Label (disappears when label ends)
   ↓
@temporary     → Player Session (disappears on logout)
   ↓
#permanent     → Player Permanent (saves in char)
   ↓
.npc_var       → NPC (persists while server runs)
   ↓
$temp_global   → Global Temporary (disappears on restart)
   ↓
$@perm_global  → Global Permanent (saves in SQL)
```

### When to Use Each?

```javascript
// Player - Temporary (session)
@combo_count = 10;  // Disappears on logout

// Player - Permanent (saves)
#total_kills = 1000;  // Saves in char

// NPC - NPC variable
.event_running = 1;  // Persists in NPC

// Global - Temporary
$event_active = 1;  // Disappears on restart

// Global - Permanent (SQL)
$@server_version$ = "1.0.0";  // Saves in SQL
```

---

## 🎓 Progressive Examples

### Example 1: Intermediate - Server Global State

**Objective:** Manage centralized server state.

```javascript
//═══════════════════════════════════════════════════════════
// GLOBAL STATE SYSTEM
//═══════════════════════════════════════════════════════════

-	script	GlobalState	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// SERVER STATE
	// ═══════════════════════════════════════
	
	$server_state$ = "normal";  // normal, event, maintenance, woe
	$server_start_time = gettimetick(2);
	$server_version$ = "2.1.0";
	
	// ═══════════════════════════════════════
	// ACTIVE EVENTS
	// ═══════════════════════════════════════
	
	$event_active = 0;
	$event_type$ = "";
	$event_map$ = "";
	$event_participants = 0;
	$event_start_time = 0;
	
	// ═══════════════════════════════════════
	// SERVER RATES
	// ═══════════════════════════════════════
	
	$base_exp_rate = 10;
	$job_exp_rate = 10;
	$drop_rate = 5;
	$quest_exp_rate = 10;
	
	// ═══════════════════════════════════════
	// GLOBAL FLAGS
	// ═══════════════════════════════════════
	
	$pvp_enabled = 1;
	$gvg_enabled = 1;
	$woe_active = 0;
	$happy_hour_active = 0;
	$maintenance_mode = 0;
	
	// ═══════════════════════════════════════
	// GLOBAL COUNTERS
	// ═══════════════════════════════════════
	
	$total_server_logins = 0;
	$total_server_kills = 0;
	$total_server_deaths = 0;
	$total_exp_gained = 0;
	$total_zeny_earned = 0;
	
	debugmes "═══════════════════════════════════════";
	debugmes "   GLOBAL STATE INITIALIZED";
	debugmes "═══════════════════════════════════════";
	debugmes "Server State: " + $server_state$;
	debugmes "Version: " + $server_version$;
	debugmes "Base EXP Rate: " + $base_exp_rate + "x";
	debugmes "Drop Rate: " + $drop_rate + "x";
	debugmes "═══════════════════════════════════════";
	
	end;

// ═══════════════════════════════════════
// CHANGE SERVER STATE
// ═══════════════════════════════════════

OnSetState:
	// Receives: $@new_state$ (normal, event, maintenance, woe)
	
	.@old_state$ = $server_state$;
	$server_state$ = $@new_state$;
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	announce "  🔄 SERVER STATE CHANGED", bc_all | bc_yellow;
	announce "  " + .@old_state$ + " → " + $server_state$, bc_all | bc_yellow;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	
	debugmes "[STATE] Change: " + .@old_state$ + " → " + $server_state$;
	
	// Notify other systems
	donpcevent "EventSystem::OnStateChanged";
	donpcevent "SpawnSystem::OnStateChanged";
	
	end;

// ═══════════════════════════════════════
// CHANGE RATES
// ═══════════════════════════════════════

OnSetRates:
	// Receives: $@new_exp_rate, $@new_drop_rate
	
	.@old_exp = $base_exp_rate;
	.@old_drop = $drop_rate;
	
	$base_exp_rate = $@new_exp_rate;
	$job_exp_rate = $@new_exp_rate;
	$drop_rate = $@new_drop_rate;
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	announce "  RATES CHANGED!", bc_all | bc_blue;
	announce "  EXP: " + .@old_exp + "x → " + $base_exp_rate + "x", bc_all | bc_blue;
	announce "  Drop: " + .@old_drop + "x → " + $drop_rate + "x", bc_all | bc_blue;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	
	debugmes "[RATES] EXP: " + .@old_exp + " → " + $base_exp_rate;
	debugmes "[RATES] Drop: " + .@old_drop + " → " + $drop_rate;
	
	end;

// ═══════════════════════════════════════
// GET UPTIME
// ═══════════════════════════════════════

OnGetUptime:
	// Returns via $@uptime
	$@uptime = gettimetick(2) - $server_start_time;
	end;
}

// ═══════════════════════════════════════
// GLOBAL CONTROL PANEL
// ═══════════════════════════════════════

prontera,150,150,4	script	Global Control	4_M_SAGE_C	{
	if (getgmlevel() < 99) {
		mes "Access restricted!";
		close;
	}
	
	mes "[Global Control]";
	mes "Manage server state";
	next;
	
	while (1) {
		mes "[Current State]";
		mes "━━━━━━━━━━━━━━━━━━━━";
		mes " ";
		mes "Server State: ^0000FF" + $server_state$ + "^000000";
		mes "Version: " + $server_version$;
		mes " ";
		
		// Uptime
		donpcevent "GlobalState::OnGetUptime";
		.@uptime = $@uptime;
		.@days = .@uptime / 86400;
		.@hours = (.@uptime % 86400) / 3600;
		.@mins = (.@uptime % 3600) / 60;
		
		mes "Uptime: " + .@days + "d " + .@hours + "h " + .@mins + "m";
		mes " ";
		
		mes "Players Online: ^00FF00" + getusers(1) + "^000000";
		mes " ";
		mes "EXP Rate: ^00FF00" + $base_exp_rate + "x^000000";
		mes "Drop Rate: ^00FF00" + $drop_rate + "x^000000";
		mes "━━━━━━━━━━━━━━━━━━━━";
		next;
		
		mes "[Menu]";
		next;
		
		switch (select("Change State:Change Rates:View Events:View Flags:View Stats:Exit")) {
		case 1:
			mes "New state:";
			next;
			
			switch (select("Normal:Event:Maintenance:WoE")) {
			case 1: $@new_state$ = "normal"; break;
			case 2: $@new_state$ = "event"; break;
			case 3: $@new_state$ = "maintenance"; break;
			case 4: $@new_state$ = "woe"; break;
			}
			
			donpcevent "GlobalState::OnSetState";
			
			mes "State changed!";
			next;
			continue;
			
		case 2:
			mes "New rates:";
			mes " ";
			mes "Current EXP Rate: " + $base_exp_rate;
			next;
			
			input .@exp;
			
			if (.@exp <= 0 || .@exp > 1000) {
				mes "Invalid value! (1-1000)";
				next;
				continue;
			}
			
			mes "Current Drop Rate: " + $drop_rate;
			next;
			
			input .@drop;
			
			if (.@drop <= 0 || .@drop > 1000) {
				mes "Invalid value! (1-1000)";
				next;
				continue;
			}
			
			$@new_exp_rate = .@exp;
			$@new_drop_rate = .@drop;
			
			donpcevent "GlobalState::OnSetRates";
			
			mes "Rates changed!";
			next;
			continue;
			
		case 3:
			mes "[Event State]";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes " ";
			
			if ($event_active) {
				mes "Status: ^00FF00Active^000000";
				mes "Type: " + $event_type$;
				mes "Map: " + $event_map$;
				mes "Participants: " + $event_participants;
				
				.@elapsed = gettimetick(2) - $event_start_time;
				mes "Time: " + (.@elapsed / 60) + " min";
			} else {
				mes "Status: ^808080Inactive^000000";
			}
			
			mes "━━━━━━━━━━━━━━━━━━━━";
			next;
			continue;
			
		case 4:
			mes "[Global Flags]";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes " ";
			mes "PvP: " + ($pvp_enabled ? "^00FF00ON^000000" : "^FF0000OFF^000000");
			mes "GvG: " + ($gvg_enabled ? "^00FF00ON^000000" : "^FF0000OFF^000000");
			mes "WoE: " + ($woe_active ? "^00FF00Active^000000" : "^808080Inactive^000000");
			mes "Happy Hour: " + ($happy_hour_active ? "^00FF00Active^000000" : "^808080Inactive^000000");
			mes "Maintenance: " + ($maintenance_mode ? "^FF0000YES^000000" : "^00FF00NO^000000");
			mes "━━━━━━━━━━━━━━━━━━━━";
			next;
			continue;
			
		case 5:
			mes "[Global Statistics]";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes " ";
			mes "Total Logins: ^0000FF" + $total_server_logins + "^000000";
			mes "Total Kills: ^00FF00" + $total_server_kills + "^000000";
			mes "Total Deaths: ^FF0000" + $total_server_deaths + "^000000";
			mes " ";
			mes "EXP Gained: " + $total_exp_gained;
			mes "Zeny Earned: " + $total_zeny_earned + "z";
			mes " ";
			
			if ($total_server_deaths > 0) {
				.@kd = ($total_server_kills * 100) / $total_server_deaths;
				mes "Global K/D: " + (.@kd / 100) + "." + (.@kd % 100);
			}
			
			mes "━━━━━━━━━━━━━━━━━━━━";
			next;
			continue;
			
		case 6:
			mes "See you!";
			close;
		}
	}
}
```

---

### Example 2: Advanced - Global Cache System

**Objective:** Key-value cache shared between all NPCs.

```javascript
//═══════════════════════════════════════════════════════════
// GLOBAL CACHE SYSTEM
//═══════════════════════════════════════════════════════════

-	script	GlobalCache	-1,{
end;

OnInit:
	.cache_size = 0;
	.cache_max = 100;
	
	debugmes "[CACHE] System initialized (Max: " + .cache_max + ")";
	
	end;

// ═══════════════════════════════════════
// SET - Save to Cache
// ═══════════════════════════════════════

OnSet:
	// Receives: $@cache_key$, $@cache_value$
	
	if ($@cache_key$ == "") {
		debugmes "[CACHE] Error: Empty key";
		end;
	}
	
	// Search if key already exists
	for (.@i = 0; .@i < .cache_size; .@i++) {
		if (.cache_keys$[.@i] == $@cache_key$) {
			// Update existing value
			.cache_values$[.@i] = $@cache_value$;
			.cache_timestamps[.@i] = gettimetick(2);
			
			debugmes "[CACHE] Updated: " + $@cache_key$ + " = " + $@cache_value$;
			$@cache_operation = "update";
			end;
		}
	}
	
	// Check limit
	if (.cache_size >= .cache_max) {
		debugmes "[CACHE] Error: Cache full! (Max: " + .cache_max + ")";
		$@cache_operation = "error_full";
		end;
	}
	
	// Add new
	.cache_keys$[.cache_size] = $@cache_key$;
	.cache_values$[.cache_size] = $@cache_value$;
	.cache_timestamps[.cache_size] = gettimetick(2);
	.cache_size++;
	
	debugmes "[CACHE] Set: " + $@cache_key$ + " = " + $@cache_value$ + " (Total: " + .cache_size + ")";
	
	$@cache_operation = "set";
	
	end;

// ═══════════════════════════════════════
// GET - Read from Cache
// ═══════════════════════════════════════

OnGet:
	// Receives: $@cache_key$
	// Returns: $@cache_value$, $@cache_found
	
	$@cache_found = 0;
	$@cache_value$ = "";
	
	for (.@i = 0; .@i < .cache_size; .@i++) {
		if (.cache_keys$[.@i] == $@cache_key$) {
			$@cache_value$ = .cache_values$[.@i];
			$@cache_found = 1;
			
			debugmes "[CACHE] Get: " + $@cache_key$ + " = " + $@cache_value$;
			end;
		}
	}
	
	debugmes "[CACHE] Not found: " + $@cache_key$;
	
	end;

// ═══════════════════════════════════════
// DELETE - Remove from Cache
// ═══════════════════════════════════════

OnDelete:
	// Receives: $@cache_key$
	
	for (.@i = 0; .@i < .cache_size; .@i++) {
		if (.cache_keys$[.@i] == $@cache_key$) {
			// Found - remove
			deletearray .cache_keys$[.@i], 1;
			deletearray .cache_values$[.@i], 1;
			deletearray .cache_timestamps[.@i], 1;
			.cache_size--;
			
			debugmes "[CACHE] Deleted: " + $@cache_key$;
			$@cache_operation = "deleted";
			end;
		}
	}
	
	debugmes "[CACHE] Delete failed: Key not found";
	$@cache_operation = "not_found";
	
	end;

// ═══════════════════════════════════════
// CLEAR - Clear All Cache
// ═══════════════════════════════════════

OnClear:
	cleararray .cache_keys$[0], "", .cache_size;
	cleararray .cache_values$[0], "", .cache_size;
	cleararray .cache_timestamps[0], 0, .cache_size;
	
	.@old_size = .cache_size;
	.cache_size = 0;
	
	announce "Cache cleared! (" + .@old_size + " entries)", bc_all | bc_yellow;
	
	debugmes "[CACHE] Cleared: " + .@old_size + " entries";
	
	end;

// ═══════════════════════════════════════
// LIST - List All
// ═══════════════════════════════════════

OnList:
	debugmes "═══════════════════════════════════════";
	debugmes "   CACHE CONTENTS (" + .cache_size + " entries)";
	debugmes "═══════════════════════════════════════";
	
	for (.@i = 0; .@i < .cache_size; .@i++) {
		debugmes "[" + .@i + "] " + .cache_keys$[.@i] + " = " + .cache_values$[.@i];
	}
	
	debugmes "═══════════════════════════════════════";
	
	end;
}

// ═══════════════════════════════════════
// MANAGEMENT NPC
// ═══════════════════════════════════════

prontera,155,150,4	script	Cache Manager	4_M_BARBER	{
	if (getgmlevel() < 90) {
		mes "Access restricted!";
		close;
	}
	
	mes "[Cache Manager]";
	mes "Manage global cache!";
	next;
	
	.@size = getvariableofnpc(.cache_size, "GlobalCache");
	.@max = getvariableofnpc(.cache_max, "GlobalCache");
	
	mes "[Status]";
	mes "Entries: ^0000FF" + .@size + "/" + .@max + "^000000";
	next;
	
	mes "[Menu]";
	next;
	
	switch (select("Set Value:Get Value:Delete Value:Clear All:List All:Exit")) {
	case 1:
		mes "Key:";
		next;
		input .@key$;
		
		if (.@key$ == "") {
			mes "Empty key!";
			close;
		}
		
		mes "Value:";
		next;
		input .@value$;
		
		$@cache_key$ = .@key$;
		$@cache_value$ = .@value$;
		
		donpcevent "GlobalCache::OnSet";
		
		mes "Saved to cache!";
		mes "Operation: " + $@cache_operation;
		break;
		
	case 2:
		mes "Key:";
		next;
		input .@key$;
		
		$@cache_key$ = .@key$;
		donpcevent "GlobalCache::OnGet";
		
		if ($@cache_found) {
			mes "Value: ^0000FF" + $@cache_value$ + "^000000";
		} else {
			mes "^FF0000Not found!^000000";
		}
		break;
		
	case 3:
		mes "Key to delete:";
		next;
		input .@key$;
		
		$@cache_key$ = .@key$;
		donpcevent "GlobalCache::OnDelete";
		
		if ($@cache_operation == "deleted") {
			mes "Deleted!";
		} else {
			mes "Key not found!";
		}
		break;
		
	case 4:
		mes "Clear ALL cache?";
		next;
		
		if (select("Yes:No") == 1) {
			donpcevent "GlobalCache::OnClear";
			mes "Cache cleared!";
		}
		break;
		
	case 5:
		donpcevent "GlobalCache::OnList";
		mes "List sent to console!";
		mes "Check map-server.";
		break;
		
	case 6:
		mes "See you!";
		close;
	}
	
	close;
}
```

---

## 🔍 Line-by-Line Analysis (Cache Set)

```javascript
for (.@i = 0; .@i < .cache_size; .@i++) {
	if (.cache_keys$[.@i] == $@cache_key$) {
```
**→** Searches if key already exists in cache

```javascript
		.cache_values$[.@i] = $@cache_value$;
		.cache_timestamps[.@i] = gettimetick(2);
```
**→** If exists, updates value and timestamp  
**→** **UPDATE**, not insert

```javascript
.cache_keys$[.cache_size] = $@cache_key$;
.cache_values$[.cache_size] = $@cache_value$;
.cache_size++;
```
**→** If doesn't exist, adds new entry  
**→** **INSERT** at end of array

---

## 🎯 Real Use Cases

### When to Use Global Variables?

✅ **Server State**
```javascript
$server_state$ = "event";
```

✅ **Rates and Configuration**
```javascript
$base_exp_rate = 20;
```

✅ **Active Events**
```javascript
$boss_active = 1;
$boss_map$ = "prontera";
```

✅ **Statistics**
```javascript
$total_kills++;
```

✅ **Feature Flags**
```javascript
$pvp_enabled = 1;
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Confusing @ with $

```javascript
// ✗ PROBLEM:
@event_active = 1;  // Per player!
// Other NPC doesn't see this
```

```javascript
// ✓ CORRECT:
$event_active = 1;  // Global!
// All NPCs see it
```

---

### Error 2: Cache Without Limit

```javascript
// ✗ PROBLEM:
.cache_keys$[.cache_size] = $@key$;
.cache_size++;
// Grows infinitely!
```

```javascript
// ✓ CORRECT:
if (.cache_size >= .cache_max) {
	// Cache full!
	end;
}
// Add...
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - Global Counter

**Objective:** Global kill counter

**Requirements:**
- $total_kills increments each kill
- NPC shows total
- Reset at midnight

---

### Challenge 2: Intermediate - Configuration System

**Objective:** Server-wide config

**Requirements:**
- Get/Set configurations
- Value validation
- Persistence in global variables
- Notify on change

---

### Challenge 3: Advanced - Cache with TTL

**Objective:** Cache with Time-To-Live

**Requirements:**
- Entries expire after X seconds
- Automatic cleanup
- Check timestamp on read
- Remove expired entries

---

## 📚 Lesson Summary

You learned:

✅ **$variable** = temporary global  
✅ **$@variable** = permanent global  
✅ Server global state  
✅ Configuration system  
✅ Global key-value cache  
✅ Shared statistics  
✅ Feature flags  
✅ Synchronization via global variables  

### Verification Checklist

- [ ] Do I know difference between @ and $?
- [ ] Do I understand when to use global variables?
- [ ] Can I create state system?
- [ ] Can I implement global cache?
- [ ] Can I create shared statistics?

---

## 🔗 Next Steps

**Next Lesson:** [Event Synchronization - Advanced Synchronization](lesson-16-sync.md)

In the next lesson you will learn:
- Lock/mutex systems
- Semaphores
- Barriers
- Synchronized queue
- Race condition prevention

**Get ready to:** Create safe concurrent systems!

---

**[→ Next Lesson: Event Synchronization](lesson-16-sync.md)**

[← Previous Lesson: announce and mapannounce](lesson-14-announce.md) | [Back to Module 6](README.md) | [📚 General Index](../README.md)
