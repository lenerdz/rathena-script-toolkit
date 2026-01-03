# Lesson 14: announce and mapannounce - Announcement System

## 🎯 Lesson Objective

Master announcement systems (`announce`, `mapannounce`) to create efficient visual communication, formatted notifications, automatic tickers, and priority systems.

**Estimated duration:** 1h 45min  
**Level:** Intermediate  
**Prerequisite:** Lessons 01-13 complete

---

## 📖 Why Does This Matter?

Announcements are the **main form of visual communication** from server to players:

**Without announcement system:**
- ❌ Players lost without info
- ❌ Events go unnoticed
- ❌ No action feedback
- ❌ Confusing experience

**With well-made system:**
- ✅ Clear and visual communication
- ✅ Well-advertised events
- ✅ Immediate feedback
- ✅ Information prioritization
- ✅ Professional experience!

### Real World Analogy

```
SERVER WITHOUT ANNOUNCEMENTS:   SERVER WITH ANNOUNCEMENTS:
┌────────────────────┐         ┌──────────────────────────┐
│ Airport without    │         │ Airport with displays    │
│ signs/notices      │    VS   │ • Flights on screen      │
│ Nobody knows       │         │ • Audio announcements    │
│ Total chaos        │         │ • Priority by color      │
└────────────────────┘         │ • Everyone informed      │
                               └──────────────────────────┘
```

**announce** = Server information system!

---

## 💡 Announce Types

### announce - Main Announcement

```javascript
// Syntax:
announce "message", flags;
announce "message", flags | color;

// Examples:
announce "Event started!", bc_all;
announce "Server restarts in 5min!", bc_all | bc_red;
```

### mapannounce - Announcement by Map

```javascript
// Syntax:
mapannounce "map_name", "message", flags;
mapannounce "map_name", "message", flags | color;

// Examples:
mapannounce "prontera", "Boss spawned!", bc_map;
mapannounce "prontera", "PvP active!", bc_map | bc_red;
```

---

## 📝 Range Flags

```
RANGE HIERARCHY
=====================

bc_all     → Everyone on server
   ↓
bc_map     → Everyone on same map
   ↓
bc_area    → Nearby area (radius)
   ↓
bc_self    → Only the player

COLORS (use with |):
═══════════════════
bc_blue    → Blue (information)
bc_green   → Green (success)
bc_yellow  → Yellow (warning)
bc_red     → Red (critical)
```

### Combinations

```javascript
// Combine flags with | (bitwise OR)
announce "msg", bc_all | bc_blue;     // Everyone, blue
announce "msg", bc_map | bc_red;      // Map, red
announce "msg", bc_self | bc_green;   // Player, green
```

---

## 🎓 Progressive Examples

### Example 1: Basic - Formatted Announcement System

**Objective:** Helper functions for standardized announcements.

```javascript
//═══════════════════════════════════════════════════════════
// FORMATTED NOTIFICATION SYSTEM
//═══════════════════════════════════════════════════════════

-	script	NotificationSystem	-1,{
end;

// ═══════════════════════════════════════
// NOTIFICATION FUNCTIONS
// ═══════════════════════════════════════

function	NotifySuccess	{
	// getarg(0) = message
	// getarg(1, bc_self) = flag (default: bc_self)
	
	.@msg$ = getarg(0);
	.@flag = getarg(1, bc_self);
	
	announce "━━━━━━━━━━━━━━━━━━━━", .@flag | bc_green;
	announce "  ✓ " + .@msg$, .@flag | bc_green;
	announce "━━━━━━━━━━━━━━━━━━━━", .@flag | bc_green;
	
	return 1;
}

function	NotifyError	{
	.@msg$ = getarg(0);
	.@flag = getarg(1, bc_self);
	
	announce "━━━━━━━━━━━━━━━━━━━━", .@flag | bc_red;
	announce "  ✗ " + .@msg$, .@flag | bc_red;
	announce "━━━━━━━━━━━━━━━━━━━━", .@flag | bc_red;
	
	return 1;
}

function	NotifyWarning	{
	.@msg$ = getarg(0);
	.@flag = getarg(1, bc_self);
	
	announce "━━━━━━━━━━━━━━━━━━━━", .@flag | bc_yellow;
	announce "  ⚠ " + .@msg$, .@flag | bc_yellow;
	announce "━━━━━━━━━━━━━━━━━━━━", .@flag | bc_yellow;
	
	return 1;
}

function	NotifyInfo	{
	.@msg$ = getarg(0);
	.@flag = getarg(1, bc_self);
	
	announce "━━━━━━━━━━━━━━━━━━━━", .@flag | bc_blue;
	announce "  ℹ " + .@msg$, .@flag | bc_blue;
	announce "━━━━━━━━━━━━━━━━━━━━", .@flag | bc_blue;
	
	return 1;
}

function	NotifyBox	{
	// getarg(0) = title
	// getarg(1) = message line 1
	// getarg(2, "") = message line 2
	// getarg(3, "") = message line 3
	// getarg(4, bc_self) = flag
	
	.@title$ = getarg(0);
	.@msg1$ = getarg(1);
	.@msg2$ = getarg(2, "");
	.@msg3$ = getarg(3, "");
	.@flag = getarg(4, bc_self);
	
	announce "╔════════════════════════════════╗", .@flag;
	announce "║  " + .@title$, .@flag;
	announce "╠════════════════════════════════╣", .@flag;
	announce "║  " + .@msg1$, .@flag;
	
	if (.@msg2$ != "") {
		announce "║  " + .@msg2$, .@flag;
	}
	
	if (.@msg3$ != "") {
		announce "║  " + .@msg3$, .@flag;
	}
	
	announce "╚════════════════════════════════╝", .@flag;
	
	return 1;
}
}

// ═══════════════════════════════════════
// TESTER NPC
// ═══════════════════════════════════════

prontera,155,150,4	script	Notification Tester	4_M_BARBER	{
	mes "[Notification Tester]";
	mes "Test formatted notifications!";
	next;
	
	mes "[Choose Type]";
	next;
	
	switch (select("Success:Error:Warning:Info:Big Box:Exit")) {
	case 1:
		callfunc("NotifySuccess", "Operation completed successfully!");
		mes "Notification sent!";
		break;
		
	case 2:
		callfunc("NotifyError", "Operation failed!");
		mes "Notification sent!";
		break;
		
	case 3:
		callfunc("NotifyWarning", "Attention needed!");
		mes "Notification sent!";
		break;
		
	case 4:
		callfunc("NotifyInfo", "Important information!");
		mes "Notification sent!";
		break;
		
	case 5:
		callfunc("NotifyBox", 
			"SPECIAL EVENT",
			"EXP Bonus active!",
			"+100% EXP for 1 hour",
			"Enjoy!"
		);
		mes "Box sent!";
		break;
		
	case 6:
		mes "See you!";
		close;
	}
	
	close;
}
```

---

### Example 2: Intermediate - Ticker System

**Objective:** Automatic rotating announcements.

```javascript
//═══════════════════════════════════════════════════════════
// AUTOMATIC TICKER SYSTEM
//═══════════════════════════════════════════════════════════

-	script	TickerSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// TICKER MESSAGES
	// ═══════════════════════════════════════
	
	setarray .ticker_messages$[0],
		"Welcome to the server!",
		"Visit our website: www.server.com",
		"Participate in daily events!",
		"Use @commands to see commands",
		"Report bugs to GMs",
		"Respect other players",
		"PvP available in specific areas",
		"Happy Hour: 6pm-9pm (2x EXP!)";
	
	.ticker_count = getarraysize(.ticker_messages$);
	.ticker_index = 0;
	.ticker_enabled = 1;
	.ticker_interval = 60;  // 1 minute
	
	debugmes "[TICKER] System initialized";
	debugmes "[TICKER] " + .ticker_count + " messages loaded";
	debugmes "[TICKER] Interval: " + .ticker_interval + "s";
	
	// Start timer
	initnpctimer;
	
	end;

OnTimer60000:  // Every 1 minute
	if (!.ticker_enabled) {
		initnpctimer;
		end;
	}
	
	// ═══════════════════════════════════════
	// SHOW CURRENT MESSAGE
	// ═══════════════════════════════════════
	
	.@msg$ = .ticker_messages$[.ticker_index];
	
	announce "━━ " + .@msg$ + " ━━", bc_all | bc_blue;
	
	debugmes "[TICKER] Announced (#" + .ticker_index + "): " + .@msg$;
	
	// ═══════════════════════════════════════
	// NEXT MESSAGE
	// ═══════════════════════════════════════
	
	.ticker_index++;
	
	if (.ticker_index >= .ticker_count) {
		.ticker_index = 0;  // Back to first
	}
	
	// Restart timer
	initnpctimer;
	
	end;

OnToggle:
	.ticker_enabled = !.ticker_enabled;
	
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	announce "  Ticker: " + (.ticker_enabled ? "Enabled" : "Disabled"), bc_all | bc_yellow;
	announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	
	debugmes "[TICKER] Toggled: " + (.ticker_enabled ? "ON" : "OFF");
	
	end;
}

// ═══════════════════════════════════════
// TICKER CONTROL (GM)
// ═══════════════════════════════════════

prontera,160,150,4	script	Ticker Control	4_F_SISTER	{
	if (getgmlevel() < 90) {
		mes "Access restricted!";
		close;
	}
	
	mes "[Ticker Control]";
	
	.@enabled = getvariableofnpc(.ticker_enabled, "TickerSystem");
	
	mes "Status: " + (.@enabled ? "^00FF00Active^000000" : "^FF0000Inactive^000000");
	next;
	
	mes "What to do?";
	next;
	
	switch (select("Toggle On/Off:View Messages:Exit")) {
	case 1:
		donpcevent "TickerSystem::OnToggle";
		mes "Ticker " + (.@enabled ? "disabled" : "enabled") + "!";
		break;
		
	case 2:
		.@count = getvariableofnpc(.ticker_count, "TickerSystem");
		
		mes "[Ticker Messages]";
		mes "Total: " + .@count;
		mes " ";
		
		for (.@i = 0; .@i < .@count && .@i < 5; .@i++) {
			.@msg$ = getvariableofnpc(.ticker_messages$[.@i], "TickerSystem");
			mes (.@i + 1) + ". " + .@msg$;
		}
		
		if (.@count > 5) {
			mes "... and " + (.@count - 5) + " more";
		}
		break;
		
	case 3:
		mes "See you!";
		close;
	}
	
	close;
}
```

---

### Example 3: Advanced - Priority System

**Objective:** Announcements with priority levels and automatic formatting.

```javascript
//═══════════════════════════════════════════════════════════
// PRIORITY ANNOUNCEMENT SYSTEM
//═══════════════════════════════════════════════════════════

-	script	PriorityAnnounce	-1,{
end;

OnAnnounce:
	// Receives:
	// $@announce_priority (1-5)
	// $@announce_msg$
	// $@announce_scope = "all", "map", "self"
	
	.@priority = $@announce_priority;
	.@msg$ = $@announce_msg$;
	.@scope$ = $@announce_scope;
	
	// ═══════════════════════════════════════
	// DEFINE FORMATTING BY PRIORITY
	// ═══════════════════════════════════════
	
	switch (.@priority) {
	case 5:  // CRITICAL
		.@symbol$ = "⚠⚠⚠";
		.@color = bc_red;
		.@border$ = "═══════════════════════════════";
		break;
		
	case 4:  // HIGH
		.@symbol$ = "⚠⚠";
		.@color = bc_yellow;
		.@border$ = "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
		break;
		
	case 3:  // MEDIUM
		.@symbol$ = "⚠";
		.@color = bc_blue;
		.@border$ = "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
		break;
		
	case 2:  // LOW
		.@symbol$ = "ℹ";
		.@color = bc_green;
		.@border$ = "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
		break;
		
	case 1:  // INFO
	default:
		.@symbol$ = "•";
		.@color = 0;  // No color
		.@border$ = "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
		break;
	}
	
	// ═══════════════════════════════════════
	// DEFINE SCOPE
	// ═══════════════════════════════════════
	
	switch (.@scope$) {
	case "all":
		.@flag = bc_all;
		break;
	case "map":
		.@flag = bc_map;
		break;
	case "self":
		.@flag = bc_self;
		break;
	default:
		.@flag = bc_all;
		break;
	}
	
	// Combine with color
	.@final_flag = .@flag | .@color;
	
	// ═══════════════════════════════════════
	// ANNOUNCE
	// ═══════════════════════════════════════
	
	announce .@border$, .@final_flag;
	announce "  " + .@symbol$ + " " + .@msg$, .@final_flag;
	announce .@border$, .@final_flag;
	
	debugmes "[ANNOUNCE] Priority " + .@priority + " (" + .@scope$ + "): " + .@msg$;
	
	end;
}

// ═══════════════════════════════════════
// CONTROL NPC
// ═══════════════════════════════════════

prontera,165,150,4	script	Priority Announcer	4_M_SAGE_C	{
	if (getgmlevel() < 90) {
		mes "Access restricted!";
		close;
	}
	
	mes "[Priority Announcement]";
	mes "Send formatted announcement!";
	next;
	
	// Message
	mes "Enter message:";
	next;
	
	input .@msg$;
	
	if (.@msg$ == "") {
		mes "Empty message!";
		close;
	}
	
	// Priority
	mes "Choose priority:";
	next;
	
	switch (select("INFO (1):LOW (2):MEDIUM (3):HIGH (4):CRITICAL (5)")) {
	case 1: .@priority = 1; break;
	case 2: .@priority = 2; break;
	case 3: .@priority = 3; break;
	case 4: .@priority = 4; break;
	case 5: .@priority = 5; break;
	}
	
	// Scope
	mes "Choose scope:";
	next;
	
	switch (select("Everyone (all):Map (map):Personal (self)")) {
	case 1: .@scope$ = "all"; break;
	case 2: .@scope$ = "map"; break;
	case 3: .@scope$ = "self"; break;
	}
	
	mes "Sending...";
	mes " ";
	mes "Message: " + .@msg$;
	mes "Priority: " + .@priority;
	mes "Scope: " + .@scope$;
	close2;
	
	$@announce_priority = .@priority;
	$@announce_msg$ = .@msg$;
	$@announce_scope = .@scope$;
	
	donpcevent "PriorityAnnounce::OnAnnounce";
	
	end;
}
```

---

## 🔍 Line-by-Line Analysis (Flags)

```javascript
.@flag = bc_all;
.@color = bc_red;
```
**→** Defines range flag and color separately

```javascript
.@final_flag = .@flag | .@color;
```
**→** **CRITICAL:** Operator `|` combines flags (bitwise OR)  
**→** bc_all | bc_red = everyone + red

```javascript
announce "msg", .@final_flag;
```
**→** Uses combined flag  
**→** Result: global announcement in red

---

## 🎯 Real Use Cases

### When to Use announce?

✅ **Global Events**
```javascript
announce "Event started!", bc_all | bc_blue;
```

✅ **Action Feedback**
```javascript
announce "Skill used!", bc_self | bc_green;
```

✅ **System Warnings**
```javascript
announce "Maintenance in 10min!", bc_all | bc_red;
```

### When to Use mapannounce?

✅ **Boss Spawn**
```javascript
mapannounce "prontera", "Boss appeared!", bc_map | bc_red;
```

✅ **Map Events**
```javascript
mapannounce "pvp_y_1-1", "PvP in 5min!", bc_map | bc_yellow;
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Flags Without Combining

```javascript
// ✗ PROBLEM:
announce "msg", bc_blue;  // No scope!
// Doesn't work correctly
```

```javascript
// ✓ CORRECT:
announce "msg", bc_all | bc_blue;  // Scope + color
```

---

### Error 2: mapannounce with Wrong Map

```javascript
// ✗ PROBLEM:
mapannounce "Prontera", "msg", bc_map;  // Capital P!
// Map name is case-sensitive
```

```javascript
// ✓ CORRECT:
mapannounce "prontera", "msg", bc_map;  // Lowercase
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - Warning System

**Objective:** Colored warnings by type

**Requirements:**
- Success = green
- Error = red
- Warning = yellow
- Info = blue

---

### Challenge 2: Intermediate - Visual Countdown

**Objective:** Countdown from 10 to 0 with announcements

**Requirements:**
- Announce each second
- Color changes (green→yellow→red)
- Special effect when reaching 0

---

### Challenge 3: Advanced - Visual Log System

**Objective:** Real-time event log

**Requirements:**
- Announce kills, deaths, logins
- Different colors by type
- Priority filter
- Toggle on/off

---

## 📚 Lesson Summary

You learned:

✅ **announce** = global/specific announcement  
✅ **mapannounce** = announcement by map  
✅ **Range flags:** bc_all, bc_map, bc_self, bc_area  
✅ **Color flags:** bc_blue, bc_green, bc_yellow, bc_red  
✅ **Combine flags** with `|`  
✅ Formatted notifications  
✅ Automatic ticker system  
✅ Priority announcements  

### Verification Checklist

- [ ] Can I use announce with flags?
- [ ] Do I understand mapannounce?
- [ ] Can I combine flags with |?
- [ ] Can I create formatted notifications?
- [ ] Can I implement ticker?
- [ ] Do I understand priority system?

---

## 🔗 Next Steps

**Next Lesson:** [Global Variables in Events](lesson-15-global-vars.md)

In the next lesson you will learn:
- Global variable types
- Server global state
- Configuration system
- Global cache
- Shared statistics

**Get ready to:** Create shared state between systems!

---

**[→ Next Lesson: Global Variables](lesson-15-global-vars.md)**

[← Previous Lesson: doevent and donpcevent](lesson-13-doevent.md) | [Back to Module 6](README.md) | [📚 General Index](../README.md)
