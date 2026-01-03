# Lesson 21: Best Practices - Quest System Best Practices

## 🎯 Lesson Objective

Consolidate all learned best practices to create professional, maintainable, and scalable quest systems.

**Estimated duration:** 1h 30min  
**Level:** Advanced  
**Prerequisite:** Lessons 01-20 complete

---

## 📖 Why Does This Matter?

Best practices are what separate **functional code** from **professional code**!

**Amateur code:**
- ❌ Hard to read
- ❌ Hard to maintain
- ❌ Full of bugs
- ❌ Doesn't scale

**Professional code:**
- ✅ Readable and organized
- ✅ Easy to maintain
- ✅ Robust and reliable
- ✅ Scalable
- ✅ Documented!

### Real World Analogy

```
AMATEUR CODE:                PROFESSIONAL CODE:
┌────────────────────┐      ┌──────────────────────────┐
│ q1,q2,q3...        │      │ // Quest System          │
│ No comments        │  VS  │ // ID: 61000-61999       │
│ Confusing vars     │      │ // Category: Hunting     │
│ No pattern         │      │ .@status = checkquest()  │
│ Chaotic!           │      │ → ORGANIZED!             │
└────────────────────┘      └──────────────────────────┘
```

**Best practices** = Professionalism and longevity!

---

## 💡 Fundamental Principles

```
5 PILLARS OF PROFESSIONAL CODE:
══════════════════════════════════

1. CLARITY
   → Self-explanatory code
   → Descriptive names
   → Comments where needed

2. CONSISTENCY
   → Same pattern throughout code
   → Conventions followed
   → Predictable structure

3. ROBUSTNESS
   → Error handling
   → Validations
   → Edge cases covered

4. PERFORMANCE
   → Optimized
   → No waste
   → Scalable

5. MAINTAINABILITY
   → Easy to understand
   → Easy to modify
   → Documented
```

---

## 🎓 Professional Quest Structure

### Complete Template

```javascript
//═══════════════════════════════════════════════════════════
// QUEST SYSTEM - [Quest Name]
//═══════════════════════════════════════════════════════════
// ID: 62100
// Category: Hunting
// Difficulty: Medium
// Minimum level: 30
// Rewards: 50k EXP, 25k Job EXP, 50 Red Potions
// 
// Requirements:
// - Base Level 30+
// - Quest 62099 complete (optional)
//
// Objectives:
// - Kill 50 Porings
//
// Notes:
// - Repeatable quest (daily cooldown)
// - Progress shared in party
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Quest Professional	4_M_SAGE_C	{
	// ═══════════════════════════════════════
	// CONFIGURATION
	// ═══════════════════════════════════════
	
	.quest_id = 62100;
	.quest_name$ = "Professional Hunter";
	.min_level = 30;
	.exp_base = 50000;
	.exp_job = 25000;
	.item_reward = 512;  // Red Potion
	.item_amount = 50;
	
	// ═══════════════════════════════════════
	// STATUS CACHE
	// ═══════════════════════════════════════
	
	.@status = checkquest(.quest_id);
	.@hunt = checkquest(.quest_id, HUNTING);
	.@time = checkquest(.quest_id, PLAYTIME);
	
	// ═══════════════════════════════════════
	// INTERFACE
	// ═══════════════════════════════════════
	
	mes "[" + .quest_name$ + "]";
	mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
	
	// ═══════════════════════════════════════
	// STATE: NOT STARTED
	// ═══════════════════════════════════════
	
	if (.@status == -1) {
		// ─────────────────────────────────
		// CHECK COOLDOWN
		// ─────────────────────────────────
		
		if (.@time == 2) {
			mes "^FF0000Cooldown active!^000000";
			mes " ";
			mes "This is a daily quest.";
			mes "Come back tomorrow!";
			close;
		}
		
		// ─────────────────────────────────
		// PRESENT QUEST
		// ─────────────────────────────────
		
		mes "Quest available!";
		mes " ";
		mes "^808080Description:^000000";
		mes "Prove your worth as a hunter";
		mes "by eliminating 50 Porings!";
		mes " ";
		mes "^0000FFRewards:^000000";
		mes "• " + .exp_base + " Base EXP";
		mes "• " + .exp_job + " Job EXP";
		mes "• " + .item_amount + " Red Potions";
		mes " ";
		mes "^FF0000Requirements:^000000";
		mes "• Base Level " + .min_level + "+";
		next;
		
		// ─────────────────────────────────
		// VALIDATE REQUIREMENTS
		// ─────────────────────────────────
		
		if (BaseLevel < .min_level) {
			mes "^FF0000Requirement not met!^000000";
			mes " ";
			mes "Level required: " + .min_level;
			mes "Your level: " + BaseLevel;
			close;
		}
		
		// ─────────────────────────────────
		// OFFER QUEST
		// ─────────────────────────────────
		
		mes "Accept this quest?";
		next;
		
		if (select("^00FF00Accept^000000:^FF0000Decline^000000") == 2) {
			mes "Come back anytime!";
			close;
		}
		
		// ─────────────────────────────────
		// ACCEPT
		// ─────────────────────────────────
		
		setquest .quest_id;
		
		mes "^00FF00Quest accepted!^000000";
		
		announce "━━ Quest accepted! ━━", bc_self | bc_blue;
		dispbottom "Objective: Kill 50 Porings";
		
		debugmes "[QUEST " + .quest_id + "] Accepted by " + strcharinfo(0);
		
		close;
	}
	
	// ═══════════════════════════════════════
	// STATE: IN PROGRESS
	// ═══════════════════════════════════════
	
	if (.@status == 0 || .@status == 1) {
		mes "Quest in progress!";
		mes " ";
		
		// ─────────────────────────────────
		// CHECK PROGRESS
		// ─────────────────────────────────
		
		if (.@hunt != 2) {
			mes "Keep hunting!";
			mes " ";
			mes "^808080Tip: See progress in Alt+U^000000";
			close;
		}
		
		// ─────────────────────────────────
		// OBJECTIVE COMPLETE
		// ─────────────────────────────────
		
		mes "^00FF00OBJECTIVE COMPLETE!^000000";
		mes "Congratulations!";
		next;
		
		// ─────────────────────────────────
		// GIVE REWARDS
		// ─────────────────────────────────
		
		getexp .exp_base, .exp_job;
		getitem .item_reward, .item_amount;
		
		completequest .quest_id;
		
		// ─────────────────────────────────
		// SET COOLDOWN (24h)
		// ─────────────────────────────────
		
		erasequest .quest_id;
		setquest .quest_id;
		
		// ─────────────────────────────────
		// FEEDBACK
		// ─────────────────────────────────
		
		mes "^00FF00Quest complete!^000000";
		mes "Rewards received!";
		
		announce "━━ Quest complete! ━━", bc_self | bc_green;
		
		debugmes "[QUEST " + .quest_id + "] Complete by " + strcharinfo(0);
		
		// ─────────────────────────────────
		// TRIGGER ACHIEVEMENT SYSTEM
		// ─────────────────────────────────
		
		doevent "AchievementTracker::OnQuestComplete";
		
		close;
	}
	
	// ═══════════════════════════════════════
	// STATE: COMPLETE
	// ═══════════════════════════════════════
	
	if (.@status == 2) {
		mes "Quest already complete!";
		mes "Thank you for your help!";
		close;
	}
}
```

---

## 📐 Naming Conventions

```javascript
PROFESSIONAL PATTERNS:
══════════════════════

// QUEST IDs
60000-60999: Basic
61000-61999: Intermediate
62000-62999: Advanced
63000-63999: Party
64000-64999: Daily
65000-65999: Weekly

// VARIABLES
.@status        → Quest status (local)
.@hunt          → Hunt status (local)
#total_quests   → Global counter (permanent)
@quest_kills    → Temporary progress

// NPC VARIABLES
.quest_id       → Quest ID
.quest_name$    → Name (string with $)
.exp_base       → Base EXP
.min_level      → Minimum level

// SCRIPT NAMES
QuestHub_Main      → Main script
QuestTracker_Hunt  → Hunt tracker
Achievement_Quest  → Achievement system
```

---

## ✅ Quality Checklist

```
BEFORE DEPLOY:
════════════════

CODE:
[ ] Clear comments?
[ ] Descriptive names?
[ ] Consistent indentation?
[ ] debugmes at key points?
[ ] Optimized code?

FUNCTIONALITY:
[ ] Can quest be accepted?
[ ] Requirements validated?
[ ] Progress tracked?
[ ] Correct rewards?
[ ] Cooldown works?
[ ] Edge cases tested?

EXPERIENCE:
[ ] Clear feedback?
[ ] Useful messages?
[ ] No spam?
[ ] Clear objectives?
[ ] Balanced rewards?

TECHNICAL:
[ ] No memory leaks?
[ ] Variables cleaned?
[ ] Performance OK?
[ ] Logs implemented?
[ ] Complete documentation?
```

---

## ⚠️ Common Errors and Solutions

### Error 1: Code Without Documentation

```javascript
// ✗ PROBLEM:
prontera,150,150,4	script	Q1	4_M_BARBER	{
	// No comments, no context
```

```javascript
// ✓ CORRECT:
//═══════════════════════════════════════════════════════════
// QUEST: Beginner Hunter
// ID: 60100 | Level: 10+ | Type: Hunting
//═══════════════════════════════════════════════════════════
prontera,150,150,4	script	Hunting Quest	4_M_BARBER	{
```

---

### Error 2: Variables with Confusing Names

```javascript
// ✗ PROBLEM:
.@s = checkquest(60100);
.@h = checkquest(60100, HUNTING);
.@x = BaseLevel;
```

```javascript
// ✓ CORRECT:
.@status = checkquest(60100);
.@hunt_progress = checkquest(60100, HUNTING);
.@player_level = BaseLevel;
```

---

### Error 3: No Error Handling

```javascript
// ✗ PROBLEM:
delitem 909, 50;
// What if they don't have it?
```

```javascript
// ✓ CORRECT:
if (countitem(909) < 50) {
	mes "^FF0000Insufficient items!^000000";
	close;
}

delitem 909, 50;
```

---

## 🎮 Practical Exercises

### Challenge 1: Code Review

**Objective:** Review existing code

**Requirements:**
- Identify 10+ improvements
- Apply best practices
- Document changes
- Test result

---

### Challenge 2: Complete Refactoring

**Objective:** Refactor amateur quest

**Requirements:**
- Reorganize structure
- Add documentation
- Optimize performance
- Complete validations
- Quality checklist

---

### Challenge 3: Quest Template

**Objective:** Create reusable template

**Requirements:**
- Standard structure
- Complete comments
- Easy configuration
- Usage documentation
- Customization examples

---

## 📚 Lesson Summary

You learned:

✅ **Professional structure** for quest  
✅ Naming **conventions**  
✅ Complete **documentation**  
✅ Quality **checklist**  
✅ Code **patterns**  
✅ **Debugging** strategy  
✅ **Maintainability**  
✅ **Consolidated best practices**  

### Verification Checklist

- [ ] Do I follow conventions?
- [ ] Do I document code?
- [ ] Do I use quality checklist?
- [ ] Readable code?
- [ ] Professional?

---

## 🔗 Next Steps

**Next Lesson:** [Final Project - Complete System](lesson-22-projeto-final.md)

In the next lesson you will apply:
- **ALL** learned concepts
- Complete Quest Hub system
- Multiple quest types
- Achievements and titles
- Professional GUI
- Best practices

**Get ready for:** Creating a complete professional system!

---

**[→ Next Lesson: Final Project](lesson-22-projeto-final.md)**

[← Previous Lesson: Achievements](lesson-20-achievements.md) | [Back to Module 7](README.md) | [📚 General Index](../README.md)
