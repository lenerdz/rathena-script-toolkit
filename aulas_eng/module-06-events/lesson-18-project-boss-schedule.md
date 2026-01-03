# Lesson 18: Project - Advanced Boss Spawn Schedule

## 🎯 Lesson Objective

Create a scheduled boss spawn system with automatic respawn, complete tracking, kill history, and intelligent notifications.

**Estimated duration:** 2h  
**Level:** Advanced - Practical Project  
**Prerequisite:** Lessons 01-17 complete

---

## 📖 Why This Project Matters?

Boss spawn schedule is **fundamental for economy and progression**! It creates rhythm and anticipation:

**Bosses without schedule:**
- ❌ Confusing random spawn
- ❌ Players don't know when to hunt
- ❌ Frustrated MVP hunters
- ❌ Unbalanced economy

**Bosses with professional schedule:**
- ✅ Predictable spawn
- ✅ Players prepare
- ✅ Healthy competition
- ✅ Balanced economy
- ✅ Complete tracking!

### Real World Analogy

```
WITHOUT SCHEDULE:            WITH SCHEDULE:
┌────────────────────┐      ┌──────────────────────────┐
│ Bus without        │      │ Bus with schedule        │
│ timetable          │  VS  │ • Timetable              │
│ Nobody knows       │      │ • Everyone prepares      │
│ when it passes     │      │ • Predictable system     │
│ Total frustration  │      │ • Real-time tracking     │
└────────────────────┘      └──────────────────────────┘
```

---

## 🏗️ System Architecture

```
BOSS SPAWN SCHEDULE:
════════════════════

DATABASE:
├─ Boss Names
├─ Mob IDs
├─ Maps & Coords
├─ Respawn Times
└─ Drop Tables

TRACKING:
├─ Alive/Dead Status
├─ Last Spawn Time
├─ Last Kill Time
├─ Last Killer
└─ Total Kills

SYSTEMS:
├─ Auto Respawn
├─ Manual Spawn/Kill
├─ Notifications
├─ History Log
└─ GM Control

FLOW:
OnInit → Spawn All → Track Status → Auto Respawn → 
Notify Players → Update History → Repeat
```

---

## 💻 Complete Implementation

```javascript
//═══════════════════════════════════════════════════════════
// BOSS SPAWN SCHEDULE SYSTEM
//═══════════════════════════════════════════════════════════

-	script	BossSpawnSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// BOSS DATABASE
	// ═══════════════════════════════════════
	
	setarray .boss_names$[0],
		"Golden Poring",
		"Dark Lord",
		"Doppelganger",
		"Baphomet",
		"Pharaoh";
	
	setarray .boss_mobids[0],
		1002,  // Golden Poring (example)
		1046,  // Dark Lord
		1046,  // Doppelganger
		1039,  // Baphomet
		1046;  // Pharaoh
	
	setarray .boss_maps$[0],
		"prontera",
		"geffen",
		"payon",
		"alberta",
		"izlude";
	
	setarray .boss_x[0], 150, 120, 152, 100, 100;
	setarray .boss_y[0], 150, 100, 75, 100, 100;
	
	// Respawn interval (seconds)
	setarray .boss_respawn[0],
		3600,    // 1 hour
		7200,    // 2 hours
		10800,   // 3 hours
		14400,   // 4 hours
		21600;   // 6 hours
	
	// Boss state
	setarray .boss_alive[0], 0, 0, 0, 0, 0;
	setarray .boss_last_spawn[0], 0, 0, 0, 0, 0;
	setarray .boss_last_kill[0], 0, 0, 0, 0, 0;
	setarray .boss_last_killer$[0], "", "", "", "", "";
	setarray .boss_total_kills[0], 0, 0, 0, 0, 0;
	
	debugmes "═══════════════════════════════════════";
	debugmes "   BOSS SPAWN SYSTEM ONLINE";
	debugmes "═══════════════════════════════════════";
	debugmes "Total Bosses: " + getarraysize(.boss_names$);
	
	// Initial spawn of all bosses
	for (.@i = 0; .@i < getarraysize(.boss_names$); .@i++) {
		debugmes "[BOSS] Initial spawning: " + .boss_names$[.@i];
		donpcevent "BossSpawnSystem::OnSpawnBoss_" + .@i;
	}
	
	debugmes "═══════════════════════════════════════";
	
	// Start verification timer
	initnpctimer;
	
	end;

// ═══════════════════════════════════════
// VERIFICATION TIMER
// ═══════════════════════════════════════

OnTimer60000:  // Every 1 minute
	.@now = gettimetick(2);
	.@respawned = 0;
	.@warned = 0;
	
	for (.@i = 0; .@i < getarraysize(.boss_names$); .@i++) {
		if (.boss_alive[.@i] == 0) {
			// Boss dead - check respawn
			.@time_since_kill = .@now - .boss_last_kill[.@i];
			
			if (.@time_since_kill >= .boss_respawn[.@i]) {
				// RESPAWN!
				donpcevent "BossSpawnSystem::OnSpawnBoss_" + .@i;
				.@respawned++;
				
			} else {
				// Periodic warnings
				.@remaining = .boss_respawn[.@i] - .@time_since_kill;
				
				// Warn at: 30min, 15min, 10min, 5min, 1min
				if (.@remaining == 1800 || .@remaining == 900 || 
				    .@remaining == 600 || .@remaining == 300 || 
				    .@remaining == 60) {
					
					.@mins = .@remaining / 60;
					
					if (.@mins >= 1) {
						announce .boss_names$[.@i] + " respawn in " + .@mins + " minutes!", bc_all | bc_blue;
					} else {
						announce .boss_names$[.@i] + " respawn in 1 minute!", bc_all | bc_yellow;
					}
					
					.@warned++;
				}
			}
		}
	}
	
	if (.@respawned > 0) {
		debugmes "[BOSS] Timer: " + .@respawned + " bosses respawned";
	}
	
	// Restart timer
	initnpctimer;
	end;

// ═══════════════════════════════════════
// BOSS SPAWN
// ═══════════════════════════════════════

OnSpawnBoss_0:
OnSpawnBoss_1:
OnSpawnBoss_2:
OnSpawnBoss_3:
OnSpawnBoss_4:
	// Extract ID from label
	.@label$ = strnpcinfo(4);
	.@id = atoi(substr(.@label$, 12, getstrlen(.@label$)));
	
	// Spawn boss
	monster .boss_maps$[.@id], 
	        .boss_x[.@id], 
	        .boss_y[.@id], 
	        .boss_names$[.@id], 
	        .boss_mobids[.@id], 
	        1, 
	        "BossSpawnSystem::OnBossKilled_" + .@id;
	
	// Update state
	.boss_alive[.@id] = 1;
	.boss_last_spawn[.@id] = gettimetick(2);
	
	// Announce
	announce "╔════════════════════════════════╗", bc_all | bc_yellow;
	announce "║  👹 BOSS SPAWNED!", bc_all | bc_yellow;
	announce "║  Name: " + .boss_names$[.@id], bc_all | bc_yellow;
	announce "║  Map: " + .boss_maps$[.@id], bc_all | bc_yellow;
	announce "║  Coords: " + .boss_x[.@id] + ", " + .boss_y[.@id], bc_all | bc_yellow;
	announce "╚════════════════════════════════╝", bc_all | bc_yellow;
	
	debugmes "[BOSS] Spawned: " + .boss_names$[.@id] + " @ " + .boss_maps$[.@id] + 
	         " (" + .boss_x[.@id] + "," + .boss_y[.@id] + ")";
	
	end;

// ═══════════════════════════════════════
// BOSS KILL
// ═══════════════════════════════════════

OnBossKilled_0:
OnBossKilled_1:
OnBossKilled_2:
OnBossKilled_3:
OnBossKilled_4:
	// Extract ID
	.@label$ = strnpcinfo(4);
	.@id = atoi(substr(.@label$, 12, getstrlen(.@label$)));
	
	.@killer$ = strcharinfo(0);
	.@now = gettimetick(2);
	
	// Update state
	.boss_alive[.@id] = 0;
	.boss_last_kill[.@id] = .@now;
	.boss_last_killer$[.@id] = .@killer$;
	.boss_total_kills[.@id]++;
	
	// Calculate lifetime
	.@lifetime = .@now - .boss_last_spawn[.@id];
	.@mins = .@lifetime / 60;
	.@secs = .@lifetime % 60;
	
	// Announce
	announce "╔════════════════════════════════╗", bc_all | bc_red;
	announce "║  ⚔️ BOSS DEFEATED!", bc_all | bc_red;
	announce "║  Boss: " + .boss_names$[.@id], bc_all | bc_red;
	announce "║  Killer: " + .@killer$, bc_all | bc_red;
	announce "║  Alive time: " + .@mins + "m " + .@secs + "s", bc_all | bc_red;
	announce "╚════════════════════════════════╝", bc_all | bc_red;
	
	// Respawn time
	.@respawn_hours = .boss_respawn[.@id] / 3600;
	.@respawn_mins = (.boss_respawn[.@id] % 3600) / 60;
	
	if (.@respawn_hours >= 1) {
		announce "⏰ Respawn: " + .@respawn_hours + "h " + .@respawn_mins + "m", bc_all | bc_blue;
	} else {
		announce "⏰ Respawn: " + .@respawn_mins + " minutes", bc_all | bc_blue;
	}
	
	// Reward
	getexp 100000, 50000;
	getitem 512, 100;
	Zeny += 100000;
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
	announce "  ✓ REWARD RECEIVED!", bc_self | bc_green;
	announce "  +100,000 EXP", bc_self | bc_green;
	announce "  +100 Apple", bc_self | bc_green;
	announce "  +100,000 Zeny", bc_self | bc_green;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
	
	debugmes "[BOSS] Killed: " + .boss_names$[.@id] + " by " + .@killer$ + 
	         " (Lifetime: " + .@lifetime + "s)";
	
	// Save to history
	$@history_boss_id = .@id;
	$@history_killer$ = .@killer$;
	$@history_time = .@now;
	donpcevent "BossHistory::OnAddKill";
	
	// Increment global stats
	$em_stat_boss_kills++;
	
	end;

// ═══════════════════════════════════════
// ADMIN COMMANDS
// ═══════════════════════════════════════

OnForceSpawn:
	// Receives: $@boss_id
	
	if ($@boss_id < 0 || $@boss_id >= getarraysize(.boss_names$)) {
		debugmes "[BOSS] Error: Invalid ID: " + $@boss_id;
		end;
	}
	
	// Kill existing if alive
	if (.boss_alive[$@boss_id]) {
		killmonster .boss_maps$[$@boss_id], "BossSpawnSystem::OnBossKilled_" + $@boss_id;
		sleep 1000;
	}
	
	// Force spawn
	donpcevent "BossSpawnSystem::OnSpawnBoss_" + $@boss_id;
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	announce "  Boss " + .boss_names$[$@boss_id] + " forced to spawn!", bc_all | bc_yellow;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	
	debugmes "[BOSS] Force spawn: " + .boss_names$[$@boss_id];
	
	end;

OnForceKill:
	// Receives: $@boss_id
	
	if ($@boss_id < 0 || $@boss_id >= getarraysize(.boss_names$)) {
		debugmes "[BOSS] Error: Invalid ID: " + $@boss_id;
		end;
	}
	
	if (!.boss_alive[$@boss_id]) {
		announce "Boss is already dead!", bc_all | bc_red;
		end;
	}
	
	// Kill
	killmonster .boss_maps$[$@boss_id], "BossSpawnSystem::OnBossKilled_" + $@boss_id;
	
	// Update manually (since killmonster doesn't trigger OnBossKilled)
	.boss_alive[$@boss_id] = 0;
	.boss_last_kill[$@boss_id] = gettimetick(2);
	.boss_last_killer$[$@boss_id] = "GM Force";
	
	announce "Boss " + .boss_names$[$@boss_id] + " was forcefully killed!", bc_all | bc_yellow;
	
	debugmes "[BOSS] Force kill: " + .boss_names$[$@boss_id];
	
	end;
}

// ═══════════════════════════════════════
// KILL HISTORY
// ═══════════════════════════════════════

-	script	BossHistory	-1,{
end;

OnInit:
	.history_size = 0;
	.history_max = 100;
	
	debugmes "[HISTORY] System initialized (Max: " + .history_max + ")";
	end;

OnAddKill:
	// Receives: $@history_boss_id, $@history_killer$, $@history_time
	
	.@boss_name$ = getvariableofnpc(.boss_names$[$@history_boss_id], "BossSpawnSystem");
	
	// Add to history
	if (.history_size >= .history_max) {
		// Remove oldest
		deletearray .history_boss$[0], 1;
		deletearray .history_killer$[0], 1;
		deletearray .history_time[0], 1;
		.history_size--;
	}
	
	.history_boss$[.history_size] = .@boss_name$;
	.history_killer$[.history_size] = $@history_killer$;
	.history_time[.history_size] = $@history_time;
	.history_size++;
	
	debugmes "[HISTORY] Added: " + .@boss_name$ + " by " + $@history_killer$ + 
	         " (Total: " + .history_size + ")";
	
	end;

OnGetRecent:
	// Returns last N kills via temporary arrays
	// (for use in query NPCs)
	end;
}
```

---

## 🎮 Interface Panels

### GM Panel

```javascript
prontera,150,150,4	script	Boss Control	4_M_SAGE_C	{
	if (getgmlevel() < 99) {
		mes "Access restricted!";
		close;
	}
	
	while (1) {
		mes "[Boss Control Panel]";
		mes "Complete management!";
		next;
		
		mes "[Main Menu]";
		next;
		
		switch (select("View Status:Force Spawn:Force Kill:View History:Exit")) {
		case 1:
			callsub(L_ViewStatus);
			continue;
		case 2:
			callsub(L_ForceSpawn);
			continue;
		case 3:
			callsub(L_ForceKill);
			continue;
		case 4:
			callsub(L_ViewHistory);
			continue;
		case 5:
			mes "See you!";
			close;
		}
	}
	end;

L_ViewStatus:
	mes "[Boss Status]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	for (.@i = 0; .@i < 5; .@i++) {
		.@name$ = getvariableofnpc(.boss_names$[.@i], "BossSpawnSystem");
		.@alive = getvariableofnpc(.boss_alive[.@i], "BossSpawnSystem");
		
		if (.@alive) {
			mes "^00FF00●^000000 " + .@name$ + " (ALIVE)";
		} else {
			.@last_kill = getvariableofnpc(.boss_last_kill[.@i], "BossSpawnSystem");
			.@respawn = getvariableofnpc(.boss_respawn[.@i], "BossSpawnSystem");
			.@now = gettimetick(2);
			
			.@remaining = .@respawn - (.@now - .@last_kill);
			.@hours = .@remaining / 3600;
			.@mins = (.@remaining % 3600) / 60;
			
			mes "^FF0000○^000000 " + .@name$ + " (" + .@hours + "h " + .@mins + "m)";
		}
	}
	
	next;
	return;

L_ForceSpawn:
	mes "Choose boss:";
	next;
	
	.@choice = select(
		getvariableofnpc(.boss_names$[0], "BossSpawnSystem") + ":" +
		getvariableofnpc(.boss_names$[1], "BossSpawnSystem") + ":" +
		getvariableofnpc(.boss_names$[2], "BossSpawnSystem") + ":" +
		getvariableofnpc(.boss_names$[3], "BossSpawnSystem") + ":" +
		getvariableofnpc(.boss_names$[4], "BossSpawnSystem")
	) - 1;
	
	$@boss_id = .@choice;
	donpcevent "BossSpawnSystem::OnForceSpawn";
	
	mes "✓ Boss spawned!";
	next;
	return;

L_ForceKill:
	mes "Choose boss to kill:";
	next;
	
	.@choice = select(
		getvariableofnpc(.boss_names$[0], "BossSpawnSystem") + ":" +
		getvariableofnpc(.boss_names$[1], "BossSpawnSystem") + ":" +
		getvariableofnpc(.boss_names$[2], "BossSpawnSystem") + ":" +
		getvariableofnpc(.boss_names$[3], "BossSpawnSystem") + ":" +
		getvariableofnpc(.boss_names$[4], "BossSpawnSystem")
	) - 1;
	
	$@boss_id = .@choice;
	donpcevent "BossSpawnSystem::OnForceKill";
	
	mes "✓ Boss killed!";
	next;
	return;

L_ViewHistory:
	.@size = getvariableofnpc(.history_size, "BossHistory");
	
	mes "[Kill History]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	if (.@size == 0) {
		mes "No kills recorded!";
	} else {
		.@start = max(0, .@size - 10);
		
		for (.@i = .@size - 1; .@i >= .@start; .@i--) {
			.@boss$ = getvariableofnpc(.history_boss$[.@i], "BossHistory");
			.@killer$ = getvariableofnpc(.history_killer$[.@i], "BossHistory");
			
			mes "#" + (.@i + 1) + ". " + .@boss$ + " - " + .@killer$;
		}
	}
	
	next;
	return;
}
```

---

## ✅ Completion Checklist

- [ ] Boss database configured?
- [ ] Initial spawn works?
- [ ] Auto-respawn active?
- [ ] Real-time notifications?
- [ ] History saving?
- [ ] Complete GM panel?
- [ ] Force spawn/kill working?
- [ ] Accurate tracking?

---

## 📚 Project Summary

You created:

✅ **Complete database** of bosses  
✅ **Auto-respawn** with timers  
✅ **Real-time status tracking**  
✅ **Intelligent notifications**  
✅ **Kill history**  
✅ **GM panel** with controls  
✅ **Manual force spawn/kill**  
✅ **Detailed statistics**  

---

**[→ Next Lesson: Best Practices](lesson-19-project-best-practices.md)**

[← Previous Lesson: Project Auto-Events](lesson-17-project-auto-events.md) | [Back to Module 6](README.md) | [📚 General Index](../README.md)
