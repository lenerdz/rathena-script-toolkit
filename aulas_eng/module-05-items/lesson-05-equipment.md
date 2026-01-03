# Lesson 05: Equipment and Slots

## 🎯 Lesson Objective

Completely master rAthena's equipment system, learning to check, manipulate and manage all equipment slots, including refine detection, cards and creation of intelligent management systems.

**Estimated duration:** 2h30  
**Level:** Intermediate  
**Prerequisite:** Lesson 04 (getinventorylist)

---

## 📖 Equipment System

### Real World Analogy

```
RPG DOLL:

You have slots to equip:
├─ Head (hat)
├─ Body (armor)
├─ Hands (weapons/shield)
├─ Feet (shoes)
└─ Accessories (rings)

RAGNAROK = Same structure!
Each slot has a code (EQP_*)
```

---

## 🎮 Equipment Slots (EQP Constants)

### Complete Slot Table

```javascript
//═══════════════════════════════════════════════════════════
// EQUIPMENT LOCATION CONSTANTS
//═══════════════════════════════════════════════════════════

/*
┌──────────────────────────┬────────┬──────────────────────┐
│ CONSTANT                 │ VALUE  │ DESCRIPTION          │
├──────────────────────────┼────────┼──────────────────────┤
│ EQP_HEAD_LOW             │ 1      │ Mouth/Lower Head     │
│ EQP_HAND_R               │ 2      │ Right Hand           │
│ EQP_GARMENT              │ 4      │ Mantle/Cape          │
│ EQP_ACC_L                │ 8      │ Left Accessory       │
│ EQP_ARMOR                │ 16     │ Armor/Body           │
│ EQP_HAND_L               │ 32     │ Left Hand/Shield     │
│ EQP_SHOES                │ 64     │ Shoes/Boots          │
│ EQP_ACC_R                │ 128    │ Right Accessory      │
│ EQP_HEAD_TOP             │ 256    │ Top Head             │
│ EQP_HEAD_MID             │ 512    │ Mid Head             │
│ EQP_COSTUME_HEAD_TOP     │ 1024   │ Visual Head Top      │
│ EQP_COSTUME_HEAD_MID     │ 2048   │ Visual Head Mid      │
│ EQP_COSTUME_HEAD_LOW     │ 4096   │ Visual Head Low      │
│ EQP_COSTUME_GARMENT      │ 8192   │ Visual Mantle        │
│ EQP_AMMO                 │ 32768  │ Ammo/Arrows          │
│ EQP_SHADOW_ARMOR         │ 65536  │ Shadow Armor         │
│ EQP_SHADOW_WEAPON        │ 131072 │ Shadow Weapon        │
│ EQP_SHADOW_SHIELD        │ 262144 │ Shadow Shield        │
│ EQP_SHADOW_SHOES         │ 524288 │ Shadow Shoes         │
│ EQP_SHADOW_ACC_R         │1048576 │ Shadow Accessory R   │
│ EQP_SHADOW_ACC_L         │2097152 │ Shadow Accessory L   │
└──────────────────────────┴────────┴──────────────────────┘
*/

//═══════════════════════════════════════════════════════════
// CHARACTER VISUALIZATION
//═══════════════════════════════════════════════════════════

/*
        [EQP_HEAD_TOP]  ← Top
        [EQP_HEAD_MID]  ← Mid
        [EQP_HEAD_LOW]  ← Mouth
              |
    [EQP_GARMENT]       ← Mantle (back)
              |
      [EQP_ARMOR]       ← Body
        /     \
 [EQP_HAND_L] [EQP_HAND_R]  ← Hands
              |
      [EQP_SHOES]       ← Feet

[EQP_ACC_L]  [EQP_ACC_R]    ← Accessories
*/
```

---

## 🔍 Check Commands

### 1. getequipid - Get Equipped Item ID

```javascript
//═══════════════════════════════════════════════════════════
// SYNTAX: getequipid
//═══════════════════════════════════════════════════════════

.@item_id = getequipid(<slot>);

// RETURNS:
// - Item ID (> 0) if something is equipped
// - -1 if slot is empty
// - 0 on error

//═══════════════════════════════════════════════════════════
// EXAMPLE 1: Check weapon
//═══════════════════════════════════════════════════════════

.@weapon_id = getequipid(EQP_HAND_R);

if (.@weapon_id > 0) {
	.@name$ = getitemname(.@weapon_id);
	mes "Equipped weapon: " + .@name$;
}
else {
	mes "You have no weapon equipped.";
}

//═══════════════════════════════════════════════════════════
// EXAMPLE 2: Check all main equipment
//═══════════════════════════════════════════════════════════

mes "[Your Equipment]";
mes "━━━━━━━━━━━━━━━━━━━━━━━━";
mes " ";

// Check each slot
.@weapon = getequipid(EQP_HAND_R);
.@shield = getequipid(EQP_HAND_L);
.@armor = getequipid(EQP_ARMOR);
.@shoes = getequipid(EQP_SHOES);

mes "^00FF00Weapon:^000000 " + ((.@weapon > 0) ? getitemname(.@weapon) : "(Empty)");
mes "^00FF00Shield:^000000 " + ((.@shield > 0) ? getitemname(.@shield) : "(Empty)");
mes "^00FF00Armor:^000000 " + ((.@armor > 0) ? getitemname(.@armor) : "(Empty)");
mes "^00FF00Shoes:^000000 " + ((.@shoes > 0) ? getitemname(.@shoes) : "(Empty)");

//═══════════════════════════════════════════════════════════
// EXAMPLE 3: Check using arrays
//═══════════════════════════════════════════════════════════

setarray .@slots[0],
	EQP_HEAD_TOP,
	EQP_ARMOR,
	EQP_HAND_R,
	EQP_HAND_L,
	EQP_SHOES;

setarray .@names$[0],
	"Head",
	"Armor",
	"Weapon",
	"Shield",
	"Shoes";

mes "[Complete Check]";
mes " ";

for (.@i = 0; .@i < getarraysize(.@slots); .@i++) {
	.@id = getequipid(.@slots[.@i]);
	
	mes "^FFD700" + .@names$[.@i] + ":^000000";
	
	if (.@id > 0) {
		mes "  " + getitemname(.@id);
	}
	else {
		mes "  ^777777(Empty)^000000";
	}
}
```

### 2. getequipname - Direct Name (Shortcut)

```javascript
//═══════════════════════════════════════════════════════════
// SYNTAX: getequipname
//═══════════════════════════════════════════════════════════

.@name$ = getequipname(<slot>);

// RETURNS:
// - Name of equipped item
// - Empty string if slot empty

//═══════════════════════════════════════════════════════════
// COMPARISON: getequipid vs getequipname
//═══════════════════════════════════════════════════════════

// METHOD 1: With getequipid (2 steps)
.@id = getequipid(EQP_ARMOR);
.@name$ = getitemname(.@id);

// METHOD 2: With getequipname (1 step)
.@name$ = getequipname(EQP_ARMOR);

// BOTH return the same result!

//═══════════════════════════════════════════════════════════
// EXAMPLE: Practical use
//═══════════════════════════════════════════════════════════

mes "[Equipment]";
mes "Armor: " + getequipname(EQP_ARMOR);
mes "Shoes: " + getequipname(EQP_SHOES);
mes "Mantle: " + getequipname(EQP_GARMENT);

// IMPORTANT: Use getequipid when you need the ID!
// Use getequipname only when you need the name.
```

### 3. getequiprefinerycnt - Refine Level

```javascript
//═══════════════════════════════════════════════════════════
// SYNTAX: getequiprefinerycnt
//═══════════════════════════════════════════════════════════

.@refine = getequiprefinerycnt(<slot>);

// RETURNS:
// - Refine level (0-10 or more)
// - 0 if no refine OR if slot is empty

//═══════════════════════════════════════════════════════════
// EXAMPLE 1: Check weapon refine
//═══════════════════════════════════════════════════════════

.@refine = getequiprefinerycnt(EQP_HAND_R);
.@weapon = getequipid(EQP_HAND_R);

if (.@weapon > 0) {
	.@name$ = getitemname(.@weapon);
	
	if (.@refine > 0) {
		mes "Your weapon: ^FFD700+" + .@refine + " " + .@name$ + "^000000";
	}
	else {
		mes "Your weapon: " + .@name$ + " (no refine)";
	}
}
else {
	mes "You have no weapon equipped.";
}

//═══════════════════════════════════════════════════════════
// EXAMPLE 2: Calculate total refine
//═══════════════════════════════════════════════════════════

mes "[Total Refine]";
mes " ";

.@total_refine = 0;

// Slots that can be refined
setarray .@slots[0],
	EQP_HEAD_TOP,
	EQP_ARMOR,
	EQP_HAND_R,
	EQP_HAND_L,
	EQP_GARMENT,
	EQP_SHOES;

for (.@i = 0; .@i < getarraysize(.@slots); .@i++) {
	.@refine = getequiprefinerycnt(.@slots[.@i]);
	.@total_refine += .@refine;
	
	if (.@refine > 0) {
		.@name$ = getequipname(.@slots[.@i]);
		mes "• +" + .@refine + " " + .@name$;
	}
}

mes " ";
mes "^FFD700Total Refine: +" + .@total_refine + "^000000";

//═══════════════════════════════════════════════════════════
// EXAMPLE 3: Bonus for high refine
//═══════════════════════════════════════════════════════════

.@weapon_refine = getequiprefinerycnt(EQP_HAND_R);

mes "[Quest: Powerful Weapon]";
mes " ";

if (.@weapon_refine >= 7) {
	mes "^00FF00Your weapon is +" + .@weapon_refine + "!^000000";
	mes "You are eligible for the quest!";
	next;
	
	// Give reward
	getitem 501, 100;
	mes "Reward: 100 Red Potions!";
}
else {
	mes "You need a weapon +7 or higher.";
	mes "Your weapon: +" + .@weapon_refine;
}
```

### 4. isequipped - Check Equipped Item/Card

```javascript
//═══════════════════════════════════════════════════════════
// SYNTAX: isequipped
//═══════════════════════════════════════════════════════════

isequipped(<item_id>)
isequipped(<item_id1>, <item_id2>, ...)

// RETURNS:
// - 1 (true) if ALL items/cards are equipped
// - 0 (false) otherwise

//═══════════════════════════════════════════════════════════
// IMPORTANT: Detects both equipment and cards!
//═══════════════════════════════════════════════════════════

//═══════════════════════════════════════════════════════════
// EXAMPLE 1: Check specific card
//═══════════════════════════════════════════════════════════

if (isequipped(4001)) {  // Poring Card
	mes "^00FF00You have Poring Card equipped!^000000";
	mes "Bonus: LUK +2, FLEE +1";
}
else {
	mes "You don't have Poring Card equipped.";
}

//═══════════════════════════════════════════════════════════
// EXAMPLE 2: Card combo (2 cards)
//═══════════════════════════════════════════════════════════

if (isequipped(4001, 4002)) {  // Poring + Fabre
	mes "^FFD700COMBO ACTIVATED!^000000";
	mes "Poring + Fabre Card";
	mes " ";
	mes "Special Bonus:";
	mes "ATK +10, MATK +10";
	
	// Apply bonus (example)
	// bonus bAtk, 10;
	// bonus bMatk, 10;
}

//═══════════════════════════════════════════════════════════
// EXAMPLE 3: Check complete set
//═══════════════════════════════════════════════════════════

// Eden Set (example)
if (isequipped(13041, 2589, 2424, 2115)) {
	// Weapon + Armor + Shoes + Shield
	mes "^00FF00COMPLETE EDEN SET!^000000";
	mes " ";
	mes "Set Bonus:";
	mes "• HP +1000";
	mes "• DEF +50";
	mes "• FLEE +10";
}

//═══════════════════════════════════════════════════════════
// EXAMPLE 4: Quest requiring specific equipment
//═══════════════════════════════════════════════════════════

mes "[Royal Guard]";
mes "Only members with the Royal Set";
mes "can enter the castle!";
next;

// Check set
.@has_helm = isequipped(5024);   // Crown
.@has_armor = isequipped(2353);  // Holy Robe
.@has_shoes = isequipped(2428);  // Shoes

if (.@has_helm && .@has_armor && .@has_shoes) {
	mes "[Guard]";
	mes "^00FF00Identified! You may enter!^000000";
	warp "prt_castle", 100, 100;
	close;
}
else {
	mes "[Guard]";
	mes "^FF0000You don't have the complete Royal Set!^000000";
	mes " ";
	mes "Missing:";
	if (!.@has_helm) mes "• Crown";
	if (!.@has_armor) mes "• Holy Robe";
	if (!.@has_shoes) mes "• Shoes";
	close;
}
```

### 5. isequippedcnt - Count Items/Cards

```javascript
//═══════════════════════════════════════════════════════════
// SYNTAX: isequippedcnt
//═══════════════════════════════════════════════════════════

.@count = isequippedcnt(<item_id1>, <item_id2>, ...);

// RETURNS:
// - How many of the listed items are equipped

//═══════════════════════════════════════════════════════════
// EXAMPLE 1: Count cards from a list
//═══════════════════════════════════════════════════════════

// Count how many of these cards are equipped
.@count = isequippedcnt(4001, 4002, 4003, 4004);
// Poring, Fabre, Pupa, Drops

mes "[Card Analysis]";
mes "You have ^00FF00" + .@count + "^000000 cards";
mes "from the Basic series equipped!";

//═══════════════════════════════════════════════════════════
// EXAMPLE 2: Progressive bonus
//═══════════════════════════════════════════════════════════

.@card_count = isequippedcnt(4001, 4002, 4003);

mes "[Progressive Bonus]";
mes " ";
mes "Cards equipped: " + .@card_count;
mes " ";

switch (.@card_count) {
case 0:
	mes "No bonus.";
	break;
case 1:
	mes "^00FF00Bonus 1:^000000 ATK +5";
	break;
case 2:
	mes "^FFD700Bonus 2:^000000 ATK +15, DEF +5";
	break;
case 3:
	mes "^FF0000MAXIMUM BONUS!^000000";
	mes "ATK +30, DEF +15, HP +500";
	break;
}

//═══════════════════════════════════════════════════════════
// EXAMPLE 3: Ranking system
//═══════════════════════════════════════════════════════════

// List of rare cards
.@rare_count = isequippedcnt(4302, 4128, 4148, 4131);
// MVP cards

mes "[Power Ranking]";
mes " ";

if (.@rare_count >= 3) {
	mes "Rank: ^FF0000S (Legendary)^000000";
}
else if (.@rare_count == 2) {
	mes "Rank: ^FFD700A (Epic)^000000";
}
else if (.@rare_count == 1) {
	mes "Rank: ^00FF00B (Rare)^000000";
}
else {
	mes "Rank: ^777777C (Common)^000000";
}

mes "MVPs equipped: " + .@rare_count;
```

---

## ⚙️ Manipulation Commands

### equip - Equip Item

```javascript
//═══════════════════════════════════════════════════════════
// SYNTAX: equip
//═══════════════════════════════════════════════════════════

equip <item_id>;

// Equips item automatically in correct slot

//═══════════════════════════════════════════════════════════
// EXAMPLE 1: Equip armor
//═══════════════════════════════════════════════════════════

if (countitem(2301) > 0) {  // Cotton Shirt
	equip 2301;
	mes "Cotton Shirt equipped!";
}
else {
	mes "You don't have Cotton Shirt!";
}

//═══════════════════════════════════════════════════════════
// EXAMPLE 2: Automatically swap weapon
//═══════════════════════════════════════════════════════════

mes "[NPC]";
mes "I'll give you a Sword and equip it!";
next;

// Give item
getitem 1101, 1;  // Sword

// Equip automatically
equip 1101;

mes "[NPC]";
mes "^00FF00Sword equipped automatically!^000000";

//═══════════════════════════════════════════════════════════
// EXAMPLE 3: Check if already has something equipped
//═══════════════════════════════════════════════════════════

.@current_weapon = getequipid(EQP_HAND_R);

if (.@current_weapon > 0) {
	mes "You already have weapon equipped:";
	mes getitemname(.@current_weapon);
	mes " ";
	mes "Do you want to swap for Sword?";
	next;
	
	if (select("Yes:No") == 2) {
		close;
	}
}

// Equip new weapon (unequips old one automatically)
if (countitem(1101) > 0) {
	equip 1101;
	mes "Sword equipped!";
}
```

### unequip - Unequip Slot

```javascript
//═══════════════════════════════════════════════════════════
// SYNTAX: unequip
//═══════════════════════════════════════════════════════════

unequip <slot>;

// Removes item from specified slot

//═══════════════════════════════════════════════════════════
// EXAMPLE 1: Remove weapon
//═══════════════════════════════════════════════════════════

if (getequipid(EQP_HAND_R) > 0) {
	unequip EQP_HAND_R;
	mes "Weapon removed!";
}
else {
	mes "You have no weapon equipped.";
}

//═══════════════════════════════════════════════════════════
// EXAMPLE 2: Remove all equipment
//═══════════════════════════════════════════════════════════

mes "[NPC]";
mes "I'll remove all your equipment!";
next;

setarray .@slots[0],
	EQP_HEAD_TOP,
	EQP_HEAD_MID,
	EQP_HEAD_LOW,
	EQP_ARMOR,
	EQP_HAND_R,
	EQP_HAND_L,
	EQP_GARMENT,
	EQP_SHOES,
	EQP_ACC_R,
	EQP_ACC_L;

.@removed = 0;

for (.@i = 0; .@i < getarraysize(.@slots); .@i++) {
	if (getequipid(.@slots[.@i]) > 0) {
		unequip .@slots[.@i];
		.@removed++;
	}
}

mes "[NPC]";
mes "Removed: " + .@removed + " equipment!";

//═══════════════════════════════════════════════════════════
// EXAMPLE 3: Quest requiring equipment removal
//═══════════════════════════════════════════════════════════

mes "[Monk]";
mes "To enter the sacred temple,";
mes "you must remove your weapons.";
next;

.@weapon = getequipid(EQP_HAND_R);
.@shield = getequipid(EQP_HAND_L);

if (.@weapon > 0 || .@shield > 0) {
	mes "[Monk]";
	mes "I'll keep your weapons safe.";
	next;
	
	// Save what was equipped
	#temp_weapon = .@weapon;
	#temp_shield = .@shield;
	
	// Remove
	if (.@weapon > 0) unequip EQP_HAND_R;
	if (.@shield > 0) unequip EQP_HAND_L;
	
	mes "[Monk]";
	mes "Ready! You may enter.";
	warp "temple", 100, 100;
	close;
}

mes "[Monk]";
mes "You are already unarmed. Enter!";
close;
```

---

## 🎓 Complete Project: Equipment Manager

```javascript
//═══════════════════════════════════════════════════════════
// PROJECT: EQUIPMENT MANAGER
// Complete equipment management system
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Equipment Manager	4_M_SMITH	{
	
	mes "[Equipment Manager]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  EQUIPMENT MANAGER       ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Complete management";
	mes "of your equipment!";
	next;
	
	while(1) {
		mes "[Manager]";
		mes "What would you like to do?";
		
		switch(select("View Equipped:Refine Analysis:Check Cards:Quick Swap:Remove All:Statistics:Exit")) {
		case 1:
			callsub(S_ShowEquipped);
			break;
		case 2:
			callsub(S_RefineAnalysis);
			break;
		case 3:
			callsub(S_CardCheck);
			break;
		case 4:
			callsub(S_QuickSwap);
			break;
		case 5:
			callsub(S_RemoveAll);
			break;
		case 6:
			callsub(S_Statistics);
			break;
		case 7:
			mes "[Manager]";
			mes "See you!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: View Equipped
//═══════════════════════════════════════════════════════════

S_ShowEquipped:
	mes "[Current Equipment]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	next;
	
	// Slot arrays
	setarray .@slots[0],
		EQP_HEAD_TOP,
		EQP_HEAD_MID,
		EQP_HEAD_LOW,
		EQP_ARMOR,
		EQP_HAND_R,
		EQP_HAND_L,
		EQP_GARMENT,
		EQP_SHOES,
		EQP_ACC_R,
		EQP_ACC_L;
	
	setarray .@names$[0],
		"Head (Top)",
		"Head (Mid)",
		"Head (Low)",
		"Armor",
		"Right Hand",
		"Left Hand",
		"Mantle",
		"Shoes",
		"Accessory (R)",
		"Accessory (L)";
	
	.@equipped_count = 0;
	
	mes "[Your Equipment]";
	mes " ";
	
	for (.@i = 0; .@i < getarraysize(.@slots); .@i++) {
		.@id = getequipid(.@slots[.@i]);
		
		mes "^FFD700" + .@names$[.@i] + ":^000000";
		
		if (.@id > 0) {
			.@name$ = getitemname(.@id);
			.@refine = getequiprefinerycnt(.@slots[.@i]);
			
			// Add refine if has
			if (.@refine > 0) {
				.@name$ = "^00FF00+" + .@refine + "^000000 " + .@name$;
			}
			
			mes "  " + .@name$;
			.@equipped_count++;
		}
		else {
			mes "  ^777777(Empty)^000000";
		}
		
		// Pagination
		if (.@i == 4 || .@i == 7) {
			next;
			mes "[Equipment - Cont.]";
			mes " ";
		}
	}
	
	next;
	
	mes "[Summary]";
	mes "Occupied slots: ^00FF00" + .@equipped_count + "/10^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Refine Analysis
//═══════════════════════════════════════════════════════════

S_RefineAnalysis:
	mes "[Refine Analysis]";
	mes "Analyzing equipment...";
	next;
	
	// Slots that can have refine
	setarray .@slots[0],
		EQP_HEAD_TOP,
		EQP_ARMOR,
		EQP_HAND_R,
		EQP_HAND_L,
		EQP_GARMENT,
		EQP_SHOES;
	
	setarray .@names$[0],
		"Head",
		"Armor",
		"Weapon (R)",
		"Shield/Weapon (L)",
		"Mantle",
		"Shoes";
	
	.@total_refine = 0;
	.@equipped_count = 0;
	.@refined_count = 0;
	.@max_refine = 0;
	.@max_item$ = "";
	
	mes "[Refined Equipment]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	for (.@i = 0; .@i < getarraysize(.@slots); .@i++) {
		.@id = getequipid(.@slots[.@i]);
		
		if (.@id > 0) {
			.@equipped_count++;
			.@refine = getequiprefinerycnt(.@slots[.@i]);
			.@total_refine += .@refine;
			
			if (.@refine > 0) {
				.@name$ = getitemname(.@id);
				mes "• " + .@names$[.@i] + ": ^00FF00+" + .@refine + "^000000 " + .@name$;
				.@refined_count++;
				
				// Track highest
				if (.@refine > .@max_refine) {
					.@max_refine = .@refine;
					.@max_item$ = .@name$;
				}
			}
		}
	}
	
	if (.@refined_count == 0) {
		mes "^777777No refined equipment.^000000";
	}
	
	next;
	
	// Statistics
	mes "[Refine Statistics]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Equipped: " + .@equipped_count;
	mes "Refined: ^00FF00" + .@refined_count + "^000000";
	mes "Total refine: ^FFD700+" + .@total_refine + "^000000";
	
	if (.@equipped_count > 0) {
		.@average = .@total_refine / .@equipped_count;
		mes "Average: ^00FF00+" + .@average + "^000000";
	}
	
	if (.@max_refine > 0) {
		mes " ";
		mes "Highest refine:";
		mes "^FF0000+" + .@max_refine + " " + .@max_item$ + "^000000";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Check Cards
//═══════════════════════════════════════════════════════════

S_CardCheck:
	mes "[Card Check]";
	mes "Analyzing equipped cards...";
	next;
	
	getinventorylist;
	
	.@total_cards = 0;
	
	mes "[Equipped Cards]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Look for equipment with cards
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		// If equipped AND has card
		if (@inventorylist_equip[.@i] > 0 && @inventorylist_card1[.@i] > 0) {
			.@id = @inventorylist_id[.@i];
			.@name$ = getitemname(.@id);
			
			// Show refine if has
			.@refine = @inventorylist_refine[.@i];
			if (.@refine > 0) {
				.@name$ = "+" + .@refine + " " + .@name$;
			}
			
			mes "^FFD700" + .@name$ + ":^000000";
			
			// List all cards
			if (@inventorylist_card1[.@i] > 0) {
				.@card$ = getitemname(@inventorylist_card1[.@i]);
				mes "  • " + .@card$;
				.@total_cards++;
			}
			if (@inventorylist_card2[.@i] > 0) {
				.@card$ = getitemname(@inventorylist_card2[.@i]);
				mes "  • " + .@card$;
				.@total_cards++;
			}
			if (@inventorylist_card3[.@i] > 0) {
				.@card$ = getitemname(@inventorylist_card3[.@i]);
				mes "  • " + .@card$;
				.@total_cards++;
			}
			if (@inventorylist_card4[.@i] > 0) {
				.@card$ = getitemname(@inventorylist_card4[.@i]);
				mes "  • " + .@card$;
				.@total_cards++;
			}
			
			mes " ";
		}
	}
	
	if (.@total_cards == 0) {
		mes "^777777No cards equipped.^000000";
	}
	else {
		mes "Total cards: ^00FF00" + .@total_cards + "^000000";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Quick Swap
//═══════════════════════════════════════════════════════════

S_QuickSwap:
	mes "[Quick Swap]";
	mes "What do you want to swap?";
	
	switch(select("Weapon:Armor:Accessories:Back")) {
	case 1:
		callsub(S_SwapWeapon);
		break;
	case 2:
		callsub(S_SwapArmor);
		break;
	case 3:
		callsub(S_SwapAccessories);
		break;
	case 4:
		return;
	}
	
	next;
	return;

//───────────────────────────────────────────────────────────
// SUB: Swap Weapon
//───────────────────────────────────────────────────────────

S_SwapWeapon:
	.@current = getequipid(EQP_HAND_R);
	
	mes "[Swap Weapon]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Equipped:";
	
	if (.@current > 0) {
		.@refine = getequiprefinerycnt(EQP_HAND_R);
		.@name$ = getitemname(.@current);
		
		if (.@refine > 0) {
			mes "^FFD700+" + .@refine + " " + .@name$ + "^000000";
		}
		else {
			mes .@name$;
		}
	}
	else {
		mes "^777777(None)^000000";
	}
	
	next;
	
	// List available weapons
	getinventorylist;
	
	cleararray .@weapons[0], 0, 100;
	cleararray .@weapon_idx[0], 0, 100;
	.@weapon_count = 0;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		.@type = getiteminfo(@inventorylist_id[.@i], 2);
		
		// If is weapon AND not equipped
		if (.@type == IT_WEAPON && @inventorylist_equip[.@i] == 0) {
			.@weapons[.@weapon_count] = @inventorylist_id[.@i];
			.@weapon_idx[.@weapon_count] = .@i;
			.@weapon_count++;
		}
	}
	
	if (.@weapon_count == 0) {
		mes "[Swap Weapon]";
		mes "^FF0000No weapons available!^000000";
		next;
		return;
	}
	
	// Create menu
	mes "[Choose a Weapon]";
	mes " ";
	
	.@menu$ = "";
	
	for (.@i = 0; .@i < .@weapon_count; .@i++) {
		.@idx = .@weapon_idx[.@i];
		.@name$ = getitemname(.@weapons[.@i]);
		
		// Add refine if has
		if (@inventorylist_refine[.@idx] > 0) {
			.@name$ = "+" + @inventorylist_refine[.@idx] + " " + .@name$;
		}
		
		// Add card if has
		if (@inventorylist_card1[.@idx] > 0) {
			.@name$ += " [C]";
		}
		
		mes (.@i + 1) + ". " + .@name$;
		.@menu$ += .@name$ + ":";
	}
	
	.@menu$ += "Cancel";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= .@weapon_count) {
		mes "Cancelled.";
		next;
		return;
	}
	
	// Equip
	equip .@weapons[.@choice];
	
	mes "[Swap Weapon]";
	mes "^00FF00Weapon equipped!^000000";
	specialeffect2 EF_REPAIRWEAPON;
	
	next;
	return;

//───────────────────────────────────────────────────────────
// SUB: Swap Armor (similar to weapon)
//───────────────────────────────────────────────────────────

S_SwapArmor:
	.@current = getequipid(EQP_ARMOR);
	
	mes "[Swap Armor]";
	mes "Current: " + ((.@current > 0) ? getitemname(.@current) : "(None)");
	next;
	
	// List armors
	getinventorylist;
	
	cleararray .@armors[0], 0, 100;
	.@armor_count = 0;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		.@id = @inventorylist_id[.@i];
		.@equip_loc = getiteminfo(.@id, 5);
		
		// If is armor (EQP_ARMOR = 16) AND not equipped
		if (.@equip_loc & EQP_ARMOR && @inventorylist_equip[.@i] == 0) {
			.@armors[.@armor_count] = .@id;
			.@armor_count++;
		}
	}
	
	if (.@armor_count == 0) {
		mes "No armor available!";
		next;
		return;
	}
	
	// Create menu
	.@menu$ = "";
	for (.@i = 0; .@i < .@armor_count; .@i++) {
		.@menu$ += getitemname(.@armors[.@i]) + ":";
	}
	.@menu$ += "Cancel";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= .@armor_count) {
		next;
		return;
	}
	
	equip .@armors[.@choice];
	mes "Armor equipped!";
	
	next;
	return;

//───────────────────────────────────────────────────────────
// SUB: Swap Accessories
//───────────────────────────────────────────────────────────

S_SwapAccessories:
	mes "[Swap Accessories]";
	mes "Choose slot:";
	
	switch(select("Right Accessory:Left Accessory:Back")) {
	case 1:
		.@slot = EQP_ACC_R;
		.@slot_name$ = "Right";
		break;
	case 2:
		.@slot = EQP_ACC_L;
		.@slot_name$ = "Left";
		break;
	case 3:
		return;
	}
	
	.@current = getequipid(.@slot);
	
	mes "[Accessory " + .@slot_name$ + "]";
	mes "Current: " + ((.@current > 0) ? getitemname(.@current) : "(Empty)");
	next;
	
	// List accessories
	getinventorylist;
	
	cleararray .@accessories[0], 0, 100;
	.@acc_count = 0;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		.@id = @inventorylist_id[.@i];
		.@equip_loc = getiteminfo(.@id, 5);
		
		// If is accessory AND not equipped
		if ((.@equip_loc & EQP_ACC_R || .@equip_loc & EQP_ACC_L) && 
		    @inventorylist_equip[.@i] == 0) {
			.@accessories[.@acc_count] = .@id;
			.@acc_count++;
		}
	}
	
	if (.@acc_count == 0) {
		mes "No accessories available!";
		next;
		return;
	}
	
	// Menu
	.@menu$ = "";
	for (.@i = 0; .@i < .@acc_count; .@i++) {
		.@menu$ += getitemname(.@accessories[.@i]) + ":";
	}
	.@menu$ += "Cancel";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= .@acc_count) {
		next;
		return;
	}
	
	equip .@accessories[.@choice];
	mes "Accessory equipped!";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Remove All
//═══════════════════════════════════════════════════════════

S_RemoveAll:
	mes "[Remove All]";
	mes "^FF0000WARNING!^000000";
	mes " ";
	mes "This will remove ALL your";
	mes "equipment!";
	next;
	
	if (select("Confirm:Cancel") == 2) {
		mes "Cancelled.";
		next;
		return;
	}
	
	setarray .@slots[0],
		EQP_HEAD_TOP,
		EQP_HEAD_MID,
		EQP_HEAD_LOW,
		EQP_ARMOR,
		EQP_HAND_R,
		EQP_HAND_L,
		EQP_GARMENT,
		EQP_SHOES,
		EQP_ACC_R,
		EQP_ACC_L;
	
	.@removed = 0;
	
	for (.@i = 0; .@i < getarraysize(.@slots); .@i++) {
		if (getequipid(.@slots[.@i]) > 0) {
			unequip .@slots[.@i];
			.@removed++;
		}
	}
	
	mes "[Remove All]";
	mes "^00FF00Removed: " + .@removed + " equipment!^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Statistics
//═══════════════════════════════════════════════════════════

S_Statistics:
	mes "[Complete Statistics]";
	mes "Calculating...";
	next;
	
	// Count equipped
	setarray .@slots[0],
		EQP_HEAD_TOP, EQP_HEAD_MID, EQP_HEAD_LOW,
		EQP_ARMOR, EQP_HAND_R, EQP_HAND_L,
		EQP_GARMENT, EQP_SHOES, EQP_ACC_R, EQP_ACC_L;
	
	.@total_equipped = 0;
	.@total_refine = 0;
	.@total_def = 0;
	.@total_atk = 0;
	
	for (.@i = 0; .@i < getarraysize(.@slots); .@i++) {
		.@id = getequipid(.@slots[.@i]);
		
		if (.@id > 0) {
			.@total_equipped++;
			.@total_refine += getequiprefinerycnt(.@slots[.@i]);
			.@total_def += getiteminfo(.@id, 8);
			.@total_atk += getiteminfo(.@id, 7);
		}
	}
	
	// Count cards
	getinventorylist;
	.@total_cards = 0;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		if (@inventorylist_equip[.@i] > 0) {
			if (@inventorylist_card1[.@i] > 0) .@total_cards++;
			if (@inventorylist_card2[.@i] > 0) .@total_cards++;
			if (@inventorylist_card3[.@i] > 0) .@total_cards++;
			if (@inventorylist_card4[.@i] > 0) .@total_cards++;
		}
	}
	
	// Display
	mes "[Complete Statistics]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00General:^000000";
	mes "• Equipped: " + .@total_equipped + "/10";
	mes "• Total refine: +" + .@total_refine;
	mes "• Equipped cards: " + .@total_cards;
	next;
	
	mes "[Statistics]";
	mes "^FFD700Attributes:^000000";
	mes "• ATK from equips: " + .@total_atk;
	mes "• DEF from equips: " + .@total_def;
	mes " ";
	mes "^777777(Base values from equipment)^000000";
	
	next;
	return;
}
```

---

## 📚 Summary

You learned:

✅ **EQP Constants** - 21 different equipment slots  
✅ **getequipid()** - Get equipped item ID  
✅ **getequipname()** - Get equipped item name  
✅ **getequiprefinerycnt()** - Check refine level  
✅ **isequipped()** - Check if item/card is equipped  
✅ **isequippedcnt()** - Count how many items are equipped  
✅ **equip** - Equip item automatically  
✅ **unequip** - Remove item from slot  
✅ **Equipment Manager** - Complete system (~600 lines)  

### Mastery Checklist

- [ ] Know all main slots (EQP_*)?
- [ ] Use getequipid to check slots?
- [ ] Check refine with getequiprefinerycnt?
- [ ] Use isequipped for card combos?
- [ ] Implement equipment swap systems?
- [ ] Validate slots before equip/unequip?
- [ ] Create equipment statistics?

### Common Errors

```javascript
// ❌ ERROR 1: Not checking if slot is empty
.@name$ = getequipname(EQP_HAND_R);
mes "Weapon: " + .@name$;  // Can be empty!

// ✅ CORRECT:
.@id = getequipid(EQP_HAND_R);
if (.@id > 0) {
	mes "Weapon: " + getitemname(.@id);
}
else {
	mes "No weapon.";
}

// ❌ ERROR 2: Equipping without checking if has item
equip 1101;  // CRASH if don't have!

// ✅ CORRECT:
if (countitem(1101) > 0) {
	equip 1101;
}

// ❌ ERROR 3: Confusing isequipped with getequipid
if (getequipid(4001)) {  // WRONG! 4001 is not a slot!
	// This doesn't work for cards
}

// ✅ CORRECT:
if (isequipped(4001)) {  // Check card
	mes "Poring Card equipped!";
}

// ❌ ERROR 4: Not checking refine when slot is empty
.@refine = getequiprefinerycnt(EQP_HAND_R);
mes "Refine: +" + .@refine;  // Shows +0 if empty!

// ✅ CORRECT:
if (getequipid(EQP_HAND_R) > 0) {
	.@refine = getequiprefinerycnt(EQP_HAND_R);
	if (.@refine > 0) {
		mes "Refine: +" + .@refine;
	}
}
```

---

**[→ Next Lesson: Refine and Upgrade](lesson-06-refino.md)**

[← Previous Lesson](lesson-04-getinventorylist.md) | [Back to Module](README.md)
