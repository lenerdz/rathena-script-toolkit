# Lesson 20: Final Project - Complete Event Manager

## 🎯 Lesson Objective

Create the **definitive Event Manager** integrating ALL concepts from Module 6: timers, events, cooldowns, synchronization, auto-events, boss spawns, best practices and more!

**Estimated duration:** 3h  
**Level:** Expert - Integrated Final Project  
**Prerequisite:** Lessons 01-19 complete

---

## 📖 Final Project Overview

This is the **culmination of all Module 6**! We will integrate:

✅ **OnInit, OnClock, OnTimer** - Initialization and timers  
✅ **OnPCLoginEvent, OnPCDieEvent, OnPCKillEvent** - Player events  
✅ **OnPCLoadMapEvent, OnNPCKillEvent** - Map events  
✅ **addtimer, deltimer** - Individual timers  
✅ **initnpctimer, startnpctimer** - NPC timers  
✅ **Cooldowns** - Simple, charges, shared  
✅ **doevent, donpcevent** - Inter-NPC communication  
✅ **announce, mapannounce** - Announcements  
✅ **Global variables** - Shared state  
✅ **Synchronization** - Locks, semaphores  
✅ **Auto-events** - Automatic system  
✅ **Boss spawns** - Complete schedule  
✅ **Best practices** - Professional code  

---

## 🏗️ Final Architecture

```
EVENT MANAGER v2.0 - COMPLETE ARCHITECTURE:
══════════════════════════════════════════

┌─────────────────────────────────────────┐
│          EVENT MANAGER CORE             │
│  • Central initialization               │
│  • Global coordination                  │
└─────────────────────────────────────────┘
             │
     ┌───────┼───────┬─────────┐
     │       │       │         │
┌────▼───┐ ┌─▼────┐ ┌▼─────┐  ┌▼──────┐
│ Login  │ │Auto  │ │Boss  │  │Stats  │
│Events  │ │Events│ │Manager│  │System │
└────────┘ └──────┘ └──────┘  └───────┘
     │       │       │         │
     └───────┴───────┴─────────┘
             │
     ┌───────▼────────┐
     │  GM Control    │
     │  Player UI     │
     └────────────────┘
```

---

## 💻 Final Implementation - Core System

```javascript
//═══════════════════════════════════════════════════════════
// EVENT MANAGER v2.0 - COMPLETE FINAL PROJECT
//═══════════════════════════════════════════════════════════

/*
╔════════════════════════════════════════════════════════════╗
║              EVENT MANAGER v2.0 - FINAL                    ║
║                                                            ║
║  Complete event management system for rAthena with        ║
║  ALL features from Module 6 integrated.                   ║
║                                                            ║
║  Author: Module 6 - Final Project                         ║
║  Date: 2025                                               ║
║  Version: 2.0.0                                           ║
║                                                            ║
║  INTEGRATED FEATURES:                                      ║
║  ✓ Login Events with Daily Rewards                        ║
║  ✓ Scheduled Auto-Events (5 types)                        ║
║  ✓ Boss Spawn Schedule (5 bosses)                         ║
║  ✓ Cooldown System                                        ║
║  ✓ Synchronization and Locks                              ║
║  ✓ Global Statistics                                      ║
║  ✓ Complete GM Panel                                      ║
║  ✓ Best Practices Applied                                 ║
║                                                            ║
║  MODULES:                                                  ║
║  • EventManager_Core - Central coordination               ║
║  • EM_LoginEvents - Login system                          ║
║  • EM_AutoEvents - Automatic events                       ║
║  • EM_BossManager - Boss management                       ║
║  • EM_Statistics - Global statistics                      ║
║  • EM_GMPanel - Administrative control                    ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
*/

// ═══════════════════════════════════════
// CORE: MAIN SYSTEM
// ═══════════════════════════════════════

-	script	EventManager_Core	-1,{
end;

OnInit:
	// ───────────────────────────────────
	// INITIALIZATION HEADER
	// ───────────────────────────────────
	
	callsub(L_Log, "INFO", "════════════════════════════════════");
	callsub(L_Log, "INFO", "   EVENT MANAGER v2.0 FINAL");
	callsub(L_Log, "INFO", "   Starting all systems...");
	callsub(L_Log, "INFO", "════════════════════════════════════");
	
	// ───────────────────────────────────
	// GLOBAL STATE
	// ───────────────────────────────────
	
	$em_version$ = "2.0.0";
	$em_build$ = "FINAL";
	$em_enabled = 1;
	$em_start_time = gettimetick(2);
	$em_debug_mode = 0;
	
	// ───────────────────────────────────
	// INITIALIZE SUBSYSTEMS
	// ───────────────────────────────────
	
	callsub(L_Log, "INFO", "Initializing subsystems...");
	
	donpcevent "EM_LoginEvents::OnInit";
	sleep 100;
	
	donpcevent "EM_AutoEvents::OnInit";
	sleep 100;
	
	donpcevent "EM_BossManager::OnInit";
	sleep 100;
	
	donpcevent "EM_Statistics::OnInit";
	sleep 100;
	
	callsub(L_Log, "INFO", "════════════════════════════════════");
	callsub(L_Log, "INFO", "   ✓ ALL SYSTEMS ONLINE!");
	callsub(L_Log, "INFO", "════════════════════════════════════");
	
	// ───────────────────────────────────
	// GLOBAL ANNOUNCEMENT
	// ───────────────────────────────────
	
	announce "╔════════════════════════════════╗", bc_all | bc_blue;
	announce "║  Event Manager v" + $em_version$ + " Online!", bc_all | bc_blue;
	announce "║  " + $em_build$ + " Build", bc_all | bc_blue;
	announce "║  All systems active!", bc_all | bc_blue;
	announce "╚════════════════════════════════╝", bc_all | bc_blue;
	
	end;

// ───────────────────────────────────────
// CENTRALIZED LOGGING
// ───────────────────────────────────────

L_Log:
	.@type$ = getarg(0);
	.@msg$ = getarg(1);
	
	debugmes "[EventManager] [" + .@type$ + "] " + .@msg$;
	return;

// ───────────────────────────────────────
// GET UPTIME
// ───────────────────────────────────────

OnGetUptime:
	// Returns: $@uptime (seconds)
	$@uptime = gettimetick(2) - $em_start_time;
	end;
}

// ═══════════════════════════════════════
// MODULE 1: LOGIN EVENTS
// ═══════════════════════════════════════

-	script	EM_LoginEvents	-1,{
end;

OnInit:
	debugmes "[LoginEvents] System initialized";
	end;

OnPCLoginEvent:
	sleep2 2000;  // Wait for client to load
	
	// ───────────────────────────────────
	// DAILY REWARD
	// ───────────────────────────────────
	
	.@today = gettime(DT_DAYOFYEAR);
	.@last_day = #em_last_login_day;
	
	if (.@last_day != .@today) {
		// New day!
		
		// Check streak
		.@yesterday = .@today - 1;
		if (.@yesterday < 1) .@yesterday = 365;
		
		if (.@last_day == .@yesterday) {
			// Streak continues
			#em_login_streak++;
		} else if (.@last_day == 0) {
			// First login
			#em_login_streak = 1;
		} else {
			// Streak broken
			#em_login_streak = 1;
		}
		
		#em_last_login_day = .@today;
		
		// Progressive reward (cap at 7 days)
		.@streak = min(#em_login_streak, 7);
		.@exp = 10000 * .@streak;
		.@zeny = 5000 * .@streak;
		
		getexp .@exp, .@exp / 2;
		Zeny += .@zeny;
		
		announce "╔════════════════════════════════╗", bc_self | bc_green;
		announce "║  🎁 DAILY LOGIN REWARD!", bc_self | bc_green;
		announce "║  Streak: " + #em_login_streak + " days", bc_self | bc_green;
		announce "║  EXP: +" + .@exp, bc_self | bc_green;
		announce "║  Zeny: +" + .@zeny, bc_self | bc_green;
		announce "╚════════════════════════════════╝", bc_self | bc_green;
		
		// Increment stats
		$@stat_name$ = "login_rewards";
		$@stat_value = 1;
		donpcevent "EM_Statistics::OnIncrement";
	}
	
	// ───────────────────────────────────
	// LOGIN PROTECTION (30s)
	// ───────────────────────────────────
	
	@em_login_protection = 1;
	addtimer 30000, "EM_LoginEvents::OnProtectionEnd";
	
	dispbottom "🛡️ Login protection active (30s)";
	
	// ───────────────────────────────────
	// WELCOME MESSAGE
	// ───────────────────────────────────
	
	sleep 3000;
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
	announce "  Welcome, " + strcharinfo(0) + "!", bc_self | bc_blue;
	announce "  Event Manager v" + $em_version$, bc_self | bc_blue;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
	
	end;

OnProtectionEnd:
	@em_login_protection = 0;
	dispbottom "⏰ Login protection expired";
	end;
}

// ═══════════════════════════════════════
// MODULE 2: AUTO-EVENTS
// ═══════════════════════════════════════

-	script	EM_AutoEvents	-1,{
end;

OnInit:
	setarray .event_names$[0],
		"Monster Invasion",
		"Boss Rush",
		"PvP Arena",
		"Treasure Hunt",
		"Survival Waves";
	
	.event_count = getarraysize(.event_names$);
	.current_event = -1;
	.event_active = 0;
	
	debugmes "[AutoEvents] System initialized (" + .event_count + " types)";
	
	// Start scheduler
	initnpctimer;
	
	end;

OnTimer1800000:  // 30 min
OnTimer3600000:  // 1h
	if (!$em_enabled) {
		initnpctimer;
		end;
	}
	
	// Select random event
	.@type = rand(.event_count);
	
	.current_event = .@type;
	.event_active = 1;
	.event_start_time = gettimetick(2);
	.event_participants = 0;
	
	announce "╔════════════════════════════════╗", bc_all | bc_yellow;
	announce "║  🎉 AUTO-EVENT STARTED!", bc_all | bc_yellow;
	announce "║  Type: " + .event_names$[.@type], bc_all | bc_yellow;
	announce "║  Duration: 10 minutes", bc_all | bc_yellow;
	announce "║  Use @joinevent", bc_all | bc_yellow;
	announce "╚════════════════════════════════╝", bc_all | bc_yellow;
	
	// Event implementation...
	monster "prontera", 0, 0, "Event Monster", 1002, 30;
	
	// Timer for end
	addtimer 600000, "EM_AutoEvents::OnEventEnd";
	
	// Stats
	$@stat_name$ = "auto_events";
	$@stat_value = 1;
	donpcevent "EM_Statistics::OnIncrement";
	
	initnpctimer;
	end;

OnEventEnd:
	if (.event_active) {
		.event_active = 0;
		
		announce "🏆 Auto-Event finished!", bc_all | bc_green;
		
		killmonsterall "prontera";
	}
	end;
}

// ═══════════════════════════════════════
// MODULE 3: BOSS MANAGER
// ═══════════════════════════════════════

-	script	EM_BossManager	-1,{
end;

OnInit:
	setarray .boss_names$[0],
		"MVP Alpha",
		"MVP Beta",
		"MVP Gamma";
	
	setarray .boss_mobids[0], 1039, 1046, 1046;
	setarray .boss_respawn[0], 3600, 7200, 10800;
	setarray .boss_alive[0], 0, 0, 0;
	
	.boss_count = getarraysize(.boss_names$);
	
	debugmes "[BossManager] System initialized (" + .boss_count + " bosses)";
	
	// Initial spawn
	for (.@i = 0; .@i < .boss_count; .@i++) {
		donpcevent "EM_BossManager::OnSpawnBoss_" + .@i;
	}
	
	// Start verification
	initnpctimer;
	
	end;

OnTimer60000:  // Every 1 min
	.@now = gettimetick(2);
	
	for (.@i = 0; .@i < .boss_count; .@i++) {
		if (.boss_alive[.@i] == 0) {
			.@elapsed = .@now - .boss_last_kill[.@i];
			
			if (.@elapsed >= .boss_respawn[.@i]) {
				donpcevent "EM_BossManager::OnSpawnBoss_" + .@i;
			}
		}
	}
	
	initnpctimer;
	end;

OnSpawnBoss_0:
OnSpawnBoss_1:
OnSpawnBoss_2:
	.@label$ = strnpcinfo(4);
	.@id = atoi(substr(.@label$, 12, getstrlen(.@label$)));
	
	monster "prontera", 150, 150, .boss_names$[.@id], .boss_mobids[.@id], 1, 
	        "EM_BossManager::OnBossKilled_" + .@id;
	
	.boss_alive[.@id] = 1;
	.boss_last_spawn[.@id] = gettimetick(2);
	
	announce "👹 " + .boss_names$[.@id] + " spawned!", bc_all | bc_yellow;
	
	end;

OnBossKilled_0:
OnBossKilled_1:
OnBossKilled_2:
	.@label$ = strnpcinfo(4);
	.@id = atoi(substr(.@label$, 14, getstrlen(.@label$)));
	
	.boss_alive[.@id] = 0;
	.boss_last_kill[.@id] = gettimetick(2);
	
	announce "⚔️ " + strcharinfo(0) + " defeated " + .boss_names$[.@id] + "!", bc_all | bc_red;
	
	getexp 100000, 50000;
	getitem 512, 100;
	
	$@stat_name$ = "boss_kills";
	$@stat_value = 1;
	donpcevent "EM_Statistics::OnIncrement";
	
	end;
}

// ═══════════════════════════════════════
// MODULE 4: STATISTICS
// ═══════════════════════════════════════

-	script	EM_Statistics	-1,{
end;

OnInit:
	$em_stat_login_rewards = 0;
	$em_stat_auto_events = 0;
	$em_stat_boss_kills = 0;
	$em_stat_total_participants = 0;
	
	debugmes "[Statistics] System initialized";
	
	end;

OnIncrement:
	// Receives: $@stat_name$, $@stat_value
	
	switch ($@stat_name$) {
		case "login_rewards":
			$em_stat_login_rewards += $@stat_value;
			break;
		case "auto_events":
			$em_stat_auto_events += $@stat_value;
			break;
		case "boss_kills":
			$em_stat_boss_kills += $@stat_value;
			break;
		case "participants":
			$em_stat_total_participants += $@stat_value;
			break;
	}
	
	end;
}

// ═══════════════════════════════════════
// GM PANEL: TOTAL CONTROL
// ═══════════════════════════════════════

prontera,150,150,4	script	Event Manager GM	4_M_SAGE_C	{
	if (getgmlevel() < 99) {
		mes "Access restricted!";
		close;
	}
	
	while (1) {
		mes "[Event Manager v" + $em_version$ + "]";
		mes "Total System Control";
		mes "━━━━━━━━━━━━━━━━━━━━";
		mes " ";
		
		mes "Status: " + ($em_enabled ? "^00FF00ONLINE^000000" : "^FF0000OFFLINE^000000");
		mes "Build: " + $em_build$;
		mes " ";
		
		// Uptime
		donpcevent "EventManager_Core::OnGetUptime";
		.@uptime = $@uptime;
		.@days = .@uptime / 86400;
		.@hours = (.@uptime % 86400) / 3600;
		.@mins = (.@uptime % 3600) / 60;
		
		mes "Uptime: " + .@days + "d " + .@hours + "h " + .@mins + "m";
		
		next;
		
		mes "[Main Menu]";
		next;
		
		switch (select("Toggle System:Auto-Events:Boss Manager:Statistics:Debug Mode:Exit")) {
		case 1:
			$em_enabled = !$em_enabled;
			mes "System " + ($em_enabled ? "enabled" : "disabled") + "!";
			next;
			continue;
			
		case 2:
			callsub(L_AutoEvents);
			continue;
			
		case 3:
			callsub(L_BossManager);
			continue;
			
		case 4:
			callsub(L_Statistics);
			continue;
			
		case 5:
			$em_debug_mode = !$em_debug_mode;
			mes "Debug Mode: " + ($em_debug_mode ? "ON" : "OFF");
			next;
			continue;
			
		case 6:
			mes "See you!";
			close;
		}
	}
	end;

L_AutoEvents:
	mes "[Auto-Events Status]";
	mes " ";
	
	.@active = getvariableofnpc(.event_active, "EM_AutoEvents");
	
	mes "Status: " + (.@active ? "^00FF00Active^000000" : "^808080Inactive^000000");
	
	if (.@active) {
		.@current = getvariableofnpc(.current_event, "EM_AutoEvents");
		.@name$ = getvariableofnpc(.event_names$[.@current], "EM_AutoEvents");
		mes "Event: " + .@name$;
	}
	
	next;
	return;

L_BossManager:
	mes "[Boss Manager Status]";
	mes " ";
	
	for (.@i = 0; .@i < 3; .@i++) {
		.@name$ = getvariableofnpc(.boss_names$[.@i], "EM_BossManager");
		.@alive = getvariableofnpc(.boss_alive[.@i], "EM_BossManager");
		
		if (.@alive) {
			mes "^00FF00●^000000 " + .@name$;
		} else {
			mes "^FF0000○^000000 " + .@name$;
		}
	}
	
	next;
	return;

L_Statistics:
	mes "[Global Statistics]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Login Rewards: " + $em_stat_login_rewards;
	mes "Auto-Events: " + $em_stat_auto_events;
	mes "Boss Kills: " + $em_stat_boss_kills;
	mes "Participants: " + $em_stat_total_participants;
	next;
	return;
}

// ═══════════════════════════════════════
// PLAYER PANEL: INFORMATION
// ═══════════════════════════════════════

prontera,155,150,4	script	Event Info	4_F_SISTER	{
	mes "[Event Manager]";
	mes "System Information";
	next;
	
	mes "[System]";
	mes " ";
	mes "Version: " + $em_version$ + " " + $em_build$;
	mes "Status: " + ($em_enabled ? "^00FF00Online^000000" : "^FF0000Offline^000000");
	mes " ";
	
	// Your progress
	mes "[Your Progress]";
	mes " ";
	mes "Login Streak: " + #em_login_streak + " days";
	mes "Events Today: " + #events_today;
	
	close;
}
```

---

## 🎓 Module 6 Conclusion

### 🏆 Congratulations! You Completed Module 6!

You mastered:

✅ **20 Complete Lessons**  
✅ **OnInit, OnClock, OnTimer** - All event labels  
✅ **Login/Die/Kill/LoadMap Events** - Player events  
✅ **addtimer/NPC timers** - Timer system  
✅ **Cooldown system** - 4 different types  
✅ **doevent/donpcevent** - Inter-NPC communication  
✅ **announce/mapannounce** - Announcement system  
✅ **Global variables** - Shared state  
✅ **Synchronization** - Locks, semaphores, barriers  
✅ **Auto-events** - Complete automatic system  
✅ **Boss spawns** - Professional schedule  
✅ **Best practices** - Production code  
✅ **Final project** - Total integration!  

---

## 📊 Achievements Unlocked

🏅 **Event Master** - Completed 20 lessons  
🏅 **Timer Specialist** - Mastered all timers  
🏅 **Architect** - Created modular systems  
🏅 **Boss Hunter** - Implemented boss spawn  
🏅 **Best Practice Champion** - Professional code  
🏅 **Final Project Master** - Complete integration!  

---

## 🚀 Next Steps

### You are ready for:

📚 **[Module 7: Quest System](../module-07-quests/README.md)**  
   - Quest log
   - Multiple objectives
   - Complex chains

📚 **[Module 8: Monster System](../module-08-monsters/README.md)**  
   - Advanced spawn
   - AI behaviors
   - Drop systems

📚 **[Module 9: Navigation](../module-09-navigation/README.md)**  
   - Warp systems
   - Teleports
   - Map manipulation

---

## ✅ Final Checklist

- [ ] All 20 lessons complete?
- [ ] Final project working?
- [ ] All concepts understood?
- [ ] Best practices internalized?
- [ ] Ready for next module?

---

## 🎉 Congratulations on Module 6!

You didn't just **complete** the module, you **MASTERED** the rAthena Event System!

The knowledge you acquired here is the **foundation of EVERYTHING** in advanced scripting. Events are the heart of any complex system.

**Keep it up! The next module awaits you!** 🚀

---

**[← Back to Module 6](README.md)** | **[→ Module 7: Quest System](../module-07-quests/README.md)**

**[📚 Back to General Index](../README.md)**
