# Lesson 11: Advanced NPC Timer Management

## 🎯 Lesson Objective

Master advanced NPC Timer management techniques: `attachnpctimer`, synchronization of multiple timers, queue systems, and centralized control to create complex and efficient architectures.

**Estimated duration:** 2h  
**Level:** Advanced  
**Prerequisite:** Lesson 10 (initnpctimer) complete

---

## 📖 Why Does This Matter?

Advanced timer management allows creating **complex and coordinated systems**:

**Simple timers:**
- ✓ Periodic auto-events
- ✓ Programmed spawns

**Advanced management:**
- ✅ Personal timers with NPC timers
- ✅ Master-slave synchronization
- ✅ Centralized control
- ✅ Queue systems
- ✅ Priorities and coordination
- ✅ Professional architecture!

### Real World Analogy

```
ISOLATED TIMER:              CENTRALIZED MANAGEMENT:
┌────────────────┐           ┌──────────────────────────┐
│ Single alarm   │           │ Automation System        │
│ Rings alone    │     VS    │ • Master controls all    │
│ No coordination│           │ • Synchronization        │
└────────────────┘           │ • Priorities             │
                             │ • Global Start/Stop      │
                             └──────────────────────────┘
```

**Timer Management** = Orchestration of complex systems!

---

## 💡 attachnpctimer and detachnpctimer

Special commands that allow **binding NPC timer to a specific player**:

### Operation

```
attachnpctimer FLOW
=======================

Player talks to NPC:
  ↓
attachnpctimer;
  ↓
┌────────────────────────────┐
│ NPC timer is bound         │
│ to current player (RID)    │
└──────────┬─────────────────┘
           ↓
initnpctimer;
  ↓
┌────────────────────────────┐
│ OnTimer labels execute     │
│ WITH player context        │
│ (can use mes, getitem)     │
└──────────┬─────────────────┘
           ↓ (when finished)
detachnpctimer;
  ↓
Timer unbinds from player
```

**IMPORTANT:** One NPC timer can be bound to ONLY 1 player at a time!

---

## 📝 Syntax

```javascript
// Bind timer to current player
attachnpctimer;

// Unbind timer
detachnpctimer;

// Check information
getnpctimer(type);
  // 0 = current time (ms)
  // 1 = status (0=stopped, 1=running)
  // 2 = number of OnTimer labels

// Specify NPC (optional)
attachnpctimer "NPCName";
detachnpctimer "NPCName";
getnpctimer(type, "NPCName");
```

---

## 🎓 Progressive Examples

### Example 1: Intermediate - Personal Timer with NPC Timer

**Objective:** Each player has their personal timer using NPC timer.

```javascript
//═══════════════════════════════════════════════════════════
// PERSONAL TIMER SYSTEM
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Personal Timer	4_M_SAGE_C	{
	mes "[Personal Timer]";
	mes "Create exclusive timer for you!";
	next;
	
	// ═══════════════════════════════════════
	// CHECK IF ALREADY HAS TIMER
	// ═══════════════════════════════════════
	
	.@status = getnpctimer(1, strnpcinfo(3));
	
	if (.@status) {
		mes "There is already an active timer!";
		mes "Wait for it to finish.";
		close;
	}
	
	// ═══════════════════════════════════════
	// CONFIGURE DURATION
	// ═══════════════════════════════════════
	
	mes "Choose duration:";
	next;
	
	switch (select("10 seconds:30 seconds:1 minute:2 minutes")) {
	case 1: @ptimer_duration = 10; break;
	case 2: @ptimer_duration = 30; break;
	case 3: @ptimer_duration = 60; break;
	case 4: @ptimer_duration = 120; break;
	}
	
	mes "Personal timer started!";
	mes "Duration: " + @ptimer_duration + "s";
	close2;
	
	// ═══════════════════════════════════════
	// BIND AND START
	// ═══════════════════════════════════════
	
	// CRITICAL: Bind timer to this player
	attachnpctimer;
	
	// Start timer
	initnpctimer;
	
	announce "Personal timer started!", bc_self | bc_blue;
	
	end;

// ═══════════════════════════════════════
// TIMER LABELS
// ═══════════════════════════════════════

OnTimer10000:
	if (@ptimer_duration == 10) {
		donpcevent strnpcinfo(3) + "::OnTimerEnd";
	}
	end;

OnTimer30000:
	if (@ptimer_duration == 30) {
		donpcevent strnpcinfo(3) + "::OnTimerEnd";
	}
	end;

OnTimer60000:
	if (@ptimer_duration == 60) {
		donpcevent strnpcinfo(3) + "::OnTimerEnd";
	}
	end;

OnTimer120000:
	if (@ptimer_duration == 120) {
		donpcevent strnpcinfo(3) + "::OnTimerEnd";
	}
	end;

OnTimerEnd:
	// This label executes WITH context of bound player
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
	announce "  ⏰ TIMER COMPLETE!", bc_self | bc_green;
	announce "  Duration: " + @ptimer_duration + "s", bc_self | bc_green;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
	
	// Reward
	getexp 10000, 5000;
	specialeffect2 EF_ENHANCE;
	
	// CRITICAL: Unbind and stop timer
	stopnpctimer;
	detachnpctimer;
	
	@ptimer_duration = 0;
	
	end;
}
```

**Features:**
- Timer bound to player
- Multiple durations
- Personalized reward
- Unbinds when finished

---

### Example 2: Advanced - Central Timer Manager

**Objective:** System that controls multiple NPC timers.

```javascript
//═══════════════════════════════════════════════════════════
// CENTRAL TIMER MANAGER
//═══════════════════════════════════════════════════════════

-	script	TimerCentral	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// REGISTER NPCS WITH TIMER
	// ═══════════════════════════════════════
	
	setarray .timer_npcs$[0],
		"AutoEventTimer",
		"ServerClock",
		"PeriodicSpawn",
		"MaintenanceSystem";
	
	.total_timers = getarraysize(.timer_npcs$);
	
	debugmes "[CENTRAL] Timer Central initialized";
	debugmes "[CENTRAL] " + .total_timers + " timers registered";
	
	end;

// ═══════════════════════════════════════
// START ALL TIMERS
// ═══════════════════════════════════════

OnStartAll:
	.@started = 0;
	
	for (.@i = 0; .@i < .total_timers; .@i++) {
		initnpctimer .timer_npcs$[.@i];
		.@started++;
		
		debugmes "[CENTRAL] Started: " + .timer_npcs$[.@i];
	}
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	announce "  Server timers started!", bc_all | bc_blue;
	announce "  Total: " + .@started, bc_all | bc_blue;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	
	debugmes "[CENTRAL] Total started: " + .@started;
	
	end;

// ═══════════════════════════════════════
// STOP ALL TIMERS
// ═══════════════════════════════════════

OnStopAll:
	.@stopped = 0;
	
	for (.@i = 0; .@i < .total_timers; .@i++) {
		stopnpctimer .timer_npcs$[.@i];
		.@stopped++;
		
		debugmes "[CENTRAL] Stopped: " + .timer_npcs$[.@i];
	}
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
	announce "  Server timers stopped!", bc_all | bc_red;
	announce "  Total: " + .@stopped, bc_all | bc_red;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
	
	debugmes "[CENTRAL] Total stopped: " + .@stopped;
	
	end;

// ═══════════════════════════════════════
// RESET ALL
// ═══════════════════════════════════════

OnResetAll:
	for (.@i = 0; .@i < .total_timers; .@i++) {
		setnpctimer 0, .timer_npcs$[.@i];
		
		debugmes "[CENTRAL] Reset: " + .timer_npcs$[.@i];
	}
	
	announce "Timers reset!", bc_all | bc_yellow;
	
	end;

// ═══════════════════════════════════════
// CHECK STATUS OF ALL
// ═══════════════════════════════════════

OnCheckAll:
	.@running = 0;
	.@stopped = 0;
	
	debugmes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	debugmes "SERVER TIMER STATUS";
	debugmes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	
	for (.@i = 0; .@i < .total_timers; .@i++) {
		.@status = getnpctimer(1, .timer_npcs$[.@i]);
		.@time = getnpctimer(0, .timer_npcs$[.@i]);
		.@time_sec = .@time / 1000;
		
		if (.@status) {
			.@running++;
			.@status$ = "^00FF00RUNNING^000000";
		} else {
			.@stopped++;
			.@status$ = "^FF0000STOPPED^000000";
		}
		
		debugmes "[" + (.@i+1) + "] " + .timer_npcs$[.@i];
		debugmes "    Status: " + (.@status ? "RUNNING" : "STOPPED");
		debugmes "    Time: " + .@time_sec + "s";
	}
	
	debugmes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	debugmes "Total Running: " + .@running;
	debugmes "Total Stopped: " + .@stopped;
	debugmes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	
	end;

// ═══════════════════════════════════════
// INDIVIDUAL CONTROL
// ═══════════════════════════════════════

OnControlTimer:
	// Receives: $@timer_name$ and $@timer_action$ (start/stop/reset)
	
	.@found = 0;
	
	// Check if timer exists
	for (.@i = 0; .@i < .total_timers; .@i++) {
		if (.timer_npcs$[.@i] == $@timer_name$) {
			.@found = 1;
			break;
		}
	}
	
	if (!.@found) {
		debugmes "[CENTRAL] Timer not found: " + $@timer_name$;
		end;
	}
	
	// Execute action
	switch ($@timer_action$) {
	case "start":
		initnpctimer $@timer_name$;
		debugmes "[CENTRAL] Started: " + $@timer_name$;
		break;
		
	case "stop":
		stopnpctimer $@timer_name$;
		debugmes "[CENTRAL] Stopped: " + $@timer_name$;
		break;
		
	case "reset":
		setnpctimer 0, $@timer_name$;
		debugmes "[CENTRAL] Reset: " + $@timer_name$;
		break;
	}
	
	end;
}

// ═══════════════════════════════════════
// CONTROL NPC (GM)
// ═══════════════════════════════════════

prontera,155,150,4	script	Central Control	4_M_BARBER	{
	if (getgmlevel() < 90) {
		mes "Access restricted to GMs!";
		close;
	}
	
	mes "[Central Control]";
	mes "Manage server timers";
	next;
	
	while (1) {
		mes "[Main Menu]";
		next;
		
		switch (select("Start All:Stop All:Reset All:View Status:Individual Control:Exit")) {
		case 1:
			mes "Start all timers?";
			next;
			
			if (select("Yes:No") == 1) {
				donpcevent "TimerCentral::OnStartAll";
				mes "All started!";
			}
			break;
			
		case 2:
			mes "Stop all timers?";
			next;
			
			if (select("Yes:No") == 1) {
				donpcevent "TimerCentral::OnStopAll";
				mes "All stopped!";
			}
			break;
			
		case 3:
			mes "Reset all timers?";
			next;
			
			if (select("Yes:No") == 1) {
				donpcevent "TimerCentral::OnResetAll";
				mes "All reset!";
			}
			break;
			
		case 4:
			donpcevent "TimerCentral::OnCheckAll";
			mes "Check console!";
			next;
			break;
			
		case 5:
			mes "Individual control";
			mes " ";
			mes "Select timer:";
			next;
			
			// Timer list (simplified)
			switch (select("AutoEventTimer:ServerClock:PeriodicSpawn:MaintenanceSystem:Back")) {
			case 1: .@timer$ = "AutoEventTimer"; break;
			case 2: .@timer$ = "ServerClock"; break;
			case 3: .@timer$ = "PeriodicSpawn"; break;
			case 4: .@timer$ = "MaintenanceSystem"; break;
			case 5: continue;
			}
			
			// Timer status
			.@status = getnpctimer(1, .@timer$);
			.@time = getnpctimer(0, .@timer$);
			
			mes "[" + .@timer$ + "]";
			mes " ";
			mes "Status: " + (.@status ? "^00FF00Running^000000" : "^FF0000Stopped^000000");
			mes "Time: " + (.@time/1000) + "s";
			next;
			
			mes "Action:";
			next;
			
			switch (select("Start:Stop:Reset:Back")) {
			case 1: $@timer_action$ = "start"; break;
			case 2: $@timer_action$ = "stop"; break;
			case 3: $@timer_action$ = "reset"; break;
			case 4: continue;
			}
			
			$@timer_name$ = .@timer$;
			donpcevent "TimerCentral::OnControlTimer";
			
			mes "Action executed!";
			next;
			break;
			
		case 6:
			mes "See you!";
			close;
		}
	}
}
```

---

### Example 3: Expert - Master-Slave Synchronization System

**Objective:** Master timer that coordinates multiple slaves.

```javascript
//═══════════════════════════════════════════════════════════
// MASTER-SLAVE SYNCHRONIZATION SYSTEM
//═══════════════════════════════════════════════════════════

-	script	SyncMaster	-1,{
end;

OnInit:
	.sync_interval = 60;  // Synchronize every 60 seconds
	
	debugmes "[SYNC MASTER] Initialized";
	debugmes "[SYNC MASTER] Interval: " + .sync_interval + "s";
	
	// Start master timer
	initnpctimer;
	
	end;

OnTimer60000:  // Every 1 minute
	// ═══════════════════════════════════════
	// SYNCHRONIZE ALL SLAVES
	// ═══════════════════════════════════════
	
	.@sync_time = gettimetick(2);
	
	donpcevent "SyncSlave1::OnSync";
	donpcevent "SyncSlave2::OnSync";
	donpcevent "SyncSlave3::OnSync";
	
	debugmes "[SYNC MASTER] Synchronization executed";
	debugmes "[SYNC MASTER] Timestamp: " + .@sync_time;
	
	// Broadcast to all slaves
	$sync_timestamp = .@sync_time;
	
	// Restart timer
	initnpctimer;
	
	end;
}

// ═══════════════════════════════════════
// SLAVE 1: SPAWN SYSTEM
// ═══════════════════════════════════════

-	script	SyncSlave1	-1,{
end;

OnSync:
	// Executed when master synchronizes
	
	.@now = gettimetick(2);
	.@time_diff = .@now - $sync_timestamp;
	
	debugmes "[SLAVE 1] Synchronized";
	debugmes "[SLAVE 1] Diff: " + .@time_diff + "ms";
	
	// Execute specific action for this slave
	announce "Slave 1: Spawning mobs...", bc_all | bc_blue;
	
	// Coordinated spawn
	monster "prontera", 0, 0, "Sync Mob", 1002, 5;
	
	end;
}

// ═══════════════════════════════════════
// SLAVE 2: BUFF SYSTEM
// ═══════════════════════════════════════

-	script	SyncSlave2	-1,{
end;

OnSync:
	debugmes "[SLAVE 2] Synchronized";
	
	// Apply global buff each synchronization
	announce "Slave 2: Global buff applied!", bc_all | bc_green;
	
	// All online receive buff
	.@online = getunits(BL_PC, .@players);
	
	for (.@i = 0; .@i < .@online; .@i++) {
		if (attachrid(.@players[.@i])) {
			sc_start SC_BLESSING, 30000, 5;
		}
	}
	
	end;
}

// ═══════════════════════════════════════
// SLAVE 3: ANNOUNCEMENT SYSTEM
// ═══════════════════════════════════════

-	script	SyncSlave3	-1,{
end;

OnSync:
	debugmes "[SLAVE 3] Synchronized";
	
	// Synchronized announcement
	.@hour = gettime(DT_HOUR);
	.@minute = gettime(DT_MINUTE);
	
	announce "Slave 3: Server time: " + .@hour + ":" + .@minute, bc_all | bc_yellow;
	
	// Statistics
	.@online = getusers(1);
	announce "Players online: " + .@online, bc_all | bc_yellow;
	
	end;
}
```

---

## 🔍 Line-by-Line Analysis (attachnpctimer)

```javascript
attachnpctimer;
```
**→** Binds NPC timer to current player (RID)  
**→** Timer now has player context

```javascript
initnpctimer;
```
**→** Starts NPC timer  
**→** Since it's attached, labels execute for bound player

```javascript
OnTimer10000:
	// This code executes WITH player context
	announce "Message!", bc_self;  // Works!
	getitem 512, 1;  // Works!
	end;
```
**→** OnTimer labels have access to bound player  
**→** Can use commands that need RID

```javascript
detachnpctimer;
```
**→** **CRITICAL:** Unbinds timer from player  
**→** Frees timer for next use  
**→** Without this, timer stays "locked" with player

---

## 🎯 Real Use Cases

### When to Use Advanced Timer Management?

✅ **Centralized Control**
```javascript
// One system controls all timers
```

✅ **Synchronization**
```javascript
// Master coordinates slaves
```

✅ **Personal Timers**
```javascript
// attachnpctimer for player-specific
```

✅ **Monitoring Dashboard**
```javascript
// View status of all timers
```

✅ **Global Start/Stop**
```javascript
// Maintenance, restart, etc.
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Not Unbinding Timer

```javascript
// ✗ PROBLEM:
OnTimerEnd:
	// Finished but didn't unbind
	stopnpctimer;
	// Timer stays bound to player!
```

```javascript
// ✓ CORRECT:
OnTimerEnd:
	stopnpctimer;
	detachnpctimer;  // Unbind!
	end;
```

---

### Error 2: Multiple Players in Single Timer

```javascript
// ✗ PROBLEM:
// Player 1 uses
attachnpctimer;
// Player 2 uses
attachnpctimer;  // Overwrites Player 1!
```

```javascript
// ✓ SOLUTION:
// Check if timer is free
.@status = getnpctimer(1);
if (.@status) {
	mes "Timer busy!";
	close;
}
attachnpctimer;
```

---

### Error 3: Forgetting to Start Central Timer

```javascript
// ✗ PROBLEM:
OnInit:
	// Registers timers but doesn't start
	end;
```

```javascript
// ✓ CORRECT:
OnInit:
	// Register
	setarray .timers$[0], "NPC1", "NPC2";
	
	// Start automatically
	donpcevent strnpcinfo(3) + "::OnStartAll";
	end;
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - Status Dashboard

**Objective:** NPC that shows status of all timers

**Requirements:**
- List all registered timers
- Show status (running/stopped)
- Show current time of each
- Update in real-time

---

### Challenge 2: Intermediate - Timer Pool

**Objective:** System with 3 timers, distributes between players

**Requirements:**
- 3 NPCs with timer
- Player requests timer
- System allocates free timer
- Frees automatically when finished

---

### Challenge 3: Advanced - Priority System

**Objective:** Timers with different priorities

**Requirements:**
- High priority (executes every 1s)
- Medium priority (executes every 5s)
- Low priority (executes every 30s)
- On/off control by priority
- Complete control panel

---

## 📚 Lesson Summary

You learned:

✅ **attachnpctimer** = bind timer to player  
✅ **detachnpctimer** = unbind timer  
✅ Bound timer has player context  
✅ **Central management** of multiple timers  
✅ **Global Start/Stop/Reset**  
✅ **Master-slave synchronization**  
✅ **Status monitoring** of timers  
✅ Check free timer before using  
✅ Always unbind when finished  

### Verification Checklist

- [ ] Can I use attachnpctimer?
- [ ] Do I understand when to unbind?
- [ ] Can I create central manager?
- [ ] Can I synchronize timers?
- [ ] Can I check timer status?
- [ ] Do I understand 1 attach per NPC limitation?

---

## 🔗 Next Steps

**Next Lesson:** [Cooldown Systems](lesson-12-cooldown.md)

In the next lesson you will learn:
- Cooldowns with variables
- Shared cooldowns
- Cooldown reset
- Cooldown reduction
- Visual cooldown

**Get ready to:** Create professional cooldown systems!

---

**[→ Next Lesson: Cooldown Systems](lesson-12-cooldown.md)**

[← Previous Lesson: initnpctimer](lesson-10-initnpctimer.md) | [Back to Module 6](README.md) | [📚 General Index](../README.md)
