# Lesson 02: Quest Variables - Tracking Fundamentals

## 🎯 Lesson Objective

Master the use of variables to store and manage quest progress, understanding types, nomenclature, patterns, and best practices.

**Estimated duration:** 1h 45min  
**Level:** Basic-Intermediate  
**Prerequisite:** Lesson 01 (Introduction to Quests) complete

---

## 📖 Why Does This Matter?

Variables are the **memory of quests**! Without them, impossible to have persistent progress:

**Without proper variables:**
- ❌ Progress lost on logout
- ❌ Quests reset themselves
- ❌ Impossible to have stages
- ❌ Frustrating experience

**With correct variables:**
- ✅ Progress saved permanently
- ✅ Complex quests with stages
- ✅ Precise tracking
- ✅ Professional experience!

### Real World Analogy

```
TEMPORARY VARIABLES:         PERMANENT VARIABLES:
┌────────────────────┐      ┌──────────────────────────┐
│ Post-it on fridge  │      │ Notebook                 │
│ • Falls and disappears│ VS │ • Always available       │
│ • Not reliable     │      │ • Complete history       │
│ • Loses information│      │ • Safe data              │
└────────────────────┘      └──────────────────────────┘
```

**Permanent variables** = Character database!

---

## 💡 Variable Hierarchy for Quests

```
VARIABLE TYPES:
═══════════════════

.@local        → Label (disappears on label exit)
   ↓ DO NOT use for quests!
   
@temporary     → Session (disappears on logout)
   ↓ Avoid for quests!
   
#permanent     → Character (saves to SQL)
   ↓ ✓ IDEAL FOR QUESTS!
   
##account      → Account (all chars)
   ↓ For account progress
   
$global        → Server (temporary)
   ↓ For global events
```

### When to Use Each?

```javascript
// ✓ QUEST PROGRESS (per character)
#main_quest_chapter = 5;
#poring_kills = 23;
#herb_collected = 10;

// ✓ ACCOUNT-WIDE PROGRESS
##tutorial_complete = 1;  // All chars already saw tutorial
##first_time = 0;  // First char created on account

// ✗ NEVER for normal quests
@temp_quest = 1;  // Disappears on logout!
.@local_quest = 1;  // Disappears on NPC exit!
```

---

## 📝 Naming Conventions

### Professional Standard

```
CLEAR NOMENCLATURE:
═══════════════════

FORMAT: #<system>_<name>_<type>

Examples:
#main_quest_chapter           // Main quest chapter
#side_quest_01_status         // Side quest 01 status
#daily_poring_kills           // Daily kills
#event_participation_count    // Participation counter
#quest_cooldown_timestamp     // Cooldown timestamp

AVOID:
#q1                           // Too vague
#quest                        // Too generic
#x, #temp, #var               // No meaning
```

### Useful Suffixes

```javascript
_status      // Current state (0, 1, 2, etc.)
_step        // Current stage/step
_count       // Counter (kills, items, etc.)
_timestamp   // Timestamp (gettimetick)
_cooldown    // Cooldown until can do
_progress    // Percentage progress
_complete    // Boolean flag (0/1)
```

---

## 🎓 Progressive Examples

### Example 1: Basic - Quest with States

**Objective:** Simple quest with 3 states.

```javascript
prontera,150,150,4	script	Herb Collector	4_F_SISTER	{
	mes "[Herb Collector]";
	
	// ═══════════════════════════════════════
	// STATE MACHINE
	// ═══════════════════════════════════════
	// 0 = Not started
	// 1 = In progress (collecting)
	// 2 = Complete
	
	switch (#herb_quest_status) {
	case 0:  // NOT STARTED
		mes "I need medicinal herbs!";
		mes " ";
		mes "^FFD700Objective:^000000";
		mes "• Collect 10 Red Herbs";
		mes " ";
		mes "^00FF00Reward:^000000";
		mes "• 3,000 EXP";
		mes "• 1,500 Job EXP";
		next;
		
		mes "[Collector]";
		mes "Can you help me?";
		
		if (select("Accept:Decline") == 2) {
			mes "Come back when you want!";
			close;
		}
		
		// Accept quest
		#herb_quest_status = 1;
		#herb_collected = 0;  // Initialize counter
		
		mes "^00FF00Quest accepted!^000000";
		mes "Collect Red Herbs!";
		close;
		
	case 1:  // IN PROGRESS
		mes "Did you get the herbs?";
		next;
		
		// Check items
		.@has = countitem(507);  // Red Herb
		
		mes "[Progress]";
		mes "Red Herbs: " + .@has + "/10";
		next;
		
		if (.@has < 10) {
			mes "Still missing some!";
			mes "Keep collecting!";
			close;
		}
		
		// Items complete!
		mes "^00FF00Perfect!^000000";
		mes "Thank you!";
		next;
		
		// Reward
		delitem 507, 10;
		getexp 3000, 1500;
		
		// Mark as complete
		#herb_quest_status = 2;
		
		mes "^00FF00Quest complete!^000000";
		mes " ";
		mes "Rewards received!";
		close;
		
	case 2:  // COMPLETE
		mes "Thank you for the herbs!";
		mes "They were very useful!";
		close;
	}
}
```

---

### Example 2: Intermediate - Quest with Sub-Stages

**Objective:** Quest with multiple sequential stages.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST WITH SUB-STAGES
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Adventure Guide	4_M_BARBER	{
	mes "[Adventure Guide]";
	
	// ═══════════════════════════════════════
	// STAGE SYSTEM
	// ═══════════════════════════════════════
	// 0  = Not started
	// 1  = Stage 1: Talk to Mage
	// 2  = Stage 2: Collect crystals
	// 3  = Stage 3: Return for reward
	// 99 = Complete
	
	switch (#adventure_quest_step) {
	case 0:  // START
		mes "Want a great adventure?";
		mes " ";
		mes "^FFD700Stages:^000000";
		mes "1. Talk to Mage in Geffen";
		mes "2. Collect 5 Crystal Blues";
		mes "3. Return for reward";
		mes " ";
		mes "^00FF00Reward:^000000";
		mes "• 10,000 EXP";
		mes "• 5,000 Zeny";
		next;
		
		if (select("Accept:Decline") == 2) {
			mes "Come back when you're ready!";
			close;
		}
		
		#adventure_quest_step = 1;
		#quest_start_time = gettimetick(2);
		
		mes "^00FF00Adventure started!^000000";
		mes " ";
		mes "Go to Geffen and talk";
		mes "to the Mage in the center!";
		close;
		
	case 1:  // STAGE 1: GO TO GEFFEN
		mes "Go to Geffen!";
		mes "Talk to the Mage there.";
		mes " ";
		mes "Map: geffen";
		mes "Coords: 120, 59";
		close;
		
	case 2:  // STAGE 2: COLLECT CRYSTALS
		mes "Collect 5 Crystal Blues!";
		mes " ";
		
		.@count = countitem(991);  // Crystal Blue
		mes "Progress: " + .@count + "/5";
		mes " ";
		
		if (.@count >= 5) {
			mes "^00FF00Crystals collected!^000000";
			mes "Return for reward!";
			
			#adventure_quest_step = 3;
		} else {
			mes "Keep collecting!";
		}
		
		close;
		
	case 3:  // STAGE 3: DELIVER
		mes "Did you bring the crystals?";
		next;
		
		if (countitem(991) < 5) {
			mes "You need 5 Crystal Blues!";
			mes "You have: " + countitem(991);
			close;
		}
		
		mes "^00FF00Perfect!^000000";
		mes "Thank you for your help!";
		next;
		
		// Reward
		delitem 991, 5;
		getexp 10000, 5000;
		Zeny += 5000;
		
		#adventure_quest_step = 99;  // Mark as complete
		
		// Calculate total time
		.@total_time = gettimetick(2) - #quest_start_time;
		.@mins = .@total_time / 60;
		.@secs = .@total_time % 60;
		
		mes "^00FF00ADVENTURE COMPLETE!^000000";
		mes " ";
		mes "Total time: " + .@mins + "m " + .@secs + "s";
		mes " ";
		mes "Rewards received!";
		close;
		
	case 99:  // COMPLETE
		mes "Thank you for the great help!";
		mes "It was an amazing adventure!";
		close;
	}
}

// NPC in Geffen (Stage 1)
geffen,120,59,4	script	Mage Helper	2_M_MAGE_NPC	{
	mes "[Mage]";
	
	if (#adventure_quest_step == 1) {
		mes "Ah, the Guide sent you!";
		mes " ";
		mes "I need 5 Crystal Blues!";
		mes "Can you get them?";
		next;
		
		mes "[Mage]";
		mes "You can find them on monsters";
		mes "or buy at the shop!";
		
		// Advance to stage 2
		#adventure_quest_step = 2;
		
		mes " ";
		mes "^00FF00Stage 1 complete!^000000";
		close;
		
	} else if (#adventure_quest_step == 2) {
		mes "Collect the crystals!";
		mes " ";
		mes "Progress: " + countitem(991) + "/5";
		close;
		
	} else {
		mes "Hello, adventurer!";
		close;
	}
}
```

---

### Example 3: Advanced - Multi-Quest System with Counters

**Objective:** Manage multiple quests with counters and timestamps.

```javascript
//═══════════════════════════════════════════════════════════
// COMPLETE QUEST VARIABLE SYSTEM
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Quest Master	4_M_SAGE_C	{
	mes "[Quest Master]";
	mes "Complete system!";
	next;
	
	while (1) {
		mes "[Menu]";
		next;
		
		switch (select("View Active Quests:Reset Quests:Debug Info:Exit")) {
		case 1:
			callsub(L_ViewQuests);
			continue;
			
		case 2:
			callsub(L_ResetQuests);
			continue;
			
		case 3:
			callsub(L_DebugInfo);
			continue;
			
		case 4:
			mes "See you!";
			close;
		}
	}
	end;

// ═══════════════════════════════════════
// SUB: VIEW ACTIVE QUESTS
// ═══════════════════════════════════════

L_ViewQuests:
	mes "[Active Quests]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@active_count = 0;
	
	// QUEST 1: Herb Collection
	if (#herb_quest_status > 0 && #herb_quest_status < 2) {
		mes "^00FF00📜 Herb Collector^000000";
		
		if (#herb_quest_status == 1) {
			.@count = countitem(507);
			mes "  Status: Collecting (" + .@count + "/10)";
		}
		
		mes " ";
		.@active_count++;
	}
	
	// QUEST 2: Monster Hunt
	if (#hunt_quest_step > 0 && #hunt_quest_step < 99) {
		mes "^00FF00⚔️ Poring Hunter^000000";
		mes "  Status: Stage " + #hunt_quest_step + "/3";
		mes "  Kills: " + #poring_kills + "/50";
		mes " ";
		.@active_count++;
	}
	
	// QUEST 3: Timed Quest
	if (#timed_quest_active) {
		.@time_left = #quest_deadline - gettimetick(2);
		
		if (.@time_left > 0) {
			mes "^FFFF00⏰ Time Challenge^000000";
			
			.@mins = .@time_left / 60;
			.@secs = .@time_left % 60;
			
			mes "  Time: " + .@mins + "m " + .@secs + "s";
			mes "  Progress: " + #timed_kills + "/20";
			mes " ";
			.@active_count++;
		}
	}
	
	// QUEST 4: Daily Quest
	.@today = gettime(DT_DAYOFYEAR);
	
	if (#daily_quest_day == .@today && #daily_quest_complete == 0) {
		mes "^0000FF📅 Daily Quest^000000";
		mes "  Type: Collect Jellopy";
		mes "  Progress: " + countitem(909) + "/20";
		mes " ";
		.@active_count++;
	}
	
	if (.@active_count == 0) {
		mes "^777777No active quests.^000000";
		mes " ";
		mes "Talk to NPCs to";
		mes "start quests!";
	} else {
		mes "━━━━━━━━━━━━━━━━━━━━";
		mes "Total: ^00FF00" + .@active_count + "^000000 quest(s)";
	}
	
	next;
	return;

// ═══════════════════════════════════════
// SUB: RESET QUESTS
// ═══════════════════════════════════════

L_ResetQuests:
	mes "[⚠️ RESET QUESTS]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^FF0000WARNING!^000000";
	mes "This will reset ^FF0000ALL^000000 quests!";
	mes "All progress will be ^FF0000LOST^000000!";
	next;
	
	mes "[Confirmation]";
	mes "Are you ^FF0000ABSOLUTELY SURE^000000?";
	
	if (select("Yes, reset all:No, cancel") == 2) {
		mes "Cancelled.";
		mes "Progress maintained!";
		next;
		return;
	}
	
	// Reset all variables
	#herb_quest_status = 0;
	#hunt_quest_step = 0;
	#poring_kills = 0;
	#timed_quest_active = 0;
	#quest_deadline = 0;
	#timed_kills = 0;
	#daily_quest_day = 0;
	#daily_quest_complete = 0;
	
	mes "^00FF00Quests reset!^000000";
	mes " ";
	mes "All variables cleared.";
	
	announce "━━ Quests reset ━━", bc_self | bc_yellow;
	
	next;
	return;

// ═══════════════════════════════════════
// SUB: DEBUG INFO
// ═══════════════════════════════════════

L_DebugInfo:
	mes "[🔍 Debug - Variables]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	mes "^FFD700Herb Quest:^000000";
	mes "• Status: " + #herb_quest_status;
	mes "• Red Herbs: " + countitem(507);
	mes " ";
	
	mes "^FFD700Hunt Quest:^000000";
	mes "• Step: " + #hunt_quest_step;
	mes "• Kills: " + #poring_kills;
	mes " ";
	
	mes "^FFD700Timed Quest:^000000";
	mes "• Active: " + #timed_quest_active;
	
	if (#timed_quest_active) {
		.@left = #quest_deadline - gettimetick(2);
		mes "• Time Left: " + (.@left > 0 ? .@left + "s" : "EXPIRED");
		mes "• Kills: " + #timed_kills;
	}
	
	mes " ";
	mes "^FFD700Daily Quest:^000000";
	mes "• Today: " + gettime(DT_DAYOFYEAR);
	mes "• Last Day: " + #daily_quest_day;
	mes "• Complete: " + #daily_quest_complete;
	
	next;
	return;
}
```

---

## 🔍 Line-by-Line Analysis (Quest with Stages)

```javascript
switch (#adventure_quest_step) {
```
**→** State machine based on step variable

```javascript
case 0:  // NOT STARTED
	// ... offer quest ...
	#adventure_quest_step = 1;
```
**→** Advances from 0 → 1 on accept

```javascript
case 1:  // STAGE 1
	// ... stage instruction ...
	close;
```
**→** **IMPORTANT:** Each stage is a separate `case`  
**→** Makes maintenance and debugging easier

```javascript
#quest_start_time = gettimetick(2);
```
**→** Save start timestamp  
**→** Used to calculate total time at the end

```javascript
case 99:  // COMPLETE
```
**→** Convention: 99 = complete  
**→** Allows adding new stages (10, 11, 12...) without conflict

---

## 🎯 Common State Patterns

### Pattern 1: Simple States (0, 1, 2)

```javascript
// 0 = Not started
// 1 = In progress
// 2 = Complete

if (#quest_status == 0) { /* offer */ }
else if (#quest_status == 1) { /* check */ }
else if (#quest_status == 2) { /* already complete */ }
```

### Pattern 2: Numbered Stages (0, 1, 2, 3..., 99)

```javascript
// 0  = Not started
// 1  = Stage 1
// 2  = Stage 2
// 3  = Stage 3
// ...
// 99 = Complete

switch (#quest_step) {
case 0: /* start */ break;
case 1: /* stage 1 */ break;
case 2: /* stage 2 */ break;
case 99: /* complete */ break;
}
```

### Pattern 3: Bits/Flags

```javascript
// Use bits for parallel sub-objectives
// Bit 0: Killed boss
// Bit 1: Collected item
// Bit 2: Talked to NPC

if (#quest_flags & 1) { /* boss killed */ }
if (#quest_flags & 2) { /* item collected */ }
if (#quest_flags & 4) { /* NPC talked */ }

// All complete = 7 (1+2+4)
if (#quest_flags == 7) { /* all complete! */ }
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Using Temporary Variable

```javascript
// ✗ PROBLEM:
@quest_status = 1;  // Disappears on logout!
// Player loses progress
```

```javascript
// ✓ CORRECT:
#quest_status = 1;  // Saves to SQL
```

---

### Error 2: Reusing Variable for Multiple Quests

```javascript
// ✗ PROBLEM:
#quest_status = 1;  // Quest A
#quest_status = 2;  // Quest B overwrites!
```

```javascript
// ✓ CORRECT:
#quest_a_status = 1;
#quest_b_status = 2;
```

---

### Error 3: Not Validating Value

```javascript
// ✗ PROBLEM:
if (#quest_status == 1) { }
// What if corrupted and equals 999?
```

```javascript
// ✓ CORRECT:
if (#quest_status < 0 || #quest_status > 99) {
	#quest_status = 0;  // Reset
}
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - Quest with Counter

**Objective:** Quest to collect 30 Jellopy

**Requirements:**
- Status variable (0/1/2)
- Counter not needed (use countitem)
- 3 clear states

---

### Challenge 2: Intermediate - Quest with 5 Stages

**Objective:** Sequential quest with 5 steps

**Requirements:**
- Stages 1-5 numbered
- Each stage has different objective
- Stage 99 = complete

---

### Challenge 3: Advanced - Quest with Bits

**Objective:** Quest with 4 parallel objectives

**Requirements:**
- Use bits (1, 2, 4, 8)
- Objectives can be done in any order
- Complete when all bits set

---

## 📚 Lesson Summary

You learned:

✅ **# = permanent** (ideal for quests)  
✅ Clear and consistent nomenclature  
✅ **State patterns:** simple, stages, bits  
✅ State machine with `switch`  
✅ Progress counters  
✅ Timestamps for timing  
✅ Value validation  
✅ Debug and reset variables  

### Verification Checklist

- [ ] Do I know difference between @ and #?
- [ ] Do I understand clear nomenclature?
- [ ] Can I create state machine?
- [ ] Can I use counters?
- [ ] Do I understand stage pattern?
- [ ] Can I debug variables?

---

## 🔗 Next Steps

**Next Lesson:** [Basic Quest Log - Official System](lesson-03-quest-log.md)

In the next lesson you will learn:
- Official Quest Log system
- setquest, completequest, erasequest
- Integration with client's Alt+U
- Visual progress tracking

**Get ready for:** Using rAthena's native system!

---

**[→ Next Lesson: Quest Log](lesson-03-quest-log.md)**

[← Previous Lesson: Introduction to Quests](lesson-01-introducao-quests.md) | [Back to Module 7](README.md) | [📚 General Index](../README.md)
