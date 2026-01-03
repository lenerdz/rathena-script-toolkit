# Lesson 03: checkweight and Weight Management

## 🎯 Lesson Objective

Completely master rAthena's weight system, understanding how to prevent overload problems, implement robust validations and create intelligent inventory management systems.

**Estimated duration:** 2h  
**Level:** Intermediate  
**Prerequisite:** Lesson 02 (Advanced getitem/delitem)

---

## 📖 What Is the Weight System?

### Real World Analogy

```
PHYSICAL BACKPACK:

You have:
├─ MAXIMUM CAPACITY: 30 kg
├─ CURRENT WEIGHT: 15 kg
└─ FREE SPACE: 15 kg

If trying to carry 20 kg:
└─ DOESN'T FIT! (15 + 20 = 35 kg > 30 kg maximum)

RAGNAROK = Same logic!
├─ MaxWeight = Maximum capacity
├─ Weight = Current weight
└─ If exceeded = OVERLOAD! (can't attack/use skills)
```

---

## 📊 Built-in Weight Variables

```javascript
//═══════════════════════════════════════════════════════════
// SYSTEM GLOBAL VARIABLES
//═══════════════════════════════════════════════════════════

Weight      // Player's current weight (in weight units)
MaxWeight   // Maximum weight the player can carry

/*
VISUALIZATION:

┌────────────────────────────────────────┐
│ WEIGHT SYSTEM                          │
├────────────────────────────────────────┤
│                                        │
│ Weight: 1500                           │
│ MaxWeight: 3000                        │
│                                        │
│ [████████████████░░░░░░░░░░] 50%       │
│                                        │
│ Free space: 1500                       │
│                                        │
└────────────────────────────────────────┘
*/

//═══════════════════════════════════════════════════════════
// EXAMPLE: Display current weight
//═══════════════════════════════════════════════════════════

mes "Your weight:";
mes "Current: " + Weight;
mes "Maximum: " + MaxWeight;

// Calculate percentage
.@percent = (Weight * 100) / MaxWeight;
mes "Capacity: " + .@percent + "%";

/*
OUTPUT:
┌──────────────────────┐
│ Your weight:         │
│ Current: 1500        │
│ Maximum: 3000        │
│ Capacity: 50%        │
└──────────────────────┘
*/

//═══════════════════════════════════════════════════════════
// EXAMPLE: Calculate free space
//═══════════════════════════════════════════════════════════

.@free_space = MaxWeight - Weight;

mes "Available space:";
mes .@free_space + " units";

// How many Red Potions can carry?
.@red_potion_weight = getiteminfo(501, 6);  // 70
.@max_potions = .@free_space / .@red_potion_weight;

mes " ";
mes "You can carry:";
mes .@max_potions + " Red Potions";
```

---

## 🎮 Weight States

### State Visualization

```
PLAYER WEIGHT STATES:
═══════════════════════════════════════════════════════

┌─────────────────────────────────────────────────────┐
│ 0% ────────────────────────────── 50%              │
│ ████████████████████████░░░░░░░░░░░░░░░░░░░░░░░░░  │
│ NORMAL                                              │
│ ├─ Regeneration: 100%                               │
│ ├─ Movement: Normal                                 │
│ └─ Attacks/Skills: Normal                           │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ 50% ──────────────────────────────── 90%           │
│ ██████████████████████████████████████████░░░░░░░  │
│ HEAVY                                               │
│ ├─ Regeneration: REDUCED                            │
│ ├─ Movement: Slower                                 │
│ └─ Attacks/Skills: Normal                           │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ 90% ─────────────────────────────── 100%           │
│ █████████████████████████████████████████████████  │
│ OVERLOAD! ⚠                                         │
│ ├─ Regeneration: NONE                               │
│ ├─ Movement: VERY slow                              │
│ └─ Attacks/Skills: BLOCKED! ❌                      │
└─────────────────────────────────────────────────────┘
```

### State Implementation

```javascript
//═══════════════════════════════════════════════════════════
// FUNCTION: Check weight state
//═══════════════════════════════════════════════════════════

function	script	F_CheckWeightState	{
	// Calculate percentage
	.@percent = (Weight * 100) / MaxWeight;
	
	// ═══════════════════════════════════════════════════
	// STATE 1: NORMAL (0-50%)
	// ═══════════════════════════════════════════════════
	
	if (.@percent <= 50) {
		mes "^00FF00● NORMAL^000000";
		mes " ";
		mes "Weight: " + .@percent + "%";
		mes " ";
		mes "✓ Regeneration: 100%";
		mes "✓ Movement: Normal";
		mes "✓ Combat: Normal";
		return 0;  // Normal
	}
	
	// ═══════════════════════════════════════════════════
	// STATE 2: HEAVY (50-90%)
	// ═══════════════════════════════════════════════════
	
	if (.@percent < 90) {
		mes "^FFD700● HEAVY^000000";
		mes " ";
		mes "Weight: " + .@percent + "%";
		mes " ";
		mes "⚠ Regeneration: REDUCED";
		mes "⚠ Movement: Slower";
		mes "✓ Combat: Normal";
		mes " ";
		mes "^777777Tip: Store items in storage!^000000";
		return 1;  // Heavy
	}
	
	// ═══════════════════════════════════════════════════
	// STATE 3: OVERLOAD (90-100%)
	// ═══════════════════════════════════════════════════
	
	mes "^FF0000● OVERLOAD!^000000";
	mes " ";
	mes "Weight: " + .@percent + "%";
	mes " ";
	mes "❌ Regeneration: NONE";
	mes "❌ Movement: VERY slow";
	mes "❌ Combat: BLOCKED";
	mes " ";
	mes "^FF0000URGENT: Remove items now!^000000";
	return 2;  // Overload
}

//═══════════════════════════════════════════════════════════
// USAGE:
//═══════════════════════════════════════════════════════════

.@state = callfunc("F_CheckWeightState");

if (.@state == 2) {
	mes " ";
	mes "You are OVERLOADED!";
	mes "I can't give more items!";
	close;
}
```

---

## 🔍 checkweight - Validate BEFORE Giving Item

### Syntax

```javascript
//═══════════════════════════════════════════════════════════
// FORM 1: Single item
//═══════════════════════════════════════════════════════════

checkweight(<item_id>, <quantity>)

// RETURNS:
// 1 (true)  = Can carry
// 0 (false) = CANNOT carry (too heavy)

//═══════════════════════════════════════════════════════════
// FORM 2: Multiple items
//═══════════════════════════════════════════════════════════

checkweight(<array_item_ids>, <array_quantities>)
```

### Progressive Examples

```javascript
//═══════════════════════════════════════════════════════════
// EXAMPLE 1: Check single item
//═══════════════════════════════════════════════════════════

mes "[NPC]";
mes "I'll give you 100 Red Potions!";
next;

// VALIDATE WEIGHT FIRST!
if (checkweight(501, 100)) {
	getitem 501, 100;
	mes "[NPC]";
	mes "Here they are!";
}
else {
	mes "[NPC]";
	mes "^FF0000You can't carry them!^000000";
	mes " ";
	
	// Show information
	.@needed_weight = getiteminfo(501, 6) * 100;  // 70 * 100 = 7000
	.@free_space = MaxWeight - Weight;
	
	mes "Weight needed: " + .@needed_weight;
	mes "Free space: " + .@free_space;
	mes "Missing: " + (.@needed_weight - .@free_space);
}

close;

//═══════════════════════════════════════════════════════════
// EXAMPLE 2: Check multiple items
//═══════════════════════════════════════════════════════════

mes "[NPC]";
mes "Event reward:";
mes "• 50 Red Potions";
mes "• 30 Orange Potions";
mes "• 20 Yellow Potions";
next;

// Create arrays
setarray .@items[0], 501, 502, 503;
setarray .@amounts[0], 50, 30, 20;

// VALIDATE ALL AT ONCE!
if (checkweight(.@items, .@amounts)) {
	// Give all items
	for (.@i = 0; .@i < 3; .@i++) {
		getitem .@items[.@i], .@amounts[.@i];
	}
	
	mes "[NPC]";
	mes "^00FF00Reward delivered!^000000";
}
else {
	mes "[NPC]";
	mes "^FF0000Insufficient weight!^000000";
	mes " ";
	mes "Free up inventory space.";
}

close;

//═══════════════════════════════════════════════════════════
// EXAMPLE 3: Calculate weight manually (when necessary)
//═══════════════════════════════════════════════════════════

mes "[NPC]";
mes "How many Red Potions do you want?";
input .@quantity, 1, 10000;

// Calculate total weight
.@unit_weight = getiteminfo(501, 6);  // 70
.@total_weight = .@unit_weight * .@quantity;

mes "[NPC]";
mes "You requested: " + .@quantity + " Red Potions";
mes "Total weight: " + .@total_weight;
next;

// Check space
.@space = MaxWeight - Weight;

if (.@total_weight > .@space) {
	mes "[NPC]";
	mes "^FF0000Too heavy!^000000";
	mes " ";
	mes "You have space for: " + (.@space / .@unit_weight);
	close;
}

// Use checkweight too (double validation)
if (!checkweight(501, .@quantity)) {
	mes "[NPC]";
	mes "^FF0000checkweight failed!^000000";
	close;
}

// SAFE! Can give item
getitem 501, .@quantity;
mes "[NPC]";
mes "Here are your " + .@quantity + " Red Potions!";
close;
```

---

## 🛡️ Safe Function to Give Items

```javascript
//═══════════════════════════════════════════════════════════
// COMPLETE FUNCTION: Give item with total validation
//═══════════════════════════════════════════════════════════

function	script	F_SafeGiveItem	{
	// getarg(0) = item_id
	// getarg(1) = quantity
	// getarg(2) = [OPTIONAL] show messages? (1/0)
	
	.@item_id = getarg(0);
	.@amount = getarg(1);
	.@show_msg = (getargcount() >= 3) ? getarg(2) : 1;
	
	// ═══════════════════════════════════════════════════
	// VALIDATION 1: Item exists?
	// ═══════════════════════════════════════════════════
	
	.@name$ = getitemname(.@item_id);
	
	if (.@name$ == "null" || .@name$ == "") {
		if (.@show_msg) {
			mes "^FF0000ERROR: Invalid item! (ID: " + .@item_id + ")^000000";
		}
		return 0;
	}
	
	// ═══════════════════════════════════════════════════
	// VALIDATION 2: Weight
	// ═══════════════════════════════════════════════════
	
	if (!checkweight(.@item_id, .@amount)) {
		if (.@show_msg) {
			mes "^FF0000Insufficient weight!^000000";
			mes " ";
			
			// Calculate details
			.@unit_weight = getiteminfo(.@item_id, 6);
			.@total_weight = .@unit_weight * .@amount;
			.@space = MaxWeight - Weight;
			
			mes "Item: " + .@name$;
			mes "Quantity: " + .@amount;
			mes "Weight needed: " + .@total_weight;
			mes "Free space: " + .@space;
			mes "Missing: " + (.@total_weight - .@space);
			mes " ";
			mes "^777777Store items in storage!^000000";
		}
		return 0;
	}
	
	// ═══════════════════════════════════════════════════
	// VALIDATION 3: Inventory space (100 slots)
	// ═══════════════════════════════════════════════════
	
	getinventorylist;
	
	// If already has item, doesn't occupy new slot
	.@has_item = (countitem(.@item_id) > 0);
	
	if (!.@has_item && @inventorylist_count >= 100) {
		if (.@show_msg) {
			mes "^FF0000Inventory full!^000000";
			mes " ";
			mes "You have 100/100 item types.";
			mes "Remove or sell some items.";
		}
		return 0;
	}
	
	// ═══════════════════════════════════════════════════
	// ALL OK! Give item
	// ═══════════════════════════════════════════════════
	
	getitem .@item_id, .@amount;
	
	if (.@show_msg) {
		mes "^00FF00✓ Item delivered!^000000";
		mes " ";
		mes "• " + .@name$ + " x" + .@amount;
	}
	
	return 1;  // Success
}

//═══════════════════════════════════════════════════════════
// USE THE FUNCTION:
//═══════════════════════════════════════════════════════════

// With messages
if (callfunc("F_SafeGiveItem", 501, 100, 1)) {
	mes "Thank you!";
}

// Without messages (silent return)
if (callfunc("F_SafeGiveItem", 501, 100, 0)) {
	// Success
}
else {
	// Failed (weight/space)
	mes "Could not deliver item.";
}
```

---

## 📊 Visual Weight Bar

```javascript
//═══════════════════════════════════════════════════════════
// FUNCTION: Display visual weight bar
//═══════════════════════════════════════════════════════════

function	script	F_ShowWeightBar	{
	// Calculate percentage
	.@percent = (Weight * 100) / MaxWeight;
	
	// ═══════════════════════════════════════════════════
	// CREATE VISUAL BAR (10 blocks)
	// ═══════════════════════════════════════════════════
	
	.@blocks = .@percent / 10;  // 0 to 10
	.@bar$ = "";
	
	for (.@i = 0; .@i < 10; .@i++) {
		if (.@i < .@blocks) {
			.@bar$ += "█";  // Full block
		}
		else {
			.@bar$ += "░";  // Empty block
		}
	}
	
	// ═══════════════════════════════════════════════════
	// COLOR BASED ON PERCENTAGE
	// ═══════════════════════════════════════════════════
	
	.@color$ = "^00FF00";  // Green (normal)
	
	if (.@percent >= 90) {
		.@color$ = "^FF0000";  // Red (overload)
	}
	else if (.@percent >= 50) {
		.@color$ = "^FFD700";  // Yellow (heavy)
	}
	
	// ═══════════════════════════════════════════════════
	// DISPLAY
	// ═══════════════════════════════════════════════════
	
	mes "┌────────────────────────────────┐";
	mes "│ ^FFD700WEIGHT^000000                      │";
	mes "├────────────────────────────────┤";
	mes "│ " + Weight + " / " + MaxWeight + "                 │";
	mes "│ [" + .@bar$ + "] " + .@color$ + .@percent + "%^000000    │";
	mes "└────────────────────────────────┘";
	
	return .@percent;
}

//═══════════════════════════════════════════════════════════
// USAGE:
//═══════════════════════════════════════════════════════════

mes "[Status]";
callfunc("F_ShowWeightBar");
next;

/*
VISUAL OUTPUT:

┌────────────────────────────────┐
│ WEIGHT                         │
├────────────────────────────────┤
│ 1500 / 3000                    │
│ [█████░░░░░] 50%               │
└────────────────────────────────┘
*/
```

---

## 🎓 Complete Project: Weight Management System

```javascript
//═══════════════════════════════════════════════════════════
// PROJECT: WEIGHT MANAGER
// Complete weight management system
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Weight Manager	4_M_MANAGER	{
	
	mes "[Weight Manager]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  WEIGHT MANAGER          ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "I help you manage";
	mes "your inventory weight!";
	next;
	
	while(1) {
		mes "[Manager]";
		mes "What do you need?";
		
		switch(select("Weight Status:Calculate Item:Heavy Items:Simulate Receive:Alerts:Exit")) {
		case 1:
			callsub(S_WeightStatus);
			break;
		case 2:
			callsub(S_CalculateItem);
			break;
		case 3:
			callsub(S_HeavyItems);
			break;
		case 4:
			callsub(S_SimulateReceive);
			break;
		case 5:
			callsub(S_Alerts);
			break;
		case 6:
			mes "[Manager]";
			mes "See you!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Weight Status
//═══════════════════════════════════════════════════════════

S_WeightStatus:
	mes "[Weight Status]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Visual bar
	callfunc("F_ShowWeightBar");
	
	mes " ";
	
	// State
	.@percent = (Weight * 100) / MaxWeight;
	
	if (.@percent < 50) {
		mes "^00FF00● NORMAL^000000";
		mes "All good!";
	}
	else if (.@percent < 90) {
		mes "^FFD700● HEAVY^000000";
		mes "Consider storing items.";
	}
	else {
		mes "^FF0000● OVERLOAD!^000000";
		mes "URGENT: Remove items!";
	}
	
	mes " ";
	mes "Free space: ^00FF00" + (MaxWeight - Weight) + "^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Calculate Item
//═══════════════════════════════════════════════════════════

S_CalculateItem:
	mes "[Calculate Item]";
	mes "Enter item ID:";
	input .@item_id, 0, 65535;
	
	.@name$ = getitemname(.@item_id);
	
	if (.@name$ == "null" || .@name$ == "") {
		mes "[Manager]";
		mes "^FF0000Item not found!^000000";
		next;
		return;
	}
	
	mes "[Calculate]";
	mes "Item: ^00FF00" + .@name$ + "^000000";
	mes " ";
	mes "Quantity:";
	input .@amount, 1, 30000;
	
	// Calculate weight
	.@unit_weight = getiteminfo(.@item_id, 6);
	.@total_weight = .@unit_weight * .@amount;
	.@space = MaxWeight - Weight;
	
	mes "[Result]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Item: " + .@name$;
	mes "Quantity: " + .@amount;
	mes " ";
	mes "Unit weight: " + .@unit_weight;
	mes "Total weight: ^FFD700" + .@total_weight + "^000000";
	mes " ";
	mes "Free space: " + .@space;
	next;
	
	// Check if can carry
	if (.@total_weight <= .@space) {
		mes "[Result]";
		mes "^00FF00✓ CAN CARRY!^000000";
		mes " ";
		
		// Weight after receiving
		.@new_weight = Weight + .@total_weight;
		.@new_percent = (.@new_weight * 100) / MaxWeight;
		
		mes "Weight after receiving:";
		mes .@new_weight + " / " + MaxWeight;
		mes "(" + .@new_percent + "%)";
		
		// Check with checkweight
		if (checkweight(.@item_id, .@amount)) {
			mes " ";
			mes "^00FF00✓ checkweight: OK^000000";
		}
		else {
			mes " ";
			mes "^FFD700⚠ checkweight: FAILED^000000";
			mes "(You are too close to limit)";
		}
	}
	else {
		mes "[Result]";
		mes "^FF0000✗ CANNOT CARRY!^000000";
		mes " ";
		mes "Missing: " + (.@total_weight - .@space);
		mes " ";
		
		// Calculate maximum can carry
		.@max_amount = .@space / .@unit_weight;
		
		if (.@max_amount > 0) {
			mes "You can carry at most:";
			mes "^FFD700" + .@max_amount + "^000000 " + .@name$;
		}
		else {
			mes "^FF0000You can't carry ANY!^000000";
		}
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Heavy Items
//═══════════════════════════════════════════════════════════

S_HeavyItems:
	mes "[Heavy Items]";
	mes "Analyzing inventory...";
	next;
	
	getinventorylist;
	
	if (@inventorylist_count == 0) {
		mes "[Manager]";
		mes "Empty inventory!";
		next;
		return;
	}
	
	// Create list of heavy items (total weight > 300)
	cleararray .@heavy_items[0], 0, 100;
	cleararray .@heavy_weights[0], 0, 100;
	cleararray .@heavy_amounts[0], 0, 100;
	.@heavy_count = 0;
	
	for (.@i = 0; .@i < @inventorylist_count; .@i++) {
		.@item_id = @inventorylist_id[.@i];
		.@amount = @inventorylist_amount[.@i];
		.@unit_weight = getiteminfo(.@item_id, 6);
		.@total_weight = .@unit_weight * .@amount;
		
		if (.@total_weight >= 300) {
			.@heavy_items[.@heavy_count] = .@item_id;
			.@heavy_weights[.@heavy_count] = .@total_weight;
			.@heavy_amounts[.@heavy_count] = .@amount;
			.@heavy_count++;
		}
	}
	
	if (.@heavy_count == 0) {
		mes "[Manager]";
		mes "^00FF00No heavy items found!^000000";
		mes " ";
		mes "Your inventory is optimized!";
		next;
		return;
	}
	
	// Sort by weight (bubble sort)
	for (.@i = 0; .@i < .@heavy_count - 1; .@i++) {
		for (.@j = 0; .@j < .@heavy_count - .@i - 1; .@j++) {
			if (.@heavy_weights[.@j] < .@heavy_weights[.@j + 1]) {
				// Swap
				.@temp = .@heavy_weights[.@j];
				.@heavy_weights[.@j] = .@heavy_weights[.@j + 1];
				.@heavy_weights[.@j + 1] = .@temp;
				
				.@temp = .@heavy_items[.@j];
				.@heavy_items[.@j] = .@heavy_items[.@j + 1];
				.@heavy_items[.@j + 1] = .@temp;
				
				.@temp = .@heavy_amounts[.@j];
				.@heavy_amounts[.@j] = .@heavy_amounts[.@j + 1];
				.@heavy_amounts[.@j + 1] = .@temp;
			}
		}
	}
	
	// Show top 10
	mes "[Top Heavy Items]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@show = (.@heavy_count < 10) ? .@heavy_count : 10;
	
	for (.@i = 0; .@i < .@show; .@i++) {
		.@name$ = getitemname(.@heavy_items[.@i]);
		mes (.@i + 1) + ". ^FFD700" + .@name$ + "^000000";
		mes "   x" + .@heavy_amounts[.@i] + " = ^FF0000" + .@heavy_weights[.@i] + " weight^000000";
	}
	
	mes " ";
	mes "^777777Tip: Store in storage!^000000";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Simulate Receive
//═══════════════════════════════════════════════════════════

S_SimulateReceive:
	mes "[Simulate Receive]";
	mes "I'll simulate receiving";
	mes "multiple items!";
	next;
	
	mes "[Simulate]";
	mes "Example: Quest Reward";
	mes " ";
	mes "You will receive:";
	mes "• 100 Red Potions";
	mes "• 50 Fly Wings";
	mes "• 10 Butterfly Wings";
	next;
	
	// Create arrays
	setarray .@items[0], 501, 601, 602;
	setarray .@amounts[0], 100, 50, 10;
	
	// Calculate total weight
	.@total_weight = 0;
	
	for (.@i = 0; .@i < 3; .@i++) {
		.@unit_weight = getiteminfo(.@items[.@i], 6);
		.@total_weight += .@unit_weight * .@amounts[.@i];
	}
	
	mes "[Analysis]";
	mes "━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Total weight: ^FFD700" + .@total_weight + "^000000";
	mes "Free space: " + (MaxWeight - Weight);
	next;
	
	// Check with checkweight
	if (checkweight(.@items, .@amounts)) {
		mes "[Analysis]";
		mes "^00FF00✓ CAN RECEIVE!^000000";
		mes " ";
		
		.@new_weight = Weight + .@total_weight;
		.@new_percent = (.@new_weight * 100) / MaxWeight;
		
		mes "Weight after receiving:";
		mes .@new_weight + " / " + MaxWeight;
		mes "(" + .@new_percent + "%)";
		
		if (.@new_percent >= 90) {
			mes " ";
			mes "^FF0000WARNING: You will be OVERLOADED!^000000";
		}
		else if (.@new_percent >= 50) {
			mes " ";
			mes "^FFD700You will be HEAVY.^000000";
		}
	}
	else {
		mes "[Analysis]";
		mes "^FF0000✗ CANNOT RECEIVE!^000000";
		mes " ";
		mes "Free up inventory space!";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Alerts
//═══════════════════════════════════════════════════════════

S_Alerts:
	mes "[Alert System]";
	mes "Configure automatic alerts";
	mes "when reaching certain weight.";
	next;
	
	mes "[Alerts]";
	mes "Status: " + (#weight_alert ? "^00FF00ACTIVE^000000" : "^FF0000DISABLED^000000");
	
	if (#weight_alert) {
		mes "Level: " + #weight_alert_level + "%";
	}
	
	next;
	
	mes "[Alerts]";
	mes "What to do?";
	
	switch(select("Activate:Deactivate:Change Level:Back")) {
	case 1:
		mes "[Alerts]";
		mes "Alert when reaching:";
		
		switch(select("50%:70%:90%")) {
		case 1: #weight_alert_level = 50; break;
		case 2: #weight_alert_level = 70; break;
		case 3: #weight_alert_level = 90; break;
		}
		
		#weight_alert = 1;
		
		mes "[Alerts]";
		mes "^00FF00Alert activated!^000000";
		mes "Level: " + #weight_alert_level + "%";
		break;
		
	case 2:
		#weight_alert = 0;
		mes "[Alerts]";
		mes "Alert deactivated.";
		break;
		
	case 3:
		if (!#weight_alert) {
			mes "[Alerts]";
			mes "Alerts disabled!";
			break;
		}
		
		mes "[Alerts]";
		mes "New level:";
		
		switch(select("50%:70%:90%")) {
		case 1: #weight_alert_level = 50; break;
		case 2: #weight_alert_level = 70; break;
		case 3: #weight_alert_level = 90; break;
		}
		
		mes "[Alerts]";
		mes "Level changed!";
		break;
		
	case 4:
		return;
	}
	
	next;
	return;
}

//═══════════════════════════════════════════════════════════
// AUTOMATIC ALERT SYSTEM
//═══════════════════════════════════════════════════════════

-	script	WeightAlertSystem	-1,{
end;

OnPCLoadMapEvent:
	// Check if alert is active
	if (!#weight_alert) end;
	
	// Calculate percentage
	.@percent = (Weight * 100) / MaxWeight;
	
	// If reached configured level
	if (.@percent >= #weight_alert_level) {
		dispbottom "⚠ ^FFD700Weight Alert: " + .@percent + "%^000000 (" + Weight + "/" + MaxWeight + ")";
	}
	
	end;
}
```

---

## 📚 Summary

You learned:

✅ **Weight and MaxWeight** - Weight system variables  
✅ **checkweight()** - Validate BEFORE giving items  
✅ **3 states** - Normal (0-50%), Heavy (50-90%), Overload (90-100%)  
✅ **getiteminfo(id, 6)** - Get item weight  
✅ **Visual bar** - Show weight graphically  
✅ **Safe function** - F_SafeGiveItem with all validations  
✅ **Complete system** - Weight Manager (~400 lines)  

### Mastery Checklist

- [ ] Understand difference between Weight and MaxWeight?
- [ ] ALWAYS use checkweight before getitem?
- [ ] Know the 3 states and their consequences?
- [ ] Calculate weight manually when necessary?
- [ ] Implement visual bars for feedback?
- [ ] Validate weight AND inventory space?
- [ ] Implement alert systems?

### Common Errors

```javascript
// ❌ ERROR 1: Not checking weight
getitem 501, 1000;  // 70,000 weight! OVERLOAD!

// ✅ CORRECT:
if (checkweight(501, 1000)) {
	getitem 501, 1000;
}

// ❌ ERROR 2: Confusing Weight with MaxWeight
if (Weight > 3000) {  // Hardcoded!
	// Wrong
}

// ✅ CORRECT:
if (Weight > MaxWeight * 0.9) {  // 90% dynamic
	// Overload
}

// ❌ ERROR 3: Not considering state after receiving
getitem 501, 100;
// Player can become overloaded!

// ✅ CORRECT:
.@new_weight = Weight + (getiteminfo(501, 6) * 100);
.@percent = (.@new_weight * 100) / MaxWeight;

if (.@percent >= 90) {
	mes "WARNING: You will be overloaded!";
	// Confirm?
}

if (checkweight(501, 100)) {
	getitem 501, 100;
}
```

---

**[→ Next Lesson: getinventorylist](lesson-04-getinventorylist.md)**

[← Previous Lesson](lesson-02-getitem-delitem.md) | [Back to Module](README.md)
