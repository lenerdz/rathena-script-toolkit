# Lesson 19: Production and Manufacturing

## 🎯 Lesson Objective

Master mass production systems, industrial manufacturing, batch crafting, factory progression, production automation, and creating economies of scale that allow players to produce large quantities of items with increasing efficiency and unlock advanced recipes.

**Estimated duration:** 2h30  
**Level:** Advanced  
**Prerequisite:** Lesson 18 (Rental System)

---

## 📖 What Is Mass Production?

### Real World Analogy

```
CRAFTING vs MASS PRODUCTION:

NORMAL CRAFTING:
├─ 1 recipe = 1 item
├─ Click 100x for 100 items
├─ Slow and tedious
└─ No progression

MASS PRODUCTION:
├─ 1 batch = 10 items
├─ Click 1x for 10 items
├─ Fast and efficient
├─ Factory evolves with use!
└─ = ECONOMY OF SCALE!

RAGNAROK = Factory that grows!
```

---

## 💡 Manufacturing Concepts

### Factory System

```javascript
//═══════════════════════════════════════════════════════════
// FACTORY SYSTEM - CONCEPTS
//═══════════════════════════════════════════════════════════

/*
FACTORY STRUCTURE:

1. LEVEL (1-10):
   ├─ Determines capacity
   ├─ 10 items per level/batch
   └─ Unlocks recipes

2. EXPERIENCE:
   ├─ Gained by producing
   ├─ 1000 EXP per level
   └─ Level up available

3. EFFICIENCY:
   ├─ Reduces costs
   ├─ Increases speed
   └─ +5% per level

4. AUTOMATION (Level 5+):
   ├─ Offline production
   ├─ Production queue
   └─ Auto-sell

VISUAL:
┌──────────────────────┐
│ FACTORY LEVEL 5      │
├──────────────────────┤
│ Capacity: 50/batch   │
│ Efficiency: 125%     │
│ EXP: 3240/5000       │
├──────────────────────┤
│ Unlocked Recipes: 15 │
│ Automation: ON       │
└──────────────────────┘
*/

//═══════════════════════════════════════════════════════════
// BATCH PRODUCTION
//═══════════════════════════════════════════════════════════

// Basic system
.@batch_size = #factory_level * 10;  // 10 items per level

// Example: Level 3 = 30 items/batch

// Materials needed
.@materials_per_item = 5;  // 5 herbs = 1 potion
.@total_materials = .@batch_size * .@materials_per_item;

// Total = 30 * 5 = 150 herbs for 30 potions!

//═══════════════════════════════════════════════════════════
// PROGRESSION AND UNLOCKS
//═══════════════════════════════════════════════════════════

/*
LEVEL → UNLOCK:

Level 1:  Basic potions
Level 2:  Mass arrows
Level 3:  Simple equipment
Level 4:  Advanced potions
Level 5:  AUTOMATION unlocked
Level 6:  Advanced equipment
Level 7:  Rare materials
Level 8:  Special crafting
Level 9:  Epic production
Level 10: MASTERCRAFT (secret recipes)
*/
```

---

## 🎓 Complete Project: Industrial Manufacturing System

```javascript
//═══════════════════════════════════════════════════════════
// INDUSTRIAL MANUFACTURING SYSTEM
// Complete mass production system
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Factory Manager	4_M_MANAGER	{
	
	mes "[Factory Manager]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  INDUSTRIAL FACTORY      ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Mass production and manufacturing!";
	next;
	
	// Initialize factory if needed
	if (#factory_level == 0) {
		mes "[Manager]";
		mes "First time here?";
		mes "I'll give you a starter factory!";
		next;
		
		#factory_level = 1;
		#factory_exp = 0;
		#factory_total_produced = 0;
		#factory_unlocked_recipes = 5;  // Initial recipes
		
		mes "[Manager]";
		mes "^00FF00Factory Level 1 initialized!^000000";
		mes " ";
		mes "• Capacity: 10 items/batch";
		mes "• Available recipes: 5";
		next;
	}
	
	while(1) {
		mes "[Manager]";
		mes "^FFD700Factory Level " + #factory_level + "^000000";
		mes "Capacity: ^00FF00" + (#factory_level * 10) + " items/batch^000000";
		mes " ";
		mes "What do you want to do?";
		
		switch(select("Produce:Upgrade:Status:Recipes:Automation:Info:Exit")) {
		case 1:
			callsub(S_ProductionMenu);
			break;
		case 2:
			callsub(S_UpgradeFactory);
			break;
		case 3:
			callsub(S_FactoryStatus);
			break;
		case 4:
			callsub(S_RecipeList);
			break;
		case 5:
			callsub(S_Automation);
			break;
		case 6:
			callsub(S_FactoryInfo);
			break;
		case 7:
			mes "[Manager]";
			mes "Come back anytime!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Production Menu
//═══════════════════════════════════════════════════════════

S_ProductionMenu:
	mes "[Mass Production]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Choose a category:";
	
	switch(select("Consumables:Materials:Equipment:Special:Back")) {
	case 1:
		callsub(S_ProduceConsumables);
		break;
	case 2:
		callsub(S_ProduceMaterials);
		break;
	case 3:
		callsub(S_ProduceEquipment);
		break;
	case 4:
		callsub(S_ProduceSpecial);
		break;
	case 5:
		return;
	}
	
	return;

//───────────────────────────────────────────────────────────
// SUB: Produce Consumables
//───────────────────────────────────────────────────────────

S_ProduceConsumables:
	mes "[Consumables]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Available recipes:^000000";
	
	.@choice = select(
		"Red Potion (Herb x5)",
		"Orange Potion (Lv2+, Herb x8)",
		"Yellow Potion (Lv3+, Herb x12)",
		"White Potion (Lv4+, Herb x20)",
		"Back"
	);
	
	switch(.@choice) {
	case 1:  // Red Potion
		.@item_id = 501;
		.@material_id = 507;  // Red Herb
		.@material_per_item = 5;
		.@cost_per_batch = 1000;
		.@name$ = "Red Potion";
		.@level_req = 1;
		break;
	case 2:  // Orange Potion
		.@item_id = 502;
		.@material_id = 507;
		.@material_per_item = 8;
		.@cost_per_batch = 2000;
		.@name$ = "Orange Potion";
		.@level_req = 2;
		break;
	case 3:  // Yellow Potion
		.@item_id = 503;
		.@material_id = 507;
		.@material_per_item = 12;
		.@cost_per_batch = 3500;
		.@name$ = "Yellow Potion";
		.@level_req = 3;
		break;
	case 4:  // White Potion
		.@item_id = 504;
		.@material_id = 507;
		.@material_per_item = 20;
		.@cost_per_batch = 6000;
		.@name$ = "White Potion";
		.@level_req = 4;
		break;
	case 5:
		return;
	}
	
	// Check level requirement
	if (#factory_level < .@level_req) {
		mes "[Production]";
		mes "^FF0000Level " + .@level_req + " required!^000000";
		mes " ";
		mes "Your level: " + #factory_level;
		next;
		return;
	}
	
	// Process production
	callsub(S_ProcessProduction, .@item_id, .@material_id, .@material_per_item, .@cost_per_batch, .@name$);
	
	return;

//───────────────────────────────────────────────────────────
// SUB: Produce Materials
//───────────────────────────────────────────────────────────

S_ProduceMaterials:
	mes "[Materials]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Material refinement:^000000";
	
	.@choice = select(
		"Arrow (Tree Root x1)",
		"Silver Arrow (Lv2+, Iron x2)",
		"Fire Arrow (Lv3+, Coal x3)",
		"Back"
	);
	
	switch(.@choice) {
	case 1:
		.@item_id = 1750;     // Arrow
		.@material_id = 902;  // Tree Root
		.@material_per_item = 1;
		.@cost_per_batch = 500;
		.@name$ = "Arrow";
		.@level_req = 1;
		break;
	case 2:
		.@item_id = 1751;     // Silver Arrow
		.@material_id = 998;  // Iron
		.@material_per_item = 2;
		.@cost_per_batch = 1500;
		.@name$ = "Silver Arrow";
		.@level_req = 2;
		break;
	case 3:
		.@item_id = 1752;     // Fire Arrow
		.@material_id = 1003; // Coal
		.@material_per_item = 3;
		.@cost_per_batch = 2500;
		.@name$ = "Fire Arrow";
		.@level_req = 3;
		break;
	case 4:
		return;
	}
	
	if (#factory_level < .@level_req) {
		mes "[Production]";
		mes "^FF0000Level " + .@level_req + " required!^000000";
		next;
		return;
	}
	
	callsub(S_ProcessProduction, .@item_id, .@material_id, .@material_per_item, .@cost_per_batch, .@name$);
	
	return;

//───────────────────────────────────────────────────────────
// SUB: Produce Equipment
//───────────────────────────────────────────────────────────

S_ProduceEquipment:
	mes "[Equipment]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^FFD700Requires Level 3+^000000";
	
	if (#factory_level < 3) {
		mes " ";
		mes "^FF0000Upgrade your factory first!^000000";
		next;
		return;
	}
	
	mes " ";
	mes "^00FF00Equipment recipes:^000000";
	
	.@choice = select(
		"Cotton Shirt (Cotton x10)",
		"Iron Sword (Lv4+, Iron x15)",
		"Steel Shield (Lv5+, Steel x20)",
		"Back"
	);
	
	switch(.@choice) {
	case 1:
		.@item_id = 2301;     // Cotton Shirt
		.@material_id = 914;  // Cotton
		.@material_per_item = 10;
		.@cost_per_batch = 5000;
		.@name$ = "Cotton Shirt";
		.@level_req = 3;
		break;
	case 2:
		.@item_id = 1119;     // Sword
		.@material_id = 998;  // Iron
		.@material_per_item = 15;
		.@cost_per_batch = 10000;
		.@name$ = "Iron Sword";
		.@level_req = 4;
		break;
	case 3:
		.@item_id = 2103;     // Shield
		.@material_id = 999;  // Steel
		.@material_per_item = 20;
		.@cost_per_batch = 20000;
		.@name$ = "Steel Shield";
		.@level_req = 5;
		break;
	case 4:
		return;
	}
	
	if (#factory_level < .@level_req) {
		mes "[Production]";
		mes "^FF0000Level " + .@level_req + " required!^000000";
		next;
		return;
	}
	
	callsub(S_ProcessProduction, .@item_id, .@material_id, .@material_per_item, .@cost_per_batch, .@name$);
	
	return;

//───────────────────────────────────────────────────────────
// SUB: Produce Special
//───────────────────────────────────────────────────────────

S_ProduceSpecial:
	mes "[Special Production]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^FF8C00Requires Level 7+^000000";
	
	if (#factory_level < 7) {
		mes " ";
		mes "^FF0000Upgrade required!^000000";
		mes "Special items require advanced factory.";
		next;
		return;
	}
	
	mes " ";
	mes "^00FF00Special recipes unlocked!^000000";
	mes " ";
	mes "^777777(Expandable system)^000000";
	
	next;
	return;

//───────────────────────────────────────────────────────────
// SUB: Process Production (CORE)
//───────────────────────────────────────────────────────────

S_ProcessProduction:
	.@item_id = getarg(0);
	.@material_id = getarg(1);
	.@material_per_item = getarg(2);
	.@cost_per_batch = getarg(3);
	.@name$ = getarg(4);
	
	// Calculate capacity
	.@batch_size = #factory_level * 10;
	.@efficiency = 100 + (#factory_level * 5);  // 105%, 110%, etc
	
	// Adjust cost by efficiency
	.@adjusted_cost = (.@cost_per_batch * 100) / .@efficiency;
	
	mes "[Produce: " + .@name$ + "]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Capacity: ^00FF00" + .@batch_size + " items/batch^000000";
	mes "Efficiency: ^FFD700" + .@efficiency + "%^000000";
	mes " ";
	mes "How many batches to produce?";
	mes "^777777(1-10)^000000";
	
	input .@batches, 1, 10;
	
	// Calculate totals
	.@total_output = .@batch_size * .@batches;
	.@total_materials = .@total_output * .@material_per_item;
	.@total_cost = .@adjusted_cost * .@batches;
	.@exp_gained = .@batches * 100;
	
	mes "[Production Summary]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Production:^000000";
	mes "• Item: " + .@name$;
	mes "• Quantity: ^FFD700" + .@total_output + "^000000";
	mes " ";
	mes "^FF8C00Costs:^000000";
	mes "• Materials: " + .@total_materials + "x " + getitemname(.@material_id);
	mes "• Zeny: " + callfunc("F_FormatNumber", .@total_cost) + "z";
	mes " ";
	mes "^0000FFEXP Gained: +" + .@exp_gained + "^000000";
	next;
	
	mes "[Production]";
	mes "Confirm production?";
	
	if (select("Yes:No") == 2) {
		mes "Cancelled.";
		next;
		return;
	}
	
	// ═══════════════════════════════
	// VALIDATIONS
	// ═══════════════════════════════
	
	// Validate materials
	if (countitem(.@material_id) < .@total_materials) {
		mes "[Production]";
		mes "^FF0000Insufficient materials!^000000";
		mes " ";
		mes "Required: " + .@total_materials;
		mes "You have: " + countitem(.@material_id);
		next;
		return;
	}
	
	// Validate Zeny
	if (Zeny < .@total_cost) {
		mes "[Production]";
		mes "^FF0000Insufficient Zeny!^000000";
		mes " ";
		mes "Required: " + .@total_cost + "z";
		mes "You have: " + Zeny + "z";
		next;
		return;
	}
	
	// Validate weight
	.@item_weight = getiteminfo(.@item_id, 6);
	.@total_weight = .@item_weight * .@total_output;
	
	if ((Weight + .@total_weight) > MaxWeight) {
		mes "[Production]";
		mes "^FF0000Insufficient weight!^000000";
		mes " ";
		mes "Item weight: " + (.@total_weight / 10);
		mes "Free space: " + ((MaxWeight - Weight) / 10);
		next;
		return;
	}
	
	// Validate slots
	if (!checkweight(.@item_id, .@total_output)) {
		mes "[Production]";
		mes "^FF0000Inventory full!^000000";
		next;
		return;
	}
	
	// ═══════════════════════════════
	// PROCESS PRODUCTION
	// ═══════════════════════════════
	
	// Remove materials
	delitem .@material_id, .@total_materials;
	
	// Charge Zeny
	Zeny -= .@total_cost;
	
	// Animation
	mes "[Factory]";
	mes "^FFD700█████ PRODUCING █████^000000";
	mes " ";
	mes "Processing materials...";
	next;
	
	mes "[Factory]";
	mes "^00FF00█████████ 50% █████████^000000";
	mes " ";
	mes "Assembling items...";
	next;
	
	// Give items
	getitem .@item_id, .@total_output;
	
	// Add EXP
	#factory_exp += .@exp_gained;
	
	// Statistics
	#factory_total_produced += .@total_output;
	
	// ═══════════════════════════════
	// FEEDBACK
	// ═══════════════════════════════
	
	mes "[Production Complete!]";
	mes "^00FF00╔══════════════════════╗^000000";
	mes "^00FF00║  SUCCESS!            ║^000000";
	mes "^00FF00╚══════════════════════╝^000000";
	mes " ";
	mes "Produced: ^FFD700" + .@total_output + "x " + .@name$ + "^000000";
	mes "EXP gained: ^0000FF+" + .@exp_gained + "^000000";
	
	// Check level up
	.@exp_needed = #factory_level * 1000;
	
	if (#factory_exp >= .@exp_needed) {
		mes " ";
		mes "^FFD700⚠ Factory can be upgraded!^000000";
		mes "EXP: " + #factory_exp + "/" + .@exp_needed;
	}
	
	specialeffect2 EF_STEAL;
	dispbottom "═════════════════════════════";
	dispbottom "Production: " + .@total_output + "x " + .@name$;
	dispbottom "═════════════════════════════";
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Factory Upgrade
//═══════════════════════════════════════════════════════════

S_UpgradeFactory:
	mes "[Factory Upgrade]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Current level: ^00FF00" + #factory_level + "/10^000000";
	
	.@exp_needed = #factory_level * 1000;
	.@percent = (#factory_exp * 100) / .@exp_needed;
	
	mes "EXP: " + #factory_exp + "/" + .@exp_needed + " (" + .@percent + "%)";
	next;
	
	if (#factory_level >= 10) {
		mes "[Upgrade]";
		mes "^FFD700Factory at MAX level!^000000";
		mes " ";
		mes "Congratulations! You reached the top!";
		next;
		return;
	}
	
	if (#factory_exp < .@exp_needed) {
		mes "[Upgrade]";
		mes "^FF0000Insufficient EXP!^000000";
		mes " ";
		mes "Keep producing to gain EXP.";
		mes "Each batch produced gives 100 EXP.";
		next;
		return;
	}
	
	.@upgrade_cost = #factory_level * 100000;  // 100k, 200k, 300k...
	.@new_capacity = (#factory_level + 1) * 10;
	.@new_efficiency = 100 + ((#factory_level + 1) * 5);
	
	mes "[Upgrade to Level " + (#factory_level + 1) + "]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^FF8C00Cost: " + callfunc("F_FormatNumber", .@upgrade_cost) + "z^000000";
	mes " ";
	mes "^00FF00Benefits:^000000";
	mes "• Capacity: " + (#factory_level * 10) + " → ^FFD700" + .@new_capacity + "^000000";
	mes "• Efficiency: " + (100 + #factory_level * 5) + "% → ^FFD700" + .@new_efficiency + "%^000000";
	
	// Special unlocks
	if (#factory_level + 1 == 3) {
		mes "• ^00FF00UNLOCK: Equipment^000000";
	}
	else if (#factory_level + 1 == 5) {
		mes "• ^FFD700UNLOCK: Automation^000000";
	}
	else if (#factory_level + 1 == 7) {
		mes "• ^FF00FFUNLOCK: Special Production^000000";
	}
	else if (#factory_level + 1 == 10) {
		mes "• ^FF0000UNLOCK: Mastercraft!^000000";
	}
	
	next;
	
	mes "[Upgrade]";
	mes "Confirm upgrade?";
	
	if (select("Yes:No") == 2) {
		mes "Cancelled.";
		next;
		return;
	}
	
	if (Zeny < .@upgrade_cost) {
		mes "[Upgrade]";
		mes "^FF0000Insufficient Zeny!^000000";
		next;
		return;
	}
	
	// Process
	Zeny -= .@upgrade_cost;
	#factory_level++;
	#factory_exp = 0;
	
	// Add unlocked recipes
	if (#factory_level == 3) {
		#factory_unlocked_recipes += 5;
	}
	else if (#factory_level == 5) {
		#factory_unlocked_recipes += 8;
	}
	else if (#factory_level == 7) {
		#factory_unlocked_recipes += 10;
	}
	
	mes "[Upgrade Complete!]";
	mes "^00FF00╔══════════════════════╗^000000";
	mes "^00FF00║  LEVEL UP!           ║^000000";
	mes "^00FF00╚══════════════════════╝^000000";
	mes " ";
	mes "New level: ^FFD700" + #factory_level + "^000000";
	
	announce strcharinfo(0) + " upgraded factory to level " + #factory_level + "!", bc_self | bc_blue;
	specialeffect2 EF_ANGEL;
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Factory Status
//═══════════════════════════════════════════════════════════

S_FactoryStatus:
	mes "[Factory Status]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@exp_needed = #factory_level * 1000;
	.@percent = (#factory_exp * 100) / .@exp_needed;
	.@bar_filled = .@percent / 10;
	
	// Visual bar
	.@bar$ = "^00FF00";
	for (.@i = 0; .@i < .@bar_filled; .@i++) {
		.@bar$ += "█";
	}
	.@bar$ += "^777777";
	for (.@i = .@bar_filled; .@i < 10; .@i++) {
		.@bar$ += "░";
	}
	.@bar$ += "^000000";
	
	mes "^FFD700Level: " + #factory_level + "/10^000000";
	mes .@bar$;
	mes "EXP: " + #factory_exp + "/" + .@exp_needed + " (" + .@percent + "%)";
	next;
	
	mes "[Status]";
	mes "^00FF00Capacity and Efficiency:^000000";
	mes "• Production/batch: ^FFD700" + (#factory_level * 10) + " items^000000";
	mes "• Efficiency: ^FFD700" + (100 + #factory_level * 5) + "%^000000";
	mes "• Cost reduction: ^00FF00" + (#factory_level * 5) + "%^000000";
	next;
	
	mes "[Status]";
	mes "^0000FFRecipes and Statistics:^000000";
	mes "• Unlocked recipes: " + #factory_unlocked_recipes;
	mes "• Total produced: ^FFD700" + #factory_total_produced + "^000000";
	mes "• Upgrades performed: " + (#factory_level - 1);
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Recipe List
//═══════════════════════════════════════════════════════════

S_RecipeList:
	mes "[Available Recipes]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "Total unlocked: ^00FF00" + #factory_unlocked_recipes + "^000000";
	next;
	
	mes "[Recipes - Level 1]";
	mes "• Red Potion";
	mes "• Arrow";
	next;
	
	if (#factory_level >= 2) {
		mes "[Recipes - Level 2]";
		mes "• Orange Potion";
		mes "• Silver Arrow";
		next;
	}
	
	if (#factory_level >= 3) {
		mes "[Recipes - Level 3]";
		mes "• Yellow Potion";
		mes "• Fire Arrow";
		mes "• Cotton Shirt";
		next;
	}
	
	if (#factory_level >= 4) {
		mes "[Recipes - Level 4]";
		mes "• White Potion";
		mes "• Iron Sword";
		next;
	}
	
	if (#factory_level >= 5) {
		mes "[Recipes - Level 5+]";
		mes "• Steel Shield";
		mes "• Automation available";
		mes "• More recipes...";
		next;
	}
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Automation System
//═══════════════════════════════════════════════════════════

S_Automation:
	mes "[Automation System]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	if (#factory_level < 5) {
		mes "^FF0000Level 5 required!^000000";
		mes " ";
		mes "Upgrade your factory to";
		mes "unlock automation.";
		next;
		return;
	}
	
	mes "^00FF00System unlocked!^000000";
	mes " ";
	mes "^FFD700Features:^000000";
	mes "• Offline production";
	mes "• Production queue";
	mes "• Auto-resource collection";
	mes " ";
	mes "^777777(Advanced system - expandable)^000000";
	next;
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Information
//═══════════════════════════════════════════════════════════

S_FactoryInfo:
	mes "[Information]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Industrial Manufacturing System^000000";
	mes " ";
	mes "Produce items in mass with";
	mes "increasing efficiency!";
	next;
	
	mes "[Info]";
	mes "^FFD700How it works:^000000";
	mes "1. Choose a recipe";
	mes "2. Define how many batches";
	mes "3. Pay materials + Zeny";
	mes "4. Receive MANY items!";
	mes "5. Gain EXP and improve";
	next;
	
	mes "[Info]";
	mes "^0000FFAdvantages:^000000";
	mes "• Mass production (10+ items)";
	mes "• Efficiency increases with level";
	mes "• Costs progressively reduced";
	mes "• New recipes unlocked";
	mes "• Automation at high levels";
	next;
	
	mes "[Info]";
	mes "^FFD700Progression:^000000";
	mes "Level 1: Basics";
	mes "Level 3: Equipment";
	mes "Level 5: Automation";
	mes "Level 7: Special items";
	mes "Level 10: Mastercraft!";
	next;
	
	return;
}

//═══════════════════════════════════════════════════════════
// AUXILIARY FUNCTION: Formatting
//═══════════════════════════════════════════════════════════

function	script	F_FormatNumber	{
	.@num = getarg(0);
	.@num$ = "" + .@num;
	
	// Simplified return
	return .@num$;
}
```

---

## 📚 Summary

You learned:

✅ **Batch production** - Multiple items at once  
✅ **Level system** - Factory evolves with use  
✅ **Efficiency** - Costs progressively reduced  
✅ **Recipe unlocks** - New recipes per level  
✅ **Validations** - Materials, zeny, weight, slots  
✅ **EXP system** - Progression through production  
✅ **Categories** - Consumables, materials, equipment  
✅ **Automation** - Advanced system level 5+  

### Mastery Checklist

- [ ] Do I implement batch production?
- [ ] Does level system work?
- [ ] Does efficiency increase with progression?
- [ ] Do I validate all resources?
- [ ] Recipe unlocks per level?
- [ ] Adequate visual feedback?

---

**[→ Next Lesson: Module Final Project](lesson-20-projeto-final.md)**

[← Previous Lesson](lesson-18-rental.md) | [Back to Module](README.md)
