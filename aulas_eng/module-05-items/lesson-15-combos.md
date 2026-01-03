# Lesson 15: Item Combos

## 🎯 Lesson Objective

Completely master the equipment combo system, creating powerful synergies between items, implementing intelligent combo detection, automatic recommendation systems, and mechanics that encourage specific builds and advanced crafting theory.

**Estimated duration:** 2h30  
**Level:** Intermediate-Advanced  
**Prerequisite:** Lesson 14 (Item Bindings)

---

## 📖 What Are Combos?

### Real World Analogy

```
MATCHING CLOTHING SET:

Individual Piece:
├─ Dress Shirt: Elegant
├─ Dress Pants: Professional
└─ Dress Shoes: Formal

COMPLETE SET (COMBO!):
├─ Shirt + Pants + Shoes
└─ = BONUS: +50% Charisma!
    └─ Effect GREATER than separate pieces!

RAGNAROK = Same idea!
Equipment that combines = EXTRA POWER!
```

---

## 💡 Combo System

### Combo Types

```javascript
//═══════════════════════════════════════════════════════════
// COMBO TYPES
//═══════════════════════════════════════════════════════════

/*
1. CARD COMBOS
   ├─ 2+ cards equipped together
   ├─ Example: Poring Card + Fabre Card
   └─ Bonus: MDEF +5

2. EQUIPMENT COMBOS
   ├─ 2+ equipment from a set
   ├─ Example: Knife + Cotton Shirt
   └─ Bonus: ATK +10, DEF +5

3. QUANTITY COMBOS
   ├─ X identical items equipped
   ├─ Example: 3x Poring Card
   └─ Bonus: LUK +10, Perfect Dodge +5

4. CLASS COMBOS
   ├─ Equipment + Specific class
   ├─ Example: Sword + Armor (Swordman)
   └─ Bonus: HP +500, ATK +5%

5. ADVANCED COMBOS
   ├─ Multiple conditions
   ├─ Example: Full Set + Level 99 + Guild
   └─ Bonus: All stats +10

VISUALIZATION:

┌────────────────────────────────────────────────┐
│ Player WITHOUT Combo:                          │
│ ├─ Knife: ATK +50                             │
│ ├─ Cotton Shirt: DEF +10                      │
│ └─ Total: ATK +50, DEF +10                    │
├────────────────────────────────────────────────┤
│ Player WITH Combo:                             │
│ ├─ Knife: ATK +50                             │
│ ├─ Cotton Shirt: DEF +10                      │
│ └─ [COMBO ACTIVE!]                            │
│     └─ ATK +10, DEF +5                        │
│ Total: ATK +60, DEF +15                       │
└────────────────────────────────────────────────┘
*/
```

### Verification Commands

```javascript
//═══════════════════════════════════════════════════════════
// MAIN COMMANDS
//═══════════════════════════════════════════════════════════

// 1. isequipped
// Checks if multiple items are equipped

if (isequipped(4001, 4002)) {
	// Poring Card AND Fabre Card equipped
	mes "Combo active!";
}

/*
IMPORTANT:
- Checks if ALL items are equipped
- Returns 1 if YES, 0 if NO
- Can check up to 10 items at once
*/

// EXAMPLES:

// 2-card combo
if (isequipped(4001, 4002)) {
	mes "Poring + Fabre combo active!";
	mes "Bonus: MDEF +5";
}

// 3-card combo
if (isequipped(4001, 4002, 4003)) {
	mes "Triple combo active!";
}

// Equipment combo
if (isequipped(1201, 2301)) {  // Knife + Cotton Shirt
	mes "Beginner Set active!";
	mes "Bonus: ATK +10, DEF +5";
}

//═══════════════════════════════════════════════════════════
// 2. isequippedcnt
// Counts how many items from a list are equipped
//═══════════════════════════════════════════════════════════

.@count = isequippedcnt(4001, 4002, 4003);

/*
RETURN:
- Number of items FROM THE LIST that are equipped
- Useful for partial combos
*/

// EXAMPLES:

// Progressive combo
.@poring_count = isequippedcnt(4001, 4001, 4001);

if (.@poring_count >= 3) {
	mes "3x Poring Card!";
	mes "Bonus: LUK +10, PD +5";
}
else if (.@poring_count >= 2) {
	mes "2x Poring Card!";
	mes "Bonus: LUK +5";
}
else if (.@poring_count >= 1) {
	mes "1x Poring Card";
	mes "Base bonus only";
}

// Check partial set
.@set_pieces = isequippedcnt(1201, 2301, 2403, 5001);

switch (.@set_pieces) {
case 4:
	mes "COMPLETE SET!";
	mes "Bonus: All stats +10";
	break;
case 3:
	mes "3/4 set pieces";
	mes "Bonus: Stats +5";
	break;
case 2:
	mes "2/4 set pieces";
	mes "Bonus: Stats +3";
	break;
}

//═══════════════════════════════════════════════════════════
// 3. getequipid
// Get item ID in a slot (to check combos)
//═══════════════════════════════════════════════════════════

.@weapon_id = getequipid(EQP_HAND_R);
.@armor_id = getequipid(EQP_ARMOR);

// Check category combo
if (.@weapon_id >= 1101 && .@weapon_id <= 1150) {  // Sword range
	if (.@armor_id >= 2301 && .@armor_id <= 2350) {  // Armor range
		mes "Sword + Armor combo!";
	}
}
```

---

## 🎓 Complete Project: Combo Detection System

```javascript
//═══════════════════════════════════════════════════════════
// COMBO MASTER SYSTEM
// Complete detection and recommendation system
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Combo Master	4_M_SAGE_C	{
	
	mes "[Combo Master]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  COMBO MASTER SYSTEM     ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Equipment synergy specialist!";
	next;
	
	while(1) {
		mes "[Master]";
		mes "What do you want?";
		
		switch(select("Check Combos:Complete List:Recommendations:Analyzer:Simulator:Info:Exit")) {
		case 1:
			callsub(S_CheckCombos);
			break;
		case 2:
			callsub(S_ComboList);
			break;
		case 3:
			callsub(S_Recommendations);
			break;
		case 4:
			callsub(S_Analyzer);
			break;
		case 5:
			callsub(S_Simulator);
			break;
		case 6:
			callsub(S_ComboInfo);
			break;
		case 7:
			mes "[Master]";
			mes "See you!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Check Active Combos
//═══════════════════════════════════════════════════════════

S_CheckCombos:
	mes "[Active Combos]";
	mes "Analyzing equipment...";
	next;
	
	.@combos_found = 0;
	.@total_bonus_atk = 0;
	.@total_bonus_def = 0;
	.@total_bonus_hp = 0;
	
	mes "[Detected Combos]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// ════════════════════════════════════
	// COMBO 1: Beginner (Cards)
	// ════════════════════════════════════
	
	if (isequipped(4001, 4002)) {
		mes "^00FF00✓ Beginner Combo^000000";
		mes "  Poring + Fabre Card";
		mes "  Bonus: ^FFD700MDEF +5^000000";
		mes " ";
		.@combos_found++;
	}
	
	// ════════════════════════════════════
	// COMBO 2: Triple Poring
	// ════════════════════════════════════
	
	.@poring_count = isequippedcnt(4001, 4001, 4001);
	
	if (.@poring_count >= 3) {
		mes "^00FF00✓ Triple Poring^000000";
		mes "  3x Poring Card";
		mes "  Bonus: ^FFD700LUK +10, PD +5^000000";
		mes " ";
		.@combos_found++;
	}
	else if (.@poring_count == 2) {
		mes "^FFD700○ Double Poring (Partial)^000000";
		mes "  2/3 Poring Cards";
		mes "  Partial bonus: ^777777LUK +5^000000";
		mes " ";
	}
	
	// ════════════════════════════════════
	// COMBO 3: Beginner Set
	// ════════════════════════════════════
	
	.@has_knife = (getequipid(EQP_HAND_R) == 1201);
	.@has_cotton = (getequipid(EQP_ARMOR) == 2301);
	
	if (.@has_knife && .@has_cotton) {
		mes "^00FF00✓ Beginner Set^000000";
		mes "  Knife + Cotton Shirt";
		mes "  Bonus: ^FFD700ATK +10, DEF +5^000000";
		mes " ";
		.@combos_found++;
		.@total_bonus_atk += 10;
		.@total_bonus_def += 5;
	}
	
	// ════════════════════════════════════
	// COMBO 4: Warrior (Class)
	// ════════════════════════════════════
	
	if (Class == Job_Swordman || Class == Job_Knight || Class == Job_Crusader) {
		.@sword = getequipid(EQP_HAND_R);
		.@armor = getequipid(EQP_ARMOR);
		
		// Check if sword and armor
		.@is_sword = (.@sword >= 1101 && .@sword <= 1170);
		.@is_armor = (.@armor >= 2301 && .@armor <= 2350);
		
		if (.@is_sword && .@is_armor) {
			mes "^FF00FF✓ Warrior Combo^000000";
			mes "  Sword + Armor (Swordman Class)";
			mes "  Bonus: ^FFD700HP +500, ATK +5%^000000";
			mes " ";
			.@combos_found++;
			.@total_bonus_hp += 500;
		}
	}
	
	// ════════════════════════════════════
	// COMBO 5: Advanced Complete Set
	// ════════════════════════════════════
	
	.@full_set = isequippedcnt(1201, 2301, 2403, 5001);
	
	if (.@full_set >= 4) {
		mes "^FFD700✦ MASTER COMPLETE SET! ✦^000000";
		mes "  4/4 Master Set pieces";
		mes "  Bonus: ^FFD700All Stats +10^000000";
		mes "         ^FFD700ATK +50, DEF +30^000000";
		mes " ";
		.@combos_found++;
		.@total_bonus_atk += 50;
		.@total_bonus_def += 30;
	}
	else if (.@full_set == 3) {
		mes "^00FF00○ Master Set (3/4)^000000";
		mes "  Partial bonus: ^777777Stats +5^000000";
		mes " ";
	}
	
	// ════════════════════════════════════
	// COMBO 6: Level Combo
	// ════════════════════════════════════
	
	if (BaseLevel >= 99 && isequipped(1201, 2301)) {
		mes "^FFD700✓ Veteran Combo^000000";
		mes "  Level 99 + Beginner Set";
		mes "  Bonus: ^FFD700EXP Gain +10%^000000";
		mes " ";
		.@combos_found++;
	}
	
	// ════════════════════════════════════
	// SUMMARY
	// ════════════════════════════════════
	
	if (.@combos_found == 0) {
		mes "^777777No active combos at the moment.^000000";
		mes " ";
		mes "Check ^00FF00Complete List^000000 to";
		mes "see available combos!";
	}
	else {
		mes "━━━━━━━━━━━━━━━━━━━━";
		mes "^00FF00Total: " + .@combos_found + " combo(s) active^000000";
		
		if (.@total_bonus_atk > 0 || .@total_bonus_def > 0 || .@total_bonus_hp > 0) {
			mes " ";
			mes "^FFD700Total Bonuses:^000000";
			if (.@total_bonus_atk > 0) mes "• ATK +" + .@total_bonus_atk;
			if (.@total_bonus_def > 0) mes "• DEF +" + .@total_bonus_def;
			if (.@total_bonus_hp > 0) mes "• HP +" + .@total_bonus_hp;
		}
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Complete Combo List
//═══════════════════════════════════════════════════════════

S_ComboList:
	mes "[Combo List]";
	mes "Choose a category:";
	
	switch(select("Card Combos:Equipment Combos:Class Combos:Special Combos:Back")) {
	case 1:
		callsub(S_ComboList_Cards);
		break;
	case 2:
		callsub(S_ComboList_Equipment);
		break;
	case 3:
		callsub(S_ComboList_Class);
		break;
	case 4:
		callsub(S_ComboList_Special);
		break;
	case 5:
		return;
	}
	
	next;
	return;

//───────────────────────────────────────────────────────────
// AUXILIARY SUB: Card Combos
//───────────────────────────────────────────────────────────

S_ComboList_Cards:
	mes "[Card Combos]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	// Combo 1
	mes "[1. Beginner Combo]";
	mes " ";
	mes "^FFD700Items:^000000";
	mes "• Poring Card (4001)";
	mes "• Fabre Card (4002)";
	mes " ";
	mes "^00FF00Bonus:^000000 MDEF +5";
	mes " ";
	.@has = isequipped(4001, 4002);
	mes "Status: " + (.@has ? "^00FF00✓ Active^000000" : "^777777✗ Inactive^000000");
	next;
	
	// Combo 2
	mes "[2. Triple Poring]";
	mes " ";
	mes "^FFD700Items:^000000";
	mes "• 3x Poring Card (4001)";
	mes " ";
	mes "^00FF00Bonus:^000000";
	mes "• LUK +10";
	mes "• Perfect Dodge +5";
	mes " ";
	.@count = isequippedcnt(4001, 4001, 4001);
	if (.@count >= 3) {
		mes "Status: ^00FF00✓ Active^000000";
	}
	else {
		mes "Status: ^777777✗ " + .@count + "/3^000000";
	}
	next;
	
	// Combo 3
	mes "[3. Elemental Combo]";
	mes " ";
	mes "^FFD700Items:^000000";
	mes "• Fire Card (4xxx)";
	mes "• Water Card (4xxx)";
	mes " ";
	mes "^00FF00Bonus:^000000";
	mes "• Fire Resistance +20%";
	mes "• Water Resistance +20%";
	next;
	
	return;

//───────────────────────────────────────────────────────────
// AUXILIARY SUB: Equipment Combos
//───────────────────────────────────────────────────────────

S_ComboList_Equipment:
	mes "[Equipment Combos]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[1. Beginner Set]";
	mes " ";
	mes "^FFD700Items:^000000";
	mes "• Knife (1201)";
	mes "• Cotton Shirt (2301)";
	mes " ";
	mes "^00FF00Bonus:^000000";
	mes "• ATK +10";
	mes "• DEF +5";
	mes " ";
	.@has = (getequipid(EQP_HAND_R) == 1201 && getequipid(EQP_ARMOR) == 2301);
	mes "Status: " + (.@has ? "^00FF00✓ Active^000000" : "^777777✗ Inactive^000000");
	next;
	
	mes "[2. Master Set]";
	mes " ";
	mes "^FFD700Items:^000000";
	mes "• Knife (1201)";
	mes "• Cotton Shirt (2301)";
	mes "• Sandals (2403)";
	mes "• Cap (5001)";
	mes " ";
	mes "^00FF00Progressive Bonuses:^000000";
	mes "• 2 pieces: Stats +3";
	mes "• 3 pieces: Stats +5, ATK +20";
	mes "• 4 pieces: Stats +10, ATK +50, DEF +30";
	mes " ";
	.@count = isequippedcnt(1201, 2301, 2403, 5001);
	mes "Status: ^FFD700" + .@count + "/4 pieces^000000";
	next;
	
	return;

//───────────────────────────────────────────────────────────
// AUXILIARY SUB: Class Combos
//───────────────────────────────────────────────────────────

S_ComboList_Class:
	mes "[Class Combos]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[1. Warrior Set]";
	mes " ";
	mes "^FFD700Requirements:^000000";
	mes "• Class: Swordman/Knight/Crusader";
	mes "• Any Sword";
	mes "• Any Armor";
	mes " ";
	mes "^00FF00Bonus:^000000";
	mes "• HP +500";
	mes "• ATK +5%";
	next;
	
	mes "[2. Mage Set]";
	mes " ";
	mes "^FFD700Requirements:^000000";
	mes "• Class: Magician/Wizard/Sage";
	mes "• Any Rod";
	mes "• Any Robe";
	mes " ";
	mes "^00FF00Bonus:^000000";
	mes "• SP +200";
	mes "• MATK +10%";
	next;
	
	return;

//───────────────────────────────────────────────────────────
// AUXILIARY SUB: Special Combos
//───────────────────────────────────────────────────────────

S_ComboList_Special:
	mes "[Special Combos]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	next;
	
	mes "[1. Veteran Combo]";
	mes " ";
	mes "^FFD700Requirements:^000000";
	mes "• Base Level 99";
	mes "• Complete Beginner Set";
	mes " ";
	mes "^00FF00Bonus:^000000";
	mes "• EXP Gain +10%";
	mes "• Drop Rate +5%";
	next;
	
	mes "[2. Guild Master Combo]";
	mes " ";
	mes "^FFD700Requirements:^000000";
	mes "• Guild Master";
	mes "• Full Master Set";
	mes "• Guild Level 10+";
	mes " ";
	mes "^00FF00Bonus:^000000";
	mes "• All Stats +15";
	mes "• HP/SP +20%";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Recommendations
//═══════════════════════════════════════════════════════════

S_Recommendations:
	mes "[Recommendations]";
	mes "Analyzing your inventory and equipment...";
	next;
	
	getinventorylist;
	
	// Check which items player has
	.@has_poring = 0;
	.@has_fabre = 0;
	.@has_knife = 0;
	.@has_cotton = 0;
	.@has_sandals = 0;
	.@has_cap = 0;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		switch (@inventorylist_id[.@i]) {
		case 4001: .@has_poring++; break;
		case 4002: .@has_fabre++; break;
		case 1201: .@has_knife = 1; break;
		case 2301: .@has_cotton = 1; break;
		case 2403: .@has_sandals = 1; break;
		case 5001: .@has_cap = 1; break;
		}
	}
	
	mes "[Personalized Recommendations]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@recommendations = 0;
	
	// Recommend Beginner Combo
	if (.@has_poring > 0 && .@has_fabre > 0) {
		if (!isequipped(4001, 4002)) {
			mes "^FFD700→ Beginner Combo (Cards)^000000";
			mes "  You have the items!";
			mes "  ^00FF00Action:^000000 Equip Poring + Fabre Card";
			mes "  ^FFD700Gain:^000000 MDEF +5";
			mes " ";
			.@recommendations++;
		}
	}
	
	// Recommend Triple Poring
	if (.@has_poring >= 3) {
		.@current = isequippedcnt(4001, 4001, 4001);
		if (.@current < 3) {
			mes "^FFD700→ Triple Poring^000000";
			mes "  You have " + .@has_poring + " Poring Cards!";
			mes "  ^00FF00Action:^000000 Equip 3 of them";
			mes "  ^FFD700Gain:^000000 LUK +10, PD +5";
			mes " ";
			.@recommendations++;
		}
	}
	
	// Recommend Beginner Set
	if (.@has_knife && .@has_cotton) {
		if (getequipid(EQP_HAND_R) != 1201 || getequipid(EQP_ARMOR) != 2301) {
			mes "^FFD700→ Beginner Set^000000";
			mes "  ^00FF00Action:^000000 Equip Knife + Cotton Shirt";
			mes "  ^FFD700Gain:^000000 ATK +10, DEF +5";
			mes " ";
			.@recommendations++;
		}
	}
	
	// Recommend Master Set
	.@set_items = .@has_knife + .@has_cotton + .@has_sandals + .@has_cap;
	
	if (.@set_items >= 2) {
		.@equipped = isequippedcnt(1201, 2301, 2403, 5001);
		
		if (.@equipped < .@set_items) {
			mes "^FFD700→ Master Set^000000";
			mes "  You have " + .@set_items + "/4 pieces!";
			mes "  ^00FF00Action:^000000 Equip all for progressive combos";
			
			if (.@set_items >= 4) {
				mes "  ^FFD700Gain (4/4):^000000 Stats +10, ATK +50, DEF +30";
			}
			else if (.@set_items >= 3) {
				mes "  ^FFD700Gain (3/4):^000000 Stats +5, ATK +20";
			}
			else {
				mes "  ^FFD700Gain (2/4):^000000 Stats +3";
			}
			mes " ";
			.@recommendations++;
		}
	}
	
	// Recommend farming
	if (.@recommendations == 0 || .@recommendations < 2) {
		mes "^0000FF→ Farm Recommendation:^000000";
		mes "  Farm the following items:";
		mes " ";
		
		if (.@has_poring == 0) mes "  • Poring Card (for combos)";
		if (.@has_fabre == 0) mes "  • Fabre Card (for combos)";
		if (!.@has_knife) mes "  • Knife (Beginner Set)";
		if (!.@has_cotton) mes "  • Cotton Shirt (Beginner Set)";
		
		.@recommendations++;
	}
	
	if (.@recommendations == 0) {
		mes "^777777No recommendations at the moment.^000000";
		mes " ";
		mes "You are well equipped!";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Build Analyzer
//═══════════════════════════════════════════════════════════

S_Analyzer:
	mes "[Build Analyzer]";
	mes "Analyzing your current build...";
	next;
	
	mes "[Complete Analysis]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Count active combos
	.@combos = 0;
	
	if (isequipped(4001, 4002)) .@combos++;
	if (isequippedcnt(4001, 4001, 4001) >= 3) .@combos++;
	if (getequipid(EQP_HAND_R) == 1201 && getequipid(EQP_ARMOR) == 2301) .@combos++;
	
	mes "^00FF00Active Combos:^000000 " + .@combos;
	mes " ";
	
	// Evaluate build
	if (.@combos >= 3) {
		mes "^FFD700Rating: EXCELLENT!^000000";
		mes "Your build is optimized!";
	}
	else if (.@combos >= 2) {
		mes "^00FF00Rating: GOOD^000000";
		mes "Good use of synergies!";
	}
	else if (.@combos >= 1) {
		mes "^777777Rating: REGULAR^000000";
		mes "Consider adding more combos!";
	}
	else {
		mes "^FF0000Rating: BASIC^000000";
		mes "You're not using combos!";
		mes "Check ^00FF00Recommendations^000000!";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Simulator
//═══════════════════════════════════════════════════════════

S_Simulator:
	mes "[Combo Simulator]";
	mes "Simulate item combinations!";
	mes " ";
	mes "^777777(Advanced system)^000000";
	next;
	
	mes "[Simulator]";
	mes "Choose items to simulate";
	mes "and see which combos are activated!";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Information
//═══════════════════════════════════════════════════════════

S_ComboInfo:
	mes "[Combo Information]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00What are Combos?^000000";
	mes " ";
	mes "Combos are special bonuses activated";
	mes "when you equip certain";
	mes "items together!";
	next;
	
	mes "[Info]";
	mes "^FFD700How Do They Work?^000000";
	mes " ";
	mes "1. Equip required items";
	mes "2. Combo activates AUTOMATICALLY";
	mes "3. Bonuses applied instantly";
	mes "4. Unequip = lose bonus";
	next;
	
	mes "[Info]";
	mes "^0000FFCombo Types:^000000";
	mes " ";
	mes "• ^00FF00Cards^000000: 2+ cards together";
	mes "• ^FFD700Sets^000000: Matching equipment";
	mes "• ^FF00FFQuantity^000000: X identical items";
	mes "• ^0000FFClass^000000: Class + Equipment";
	mes "• ^FF0000Special^000000: Multiple conditions";
	next;
	
	mes "[Info]";
	mes "^00FF00Important Tips:^000000";
	mes " ";
	mes "• Use ^FFD700Recommendations^000000 for suggestions";
	mes "• ^00FF00Analyzer^000000 evaluates your build";
	mes "• Combos can be PROGRESSIVE";
	mes "• Some require specific class";
	mes "• Plan your build ahead!";
	next;
	
	return;
}
```

---

## 📚 Summary

You learned:

✅ **isequipped** - Check multiple items  
✅ **isequippedcnt** - Count equipped items  
✅ **Combo types** - Cards, sets, class, special  
✅ **Automatic detection** - Intelligent system  
✅ **Recommendations** - Personalized suggestions  
✅ **Progressive combos** - Bonuses by quantity  
✅ **Analyzer** - Evaluate current build  
✅ **Synergies** - Combine items strategically  

### Mastery Checklist

- [ ] Can I use isequipped and isequippedcnt?
- [ ] Do I create balanced combos?
- [ ] Do I implement automatic detection?
- [ ] Do I make intelligent recommendations?
- [ ] Do I consider progressive combos?
- [ ] Do I document combos clearly?

---

**[→ Next Lesson: Item Scripts](lesson-16-item-scripts.md)**

[← Previous Lesson](lesson-14-item-bindings.md) | [Back to Module](README.md)
