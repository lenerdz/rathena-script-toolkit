# Lesson 10: initnpctimer - NPC Timers

## 🎯 Lesson Objective

Master `initnpctimer` and NPC Timers to create automatic systems independent of players: auto-events, periodic spawns, maintenance countdowns, and server-wide automations.

**Estimated duration:** 2h  
**Level:** Intermediate-Advanced  
**Prerequisite:** Lessons 08-09 (addtimer) complete

---

## 📖 Why Does This Matter?

NPC Timers are **essential for automation**! Unlike `addtimer` (per player), NPC Timers run **independently**:

**Without NPC Timers:**
- ❌ Manual events (GM needs to start)
- ❌ Inconsistent spawns
- ❌ No automatic countdowns
- ❌ "Dead" server without activity

**With NPC Timers:**
- ✅ Periodic auto-events
- ✅ Programmed spawns
- ✅ Maintenance countdowns
- ✅ Server clock
- ✅ Professional automation!

### Real World Analogy

```
addtimer (Player):           initnpctimer (NPC):
┌────────────────────┐      ┌──────────────────────────┐
│ Phone timer        │      │ Irrigation system        │
│ Each person has    │  VS  │ Works by itself          │
│ their own          │      │ Waters garden every 6h   │
│ Turns off if sleep │      │ 24/7, independent        │
└────────────────────┘      └──────────────────────────┘
```

**NPC Timer** = Independent server automation!

---

## 💡 What is initnpctimer?

`initnpctimer` starts a timer **of the NPC itself**, independent of players, with special labels `OnTimer<time>`.

### Operation Flow

```
NPC TIMER FLOW
==================

OnInit:
    initnpctimer;  ← Starts timer
    end;

┌────────────────────────────┐
│ NPC timer begins           │
│ Counter: 0ms               │
└──────────┬─────────────────┘
           ↓ (after 1000ms)
┌────────────────────────────┐
│ OnTimer1000: executes      │ ← Automatic label
└──────────┬─────────────────┘
           ↓ (after 5000ms total)
┌────────────────────────────┐
│ OnTimer5000: executes      │
└──────────┬─────────────────┘
           ↓ (continues...)
```

**Important:** Timer belongs to NPC, not player!

---

## 📝 NPC Timer Commands

```javascript
// Start/Restart timer from zero
initnpctimer;

// Continue paused timer (keeps counter)
startnpctimer;

// Pause timer (keeps counter)
stopnpctimer;

// Set time manually (in ms)
setnpctimer 0;
setnpctimer 5000;  // Jump to 5 seconds

// Get timer information
getnpctimer(type);
  // 0 = current time (ms)
  // 1 = status (0=stopped, 1=running)
  // 2 = number of OnTimer labels
```

### Special Labels

```javascript
OnTimer1000:    // Executes after 1 second
OnTimer5000:    // Executes after 5 seconds
OnTimer60000:   // Executes after 1 minute
OnTimer300000:  // Executes after 5 minutes
```

**IMPORTANT:** Time is in **milliseconds** and **cumulative**!

---

## 🎓 Progressive Examples

### Example 1: Basic - Server Clock

**Objective:** Automatically announce full hours.

```javascript
//═══════════════════════════════════════════════════════════
// SERVER CLOCK
//═══════════════════════════════════════════════════════════

-	script	ServerClock	-1,{
end;

OnInit:
	debugmes "[CLOCK] Server clock initialized";
	
	// Start timer
	initnpctimer;
	end;

OnTimer60000:  // Every 1 minute (60000ms)
	// Get current hour and minute
	.@hour = gettime(DT_HOUR);
	.@minute = gettime(DT_MINUTE);
	
	// ═══════════════════════════════════════
	// ANNOUNCE FULL HOURS
	// ═══════════════════════════════════════
	
	if (.@minute == 0) {
		announce "⏰ It is now " + .@hour + ":00", bc_all | bc_blue;
		
		debugmes "[CLOCK] Full hour: " + .@hour + ":00";
	}
	
	// ═══════════════════════════════════════
	// SPECIAL EVENTS BY TIME
	// ═══════════════════════════════════════
	
	if (.@hour == 12 && .@minute == 0) {
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
		announce "  🌞 NOON!", bc_all;
		announce "  EXP Bonus: +10%", bc_all;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
		
		// Activate noon bonus
		$midday_bonus = 1;
	}
	
	if (.@hour == 0 && .@minute == 0) {
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
		announce "  🌙 MIDNIGHT!", bc_all;
		announce "  New day has begun!", bc_all;
		announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
		
		// Reset daily bonuses
		$midday_bonus = 0;
	}
	
	// ═══════════════════════════════════════
	// RESTART TIMER
	// ═══════════════════════════════════════
	
	// IMPORTANT: Restart to continue loop
	initnpctimer;
	end;
}
```

**Features:**
- Infinite loop with `initnpctimer`
- Automatic announcements
- Events by time
- Independent of players

---

### Example 2: Intermediate - Auto-Event System

**Objective:** Automatic event every hour with warnings.

```javascript
//═══════════════════════════════════════════════════════════
// AUTO-EVENT SYSTEM
//═══════════════════════════════════════════════════════════

-	script	AutoEventTimer	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// SETTINGS
	// ═══════════════════════════════════════
	
	.event_interval = 3600;  // 1 hour (seconds)
	.event_duration = 600;   // 10 minutes
	.event_map$ = "prontera";
	.event_mob_id = 1002;
	.event_mob_amount = 50;
	
	debugmes "[AUTO-EVENT] System initialized";
	debugmes "[AUTO-EVENT] Interval: " + .event_interval + "s (" + (.event_interval/60) + " minutes)";
	debugmes "[AUTO-EVENT] Duration: " + .event_duration + "s (" + (.event_duration/60) + " minutes)";
	
	// Start timer
	initnpctimer;
	end;

// ═══════════════════════════════════════
// WARNINGS BEFORE EVENT
// ═══════════════════════════════════════

OnTimer3300000:  // 55 minutes (3600 - 300 seconds = 5 min before)
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	announce "  Auto-Event in 5 minutes!", bc_all;
	announce "  Location: " + .event_map$, bc_all;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	
	debugmes "[AUTO-EVENT] Warning: 5 minutes";
	end;

OnTimer3540000:  // 59 minutes (1 min before)
	announce "⏰ Auto-Event in 1 minute!", bc_all | bc_yellow;
	
	debugmes "[AUTO-EVENT] Warning: 1 minute";
	end;

OnTimer3570000:  // 59:30 (30 sec before)
	announce "⏰ Auto-Event in 30 seconds!", bc_all | bc_yellow;
	end;

OnTimer3590000:  // 59:50 (10 sec before)
	announce "⏰ Auto-Event in 10 seconds!", bc_all | bc_red;
	end;

// ═══════════════════════════════════════
// EVENT START
// ═══════════════════════════════════════

OnTimer3600000:  // 1 hour exact (60 minutes)
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	announce "  🎉 AUTO-EVENT STARTED!", bc_all;
	announce "  Location: " + .event_map$, bc_all;
	announce "  Duration: " + (.event_duration/60) + " minutes", bc_all;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	
	// Mark event active
	$auto_event_active = 1;
	$auto_event_map$ = .event_map$;
	
	// Spawn special monsters
	monster .event_map$, 0, 0, "Event Monster", .event_mob_id, .event_mob_amount, "AutoEventTimer::OnEventMobKilled";
	
	debugmes "[AUTO-EVENT] Event started";
	debugmes "[AUTO-EVENT] Spawned: " + .event_mob_amount + "x " + .event_mob_id + " in " + .event_map$;
	end;

// ═══════════════════════════════════════
// WARNINGS DURING EVENT
// ═══════════════════════════════════════

OnTimer3900000:  // 1h 5min (5 min remaining of event)
	announce "⏰ Auto-Event ends in 5 minutes!", bc_all | bc_yellow;
	
	debugmes "[AUTO-EVENT] End warning: 5 minutes";
	end;

OnTimer4140000:  // 1h 9min (1 min remaining)
	announce "⏰ Auto-Event ends in 1 minute!", bc_all | bc_red;
	
	debugmes "[AUTO-EVENT] End warning: 1 minute";
	end;

// ═══════════════════════════════════════
// EVENT END
// ═══════════════════════════════════════

OnTimer4200000:  // 1h 10min (event end)
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	announce "  🏆 AUTO-EVENT FINISHED!", bc_all;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	
	// Unmark event
	$auto_event_active = 0;
	
	// Clean remaining monsters
	killmonster .event_map$, "AutoEventTimer::OnEventMobKilled";
	
	debugmes "[AUTO-EVENT] Event finished";
	
	// ═══════════════════════════════════════
	// RESTART TIMER FOR NEXT EVENT
	// ═══════════════════════════════════════
	
	initnpctimer;
	
	debugmes "[AUTO-EVENT] Timer restarted for next event";
	end;

OnEventMobKilled:
	// Event mob killed
	// Give increased reward
	getexp 10000, 5000;
	dispbottom "Event Monster Kill: +10,000 EXP!";
	end;
}
```

**Features:**
- Automatic infinite loop
- Progressive warnings (5min, 1min, 30s, 10s)
- Monster spawning
- Automatic cleanup
- Restarts itself

---

### Example 3: Advanced - Maintenance System

**Objective:** Scheduled maintenance countdown with warnings.

```javascript
//═══════════════════════════════════════════════════════════
// MAINTENANCE COUNTDOWN SYSTEM
//═══════════════════════════════════════════════════════════

-	script	MaintenanceSystem	-1,{
end;

OnStartCountdown:
	// Triggered via GM command or schedule
	
	.countdown_duration = 600;  // 10 minutes
	.countdown_start = gettimetick(2);
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	announce "  ⚠️ MAINTENANCE IN 10 MINUTES!", bc_all;
	announce "  Please save your progress!", bc_all;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	
	debugmes "[MAINTENANCE] Countdown started: 10 minutes";
	
	// Start timer
	initnpctimer;
	end;

OnTimer300000:  // 5 minutes (5 min remaining)
	announce "⚠️ MAINTENANCE IN 5 MINUTES!", bc_all | bc_yellow;
	
	debugmes "[MAINTENANCE] Warning: 5 minutes";
	end;

OnTimer420000:  // 7 minutes (3 min remaining)
	announce "⚠️ MAINTENANCE IN 3 MINUTES!", bc_all | bc_yellow;
	end;

OnTimer480000:  // 8 minutes (2 min remaining)
	announce "⚠️ MAINTENANCE IN 2 MINUTES!", bc_all | bc_yellow;
	
	// Block creation of new rooms/parties
	$maintenance_mode = 1;
	
	end;

OnTimer540000:  // 9 minutes (1 min remaining)
	announce "⚠️ MAINTENANCE IN 1 MINUTE!", bc_all | bc_red;
	
	debugmes "[MAINTENANCE] Warning: 1 minute";
	end;

OnTimer570000:  // 9:30 (30 sec)
	announce "⚠️ MAINTENANCE IN 30 SECONDS!", bc_all | bc_red;
	end;

OnTimer580000:  // 9:40 (20 sec)
	announce "⚠️ 20 SECONDS!", bc_all | bc_red;
	end;

OnTimer590000:  // 9:50 (10 sec)
	announce "⚠️ 10 SECONDS!", bc_all | bc_red;
	end;

// Final countdown
OnTimer595000: announce "⚠️ 5...", bc_all | bc_red; end;
OnTimer596000: announce "⚠️ 4...", bc_all | bc_red; end;
OnTimer597000: announce "⚠️ 3...", bc_all | bc_red; end;
OnTimer598000: announce "⚠️ 2...", bc_all | bc_red; end;
OnTimer599000: announce "⚠️ 1...", bc_all | bc_red; end;

OnTimer600000:  // 10 minutes (end)
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	announce "  SERVER ENTERING MAINTENANCE!", bc_all;
	announce "  Disconnecting in 5 seconds...", bc_all;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	
	debugmes "[MAINTENANCE] Countdown complete";
	
	// Here you could do @servershutdown or similar
	// For safety, just stop timer
	
	stopnpctimer;
	end;
}

// ═══════════════════════════════════════
// CONTROL NPC (GM)
// ═══════════════════════════════════════

prontera,150,150,4	script	Maintenance Control	4_M_SAGE_C	{
	if (getgmlevel() < 99) {
		mes "Access restricted!";
		close;
	}
	
	mes "[Maintenance Control]";
	mes "Manage countdown";
	next;
	
	// Check timer status
	.@status = getnpctimer(1, "MaintenanceSystem");
	.@time = getnpctimer(0, "MaintenanceSystem");
	
	mes "[Status]";
	mes " ";
	
	if (.@status) {
		mes "Countdown: ^FF0000ACTIVE^000000";
		mes " ";
		
		.@elapsed_sec = .@time / 1000;
		.@remaining_sec = 600 - .@elapsed_sec;
		
		.@min = .@remaining_sec / 60;
		.@sec = .@remaining_sec % 60;
		
		mes "Elapsed time: " + (.@elapsed_sec / 60) + " min";
		mes "Remaining time: ^FF0000" + .@min + "m " + .@sec + "s^000000";
	} else {
		mes "Countdown: ^808080Inactive^000000";
	}
	
	next;
	
	if (.@status) {
		switch (select("Cancel Countdown:Exit")) {
		case 1:
			mes "Cancel maintenance countdown?";
			next;
			
			if (select("Yes:No") == 1) {
				stopnpctimer "MaintenanceSystem";
				setnpctimer 0, "MaintenanceSystem";
				
				$maintenance_mode = 0;
				
				announce "⚠️ MAINTENANCE CANCELLED!", bc_all | bc_green;
				
				mes "Countdown cancelled!";
				
				debugmes "[MAINTENANCE] Countdown cancelled by GM";
			}
			break;
			
		case 2:
			mes "See you!";
			close;
		}
	} else {
		switch (select("Start Countdown:Exit")) {
		case 1:
			mes "Start 10 minute countdown?";
			next;
			
			if (select("Yes:No") == 1) {
				donpcevent "MaintenanceSystem::OnStartCountdown";
				
				mes "Countdown started!";
				
				debugmes "[MAINTENANCE] Countdown started by GM";
			}
			break;
			
		case 2:
			mes "See you!";
			close;
		}
	}
	
	close;
}
```

---

## 🔍 Line-by-Line Analysis (Infinite Loop)

```javascript
OnTimer60000:
	// ... code ...
	initnpctimer;
	end;
```
**→** Executes after 60 seconds  
**→** `initnpctimer` = **restarts counter to 0**  
**→** Effect: infinite loop, executes every 60s

```javascript
OnTimer3600000:
	// ... event ...
	end;

OnTimer4200000:
	// ... event end ...
	initnpctimer;  ← Restarts here
	end;
```
**→** OnTimer3600000 executes after 1 hour  
**→** OnTimer4200000 executes after 1h10min  
**→** Restart = returns to OnTimer0, loop continues

**IMPORTANT:** Only restart at the LAST OnTimer you want to execute!

---

## 🎯 Difference: addtimer vs NPC Timer

| Feature | addtimer | NPC Timer |
|---------|----------|-----------|
| **Context** | Per player (RID) | Per NPC (independent) |
| **Persistence** | Cancels on logout | Always continues |
| **Use** | Buffs, personal cooldowns | Auto-events, spawns, clock |
| **Syntax** | `addtimer ms, "NPC::Label"` | `initnpctimer` + `OnTimer<ms>` |
| **Multiple** | Yes (each player) | No (1 per NPC) |

---

## 🎯 Real Use Cases

### When to Use NPC Timer?

✅ **Periodic Auto-Events**
```javascript
// Every hour
```

✅ **Programmed Spawns**
```javascript
// Boss spawn every 3 hours
```

✅ **Server Clock**
```javascript
// Automatic announcements
```

✅ **Global Countdowns**
```javascript
// Maintenance, special events
```

✅ **Uptime Counter**
```javascript
// Server online time
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Forgetting to Restart Timer

```javascript
// ✗ PROBLEM:
OnTimer60000:
	announce "Executed!", bc_all;
	end;
// Executes ONCE only!
```

```javascript
// ✓ CORRECT (infinite loop):
OnTimer60000:
	announce "Executed!", bc_all;
	initnpctimer;  // Restart = loop
	end;
```

---

### Error 2: Multiple OnTimer Without Order

```javascript
// ✗ CONFUSING:
OnTimer10000: // 10s
OnTimer5000:  // 5s
OnTimer1000:  // 1s
// Works but hard to read
```

```javascript
// ✓ ORGANIZED:
OnTimer1000:  // 1s
OnTimer5000:  // 5s
OnTimer10000: // 10s
// Ascending order = more readable
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - Uptime Counter

**Objective:** Online time counter

**Requirements:**
- Increment every minute
- Announce milestones (1h, 6h, 24h)
- NPC that shows current uptime

---

### Challenge 2: Intermediate - Periodic Spawn

**Objective:** Automatic boss spawn

**Requirements:**
- Boss spawns every 3 hours
- Warnings at 30min, 10min, 1min before
- Announcement on spawn
- Restarts after boss death

---

### Challenge 3: Advanced - Day/Night System

**Objective:** Day/night cycle with mechanics

**Requirements:**
- Day: 6h-18h (EXP bonus)
- Night: 18h-6h (Drop bonus)
- Warnings on change
- Visual effects per period

---

## 📚 Lesson Summary

You learned:

✅ **initnpctimer** = start NPC timer  
✅ **OnTimer<ms>** = automatic labels  
✅ **initnpctimer at end** = infinite loop  
✅ **stopnpctimer / startnpctimer** = pause/resume  
✅ **getnpctimer(type)** = get info  
✅ **Periodic auto-events**  
✅ **Maintenance countdown**  
✅ **Independent of players**  

### Verification Checklist

- [ ] Can I use initnpctimer?
- [ ] Do I understand OnTimer<ms> labels?
- [ ] Can I create infinite loop?
- [ ] Do I know difference between addtimer and NPC timer?
- [ ] Can I create auto-events?
- [ ] Do I understand when to restart timer?

---

## 🔗 Next Steps

**Next Lesson:** [Advanced NPC Timer Management](lesson-11-npctimer-management.md)

In the next lesson you will learn:
- `attachnpctimer` / `detachnpctimer`
- Personal timers with NPC timers
- Central timer management
- Master-slave synchronization
- Queue systems

**Get ready to:** Master advanced management techniques!

---

**[→ Next Lesson: NPC Timer Management](lesson-11-npctimer-management.md)**

[← Previous Lesson: Advanced addtimer](lesson-09-addtimer-advanced.md) | [Back to Module 6](README.md) | [📚 General Index](../README.md)
