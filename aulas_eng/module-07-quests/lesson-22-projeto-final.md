# Lesson 22: Final Project - Complete Quest Hub System

## 🎯 Lesson Objective

Integrate **ALL** learned concepts into a professional and complete Quest Hub system with multiple quest types, achievements, advanced GUI, and best practices.

**Estimated duration:** 3h  
**Level:** Master  
**Prerequisite:** Lessons 01-21 complete

---

## 📖 Why Does This Matter?

This project is the **culmination** of all your learning!

**Without integrated project:**
- ⚠️ Fragmented knowledge
- ⚠️ No real practice
- ⚠️ Don't know how to integrate systems

**With complete project:**
- ✅ Consolidated knowledge
- ✅ Hands-on experience
- ✅ Professional portfolio
- ✅ Production ready
- ✅ Demonstrated mastery!

### Real World Analogy

```
SEPARATE LESSONS:            INTEGRATED PROJECT:
┌────────────────────┐      ┌──────────────────────────┐
│ Lesson 1: setquest │      │ Quest Hub v1.0           │
│ Lesson 2: tracking │  VS  │ ├─ 20+ quests            │
│ ...                │      │ ├─ Achievements          │
│ 22 isolated lessons│      │ ├─ Professional GUI      │
└────────────────────┘      │ └─ COMPLETE SYSTEM!      │
                            └──────────────────────────┘
```

**Final Project** = Proof of mastery!

---

## 🏗️ Project Specifications

### Quest Hub System v1.0

**Features:**
```
✅ Central hub with professional menu
✅ 5+ quest types:
   → Hunting
   → Collection
   → Timed
   → Party
   → Quest chains
✅ Daily/Weekly quests
✅ Achievement system
✅ Unlockable titles
✅ Quest board with filters
✅ Rich notifications
✅ Automatic tracking
✅ Optimized performance
✅ Documented code
```

### File Structure

```
npc/custom/quest_hub/
├── main.txt              # Main hub NPC
├── quests_hunt.txt       # Hunting quests (70000-70099)
├── quests_collect.txt    # Collection (70100-70199)
├── quests_timed.txt      # Timed (70200-70299)
├── quests_party.txt      # Party (70300-70399)
├── quest_chain.txt       # Quest chain (70400-70499)
├── daily_quests.txt      # Daily (70500-70599)
├── achievements.txt      # Achievement system
└── config.txt            # Global configurations
```

---

## 🎓 Final Project: Quest Hub System

### Part 1: Main Hub

```javascript
//═══════════════════════════════════════════════════════════
// QUEST HUB SYSTEM v1.0 - MAIN HUB
//═══════════════════════════════════════════════════════════
// Complete professional quest system
// Integrates all concepts from Module 7
//
// Author: [Your Name]
// Date: 2025
// Module: 7 - Quest System
//═══════════════════════════════════════════════════════════

prontera,150,180,4	script	Quest Hub	4_M_SAGE_C	{
	// ═══════════════════════════════════════
	// CONFIGURATION
	// ═══════════════════════════════════════
	
	.hub_name$ = "Quest Center";
	.version$ = "v1.0";
	
	// ═══════════════════════════════════════
	// HEADER
	// ═══════════════════════════════════════
	
	mes "[" + .hub_name$ + "]";
	mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
	mes "  " + .hub_name$ + " " + .version$;
	mes "^0000FF━━━━━━━━━━━━━━━━━━━━^000000";
	next;
	
	// ═══════════════════════════════════════
	// PLAYER STATISTICS
	// ═══════════════════════════════════════
	
	mes "[Your Progress]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Quests complete: ^0000FF" + #total_quests_complete + "^000000";
	mes "Achievements: ^FFFF00" + #total_achievements + "^000000";
	mes "Titles: ^00FF00" + #total_titles + "^000000";
	next;
	
	// ═══════════════════════════════════════
	// MAIN MENU
	// ═══════════════════════════════════════
	
	while (1) {
		mes "[Main Menu]";
		mes "What would you like to do?";
		next;
		
		switch (select(
			"🗡️ Hunting Quests:📦 Collection Quests:⏱️ Timed Quests:👥 Party Quests:📖 Quest Chain:⏰ Daily Quests:🏆 Achievements:📊 Quest Board:❌ Exit"
		)) {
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
				callsub(L_QuestChain);
				break;
			case 6:
				callsub(L_DailyQuests);
				break;
			case 7:
				callsub(L_Achievements);
				break;
			case 8:
				callsub(L_QuestBoard);
				break;
			case 9:
				mes "[" + .hub_name$ + "]";
				mes "See you later!";
				close;
		}
	}
	end;
	
	// ═══════════════════════════════════════
	// SUB-MENU: HUNTING QUESTS
	// ═══════════════════════════════════════
	
L_HuntingQuests:
	mes "[🗡️ Hunting Quests]";
	mes "Hunting quests!";
	mes " ";
	
	// Count available
	.@available = 0;
	.@progress = 0;
	.@complete = 0;
	
	for (.@i = 70000; .@i <= 70005; .@i++) {
		.@s = checkquest(.@i);
		if (.@s == -1) .@available++;
		else if (.@s == 0 || .@s == 1) .@progress++;
		else if (.@s == 2) .@complete++;
	}
	
	mes "Available: ^00FF00" + .@available + "^000000";
	mes "In progress: ^FFFF00" + .@progress + "^000000";
	mes "Complete: ^808080" + .@complete + "^000000";
	next;
	
	// List quests
	.@menu$ = "";
	
	for (.@i = 70000; .@i <= 70005; .@i++) {
		.@s = checkquest(.@i);
		
		if (.@s == -1) {
			.@menu$ += "^00FF00[Available]^000000 ";
		} else if (.@s == 0 || .@s == 1) {
			.@menu$ += "^FFFF00[Progress]^000000 ";
		} else {
			.@menu$ += "^808080[Complete]^000000 ";
		}
		
		.@menu$ += "Hunt #" + (.@i - 70000 + 1) + ":";
	}
	
	.@menu$ += "◀ Back";
	
	.@choice = select(.@menu$);
	
	if (.@choice == 7) {
		return;
	}
	
	.@quest_id = 70000 + .@choice - 1;
	callsub(L_HandleHuntQuest, .@quest_id);
	
	return;
	
	// ═══════════════════════════════════════
	// HANDLER: HUNTING QUEST
	// ═══════════════════════════════════════
	
L_HandleHuntQuest:
	.@quest_id = getarg(0);
	.@status = checkquest(.@quest_id);
	.@hunt = checkquest(.@quest_id, HUNTING);
	
	mes "[Hunting Quest #" + (.@quest_id - 70000 + 1) + "]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// NOT STARTED
	if (.@status == -1) {
		mes "^FFFF00Objective:^000000 Kill monsters";
		mes " ";
		mes "^0000FFRewards:^000000";
		mes "• " + ((.@quest_id - 70000 + 1) * 10000) + " Base EXP";
		mes "• " + ((.@quest_id - 70000 + 1) * 5000) + " Job EXP";
		mes "• " + ((.@quest_id - 70000 + 1) * 10) + " Red Potions";
		next;
		
		if (select("Accept:Cancel") == 2) {
			return;
		}
		
		setquest .@quest_id;
		
		mes "^00FF00Quest accepted!^000000";
		announce "━━ Quest accepted! ━━", bc_self | bc_blue;
		
		debugmes "[QUEST " + .@quest_id + "] Accepted by " + strcharinfo(0);
		
		next;
		return;
	}
	
	// IN PROGRESS
	if (.@status == 0 || .@status == 1) {
		if (.@hunt != 2) {
			mes "Keep hunting!";
			mes "See progress in Alt+U";
			next;
			return;
		}
		
		// COMPLETE
		mes "^00FF00OBJECTIVE COMPLETE!^000000";
		next;
		
		.@exp_base = (.@quest_id - 70000 + 1) * 10000;
		.@exp_job = (.@quest_id - 70000 + 1) * 5000;
		.@item_amount = (.@quest_id - 70000 + 1) * 10;
		
		getexp .@exp_base, .@exp_job;
		getitem 512, .@item_amount;
		
		completequest .@quest_id;
		
		mes "^00FF00Rewards received!^000000";
		announce "━━ Quest complete! ━━", bc_self | bc_green;
		
		debugmes "[QUEST " + .@quest_id + "] Complete by " + strcharinfo(0);
		
		// Trigger achievement
		#total_quests_complete++;
		doevent "AchievementSystem::OnQuestComplete";
		
		next;
		return;
	}
	
	// COMPLETE
	if (.@status == 2) {
		mes "^808080Quest already complete!^000000";
		next;
		return;
	}
	
	return;
	
	// ═══════════════════════════════════════
	// OTHER SUB-MENUS (PLACEHOLDER)
	// ═══════════════════════════════════════
	
L_CollectionQuests:
	mes "[📦 Collection Quests]";
	mes "Collection quests!";
	mes " ";
	mes "^FFFF00Coming soon!^000000";
	next;
	return;
	
L_TimedQuests:
	mes "[⏱️ Timed Quests]";
	mes "Timed quests!";
	mes " ";
	mes "^FFFF00Coming soon!^000000";
	next;
	return;
	
L_PartyQuests:
	mes "[👥 Party Quests]";
	mes "Party quests!";
	mes " ";
	mes "^FFFF00Coming soon!^000000";
	next;
	return;
	
L_QuestChain:
	mes "[📖 Quest Chain]";
	mes "Narrative quest chain!";
	mes " ";
	mes "^FFFF00Coming soon!^000000";
	next;
	return;
	
L_DailyQuests:
	mes "[⏰ Daily Quests]";
	mes "Daily quests!";
	mes " ";
	mes "^FFFF00Coming soon!^000000";
	next;
	return;
	
	// ═══════════════════════════════════════
	// ACHIEVEMENTS
	// ═══════════════════════════════════════
	
L_Achievements:
	mes "[🏆 Achievements]";
	mes "Your achievements!";
	mes " ";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@total = #total_quests_complete;
	
	// Achievement 1
	if (.@total >= 1) {
		mes "^00FF00✓ First Step^000000";
	} else {
		mes "^808080○ First Step^000000 (0/1)";
	}
	
	// Achievement 2
	if (.@total >= 10) {
		mes "^00FF00✓ Enthusiast^000000";
	} else {
		mes "^808080○ Enthusiast^000000 (" + .@total + "/10)";
	}
	
	// Achievement 3
	if (.@total >= 50) {
		mes "^0000FF✓ Quest Master^000000";
	} else {
		mes "^808080○ Quest Master^000000 (" + .@total + "/50)";
	}
	
	// Achievement 4
	if (.@total >= 100) {
		mes "^FF0000★★★ LEGEND ★★★^000000";
	} else {
		mes "^808080○ Legend^000000 (" + .@total + "/100)";
	}
	
	next;
	return;
	
	// ═══════════════════════════════════════
	// QUEST BOARD
	// ═══════════════════════════════════════
	
L_QuestBoard:
	mes "[📊 Quest Board]";
	mes "Overview of all quests!";
	mes " ";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// General statistics
	.@total_available = 0;
	.@total_progress = 0;
	.@total_complete = 0;
	
	// Count all (70000-70599)
	for (.@i = 70000; .@i <= 70599; .@i++) {
		.@s = checkquest(.@i);
		if (.@s == -1) .@total_available++;
		else if (.@s == 0 || .@s == 1) .@total_progress++;
		else if (.@s == 2) .@total_complete++;
	}
	
	mes "^00FF00Available: " + .@total_available + "^000000";
	mes "^FFFF00In progress: " + .@total_progress + "^000000";
	mes "^808080Complete: " + .@total_complete + "^000000";
	mes " ";
	mes "Total: " + (.@total_available + .@total_progress + .@total_complete);
	
	next;
	return;
}

// ═══════════════════════════════════════════════════════════
// ACHIEVEMENT SYSTEM
// ═══════════════════════════════════════════════════════════

-	script	AchievementSystem	-1,{
end;

OnQuestComplete:
	.@total = #total_quests_complete;
	
	// Check milestones
	switch (.@total) {
		case 1:
			if (#achievement_first == 0) {
				#achievement_first = 1;
				#total_achievements++;
				
				announce "🏅 ACHIEVEMENT: First Step!", bc_self | bc_blue;
				getexp 5000, 2500;
			}
			break;
			
		case 10:
			if (#achievement_enthusiast == 0) {
				#achievement_enthusiast = 1;
				#total_achievements++;
				
				announce "🏅 ACHIEVEMENT: Enthusiast!", bc_self | bc_blue;
				getexp 20000, 10000;
			}
			break;
			
		case 50:
			if (#achievement_master == 0) {
				#achievement_master = 1;
				#title_quest_master = 1;
				#total_achievements++;
				#total_titles++;
				
				announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
				announce "🏆 EPIC ACHIEVEMENT!", bc_self | bc_green;
				announce "Quest Master!", bc_self | bc_green;
				announce "━━━━━━━━━━━━━━━━━━━━", bc_self | bc_green;
				
				getexp 100000, 50000;
				
				announce "━━ " + strcharinfo(0) + " is a Master! ━━", bc_all | bc_blue;
			}
			break;
			
		case 100:
			if (#achievement_legend == 0) {
				#achievement_legend = 1;
				#title_quest_legend = 1;
				#total_achievements++;
				#total_titles++;
				
				announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
				announce "★★★ LEGENDARY! ★★★", bc_all | bc_red;
				announce strcharinfo(0) + " - Legend!", bc_all | bc_red;
				announce "━━━━━━━━━━━━━━━━━━━━", bc_all | bc_red;
				
				getexp 1000000, 500000;
			}
			break;
	}
	
	end;
}
```

---

## 📋 Project Tasks

### Phase 1: Setup (30min)

- [ ] Create folder structure
- [ ] Configure quest IDs (70000-70599)
- [ ] Define base rewards
- [ ] Create main hub

### Phase 2: Hunting Quests (30min)

- [ ] Create 5 hunting quests
- [ ] Add to quest_db.yml
- [ ] Test tracking
- [ ] Validate rewards

### Phase 3: Collection Quests (30min)

- [ ] Create 3 collection quests
- [ ] Item validation
- [ ] Correct consumption
- [ ] Appropriate feedback

### Phase 4: Daily Quests (30min)

- [ ] Cooldown system
- [ ] 3 daily quests
- [ ] Daily reset
- [ ] Streak bonus

### Phase 5: Achievement System (30min)

- [ ] 10 achievements
- [ ] 3 titles
- [ ] Automatic tracking
- [ ] Viewing UI

### Phase 6: Polish & Testing (30min)

- [ ] Document code
- [ ] Test all flows
- [ ] Check edge cases
- [ ] Quality checklist

---

## 🎮 Extra Challenges

### Challenge 1: Party Quest System

**Objective:** Add 3 party quests

**Requirements:**
- Party validation
- Synchronized progress
- Roles validation
- Warp system

### Challenge 2: Narrative Quest Chain

**Objective:** Chain of 5 quests with story

**Requirements:**
- Linear progression
- Cohesive narrative
- Prerequisites
- Final boss

### Challenge 3: Weekly Boss Quest

**Objective:** Epic weekly quest

**Requirements:**
- Boss spawn
- Party recommended
- Weekly cooldown
- Epic rewards

---

## 📚 Final Module Summary

### You mastered:

✅ **setquest/completequest/erasequest**  
✅ **checkquest** (status, HUNTING, PLAYTIME)  
✅ **questinfo** and quest_db.yml  
✅ Multiple objectives and tracking  
✅ Time limits and cooldowns  
✅ Reward system  
✅ Prerequisites and chains  
✅ Party quests and sync  
✅ Repeatable quests  
✅ Professional GUI  
✅ Testing and debug  
✅ Optimization  
✅ Achievements and titles  
✅ Best practices  

### Final Checklist

- [ ] Do I understand ALL commands?
- [ ] Can I create any quest type?
- [ ] Do I know how to integrate systems?
- [ ] Professional code?
- [ ] Production ready?

---

## 🎓 Certificate of Completion

**Congratulations!** You completed **Module 7 - Quest System**!

You are now capable of:
- Creating complex quest systems
- Integrating multiple subsystems
- Applying professional best practices
- Developing complete features
- Working on real projects!

---

## 🔗 Next Steps

**Next Module:** [Module 8 - Monster System](../module-08-monsters/lesson-01-monster.md)

In the next module you will learn:
- Monster spawning
- Boss systems
- Custom drops
- MVP rewards
- Monster events

**Continue your journey!**

---

**[→ Next Module: Monster System](../module-08-monsters/lesson-01-monster.md)**

[← Previous Lesson: Best Practices](lesson-21-best-practices.md) | [Back to Module 7](README.md) | [📚 General Index](../README.md)
