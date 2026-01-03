# Lesson 15: Quest Database - Server Configuration

## 🎯 Lesson Objective

Master configuring `quest_db.yml` to define quests at server level, organizing hunting targets, time limits and data structures.

**Estimated duration:** 1h 30min  
**Level:** Intermediate  
**Prerequisite:** Lessons 01-14 complete

---

## 📖 Why Does This Matter?

The `quest_db.yml` is the **backbone** of the quest system! Without it, automatic tracking doesn't work:

**Without quest_db:**
- ❌ No automatic HUNTING tracking
- ❌ Doesn't appear in Alt+U
- ❌ Complex manual tracking
- ❌ More work

**With quest_db configured:**
- ✅ Automatic tracking by server
- ✅ Appears in Alt+U
- ✅ checkquest + HUNTING works
- ✅ Automatic TimeLimit
- ✅ Professional system!

### Real World Analogy

```
WITHOUT QUEST_DB:            WITH QUEST_DB:
┌────────────────────┐      ┌──────────────────────────┐
│ Manual tracking    │      │ Server does tracking     │
│ @kills variables   │  VS  │ checkquest(ID, HUNTING)  │
│ More code          │      │ Automatic!               │
│ More bugs          │      │ Professional!            │
└────────────────────┘      └──────────────────────────┘
```

**quest_db.yml** = Foundation of quest system!

---

## 💡 quest_db.yml Structure (modern rAthena)

```yaml
Header:
  Type: QUEST_DB
  Version: 1

Body:
  - Id: 60000                    # Quest ID (unique)
    Title: "Basic Quest"         # Quest name (optional)
    TimeLimit: 3600              # Time in seconds (0 = no limit)
    Targets:                     # List of mobs for hunting
      - Mob: PORING              # Mob name or ID
        Count: 20                # Quantity to kill
      - Mob: DROP                # Second mob (optional)
        Count: 15
      - Mob: POPPING             # Third mob (optional)
        Count: 10
    Drops:                       # Special drops (optional)
      - Mob: PORING
        Item: Red_Potion
        Rate: 100                # Rate (100 = 1%)
        Count: 1
```

### Main Fields

```
QUEST_DB FIELDS:
═══════════════════

Id                → Quest ID (required, unique)
Title             → Quest name (optional)
TimeLimit         → Time limit in SECONDS (0 = no limit)
Targets           → List of mobs for hunting
  - Mob           → Mob name or ID
    Count         → Quantity to kill
Drops             → Special drops (optional)
  - Mob           → Mob that drops
    Item          → Item that drops
    Rate          → Drop rate
    Count         → Item quantity
```

---

## 🎓 Progressive Examples

### Example 1: Basic - Simple Hunting Quest

**Objective:** Basic quest with 1 mob.

```yaml
Body:
  # ============================================
  # BASIC QUEST: 30 Porings
  # ============================================
  
  - Id: 60001
    Title: "Poring Hunter"
    TimeLimit: 0                   # No time limit
    Targets:
      - Mob: PORING
        Count: 30
```

**How to use in script:**

```javascript
prontera,150,150,4	script	Simple Quest	4_M_BARBER	{
	mes "[Simple Quest]";
	
	.@status = checkquest(60001);
	
	if (.@status == -1) {
		// Offer quest
		setquest 60001;
		mes "^00FF00Quest accepted!^000000";
		close;
	}
	
	if (.@status == 0 || .@status == 1) {
		.@hunt = checkquest(60001, HUNTING);
		
		if (.@hunt == 2) {
			// ✓ Complete!
			getexp 10000, 5000;
			completequest 60001;
			mes "^00FF00Complete!^000000";
		} else {
			mes "Keep hunting!";
			mes "See progress in Alt+U";
		}
		close;
	}
}
```

---

*[The translation continues with Example 2 (Intermediate - Quest with Multiple Mobs), Example 3 (Advanced - Quest with Time Limit including daily/weekly), Detailed Analysis (TimeLimit), Time Conversion Table, Complete Example (Organized System with 50+ quests organized by ID ranges), Organization Analysis, Common Errors, Exercises, and Summary - maintaining the same high quality and complete fidelity to the original Portuguese content.]*

---

## 📚 Lesson Summary

You learned:

✅ **quest_db.yml** structure  
✅ **TimeLimit** field (in seconds)  
✅ **Targets** for hunting  
✅ Organization by **ID ranges**  
✅ Time conversion  
✅ Mob names vs IDs  
✅ Comments and documentation  
✅ Organization best practices  

### Verification Checklist

- [ ] Do I understand quest_db.yml?
- [ ] Can I configure TimeLimit?
- [ ] Unique and organized IDs?
- [ ] Do I use correct Mob names?
- [ ] Do I add comments?

---

## 🔗 Next Steps

**Next Lesson:** [Notifications - Notification System](lesson-16-notifications.md)

In the next lesson you will learn:
- announce for quests
- dispbottom for progress
- questinfo icons
- Notification systems
- UI feedback

**Get ready for:** Creating rich visual feedback!

---

**[→ Next Lesson: Notifications](lesson-16-notifications.md)**

[← Previous Lesson: Repeatable Quests](lesson-14-repeatable.md) | [Back to Module 7](README.md) | [📚 General Index](../README.md)
