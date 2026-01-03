# Lesson 20: Achievements - Achievement and Title System

## 🎯 Lesson Objective

Master creating achievement systems and titles based on quest progress, creating engaging meta-progression.

**Estimated duration:** 2h  
**Level:** Advanced  
**Prerequisite:** Lessons 01-19 complete

---

## 📖 Why Does This Matter?

Achievements create **meta-progression** and long-term motivation!

**Without achievements:**
- ⚠️ No long-term goals
- ⚠️ Low replay value
- ⚠️ Players get bored
- ⚠️ No recognition

**With professional achievements:**
- ✅ Long-term goals
- ✅ Collectibles
- ✅ Status and recognition
- ✅ Exclusive titles
- ✅ Players invest!

### Real World Analogy

```
WITHOUT ACHIEVEMENTS:        WITH ACHIEVEMENTS:
┌────────────────────┐      ┌──────────────────────────┐
│ Completed quest    │      │ ✓ 1 quest                │
│ ...so what?        │  VS  │ ✓ 10 quests → 🏅         │
│                    │      │ ✓ 50 quests → 🏆         │
│ No meta            │      │ ✓ 100 quests → 👑        │
└────────────────────┘      │ → COLLECTIBLES!          │
                            └──────────────────────────┘
```

**Achievements** = Meta-progression and motivation!

---

## 💡 Achievement Types

```
ACHIEVEMENT CATEGORIES:
═══════════════════════════

1. QUANTITY
   → Complete X quests
   → Kill X monsters
   → Collect X items

2. SPEED
   → Complete in < X time
   → Rank S in X quests

3. STREAK
   → X consecutive days
   → X consecutive weeks

4. SPECIAL
   → Complete without dying
   → Complete solo
   → Complete in party

5. COLLECTION
   → Complete all in a category
   → Complete entire chain

6. HIDDEN
   → Easter eggs
   → Secret discoveries
```

### Achievement Structure

```
ACHIEVEMENT:
════════════

Unique ID
Name
Description
Requirements
Current progress
Rewards
   ↓
Title (optional)
Visual effect (optional)
```

---

## 🎓 Progressive Examples

### Example 1: Basic - Simple Achievement System

**Objective:** Achievements by quest quantity.

```javascript
//═══════════════════════════════════════════════════════════
// ACHIEVEMENT SYSTEM (Quantity)
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Achievement Board	4_M_SAGE_C	{
	mes "[Achievement Board]";
	mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
	mes "^FF0000   ACHIEVEMENTS   ^000000";
	mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
	next;
	
	.@total = #total_quests_complete;
	
	mes "[Your Achievements]";
	mes "Total quests: ^0000FF" + .@total + "^000000";
	mes " ";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// ═══════════════════════════════════════
	// ACHIEVEMENT 1: First Step
	// ═══════════════════════════════════════
	
	if (.@total >= 1) {
		mes "^00FF00✓ First Step^000000";
		mes "  Complete your first quest";
		
		if (#achievement_first_step == 0) {
			next;
			mes "^0000FF🏅 NEW ACHIEVEMENT! 🏅^000000";
			mes " ";
			mes "^00FF00First Step^000000 unlocked!";
			
			#achievement_first_step = 1;
			
			getexp 5000, 2500;
			
			announce "━━ Achievement unlocked: First Step! ━━", bc_self | bc_blue;
		}
	} else {
		mes "^808080○ First Step^000000";
		mes "  Complete 1 quest (" + .@total + "/1)";
	}
	
	mes " ";
	
	// ═══════════════════════════════════════
	// ACHIEVEMENT 2: Enthusiast
	// ═══════════════════════════════════════
	
	if (.@total >= 10) {
		mes "^00FF00✓ Quest Enthusiast^000000";
		mes "  Complete 10 quests";
		
		if (#achievement_enthusiast == 0) {
			next;
			mes "^0000FF🏅 NEW ACHIEVEMENT! 🏅^000000";
			mes " ";
			mes "^00FF00Enthusiast^000000 unlocked!";
			
			#achievement_enthusiast = 1;
			
			getexp 20000, 10000;
			getitem 512, 20;
			
			announce "━━ Achievement: Enthusiast! ━━", bc_self | bc_blue;
		}
	} else {
		mes "^808080○ Quest Enthusiast^000000";
		mes "  Complete 10 quests (" + .@total + "/10)";
	}
	
	mes " ";
	
	// ═══════════════════════════════════════
	// ACHIEVEMENT 3: Master
	// ═══════════════════════════════════════
	
	if (.@total >= 50) {
		mes "^0000FF✓ Quest Master^000000";
		mes "  Complete 50 quests";
		
		if (#achievement_master == 0) {
			next;
			mes "^0000FF🏆 EPIC ACHIEVEMENT! 🏆^000000";
			mes " ";
			mes "^0000FFQuest Master^000000 unlocked!";
			
			#achievement_master = 1;
			#title_quest_master = 1;  // Title!
			
			getexp 100000, 50000;
			getitem 512, 100;
			Zeny += 100000;
			
			announce "━━ EPIC Achievement: Quest Master! ━━", bc_self | bc_green;
			announce "━━ " + strcharinfo(0) + " is a Quest Master! ━━", bc_all | bc_blue;
		}
	} else {
		mes "^808080○ Quest Master^000000";
		mes "  Complete 50 quests (" + .@total + "/50)";
	}
	
	mes " ";
	
	// ═══════════════════════════════════════
	// ACHIEVEMENT 4: Legend
	// ═══════════════════════════════════════
	
	if (.@total >= 100) {
		mes "^FF0000★★★ QUEST LEGEND ★★★^000000";
		mes "  Complete 100 quests";
		
		if (#achievement_legend == 0) {
			next;
			mes "^FF0000━━━━━━━━━━━━━━━━━━━━^000000";
			mes "^FFFF00  ★★★ LEGENDARY! ★★★  ^000000";
			mes "^FF0000━━━━━━━━━━━━━━━━━━━━^000000";
			mes " ";
			mes "^FF0000Quest Legend^000000 unlocked!";
			
			#achievement_legend = 1;
			#title_quest_legend = 1;  // Legendary title!
			
			getexp 1000000, 500000;
			getitem 512, 500;
			getitem 1101, 1;  // Special item
			Zeny += 1000000;
			
			announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
			announce "★★★ " + strcharinfo(0) + " is a LEGEND! ★★★", bc_all | bc_red;
			announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
		}
	} else {
		mes "^808080○ Quest Legend^000000";
		mes "  Complete 100 quests (" + .@total + "/100)";
	}
	
	next;
	
	// ═══════════════════════════════════════
	// SHOW UNLOCKED TITLES
	// ═══════════════════════════════════════
	
	mes "[Unlocked Titles]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@titles = 0;
	
	if (#title_quest_master) {
		mes "• ^0000FF[Quest Master]^000000";
		.@titles++;
	}
	
	if (#title_quest_legend) {
		mes "• ^FF0000[Quest Legend]^000000";
		.@titles++;
	}
	
	if (.@titles == 0) {
		mes "^808080No titles yet^000000";
		mes " ";
		mes "Complete quests to unlock!";
	} else {
		mes " ";
		mes "Total: ^0000FF" + .@titles + "^000000 title(s)";
	}
	
	close;
}

// ═══════════════════════════════════════════════════════════
// ACHIEVEMENT TRACKER
// ═══════════════════════════════════════════════════════════

-	script	AchievementTracker	-1,{
end;

// ─────────────────────────────────
// Hook when quest is complete
// ─────────────────────────────────

OnQuestComplete:
	// Increment global counter
	#total_quests_complete++;
	
	.@total = #total_quests_complete;
	
	// ─────────────────────────────────
	// CHECK MILESTONES
	// ─────────────────────────────────
	
	switch (.@total) {
		case 1:
			if (#achievement_first_step == 0) {
				#achievement_first_step = 1;
				
				announce "━━ 🏅 ACHIEVEMENT: First Step! ━━", bc_self | bc_blue;
				getexp 5000, 2500;
			}
			break;
			
		case 10:
			if (#achievement_enthusiast == 0) {
				#achievement_enthusiast = 1;
				
				announce "━━ 🏅 ACHIEVEMENT: Enthusiast! ━━", bc_self | bc_blue;
				getexp 20000, 10000;
				getitem 512, 20;
			}
			break;
			
		case 50:
			if (#achievement_master == 0) {
				#achievement_master = 1;
				#title_quest_master = 1;
				
				announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
				announce "🏆 EPIC ACHIEVEMENT! 🏆", bc_self | bc_green;
				announce "Quest Master!", bc_self | bc_green;
				announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
				
				getexp 100000, 50000;
				getitem 512, 100;
				Zeny += 100000;
				
				announce "━━ " + strcharinfo(0) + " is a Quest Master! ━━", bc_all | bc_blue;
			}
			break;
			
		case 100:
			if (#achievement_legend == 0) {
				#achievement_legend = 1;
				#title_quest_legend = 1;
				
				announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
				announce "★★★ LEGENDARY! ★★★", bc_all | bc_red;
				announce strcharinfo(0) + " - Quest Legend!", bc_all | bc_red;
				announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
				
				getexp 1000000, 500000;
				getitem 512, 500;
				getitem 1101, 1;
				Zeny += 1000000;
			}
			break;
	}
	
	end;
}
```

---

## 🔍 Line by Line Analysis (Achievement System)

```javascript
#total_quests_complete++;

.@total = #total_quests_complete;
```
**→** **GLOBAL TRACKING:** Permanent variable (#)  
**→** Persists between logins  
**→** Base for all achievements

```javascript
switch (.@total) {
	case 1:
	case 10:
	case 50:
	case 100:
```
**→** **MILESTONES:** Switch for specific numbers  
**→** Efficient for multiple checkpoints  
**→** Easy to add new ones

```javascript
if (#achievement_first_step == 0) {
	#achievement_first_step = 1;
	// Give reward
```
**→** **IMPORTANT:** Flag to not give multiple times  
**→** Always check before rewarding  
**→** Prevents exploits

---

## ⚠️ Common Errors and Solutions

### Error 1: Rewarding Multiple Times

```javascript
// ✗ PROBLEM:
if (#total_quests >= 10) {
	getexp 10000, 5000;
	// Every time it checks!
}
```

```javascript
// ✓ CORRECT:
if (#total_quests >= 10 && #achievement_10 == 0) {
	#achievement_10 = 1;  // Flag!
	getexp 10000, 5000;
}
```

---

### Error 2: Not Giving Feedback

```javascript
// ✗ PROBLEM:
#achievement_master = 1;
// Player doesn't know they unlocked it!
```

```javascript
// ✓ CORRECT:
#achievement_master = 1;
announce "━━ ACHIEVEMENT: Master! ━━", bc_self | bc_blue;
mes "^00FF00Title unlocked!^000000";
```

---

### Error 3: Titles Without Tracking

```javascript
// ✗ PROBLEM:
#title_master = 1;
// But there's no system to show titles!
```

```javascript
// ✓ CORRECT:
// Create NPC to view titles:
mes "Titles:";
if (#title_master) mes "• [Master]";
if (#title_legend) mes "• [Legend]";
```

---

## 🎮 Practical Exercises

### Challenge 1: Basic - 5 Quantity Achievements

**Objective:** Simple achievement system

**Requirements:**
- 1, 10, 25, 50, 100 quests
- Increasing rewards
- Flags to avoid repetition
- Visual feedback

---

### Challenge 2: Intermediate - Special Achievements

**Objective:** Achievements for unique conditions

**Requirements:**
- "No deaths" (50 quests without dying)
- "Speedrunner" (10 quests rank S)
- "Social" (20 party quests)
- Exclusive titles

---

### Challenge 3: Advanced - Complete System with UI

**Objective:** Professional achievement system

**Requirements:**
- 20+ achievements
- 5+ categories
- Point system
- Rarity levels
- Complete UI for viewing
- Equippable titles

---

## 📚 Lesson Summary

You learned:

✅ **Global progress** tracking (#total)  
✅ **Milestones** with switch  
✅ **Flags** to avoid repetition  
✅ **Title** system  
✅ Epic rewards  
✅ Global **announce** for legendary  
✅ Achievement categories  
✅ Meta-progression  

### Verification Checklist

- [ ] Does global tracking work?
- [ ] Do I use flags for achievements?
- [ ] Unlock feedback?
- [ ] Titles implemented?
- [ ] Scalable system?

---

## 🔗 Next Steps

**Next Lesson:** [Best Practices - Best Practices](lesson-21-best-practices.md)

In the next lesson you will learn:
- Code patterns
- Naming conventions
- File organization
- Documentation
- Code review checklist

**Get ready for:** Consolidating all knowledge!

---

**[→ Next Lesson: Best Practices](lesson-21-best-practices.md)**

[← Previous Lesson: Optimization](lesson-19-optimization.md) | [Back to Module 7](README.md) | [📚 General Index](../README.md)
