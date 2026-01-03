# Lesson 04: questinfo - Visual Indicators on NPCs

## 🎯 Lesson Objective

Master the `questinfo` command to create dynamic visual indicators above NPCs, drastically improving player experience.

**Estimated duration:** 1h 45min  
**Level:** Intermediate  
**Prerequisite:** Lesson 03 (Quest Log) complete

---

## 📖 Why Does This Matter?

Visual indicators are **quest discovery**! They transform searching into intuition:

**Without indicators:**
- ❌ Player has to click all NPCs
- ❌ Doesn't know who has quest
- ❌ Wastes time searching
- ❌ Frustrating and tedious

**With professional indicators:**
- ✅ Icon shows quest available (!)
- ✅ Player sees from afar
- ✅ Intuitive navigation
- ✅ Experience like AAA MMO!

### Real World Analogy

```
WITHOUT INDICATORS:          WITH INDICATORS:
┌────────────────────┐      ┌──────────────────────────┐
│ Stores without sign│      │ Stores with signs        │
│ • Have to enter    │  VS  │ • See from afar what it is│
│   all of them      │      │ • Know if it's open      │
│ • Waste time       │      │ • Efficient navigation   │
└────────────────────┘      └──────────────────────────┘
```

**questinfo** = Bright signs above NPCs!

---

## 💡 Syntax and Icon Types

### Basic Syntax

```javascript
questinfo <quest_id>, <icon_type>;

// Shows icon above NPC in client
```

### Available Icon Types

```
QUEST SYSTEM ICONS:
═══════════════════════

QTYPE_QUEST        → ! yellow (normal quest available)
QTYPE_QUEST2       → ? yellow (normal quest in progress)

QTYPE_JOB          → ! green (job quest available)
QTYPE_JOB2         → ? green (job quest in progress)

QTYPE_EVENT        → ! orange (event available)
QTYPE_EVENT2       → ? orange (event in progress)

QTYPE_DAILYQUEST   → ! blue (daily quest)

QTYPE_CLICKME      → ... (click here)
QTYPE_NONE         → (no icon)
```

### Icon Visuals

```
     !                ?              !              ?
   yellow           yellow         green          green
  ┌─────┐         ┌─────┐        ┌─────┐        ┌─────┐
  │ NPC │         │ NPC │        │ NPC │        │ NPC │
  └─────┘         └─────┘        └─────┘        └─────┘
QTYPE_QUEST    QTYPE_QUEST2   QTYPE_JOB     QTYPE_JOB2

     !                              !
   orange                         blue
  ┌─────┐                       ┌─────┐
  │ NPC │                       │ NPC │
  └─────┘                       └─────┘
QTYPE_EVENT                 QTYPE_DAILYQUEST
```

---

## 🎓 Progressive Examples

### Example 1: Basic - Simple Indicator

**Objective:** Icon that appears when quest available.

```javascript
prontera,150,150,4	script	Simple Quest	4_M_BARBER	{
	// ═══════════════════════════════════════
	// SHOW INDICATOR
	// ═══════════════════════════════════════
	
	.@status = checkquest(60000);
	
	if (.@status == -1 || .@status == 0) {
		// Quest available - show !
		questinfo 60000, QTYPE_QUEST;
	}
	
	// ═══════════════════════════════════════
	// NPC LOGIC
	// ═══════════════════════════════════════
	
	mes "[Simple Quest]";
	
	if (.@status == -1) {
		mes "Want a quest?";
		next;
		
		if (select("Yes:No") == 2) {
			mes "Come back later!";
			close;
		}
		
		setquest 60000;
		questinfo_refresh;  // Update icon
		
		mes "Quest accepted!";
		close;
		
	} else if (.@status == 1) {
		mes "Complete the quest!";
		close;
		
	} else if (.@status == 2) {
		mes "Quest complete!";
		close;
	}
}
```

---

### Example 2: Intermediate - Dynamic Indicators

**Objective:** Icon changes according to status (! → ?).

```javascript
//═══════════════════════════════════════════════════════════
// QUEST WITH DYNAMIC INDICATORS
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Dynamic Quest	4_F_SISTER	{
	// ═══════════════════════════════════════
	// DYNAMIC INDICATOR
	// ═══════════════════════════════════════
	
	.@status = checkquest(60001);
	
	if (.@status == -1 || .@status == 0) {
		// Quest available → ! yellow
		questinfo 60001, QTYPE_QUEST;
		
	} else if (.@status == 1) {
		// Quest in progress → ? yellow
		questinfo 60001, QTYPE_QUEST2;
	}
	// If complete (2), show nothing
	
	// ═══════════════════════════════════════
	// NPC LOGIC
	// ═══════════════════════════════════════
	
	mes "[Dynamic Quest]";
	
	if (.@status == -1) {
		mes "Quest available!";
		mes "(See the ! above me)";
		next;
		
		if (select("Accept:No") == 2) {
			mes "Come back later!";
			close;
		}
		
		setquest 60001;
		questinfo_refresh;
		
		mes "Quest accepted!";
		mes "(Now see the ? above me)";
		close;
		
	} else if (.@status == 1) {
		mes "Complete the quest!";
		mes "(? indicates in progress)";
		next;
		
		.@hunt = checkquest(60001, HUNTING);
		
		if (.@hunt == 2) {
			getexp 10000, 5000;
			completequest 60001;
			questinfo_refresh;
			
			mes "Quest complete!";
			mes "(Icon disappeared)";
		} else {
			mes "Keep going!";
		}
		
		close;
		
	} else if (.@status == 2) {
		mes "Quest complete!";
		close;
	}
}
```

---

### Example 3: Advanced - Multi-Icon System with Requirements

**Objective:** NPCs with multiple icon types and validations.

```javascript
//═══════════════════════════════════════════════════════════
// NPC WITH MULTIPLE QUESTS AND ICONS
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Multi Quest NPC	4_M_SAGE_C	{
	// ═══════════════════════════════════════
	// INDICATORS WITH VALIDATION
	// ═══════════════════════════════════════
	
	// QUEST 1: Level Quest (normal)
	if (BaseLevel >= 30) {
		.@q1 = checkquest(60010);
		
		if (.@q1 == -1 || .@q1 == 0) {
			questinfo 60010, QTYPE_QUEST;
		} else if (.@q1 == 1) {
			questinfo 60010, QTYPE_QUEST2;
		}
	}
	
	// QUEST 2: Job Quest (green)
	if (Class == Job_Swordman && BaseLevel >= 40) {
		.@q2 = checkquest(60011);
		
		if (.@q2 == -1 || .@q2 == 0) {
			questinfo 60011, QTYPE_JOB;
		} else if (.@q2 == 1) {
			questinfo 60011, QTYPE_JOB2;
		}
	}
	
	// QUEST 3: Daily (blue)
	.@q3 = checkquest(60012, PLAYTIME);
	
	if (.@q3 != 2) {  // Not in cooldown
		questinfo 60012, QTYPE_DAILYQUEST;
	}
	
	// ═══════════════════════════════════════
	// NPC LOGIC
	// ═══════════════════════════════════════
	
	mes "[Multi Quest NPC]";
	mes "I have several quests!";
	next;
	
	mes "[Choose]";
	next;
	
	.@menu$ = "";
	.@opt = 0;
	
	// Build dynamic menu
	if (BaseLevel >= 30) {
		.@menu$ += "Level Quest (30+):";
		.@opt++;
	}
	
	if (Class == Job_Swordman && BaseLevel >= 40) {
		.@menu$ += "Job Quest (Swordman):";
		.@opt++;
	}
	
	.@menu$ += "Daily Quest:Exit";
	
	if (.@opt == 0) {
		mes "You don't meet the";
		mes "requirements for any quest yet.";
		close;
	}
	
	.@choice = select(.@menu$);
	
	// Process choice...
	mes "Quest selected!";
	close;
}
```

---

## 🔍 Line-by-Line Analysis (Indicators)

```javascript
if (BaseLevel >= 30) {
```
**→** **IMPORTANT:** Only show icon if meets requirement  
**→** Don't show ! if player can't do it

```javascript
	.@q1 = checkquest(60010);
	
	if (.@q1 == -1 || .@q1 == 0) {
		questinfo 60010, QTYPE_QUEST;
```
**→** Quest available = icon !  
**→** -1 (never did) or 0 (exists but not active)

```javascript
	} else if (.@q1 == 1) {
		questinfo 60010, QTYPE_QUEST2;
```
**→** Quest in progress = icon ?

```javascript
questinfo_refresh;
```
**→** **CRITICAL:** Update icons after changes  
**→** Without this, icon doesn't update until reload

---

## 🎯 Real Use Cases

### When to Use Each Icon?

✅ **QTYPE_QUEST** (! yellow)
```javascript
// Normal quests and side quests
questinfo 60000, QTYPE_QUEST;
```

✅ **QTYPE_JOB** (! green)
```javascript
// Quests related to class
if (Class == Job_Knight) {
	questinfo 60010, QTYPE_JOB;
}
```

✅ **QTYPE_EVENT** (! orange)
```javascript
// Temporary event quests
if ($event_active) {
	questinfo 60020, QTYPE_EVENT;
}
```

✅ **QTYPE_DAILYQUEST** (! blue)
```javascript
// Daily quests
questinfo 60030, QTYPE_DAILYQUEST;
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Showing Icon Without Validation

```javascript
// ✗ PROBLEM:
questinfo 60000, QTYPE_QUEST;
// Shows for everyone, even those who can't do it
```

```javascript
// ✓ CORRECT:
if (BaseLevel >= 50 && Class == Job_Knight) {
	questinfo 60000, QTYPE_QUEST;
}
```

---

### Error 2: Forgetting questinfo_refresh

```javascript
// ✗ PROBLEM:
setquest 60000;
// Icon doesn't update!
```

```javascript
// ✓ CORRECT:
setquest 60000;
questinfo_refresh;  // Update!
```

---

### Error 3: Multiple Icons on Same NPC

```javascript
// ✗ PROBLEM:
questinfo 60000, QTYPE_QUEST;
questinfo 60001, QTYPE_QUEST;
questinfo 60002, QTYPE_QUEST;
// Client only shows 1!
```

```javascript
// ✓ CORRECT:
// Show only 1 icon at a time
if (.@q1 == -1) {
	questinfo 60000, QTYPE_QUEST;
} else if (.@q1 == 2 && .@q2 == -1) {
	questinfo 60001, QTYPE_QUEST;
}
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - Quest with ! and ?

**Objective:** NPC with changing indicator

**Requirements:**
- ! when available
- ? when in progress
- Nothing when complete

---

### Challenge 2: Intermediate - Visual Quest Chain

**Objective:** 3 sequential quests with indicators

**Requirements:**
- Only show icon for next quest
- ! for available
- ? for progress

---

### Challenge 3: Advanced - Quest Hub

**Objective:** Central NPC with intelligent indicator

**Requirements:**
- Shows ! if any quest available
- Shows ? if any in progress
- Dynamic quest menu

---

## 📚 Lesson Summary

You learned:

✅ **questinfo** - shows icon on NPC  
✅ Icon types: QUEST, JOB, EVENT, DAILY  
✅ **! = available, ? = in progress**  
✅ **questinfo_refresh** - update icons  
✅ Requirement validation before showing  
✅ Dynamic indicators by status  
✅ Better UX with visual feedback  

### Verification Checklist

- [ ] Can I use questinfo?
- [ ] Do I understand difference between ! and ?
- [ ] Can I create dynamic indicators?
- [ ] Do I know when to use each icon type?
- [ ] Do I remember to use questinfo_refresh?

---

## 🔗 Next Steps

**Next Lesson:** [Advanced checkquest - Flags and Tracking](lesson-05-checkquest.md)

In the next lesson you will learn:
- checkquest with detailed HUNTING
- checkquest with advanced PLAYTIME
- Complex quest chains
- Multiple simultaneous checks

**Get ready for:** Completely mastering tracking!

---

**[→ Next Lesson: Advanced checkquest](lesson-05-checkquest.md)**

[← Previous Lesson: Quest Log](lesson-03-quest-log.md) | [Back to Module 7](README.md) | [📚 General Index](../README.md)
