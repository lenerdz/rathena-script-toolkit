# Lesson 05: Advanced checkquest - Complete Mastery

## 🎯 Lesson Objective

Completely master the `checkquest` command with all its flags (HUNTING, PLAYTIME) to create complex tracking and validation systems.

**Estimated duration:** 2h  
**Level:** Intermediate-Advanced  
**Prerequisite:** Lessons 01-04 complete

---

## 📖 Why Does This Matter?

`checkquest` is the **heart of the quest system**! Without it, impossible to have precise tracking:

**Basic checkquest:**
- ✅ Checks if quest exists
- ✅ Checks general status
- ⚠️ But doesn't see details

**checkquest + FLAGS:**
- ✅ Precise kill tracking
- ✅ Expired time verification
- ✅ Daily cooldowns
- ✅ Total control!

### Real World Analogy

```
BASIC checkquest:            checkquest + FLAGS:
┌────────────────────┐      ┌──────────────────────────┐
│ "Task exists?"     │      │ "Task exists?"           │
│ Answer: Yes/No     │  VS  │ + "How many % complete?" │
└────────────────────┘      │ + "Expired?"             │
                            │ + "Cooldown active?"     │
                            └──────────────────────────┘
```

**Flags** = Precise status details!

---

## 💡 Complete Syntax

### Basic Form

```javascript
.@status = checkquest(<quest_id>);

// Returns:
// -1 = Quest not started (never did setquest)
//  0 = Quest active (no objectives or objectives without flag)
//  1 = Quest active (objectives incomplete)
//  2 = Quest complete OR cooldown active
```

### With FLAGS

```javascript
.@status = checkquest(<quest_id>, <FLAG>);

// Available FLAGS:
// HUNTING  - Check kill count
// PLAYTIME - Check elapsed time
```

---

## 📝 Complete Return Table

| Return | No Flag | HUNTING | PLAYTIME |
|---------|----------|---------|----------|
| **-1** | Not started | Not started | Not started |
| **0** | Active (no objective) | Active (no hunt) | Active (time OK) |
| **1** | Active (incomplete) | Hunt incomplete | Time passed |
| **2** | Complete | Hunt complete | Cooldown active |

---

## 🎓 Progressive Examples

### Example 1: Intermediate - Quest with Time Limit

**Objective:** Quest that expires after 1 hour.

```javascript
//═══════════════════════════════════════════════════════════
// QUEST WITH TIME LIMIT (ID: 60020)
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Timed Quest NPC	4_M_BARBER	{
	mes "[Temporal Challenge]";
	
	// ═══════════════════════════════════════
	// CHECK STATUS
	// ═══════════════════════════════════════
	
	.@status = checkquest(60020);
	.@time = checkquest(60020, PLAYTIME);
	
	if (.@status == -1) {
		// ─────────────────────────────────
		// OFFER QUEST
		// ─────────────────────────────────
		
		mes "Quest with time limit!";
		mes " ";
		mes "^FFD700Objective:^000000";
		mes "• Collect 10 Red Potions";
		mes " ";
		mes "^FFFF00LIMIT: 1 hour^000000";
		mes " ";
		mes "^00FF00Reward:^000000";
		mes "• 10,000 EXP";
		mes "• 5,000 Zeny";
		next;
		
		mes "[Challenge]";
		mes "Accept the challenge?";
		
		if (select("Accept:Decline") == 2) {
			mes "Come back when you're ready!";
			close;
		}
		
		setquest 60020;
		
		mes "^00FF00Challenge accepted!^000000";
		mes " ";
		mes "⏰ You have ^FF00001 hour^000000!";
		mes "The timer has started!";
		close;
	}
	
	// ═══════════════════════════════════════
	// IN PROGRESS
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		// ─────────────────────────────────
		// CHECK IF EXPIRED
		// ─────────────────────────────────
		
		if (.@time == 1) {
			mes "^FF0000⏰ TIME'S UP!^000000";
			mes " ";
			mes "You didn't complete the";
			mes "quest in time!";
			next;
			
			mes "[Challenge]";
			mes "Quest ^FF0000FAILED^000000!";
			mes " ";
			mes "Want to try again?";
			next;
			
			if (select("Yes:No") == 1) {
				erasequest 60020;
				setquest 60020;
				
				mes "New challenge started!";
				mes "Good luck this time!";
			} else {
				erasequest 60020;
				mes "Cancelled.";
			}
			
			close;
		}
		
		// ─────────────────────────────────
		// STILL HAVE TIME
		// ─────────────────────────────────
		
		mes "Quest in progress!";
		mes " ";
		mes "⏰ Still have time!";
		mes "(See remaining time in Alt+U)";
		next;
		
		// Check items
		.@potions = countitem(501);
		
		mes "[Progress]";
		mes "Red Potions: " + .@potions + "/10";
		next;
		
		if (.@potions < 10) {
			mes "Need more potions!";
			close;
		}
		
		// COMPLETE!
		mes "^00FF00Objective complete!^000000";
		mes "Turn in?";
		next;
		
		if (select("Yes:No") == 2) {
			mes "Come back when you want!";
			close;
		}
		
		delitem 501, 10;
		getexp 10000, 5000;
		Zeny += 5000;
		
		completequest 60020;
		
		mes "^00FF00CHALLENGE COMPLETE!^000000";
		mes "Within the time limit!";
		
		announce "━━ Temporal Challenge complete! ━━", bc_self | bc_green;
		
		close;
	}
	
	// ═══════════════════════════════════════
	// COMPLETE
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "You already completed";
		mes "this challenge!";
		mes " ";
		mes "Congratulations on the time!";
		close;
	}
}
```

---

### Example 2: Advanced - Quest Chain with Multiple Checks

**Objective:** Chain of 3 quests with complex verifications.

```javascript
//═══════════════════════════════════════════════════════════
// ADVANCED QUEST CHAIN (IDs: 60030, 60031, 60032)
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Chain Master	4_M_SAGE_C	{
	mes "[Chain Master]";
	
	// ═══════════════════════════════════════
	// CHECK ALL QUESTS
	// ═══════════════════════════════════════
	
	.@q1_status = checkquest(60030);
	.@q1_hunt = checkquest(60030, HUNTING);
	
	.@q2_status = checkquest(60031);
	.@q2_hunt = checkquest(60031, HUNTING);
	
	.@q3_status = checkquest(60032);
	.@q3_time = checkquest(60032, PLAYTIME);
	
	// ═══════════════════════════════════════
	// QUEST 1: Kill 10 Porings
	// ═══════════════════════════════════════
	
	if (.@q1_status == -1) {
		mes "^0000FF【 Quest 1 of 3 】^000000";
		mes " ";
		mes "Kill 10 Porings!";
		next;
		
		if (select("Accept:No") == 2) {
			mes "Come back later!";
			close;
		}
		
		setquest 60030;
		
		mes "Quest 1 accepted!";
		close;
		
	} else if (.@q1_status == 1) {
		if (.@q1_hunt == 2) {
			// Complete!
			mes "^0000FF【 Quest 1 】^000000";
			mes "^00FF00Complete!^000000";
			next;
			
			getexp 5000, 2500;
			completequest 60030;
			
			mes "Next quest available!";
			close;
		} else {
			mes "Continue on Quest 1!";
			mes "Kill the Porings!";
			close;
		}
	}
	
	// ═══════════════════════════════════════
	// QUEST 2: Kill 20 Drops (only after Q1)
	// ═══════════════════════════════════════
	
	if (.@q1_status == 2 && .@q2_status == -1) {
		mes "^0000FF【 Quest 2 of 3 】^000000";
		mes " ";
		mes "Kill 20 Drops!";
		mes "(Harder)";
		next;
		
		if (select("Accept:No") == 2) {
			mes "Come back later!";
			close;
		}
		
		setquest 60031;
		
		mes "Quest 2 accepted!";
		close;
		
	} else if (.@q2_status == 1) {
		if (.@q2_hunt == 2) {
			mes "^0000FF【 Quest 2 】^000000";
			mes "^00FF00Complete!^000000";
			next;
			
			getexp 10000, 5000;
			completequest 60031;
			
			mes "Final quest available!";
			close;
		} else {
			mes "Continue on Quest 2!";
			mes "Kill the Drops!";
			close;
		}
	}
	
	// ═══════════════════════════════════════
	// QUEST 3: FINAL with Time (only after Q2)
	// ═══════════════════════════════════════
	
	if (.@q2_status == 2 && .@q3_status == -1) {
		mes "^FF0000【 Quest 3 of 3 】^000000";
		mes "^FF0000(FINAL QUEST!)^000000";
		mes " ";
		mes "Collect 50 Jellopy!";
		mes "^FFFF00Time: 30 minutes^000000";
		next;
		
		if (select("Accept:No") == 2) {
			mes "Come back when you're ready!";
			close;
		}
		
		setquest 60032;
		
		mes "^FF0000Final Quest accepted!^000000";
		mes "Good luck!";
		close;
		
	} else if (.@q3_status == 0 || .@q3_status == 1) {
		// Check time
		if (.@q3_time == 1) {
			mes "^FF0000Time's up!^000000";
			mes "Quest failed!";
			
			erasequest 60032;
			close;
		}
		
		// Check items
		.@jellopy = countitem(909);
		
		mes "^FF0000【 Final Quest 】^000000";
		mes "Jellopy: " + .@jellopy + "/50";
		next;
		
		if (.@jellopy >= 50) {
			mes "^00FF00CHAIN COMPLETE!^000000";
			next;
			
			delitem 909, 50;
			
			getexp 50000, 25000;
			getitem 512, 50;
			Zeny += 50000;
			
			completequest 60032;
			
			mes "╔════════════════════════════════╗";
			mes "║  ✓ QUEST CHAIN COMPLETE!       ║";
			mes "╠════════════════════════════════╣";
			mes "║  All 3 quests finished!        ║";
			mes "║  Massive rewards!              ║";
			mes "╚════════════════════════════════╝";
			
			announce "━━ Quest Chain complete! ━━", bc_self | bc_green;
			
		} else {
			mes "Collect the Jellopy!";
		}
		
		close;
		
	} else if (.@q3_status == 2) {
		mes "^00FF00Quest Chain complete!^000000";
		mes "Congratulations!";
		close;
	}
}
```

---

## 🔍 Line-by-Line Analysis (Complex Tracking)

```javascript
.@q1_status = checkquest(60030);
.@q1_hunt = checkquest(60030, HUNTING);
```
**→** **IMPORTANT:** Check general status AND hunting  
**→** Two checks for complete information

```javascript
if (.@q1_status == 1) {
	if (.@q1_hunt == 2) {
```
**→** Status 1 = active  
**→** Hunt 2 = hunt complete  
**→** Nested conditions for precision

```javascript
if (.@time == 1) {
	// Time passed!
	erasequest 60032;
```
**→** PLAYTIME returns 1 = expired  
**→** **CRITICAL:** Remove failed quest

```javascript
if (.@q1_status == 2 && .@q2_status == -1) {
```
**→** **CHAIN PATTERN:** Q1 complete AND Q2 not started  
**→** Only offer Q2 after Q1 complete

---

## 🎯 Advanced Use Cases

### Use 1: Quest with Multiple Checks

```javascript
.@status = checkquest(60000);
.@hunt = checkquest(60000, HUNTING);
.@time = checkquest(60000, PLAYTIME);

// Check EVERYTHING:
// • Quest exists?
// • Hunt complete?
// • Time OK?
// • Items in inventory?

if (.@hunt == 2 && countitem(909) >= 20 && .@time == 0) {
	// ALL requirements OK!
}
```

### Use 2: Automatic Daily Reset

```javascript
.@status = checkquest(60001, PLAYTIME);

if (.@status == 2) {
	// In cooldown - already done today
	mes "Come back tomorrow!";
} else {
	// Can do it
}
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Confusing Status 2

```javascript
// ✗ PROBLEM:
if (checkquest(60001) == 2) {
	// Can be complete OR in cooldown!
}
```

```javascript
// ✓ CORRECT:
.@time = checkquest(60001, PLAYTIME);
if (.@time == 2) {
	// COOLDOWN (daily already done)
} else if (checkquest(60001) == 2) {
	// COMPLETE (normal quest)
}
```

---

### Error 2: Not Checking HUNTING

```javascript
// ✗ PROBLEM:
if (checkquest(60000) == 1) {
	// Quest active, but don't know % complete
	completequest 60000;  // Premature!
}
```

```javascript
// ✓ CORRECT:
if (checkquest(60000, HUNTING) == 2) {
	// Hunt 100% complete!
	completequest 60000;
}
```

---

### Error 3: Not Checking PLAYTIME in Timed Quest

```javascript
// ✗ PROBLEM:
if (checkquest(60000) == 1) {
	// Might be expired!
	// Player collects items after time
}
```

```javascript
// ✓ CORRECT:
if (checkquest(60000, PLAYTIME) == 1) {
	// EXPIRED!
	mes "Time's up!";
	erasequest 60000;
	close;
}
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - Quest with HUNTING

**Objective:** Hunting quest with tracking

**Requirements:**
- Kill 25 mobs
- Check with HUNTING
- Complete when 100%

---

### Challenge 2: Intermediate - Timed Quest with Failure

**Objective:** Quest that can fail by time

**Requirements:**
- Objective + time limit
- Check PLAYTIME
- Failure message
- Allow retry

---

### Challenge 3: Advanced - Complex Multi-Check Quest

**Objective:** Complete verification

**Requirements:**
- checkquest without flag
- checkquest HUNTING
- checkquest PLAYTIME
- Manual countitem
- All must pass

---

## 📚 Lesson Summary

You learned:

✅ **checkquest** without flag - general status  
✅ **checkquest + HUNTING** - kill count  
✅ **checkquest + PLAYTIME** - time/cooldown  
✅ Complete return table  
✅ Multiple simultaneous checks  
✅ Quest chains with dependencies  
✅ Daily reset pattern  
✅ Failed quest handling  

### Verification Checklist

- [ ] Can I use checkquest without flag?
- [ ] Do I understand HUNTING flag?
- [ ] Do I understand PLAYTIME flag?
- [ ] Can I do multiple checks?
- [ ] Can I create quest chains?
- [ ] Do I understand daily reset?

---

## 🔗 Next Steps

**Next Lesson:** [erasequest and changequest - Advanced Manipulation](lesson-06-erase-change.md)

In the next lesson you will learn:
- Difference between erasequest and completequest
- changequest to alter objectives
- Failed quest reset
- Dynamic quest modification

**Get ready for:** Total control over quests!

---

**[→ Next Lesson: erasequest and changequest](lesson-06-erase-change.md)**

[← Previous Lesson: questinfo](lesson-04-questinfo.md) | [Back to Module 7](README.md) | [📚 General Index](../README.md)
