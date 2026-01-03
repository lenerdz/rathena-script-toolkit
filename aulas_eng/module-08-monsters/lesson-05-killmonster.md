# Lesson 05: killmonster - Controlled Monster Cleanup

## 🎯 Lesson Objective

Master `killmonster` and `killmonsterall` for controlled monster cleanup, ensuring smooth event transitions and total population control.

**Estimated duration:** 1h 30min  
**Level:** Intermediate  
**Prerequisite:** Lessons 01-04 complete

---

## 📖 Why Does This Matter?

**Monster cleanup** = **Event control** and **Transitions**!

**Without cleanup:**
- ❌ Mobs from previous events
- ❌ Conflicts between systems
- ❌ Poor performance
- ❌ **Total chaos!**

**With controlled cleanup:**
- ✅ Clean transitions
- ✅ Isolated events
- ✅ Optimized performance
- ✅ **Professional control!**

### Real World Analogy

```
THEATER STAGE:             RO SERVER:
┌──────────────────┐       ┌───────────────────────┐
│ Act 1 ends       │       │ Event 1 ends          │
│ ↓                │  ←→   │ ↓                     │
│ Clear stage      │       │ killmonster           │
│ ↓                │       │ ↓                     │
│ Act 2 begins     │       │ Event 2 begins        │
└──────────────────┘       └───────────────────────┘
```

**killmonster** = Change scenery between acts!

---

## 💡 Cleanup Commands

### Syntax

```javascript
// 1. Kill mobs with specific label
killmonster "map", "NPC::Label";

// 2. Kill all mobs on map
killmonsterall "map";

// 3. Kill all mobs on ALL maps
killmonsterall;
```

### Important Differences

```
COMPARISON:
═══════════

killmonster:
• Specific map
• Specific label
• Surgical

killmonsterall "map":
• Specific map
• ALL mobs
• Blunt

killmonsterall:
• ALL maps
• ALL mobs
• NUCLEAR!
```

---

## 🎓 Progressive Examples

### Example 1: Basic - Simple Cleanup

**Objective:** NPC that cleans map.

```javascript
//═══════════════════════════════════════════════════════════
// MONSTER CLEANER
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Monster Cleaner	4_M_SAGE_C	{
	// ═══════════════════════════════════════
	// GM RESTRICTION
	// ═══════════════════════════════════════
	
	if (getgmlevel() < 90) {
		mes "[System]";
		mes "^FF0000Access restricted to GMs!^000000";
		close;
	}
	
	mes "[Monster Cleaner]";
	mes "Clean monsters from Prontera?";
	next;
	
	// ═══════════════════════════════════════
	// CHECK POPULATION
	// ═══════════════════════════════════════
	
	.@count = mobcount("prontera", "All");
	
	mes "Monsters in Prontera:";
	mes "^FF0000" + .@count + "^000000";
	next;
	
	if (.@count == 0) {
		mes "No monsters to clean!";
		close;
	}
	
	mes "Eliminate all?";
	next;
	
	if (select("Yes, eliminate:Cancel") == 2) {
		mes "Operation cancelled!";
		close;
	}
	
	// ═══════════════════════════════════════
	// CLEANUP
	// ═══════════════════════════════════════
	
	mes "Cleaning...";
	close2;
	
	killmonsterall "prontera";
	
	announce "━━ " + .@count + " monsters eliminated from Prontera! ━━", bc_map | bc_blue;
	
	end;
}
```

---

## 🔍 Line by Line Analysis

```javascript
.@count = mobcount("prontera", "All");
```
**→** Count BEFORE cleaning  
**→** For accurate feedback  
**→** **BEST PRACTICE:** Always count first

```javascript
killmonsterall "prontera";
```
**→** **CAUTION:** Removes ALL mobs  
**→** Doesn't discriminate (events, spawns, etc.)  
**→** Use with caution!

```javascript
announce "━━ " + .@count + " monsters eliminated! ━━", bc_map | bc_blue;
```
**→** Important visual feedback  
**→** Players know what happened  
**→** Professional transparency

---

### Example 2: Intermediate - Selective Cleanup by Event

**Objective:** Clean only mobs from specific event.

```javascript
//═══════════════════════════════════════════════════════════
// EVENT MOB CLEANER
//═══════════════════════════════════════════════════════════

-	script	EventCleaner	-1,{
end;

OnSpawnEvent:
	// ═══════════════════════════════════════
	// SPAWN EVENT MOBS
	// ═══════════════════════════════════════
	
	announce "━━ Event started! ━━", bc_all | bc_blue;
	
	monster "prontera", 0, 0, "Event Mob", 1002, 30, "EventCleaner::OnEventMobDead";
	
	.event_active = 1;
	.event_kills = 0;
	.event_spawned = 30;
	
	end;

OnEventMobDead:
	// ═══════════════════════════════════════
	// DEATH TRACKING
	// ═══════════════════════════════════════
	
	.event_kills++;
	
	if (.event_kills >= .event_spawned) {
		announce "━━ Event complete! ━━", bc_all | bc_green;
		.event_active = 0;
	}
	
	end;

OnCleanEvent:
	// ═══════════════════════════════════════
	// CLEAN ONLY EVENT MOBS
	// ═══════════════════════════════════════
	
	if (!.event_active) {
		announce "No active event!", bc_all;
		end;
	}
	
	.@remaining = mobcount("prontera", "EventCleaner::OnEventMobDead");
	
	if (.@remaining == 0) {
		announce "No event mobs to clean!", bc_all;
		end;
	}
	
	// Clean only mobs with this label
	killmonster "prontera", "EventCleaner::OnEventMobDead";
	
	announce "━━ Event cancelled! ━━", bc_all | bc_red;
	announce "━━ " + .@remaining + " event mobs eliminated! ━━", bc_all | bc_blue;
	
	.event_active = 0;
	
	end;
}

// NPC to manage event
prontera,155,150,4	script	Event Manager	4_F_SISTER	{
	if (getgmlevel() < 90) {
		mes "Access restricted!";
		close;
	}
	
	mes "[Event Manager]";
	next;
	
	switch (select("Start Event:Cancel Event:Status:Exit")) {
		case 1:
			mes "Starting event...";
			close2;
			donpcevent "EventCleaner::OnSpawnEvent";
			end;
			
		case 2:
			mes "Cancelling event...";
			close2;
			donpcevent "EventCleaner::OnCleanEvent";
			end;
			
		case 3:
			mes "Event Status:";
			mes "━━━━━━━━━━━━━━━━━━━━";
			
			if (getvariableofnpc(.event_active, "EventCleaner")) {
				mes "Status: ^00FF00ACTIVE^000000";
				
				.@kills = getvariableofnpc(.event_kills, "EventCleaner");
				.@total = getvariableofnpc(.event_spawned, "EventCleaner");
				.@remaining = mobcount("prontera", "EventCleaner::OnEventMobDead");
				
				mes "Killed: " + .@kills + "/" + .@total;
				mes "Alive: " + .@remaining;
			} else {
				mes "Status: ^FF0000INACTIVE^000000";
			}
			
			next;
			break;
			
		case 4:
			mes "See you later!";
			close;
	}
	
	close;
}
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Cleaning Without Checking

```javascript
// ✗ PROBLEM:
killmonsterall "prontera";
// Cleans EVERYTHING = can break other systems!
```

```javascript
// ✓ CORRECT:
// Option 1: Use specific label
killmonster "prontera", "MyEvent::OnMobDead";

// Option 2: Check first
.@count = mobcount("prontera", "All");
if (.@count > 0) {
	// Confirm with GM before
	killmonsterall "prontera";
}
```

---

### Error 2: Wrong Label

```javascript
// ✗ PROBLEM:
killmonster "prontera", "OnMobDead";
// Missing "NPC::" = doesn't work!
```

```javascript
// ✓ CORRECT:
killmonster "prontera", "MyScript::OnMobDead";
// Complete label
```

---

### Error 3: No Feedback

```javascript
// ✗ PROBLEM:
killmonsterall "prontera";
// Players don't know what happened!
```

```javascript
// ✓ CORRECT:
.@count = mobcount("prontera", "All");
killmonsterall "prontera";
announce .@count + " mobs eliminated!", bc_map;
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - GM Cleaner

**Objective:** GM NPC for cleanup

**Requirements:**
- Restriction level 90+
- Show count before
- Confirmation
- Feedback after cleaning

---

### Challenge 2: Intermediate - Event Toggle

**Objective:** Event on/off system

**Requirements:**
- Event spawn
- Selective cleanup
- Event status
- Kill tracking

---

### Challenge 3: Advanced - Auto-Clean System

**Objective:** Automatic cleanup

**Requirements:**
- Check population every 5min
- Clean if > 200 mobs
- Log cleanups
- announce when cleaning

---

## 📚 Lesson Summary

You learned:

✅ **killmonster** - selective cleanup (by label)  
✅ **killmonsterall** - total cleanup  
✅ **mobcount before** - count first  
✅ **Feedback** - transparency  
✅ **Transitions** between events  
✅ **Responsible use** of cleanup  

### Verification Checklist

- [ ] Can I use killmonster?
- [ ] Do I understand difference killmonster vs killmonsterall?
- [ ] Do I count before cleaning?
- [ ] Is feedback implemented?
- [ ] Responsible use?

---

## 🔗 Next Steps

**Next Lesson:** [OnMyMobDead - Event Labels](lesson-06-onmymobdead.md)

In the next lesson you will learn:
- Event labels on mobs
- Individual tracking
- Rewards per death
- Basic boss mechanics

**Get ready for:** Advanced death events!

---

**[→ Next Lesson: OnMyMobDead](lesson-06-onmymobdead.md)**

[← Previous Lesson: Time-based Spawn](lesson-04-spawn-tempo.md) | [Back to Module 8](README.md) | [📚 General Index](../README.md)
