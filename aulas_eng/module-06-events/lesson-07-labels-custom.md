# Lesson 07: Custom Labels and doevent

## 🎯 Lesson Objective

Master the creation of custom labels and communication between NPCs using `donpcevent` and `doevent` to create modular, reusable, and well-organized systems.

**Estimated duration:** 2h  
**Level:** Intermediate-Advanced  
**Prerequisite:** Lessons 01-06 complete

---

## 📖 Why Does This Matter?

Custom labels are the **key to professional code**! They allow creating complex systems in an organized way:

**Code without modularization:**
- ❌ Everything in one giant script
- ❌ Difficult to maintain and debug
- ❌ Impossible to reuse code
- ❌ Mess and confusion

**Code with custom labels:**
- ✅ Modular and organized systems
- ✅ Easy maintenance and debugging
- ✅ Code reusability
- ✅ Communication between NPCs
- ✅ Professional architecture!

### Real World Analogy

```
MONOLITHIC CODE:            MODULAR CODE:
┌──────────────────┐         ┌─────────────────────┐
│ function main()  │         │ module Auth {}      │
│   login()        │         │ module Database {}  │
│   checkDB()      │   VS    │ module Email {}     │
│   sendEmail()    │         │                     │
│   ...all together│         │ main() {            │
│   1000+ lines    │         │   Auth.login()      │
└──────────────────┘         │   Database.query()  │
                             │ }                   │
                             └─────────────────────┘
```

**Custom Labels** = Reusable modules/functions in rAthena!

---

## 💡 What Are Custom Labels?

Custom labels are **named entry points** that you create within scripts, which can be triggered from anywhere.

### Basic Structure

```
CUSTOM LABEL FLOW
==========================

┌────────────────────────────┐
│ NPC A - Start              │
│ donpcevent "NPCsystem::OnCustomLabel"
└──────────┬─────────────────┘
           ↓ (calls label)
┌────────────────────────────┐
│ NPC B - Script System      │
│ OnCustomLabel:             │ ← Custom label
│   // Code executed         │
│   end;                     │
└────────────────────────────┘
```

### Syntax

```javascript
// Inside NPC:
OnMyLabel:
    // Code here
    end;

// Call from elsewhere:
donpcevent "NPCName::OnMyLabel";

// Or call special player labels:
doevent "NPCName::OnLabel";  // Executes in player context
```

---

## 🔍 Difference: donpcevent vs doevent

```
donpcevent:
• Executes label IN NPC
• DOES NOT have player context (RID)
• Used for: global systems, timers, server-wide events
• Example: donpcevent "EventSystem::OnStart";

doevent:
• Executes label WITH current player context
• HAS access to RID (player)
• Used for: player interactions, dialogs, buffs
• Example: doevent "BuffSystem::OnApplyBuff";

DIAGRAM:
═══════════════════════════════════
Player talks to NPC A

NPC A uses donpcevent "NPCsys::OnLog";
  → NPCsys::OnLog DOES NOT have access to player
  → Can only use global/NPC variables

NPC A uses doevent "NPCsys::OnBuff";
  → NPCsys::OnBuff HAS access to player
  → Can use mes, getitem, sc_start, etc.
═══════════════════════════════════
```

---

## 🎓 Progressive Examples

### Example 1: Basic - Labels and Communication

**Objective:** Create simple custom labels and call between NPCs.

```javascript
// ═══════════════════════════════════════
// LOGGING SYSTEM
// ═══════════════════════════════════════

-	script	LogSystem	-1,{
end;

OnInit:
	debugmes "[LOG] Log system initialized";
	.total_logs = 0;
	end;

// ─────────────────────────────────────
// CUSTOM LABELS
// ─────────────────────────────────────

OnLogInfo:
	// Receives log via $@log_message$
	.total_logs++;
	
	debugmes "[LOG - INFO] " + $@log_message$;
	debugmes "[LOG] Total logs: " + .total_logs;
	end;

OnLogWarning:
	.total_logs++;
	
	debugmes "[LOG - WARNING] " + $@log_message$;
	end;

OnLogError:
	.total_logs++;
	
	debugmes "[LOG - ERROR] " + $@log_message$;
	announce "⚠️ System error!", bc_all | bc_red;
	end;

OnGetStats:
	// Return statistics
	$@total_logs = .total_logs;
	end;
}

// ═══════════════════════════════════════
// TESTER NPC
// ═══════════════════════════════════════

prontera,150,150,4	script	Log Tester	4_M_SAGE_C	{
	mes "[Log Tester]";
	mes "Test logging system!";
	next;
	
	mes "What type of log to send?";
	next;
	
	switch (select("Info:Warning:Error:View Stats:Cancel")) {
	case 1:
		mes "Enter message:";
		next;
		
		input .@msg$;
		
		if (.@msg$ == "") {
			mes "Empty message!";
			close;
		}
		
		mes "Sending INFO log...";
		close2;
		
		// Prepare message
		$@log_message$ = .@msg$;
		
		// Call log system label
		donpcevent "LogSystem::OnLogInfo";
		
		end;
		
	case 2:
		mes "Enter message:";
		next;
		
		input .@msg$;
		
		if (.@msg$ == "") {
			mes "Empty message!";
			close;
		}
		
		mes "Sending WARNING log...";
		close2;
		
		$@log_message$ = .@msg$;
		donpcevent "LogSystem::OnLogWarning";
		
		end;
		
	case 3:
		mes "Enter message:";
		next;
		
		input .@msg$;
		
		if (.@msg$ == "") {
			mes "Empty message!";
			close;
		}
		
		mes "Sending ERROR log...";
		close2;
		
		$@log_message$ = .@msg$;
		donpcevent "LogSystem::OnLogError";
		
		end;
		
	case 4:
		// Get statistics
		donpcevent "LogSystem::OnGetStats";
		
		mes "[Statistics]";
		mes " ";
		mes "Total logs: ^0000FF" + $@total_logs + "^000000";
		close;
		
	case 5:
		mes "See you!";
		close;
	}
}
```

**Features:**
- Custom labels for different log types
- Communication via `donpcevent`
- Global variables to pass data
- Persistent counter

---

### Example 2: Intermediate - Modular Event System

**Objective:** Complete event system with multiple labels.

```javascript
//═══════════════════════════════════════════════════════════
// MODULAR EVENT SYSTEM
//═══════════════════════════════════════════════════════════

-	script	EventSystem	-1,{
end;

// ═══════════════════════════════════════
// INITIALIZATION
// ═══════════════════════════════════════

OnInit:
	.event_running = 0;
	.event_participants = 0;
	.event_name$ = "";
	
	debugmes "[EVENT] System initialized";
	end;

// ═══════════════════════════════════════
// START EVENT
// ═══════════════════════════════════════

OnStartEvent:
	// Receives: $@event_name$ and $@event_duration
	
	if (.event_running) {
		debugmes "[EVENT] Attempt to start already running event";
		end;
	}
	
	.event_running = 1;
	.event_participants = 0;
	.event_name$ = $@event_name$;
	.event_duration = $@event_duration;
	.event_start_time = gettimetick(2);
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	announce "  🎉 EVENT: " + .event_name$, bc_all;
	announce "  Duration: " + .event_duration + " minutes", bc_all;
	announce "  Use @joinevent to participate!", bc_all;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	
	// Schedule event end
	.@end_ms = .event_duration * 60000;
	addtimer .@end_ms, "EventSystem::OnEndEvent";
	
	// Warnings
	.@warning1 = (.event_duration * 60000) - 300000;  // 5 min before
	if (.@warning1 > 0) {
		addtimer .@warning1, "EventSystem::OnWarning5Min";
	}
	
	.@warning2 = (.event_duration * 60000) - 60000;   // 1 min before
	if (.@warning2 > 0) {
		addtimer .@warning2, "EventSystem::OnWarning1Min";
	}
	
	debugmes "[EVENT] Started: " + .event_name$;
	debugmes "[EVENT] Duration: " + .event_duration + " minutes";
	
	end;

// ═══════════════════════════════════════
// WARNINGS
// ═══════════════════════════════════════

OnWarning5Min:
	if (.event_running) {
		announce "⏰ Event ends in 5 minutes!", bc_all | bc_yellow;
	}
	end;

OnWarning1Min:
	if (.event_running) {
		announce "⏰ Event ends in 1 minute!", bc_all | bc_red;
	}
	end;

// ═══════════════════════════════════════
// PLAYER JOIN EVENT
// ═══════════════════════════════════════

OnJoinEvent:
	// Called with doevent (has player context)
	
	if (!.event_running) {
		dispbottom "No active event!";
		end;
	}
	
	if (@in_event) {
		dispbottom "You are already in the event!";
		end;
	}
	
	// Join event
	@in_event = 1;
	@event_entry_time = gettimetick(2);
	.event_participants++;
	
	announce strcharinfo(0) + " joined the event!", bc_all | bc_blue;
	
	// Participation buffs
	sc_start SC_BLESSING, 300000, 10;
	sc_start SC_INCREASEAGI, 300000, 10;
	
	dispbottom "You joined the event: " + .event_name$;
	dispbottom "Participants: " + .event_participants;
	
	debugmes "[EVENT] " + strcharinfo(0) + " joined event";
	
	end;

// ═══════════════════════════════════════
// PLAYER LEAVE EVENT
// ═══════════════════════════════════════

OnLeaveEvent:
	if (!@in_event) {
		dispbottom "You are not in the event!";
		end;
	}
	
	@in_event = 0;
	.event_participants--;
	
	announce strcharinfo(0) + " left the event!", bc_self;
	
	warp "SavePoint", 0, 0;
	
	debugmes "[EVENT] " + strcharinfo(0) + " left event";
	
	end;

// ═══════════════════════════════════════
// END EVENT
// ═══════════════════════════════════════

OnEndEvent:
	if (!.event_running) {
		end;
	}
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	announce "  🏆 EVENT FINISHED!", bc_all;
	announce "  " + .event_name$, bc_all;
	announce "  Participants: " + .event_participants, bc_all;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	
	.event_running = 0;
	
	// Reward participants
	donpcevent "EventSystem::OnRewardAll";
	
	debugmes "[EVENT] Finished: " + .event_name$;
	debugmes "[EVENT] Participants: " + .event_participants;
	
	end;

// ═══════════════════════════════════════
// REWARD ALL
// ═══════════════════════════════════════

OnRewardAll:
	// Iterate through all online
	.@online = getunits(BL_PC, .@players);
	
	for (.@i = 0; .@i < .@online; .@i++) {
		if (attachrid(.@players[.@i])) {
			if (@in_event) {
				// Calculate participation time
				.@time_in_event = gettimetick(2) - @event_entry_time;
				.@minutes = .@time_in_event / 60;
				
				// Reward based on time
				.@exp_reward = .@minutes * 5000;
				.@zeny_reward = .@minutes * 1000;
				
				getexp .@exp_reward, .@exp_reward / 2;
				Zeny += .@zeny_reward;
				getitem 512, 10;
				
				announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
				announce "  EVENT REWARD!", bc_self | bc_green;
				announce "  EXP: +" + .@exp_reward, bc_self | bc_green;
				announce "  Zeny: +" + .@zeny_reward, bc_self | bc_green;
				announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
				
				// Reset
				@in_event = 0;
				@event_entry_time = 0;
			}
		}
	}
	
	debugmes "[EVENT] Rewards distributed";
	
	end;

// ═══════════════════════════════════════
// GET STATISTICS
// ═══════════════════════════════════════

OnGetStats:
	// Return via global variables
	$@event_running = .event_running;
	$@event_participants = .event_participants;
	$@event_name$ = .event_name$;
	
	if (.event_running) {
		$@event_elapsed = gettimetick(2) - .event_start_time;
	} else {
		$@event_elapsed = 0;
	}
	
	end;
}

// ═══════════════════════════════════════
// CONTROL NPC (GM)
// ═══════════════════════════════════════

prontera,155,150,4	script	Event Control	4_M_SAGE_C	{
	if (getgmlevel() < 90) {
		mes "[Events]";
		mes "Access restricted to GMs!";
		close;
	}
	
	mes "[Event Control]";
	mes "Manage server events";
	next;
	
	// Get status
	donpcevent "EventSystem::OnGetStats";
	
	mes "[Current Status]";
	mes " ";
	mes "Status: " + ($@event_running ? "^00FF00Active^000000" : "^FF0000Inactive^000000");
	
	if ($@event_running) {
		mes "Event: ^0000FF" + $@event_name$ + "^000000";
		mes "Participants: ^0000FF" + $@event_participants + "^000000";
		
		.@elapsed_min = $@event_elapsed / 60;
		mes "Elapsed time: " + .@elapsed_min + " minutes";
	}
	
	next;
	
	if ($@event_running) {
		switch (select("End Event:Update Stats:Exit")) {
		case 1:
			mes "End current event?";
			next;
			
			if (select("Yes:No") == 1) {
				donpcevent "EventSystem::OnEndEvent";
				mes "Event ended!";
			}
			break;
			
		case 2:
			mes "Stats updated!";
			break;
			
		case 3:
			mes "See you!";
			close;
		}
	} else {
		switch (select("Start Event:Exit")) {
		case 1:
			mes "Event name:";
			next;
			
			input .@name$;
			
			if (.@name$ == "") {
				mes "Invalid name!";
				close;
			}
			
			mes "Duration (minutes):";
			next;
			
			input .@duration;
			
			if (.@duration <= 0 || .@duration > 120) {
				mes "Invalid duration! (1-120)";
				close;
			}
			
			mes "Start event?";
			mes " ";
			mes "Name: " + .@name$;
			mes "Duration: " + .@duration + " min";
			next;
			
			if (select("Yes:No") == 1) {
				$@event_name$ = .@name$;
				$@event_duration = .@duration;
				
				donpcevent "EventSystem::OnStartEvent";
				
				mes "Event started!";
			}
			break;
			
		case 2:
			mes "See you!";
			close;
		}
	}
	
	close;
}

// ═══════════════════════════════════════
// NPC FOR PLAYERS
// ═══════════════════════════════════════

prontera,160,150,4	script	Event Joiner	4_F_SISTER	{
	mes "[Join Events]";
	
	// Get stats
	donpcevent "EventSystem::OnGetStats";
	
	if (!$@event_running) {
		mes "No active event at the moment!";
		mes " ";
		mes "Stay tuned for announcements!";
		close;
	}
	
	mes "Active event:";
	mes "^0000FF" + $@event_name$ + "^000000";
	mes " ";
	mes "Participants: ^0000FF" + $@event_participants + "^000000";
	next;
	
	if (@in_event) {
		mes "You are already participating!";
		mes " ";
		
		.@time_in = (gettimetick(2) - @event_entry_time) / 60;
		mes "Time in event: " + .@time_in + " minutes";
		mes " ";
		mes "Do you want to leave the event?";
		next;
		
		if (select("Yes:No") == 1) {
			// Use doevent because needs player context
			doevent "EventSystem::OnLeaveEvent";
			
			mes "You left the event!";
		}
	} else {
		mes "Do you want to participate?";
		next;
		
		if (select("Yes:No") == 1) {
			mes "Joining event...";
			close2;
			
			// Use doevent because needs player context
			doevent "EventSystem::OnJoinEvent";
			
			end;
		}
	}
	
	close;
}
```

---

## 🔍 Line-by-Line Analysis (Data Passing)

```javascript
$@log_message$ = .@msg$;
```
**→** Stores message in GLOBAL temporary variable  
**→** Prefix `$@` = global temporary (clears on restart)

```javascript
donpcevent "LogSystem::OnLogInfo";
```
**→** Calls label OnLogInfo IN NPC LogSystem  
**→** Executes WITHOUT player context (RID = 0)

```javascript
debugmes "[LOG - INFO] " + $@log_message$;
```
**→** Inside OnLogInfo, accesses the global variable  
**→** Common pattern: pass data via global temporary variables

```javascript
doevent "EventSystem::OnJoinEvent";
```
**→** Calls label WITH player context  
**→** Inside label, can use `strcharinfo(0)`, `getitem`, etc.

---

## 🎯 Real Use Cases

### When to Use Custom Labels?

✅ **Modularization**
```javascript
OnInit:
OnStart:
OnStop:
OnReset:
```

✅ **Communication between NPCs**
```javascript
donpcevent "NPCsys::OnProcess";
```

✅ **Callbacks**
```javascript
OnCallback:
    // Executed by other systems
    end;
```

✅ **Chain Events**
```javascript
OnStep1:
    // ...
    donpcevent "System::OnStep2";
    end;
```

✅ **Internal APIs**
```javascript
OnGetData:
OnSetData:
OnValidate:
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Using doevent Without Context

```javascript
// ✗ PROBLEM:
-	script	System	-1,{
end;

OnInit:
	// No player here!
	doevent "Buff::OnApply";  // RID = 0!
}
```

```javascript
// ✓ CORRECT:
-	script	System	-1,{
end;

OnInit:
	// Use donpcevent for labels without context
	donpcevent "System::OnStart";
	end;
}

// Interactive NPC:
prontera,150,150,4	script	NPC	4_M_SAGE_C	{
	// Here HAS player context
	doevent "Buff::OnApply";  // OK!
	close;
}
```

---

### Error 2: Incorrect Label Name

```javascript
// ✗ ERROR:
donpcevent "LogSystem::onLogInfo";  // Lowercase!
// Labels are case-sensitive!
```

```javascript
// ✓ CORRECT:
donpcevent "LogSystem::OnLogInfo";  // Exactly as defined
```

---

### Error 3: Forgetting end;

```javascript
// ✗ PROBLEM:
OnMyLabel:
	announce "Test", bc_all;
	// No end; = continues to next label!
OnMyLabel2:
	announce "This also executes!", bc_all;
	end;
```

```javascript
// ✓ CORRECT:
OnMyLabel:
	announce "Test", bc_all;
	end;  // Stops here!

OnMyLabel2:
	announce "Another label", bc_all;
	end;
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - Notification System

**Objective:** Centralized notification system

**Requirements:**
- Labels: OnNotifyAll, OnNotifyGuild, OnNotifyParty
- Pass message via global variable
- Use announce with correct flags

---

### Challenge 2: Intermediate - Modular Quest System

**Objective:** Quest system with labels

**Requirements:**
- OnQuestStart, OnQuestProgress, OnQuestComplete
- Communication between quest NPCs
- Progress validation via labels
- Rewards via custom label

---

### Challenge 3: Advanced - Callback System

**Objective:** Generic callback system

**Requirements:**
- NPCs register to receive callbacks
- Array of stored callbacks
- OnTriggerCallbacks executes all
- Pass data via global variables

---

## 📚 Lesson Summary

You learned:

✅ **Custom labels** = named entry points  
✅ `donpcevent` = calls label WITHOUT player context  
✅ `doevent` = calls label WITH player context  
✅ Pass data via global variables (`$@`)  
✅ Code modularization  
✅ Communication between NPCs  
✅ Chain events with labels  
✅ Callback systems  
✅ Professional architecture  

### Verification Checklist

- [ ] Can I create custom labels?
- [ ] Do I understand difference between donpcevent and doevent?
- [ ] Can I pass data between NPCs?
- [ ] Can I modularize code with labels?
- [ ] Do I understand when to use each type?
- [ ] Can I create chain events?

---

## 🔗 Next Steps

**Next Lesson:** [addtimer - Individual Timers](lesson-08-addtimer.md)

In the next lesson you will learn:
- `addtimer` for individual timers per player
- `deltimer` to cancel timers
- Temporary buffs with warnings
- Cooldown system
- Auto-heal with timers

**Get ready to:** Create precise temporal systems!

---

**[→ Next Lesson: addtimer](lesson-08-addtimer.md)**

[← Previous Lesson: OnNPCKillEvent](lesson-06-onnpckill.md) | [Back to Module 6](README.md) | [📚 General Index](../README.md)
