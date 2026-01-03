# Lesson 02: Advanced getitem and delitem

## 🎯 Lesson Objective

Completely master advanced variations of `getitem` and `delitem`, including creating items with refining, cards and specific attributes, plus implementing robust validation systems for 100% secure transactions.

**Estimated duration:** 2h30  
**Level:** Intermediate  
**Prerequisite:** Lesson 01 (Item Fundamentals)

---

## 📖 getitem vs getitem2

### Real World Analogy

```
NORMAL STORE:
"Give me a sword"
└─ You receive any sword (basic)

CUSTOM STORE:
"Give me a sword +7, with Poring card in slot 1"
└─ You receive exactly what you asked for!

getitem  = Normal Store (basic item)
getitem2 = Custom Store (customized item)
```

---

## 🔧 getitem2 - Customized Items

### Complete Syntax

```javascript
getitem2 <item_id>, <quantity>, <identified>, <refine>, <attribute>,
         <card1>, <card2>, <card3>, <card4> {, <account_id>};
```

### Parameters Explained

```javascript
//═══════════════════════════════════════════════════════════
// VISUAL STRUCTURE OF PARAMETERS
//═══════════════════════════════════════════════════════════

/*
┌─────────────────────────────────────────────────────────────┐
│ getitem2 PARAMETERS                                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ 1. <item_id>     → Item ID (ex: 1101 = Sword)             │
│ 2. <quantity>    → How many items to give (ex: 1)          │
│ 3. <identified>  → Item identified?                        │
│                     └─ 0 = Not identified                  │
│                     └─ 1 = Identified                      │
│ 4. <refine>      → Refine level                            │
│                     └─ 0 to 10 (+0 to +10)                 │
│ 5. <attribute>   → Item state                              │
│                     └─ 0 = Normal                          │
│                     └─ 1 = Broken/Damaged                  │
│ 6. <card1>       → Card ID in Slot 1 (0 = empty)          │
│ 7. <card2>       → Card ID in Slot 2 (0 = empty)          │
│ 8. <card3>       → Card ID in Slot 3 (0 = empty)          │
│ 9. <card4>       → Card ID in Slot 4 (0 = empty)          │
│ 10. <account_id> → [OPTIONAL] Who to give to              │
│                                                             │
└─────────────────────────────────────────────────────────────┘
*/
```

### Progressive Examples

```javascript
//═══════════════════════════════════════════════════════════
// EXAMPLE 1: BASIC ITEM (equivalent to getitem)
//═══════════════════════════════════════════════════════════

getitem2 1101, 1, 1, 0, 0, 0, 0, 0, 0;

/*
RESULT:
┌──────────────────┐
│ Sword            │
│ ├─ Identified    │
│ ├─ Refine: +0    │
│ ├─ Normal        │
│ └─ No cards      │
└──────────────────┘
*/

//═══════════════════════════════════════════════════════════
// EXAMPLE 2: WEAPON WITH REFINE
//═══════════════════════════════════════════════════════════

getitem2 1101, 1, 1, 7, 0, 0, 0, 0, 0;

/*
RESULT:
┌──────────────────┐
│ Sword [0]        │
│ ├─ Identified    │
│ ├─ Refine: +7 ✨ │
│ ├─ Normal        │
│ └─ No cards      │
└──────────────────┘

IMPORTANT: +7 increases weapon ATK!
*/

//═══════════════════════════════════════════════════════════
// EXAMPLE 3: WEAPON WITH 1 CARD
//═══════════════════════════════════════════════════════════

getitem2 1101, 1, 1, 5, 0, 4001, 0, 0, 0;

/*
RESULT:
┌──────────────────────┐
│ Sword [1]            │
│ ├─ Identified        │
│ ├─ Refine: +5        │
│ ├─ Normal            │
│ └─ Slot 1: Poring 🃏 │
└──────────────────────┘

Poring Card (4001): LUK +2, FLEE +1
*/

//═══════════════════════════════════════════════════════════
// EXAMPLE 4: ARMOR WITH 4 CARDS
//═══════════════════════════════════════════════════════════

getitem2 2311, 1, 1, 10, 0, 4003, 4003, 4003, 4003;

/*
RESULT:
┌────────────────────────┐
│ Muffler [4]            │
│ ├─ Identified          │
│ ├─ Refine: +10 ✨✨    │
│ ├─ Normal              │
│ └─ Slots:              │
│     ├─ 1: Pupa Card 🃏 │
│     ├─ 2: Pupa Card 🃏 │
│     ├─ 3: Pupa Card 🃏 │
│     └─ 4: Pupa Card 🃏 │
└────────────────────────┘

Pupa Card (4003): HP +700
4 cards = +2800 HP!
*/

//═══════════════════════════════════════════════════════════
// EXAMPLE 5: UNIDENTIFIED ITEM (for quest)
//═══════════════════════════════════════════════════════════

getitem2 1201, 1, 0, 0, 0, 0, 0, 0, 0;

/*
RESULT:
┌──────────────────────┐
│ ??? (Unidentified)   │
│ ├─ NOT identified    │
│ └─ Needs Magnifier   │
└──────────────────────┘

Player needs to identify to see what it is!
*/

//═══════════════════════════════════════════════════════════
// EXAMPLE 6: BROKEN ITEM
//═══════════════════════════════════════════════════════════

getitem2 1101, 1, 1, 7, 1, 0, 0, 0, 0;

/*
RESULT:
┌──────────────────────┐
│ Sword [0]            │
│ ├─ Identified        │
│ ├─ Refine: +7        │
│ ├─ BROKEN! 💔        │
│ └─ ATK reduced 75%   │
└──────────────────────┘

attribute = 1 → Broken item (needs repair)
*/
```

---

## 🗑️ delitem2 - Remove Specific Items

### Why Use delitem2?

```javascript
//═══════════════════════════════════════════════════════════
// PROBLEM: delitem removes any item
//═══════════════════════════════════════════════════════════

/*
Player has in inventory:
├─ Sword +0
├─ Sword +5
└─ Sword +7 [Poring Card]

If using: delitem 1101, 1;
└─ Removes the FIRST Sword it finds!
   (Could be +0, +5 or +7!)
*/

//═══════════════════════════════════════════════════════════
// SOLUTION: delitem2 removes SPECIFIC item
//═══════════════════════════════════════════════════════════

delitem2 1101, 1, 1, 7, 0, 4001, 0, 0, 0;
// Removes ONLY the Sword +7 with Poring Card!
```

### Syntax

```javascript
delitem2 <item_id>, <quantity>, <identified>, <refine>, <attribute>,
         <card1>, <card2>, <card3>, <card4>;
```

### Practical Examples

```javascript
//═══════════════════════════════════════════════════════════
// EXAMPLE 1: Remove specific +5 weapon
//═══════════════════════════════════════════════════════════

if (countitem(1101) > 0) {
	// Remove ONLY Sword +5 identified, no cards
	delitem2 1101, 1, 1, 5, 0, 0, 0, 0, 0;
	mes "Sword +5 removed!";
}

//═══════════════════════════════════════════════════════════
// EXAMPLE 2: Remove broken item
//═══════════════════════════════════════════════════════════

// Remove broken Sword
delitem2 1101, 1, 1, 0, 1, 0, 0, 0, 0;
mes "Broken item removed!";

//═══════════════════════════════════════════════════════════
// EXAMPLE 3: Quest requiring item +7 or higher
//═══════════════════════════════════════════════════════════

mes "[Blacksmith]";
mes "I need a Sword +7 or higher!";
next;

// Check if has +7
.@has_plus7 = 0;

// Check inventory (we'll explain getinventorylist in next lesson)
getinventorylist;

for (.@i = 0; .@i < @inventorylist_count; .@i++) {
	if (@inventorylist_id[.@i] == 1101) {  // Sword
		if (@inventorylist_refine[.@i] >= 7) {
			.@has_plus7 = 1;
			.@refine_level = @inventorylist_refine[.@i];
			break;
		}
	}
}

if (!.@has_plus7) {
	mes "[Blacksmith]";
	mes "You don't have a Sword +7!";
	close;
}

mes "[Blacksmith]";
mes "Perfect! Sword +" + .@refine_level + "!";
next;

// Remove refined Sword
delitem2 1101, 1, 1, .@refine_level, 0, 0, 0, 0, 0;

// Give reward
getitem 501, 100;  // 100 Red Potions

mes "[Blacksmith]";
mes "Here's your reward!";
close;
```

---

## 🛡️ Essential Validations

### 1. Validate Weight BEFORE Giving Item

```javascript
//═══════════════════════════════════════════════════════════
// PROBLEM: Player with full inventory
//═══════════════════════════════════════════════════════════

/*
Player is like this:
┌────────────────────────┐
│ Weight: 2950 / 3000    │
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓░ 98%     │
└────────────────────────┘

If giving heavy item:
getitem 501, 100;  // 100 Red Potions (7000 weight!)
└─ Player becomes overweight and can't move!
*/

//═══════════════════════════════════════════════════════════
// SOLUTION: Check weight BEFORE
//═══════════════════════════════════════════════════════════

function	script	F_SafeGiveItem	{
	// getarg(0) = item_id
	// getarg(1) = quantity
	
	.@item_id = getarg(0);
	.@amount = getarg(1);
	
	// ═══════════════════════════════════════════════════
	// STEP 1: Calculate total weight
	// ═══════════════════════════════════════════════════
	
	.@item_weight = getiteminfo(.@item_id, 6);  // Unit weight
	.@total_weight = .@item_weight * .@amount;  // Total weight
	
	// ═══════════════════════════════════════════════════
	// STEP 2: Check if fits
	// ═══════════════════════════════════════════════════
	
	.@current_weight = Weight;
	.@max_weight = MaxWeight;
	.@free_space = .@max_weight - .@current_weight;
	
	if (.@total_weight > .@free_space) {
		mes "^FF0000Insufficient weight!^000000";
		mes " ";
		mes "Item: " + getitemname(.@item_id);
		mes "Quantity: " + .@amount;
		mes "Weight needed: " + .@total_weight;
		mes "Free space: " + .@free_space;
		mes " ";
		mes "^777777Free up inventory space!^000000";
		return 0;  // Fail
	}
	
	// ═══════════════════════════════════════════════════
	// STEP 3: Give item (safe)
	// ═══════════════════════════════════════════════════
	
	getitem .@item_id, .@amount;
	
	return 1;  // Success
}

//═══════════════════════════════════════════════════════════
// USAGE:
//═══════════════════════════════════════════════════════════

if (callfunc("F_SafeGiveItem", 501, 100)) {
	mes "Item delivered successfully!";
}
else {
	mes "Could not deliver.";
}
```

### 2. Validate Inventory Space

```javascript
//═══════════════════════════════════════════════════════════
// PROBLEM: Inventory with 100/100 slots occupied
//═══════════════════════════════════════════════════════════

/*
rAthena limit: 100 different item types

Player has:
├─ Red Potion
├─ Orange Potion
├─ Yellow Potion
├─ ... (97 different types)
└─ Total: 100/100 types

If trying to give a NEW item:
└─ ERROR! No free slot!
*/

//═══════════════════════════════════════════════════════════
// SOLUTION: Check slots BEFORE
//═══════════════════════════════════════════════════════════

function	script	F_CheckInventorySpace	{
	getinventorylist;
	
	if (@inventorylist_count >= 100) {
		mes "^FF0000Inventory full!^000000";
		mes " ";
		mes "You have " + @inventorylist_count + "/100 item types.";
		mes "Remove or sell some items first.";
		return 0;  // Fail
	}
	
	return 1;  // OK
}

//═══════════════════════════════════════════════════════════
// USAGE:
//═══════════════════════════════════════════════════════════

if (!callfunc("F_CheckInventorySpace")) {
	close;
}

getitem 501, 10;  // Safe!
```

### 3. Validate BEFORE Removing Item

```javascript
//═══════════════════════════════════════════════════════════
// PROBLEM: Trying to remove non-existent item
//═══════════════════════════════════════════════════════════

delitem 501, 10;  // ❌ CRASH if don't have!

//═══════════════════════════════════════════════════════════
// SOLUTION: ALWAYS check first
//═══════════════════════════════════════════════════════════

function	script	F_SafeDelItem	{
	// getarg(0) = item_id
	// getarg(1) = quantity
	
	.@item_id = getarg(0);
	.@amount = getarg(1);
	
	// ═══════════════════════════════════════════════════
	// CHECK if has sufficient quantity
	// ═══════════════════════════════════════════════════
	
	.@count = countitem(.@item_id);
	
	if (.@count < .@amount) {
		mes "^FF0000Insufficient item!^000000";
		mes " ";
		mes "Item: " + getitemname(.@item_id);
		mes "Required: " + .@amount;
		mes "You have: " + .@count;
		mes "Missing: " + (.@amount - .@count);
		return 0;  // Fail
	}
	
	// ═══════════════════════════════════════════════════
	// REMOVE (safe)
	// ═══════════════════════════════════════════════════
	
	delitem .@item_id, .@amount;
	
	return 1;  // Success
}

//═══════════════════════════════════════════════════════════
// USAGE:
//═══════════════════════════════════════════════════════════

if (callfunc("F_SafeDelItem", 501, 10)) {
	mes "10 Red Potions removed!";
}
else {
	mes "You don't have enough Red Potions.";
}
```

---

## 💼 Complete Transaction System

### Transaction = Secure Trade (all or nothing)

```javascript
//═══════════════════════════════════════════════════════════
// CONCEPT: ATOMIC TRANSACTION
//═══════════════════════════════════════════════════════════

/*
ATOMIC = Everything happens OR nothing happens!

Example: Sword crafting

Player gives:       NPC gives:
├─ Iron x10      →  Sword +3
├─ Coal x5
└─ 5000z

IF FAILS AT ANY STAGE:
└─ NOTHING happens (rollback)

NEVER can happen:
❌ Player loses materials but doesn't receive item
❌ Player receives item but doesn't lose materials
*/

//═══════════════════════════════════════════════════════════
// IMPLEMENTATION: Transaction System
//═══════════════════════════════════════════════════════════

function	script	F_ItemTransaction	{
	// ═══════════════════════════════════════════════════
	// PHASE 1: COMPLETE VALIDATION (without modifying anything!)
	// ═══════════════════════════════════════════════════
	
	// Input arrays (what player will give)
	// $@transaction_in_id[]     = Item IDs
	// $@transaction_in_amount[] = Quantities
	// $@transaction_in_size     = Array size
	
	// Output arrays (what player will receive)
	// $@transaction_out_id[]     = Item IDs
	// $@transaction_out_amount[] = Quantities
	// $@transaction_out_size     = Array size
	
	// Zeny
	// $@transaction_zeny_cost = How much zeny to spend
	
	mes "^00FF00[VALIDATION]^000000";
	mes "Checking requirements...";
	
	// ───────────────────────────────────────────────────
	// 1.1 Check if has input items
	// ───────────────────────────────────────────────────
	
	for (.@i = 0; .@i < $@transaction_in_size; .@i++) {
		.@item_id = $@transaction_in_id[.@i];
		.@amount = $@transaction_in_amount[.@i];
		.@count = countitem(.@item_id);
		
		if (.@count < .@amount) {
			mes "^FF0000✗ Missing: " + getitemname(.@item_id) + "^000000";
			mes "  Required: " + .@amount;
			mes "  You have: " + .@count;
			return 0;  // FAIL
		}
		
		mes "^00FF00✓ " + getitemname(.@item_id) + " x" + .@amount + "^000000";
	}
	
	// ───────────────────────────────────────────────────
	// 1.2 Check Zeny
	// ───────────────────────────────────────────────────
	
	if (Zeny < $@transaction_zeny_cost) {
		mes "^FF0000✗ Insufficient Zeny!^000000";
		mes "  Required: " + $@transaction_zeny_cost + "z";
		mes "  You have: " + Zeny + "z";
		return 0;  // FAIL
	}
	
	if ($@transaction_zeny_cost > 0) {
		mes "^00FF00✓ Zeny: " + $@transaction_zeny_cost + "z^000000";
	}
	
	// ───────────────────────────────────────────────────
	// 1.3 Check weight of output items
	// ───────────────────────────────────────────────────
	
	.@total_weight = 0;
	
	for (.@i = 0; .@i < $@transaction_out_size; .@i++) {
		.@item_id = $@transaction_out_id[.@i];
		.@amount = $@transaction_out_amount[.@i];
		.@weight = getiteminfo(.@item_id, 6);
		.@total_weight += (.@weight * .@amount);
	}
	
	if ((Weight + .@total_weight) > MaxWeight) {
		mes "^FF0000✗ Insufficient weight!^000000";
		mes "  Weight needed: " + .@total_weight;
		mes "  Free space: " + (MaxWeight - Weight);
		return 0;  // FAIL
	}
	
	mes "^00FF00✓ Weight OK^000000";
	
	// ───────────────────────────────────────────────────
	// 1.4 Check inventory space
	// ───────────────────────────────────────────────────
	
	getinventorylist;
	
	if (@inventorylist_count >= 100) {
		mes "^FF0000✗ Inventory full!^000000";
		return 0;  // FAIL
	}
	
	mes "^00FF00✓ Space OK^000000";
	next;
	
	// ═══════════════════════════════════════════════════
	// PHASE 2: EXECUTION (everything validated!)
	// ═══════════════════════════════════════════════════
	
	mes "^FFD700[EXECUTING]^000000";
	mes "Processing transaction...";
	
	// ───────────────────────────────────────────────────
	// 2.1 Remove input items
	// ───────────────────────────────────────────────────
	
	for (.@i = 0; .@i < $@transaction_in_size; .@i++) {
		delitem $@transaction_in_id[.@i], $@transaction_in_amount[.@i];
	}
	
	// ───────────────────────────────────────────────────
	// 2.2 Remove Zeny
	// ───────────────────────────────────────────────────
	
	if ($@transaction_zeny_cost > 0) {
		Zeny -= $@transaction_zeny_cost;
	}
	
	// ───────────────────────────────────────────────────
	// 2.3 Give output items
	// ───────────────────────────────────────────────────
	
	for (.@i = 0; .@i < $@transaction_out_size; .@i++) {
		getitem $@transaction_out_id[.@i], $@transaction_out_amount[.@i];
	}
	
	mes "^00FF00✓ Transaction complete!^000000";
	
	return 1;  // SUCCESS
}
```

### Using the Transaction System

```javascript
//═══════════════════════════════════════════════════════════
// EXAMPLE: Sword +5 Crafting
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Blacksmith#craft	4_M_SMITH	{
	mes "[Blacksmith]";
	mes "I can craft a ^FFD700Sword +5^000000!";
	mes " ";
	mes "^00FF00Materials required:^000000";
	mes "• Iron x10";
	mes "• Coal x5";
	mes "• 5,000 Zeny";
	next;
	
	if (select("Craft:Cancel") == 2) {
		mes "[Blacksmith]";
		mes "Come back anytime!";
		close;
	}
	
	// ═══════════════════════════════════════════════════
	// CONFIGURE TRANSACTION
	// ═══════════════════════════════════════════════════
	
	// Input items (what player will give)
	$@transaction_in_size = 2;
	$@transaction_in_id[0] = 998;   // Iron
	$@transaction_in_amount[0] = 10;
	$@transaction_in_id[1] = 1003;  // Coal
	$@transaction_in_amount[1] = 5;
	
	// Output items (what player will receive)
	$@transaction_out_size = 0;  // We'll use manual getitem2
	
	// Zeny
	$@transaction_zeny_cost = 5000;
	
	// ═══════════════════════════════════════════════════
	// EXECUTE TRANSACTION
	// ═══════════════════════════════════════════════════
	
	if (!callfunc("F_ItemTransaction")) {
		mes " ";
		mes "^FF0000Craft cancelled!^000000";
		close;
	}
	
	// ═══════════════════════════════════════════════════
	// GIVE ITEM WITH REFINE (getitem2)
	// ═══════════════════════════════════════════════════
	
	// Sword +5 identified
	getitem2 1101, 1, 1, 5, 0, 0, 0, 0, 0;
	
	mes "[Blacksmith]";
	mes "^00FF00Craft successful!^000000";
	mes " ";
	mes "You received:";
	mes "^FFD700Sword +5^000000";
	
	announce strcharinfo(0) + " crafted a Sword +5!", bc_self;
	
	close;
}
```

---

## 🎓 Complete Project: Enchantment System

```javascript
//═══════════════════════════════════════════════════════════
// PROJECT: ENCHANTMENT SYSTEM
// Adds cards to equipment
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Enchanter	4_M_SAGE_C	{
	mes "[Enchanter]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  ENCHANTMENT SYSTEM      ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "I can add cards";
	mes "to your equipment!";
	next;
	
	mes "[Enchanter]";
	mes "What would you like to do?";
	
	switch(select("Enchant Weapon:Enchant Armor:How does it work?:Exit")) {
	case 1:
		callsub(S_EnchantWeapon);
		break;
	case 2:
		callsub(S_EnchantArmor);
		break;
	case 3:
		callsub(S_HowItWorks);
		break;
	case 4:
		mes "[Enchanter]";
		mes "See you!";
		close;
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Enchant Weapon
//═══════════════════════════════════════════════════════════

S_EnchantWeapon:
	mes "[Enchanter - Weapon]";
	mes "^00FF00Recipe:^000000";
	mes "• Sword +5 (no cards)";
	mes "• Poring Card x1";
	mes "• 10,000 Zeny";
	mes " ";
	mes "^FFD700Result:^000000";
	mes "• Sword +5 [Poring Card]";
	next;
	
	if (select("Enchant:Cancel") == 2) {
		return;
	}
	
	// ═══════════════════════════════════════════════════
	// VALIDATE: Player has Sword +5 without cards?
	// ═══════════════════════════════════════════════════
	
	.@has_sword = 0;
	getinventorylist;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		// Check if is Sword (1101)
		if (@inventorylist_id[.@i] == 1101) {
			// Check refine +5
			if (@inventorylist_refine[.@i] == 5) {
				// Check if no cards
				if (@inventorylist_card1[.@i] == 0) {
					.@has_sword = 1;
					break;
				}
			}
		}
	}
	
	if (!.@has_sword) {
		mes "[Enchanter]";
		mes "^FF0000You don't have a Sword +5 without cards!^000000";
		close;
	}
	
	// ═══════════════════════════════════════════════════
	// VALIDATE: Has Poring Card?
	// ═══════════════════════════════════════════════════
	
	if (countitem(4001) < 1) {
		mes "[Enchanter]";
		mes "^FF0000You don't have Poring Card!^000000";
		close;
	}
	
	// ═══════════════════════════════════════════════════
	// VALIDATE: Has Zeny?
	// ═══════════════════════════════════════════════════
	
	if (Zeny < 10000) {
		mes "[Enchanter]";
		mes "^FF0000You need 10,000 Zeny!^000000";
		close;
	}
	
	// ═══════════════════════════════════════════════════
	// TRANSACTION
	// ═══════════════════════════════════════════════════
	
	mes "[Enchanter]";
	mes "^FFD700Enchanting...^000000";
	
	// Remove Sword +5 without cards
	delitem2 1101, 1, 1, 5, 0, 0, 0, 0, 0;
	
	// Remove Poring Card
	delitem 4001, 1;
	
	// Remove Zeny
	Zeny -= 10000;
	
	// Give Sword +5 WITH Poring Card in slot 1
	getitem2 1101, 1, 1, 5, 0, 4001, 0, 0, 0;
	
	mes "^00FF00Enchantment successful!^000000";
	mes " ";
	mes "You received:";
	mes "^FFD700Sword +5 [Poring Card]^000000";
	
	specialeffect2 EF_REPAIRWEAPON;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Enchant Armor
//═══════════════════════════════════════════════════════════

S_EnchantArmor:
	mes "[Enchanter - Armor]";
	mes "^00FF00Recipe:^000000";
	mes "• Muffler +7 (no cards)";
	mes "• Pupa Card x4";
	mes "• 50,000 Zeny";
	mes " ";
	mes "^FFD700Result:^000000";
	mes "• Muffler +7 [4x Pupa Card]";
	mes "  (HP +2800)";
	next;
	
	if (select("Enchant:Cancel") == 2) {
		return;
	}
	
	// Validate Muffler +7
	.@has_muffler = 0;
	getinventorylist;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		if (@inventorylist_id[.@i] == 2311) {  // Muffler
			if (@inventorylist_refine[.@i] == 7) {
				if (@inventorylist_card1[.@i] == 0) {
					.@has_muffler = 1;
					break;
				}
			}
		}
	}
	
	if (!.@has_muffler) {
		mes "[Enchanter]";
		mes "^FF0000You don't have Muffler +7 without cards!^000000";
		close;
	}
	
	// Validate Pupa Cards
	if (countitem(4003) < 4) {
		mes "[Enchanter]";
		mes "^FF0000You need 4 Pupa Cards!^000000";
		mes "You have: " + countitem(4003);
		close;
	}
	
	// Validate Zeny
	if (Zeny < 50000) {
		mes "[Enchanter]";
		mes "^FF0000You need 50,000 Zeny!^000000";
		close;
	}
	
	// TRANSACTION
	mes "[Enchanter]";
	mes "^FFD700Enchanting with 4 cards...^000000";
	
	delitem2 2311, 1, 1, 7, 0, 0, 0, 0, 0;
	delitem 4003, 4;
	Zeny -= 50000;
	
	// Give Muffler +7 with 4x Pupa Card
	getitem2 2311, 1, 1, 7, 0, 4003, 4003, 4003, 4003;
	
	mes "^00FF00PERFECT enchantment!^000000";
	mes " ";
	mes "^FFD700Muffler +7 [4x Pupa]^000000";
	mes "^00FF00HP +2800!^000000";
	
	specialeffect2 EF_BLESSING;
	announce strcharinfo(0) + " enchanted a Muffler +7 with 4 Pupa Cards!", bc_blue;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: How It Works?
//═══════════════════════════════════════════════════════════

S_HowItWorks:
	mes "[Enchanter]";
	mes "^00FF00How does enchantment work?^000000";
	mes " ";
	mes "You need to bring:";
	mes "1. The equipment (with specific refine)";
	mes "2. The cards you want to add";
	mes "3. Zeny for the service";
	next;
	
	mes "[Enchanter]";
	mes "^FFD700IMPORTANT:^000000";
	mes " ";
	mes "• Equipment ^FF0000CANNOT^000000 have cards";
	mes "• Refine is ^00FF00maintained^000000";
	mes "• Cards are ^00FF00permanent^000000";
	next;
	
	mes "[Enchanter]";
	mes "^00FF00Example:^000000";
	mes " ";
	mes "Sword +5 (no cards)";
	mes "+ Poring Card";
	mes "+ 10,000z";
	mes " ";
	mes "= Sword +5 [Poring Card]";
	mes "  (LUK +2, FLEE +1)";
	next;
	
	return;
}
```

---

## 📚 Summary

You learned:

✅ **getitem2** - Create items with refine, cards and specific attributes  
✅ **delitem2** - Remove specific items (not just any)  
✅ **Weight validation** - Check before giving items  
✅ **Space validation** - 100 slots maximum  
✅ **Quantity validation** - ALWAYS before delitem  
✅ **Atomic transactions** - All or nothing (security)  
✅ **Enchantment system** - Add cards to equipment  

### Mastery Checklist

- [ ] Understand all 9 parameters of getitem2?
- [ ] Know when to use delitem2 instead of delitem?
- [ ] ALWAYS validate weight before giving items?
- [ ] ALWAYS check countitem before delitem?
- [ ] Check inventory space (100 slots)?
- [ ] Implement transactions atomically?
- [ ] Know how to create items with multiple cards?

### Common Errors

```javascript
// ❌ ERROR 1: Not validating weight
getitem 501, 1000;  // 70,000 weight! Overweight!

// ✅ CORRECT:
if ((Weight + 70000) <= MaxWeight) {
	getitem 501, 1000;
}

// ❌ ERROR 2: delitem without validating
delitem 501, 10;  // CRASH!

// ✅ CORRECT:
if (countitem(501) >= 10) {
	delitem 501, 10;
}

// ❌ ERROR 3: Wrong order in getitem2
getitem2 1101, 1, 5, 1, 0, 0, 0, 0, 0;
// Parameters swapped! (refine and identified)

// ✅ CORRECT:
getitem2 1101, 1, 1, 5, 0, 0, 0, 0, 0;
//                  ↑  ↑
//          identified refine

// ❌ ERROR 4: Partial transaction
delitem 998, 10;  // Remove iron
// [Error happens here]
getitem 1101, 1;  // Never executed
// Player lost iron and got nothing!

// ✅ CORRECT: Validate EVERYTHING before executing
if (countitem(998) >= 10 && weight_ok && space_ok) {
	delitem 998, 10;
	getitem 1101, 1;
}
```

---

**[→ Next Lesson: checkweight and Inventory](lesson-03-checkweight.md)**

[← Previous Lesson](lesson-01-item-fundamentals.md) | [Back to Module](README.md)
