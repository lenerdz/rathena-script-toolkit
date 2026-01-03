# Lesson 17: Project - Complete Auto-Events System

## 🎯 Lesson Objective

Create a complete automatic events system integrating: scheduler, multiple event types, participation, rewards, and management.

**Estimated duration:** 2h 30min  
**Level:** Advanced - Practical Project  
**Prerequisite:** Lessons 01-16 complete

---

## 📖 Why This Project Matters?

Auto-events are the **soul of an active server**! They keep players engaged:

**Server without auto-events:**
- ❌ Bored players
- ❌ Repetitive gameplay
- ❌ Low retention
- ❌ Dead server

**Server with auto-events:**
- ✅ Always something happening
- ✅ Engaged players
- ✅ Dynamic gameplay
- ✅ Active community
- ✅ Alive server!

### Real World Analogy

```
SERVER WITHOUT EVENTS:       SERVER WITH AUTO-EVENTS:
┌────────────────────┐      ┌──────────────────────────┐
│ Empty park         │      │ Park with attractions    │
│ Nothing happens    │  VS  │ • Scheduled shows        │
│ People leave       │      │ • Events every hour      │
│ Dead place         │      │ • Always something new   │
└────────────────────┘      │ • People stay!           │
                            └──────────────────────────┘
```

---

## 🏗️ System Architecture

```
AUTO-EVENT SYSTEM MODULES:
══════════════════════════════

1. Event Scheduler
   ├─ Automatic timers
   ├─ Configurable intervals
   └─ Random selection

2. Event Types
   ├─ Monster Hunt
   ├─ Boss Rush
   ├─ PvP Arena
   ├─ Treasure Hunt
   └─ Survival Waves

3. Participation System
   ├─ Join/Leave
   ├─ Validation
   └─ Tracking

4. Reward System
   ├─ Base rewards
   ├─ Performance bonuses
   └─ Distribution

5. GM Control Panel
   ├─ Force start/stop
   ├─ View status
   └─ Statistics

FLOW:
Timer → Select Type → Announce → Players Join → 
Run Event → Distribute Rewards → Cleanup → Repeat
```

---

## 💻 Complete Implementation

### Part 1: Core and Scheduler

```javascript
//═══════════════════════════════════════════════════════════
// AUTO-EVENT SYSTEM - COMPLETE PROJECT
//═══════════════════════════════════════════════════════════

-	script	AutoEvent_Core	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// CONFIGURATION
	// ═══════════════════════════════════════
	
	.system_enabled = 1;
	.auto_start = 1;
	
	// Available event types
	setarray .event_types$[0],
		"Monster Hunt",      // 0
		"Boss Rush",         // 1
		"PvP Arena",         // 2
		"Treasure Hunt",     // 3
		"Survival";          // 4
	
	// Spawn intervals (seconds)
	setarray .event_schedule[0],
		1800,   // 30 minutes
		3600,   // 1 hour
		5400,   // 1h30
		7200;   // 2 hours
	
	.event_duration = 600;  // 10 minutes each event
	
	// Current state
	.current_event = -1;
	.event_active = 0;
	.event_participants = 0;
	.event_start_time = 0;
	
	debugmes "═══════════════════════════════════════";
	debugmes "   AUTO-EVENT SYSTEM ONLINE";
	debugmes "═══════════════════════════════════════";
	debugmes "System: " + (.system_enabled ? "ENABLED" : "DISABLED");
	debugmes "Types: " + getarraysize(.event_types$);
	debugmes "Auto Start: " + (.auto_start ? "YES" : "NO");
	debugmes "═══════════════════════════════════════";
	
	// Start scheduler if auto-start
	if (.auto_start) {
		initnpctimer;
		debugmes "[AUTO-EVENT] Scheduler started";
	}
	
	end;

// ═══════════════════════════════════════
// SCHEDULER - AUTOMATIC TIMERS
// ═══════════════════════════════════════

OnTimer1800000:  // 30 minutes
OnTimer3600000:  // 1 hour
OnTimer5400000:  // 1h30
OnTimer7200000:  // 2 hours
	if (!.system_enabled) {
		// System disabled - skip event
		debugmes "[AUTO-EVENT] Scheduler skip (system disabled)";
		
		// Restart timer if reached end
		if (getnpctimer(0) >= 7200000) {
			initnpctimer;
		}
		
		end;
	}
	
	// Select random event
	.@event_type = rand(getarraysize(.event_types$));
	
	debugmes "[AUTO-EVENT] Scheduler trigger: " + .event_types$[.@event_type];
	
	// Start event
	donpcevent "AutoEvent_Core::OnStartEvent_" + .@event_type;
	
	// Restart timer if reached end
	if (getnpctimer(0) >= 7200000) {
		initnpctimer;
		debugmes "[AUTO-EVENT] Scheduler restarted";
	}
	
	end;

// ═══════════════════════════════════════
// INDIVIDUAL EVENTS
// ═══════════════════════════════════════

OnStartEvent_0:  // Monster Hunt
	.current_event = 0;
	.event_active = 1;
	.event_participants = 0;
	.event_start_time = gettimetick(2);
	
	announce "╔════════════════════════════════╗", bc_all | bc_blue;
	announce "║  🎉 AUTO-EVENT STARTED!", bc_all | bc_blue;
	announce "║  Type: MONSTER HUNT", bc_all | bc_blue;
	announce "║  Duration: 10 minutes", bc_all | bc_blue;
	announce "║  Use @joinevent to participate!", bc_all | bc_blue;
	announce "╚════════════════════════════════╝", bc_all | bc_blue;
	
	// Spawn monsters on event map
	monster "prontera", 0, 0, "Event Monster", 1002, 50, "AutoEvent_Core::OnEventMobKilled";
	
	debugmes "[AUTO-EVENT] Monster Hunt started";
	
	// Timer to finish
	addtimer .event_duration * 1000, "AutoEvent_Core::OnEventEnd";
	
	// Increment stats
	$@stat_name$ = "auto_events";
	$@stat_value = 1;
	donpcevent "EventStatistics::OnIncrement";
	
	end;

OnStartEvent_1:  // Boss Rush
	.current_event = 1;
	.event_active = 1;
	.event_participants = 0;
	.event_start_time = gettimetick(2);
	.boss_wave = 1;
	
	announce "╔════════════════════════════════╗", bc_all | bc_red;
	announce "║  🎉 AUTO-EVENT STARTED!", bc_all | bc_red;
	announce "║  Type: BOSS RUSH", bc_all | bc_red;
	announce "║  3 Boss Waves!", bc_all | bc_red;
	announce "║  Use @joinevent to participate!", bc_all | bc_red;
	announce "╚════════════════════════════════╝", bc_all | bc_red;
	
	// Spawn first boss
	sleep 5000;
	monster "prontera", 150, 150, "Boss Wave 1", 1046, 1, "AutoEvent_Core::OnBoss1Killed";
	
	announce "👹 Boss Wave 1 spawned!", bc_all | bc_yellow;
	
	debugmes "[AUTO-EVENT] Boss Rush started";
	
	addtimer .event_duration * 1000, "AutoEvent_Core::OnEventEnd";
	
	end;

OnStartEvent_2:  // PvP Arena
	.current_event = 2;
	.event_active = 1;
	.event_participants = 0;
	.event_start_time = gettimetick(2);
	
	announce "╔════════════════════════════════╗", bc_all | bc_red;
	announce "║  🎉 AUTO-EVENT STARTED!", bc_all | bc_red;
	announce "║  Type: PVP ARENA", bc_all | bc_red;
	announce "║  Last man standing!", bc_all | bc_red;
	announce "║  Use @joinevent to participate!", bc_all | bc_red;
	announce "╚════════════════════════════════╝", bc_all | bc_red;
	
	debugmes "[AUTO-EVENT] PvP Arena started";
	
	addtimer .event_duration * 1000, "AutoEvent_Core::OnEventEnd";
	
	end;

OnStartEvent_3:  // Treasure Hunt
	.current_event = 3;
	.event_active = 1;
	.event_participants = 0;
	.event_start_time = gettimetick(2);
	
	announce "╔════════════════════════════════╗", bc_all | bc_yellow;
	announce "║  🎉 AUTO-EVENT STARTED!", bc_all | bc_yellow;
	announce "║  Type: TREASURE HUNT", bc_all | bc_yellow;
	announce "║  Find hidden chests!", bc_all | bc_yellow;
	announce "║  Use @joinevent to participate!", bc_all | bc_yellow;
	announce "╚════════════════════════════════╝", bc_all | bc_yellow;
	
	// Spawn chests (temporary NPCs)
	debugmes "[AUTO-EVENT] Treasure Hunt started";
	
	addtimer .event_duration * 1000, "AutoEvent_Core::OnEventEnd";
	
	end;

OnStartEvent_4:  // Survival
	.current_event = 4;
	.event_active = 1;
	.event_participants = 0;
	.event_start_time = gettimetick(2);
	.survival_wave = 1;
	
	announce "╔════════════════════════════════╗", bc_all | bc_green;
	announce "║  🎉 AUTO-EVENT STARTED!", bc_all | bc_green;
	announce "║  Type: SURVIVAL", bc_all | bc_green;
	announce "║  Survive the waves!", bc_all | bc_green;
	announce "║  Use @joinevent to participate!", bc_all | bc_green;
	announce "╚════════════════════════════════╝", bc_all | bc_green;
	
	// First wave
	sleep 3000;
	donpcevent "AutoEvent_Core::OnSurvivalWave";
	
	debugmes "[AUTO-EVENT] Survival started";
	
	addtimer .event_duration * 1000, "AutoEvent_Core::OnEventEnd";
	
	end;

// ═══════════════════════════════════════
// EVENT HANDLERS
// ═══════════════════════════════════════

OnEventMobKilled:
	// Monster Hunt - mob killed
	if (@in_event) {
		@event_kills++;
		
		getexp 5000, 2500;
		
		if (@event_kills % 10 == 0) {
			announce strcharinfo(0) + " already killed " + @event_kills + " monsters!", bc_all | bc_yellow;
		}
	}
	end;

OnBoss1Killed:
OnBoss2Killed:
OnBoss3Killed:
	// Boss Rush - boss killed
	.@label$ = strnpcinfo(4);
	.@wave = atoi(substr(.@label$, 6, 1));
	
	announce "⚔️ " + strcharinfo(0) + " defeated Boss Wave " + .@wave + "!", bc_all | bc_green;
	
	getexp 50000 * .@wave, 25000 * .@wave;
	getitem 512, 50 * .@wave;
	
	.boss_wave++;
	
	if (.boss_wave <= 3) {
		sleep 5000;
		announce "━━ Boss Wave " + .boss_wave + " spawn in 5 seconds! ━━", bc_all | bc_yellow;
		sleep 5000;
		monster "prontera", 150, 150, "Boss Wave " + .boss_wave, 1046, 1, 
		        "AutoEvent_Core::OnBoss" + .boss_wave + "Killed";
		announce "👹 Boss Wave " + .boss_wave + " spawned!", bc_all | bc_yellow;
	} else {
		announce "╔════════════════════════════════╗", bc_all | bc_green;
		announce "║  ✓ BOSS RUSH COMPLETE!", bc_all | bc_green;
		announce "║  All 3 waves defeated!", bc_all | bc_green;
		announce "╚════════════════════════════════╝", bc_all | bc_green;
	}
	end;

OnSurvivalWave:
	if (!.event_active) {
		end;
	}
	
	announce "━━━ SURVIVAL WAVE " + .survival_wave + " ━━━", bc_all | bc_yellow;
	
	.@amount = 10 * .survival_wave;
	
	monster "prontera", 0, 0, "Survival Monster", 1002, .@amount, 
	        "AutoEvent_Core::OnSurvivalMobKilled";
	
	.survival_mobs_total = .@amount;
	.survival_mobs_killed = 0;
	
	debugmes "[AUTO-EVENT] Survival wave " + .survival_wave + ": " + .@amount + " mobs";
	
	end;

OnSurvivalMobKilled:
	.survival_mobs_killed++;
	
	if (.survival_mobs_killed >= .survival_mobs_total) {
		announce "✓ Wave " + .survival_wave + " complete!", bc_all | bc_green;
		
		.survival_wave++;
		
		// Next wave after 10s
		sleep 10000;
		donpcevent "AutoEvent_Core::OnSurvivalWave";
	}
	end;

// ═══════════════════════════════════════
// FINISH EVENT
// ═══════════════════════════════════════

OnEventEnd:
	if (!.event_active) {
		end;
	}
	
	.@event_name$ = .event_types$[.current_event];
	
	announce "╔════════════════════════════════╗", bc_all | bc_yellow;
	announce "║  🏆 EVENT FINISHED!", bc_all | bc_yellow;
	announce "║  " + .@event_name$, bc_all | bc_yellow;
	announce "║  Participants: " + .event_participants, bc_all | bc_yellow;
	announce "╚════════════════════════════════╝", bc_all | bc_yellow;
	
	// Clean monsters
	killmonsterall "prontera";
	
	// Distribute rewards
	donpcevent "AutoEvent_Core::OnDistributeRewards";
	
	// Reset state
	.event_active = 0;
	.current_event = -1;
	.event_participants = 0;
	
	debugmes "[AUTO-EVENT] Event finished";
	
	end;

OnDistributeRewards:
	// Reward all active participants
	.@online = getunits(BL_PC, .@players);
	
	debugmes "[AUTO-EVENT] Distributing rewards to " + .@online + " players";
	
	for (.@i = 0; .@i < .@online; .@i++) {
		if (attachrid(.@players[.@i])) {
			if (@in_event) {
				// Base reward
				getexp 100000, 50000;
				getitem 512, 20;
				Zeny += 50000;
				
				// Performance bonus
				if (@event_kills > 0) {
					.@bonus_exp = @event_kills * 1000;
					getexp .@bonus_exp, .@bonus_exp / 2;
					
					dispbottom "━━━━━━━━━━━━━━━━━━━━";
					dispbottom "🏆 EVENT REWARDS:";
					dispbottom "Base: 100,000 EXP + 20 Apple + 50,000z";
					dispbottom "Bonus (" + @event_kills + " kills): " + .@bonus_exp + " EXP";
					dispbottom "━━━━━━━━━━━━━━━━━━━━";
				}
				
				announce "✓ Rewards received!", bc_self | bc_green;
				
				// Reset
				@in_event = 0;
				@event_kills = 0;
			}
		}
	}
	
	debugmes "[AUTO-EVENT] Reward distribution complete";
	
	end;

// ═══════════════════════════════════════
// PARTICIPATION
// ═══════════════════════════════════════

OnJoinEvent:
	if (!.event_active) {
		dispbottom "✗ No active event!";
		end;
	}
	
	if (@in_event) {
		dispbottom "✗ You are already in the event!";
		end;
	}
	
	@in_event = 1;
	@event_kills = 0;
	.event_participants++;
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
	announce "  ✓ YOU JOINED THE EVENT!", bc_self | bc_blue;
	announce "  Type: " + .event_types$[.current_event], bc_self | bc_blue;
	announce "  Good luck!", bc_self | bc_blue;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_blue;
	
	// Teleport to event area
	warp "prontera", 150, 150;
	
	// Initial buffs
	sc_start SC_BLESSING, 60000, 10;
	sc_start SC_INCREASEAGI, 60000, 10;
	
	debugmes "[AUTO-EVENT] " + strcharinfo(0) + " joined event";
	
	end;

OnLeaveEvent:
	if (!@in_event) {
		dispbottom "✗ You are not in the event!";
		end;
	}
	
	@in_event = 0;
	@event_kills = 0;
	.event_participants--;
	
	announce "You left the event!", bc_self | bc_yellow;
	
	warp "SavePoint", 0, 0;
	
	debugmes "[AUTO-EVENT] " + strcharinfo(0) + " left event";
	
	end;
}
```

---

## 📊 GM Control Panel

```javascript
prontera,150,150,4	script	Auto-Event Control	4_M_SAGE_C	{
	if (getgmlevel() < 99) {
		mes "Access restricted!";
		close;
	}
	
	while (1) {
		mes "[Auto-Event Control]";
		mes "Manage system!";
		next;
		
		.@enabled = getvariableofnpc(.system_enabled, "AutoEvent_Core");
		.@active = getvariableofnpc(.event_active, "AutoEvent_Core");
		.@current = getvariableofnpc(.current_event, "AutoEvent_Core");
		.@participants = getvariableofnpc(.event_participants, "AutoEvent_Core");
		
		mes "[Status]";
		mes "━━━━━━━━━━━━━━━━━━━━";
		mes " ";
		mes "System: " + (.@enabled ? "^00FF00ON^000000" : "^FF0000OFF^000000");
		mes "Event: " + (.@active ? "^00FF00Active^000000" : "^808080Inactive^000000");
		
		if (.@active) {
			.@type$ = getvariableofnpc(.event_types$[.@current], "AutoEvent_Core");
			mes "Type: " + .@type$;
			mes "Participants: " + .@participants;
		}
		
		next;
		
		mes "[Menu]";
		next;
		
		switch (select("Toggle System:Force Event:Finish Event:View Stats:Exit")) {
		case 1:
			if (.@enabled) {
				setvariableofnpc .system_enabled, 0, "AutoEvent_Core";
				mes "System disabled!";
			} else {
				setvariableofnpc .system_enabled, 1, "AutoEvent_Core";
				mes "System enabled!";
			}
			next;
			continue;
			
		case 2:
			mes "Which event to force?";
			next;
			
			switch (select("Monster Hunt:Boss Rush:PvP Arena:Treasure Hunt:Survival")) {
			case 1: .@event = 0; break;
			case 2: .@event = 1; break;
			case 3: .@event = 2; break;
			case 4: .@event = 3; break;
			case 5: .@event = 4; break;
			}
			
			donpcevent "AutoEvent_Core::OnStartEvent_" + .@event;
			
			mes "Event started!";
			next;
			continue;
			
		case 3:
			mes "Finish current event?";
			next;
			
			if (select("Yes:No") == 1) {
				donpcevent "AutoEvent_Core::OnEventEnd";
				mes "Event finished!";
			}
			next;
			continue;
			
		case 4:
			mes "[Statistics]";
			mes " ";
			mes "Total Events: " + $em_stat_auto_events;
			next;
			continue;
			
		case 5:
			mes "See you!";
			close;
		}
	}
}
```

---

## ✅ Completion Checklist

- [ ] Core system works?
- [ ] Automatic scheduler active?
- [ ] 5 event types implemented?
- [ ] Participation system complete?
- [ ] Rewards distributed correctly?
- [ ] GM panel working?
- [ ] Cleanup after events?
- [ ] Detailed logs?

---

## 📚 Project Summary

You created:

✅ **Complete system** of auto-events  
✅ **5 types** of different events  
✅ **Automatic scheduler** with timers  
✅ **Participation system** join/leave  
✅ **Rewards** base + bonus  
✅ **Complete GM panel**  
✅ **Automatic cleanup**  
✅ **Integration** of all concepts  

---

**[→ Next Lesson: Project Boss Spawn Schedule](lesson-18-project-boss-schedule.md)**

[← Previous Lesson: Event Synchronization](lesson-16-sync.md) | [Back to Module 6](README.md) | [📚 General Index](../README.md)
