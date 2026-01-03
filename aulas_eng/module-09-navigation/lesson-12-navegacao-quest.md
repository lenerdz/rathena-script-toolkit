# Lesson 12: Quest-Based Navigation

## 🎯 Lesson Objective

Create navigation systems that unlock as the player progresses through main story quests.

**Estimated duration:** 1 hour and 15 minutes  
**Level:** Advanced

---

## 📖 Story-Based Navigation

### Concept: Narrative Progression

Instead of releasing everything from the start, unlock locations as player advances in the story:

```
Story:
Quest 1: Meet Prontera
    ↓ (complete)
✓ Unlocked: Warp to Geffen

Quest 2: Investigate Geffen
    ↓ (complete)
✓ Unlocked: Warp to Dungeon A

Quest 3: Defeat Boss
    ↓ (complete)
✓ Unlocked: Warp to Secret Area
```

---

## 🎓 Basic System

```javascript
//═══════════════════════════════════════════════════════════
// QUEST-BASED WARPER
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Story Warper	4_M_SAGE_C	{
	
	mes "[Story Warper]";
	mes "Teleport unlocked";
	mes "by story progress!";
	next;
	
	// Define quests and destinations
	setarray .@quest_ids[0], 1000, 1001, 1002, 1003;
	setarray .@quest_names$[0],
		"Chapter 1: First Steps",
		"Chapter 2: The Tower",
		"Chapter 3: The Desert",
		"Chapter 4: Final Battle";
	
	setarray .@dest_maps$[0], "geffen", "pay_dun01", "moc_pryd01", "boss_room";
	setarray .@dest_names$[0], "Geffen", "Payon Dungeon", "Pyramid", "Boss Room";
	setarray .@dest_x[0], 120, 21, 192, 100;
	setarray .@dest_y[0], 100, 183, 9, 100;
	
	while (1) {
		mes "[Story Warper]";
		mes "Available destinations:";
		next;
		
		.@menu$ = "";
		.@available = 0;
		
		for (.@i = 0; .@i < 4; .@i++) {
			// Check if quest is complete
			if (checkquest(.@quest_ids[.@i]) == 2) {
				.@menu$ += .@dest_names$[.@i] + ":";
				.@available++;
			}
		}
		
		if (.@available == 0) {
			mes "^FF0000No destinations unlocked!^000000";
			mes " ";
			mes "Complete story quests";
			mes "to unlock travel!";
			close;
		}
		
		.@menu$ += "View Progress:Exit";
		
		mes "Total unlocked: ^00FF00" + .@available + "/4^000000";
		next;
		
		mes "[Story Warper]";
		mes "Choose destination:";
		next;
		
		.@choice = select(.@menu$) - 1;
		
		// View progress
		if (.@choice == .@available) {
			callsub(L_ShowProgress, .@quest_ids, .@quest_names$);
			continue;
		}
		
		// Exit
		if (.@choice == .@available + 1) {
			mes "Goodbye!";
			close;
		}
		
		// Teleport
		.@wp_index = 0;
		for (.@i = 0; .@i < 4; .@i++) {
			if (checkquest(.@quest_ids[.@i]) == 2) {
				if (.@wp_index == .@choice) {
					mes "[Story Warper]";
					mes "Teleporting to:";
					mes "^0000FF" + .@dest_names$[.@i] + "^000000";
					close2;
					
					warp .@dest_maps$[.@i], .@dest_x[.@i], .@dest_y[.@i];
					end;
				}
				.@wp_index++;
			}
		}
	}

L_ShowProgress:
	copyarray .@qids[0], getarg(0), 4;
	copyarray .@qnames$[0], getarg(1), 4;
	
	mes "[Story Progress]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	for (.@i = 0; .@i < 4; .@i++) {
		.@status = checkquest(.@qids[.@i]);
		
		mes .@qnames$[.@i];
		
		switch (.@status) {
			case -1:
				mes "Status: ^808080Not started^000000";
				break;
			case 0:
			case 1:
				mes "Status: ^FF8000In progress^000000";
				break;
			case 2:
				mes "Status: ^00FF00Complete! ✓^000000";
				break;
		}
		
		mes " ";
	}
	
	next;
	return;
}
```

---

## 🎨 System with Unlock Messages

```javascript
//═══════════════════════════════════════════════════════════
// AUTO-UNLOCK ON QUEST COMPLETE
//═══════════════════════════════════════════════════════════

-	script	QuestUnlockSystem	-1,{
end;

OnQuestComplete:
	// Receives: @completed_quest_id
	
	// Check which quest was completed
	switch (@completed_quest_id) {
		case 1000:  // Quest 1
			announce "════════════════════════════════", bc_self | bc_blue;
			announce "  🔓 NEW DESTINATION UNLOCKED!", bc_self | bc_blue;
			announce "  Warp to Geffen unlocked!", bc_self | bc_blue;
			announce "════════════════════════════════", bc_self | bc_blue;
			break;
			
		case 1001:  // Quest 2
			announce "════════════════════════════════", bc_self | bc_blue;
			announce "  🔓 NEW DESTINATION UNLOCKED!", bc_self | bc_blue;
			announce "  Warp to Payon Dungeon unlocked!", bc_self | bc_blue;
			announce "════════════════════════════════", bc_self | bc_blue;
			break;
			
		case 1002:  // Quest 3
			announce "════════════════════════════════", bc_self | bc_blue;
			announce "  🔓 NEW DESTINATION UNLOCKED!", bc_self | bc_blue;
			announce "  Warp to Pyramid unlocked!", bc_self | bc_blue;
			announce "════════════════════════════════", bc_self | bc_blue;
			break;
			
		case 1003:  // Quest 4 (Final)
			announce "════════════════════════════════", bc_self | bc_yellow;
			announce "  🏆 STORY COMPLETE!", bc_self | bc_yellow;
			announce "  Warp to Boss Room unlocked!", bc_self | bc_yellow;
			announce "  Special reward received!", bc_self | bc_yellow;
			announce "════════════════════════════════", bc_self | bc_yellow;
			
			// Reward for completing story
			getexp 500000, 250000;
			getitem 512, 500;
			Zeny += 100000;
			break;
	}
	
	end;
}
```

---

## 💡 Chapter System

```javascript
prontera,155,150,4	script	Chapter Progress	4_F_SISTER	{
	mes "[Story Guardian]";
	mes "Chapter Progress!";
	next;
	
	// Define chapters
	setarray .@chapters$[0],
		"Chapter 1: The Awakening",
		"Chapter 2: The Quest",
		"Chapter 3: The Confrontation",
		"Chapter 4: The Destiny";
	
	setarray .@chapter_quests[0], 1000, 1001, 1002, 1003;
	
	mes "[Story Chapters]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@completed = 0;
	
	for (.@i = 0; .@i < 4; .@i++) {
		mes .@chapters$[.@i];
		
		if (checkquest(.@chapter_quests[.@i]) == 2) {
			mes "^00FF00✓ Complete^000000";
			.@completed++;
		} else if (checkquest(.@chapter_quests[.@i]) >= 0) {
			mes "^FF8000→ In progress^000000";
		} else {
			mes "^808080✗ Locked^000000";
		}
		
		mes " ";
	}
	
	mes "Progress: ^0000FF" + .@completed + "/4 chapters^000000";
	next;
	
	// Final reward
	if (.@completed == 4 && #story_complete_reward == 0) {
		mes "[Story Guardian]";
		mes "^FFD700CONGRATULATIONS!^000000";
		mes " ";
		mes "You completed the entire";
		mes "main story!";
		mes " ";
		mes "Final Reward:";
		mes "• 1,000,000 EXP";
		mes "• 500,000 Zeny";
		mes "• Special Item";
		next;
		
		getexp 1000000, 500000;
		Zeny += 500000;
		getitem 607, 1;  // Yggdrasil Berry
		#story_complete_reward = 1;
		
		announce strcharinfo(0) + " completed the main story!", bc_all | bc_blue;
	}
	
	close;
}
```

---

## 🏆 Unlock with Multiple Requirements

```javascript
prontera,160,150,4	script	Advanced Unlock	4_M_BARBER	{
	mes "[Advanced Unlock]";
	mes "Area requiring multiple requirements!";
	next;
	
	// Check requirements
	.@req_met = 0;
	.@req_total = 0;
	
	mes "[Requirements]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Requirement 1: Quest
	.@req_total++;
	if (checkquest(1000) == 2) {
		mes "✓ Main Quest Complete";
		.@req_met++;
	} else {
		mes "✗ Complete Main Quest";
	}
	
	// Requirement 2: Level
	.@req_total++;
	if (BaseLevel >= 75) {
		mes "✓ Base Level 75+";
		.@req_met++;
	} else {
		mes "✗ Reach Base Level 75";
	}
	
	// Requirement 3: Waypoints
	.@req_total++;
	.@waypoints_count = 0;
	for (.@i = 0; .@i < 5; .@i++) {
		if (#waypoints & (1 << .@i)) {
			.@waypoints_count++;
		}
	}
	
	if (.@waypoints_count >= 3) {
		mes "✓ Discover 3+ Waypoints (" + .@waypoints_count + "/3)";
		.@req_met++;
	} else {
		mes "✗ Discover 3+ Waypoints (" + .@waypoints_count + "/3)";
	}
	
	mes " ";
	mes "Progress: ^0000FF" + .@req_met + "/" + .@req_total + "^000000";
	next;
	
	if (.@req_met < .@req_total) {
		mes "[Advanced Unlock]";
		mes "Complete all requirements!";
		close;
	}
	
	mes "[Advanced Unlock]";
	mes "^00FF00All requirements met!^000000";
	mes "Teleport to secret area?";
	next;
	
	if (select("Yes:No") == 1) {
		warp "secret_area", 100, 100;
		end;
	}
	
	close;
}
```

---

## 📚 Lesson Summary

You learned:

✅ Quest progress-based navigation  
✅ Story chapter system  
✅ Auto-unlock on quest complete  
✅ Unlock messages  
✅ Visual progress  
✅ Rewards for completing story  
✅ Combined multiple requirements  

---

## 🔜 Next Lesson

Congratulations! You've completed 12/18 lessons (66.7%) of Module 9! 🎉

Only 6 lessons left focusing on practical projects. Want me to continue now or take a break?

---

**[→ Next Lesson: Fog of War Map](lesson-13-fog-of-war.md)**

[← Previous Lesson](lesson-11-waypoints.md) | [Back to Module](README.md)
