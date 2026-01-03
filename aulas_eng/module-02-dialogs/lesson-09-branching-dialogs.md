# Lesson 09: Branching Dialogs and Quest States

## 🎯 Lesson Objective

Master the creation of complex branching dialogs that dynamically change based on quest states, player progress and previous decisions, creating non-linear and immersive narratives.

**Estimated duration:** 2h 30min  
**Level:** Intermediate/Advanced  
**Prerequisite:** Lessons 01-08

---

## 📖 Why Do Branching Dialogs Matter?

Linear dialogs are like a **train track** - always the same path. Branching dialogs are like a **decision tree** - each choice leads to a different path!

### Real World Analogy

```
TRADITIONAL BOOK:           CHOICE BOOK:
├─ Page 1 → Page 2         ├─ Page 1
├─ Page 2 → Page 3         ├─ "Turn left?" → Page 10
├─ Page 3 → Page 4         │  "Turn right?" → Page 25
└─ Always the same         ├─ "Go back?" → Page 5
                           └─ MULTIPLE PATHS AND ENDINGS

LINEAR MOVIE:               GAME WITH CHOICES:
Everyone sees the same     Each person has unique experience
One story                  Multiple stories
No consequences            Choices matter
Predictable                Surprising
```

**Branching dialogs** = Narratives that the player **CO-CREATES** with their choices!

---

## 💡 Quest States Concept

### What Are States?

**States** are variables that track where the player is in a story/quest. It's like **checkpoints** in a narrative.

```javascript
// States of a typical quest
#quest_sword = 0;  // State 0: Not started
#quest_sword = 1;  // State 1: Quest accepted
#quest_sword = 2;  // State 2: Collecting materials
#quest_sword = 3;  // State 3: Materials complete
#quest_sword = 4;  // State 4: Sword being forged
#quest_sword = 5;  // State 5: Quest complete
```

### State Flow Visualization

```
LINEAR FLOW (bad):
Start → Middle → End

FLOW WITH STATES (good):
     ┌──────┐
     │State │
     │  0   │ ← Not started
     └──┬───┘
        ↓
   ┌────┴────┐
   │ Accept? │
   └────┬────┘
     Yes│  No→ End
        ↓
     ┌──┴───┐
     │State │
     │  1   │ ← Accepted, searching
     └──┬───┘
        ↓
   ┌────┴────┐
   │Has items?│
   └────┬────┘
     Yes│  No→ Stays in State 1
        ↓
     ┌──┴───┐
     │State │
     │  2   │ ← Complete
     └──────┘
```

---

## 🌳 Types of States

### 1. Sequential States (Linear)

**Use:** Quests with ordered progression

```javascript
// Each state comes AFTER the previous one
#quest_tutorial = 0;  // Not started
#quest_tutorial = 1;  // Talk to NPC A
#quest_tutorial = 2;  // Talk to NPC B
#quest_tutorial = 3;  // Talk to NPC C
#quest_tutorial = 4;  // Complete
```

### 2. Binary States (Yes/No)

**Use:** Simple flags

```javascript
#tutorial_done = 0;      // Didn't do
#tutorial_done = 1;      // Did

#castle_visited = 0;     // Never visited
#castle_visited = 1;     // Already visited
```

### 3. States with Branches

**Use:** Multiple possible paths

```javascript
// Faction choice
#faction = 0;  // Didn't choose
#faction = 1;  // Chose LIGHT
#faction = 2;  // Chose DARKNESS
#faction = 3;  // Chose NEUTRAL

// Each value leads to different dialogs!
```

### 4. Composite States

**Use:** Multiple variables work together

```javascript
#quest_main = 2;           // Main state
#quest_main_subquest1 = 1; // Sub-quest 1
#quest_main_subquest2 = 0; // Sub-quest 2
#quest_main_bonus = 1;     // Bonus quest
```

---

## 🔀 Basic Branching Dialog Structure

### Pattern with switch/case

```javascript
prontera,150,150,4	script	Quest_NPC	4_M_SAGE_C	{
	
	// ══════ CHECK CURRENT STATE ══════
	switch (#quest_state) {
		case 0:  // Not started
			callsub(S_Intro);
			break;
		
		case 1:  // In progress
			callsub(S_Progress);
			break;
		
		case 2:  // Ready to turn in
			callsub(S_Turnin);
			break;
		
		case 3:  // Complete
			callsub(S_PostQuest);
			break;
		
		default:  // Invalid state
			mes "Quest state error!";
			close;
	}
	
	close;

// ══════════════════════════════════════════════════════════
// SUBROUTINES BY STATE
// ══════════════════════════════════════════════════════════

S_Intro:
	mes "[NPC]";
	mes "I need help!";
	next;
	
	if (select("Accept:Refuse") == 1) {
		#quest_state = 1;  // Change to next state
		mes "Thank you!";
	}
	return;

S_Progress:
	mes "[NPC]";
	mes "Have you completed the task?";
	// ... checks
	return;

S_Turnin:
	mes "[NPC]";
	mes "Great! Here's your reward!";
	#quest_state = 3;  // Quest complete
	return;

S_PostQuest:
	mes "[NPC]";
	mes "Thanks for the help!";
	return;
}
```

---

## 📊 Complete Example: Quest "The Legendary Sword"

### Quest Specification

```
QUEST: The Legendary Sword
═══════════════════════════════════════

STATES:
0 = Not started
1 = Quest accepted, needs to collect materials
2 = Materials collected, waiting to forge
3 = Sword being forged (5 minute timer)
4 = Sword ready, needs to deliver to King
5 = Quest complete, can repeat daily

NPCS INVOLVED:
- Blacksmith (quest giver)
- King (final reward)
- Miner (optional, gives tips)

REQUIRED MATERIALS:
- 10x Steel (999)
- 5x Oridecon (984)
- 1x Mystic Ore (757)

REWARD:
- 100,000 Zeny
- 50,000 Base EXP
- 10,000 Job EXP
- 1x Legendary Sword
```

### Complete Code

```javascript
//═══════════════════════════════════════════════════════════
// QUEST: THE LEGENDARY SWORD
//═══════════════════════════════════════════════════════════
// Description: Complex quest with multiple states,
//              crafting timer and interconnected NPCs
//
// States:
// 0 = Not started
// 1 = Collecting materials
// 2 = Materials delivered
// 3 = Forging (waiting for timer)
// 4 = Ready to deliver to King
// 5 = Complete
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Master Blacksmith	4_M_ORIENT01	{
	
	// ══════════════════════════════════════════════════════
	// DEBUG: Show current state (remove in production)
	// ══════════════════════════════════════════════════════
	debugmes "Player: " + strcharinfo(0) + " | State: " + #quest_sword;
	
	// ══════════════════════════════════════════════════════
	// ROUTING BASED ON STATE
	// ══════════════════════════════════════════════════════
	
	switch (#quest_sword) {
		case 0:  // STATE 0: NOT STARTED
			callsub(S_Introduction);
			break;
		
		case 1:  // STATE 1: COLLECTING MATERIALS
			callsub(S_CollectingMaterials);
			break;
		
		case 2:  // STATE 2: MATERIALS DELIVERED
			callsub(S_MaterialsTurnin);
			break;
		
		case 3:  // STATE 3: FORGING (TIMER)
			callsub(S_Crafting);
			break;
		
		case 4:  // STATE 4: DELIVER TO KING
			callsub(S_DeliverToKing);
			break;
		
		case 5:  // STATE 5: POST-QUEST
			callsub(S_PostQuest);
			break;
		
		default:
			mes "[System]";
			mes "^FF0000ERROR: Invalid state!^000000";
			mes "Current state: " + #quest_sword;
			mes "Contact a GM.";
			close;
	}
	
	close;

// ══════════════════════════════════════════════════════════
// STATE 0: INTRODUCTION AND ACCEPT QUEST
// ══════════════════════════════════════════════════════════

S_Introduction:
	debugmes "STATE 0: Introduction";
	
	// Dramatic effect
	emotion e_sob;
	cutin "blacksmith", 2;
	
	mes "[Master Blacksmith]";
	mes "^FF0000*sobs*^000000";
	mes "My masterpiece...";
	mes "The ^FFD700Sword of Destiny^000000...";
	next;
	
	mes "[Master Blacksmith]";
	mes "Years of work...";
	mes "Decades of experience...";
	mes "All lost!";
	
	emotion e_sob2;
	next;
	
	mes "[Master Blacksmith]";
	mes "*raises head*";
	mes "You... ^0000FF" + strcharinfo(0) + "^000000...";
	mes "You look strong...";
	next;
	
	// Explain situation
	mes "[Master Blacksmith]";
	mes "Thieves invaded my workshop";
	mes "last night and stole the sword!";
	mes "Without it, I can't complete the";
	mes "^FFD700King's^000000 order!";
	next;
	
	mes "[Master Blacksmith]";
	mes "But... there's still hope!";
	mes "If I get the right materials,";
	mes "I can forge another sword!";
	
	emotion e_bzz;
	specialeffect EF_ENHANCE;
	next;
	
	// List materials
	mes "[Master Blacksmith]";
	mes "^00FF00Required Materials:^000000";
	mes "════════════════";
	mes "^FF0000• 10x Steel^000000";
	mes "  (Basic ores)";
	mes " ";
	mes "^0000FF• 5x Oridecon^000000";
	mes "  (Refinement stone)";
	mes " ";
	mes "^FFD700• 1x Mystic Ore^000000";
	mes "  (Rare mystic ore)";
	next;
	
	mes "[Master Blacksmith]";
	mes "Could you... help me?";
	mes "The kingdom's fate may";
	mes "depend on it!";
	next;
	
	// Choice accept/refuse
	switch(select("^00FF00I'll help!^000000:^777777Sorry, I can't...^000000:^0000FFWhere do I find these materials?^000000")) {
		case 1:  // ACCEPT
			debugmes "Player accepted quest";
			
			#quest_sword = 1;  // ← CHANGE TO STATE 1
			
			emotion e_thx;
			specialeffect2 EF_ENHANCE;
			soundeffect "_joblvup.wav", 0;
			
			mes "[Master Blacksmith]";
			mes "^00FF00Thank you!^000000";
			mes "May the gods bless you!";
			next;
			
			mes "[Master Blacksmith]";
			mes "^FFD700QUEST ACCEPTED:^000000";
			mes "The Legendary Sword";
			mes " ";
			mes "Collect the materials and return!";
			next;
			
			mes "[Master Blacksmith]";
			mes "^0000FFTip:^000000 Talk to the";
			mes "^00FF00Miner^000000 near the mine.";
			mes "He can give you tips about";
			mes "where to find the materials!";
			break;
		
		case 2:  // REFUSE
			debugmes "Player refused quest";
			
			emotion e_sob2;
			
			mes "[Master Blacksmith]";
			mes "*lowers head*";
			mes "I understand...";
			mes "It's a difficult task...";
			next;
			
			mes "[Master Blacksmith]";
			mes "If you change your mind...";
			mes "I'll be here...";
			mes "*returns to work sadly*";
			break;
		
		case 3:  // INFO
			mes "[Master Blacksmith]";
			mes "^FF0000Steel^000000 can be bought";
			mes "in shops or dropped by";
			mes "metal monsters.";
			next;
			
			mes "[Master Blacksmith]";
			mes "^0000FFOridecon^000000 is rarer,";
			mes "dropped by strong monsters";
			mes "or bought from other players.";
			next;
			
			mes "[Master Blacksmith]";
			mes "^FFD700Mystic Ore^000000 is the rarest!";
			mes "Only certain bosses drop it.";
			mes "Or you can get lucky in";
			mes "advanced mining.";
			next;
			
			// Return to menu
			goto S_Introduction;
	}
	
	cutin "", 255;
	return;

// ══════════════════════════════════════════════════════════
// STATE 1: COLLECTING MATERIALS
// ══════════════════════════════════════════════════════════

S_CollectingMaterials:
	debugmes "STATE 1: Collecting materials";
	
	mes "[Master Blacksmith]";
	mes "Ah, ^0000FF" + strcharinfo(0) + "^000000!";
	mes "Did you get the materials?";
	next;
	
	// Show checklist
	mes "[Master Blacksmith]";
	mes "^00FF00Materials List:^000000";
	mes "════════════════";
	
	.@has_steel = countitem(999);
	.@has_oridecon = countitem(984);
	.@has_mystic = countitem(757);
	
	// Steel
	if (.@has_steel >= 10) {
		mes "^00FF00✓^000000 Steel: " + .@has_steel + "/10";
	} else {
		mes "^FF0000✗^000000 Steel: " + .@has_steel + "/10";
	}
	
	// Oridecon
	if (.@has_oridecon >= 5) {
		mes "^00FF00✓^000000 Oridecon: " + .@has_oridecon + "/5";
	} else {
		mes "^FF0000✗^000000 Oridecon: " + .@has_oridecon + "/5";
	}
	
	// Mystic Ore
	if (.@has_mystic >= 1) {
		mes "^00FF00✓^000000 Mystic Ore: " + .@has_mystic + "/1";
	} else {
		mes "^FF0000✗^000000 Mystic Ore: " + .@has_mystic + "/1";
	}
	
	next;
	
	// Check if has ALL items
	if (.@has_steel < 10 || .@has_oridecon < 5 || .@has_mystic < 1) {
		// STILL MISSING MATERIALS
		mes "[Master Blacksmith]";
		mes "Still missing some materials...";
		mes "Keep looking!";
		next;
		
		mes "[Master Blacksmith]";
		mes "Need tips?";
		next;
		
		if (select("Yes, help me:No, I'll go alone") == 1) {
			mes "[Master Blacksmith]";
			mes "Talk to the ^00FF00Miner^000000";
			mes "near the mine entrance.";
			mes "He knows the best locations!";
		}
		
		return;
	}
	
	// ══════ HAS ALL MATERIALS! ══════
	debugmes "Player has all materials!";
	
	emotion e_omg;
	specialeffect2 EF_COIN;
	
	mes "[Master Blacksmith]";
	mes "^00FF00YOU GOT EVERYTHING!^000000";
	mes "Amazing!";
	next;
	
	mes "[Master Blacksmith]";
	mes "With these materials, I can";
	mes "forge the most powerful sword";
	mes "I've ever created!";
	
	emotion e_ho;
	next;
	
	mes "[Master Blacksmith]";
	mes "Let me take the materials...";
	next;
	
	// Confirm delivery
	mes "[Master Blacksmith]";
	mes "^FFD700WARNING:^000000";
	mes "I'll take the materials now.";
	mes "Confirm delivery?";
	mes " ";
	mes "^FF0000This action cannot be undone!^000000";
	next;
	
	if (select("^00FF00Yes, deliver materials^000000:^FF0000No, not yet^000000") == 2) {
		mes "[Master Blacksmith]";
		mes "OK, come back when you're ready!";
		return;
	}
	
	// ══════ DELIVER MATERIALS ══════
	debugmes "Removing materials from inventory";
	
	delitem 999, 10;  // Steel
	delitem 984, 5;   // Oridecon
	delitem 757, 1;   // Mystic Ore
	
	#quest_sword = 2;  // ← CHANGE TO STATE 2
	
	emotion e_no1;
	specialeffect EF_REPAIRWEAPON;
	soundeffect "_re01.wav", 0;
	
	mes "[Master Blacksmith]";
	mes "^00FF00Materials received!^000000";
	next;
	
	// Immediate transition to next state
	goto S_MaterialsTurnin;

// ══════════════════════════════════════════════════════════
// STATE 2: MATERIALS DELIVERED (TRANSITION)
// ══════════════════════════════════════════════════════════

S_MaterialsTurnin:
	debugmes "STATE 2: Materials delivered";
	
	mes "[Master Blacksmith]";
	mes "Perfect! I'll start now!";
	mes "*grabs hammer*";
	next;
	
	mes "[Master Blacksmith]";
	mes "Forging a sword of this quality";
	mes "takes time... about ^FFD7005 minutes^000000.";
	next;
	
	mes "[Master Blacksmith]";
	mes "Come back in a bit!";
	mes "I'll be here hammering...";
	mes "♪ Clang! Clang! ♪";
	
	// Set 5 minute timer
	@sword_craft_time = gettimetick(2) + 300;  // 300 seconds = 5 minutes
	
	#quest_sword = 3;  // ← CHANGE TO STATE 3
	
	debugmes "Timer set to: " + @sword_craft_time;
	
	return;

// ══════════════════════════════════════════════════════════
// STATE 3: FORGING (WAITING FOR TIMER)
// ══════════════════════════════════════════════════════════

S_Crafting:
	debugmes "STATE 3: Forging";
	
	.@current_time = gettimetick(2);
	
	// Check if timer still active
	if (@sword_craft_time > .@current_time) {
		// STILL FORGING
		.@time_left = @sword_craft_time - .@current_time;
		.@minutes = .@time_left / 60;
		.@seconds = .@time_left % 60;
		
		mes "[Master Blacksmith]";
		mes "♪ *Clang! Clang! Clang!* ♪";
		mes "*hammering intensely*";
		
		specialeffect EF_REPAIRWEAPON;
		next;
		
		mes "[Master Blacksmith]";
		mes "The sword isn't ready yet...";
		mes " ";
		mes "Time remaining:";
		mes "^FFD700" + .@minutes + " minutes and " + .@seconds + " seconds^000000";
		next;
		
		mes "[Master Blacksmith]";
		mes "Feel free to rest,";
		mes "eat something, or explore the city!";
		mes "Come back soon!";
		
		return;
	}
	
	// ══════ SWORD READY! ══════
	debugmes "Timer complete! Sword ready!";
	
	emotion e_no1;
	specialeffect EF_ENHANCE;
	specialeffect EF_BLESSING;
	soundeffect "_re01.wav", 0;
	
	mes "[Master Blacksmith]";
	mes "^00FF00IT'S READY!^000000";
	mes "*raises the sword*";
	next;
	
	// Show sword cutin
	cutin "sword", 3;  // Fullscreen
	
	mes "[Master Blacksmith]";
	mes "The ^FFD700Sword of Destiny II^000000!";
	mes " ";
	mes "Stronger than the original!";
	mes "More beautiful than any other!";
	mes "Worthy of a King!";
	next;
	
	cutin "", 255;
	
	mes "[Master Blacksmith]";
	mes "*wraps the sword carefully*";
	mes "Take it to the ^FFD700King^000000 in the castle!";
	next;
	
	mes "[Master Blacksmith]";
	mes "Tell him that the ^0000FFMaster Blacksmith^000000";
	mes "kept his promise!";
	next;
	
	mes "[Master Blacksmith]";
	mes "After delivering, come back here";
	mes "to receive your reward!";
	
	// Give symbolic sword item
	getitem 1185, 1;  // Example: Blade (replace with correct ID)
	
	#quest_sword = 4;  // ← CHANGE TO STATE 4
	
	debugmes "Player must now go to King";
	
	return;

// ══════════════════════════════════════════════════════════
// STATE 4: DELIVER TO KING
// ══════════════════════════════════════════════════════════

S_DeliverToKing:
	debugmes "STATE 4: Waiting for delivery to King";
	
	mes "[Master Blacksmith]";
	mes "Take the sword to the ^FFD700King^000000!";
	mes "He's in the castle to the north!";
	next;
	
	mes "[Master Blacksmith]";
	mes "After delivering, come back here";
	mes "for your reward!";
	
	// Add viewpoint to castle
	emotion e_no1;
	viewpoint 1, 156, 360, 1, 0xFFD700;
	
	mes "[Master Blacksmith]";
	mes "I marked the castle on your map!";
	
	return;

// ══════════════════════════════════════════════════════════
// STATE 5: QUEST COMPLETE
// ══════════════════════════════════════════════════════════

S_PostQuest:
	debugmes "STATE 5: Quest complete";
	
	emotion e_ho;
	
	mes "[Master Blacksmith]";
	mes "^0000FF" + strcharinfo(0) + "^000000!";
	mes "Hero of the kingdom!";
	next;
	
	mes "[Master Blacksmith]";
	mes "Thanks to you, the King was";
	mes "very satisfied!";
	mes "My reputation was saved!";
	next;
	
	mes "[Master Blacksmith]";
	mes "If you need anything,";
	mes "just come to me!";
	next;
	
	// Offer special services
	mes "[Master Blacksmith]";
	mes "As thanks, I can";
	mes "offer special services:";
	next;
	
	switch(select("Repair equipment:Upgrade weapon:Just chat:Exit")) {
		case 1:
			mes "[Master Blacksmith]";
			mes "Repair service!";
			mes "(Future functionality)";
			break;
		
		case 2:
			mes "[Master Blacksmith]";
			mes "Weapon upgrade!";
			mes "(Future functionality)";
			break;
		
		case 3:
			mes "[Master Blacksmith]";
			mes "Always good to have a";
			mes "friendly chat!";
			break;
		
		case 4:
			mes "[Master Blacksmith]";
			mes "See you later, hero!";
			break;
	}
	
	return;
}

//═══════════════════════════════════════════════════════════
// KING NPC - TO COMPLETE QUEST
//═══════════════════════════════════════════════════════════

prt_castle,100,100,4	script	King of Prontera	4_M_KING	{
	
	// Check if player is in correct state
	if (#quest_sword == 4) {
		// ══════ DELIVER SWORD ══════
		
		cutin "king", 2;
		emotion e_omg;
		
		mes "[King]";
		mes "Ah! The sword!";
		mes "It finally arrived!";
		next;
		
		mes "[King]";
		mes "*takes the sword delicately*";
		mes "Magnificent work of art!";
		mes "The Master Blacksmith truly";
		mes "is a genius!";
		next;
		
		// Examine sword
		cutin "sword", 3;
		
		mes "[King]";
		mes "*observes the blade*";
		mes "The perfect balance...";
		mes "The impeccable shine...";
		mes "Worthy of a king!";
		next;
		
		cutin "king", 2;
		
		mes "[King]";
		mes "And you, ^0000FF" + strcharinfo(0) + "^000000,";
		mes "were essential for this!";
		next;
		
		mes "[King]";
		mes "Without your help, the sword";
		mes "would never have been forged!";
		mes "The kingdom thanks you!";
		next;
		
		// ══════ GIVE REWARD ══════
		
		mes "[King]";
		mes "As reward, I grant you:";
		next;
		
		specialeffect2 EF_COIN;
		soundeffect "_kaching.wav", 0;
		
		Zeny += 100000;
		getexp 50000, 10000;
		
		// Remove temporary sword and give reward
		delitem 1185, 1;
		getitem 1187, 1;  // Example: Excalibur (adjust ID)
		
		mes "[King]";
		mes "^00FF00═══ REWARDS ═══^000000";
		mes " ";
		mes "^FFD700• 100,000 Zeny^000000";
		mes "^00FF00• 50,000 Base EXP^000000";
		mes "^00FF00• 10,000 Job EXP^000000";
		mes "^FF0000• 1x Legendary Sword^000000";
		next;
		
		#quest_sword = 5;  // ← QUEST COMPLETE!
		
		mes "[King]";
		mes "You honored the kingdom!";
		mes "You'll always be welcome here!";
		next;
		
		cutin "", 255;
		
		mes "[King]";
		mes "Now go back to the Blacksmith";
		mes "and tell him the good news!";
		
		close;
	}
	else if (#quest_sword == 5) {
		// Already completed
		cutin "king", 2;
		
		mes "[King]";
		mes "Ah, ^0000FF" + strcharinfo(0) + "^000000!";
		mes "Hero of the kingdom!";
		mes "Always good to see you!";
		
		cutin "", 255;
		close;
	}
	else {
		// Wrong state or doesn't have quest
		mes "[King]";
		mes "Greetings, adventurer.";
		mes "May peace be with you.";
		close;
	}
}

//═══════════════════════════════════════════════════════════
// OPTIONAL NPC: MINER (TIPS)
//═══════════════════════════════════════════════════════════

mjolnir_01,100,100,4	script	Miner	4_M_ORIENT01	{
	
	mes "[Miner]";
	mes "Hello! Looking for ores?";
	next;
	
	if (#quest_sword == 1) {
		// Give specific tips
		emotion e_bzz;
		
		mes "[Miner]";
		mes "Ah! You're helping";
		mes "the Master Blacksmith!";
		next;
		
		mes "[Miner]";
		mes "I can give you some tips:";
		next;
		
		mes "[Miner]";
		mes "^FF0000Steel^000000 - Buy in shops";
		mes "or drops from Steel Golem.";
		mes " ";
		mes "^0000FFOridecon^000000 - Drops from";
		mes "Martin, Goblin Leader, etc.";
		mes " ";
		mes "^FFD700Mystic Ore^000000 - Very rare!";
		mes "Baphomet, Amon Ra drop it.";
		
		close;
	}
	
	mes "[Miner]";
	mes "If you need ores,";
	mes "let me know!";
	close;
}
```

---

## 📚 Lesson Summary

You learned:

✅ **State concept** - Narrative checkpoints  
✅ **4 types of states** - Sequential, binary, branched, composite  
✅ **Structure with switch/case** - Clear organization  
✅ **Subroutines by state** - Modular code  
✅ **Timers** - Temporal events  
✅ **Multiple NPCs** - Distributed quest  
✅ **Item validation** - Visual checklist  
✅ **State transitions** - Smooth flow  
✅ **Debug logging** - Tracking  
✅ **Constant feedback** - Player always informed  

### Branched Quest Checklist

- [ ] Clearly defined states (0-5)
- [ ] Comments explain each state
- [ ] Validations before changing state
- [ ] Visual feedback on transitions
- [ ] Multiple paths tested
- [ ] Timer implemented correctly
- [ ] Interconnected NPCs
- [ ] Active debug logging

---

**[→ Next Lesson: Reputation System in Dialogs](lesson-10-reputation-dialogs.md)**

[← Previous Lesson](lesson-08-npctalk-chatmes.md) | [Back to Module](README.md)
