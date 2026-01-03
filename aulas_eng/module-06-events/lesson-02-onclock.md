# Lesson 02: OnClock - Real-Time Based Events

## 🎯 Lesson Objective

Master time-based events (OnClock, OnHour, OnMinute) to create automatic systems that respond to time, making your server dynamic and alive with scheduled events.

**Estimated duration:** 2h  
**Level:** Intermediate  
**Prerequisite:** Lesson 01 (OnInit) complete

---

## 📖 Why Does This Matter?

Imagine a RO server where NOTHING happens automatically:
- No daily events
- No bosses spawning at fixed times
- No happy hour bonuses
- No automatic resets
- **Result:** Static, boring, dead server!

**Temporal events are what make a server ALIVE!**

### Real World Analogy

```
PHYSICAL STORE:              RO SERVER:
┌──────────────────────┐     ┌────────────────────────┐
│ 9am: Open doors      │     │ OnClock0900: Event     │
│ 12pm: Lunch time     │ ←→  │ OnClock1200: Boss      │
│ 6pm: Promotions      │     │ OnClock1800: Happy Hour│
│ 10pm: Close          │     │ OnClock2200: Close PvP │
│ 12am: Cleanup/Reset  │     │ OnClock0000: Reset     │
└──────────────────────┘     └────────────────────────┘
```

**OnClock** = An automatic clock that triggers actions at specific times!

---

## 💡 What is OnClock?

OnClock is a **special label** that executes code automatically when the **system clock** reaches a specific time.

### How Does It Work Internally?

```
SERVER TIME SYSTEM
============================

┌────────────────────────────┐
│ Operating System           │
│ Clock: 17:59:50            │
└──────────┬─────────────────┘
           ↓ (checks every second)
┌────────────────────────────┐
│ Map Server                 │
│ Monitors time changes      │
└──────────┬─────────────────┘
           ↓ (18:00:00 detected!)
┌────────────────────────────┐
│ Event System               │
│ Searches for: OnClock1800  │
└──────────┬─────────────────┘
           ↓ (found!)
┌────────────────────────────┐
│ Executes ALL scripts       │
│ that have OnClock1800:     │
│ • Script A::OnClock1800    │
│ • Script B::OnClock1800    │
│ • Script C::OnClock1800    │
└────────────────────────────┘
```

**Important:** OnClock checks with **1 minute precision**. If the server is lagged or frozen, it may skip a time!

---

## 📝 Types of Temporal Events

### 1. OnClock - Specific Time

**Format:** `OnClock<HHMM>:`

```javascript
OnClock0000:  // Midnight (00:00)
OnClock0600:  // 6 AM (06:00)
OnClock1200:  // Noon (12:00)
OnClock1830:  // 18:30 (6:30 PM)
OnClock2359:  // 23:59 (11:59 PM)
```

**Characteristics:**
- Executes ONCE per day
- Time in 24h format (0000-2359)
- 4 digits: HH (hours) + MM (minutes)
- Case-sensitive: must be uppercase

### 2. OnHour - Every Hour

**Format:** `OnHour<HH>:`

```javascript
OnHour00:  // Midnight
OnHour06:  // 6 AM
OnHour12:  // Noon
OnHour18:  // 6 PM
```

**Characteristics:**
- Similar to OnClock, but only full hours
- Doesn't specify minutes
- Executes when minute = 00

### 3. OnMinute - Every Specific Minute

**Format:** `OnMinute<MM>:`

```javascript
OnMinute00:  // Every full hour (10:00, 11:00, 12:00...)
OnMinute15:  // Every XX:15 (10:15, 11:15, 12:15...)
OnMinute30:  // Every XX:30
OnMinute45:  // Every XX:45
```

**Characteristics:**
- Executes multiple times per day (24x)
- Useful for repetitive events
- Doesn't specify hour

---

## 🕐 Complete Syntax

### Basic Structure

```javascript
-	script	ScriptName	-1,{
end;

OnClock<HHMM>:
    // Code executed at time HH:MM
    announce "Event started!", bc_all;
    end;
}
```

### Multiple Times in Same Label

```javascript
OnClock1200:  // Noon
OnClock1800:  // 6 PM
OnClock2100:  // 9 PM
    // This code executes at all 3 times!
    .@hour = gettime(DT_HOUR);
    announce "Event at " + .@hour + ":00!", bc_all;
    end;
```

**How it works:** When any of the labels is reached, executes the code below.

### Visual Anatomy

```javascript
OnClock1830:
  │   │ └─┴─ Minutes (30)
  │   └─ Hours (18)
  └─ Label name (fixed)

// Equals: 18:30 (6:30 PM)
```

---

## 🎓 Progressive Examples

### Example 1: Basic - Daily Reset at Midnight

**Objective:** Reset daily variables automatically at 00:00.

```javascript
-	script	DailyReset	-1,{
end;

OnClock0000:
	// ═══════════════════════════════════════
	// DAILY RESET AT MIDNIGHT
	// ═══════════════════════════════════════
	
	// Global announcement
	announce "════════════════════════════════", bc_all | bc_blue;
	announce "  DAILY RESET EXECUTED!", bc_all | bc_blue;
	announce "  All systems reset!", bc_all | bc_blue;
	announce "════════════════════════════════", bc_all | bc_blue;
	
	// Reset daily global variables
	$daily_boss_killed = 0;      // Daily boss can be killed again
	$daily_event_done = 0;       // Daily event reset
	$daily_logins = 0;           // Daily login counter
	
	// Reset player variables (via SQL)
	// Note: @ variables don't persist, so no need to reset
	
	// Log in console
	debugmes "═══════════════════════════════════";
	debugmes "[DAILY RESET] Executed at 00:00";
	debugmes "[DAILY RESET] Boss reset: $daily_boss_killed = 0";
	debugmes "[DAILY RESET] Event reset: $daily_event_done = 0";
	debugmes "═══════════════════════════════════";
	
	end;
}
```

**When to use:** Every server needs a daily reset for daily quests, bosses, events.

---

### Example 2: Intermediate - Happy Hour with Activation/Deactivation

**Objective:** Activate EXP bonus during specific times.

```javascript
-	script	HappyHourSystem	-1,{
end;

// ═══════════════════════════════════════
// HAPPY HOUR: 18:00 - 21:00
// ═══════════════════════════════════════

OnClock1800:
	// ─────────────────────────────────────
	// ACTIVATE HAPPY HOUR
	// ─────────────────────────────────────
	
	// Configure bonuses
	$happy_hour_active = 1;
	$exp_bonus = 150;  // +50% EXP
	$drop_bonus = 200; // +100% Drop
	
	// Epic visual announcement
	announce "════════════════════════════════════", bc_all | bc_yellow;
	announce "  ⭐ HAPPY HOUR STARTED! ⭐", bc_all | bc_yellow;
	announce "  ━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	announce "  • +50% EXP", bc_all | bc_yellow;
	announce "  • +100% DROP RATE", bc_all | bc_yellow;
	announce "  • Duration: 3 hours", bc_all | bc_yellow;
	announce "════════════════════════════════════", bc_all | bc_yellow;
	
	// Visual effect for ALL online players
	// (not natively possible, but can use atcommand)
	
	debugmes "[HAPPY HOUR] Activated at 18:00";
	debugmes "[HAPPY HOUR] EXP: +" + ($exp_bonus - 100) + "%";
	debugmes "[HAPPY HOUR] DROP: +" + ($drop_bonus - 100) + "%";
	
	end;

OnClock2100:
	// ─────────────────────────────────────
	// DEACTIVATE HAPPY HOUR
	// ─────────────────────────────────────
	
	// Reset bonuses
	$happy_hour_active = 0;
	$exp_bonus = 100;  // Back to normal
	$drop_bonus = 100; // Back to normal
	
	// End announcement
	announce "════════════════════════════════════", bc_all;
	announce "  Happy Hour ended!", bc_all;
	announce "  Rates back to normal.", bc_all;
	announce "  Next: Tomorrow 18:00", bc_all;
	announce "════════════════════════════════════", bc_all;
	
	debugmes "[HAPPY HOUR] Deactivated at 21:00";
	
	end;
}

// ═══════════════════════════════════════
// NPC TO CHECK STATUS
// ═══════════════════════════════════════

prontera,155,150,4	script	Happy Hour Info	4_M_BARBER	{
	mes "[Happy Hour Info]";
	
	if ($happy_hour_active) {
		mes "^00FF00Happy Hour ACTIVE!^000000";
		mes " ";
		mes "Active bonuses:";
		mes "• EXP: ^0000FF+" + ($exp_bonus - 100) + "%^000000";
		mes "• DROP: ^0000FF+" + ($drop_bonus - 100) + "%^000000";
		mes " ";
		mes "Ends at: ^FF000021:00^000000";
	} else {
		.@hour = gettime(DT_HOUR);
		
		mes "^FF0000Happy Hour inactive^000000";
		mes " ";
		mes "Schedule: ^00FF0018:00 - 21:00^000000";
		mes " ";
		
		if (.@hour < 18) {
			.@hours_left = 18 - .@hour;
			mes "Starts in: ^0000FF" + .@hours_left + " hours^000000";
		} else {
			mes "Next: ^0000FFTomorrow 18:00^000000";
		}
	}
	
	close;
}
```

**Features:**
- Automatic activation/deactivation
- Global variables for control
- Information NPC
- Formatted announcements
- Remaining time calculation

---

### Example 3: Advanced - Complete Daily Events System

**Objective:** Robust system with multiple events throughout the day.

```javascript
//═══════════════════════════════════════════════════════════
// COMPLETE DAILY EVENTS SYSTEM
//═══════════════════════════════════════════════════════════

-	script	DailyEventSystem	-1,{
end;

OnInit:
	// ═══════════════════════════════════════
	// INITIALIZATION
	// ═══════════════════════════════════════
	
	debugmes "════════════════════════════════════";
	debugmes "  DAILY EVENT SYSTEM LOADED";
	debugmes "════════════════════════════════════";
	
	// Configurations
	setarray .event_names$[0],
		"Morning Bonus",
		"Noon Boss",
		"Happy Hour",
		"PvP War",
		"Daily Reset";
	
	setarray .event_times$[0],
		"06:00",
		"12:00",
		"18:00",
		"21:00",
		"00:00";
	
	// Initial state
	$current_event_id = -1;
	$morning_bonus = 0;
	$happy_hour = 0;
	$pvp_war_active = 0;
	
	debugmes "[INIT] System ready. " + getarraysize(.event_names$) + " events configured";
	
	end;

// ═══════════════════════════════════════
// MORNING: 6:00 AM
// ═══════════════════════════════════════

OnClock0600:
	$current_event_id = 0;
	$morning_bonus = 1;
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	announce "  ☀ GOOD MORNING! ☀", bc_all | bc_blue;
	announce "  ━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	announce "  Morning Bonus Active!", bc_all | bc_blue;
	announce "  +50% EXP until 12:00", bc_all | bc_blue;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	
	// Spawn special morning monsters
	monster "prontera", 0, 0, "Morning Poring", 1002, 20;
	
	debugmes "[EVENT 06:00] Morning bonus activated";
	end;

// ═══════════════════════════════════════
// NOON: 12:00 PM
// ═══════════════════════════════════════

OnClock1200:
	$current_event_id = 1;
	$morning_bonus = 0;  // Deactivate morning bonus
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	announce "  ⚔ NOON BOSS ⚔", bc_all | bc_yellow;
	announce "  ━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	announce "  Doppelganger appeared!", bc_all | bc_yellow;
	announce "  Location: Prontera (150,150)", bc_all | bc_yellow;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	
	// Spawn special boss
	monster "prontera", 150, 150, "Noon Boss", 1046, 1, 
	        "DailyEventSystem::OnNoonBossDead";
	
	debugmes "[EVENT 12:00] Noon boss spawned";
	end;

// ═══════════════════════════════════════
// AFTERNOON: 18:00 (6 PM)
// ═══════════════════════════════════════

OnClock1800:
	$current_event_id = 2;
	$happy_hour = 1;
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	announce "  ⭐ HAPPY HOUR! ⭐", bc_all | bc_blue;
	announce "  ━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	announce "  +100% DROP RATE", bc_all | bc_blue;
	announce "  Duration: 3 hours", bc_all | bc_blue;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_blue;
	
	debugmes "[EVENT 18:00] Happy hour started";
	end;

// ═══════════════════════════════════════
// EVENING: 21:00 (9 PM)
// ═══════════════════════════════════════

OnClock2100:
	$current_event_id = 3;
	$happy_hour = 0;  // Deactivate happy hour
	$pvp_war_active = 1;
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
	announce "  ⚔ PVP WAR! ⚔", bc_all | bc_red;
	announce "  ━━━━━━━━━━━━━━━━", bc_all | bc_red;
	announce "  PvP Arena opened!", bc_all | bc_red;
	announce "  Duration: 3 hours", bc_all | bc_red;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
	
	// Open PvP arena
	donpcevent "PvPArena::OnOpen";
	
	debugmes "[EVENT 21:00] PvP War started";
	end;

// ═══════════════════════════════════════
// MIDNIGHT: 00:00
// ═══════════════════════════════════════

OnClock0000:
	$current_event_id = 4;
	
	// Close all events
	$morning_bonus = 0;
	$happy_hour = 0;
	$pvp_war_active = 0;
	
	// Reset daily variables
	$daily_boss_killed = 0;
	$daily_logins = 0;
	$pvp_kills_today = 0;
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	announce "  DAILY RESET", bc_all;
	announce "  ━━━━━━━━━━━━━━━━", bc_all;
	announce "  Systems reset!", bc_all;
	announce "  New day begins!", bc_all;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all;
	
	debugmes "[EVENT 00:00] Daily reset executed";
	debugmes "[RESET] All daily variables reset";
	end;

// ═══════════════════════════════════════
// EVENT: NOON BOSS DIED
// ═══════════════════════════════════════

OnNoonBossDead:
	$daily_boss_killed = 1;
	
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	announce "  ⚔ BOSS DEFEATED! ⚔", bc_all | bc_yellow;
	announce "  By: " + strcharinfo(0), bc_all | bc_yellow;
	announce "━━━━━━━━━━━━━━━━━━━━━━━━━━━", bc_all | bc_yellow;
	
	// Epic reward
	getitem 674, 10;  // 10x Mithril Coin
	getexp 200000, 100000;
	
	announce "You received a special reward!", bc_self | bc_blue;
	specialeffect2 EF_ANGEL;
	
	debugmes "[BOSS] Noon Boss killed by " + strcharinfo(0);
	end;
}

// ═══════════════════════════════════════
// SCHEDULE NPC
// ═══════════════════════════════════════

prontera,160,150,4	script	Event Schedule	4_F_SISTER	{
	mes "[Event Schedule]";
	mes "Daily Event Schedule:";
	next;
	
	// Current time
	.@hour = gettime(DT_HOUR);
	.@minute = gettime(DT_MINUTE);
	
	mes "[Current Time]";
	mes sprintf("^0000FF%02d:%02d^000000", .@hour, .@minute);
	mes " ";
	
	mes "[Today's Events]";
	mes " ";
	
	// 06:00 - Morning Bonus
	if ($morning_bonus) {
		mes "^00FF00✓ 06:00 - Morning Bonus (ACTIVE)^000000";
	} else if (.@hour < 6 || .@hour >= 12) {
		mes "^999999✗ 06:00 - Morning Bonus^000000";
	} else {
		mes "^FFFF00⟳ 06:00 - Morning Bonus (passed)^000000";
	}
	
	// 12:00 - Boss
	if (.@hour == 12 && !$daily_boss_killed) {
		mes "^00FF00✓ 12:00 - Noon Boss (ACTIVE)^000000";
	} else if ($daily_boss_killed) {
		mes "^FFFF00✓ 12:00 - Boss (defeated)^000000";
	} else {
		mes "^999999✗ 12:00 - Noon Boss^000000";
	}
	
	// 18:00 - Happy Hour
	if ($happy_hour) {
		mes "^00FF00✓ 18:00 - Happy Hour (ACTIVE)^000000";
	} else if (.@hour < 18 || .@hour >= 21) {
		mes "^999999✗ 18:00 - Happy Hour^000000";
	} else {
		mes "^FFFF00⟳ 18:00 - Happy Hour (passed)^000000";
	}
	
	// 21:00 - PvP War
	if ($pvp_war_active) {
		mes "^00FF00✓ 21:00 - PvP War (ACTIVE)^000000";
	} else if (.@hour < 21) {
		mes "^999999✗ 21:00 - PvP War^000000";
	} else {
		mes "^FFFF00⟳ 21:00 - PvP War (passed)^000000";
	}
	
	// 00:00 - Reset
	mes "^999999✗ 00:00 - Daily Reset^000000";
	
	next;
	
	// Calculate next event
	mes "[Next Event]";
	
	if (.@hour < 6) {
		mes "06:00 - Morning Bonus";
		mes "In: ^0000FF" + (6 - .@hour) + "h " + (60 - .@minute) + "min^000000";
	} else if (.@hour < 12) {
		mes "12:00 - Noon Boss";
		mes "In: ^0000FF" + (12 - .@hour) + "h " + (60 - .@minute) + "min^000000";
	} else if (.@hour < 18) {
		mes "18:00 - Happy Hour";
		mes "In: ^0000FF" + (18 - .@hour) + "h " + (60 - .@minute) + "min^000000";
	} else if (.@hour < 21) {
		mes "21:00 - PvP War";
		mes "In: ^0000FF" + (21 - .@hour) + "h " + (60 - .@minute) + "min^000000";
	} else {
		mes "00:00 - Daily Reset";
		mes "In: ^0000FF" + (24 - .@hour) + "h " + (60 - .@minute) + "min^000000";
	}
	
	close;
}
```

---

## 🔍 Line-by-Line Analysis (Example 3)

```javascript
OnClock0600:
```
**→** Label executed automatically at 6:00 AM  
**→** Format: OnClock + 4 digits (HHMM)  
**→** Time in 24h format

```javascript
$current_event_id = 0;
```
**→** Global variable to track which event is active  
**→** `-1` = none, `0` = morning, `1` = noon, etc.  
**→** Useful for NPCs to check state

```javascript
$morning_bonus = 1;
```
**→** Boolean flag: 1 = active, 0 = inactive  
**→** Other parts of code can check this variable  
**→** Example: give extra EXP if `$morning_bonus == 1`

```javascript
announce "  ☀ GOOD MORNING! ☀", bc_all | bc_blue;
```
**→** `bc_all` = broadcast to ALL online players  
**→** `bc_blue` = blue color for announcement  
**→** Unicode symbols (☀, ⚔, ⭐) work!

```javascript
monster "prontera", 0, 0, "Morning Poring", 1002, 20;
```
**→** Spawn special monsters during event  
**→** Coordinates 0,0 = random on map  
**→** Makes event visible in gameplay

```javascript
$morning_bonus = 0;
```
**→** Deactivate previous bonus before starting new event  
**→** Prevents multiple bonuses active simultaneously

```javascript
sprintf("%02d:%02d", .@hour, .@minute);
```
**→** `sprintf` formats string with leading zeros  
**→** `%02d` = number with 2 digits (01, 02... 09, 10...)  
**→** Result: "06:05" instead of "6:5"

```javascript
.@hours_left = 18 - .@hour;
```
**→** Simple remaining time calculation  
**→** If it's 3pm, 3 hours left until 6pm

---

## 🎯 Real Use Cases

### When to Use OnClock?

✅ **Daily/Weekly Events**
```javascript
OnClock2000:  // 8 PM
    // PvP War every night
```

✅ **Automatic Resets**
```javascript
OnClock0000:  // Midnight
    // Daily reset of quests and bosses
```

✅ **Temporary Bonuses**
```javascript
OnClock1800:  // 6 PM
    $happy_hour = 1;  // Activate
OnClock2100:  // 9 PM
    $happy_hour = 0;  // Deactivate
```

✅ **Scheduled Spawns**
```javascript
OnClock1200:  // Noon
    // Spawn MVP boss
```

### When NOT to Use OnClock?

❌ **Very Frequent Actions**
```javascript
// DON'T DO:
OnMinute00:
OnMinute01:
OnMinute02:
// ... (60 labels!)
// Use timers (OnTimer) instead!
```

❌ **Very Heavy Code**
```javascript
// PROBLEM:
OnClock1200:
    for (.@i = 0; .@i < 100000; .@i++) {
        // Giant loop freezes server!
    }
```

❌ **Interaction with Specific Player**
```javascript
// DOESN'T WORK:
OnClock1800:
    mes "Hello!";  // ERROR - no player is active!
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Incorrect Label Format

```javascript
// ✗ WRONG:
OnClock18:00:  // Colon!
OnClock6:00:   // 1 digit in hour!
onclock1800:   // Lowercase!
OnClock1800    // Missing colon!

// ✓ CORRECT:
OnClock1800:   // Exact format: OnClock<HHMM>:
```

---

### Error 2: Not Deactivating Previous Events

```javascript
// ✗ PROBLEM:
OnClock0600:
    $morning_bonus = 1;
    end;

OnClock1800:
    $evening_bonus = 1;  // But morning_bonus still = 1!
    end;

// Result: Multiple bonuses active!
```

```javascript
// ✓ CORRECT:
OnClock0600:
    $morning_bonus = 1;
    $evening_bonus = 0;  // Ensure it's deactivated
    end;

OnClock1800:
    $morning_bonus = 0;  // Deactivate previous
    $evening_bonus = 1;  // Activate current
    end;
```

---

### Error 3: Forgetting `end;`

```javascript
// ✗ WRONG:
OnClock1200:
    announce "Event!", bc_all;
    // Forgot end;!

OnClock1800:
    announce "Another event!", bc_all;
    end;

// Result: At 12:00, executes BOTH events!
```

```javascript
// ✓ CORRECT:
OnClock1200:
    announce "Event!", bc_all;
    end;  // ALWAYS finish with end;

OnClock1800:
    announce "Another event!", bc_all;
    end;
```

---

### Error 4: Confusing 12h with 24h Time

```javascript
// ✗ WRONG:
OnClock0600:  // 6 AM? 6 PM?
```

**Conversion Table:**
```
12h → 24h:
12:00 AM → 0000
1:00 AM  → 0100
6:00 AM  → 0600
12:00 PM → 1200 (noon)
1:00 PM  → 1300
6:00 PM  → 1800
11:59 PM → 2359
```

```javascript
// ✓ CORRECT:
OnClock0600:  // 6 in the morning
OnClock1800:  // 6 in the evening (6 PM)
```

---

### Error 5: Not Announcing Events

```javascript
// ✗ BAD:
OnClock1800:
    $happy_hour = 1;  // Activates but nobody knows!
    end;

// Result: Players don't know event started
```

```javascript
// ✓ GOOD:
OnClock1800:
    $happy_hour = 1;
    
    // ALWAYS announce!
    announce "════════════════════════════", bc_all | bc_blue;
    announce "  HAPPY HOUR STARTED!", bc_all | bc_blue;
    announce "════════════════════════════", bc_all | bc_blue;
    
    end;
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - Full Hour Announcement

**Objective:** Create system that announces every full hour (10:00, 11:00, etc.)

**Requirements:**
- Use OnMinute00
- Get current hour with `gettime(DT_HOUR)`
- Announce "It's now XX:00"
- Different colors for morning/afternoon/night

**Hint:**
```javascript
OnMinute00:
    .@hour = gettime(DT_HOUR);
    
    if (.@hour < 12) {
        // Morning - blue
    } else if (.@hour < 18) {
        // Afternoon - yellow
    } else {
        // Night - red
    }
```

---

### Challenge 2: Intermediate - Rotating Boss System

**Objective:** 3 different bosses at 3 times

**Requirements:**
- Boss 1 at 10:00
- Boss 2 at 14:00
- Boss 3 at 18:00
- Different IDs and names
- Specific announcements for each boss
- Separate death events

---

### Challenge 3: Advanced - Bonus System by Period

**Objective:** Different bonuses in each period of day

**Periods:**
- Dawn (00-06): +30% Drop
- Morning (06-12): +50% EXP
- Afternoon (12-18): Normal rates
- Night (18-00): +100% EXP + Drop

**Requirements:**
- 4 OnClock for transitions
- Global variables for each bonus
- NPC showing active bonus
- Time calculation until next bonus
- Colored announcements

---

## 📚 Lesson Summary

You learned:

✅ **OnClock<HHMM>** = executes at specific time  
✅ **OnHour<HH>** = executes at full hour  
✅ **OnMinute<MM>** = executes at specific minute  
✅ 24h format required (0000-2359)  
✅ Multiple labels can share code  
✅ **ALWAYS** use `end;` after each label  
✅ Deactivate previous events when starting new ones  
✅ Announce events for player feedback  
✅ `gettime()` to get current hour/minute  
✅ Global variables for event state  

### Verification Checklist

- [ ] Can I create OnClock in correct format?
- [ ] Do I understand difference between OnClock, OnHour, OnMinute?
- [ ] Can I convert 12h to 24h?
- [ ] Do I remember to use `end;` after each label?
- [ ] Can I deactivate previous events?
- [ ] Can I create a happy hour system?
- [ ] Can I use `gettime()` correctly?

---

## 🔗 Next Steps

**Next Lesson:** [OnPCLoginEvent - Login Events](lesson-03-onpcloginevent.md)

In the next lesson you will learn:
- OnPCLoginEvent to detect logins
- Automatic login bonuses
- Security checks
- Welcome messages
- Player retention systems

**Get ready to:** Create personalized experiences on login!

---

**[→ Next Lesson: OnPCLoginEvent](lesson-03-onpcloginevent.md)**

[← Previous Lesson: OnInit](lesson-01-oninit.md) | [Back to Module 6](README.md) | [📚 General Index](../README.md)
