# Lesson 07: Advanced Temporal Events - Automatic Systems

## 🎯 Lesson Objective

Create complex automatic event systems, implement robust scheduling, build dynamic event calendar, manage multiple simultaneous events, and develop systems that react to time without manual intervention.

**Estimated duration:** 2h30  
**Level:** Advanced  
**Prerequisite:** Lessons 01-06

---

## 📖 Automatic Events

**Automatic Events** = Scripts that execute actions based on server time, without player interaction!

### Real World Analogy

```
AUTOMATIC IRRIGATION SYSTEM:

Manual:                    Automatic:
═══════                   ═══════════

You need to remember      Timer checks:
└─ Water at 6am           ├─ Is it 6am?
   └─ Water at 6pm        │  └─ YES → Irrigate
      └─ Only works       ├─ Is it 6pm?
         if you do it     │  └─ YES → Irrigate
                          └─ Infinite loop

TEMPORAL EVENTS = Server's automatic irrigation!
```

---

## 💡 Event Scheduler Architecture

### Main Component

```javascript
//═══════════════════════════════════════════════════════════
// EVENT SCHEDULER MASTER
//═══════════════════════════════════════════════════════════

-	script	EventSchedulerMaster	-1	{

OnInit:
	// Initialize system
	callsub(L_LoadEvents);
	
	// Main loop
	while (1) {
		callsub(L_ProcessEvents);
		sleep 60000;  // Check every 1 minute
	}
	end;

L_LoadEvents:
	// ══════════════════════════════════════════════════════
	// REGISTER EVENTS
	// ══════════════════════════════════════════════════════
	
	// Format: Name, Hour, Minute, DayOfWeek, Type, Active
	// DayOfWeek: -1 = every day, 0-6 = specific
	
	// Happy Hour (20:00 every day)
	setarray $ev_name$[0], "Happy Hour";
	setarray $ev_hour[0], 20;
	setarray $ev_min[0], 0;
	setarray $ev_day[0], -1;
	setarray $ev_type$[0], "rates";
	setarray $ev_active[0], 0;
	
	// Weekly Boss (Saturday 15:00)
	setarray $ev_name$[1], "Weekly Boss";
	setarray $ev_hour[1], 15;
	setarray $ev_min[1], 0;
	setarray $ev_day[1], 6;
	setarray $ev_type$[1], "boss";
	setarray $ev_active[1], 0;
	
	// Double Drop (All Sunday)
	setarray $ev_name$[2], "Double Drop";
	setarray $ev_hour[2], 0;
	setarray $ev_min[2], 0;
	setarray $ev_day[2], 0;
	setarray $ev_type$[2], "drop";
	setarray $ev_active[2], 0;
	
	// PvP Hour (18:00-20:00 weekdays)
	setarray $ev_name$[3], "PvP Hour";
	setarray $ev_hour[3], 18;
	setarray $ev_min[3], 0;
	setarray $ev_day[3], -2;  // -2 = weekdays
	setarray $ev_type$[3], "pvp";
	setarray $ev_active[3], 0;
	
	// Raid Night (Friday 21:00)
	setarray $ev_name$[4], "Raid Night";
	setarray $ev_hour[4], 21;
	setarray $ev_min[4], 0;
	setarray $ev_day[4], 5;
	setarray $ev_type$[4], "raid";
	setarray $ev_active[4], 0;
	
	$total_events = 5;
	
	announce "Event Scheduler loaded! " + $total_events + " events registered.", bc_all;
	
	return;

L_ProcessEvents:
	.@hour = gettime(3);
	.@min = gettime(2);
	.@day_week = gettime(4);
	
	// Process each event
	for (.@i = 0; .@i < $total_events; .@i++) {
		// Check if should activate
		.@should_activate = 0;
		
		// Correct time?
		if (.@hour == $ev_hour[.@i] && .@min == $ev_min[.@i]) {
			// Correct day?
			if ($ev_day[.@i] == -1) {
				// Every day
				.@should_activate = 1;
			}
			else if ($ev_day[.@i] == -2) {
				// Weekdays (Monday to Friday)
				if (.@day_week >= 1 && .@day_week <= 5) {
					.@should_activate = 1;
				}
			}
			else if ($ev_day[.@i] == .@day_week) {
				// Specific day
				.@should_activate = 1;
			}
		}
		
		// Activate event
		if (.@should_activate && $ev_active[.@i] == 0) {
			callsub(L_ActivateEvent, .@i);
		}
		// Deactivate if necessary (check duration)
		else if ($ev_active[.@i] == 1) {
			callsub(L_CheckDeactivation, .@i);
		}
	}
	
	return;

L_ActivateEvent:
	.@idx = getarg(0);
	
	$ev_active[.@idx] = 1;
	$ev_start_timestamp[.@idx] = gettimetick(2);
	
	.@name$ = $ev_name$[.@idx];
	.@type$ = $ev_type$[.@idx];
	
	announce "╔══════════════════════════════╗", bc_all;
	announce "║  EVENT: " + .@name$ + " STARTED!  ║", bc_all;
	announce "╚══════════════════════════════╝", bc_all;
	
	// Execute type-specific action
	switch (.@type$) {
		case "rates": donpcevent "EventRates::OnStart"; break;
		case "boss": donpcevent "EventBoss::OnSpawn"; break;
		case "drop": donpcevent "EventDrop::OnStart"; break;
		case "pvp": donpcevent "EventPvP::OnStart"; break;
		case "raid": donpcevent "EventRaid::OnStart"; break;
	}
	
	return;

L_CheckDeactivation:
	.@idx = getarg(0);
	
	// Check duration (example: 2 hours)
	.@now = gettimetick(2);
	.@duration = 7200;  // 2 hours
	
	if (.@now - $ev_start_timestamp[.@idx] >= .@duration) {
		callsub(L_DeactivateEvent, .@idx);
	}
	
	return;

L_DeactivateEvent:
	.@idx = getarg(0);
	
	$ev_active[.@idx] = 0;
	
	.@name$ = $ev_name$[.@idx];
	.@type$ = $ev_type$[.@idx];
	
	announce "Event " + .@name$ + " ended!", bc_all;
	
	// Execute deactivation action
	switch (.@type$) {
		case "rates": donpcevent "EventRates::OnEnd"; break;
		case "boss": break;  // Boss already killed or despawned
		case "drop": donpcevent "EventDrop::OnEnd"; break;
		case "pvp": donpcevent "EventPvP::OnEnd"; break;
		case "raid": donpcevent "EventRaid::OnEnd"; break;
	}
	
	return;
}
```

---

## 📊 Example 1: Event Rates (Happy Hour)

```javascript
//═══════════════════════════════════════════════════════════
// EVENT: HAPPY HOUR (RATES)
//═══════════════════════════════════════════════════════════

-	script	EventRates	-1	{

OnStart:
	// Activate increased rates
	setbattleflag "base_exp_rate", 200;
	setbattleflag "job_exp_rate", 200;
	setbattleflag "item_rate_common", 150;
	
	announce "╔════════════════════════════════════╗", bc_all;
	announce "║     HAPPY HOUR ACTIVATED!          ║", bc_all;
	announce "║                                    ║", bc_all;
	announce "║  • Base/Job EXP: +100%             ║", bc_all;
	announce "║  • Item Drop: +50%                 ║", bc_all;
	announce "║  • Duration: 2 hours               ║", bc_all;
	announce "╚════════════════════════════════════╝", bc_all;
	
	// Visual effect for all online
	atcommand "@refresh";
	
	end;

OnEnd:
	// Restore normal rates
	setbattleflag "base_exp_rate", 100;
	setbattleflag "job_exp_rate", 100;
	setbattleflag "item_rate_common", 100;
	
	announce "Happy Hour ended! Normal rates restored.", bc_all;
	
	end;
}
```

---

## 🎮 Example 2: Event Boss (Weekly Boss)

```javascript
//═══════════════════════════════════════════════════════════
// EVENT: WEEKLY BOSS
//═══════════════════════════════════════════════════════════

-	script	EventBoss	-1	{

OnSpawn:
	// Check if already spawned today
	.@today = (gettime(7) * 10000) + (gettime(6) * 100) + gettime(5);
	
	if ($boss_last_spawn == .@today) {
		// Already spawned today
		end;
	}
	
	$boss_last_spawn = .@today;
	
	// Dramatic announcement
	announce "═══════════════════════════════════", bc_all;
	announce "  An evil presence has emerged...", bc_all;
	announce "═══════════════════════════════════", bc_all;
	
	sleep2 3000;
	
	announce "═══════════════════════════════════", bc_all;
	announce "  WEEKLY BOSS SPAWNED IN PRONTERA!", bc_all;
	announce "═══════════════════════════════════", bc_all;
	
	// Spawn boss
	.@mob_id = 1734;  // Kiel D-01 (example)
	monster "prontera", 150, 150, "WEEKLY BOSS", .@mob_id, 1, "EventBoss::OnBossKilled";
	
	// Mark on map
	setmapflag "prontera", mf_nowarpto;
	
	// Countdown
	for (.@i = 60; .@i > 0; .@i -= 10) {
		announce "Boss will despawn in " + .@i + " minutes if not killed!", bc_all;
		sleep2 600000;  // 10 minutes
	}
	
	// Check if still alive
	if (mobcount("prontera", "EventBoss::OnBossKilled") > 0) {
		killmonster "prontera", "EventBoss::OnBossKilled";
		announce "Boss fled! No one could defeat it...", bc_all;
	}
	
	end;

OnBossKilled:
	announce "═══════════════════════════════════", bc_all;
	announce "  WEEKLY BOSS WAS DEFEATED!", bc_all;
	announce "  Congratulations to the winning group!", bc_all;
	announce "═══════════════════════════════════", bc_all;
	
	// Clear mapflag
	removemapflag "prontera", mf_nowarpto;
	
	// Special reward for last hitter
	getitem 607, 5;  // 5 Yggdrasil Berry
	getitem 617, 3;  // 3 Old Violet Box
	announce strcharinfo(0) + " received special reward for defeating the Boss!", bc_all;
	
	end;
}
```

---

## 🔢 Example 3: Event Calendar System

```javascript
//═══════════════════════════════════════════════════════════
// NPC: EVENT CALENDAR
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Event Calendar	4_M_SAGE_C	{
	
L_Menu:
	mes "[Event Calendar]";
	mes "^FFD700═══════════════════════════════^000000";
	mes "  EVENT CALENDAR";
	mes "^FFD700═══════════════════════════════^000000";
	next;
	
	switch(select("Today's Events:Week's Events:Next Event:Active Events:Exit")) {
		case 1: goto L_Today;
		case 2: goto L_Week;
		case 3: goto L_Next;
		case 4: goto L_Active;
		case 5: close;
	}

L_Today:
	// ══════════════════════════════════════════════════════
	// TODAY'S EVENTS
	// ══════════════════════════════════════════════════════
	
	.@day_week = gettime(4);
	setarray .@days$[0], "Sunday", "Monday", "Tuesday", "Wednesday", 
	                     "Thursday", "Friday", "Saturday";
	
	mes "[Event Calendar]";
	mes "^00FF00Today's Events (" + .@days$[.@day_week] + "):^000000";
	mes " ";
	
	.@count = 0;
	
	for (.@i = 0; .@i < $total_events; .@i++) {
		// Check if today
		.@is_today = 0;
		
		if ($ev_day[.@i] == -1) {
			.@is_today = 1;  // Every day
		}
		else if ($ev_day[.@i] == -2 && .@day_week >= 1 && .@day_week <= 5) {
			.@is_today = 1;  // Weekdays
		}
		else if ($ev_day[.@i] == .@day_week) {
			.@is_today = 1;  // Specific day
		}
		
		if (.@is_today) {
			.@name$ = $ev_name$[.@i];
			.@hour = $ev_hour[.@i];
			.@min = $ev_min[.@i];
			
			// Format time
			.@hour$ = ((.@hour < 10) ? "0" : "") + .@hour;
			.@min$ = ((.@min < 10) ? "0" : "") + .@min;
			
			// Status
			if ($ev_active[.@i]) {
				mes "^00FF00▶ " + .@name$ + " [ACTIVE]^000000";
			}
			else {
				mes "• " + .@name$ + " (" + .@hour$ + ":" + .@min$ + ")";
			}
			
			.@count++;
		}
	}
	
	if (.@count == 0) {
		mes "No events scheduled for today.";
	}
	
	next;
	goto L_Menu;

L_Week:
	// ══════════════════════════════════════════════════════
	// WEEK'S EVENTS
	// ══════════════════════════════════════════════════════
	
	mes "[Event Calendar]";
	mes "^FFD700Week's Events:^000000";
	mes " ";
	
	setarray .@days$[0], "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat";
	
	for (.@day = 0; .@day < 7; .@day++) {
		.@has_event = 0;
		
		// Check if has event on this day
		for (.@i = 0; .@i < $total_events; .@i++) {
			if ($ev_day[.@i] == .@day || $ev_day[.@i] == -1 || 
			   ($ev_day[.@i] == -2 && .@day >= 1 && .@day <= 5)) {
				.@has_event = 1;
				break;
			}
		}
		
		if (.@has_event) {
			mes "^00FF00" + .@days$[.@day] + "^000000";
			
			// List day's events
			for (.@i = 0; .@i < $total_events; .@i++) {
				.@is_day = 0;
				
				if ($ev_day[.@i] == .@day || $ev_day[.@i] == -1 || 
				   ($ev_day[.@i] == -2 && .@day >= 1 && .@day <= 5)) {
					.@is_day = 1;
				}
				
				if (.@is_day) {
					.@name$ = $ev_name$[.@i];
					.@hour = $ev_hour[.@i];
					.@min = $ev_min[.@i];
					
					.@hour$ = ((.@hour < 10) ? "0" : "") + .@hour;
					.@min$ = ((.@min < 10) ? "0" : "") + .@min;
					
					mes "  • " + .@name$ + " (" + .@hour$ + ":" + .@min$ + ")";
				}
			}
			
			mes " ";
		}
	}
	
	next;
	goto L_Menu;

L_Next:
	// ══════════════════════════════════════════════════════
	// NEXT EVENT
	// ══════════════════════════════════════════════════════
	
	.@now = gettimetick(2);
	.@next_idx = -1;
	.@smallest_diff = 999999999;
	
	// Find next event
	for (.@i = 0; .@i < $total_events; .@i++) {
		// Calculate next occurrence
		.@next_timestamp = callsub(L_CalculateNextOccurrence, .@i);
		.@diff = .@next_timestamp - .@now;
		
		if (.@diff > 0 && .@diff < .@smallest_diff) {
			.@smallest_diff = .@diff;
			.@next_idx = .@i;
		}
	}
	
	mes "[Event Calendar]";
	
	if (.@next_idx >= 0) {
		.@name$ = $ev_name$[.@next_idx];
		
		// Convert difference to readable time
		.@days = .@smallest_diff / 86400;
		.@hours = (.@smallest_diff % 86400) / 3600;
		.@mins = (.@smallest_diff % 3600) / 60;
		
		mes "^00FF00Next Event:^000000";
		mes "^FFD700" + .@name$ + "^000000";
		mes " ";
		mes "Time remaining:";
		
		if (.@days > 0) {
			mes .@days + " day(s) " + .@hours + "h " + .@mins + "m";
		}
		else if (.@hours > 0) {
			mes .@hours + "h " + .@mins + "m";
		}
		else {
			mes .@mins + " minute(s)";
		}
	}
	else {
		mes "No events scheduled.";
	}
	
	next;
	goto L_Menu;

L_Active:
	// ══════════════════════════════════════════════════════
	// ACTIVE EVENTS NOW
	// ══════════════════════════════════════════════════════
	
	mes "[Event Calendar]";
	mes "^00FF00Active Events Now:^000000";
	mes " ";
	
	.@count = 0;
	
	for (.@i = 0; .@i < $total_events; .@i++) {
		if ($ev_active[.@i]) {
			.@name$ = $ev_name$[.@i];
			
			// Time remaining
			.@now = gettimetick(2);
			.@start = $ev_start_timestamp[.@i];
			.@duration = 7200;  // 2 hours
			.@remaining = .@duration - (.@now - .@start);
			
			.@mins = .@remaining / 60;
			
			mes "^00FF00▶ " + .@name$ + "^000000";
			mes "  Time remaining: " + .@mins + " minutes";
			mes " ";
			
			.@count++;
		}
	}
	
	if (.@count == 0) {
		mes "No active events at the moment.";
	}
	
	next;
	goto L_Menu;

L_CalculateNextOccurrence:
	// Returns timestamp of next occurrence
	.@idx = getarg(0);
	
	.@hour_ev = $ev_hour[.@idx];
	.@min_ev = $ev_min[.@idx];
	.@day_ev = $ev_day[.@idx];
	
	.@now = gettimetick(2);
	.@current_hour = gettime(3);
	.@current_min = gettime(2);
	.@current_day = gettime(4);
	
	// Simplified: assume it's today or tomorrow
	.@today_timestamp = .@now - ((.@current_hour * 3600) + (.@current_min * 60));
	.@ev_timestamp = .@today_timestamp + ((.@hour_ev * 3600) + (.@min_ev * 60));
	
	// If already passed today, will be tomorrow
	if (.@ev_timestamp < .@now) {
		.@ev_timestamp += 86400;
	}
	
	return .@ev_timestamp;
}
```

---

## 🎯 Example 4: Automatic Notifications

```javascript
//═══════════════════════════════════════════════════════════
// NOTIFICATION SYSTEM
//═══════════════════════════════════════════════════════════

-	script	NotificationSystem	-1	{

OnInit:
	// Notification loop
	while (1) {
		callsub(L_CheckNotifications);
		sleep 60000;  // Every minute
	}
	end;

L_CheckNotifications:
	// ══════════════════════════════════════════════════════
	// NOTIFY UPCOMING EVENTS
	// ══════════════════════════════════════════════════════
	
	.@now = gettimetick(2);
	
	for (.@i = 0; .@i < $total_events; .@i++) {
		// Skip if already active
		if ($ev_active[.@i]) continue;
		
		// Calculate next occurrence
		.@next = callsub(L_CalculateNext, .@i);
		.@diff = .@next - .@now;
		
		// Notify 30 minutes before
		if (.@diff > 1740 && .@diff <= 1800) {  // 29-30 min
			// Check if already notified
			if ($ev_notified_30[.@i] == 0) {
				$ev_notified_30[.@i] = 1;
				
				.@name$ = $ev_name$[.@i];
				announce "Attention: " + .@name$ + " will start in 30 minutes!", bc_all;
			}
		}
		// Notify 5 minutes before
		else if (.@diff > 240 && .@diff <= 300) {  // 4-5 min
			if ($ev_notified_5[.@i] == 0) {
				$ev_notified_5[.@i] = 1;
				
				.@name$ = $ev_name$[.@i];
				announce "ATTENTION: " + .@name$ + " will start in 5 MINUTES!", bc_all;
			}
		}
		// Reset flags if too much time passed
		else if (.@diff > 1800) {
			$ev_notified_30[.@i] = 0;
			$ev_notified_5[.@i] = 0;
		}
	}
	
	return;

L_CalculateNext:
	// Simplified
	.@idx = getarg(0);
	.@hour = $ev_hour[.@idx];
	.@min = $ev_min[.@idx];
	
	.@now = gettimetick(2);
	.@current_hour = gettime(3);
	.@current_min = gettime(2);
	
	.@base = .@now - ((.@current_hour * 3600) + (.@current_min * 60));
	.@target = .@base + ((.@hour * 3600) + (.@min * 60));
	
	if (.@target < .@now) {
		.@target += 86400;
	}
	
	return .@target;
}
```

---

## 📚 Summary

You learned:

✅ **Event Scheduler Master** - Central system  
✅ **Multiple events** - Manage simultaneous  
✅ **Activation/Deactivation** - Automatic by time  
✅ **Event Rates** - Automatic happy hour  
✅ **Event Boss** - Weekly spawn  
✅ **Calendar** - View events  
✅ **Notifications** - Automatic warnings  
✅ **donpcevent** - Trigger events  

### Mastery Checklist

- [ ] Created robust event scheduler?
- [ ] Manage multiple events?
- [ ] Notify players appropriately?
- [ ] Calendar shows upcoming events?
- [ ] Events activate/deactivate automatically?
- [ ] System is scalable (easy to add events)?
- [ ] Event logs for debugging?

### Important Commands

```javascript
// Trigger event in another NPC
donpcevent "NpcName::LabelName";

// Modify battle flags
setbattleflag "flag_name", value;

// Spawn monster with event
monster "map", x, y, "name", id, qty, "NPC::OnLabel";

// Mapflags
setmapflag "map", flag;
removemapflag "map", flag;

// Monster counter
mobcount("map", "NPC::OnLabel");
killmonster "map", "NPC::OnLabel";
```

### Recommended Structure

```
npc/events/
├─ scheduler_master.txt    (Coordinator)
├─ event_rates.txt         (Happy hour)
├─ event_boss.txt          (Weekly boss)
├─ event_drop.txt          (Double drop)
├─ event_pvp.txt           (PvP hour)
├─ event_raid.txt          (Raid night)
└─ notification.txt        (Notifications)
```

---

**[→ Next Lesson: Cooldowns and Timers](lesson-08-cooldowns-timers.md)**

[← Previous Lesson](lesson-06-gettime-timestamps.md) | [Back to Module](README.md)
