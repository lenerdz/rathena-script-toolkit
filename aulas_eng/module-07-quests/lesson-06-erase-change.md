# Lesson 06: erasequest and changequest - Lifecycle Management

## 🎯 Lesson Objective

Master `erasequest` and `changequest` to completely control quest lifecycle: cancel, reset, switch and manage failures.

**Estimated duration:** 1h 45min  
**Level:** Intermediate  
**Prerequisite:** Lessons 01-05 complete

---

## 📖 Why Does This Matter?

Not every quest ends well! Players cancel, fail by time, or choose different paths:

**Without management:**
- ❌ Quests "stuck" in log
- ❌ Impossible to redo
- ❌ No quest chains
- ❌ Frustrating experience

**With professional management:**
- ✅ Clean cancellation
- ✅ Daily/weekly reset
- ✅ Fluid quest chains
- ✅ Retry after failure
- ✅ Multiple paths

### Real World Analogy

```
Without Management:          With Management:
┌────────────────────┐      ┌──────────────────────────┐
│ Task failed        │      │ Task failed?             │
│ → Stuck forever    │  VS  │ → "Retry" or "Cancel"    │
│ → No second chance │      │ → "Switch to another"    │
└────────────────────┘      │ → Total freedom!         │
                            └──────────────────────────┘
```

**erasequest/changequest** = Total control over quests!

---

## 💡 Main Commands

### erasequest - Remove Quest

```javascript
erasequest <quest_id>;

// Removes quest COMPLETELY from log
// Quest returns to status -1 (not started)
// Player can do it again from scratch
```

### changequest - Switch Quest

```javascript
changequest <old_quest>, <new_quest>;

// Switches one quest for another
// Removes old_quest, adds new_quest
// Useful for: chains, variations, progression
```

---

## 📝 erasequest vs completequest

### Comparison Table

| Aspect | erasequest | completequest |
|---------|-----------|---------------|
| **Use** | Cancel/remove | Finish successfully |
| **Effect** | Quest disappears (returns to -1) | Quest stays as complete (2) |
| **Redo?** | Yes, from scratch | No (unless erase) |
| **Daily** | Used in reset | Doesn't reset |

### Visualization

```
FLOW WITH completequest:
════════════════════════
setquest → [Active] → completequest → [Complete] → Can't redo

FLOW WITH erasequest:
═══════════════════
setquest → [Active] → erasequest → [Removed] → Can redo!
```

---

## 🎓 Progressive Examples

### Example 1: Basic - Cancellable Quest

**Objective:** Quest that player can cancel.

```javascript
prontera,150,150,4	script	Cancellable Quest	4_M_BARBER	{
	mes "[Cancellable Quest]";
	
	.@status = checkquest(60500);
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// OFFER QUEST
		// ═══════════════════════════════════════
		
		mes "Quest with cancellation!";
		mes " ";
		mes "^FFD700Objective:^000000";
		mes "• Collect 50 Jellopy";
		mes " ";
		mes "^00FF00Can cancel anytime!^000000";
		next;
		
		if (select("Accept:Decline") == 2) {
			mes "Come back when you want!";
			close;
		}
		
		setquest 60500;
		
		mes "^00FF00Quest accepted!^000000";
		close;
	}
	
	// ═══════════════════════════════════════
	// IN PROGRESS
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		mes "Quest in progress!";
		next;
		
		mes "[Menu]";
		next;
		
		switch (select("View Progress:Turn In:^FF0000Cancel Quest^000000")) {
		case 1:  // View progress
			.@count = countitem(909);
			
			mes "Jellopy: " + .@count + "/50";
			close;
			
		case 2:  // Turn in
			if (countitem(909) < 50) {
				mes "Need 50 Jellopy!";
				mes "You have: " + countitem(909);
				close;
			}
			
			delitem 909, 50;
			getexp 10000, 5000;
			
			completequest 60500;
			
			mes "^00FF00Quest complete!^000000";
			close;
			
		case 3:  // Cancel
			mes "^FF0000Are you SURE?^000000";
			mes "All progress will be lost!";
			next;
			
			if (select("Yes, cancel:No") == 2) {
				mes "Keep going then!";
				close;
			}
			
			// ─────────────────────────────────
			// REMOVE QUEST
			// ─────────────────────────────────
			
			erasequest 60500;
			
			mes "^FF0000Quest cancelled!^000000";
			mes " ";
			mes "Can accept again";
			mes "whenever you want!";
			close;
		}
	}
	
	// ═══════════════════════════════════════
	// COMPLETE
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "Quest already complete!";
		mes "Thank you for your help!";
		close;
	}
}
```

---

### Example 2: Intermediate - Daily Quest with Reset

**Objective:** Daily quest that resets with erasequest.

```javascript
//═══════════════════════════════════════════════════════════
// DAILY QUEST WITH AUTOMATIC RESET
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Daily Resetter	4_F_SISTER	{
	mes "[Daily Quest]";
	
	.@status = checkquest(60501);
	.@time = checkquest(60501, PLAYTIME);
	
	if (.@status == -1) {
		// ═══════════════════════════════════════
		// FIRST TIME
		// ═══════════════════════════════════════
		
		mes "Daily quest available!";
		mes " ";
		mes "^FFD700Objective:^000000";
		mes "• Kill 30 Porings";
		mes " ";
		mes "^0000FFReset: Daily (00:00)^000000";
		next;
		
		if (select("Accept:No") == 2) {
			mes "Come back tomorrow!";
			close;
		}
		
		setquest 60501;
		
		mes "^00FF00Daily quest accepted!^000000";
		close;
	}
	
	// ═══════════════════════════════════════
	// CHECK COOLDOWN
	// ═══════════════════════════════════════
	
	if (.@time == 2) {
		mes "^FF0000Daily already complete today!^000000";
		mes " ";
		mes "Come back tomorrow to do it again!";
		mes " ";
		mes "^808080(Automatic reset at 00:00)^000000";
		close;
	}
	
	// ═══════════════════════════════════════
	// IN PROGRESS
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		mes "How's the daily hunt going?";
		next;
		
		.@hunt = checkquest(60501, HUNTING);
		
		if (.@hunt == 2) {
			// COMPLETE!
			
			mes "^00FF00Perfect!^000000";
			mes "Daily complete!";
			next;
			
			// Reward
			getexp 5000, 2500;
			getitem 512, 10;
			
			// ─────────────────────────────────
			// RESET FOR DAILY COOLDOWN
			// ─────────────────────────────────
			
			erasequest 60501;   // Remove current
			setquest 60501;     // Add with cooldown
			
			mes "^00FF00Rewards received!^000000";
			mes " ";
			mes "Come back ^0000FFtomorrow^000000 to";
			mes "do it again!";
			
			announce "━━ Daily Quest complete! ━━", bc_self | bc_green;
			
		} else {
			mes "Keep hunting!";
			mes " ";
			mes "Progress: See in Alt+U";
			next;
			
			mes "[Cancel Daily?]";
			mes "Want to cancel the daily?";
			next;
			
			if (select("No:Yes, cancel") == 2) {
				erasequest 60501;
				
				mes "^FF0000Daily cancelled!^000000";
				mes "Can redo later.";
			}
		}
		
		close;
	}
	
	// ═══════════════════════════════════════
	// COMPLETE
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "Daily already complete!";
		mes "Come back tomorrow!";
		close;
	}
}
```

---

## 🔍 Line-by-Line Analysis (Daily Reset)

```javascript
erasequest 60501;
setquest 60501;
```
**→** **DAILY PATTERN:** Erase + Set  
**→** Remove current quest  
**→** Add again WITH cooldown  
**→** Cooldown defined in quest_db.yml (TimeLimit)

---

### Example 3: Advanced - Quest Chain with changequest

**Objective:** Fluid chain switching between quests.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST CHAIN WITH changequest (IDs: 60510, 60511, 60512)
//═══════════════════════════════════════════════════════════

prontera,160,150,4	script	Chain Master	4_M_SAGE_C	{
	mes "[Chain Master]";
	
	// ═══════════════════════════════════════
	// CHECK WHICH QUEST IS ACTIVE
	// ═══════════════════════════════════════
	
	.@q1 = checkquest(60510);
	.@q2 = checkquest(60511);
	.@q3 = checkquest(60512);
	
	// ═══════════════════════════════════════
	// QUEST 1: START
	// ═══════════════════════════════════════
	
	if (.@q1 == -1) {
		mes "^0000FF【 Chapter 1 of 3 】^000000";
		mes " ";
		mes "Kill 10 Porings!";
		next;
		
		if (select("Accept:Decline") == 2) {
			mes "Come back later!";
			close;
		}
		
		setquest 60510;
		
		mes "^00FF00Chapter 1 started!^000000";
		close;
	}
	
	if (.@q1 == 0 || .@q1 == 1) {
		.@hunt = checkquest(60510, HUNTING);
		
		if (.@hunt == 2) {
			mes "^0000FF【 Chapter 1 】^000000";
			mes "^00FF00Complete!^000000";
			next;
			
			getexp 5000, 2500;
			
			// ─────────────────────────────────
			// CHANGE TO NEXT QUEST
			// ─────────────────────────────────
			
			changequest 60510, 60511;
			
			mes "^00FF00Chapter 2 unlocked!^000000";
			mes " ";
			mes "Next objective:";
			mes "• Collect 30 Jellopy";
			
		} else {
			mes "Continue on Chapter 1!";
			mes "Kill 10 Porings!";
		}
		
		close;
	}
	
	// ═══════════════════════════════════════
	// QUEST 2: COLLECTION
	// ═══════════════════════════════════════
	
	if (.@q2 == 0 || .@q2 == 1) {
		mes "^0000FF【 Chapter 2 of 3 】^000000";
		mes " ";
		mes "Collect 30 Jellopy!";
		next;
		
		.@count = countitem(909);
		
		if (.@count < 30) {
			mes "Jellopy: " + .@count + "/30";
			mes "Keep collecting!";
			close;
		}
		
		delitem 909, 30;
		getexp 10000, 5000;
		
		// ─────────────────────────────────
		// CHANGE TO FINAL QUEST
		// ─────────────────────────────────
		
		changequest 60511, 60512;
		
		mes "^00FF00Chapter 2 complete!^000000";
		mes " ";
		mes "^FF0000Final chapter unlocked!^000000";
		close;
	}
	
	// ═══════════════════════════════════════
	// QUEST 3: FINAL WITH CHOICE
	// ═══════════════════════════════════════
	
	if (.@q3 == 0 || .@q3 == 1) {
		mes "^FF0000【 Chapter 3 (FINAL) 】^000000";
		mes " ";
		mes "Choose your path!";
		mes " ";
		mes "^0000FFA. Warrior Path^000000";
		mes "   • Kill 50 monsters";
		mes "   • Reward: Sword";
		mes " ";
		mes "^00FF00B. Sage Path^000000";
		mes "   • Collect 100 items";
		mes "   • Reward: Staff";
		next;
		
		mes "[Final Choice]";
		mes "Which path to follow?";
		
		.@choice = select("Warrior:Sage");
		
		if (.@choice == 1) {
			// Warrior Path
			mes "^0000FFWarrior Path chosen!^000000";
			next;
			
			// Check if killed 50 mobs (manual)
			if (@quest_chain_warrior_kills < 50) {
				mes "Kill 50 monsters!";
				mes "Killed: " + @quest_chain_warrior_kills + "/50";
				close;
			}
			
			// Warrior Reward
			getexp 50000, 25000;
			getitem 1101, 1;  // Sword
			
			completequest 60512;
			@quest_chain_warrior_kills = 0;
			
			mes "^FF0000WARRIOR PATH COMPLETE!^000000";
			
		} else {
			// Sage Path
			mes "^00FF00Sage Path chosen!^000000";
			next;
			
			if (countitem(909) < 100) {
				mes "Collect 100 items!";
				mes "Jellopy: " + countitem(909) + "/100";
				close;
			}
			
			// Sage Reward
			delitem 909, 100;
			getexp 50000, 25000;
			getitem 1601, 1;  // Staff
			
			completequest 60512;
			
			mes "^00FF00SAGE PATH COMPLETE!^000000";
		}
		
		announce "━━ Quest Chain complete! ━━", bc_self | bc_blue;
		
		close;
	}
	
	// ═══════════════════════════════════════
	// ALREADY COMPLETE
	// ═══════════════════════════════════════
	
	if (.@q3 == 2) {
		mes "^00FF00Quest Chain complete!^000000";
		mes "Congratulations on your chosen path!";
		close;
	}
	
	// Fallback
	mes "No quest available!";
	close;
}

// Tracker for warrior path
-	script	ChainWarriorTracker	-1,{
end;

OnNPCKillEvent:
	if (checkquest(60512) == 1) {
		@quest_chain_warrior_kills++;
		
		if (@quest_chain_warrior_kills <= 50) {
			dispbottom "Warrior Path: " + @quest_chain_warrior_kills + "/50";
		}
		
		if (@quest_chain_warrior_kills >= 50) {
			announce "Hunt objective complete! Return to NPC!", bc_self | bc_blue;
		}
	}
	
	end;
}
```

---

## 🎯 Common Use Cases

### Case 1: Quest Failed by Time

```javascript
.@time = checkquest(60500, PLAYTIME);

if (.@time == 1) {
	// Time expired!
	mes "^FF0000Time's up!^000000";
	mes "Quest failed!";
	next;
	
	mes "Want to try again?";
	
	if (select("Yes:No") == 1) {
		erasequest 60500;
		setquest 60500;  // Restart
		
		mes "New attempt started!";
	} else {
		erasequest 60500;
		
		mes "Quest cancelled!";
	}
}
```

### Case 2: Switch Paths

```javascript
// Player wants to change from warrior to mage
if (checkquest(60510) == 1) {  // Warrior quest active
	mes "Want to change to mage path?";
	
	if (select("Yes:No") == 1) {
		erasequest 60510;
		setquest 60520;  // Mage quest
		
		mes "Changed paths!";
	}
}
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Using erasequest Without Confirmation

```javascript
// ✗ PROBLEM:
erasequest 60500;  // Without asking!
```

```javascript
// ✓ CORRECT:
mes "Are you sure?";
if (select("Yes:No") == 1) {
	erasequest 60500;
}
```

---

### Error 2: Confusing Uses

```javascript
// ✗ PROBLEM:
completequest 60501;  // Daily doesn't reset!
```

```javascript
// ✓ CORRECT (Daily):
erasequest 60501;
setquest 60501;  // Reset with cooldown
```

---

### Error 3: changequest to Incompatible Quest

```javascript
// ✗ PROBLEM:
changequest 60500, 999999;  // Quest doesn't exist!
```

```javascript
// ✓ CORRECT:
if (checkquest(60500) == 1) {
	changequest 60500, 60501;  // Valid quest
}
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - Quest with Cancellation

**Objective:** Quest that can be cancelled

**Requirements:**
- Cancel button
- Confirmation
- Can redo after cancel

---

### Challenge 2: Intermediate - Weekly Quest

**Objective:** Quest that resets every week

**Requirements:**
- Reset with erasequest + setquest
- Check day of week
- Cooldown until next week

---

### Challenge 3: Advanced - Quest with 3 Paths

**Objective:** Chain with 3 paths using changequest

**Requirements:**
- Common initial quest
- changequest to 3 different quests
- Each path with unique reward
- Can't go back

---

## 📚 Lesson Summary

You learned:

✅ **erasequest** - removes quest totally  
✅ **changequest** - switches quests  
✅ Difference between erase and complete  
✅ Daily reset pattern: erase + set  
✅ Quest chains with changequest  
✅ Clean cancellation  
✅ Retry after failure  
✅ Multiple paths  

### Verification Checklist

- [ ] Do I know when to use erasequest?
- [ ] Do I understand difference vs completequest?
- [ ] Can I do daily reset?
- [ ] Can I use changequest for chains?
- [ ] Do I remember to confirm cancellation?

---

## 🔗 Next Steps

**Next Lesson:** [Quest Objectives - Multiple Objectives](lesson-07-objectives.md)

In the next lesson you will learn:
- Quests with multiple objectives
- Optional objectives (bonus)
- Sequential objectives
- Parallel objectives
- Conditional objectives

**Get ready for:** Creating truly complex quests!

---

**[→ Next Lesson: Quest Objectives](lesson-07-objectives.md)**

[← Previous Lesson: Advanced checkquest](lesson-05-checkquest.md) | [Back to Module 7](README.md) | [📚 General Index](../README.md)
