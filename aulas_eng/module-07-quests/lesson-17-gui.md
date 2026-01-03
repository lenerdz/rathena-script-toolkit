# Lesson 17: Quest GUI - Advanced Interfaces and Menus

## 🎯 Lesson Objective

Master creating graphical interfaces and advanced menus for professional quest systems with intuitive navigation.

**Estimated duration:** 2h  
**Level:** Advanced  
**Prerequisite:** Lessons 01-16 complete

---

## 📖 Why Does This Matter?

Professional GUI is the difference between **frustrating experience** and **fluid experience**!

**Amateur GUI:**
- ⚠️ Confusing menus
- ⚠️ Difficult navigation
- ⚠️ Hidden information
- ⚠️ Players give up

**Professional GUI:**
- ✅ Intuitive navigation
- ✅ Clear information
- ✅ Useful filters
- ✅ Polished experience
- ✅ Engaged players!

### Real World Analogy

```
AMATEUR GUI:                 PROFESSIONAL GUI:
┌────────────────────┐      ┌──────────────────────────┐
│ [List of 50        │      │ 📋 Main Menu             │
│  quests no order]  │  VS  │ ├─ 🗡️ Hunting (10)       │
│                    │      │ ├─ 📦 Collection (5)     │
│ Confusing!         │      │ ├─ ⏱️ Timed (3)          │
└────────────────────┘      │ └─ 👥 Party (2)          │
                            │ → ORGANIZED!             │
                            └──────────────────────────┘
```

**GUI** = First impression and usability!

---

## 💡 Professional GUI Elements

```
MENU COMPONENTS:
════════════════════

1. MAIN MENU
   → Central hub
   → Clear categories
   → Simple navigation

2. SUB-MENUS
   → Logical grouping
   → Useful filters
   → Breadcrumb navigation

3. FILTERS
   → By type (hunt/collect/timed)
   → By status (available/progress/complete)
   → By difficulty (easy/medium/hard)

4. VISUAL FEEDBACK
   → Colors (available/progress/complete)
   → Icons (emoji/symbols)
   → Progress bars

5. NAVIGATION
   → "Back" always present
   → Shortcuts for common actions
   → Menu loop (while)
```

---

## 🎓 Progressive Examples

### Example 1: Intermediate - Quest Menu with Categories

**Objective:** Menu organized by categories.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST MENU SYSTEM (IDs: 61700-61720)
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Quest Menu	4_M_SAGE_C	{
	mes "[Quest Menu]";
	mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
	mes "^FF0000   QUEST CENTER   ^000000";
	mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
	next;
	
	while (1) {
		mes "[Main Menu]";
		mes "Choose a category:";
		next;
		
		switch (select("🗡️ Hunting Quests:📦 Collection Quests:⏱️ Timed Quests:👥 Party Quests:🏆 Achievements:❌ Exit")) {
			case 1:
				callsub(L_HuntingQuests);
				break;
			case 2:
				callsub(L_CollectionQuests);
				break;
			case 3:
				callsub(L_TimedQuests);
				break;
			case 4:
				callsub(L_PartyQuests);
				break;
			case 5:
				callsub(L_Achievements);
				break;
			case 6:
				mes "[Quest Menu]";
				mes "See you later!";
				close;
		}
	}
	end;
	
	// ═══════════════════════════════════════
	// SUB-MENU: HUNTING QUESTS
	// ═══════════════════════════════════════
	
L_HuntingQuests:
	while (1) {
		mes "[🗡️ Hunting Quests]";
		mes " ";
		
		// Build menu dynamically
		.@menu$ = "";
		.@available = 0;
		.@progress = 0;
		.@complete = 0;
		
		// Quest 1
		.@s1 = checkquest(61700);
		if (.@s1 == -1) {
			.@menu$ += "^00FF00[Available]^000000 Easy - 10 Porings:";
			.@available++;
		} else if (.@s1 == 1 || .@s1 == 0) {
			.@menu$ += "^FFFF00[Progress]^000000 Easy - 10 Porings:";
			.@progress++;
		} else {
			.@menu$ += "^808080[Complete]^000000 Easy - 10 Porings:";
			.@complete++;
		}
		
		// Quest 2
		.@s2 = checkquest(61701);
		if (.@s2 == -1) {
			.@menu$ += "^00FF00[Available]^000000 Medium - 30 Drops:";
			.@available++;
		} else if (.@s2 == 1 || .@s2 == 0) {
			.@menu$ += "^FFFF00[Progress]^000000 Medium - 30 Drops:";
			.@progress++;
		} else {
			.@menu$ += "^808080[Complete]^000000 Medium - 30 Drops:";
			.@complete++;
		}
		
		// Quest 3
		.@s3 = checkquest(61702);
		if (.@s3 == -1) {
			.@menu$ += "^00FF00[Available]^000000 Hard - 100 Mix:";
			.@available++;
		} else if (.@s3 == 1 || .@s3 == 0) {
			.@menu$ += "^FFFF00[Progress]^000000 Hard - 100 Mix:";
			.@progress++;
		} else {
			.@menu$ += "^808080[Complete]^000000 Hard - 100 Mix:";
			.@complete++;
		}
		
		.@menu$ += "━━━━━━━━━━━━━━━━━━━━:";
		.@menu$ += "◀ Back";
		
		// Show counters
		mes "Available: ^00FF00" + .@available + "^000000";
		mes "In Progress: ^FFFF00" + .@progress + "^000000";
		mes "Complete: ^808080" + .@complete + "^000000";
		mes " ";
		next;
		
		.@choice = select(.@menu$);
		
		if (.@choice == 4) {
			return;
		} else if (.@choice == 5) {
			return;
		}
		
		// Process choice
		.@quest_id = 61700 + .@choice - 1;
		callsub(L_HandleQuest, .@quest_id);
	}
	return;
	
	// ═══════════════════════════════════════
	// QUEST HANDLER
	// ═══════════════════════════════════════
	
L_HandleQuest:
	.@quest_id = getarg(0);
	.@status = checkquest(.@quest_id);
	
	mes "[Quest " + .@quest_id + "]";
	mes " ";
	
	if (.@status == -1) {
		mes "^00FF00Quest available!^000000";
		mes " ";
		mes "Accept this quest?";
		next;
		
		if (select("Accept:Cancel") == 2) {
			return;
		}
		
		setquest .@quest_id;
		
		mes "^00FF00Quest accepted!^000000";
		announce "━━ New quest accepted! ━━", bc_self | bc_blue;
		next;
		
	} else if (.@status == 1 || .@status == 0) {
		.@hunt = checkquest(.@quest_id, HUNTING);
		
		if (.@hunt == 2) {
			mes "^00FF00Objective complete!^000000";
			
			getexp 10000, 5000;
			getitem 512, 10;
			
			completequest .@quest_id;
			
			mes "Rewards received!";
			announce "━━ Quest complete! ━━", bc_self | bc_green;
			next;
			
		} else {
			mes "Quest in progress!";
			mes "Keep hunting!";
			next;
		}
		
	} else if (.@status == 2) {
		mes "^808080Quest already complete!^000000";
		next;
	}
	
	return;
	
	// ═══════════════════════════════════════
	// OTHER SUB-MENUS (PLACEHOLDER)
	// ═══════════════════════════════════════
	
L_CollectionQuests:
	mes "[📦 Collection Quests]";
	mes "Coming soon!";
	next;
	return;
	
L_TimedQuests:
	mes "[⏱️ Timed Quests]";
	mes "Coming soon!";
	next;
	return;
	
L_PartyQuests:
	mes "[👥 Party Quests]";
	mes "Coming soon!";
	next;
	return;
	
L_Achievements:
	mes "[🏆 Achievements]";
	mes "Coming soon!";
	next;
	return;
}
```

---

## 📚 Lesson Summary

You learned:

✅ Menus with **while(1)** loop  
✅ **select** with colors and icons  
✅ Quest categorization  
✅ **callsub** for sub-menus  
✅ Dynamic menu with counters  
✅ Navigation with "Back"  
✅ Filters by status  
✅ Professional GUI  

### Verification Checklist

- [ ] Can I create main menu?
- [ ] Do I understand callsub for sub-menus?
- [ ] Can I make dynamic menu?
- [ ] Do I use appropriate colors?
- [ ] Intuitive navigation?

---

## 🔗 Next Steps

**Next Lesson:** [Testing and Debug - Quest Testing](lesson-18-testing.md)

In the next lesson you will learn:
- Debug tools
- Test NPC for GMs
- Simulate progress
- Check states
- Testing best practices

**Get ready for:** Testing like a professional!

---

**[→ Next Lesson: Testing and Debug](lesson-18-testing.md)**

[← Previous Lesson: Notifications](lesson-16-notifications.md) | [Back to Module 7](README.md) | [📚 General Index](../README.md)
