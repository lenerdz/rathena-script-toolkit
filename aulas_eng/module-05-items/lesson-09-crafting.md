# Lesson 09: Advanced Crafting System

## 🎯 Lesson Objective

Create complex crafting systems with recipe trees, skill progression, recipe discovery, success/failure rates, and achievement-based unlock systems, providing depth and engagement to gameplay.

**Estimated duration:** 3h  
**Level:** Advanced  
**Prerequisite:** Lesson 08 (Loot Systems)

---

## 📖 What Is Crafting?

### Real World Analogy

```
BLACKSMITH WORKSHOP:

1. You have a RECIPE (blueprint)
2. Need MATERIALS (iron, wood)
3. Pay COST (time, energy)
4. Have CHANCE to fail
5. Gain EXPERIENCE

RAGNAROK CRAFTING = Same!
├─ Recipes (recipes)
├─ Materials (items)
├─ Zeny (cost)
├─ Success rate (RNG)
└─ Progression (craft level)
```

---

## 💡 Recipe Structure

### Anatomy of a Recipe

```javascript
//═══════════════════════════════════════════════════════════
// RECIPE STRUCTURE
//═══════════════════════════════════════════════════════════

/*
Complete recipe contains:

┌─────────────────────────────────────────────┐
│ RECIPE ID:        1                         │
├─────────────────────────────────────────────┤
│ NAME:             "Potion Bundle"           │
├─────────────────────────────────────────────┤
│ CATEGORY:         Consumables               │
├─────────────────────────────────────────────┤
│ RESULT:           617 (Potion Bundle)       │
│                   Quantity: 1               │
├─────────────────────────────────────────────┤
│ MATERIALS:                                  │
│   - 501 (Red Potion) x50                    │
│   - 502 (Orange Potion) x30                 │
│   - 503 (Yellow Potion) x20                 │
├─────────────────────────────────────────────┤
│ ZENY COST:        10,000z                   │
├─────────────────────────────────────────────┤
│ LEVEL REQ:        20                        │
├─────────────────────────────────────────────┤
│ SUCCESS RATE:     95%                       │
├─────────────────────────────────────────────┤
│ CRAFT EXP:        200                       │
└─────────────────────────────────────────────┘
*/

//═══════════════════════════════════════════════════════════
// STORAGE: Using Parallel Arrays
//═══════════════════════════════════════════════════════════

// Recipe ID 1: Potion Bundle
.recipe_1_result_id = 617;
.recipe_1_result_amount = 1;
.recipe_1_result_name$ = "Potion Bundle";

setarray .recipe_1_materials[0], 501, 502, 503;
setarray .recipe_1_mat_amounts[0], 50, 30, 20;
.recipe_1_material_count = 3;

.recipe_1_zeny_cost = 10000;
.recipe_1_level_required = 20;
.recipe_1_success_rate = 95;
.recipe_1_craft_exp = 200;
.recipe_1_category = 1;  // 1=Consumables, 2=Equipment, etc

//═══════════════════════════════════════════════════════════
// FUNCTION: Load Recipe
//═══════════════════════════════════════════════════════════

function	script	F_LoadRecipe	{
	// getarg(0) = recipe_id
	
	.@recipe_id = getarg(0);
	
	// Clear global arrays
	cleararray $@recipe_materials[0], 0, 10;
	cleararray $@recipe_mat_amounts[0], 0, 10;
	
	// Load data
	switch (.@recipe_id) {
	case 1:  // Potion Bundle
		$@recipe_result_id = 617;
		$@recipe_result_amount = 1;
		$@recipe_result_name$ = "Potion Bundle";
		
		setarray $@recipe_materials[0], 501, 502, 503;
		setarray $@recipe_mat_amounts[0], 50, 30, 20;
		$@recipe_material_count = 3;
		
		$@recipe_zeny_cost = 10000;
		$@recipe_level_required = 20;
		$@recipe_success_rate = 95;
		$@recipe_craft_exp = 200;
		$@recipe_category = 1;
		break;
		
	case 2:  // Iron Sword +3
		$@recipe_result_id = 1201;
		$@recipe_result_amount = 1;
		$@recipe_result_name$ = "Iron Sword +3";
		
		setarray $@recipe_materials[0], 998, 1003;  // Iron, Coal
		setarray $@recipe_mat_amounts[0], 10, 5;
		$@recipe_material_count = 2;
		
		$@recipe_zeny_cost = 5000;
		$@recipe_level_required = 30;
		$@recipe_success_rate = 80;
		$@recipe_craft_exp = 300;
		$@recipe_category = 2;
		break;
		
	case 3:  // Steel Armor +5
		$@recipe_result_id = 2311;
		$@recipe_result_amount = 1;
		$@recipe_result_name$ = "Steel Armor +5";
		
		setarray $@recipe_materials[0], 999, 4003;  // Steel, Thara Frog Card
		setarray $@recipe_mat_amounts[0], 20, 1;
		$@recipe_material_count = 2;
		
		$@recipe_zeny_cost = 50000;
		$@recipe_level_required = 50;
		$@recipe_success_rate = 60;
		$@recipe_craft_exp = 500;
		$@recipe_category = 2;
		break;
		
	default:
		return 0;  // Recipe not found
	}
	
	return 1;  // Success
}
```

---

## 🔨 Category System

### Recipe Organization

```javascript
//═══════════════════════════════════════════════════════════
// CRAFTING CATEGORIES
//═══════════════════════════════════════════════════════════

/*
1 = Consumables
    ├─ Potions
    ├─ Food
    └─ Buffs

2 = Equipment
    ├─ Weapons
    ├─ Armors
    └─ Accessories

3 = Materials
    ├─ Refined Ores
    ├─ Processed Materials
    └─ Components

4 = Special
    ├─ Crystals
    ├─ Tickets
    └─ Unique Items
*/

//═══════════════════════════════════════════════════════════
// FUNCTION: List Recipes by Category
//═══════════════════════════════════════════════════════════

function	script	F_GetRecipesByCategory	{
	// getarg(0) = category (1-4)
	// Returns quantity and fills $@category_recipes[]
	
	.@category = getarg(0);
	
	cleararray $@category_recipes[0], 0, 50;
	.@count = 0;
	
	// Check ALL recipes (example: 100 recipes)
	for (.@i = 1; .@i <= 100; .@i++) {
		// Check if player knows the recipe
		.@known_var$ = "#craft_recipe_" + .@i;
		if (!getd(.@known_var$)) {
			continue;  // Doesn't know
		}
		
		// Load recipe to check category
		if (!callfunc("F_LoadRecipe", .@i)) {
			continue;  // Invalid recipe
		}
		
		// Check category
		if ($@recipe_category == .@category) {
			$@category_recipes[.@count] = .@i;
			.@count++;
		}
	}
	
	return .@count;
}
```

---

## 🎓 Complete Project: Master Crafter System

```javascript
//═══════════════════════════════════════════════════════════
// MASTER CRAFTER SYSTEM
// Complete system with progression, discoveries and statistics
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Master Crafter	4_M_SMITH	{
	
	mes "[Master Crafter]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  CRAFTING WORKSHOP       ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "Welcome to the crafting workshop!";
	next;
	
	// Initialize system (first time)
	if (#craft_initialized == 0) {
		#craft_initialized = 1;
		
		// Initial recipes (always available)
		#craft_recipe_1 = 1;  // Potion Bundle
		#craft_recipe_2 = 1;  // Iron Sword
		
		#craft_level = 1;
		#craft_experience = 0;
		
		mes "[Master]";
		mes "^00FF00Crafting system initialized!^000000";
		mes " ";
		mes "You learned 2 basic recipes!";
		next;
	}
	
	while(1) {
		mes "[Master Crafter]";
		mes "What do you want to do?";
		
		switch(select("Craft Item:View Recipes:Discover Recipes:My Progress:Info:Exit")) {
		case 1:
			callsub(S_CraftMenu);
			break;
		case 2:
			callsub(S_ShowRecipes);
			break;
		case 3:
			callsub(S_DiscoverRecipes);
			break;
		case 4:
			callsub(S_ShowProgress);
			break;
		case 5:
			callsub(S_Info);
			break;
		case 6:
			mes "[Master]";
			mes "Come back anytime!";
			close;
		}
	}
	end;

//═══════════════════════════════════════════════════════════
// SUB: Crafting Menu
//═══════════════════════════════════════════════════════════

S_CraftMenu:
	mes "[Craft]";
	mes "Choose a category:";
	
	switch(select("Consumables:Equipment:Materials:Special:Back")) {
	case 1:
		callsub(S_CraftCategory, 1, "Consumables");
		break;
	case 2:
		callsub(S_CraftCategory, 2, "Equipment");
		break;
	case 3:
		callsub(S_CraftCategory, 3, "Materials");
		break;
	case 4:
		callsub(S_CraftCategory, 4, "Special");
		break;
	case 5:
		return;
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: List Category Recipes
//═══════════════════════════════════════════════════════════

S_CraftCategory:
	.@category = getarg(0);
	.@category_name$ = getarg(1);
	
	mes "[" + .@category_name$ + "]";
	mes "Available recipes:";
	mes " ";
	
	// Get recipes
	.@count = callfunc("F_GetRecipesByCategory", .@category);
	
	if (.@count == 0) {
		mes "^777777No recipes in this category.^000000";
		mes " ";
		mes "Explore and discover new recipes!";
		next;
		return;
	}
	
	// Build menu
	.@menu$ = "";
	cleararray .@recipe_names$[0], "", 50;
	
	for (.@i = 0; .@i < .@count; .@i++) {
		.@recipe_id = $@category_recipes[.@i];
		
		// Load recipe to get name
		callfunc("F_LoadRecipe", .@recipe_id);
		.@recipe_names$[.@i] = $@recipe_result_name$;
		
		.@menu$ += .@recipe_names$[.@i] + ":";
	}
	.@menu$ += "Back";
	
	.@choice = select(.@menu$) - 1;
	
	if (.@choice >= .@count) {
		return;
	}
	
	// Craft chosen recipe
	.@recipe_id = $@category_recipes[.@choice];
	callsub(S_CraftRecipe, .@recipe_id);
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Craft Recipe
//═══════════════════════════════════════════════════════════

S_CraftRecipe:
	.@recipe_id = getarg(0);
	
	// Load recipe data
	if (!callfunc("F_LoadRecipe", .@recipe_id)) {
		mes "[Error]";
		mes "Recipe not found!";
		next;
		return;
	}
	
	// ════════════════════════════════════
	// SHOW RECIPE
	// ════════════════════════════════════
	
	mes "[Recipe: " + $@recipe_result_name$ + "]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00Result:^000000";
	mes "• " + $@recipe_result_name$ + " ^FFD700x" + $@recipe_result_amount + "^000000";
	next;
	
	mes "[Recipe]";
	mes "^FFD700Required Materials:^000000";
	mes " ";
	
	.@can_craft = 1;
	
	for (.@i = 0; .@i < $@recipe_material_count; .@i++) {
		.@mat_id = $@recipe_materials[.@i];
		.@mat_need = $@recipe_mat_amounts[.@i];
		.@mat_has = countitem(.@mat_id);
		.@mat_name$ = getitemname(.@mat_id);
		
		if (.@mat_has >= .@mat_need) {
			mes "• " + .@mat_name$ + " ^00FF00" + .@mat_has + "/" + .@mat_need + "^000000";
		}
		else {
			mes "• " + .@mat_name$ + " ^FF0000" + .@mat_has + "/" + .@mat_need + "^000000";
			.@can_craft = 0;
		}
	}
	
	mes " ";
	
	if ($@recipe_zeny_cost > 0) {
		if (Zeny >= $@recipe_zeny_cost) {
			mes "• Zeny: ^00FF00" + $@recipe_zeny_cost + "z^000000";
		}
		else {
			mes "• Zeny: ^FF0000" + $@recipe_zeny_cost + "z^000000";
			.@can_craft = 0;
		}
	}
	
	next;
	
	mes "[Recipe]";
	mes "^0000FFRequirements:^000000";
	mes "• Minimum level: " + $@recipe_level_required;
	mes "• Success rate: ^FFD700" + $@recipe_success_rate + "%^000000";
	mes "• Craft EXP: +" + $@recipe_craft_exp;
	next;
	
	// ════════════════════════════════════
	// CONFIRM
	// ════════════════════════════════════
	
	mes "[Recipe]";
	
	if (!.@can_craft) {
		mes "^FF0000You don't have the materials!^000000";
		next;
		return;
	}
	
	mes "Confirm craft?";
	
	if (select("Yes:No") == 2) {
		mes "Craft cancelled.";
		next;
		return;
	}
	
	// ════════════════════════════════════
	// VALIDATIONS
	// ════════════════════════════════════
	
	// Level
	if (BaseLevel < $@recipe_level_required) {
		mes "[Master]";
		mes "^FF0000Insufficient level!^000000";
		mes "Required: Level " + $@recipe_level_required;
		next;
		return;
	}
	
	// Materials (check again)
	for (.@i = 0; .@i < $@recipe_material_count; .@i++) {
		if (countitem($@recipe_materials[.@i]) < $@recipe_mat_amounts[.@i]) {
			mes "[Master]";
			mes "^FF0000Insufficient materials!^000000";
			next;
			return;
		}
	}
	
	// Zeny
	if (Zeny < $@recipe_zeny_cost) {
		mes "[Master]";
		mes "^FF0000Insufficient Zeny!^000000";
		next;
		return;
	}
	
	// Weight/Space
	if (Weight >= MaxWeight * 90 / 100) {
		mes "[Master]";
		mes "^FF0000Too heavy!^000000";
		next;
		return;
	}
	
	// ════════════════════════════════════
	// PROCESS CRAFT
	// ════════════════════════════════════
	
	mes "[Master]";
	mes "^FFD700*Preparing materials...*^000000";
	next;
	
	// Remove materials
	for (.@i = 0; .@i < $@recipe_material_count; .@i++) {
		delitem $@recipe_materials[.@i], $@recipe_mat_amounts[.@i];
	}
	
	// Remove Zeny
	Zeny -= $@recipe_zeny_cost;
	
	mes "[Master]";
	mes "^FFD700*Working...*^000000";
	next;
	
	// Roll success
	.@roll = rand(1, 100);
	
	if (.@roll <= $@recipe_success_rate) {
		// ═══════════════════════════
		// SUCCESS!
		// ═══════════════════════════
		
		// Give item
		getitem $@recipe_result_id, $@recipe_result_amount;
		
		mes "[Master]";
		mes "^00FF00CRAFT SUCCESSFUL!^000000";
		mes " ";
		mes "You created:";
		mes "• ^FFD700" + $@recipe_result_name$ + " x" + $@recipe_result_amount + "^000000";
		
		specialeffect2 EF_ANGEL;
		
		// ═══════════════════════════
		// PROGRESSION
		// ═══════════════════════════
		
		// Increment recipe counter
		.@count_var$ = "#craft_count_" + .@recipe_id;
		setd .@count_var$, getd(.@count_var$) + 1;
		
		// Add EXP
		#craft_experience += $@recipe_craft_exp;
		
		// Check level up
		.@old_level = #craft_level;
		.@new_level = 1 + (#craft_experience / 1000);
		if (.@new_level > 10) .@new_level = 10;
		
		if (.@new_level > .@old_level) {
			#craft_level = .@new_level;
			
			mes " ";
			mes "^FFD700✦ CRAFT LEVEL UP! ✦^000000";
			mes "New level: ^00FF00" + .@new_level + "^000000";
			
			announce strcharinfo(0) + " reached Craft Level " + .@new_level + "!", bc_self;
		}
		
		// Check new unlocked recipes
		callsub(S_CheckUnlocks, .@recipe_id);
		
	}
	else {
		// ═══════════════════════════
		// FAILED!
		// ═══════════════════════════
		
		mes "[Master]";
		mes "^FF0000CRAFT FAILED!^000000";
		mes " ";
		mes "^777777Materials were lost...^000000";
		
		specialeffect2 EF_SUI_EXPLOSION;
		
		// Partial refund (50%)
		.@refunded = 0;
		for (.@i = 0; .@i < $@recipe_material_count; .@i++) {
			.@refund_amount = $@recipe_mat_amounts[.@i] / 2;
			if (.@refund_amount > 0) {
				getitem $@recipe_materials[.@i], .@refund_amount;
				.@refunded = 1;
			}
		}
		
		if (.@refunded) {
			mes " ";
			mes "You recovered 50% of the materials.";
		}
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: View All Recipes
//═══════════════════════════════════════════════════════════

S_ShowRecipes:
	mes "[Recipe Book]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Count recipes
	.@total = 20;  // Total recipes in game
	.@known = 0;
	
	for (.@i = 1; .@i <= .@total; .@i++) {
		if (getd("#craft_recipe_" + .@i)) {
			.@known++;
		}
	}
	
	mes "Known recipes: ^00FF00" + .@known + "/" + .@total + "^000000";
	mes " ";
	mes "Craft Level: ^FFD700" + #craft_level + "/10^000000";
	mes "Craft EXP: " + #craft_experience;
	
	.@next_level_exp = #craft_level * 1000;
	.@exp_needed = .@next_level_exp - #craft_experience;
	
	if (#craft_level < 10) {
		mes "Next level: " + .@exp_needed + " EXP";
	}
	else {
		mes "^FFD700MAX LEVEL!^000000";
	}
	
	next;
	
	// List known recipes
	mes "[Known Recipes]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	.@shown = 0;
	
	for (.@i = 1; .@i <= .@total && .@shown < 10; .@i++) {
		if (getd("#craft_recipe_" + .@i)) {
			// Load to get name
			callfunc("F_LoadRecipe", .@i);
			
			.@crafted = getd("#craft_count_" + .@i);
			
			mes "• " + $@recipe_result_name$;
			if (.@crafted > 0) {
				mes "  ^777777Crafted " + .@crafted + "x^000000";
			}
			
			.@shown++;
		}
	}
	
	if (.@known > 10) {
		mes " ";
		mes "^777777... and " + (.@known - 10) + " more recipes^000000";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Discover Recipes
//═══════════════════════════════════════════════════════════

S_DiscoverRecipes:
	mes "[Discover Recipes]";
	mes "New recipes can be:";
	mes " ";
	mes "• ^00FF00Purchased^000000 (here)";
	mes "• ^FFD700Unlocked^000000 (by crafting)";
	mes "• ^0000FFDropped^000000 (monsters)";
	mes "• ^FF00FFFound^000000 (quests)";
	next;
	
	mes "[Discover]";
	mes "Recipes available for purchase:";
	mes " ";
	mes "• Super Potion ^777777(50k Zeny)^000000";
	mes "• Refined Ore ^777777(100k Zeny)^000000";
	mes "• Master Weapon ^777777(500k Zeny)^000000";
	next;
	
	mes "[Discover]";
	mes "Which recipe do you want?";
	
	switch(select("Super Potion:Refined Ore:Master Weapon:Back")) {
	case 1:
		.@recipe_id = 10;
		.@price = 50000;
		.@name$ = "Super Potion";
		break;
	case 2:
		.@recipe_id = 20;
		.@price = 100000;
		.@name$ = "Refined Ore";
		break;
	case 3:
		.@recipe_id = 30;
		.@price = 500000;
		.@name$ = "Master Weapon";
		break;
	case 4:
		return;
	}
	
	// Check if already owns
	.@recipe_var$ = "#craft_recipe_" + .@recipe_id;
	if (getd(.@recipe_var$)) {
		mes "[Discover]";
		mes "^FF0000You already know this recipe!^000000";
		next;
		return;
	}
	
	mes "[Discover]";
	mes "Recipe: ^FFD700" + .@name$ + "^000000";
	mes "Price: " + .@price + "z";
	mes " ";
	mes "Confirm purchase?";
	
	if (select("Yes:No") == 2) {
		next;
		return;
	}
	
	// Validate Zeny
	if (Zeny < .@price) {
		mes "[Discover]";
		mes "^FF0000Insufficient Zeny!^000000";
		next;
		return;
	}
	
	// Purchase
	Zeny -= .@price;
	setd .@recipe_var$, 1;
	
	mes "[Discover]";
	mes "^00FF00New recipe learned!^000000";
	mes " ";
	mes "You can now craft:";
	mes "^FFD700" + .@name$ + "^000000";
	
	announce "New recipe unlocked: " + .@name$ + "!", bc_self;
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Progress
//═══════════════════════════════════════════════════════════

S_ShowProgress:
	mes "[Crafting Progress]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	mes "^FFD700Craft Level: " + #craft_level + "/10^000000";
	mes "Total EXP: " + #craft_experience;
	mes " ";
	
	// EXP bar
	if (#craft_level < 10) {
		.@current_level_exp = (#craft_level - 1) * 1000;
		.@next_level_exp = #craft_level * 1000;
		.@exp_in_level = #craft_experience - .@current_level_exp;
		.@exp_needed = .@next_level_exp - .@current_level_exp;
		
		.@percent = (.@exp_in_level * 100) / .@exp_needed;
		.@bars = .@percent / 10;
		
		.@bar$ = "[";
		for (.@i = 0; .@i < 10; .@i++) {
			.@bar$ += (.@i < .@bars) ? "█" : "░";
		}
		.@bar$ += "]";
		
		mes .@bar$ + " " + .@percent + "%";
		mes " ";
	}
	
	mes "^0000FFStatistics:^000000";
	
	// Total items crafted
	.@total_crafted = 0;
	for (.@i = 1; .@i <= 100; .@i++) {
		.@total_crafted += getd("#craft_count_" + .@i);
	}
	
	mes "• Items crafted: ^00FF00" + .@total_crafted + "^000000";
	
	next;
	
	mes "[Top 5 Recipes]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Show top 5 most crafted recipes
	.@shown = 0;
	for (.@i = 1; .@i <= 100 && .@shown < 5; .@i++) {
		.@count = getd("#craft_count_" + .@i);
		
		if (.@count > 0) {
			callfunc("F_LoadRecipe", .@i);
			mes (.@shown + 1) + ". " + $@recipe_result_name$ + " ^777777(x" + .@count + ")^000000";
			.@shown++;
		}
	}
	
	if (.@shown == 0) {
		mes "^777777No items crafted yet.^000000";
	}
	
	next;
	return;

//═══════════════════════════════════════════════════════════
// SUB: Check Unlocks
//═══════════════════════════════════════════════════════════

S_CheckUnlocks:
	.@recipe_id = getarg(0);
	
	// Progression system:
	// Crafting basic recipes unlocks advanced ones
	
	// Example: Craft "Potion Bundle" 5 times → unlocks "Super Potion"
	if (.@recipe_id == 1 && getd("#craft_count_1") >= 5) {
		if (!#craft_recipe_10) {
			#craft_recipe_10 = 1;
			announce "New recipe unlocked: Super Potion!", bc_self;
		}
	}
	
	// Example: Craft "Iron Sword" 10 times → unlocks "Steel Sword"
	if (.@recipe_id == 2 && getd("#craft_count_2") >= 10) {
		if (!#craft_recipe_11) {
			#craft_recipe_11 = 1;
			announce "New recipe unlocked: Steel Sword!", bc_self;
		}
	}
	
	// Craft Level unlock
	if (#craft_level >= 5 && !#craft_recipe_50) {
		#craft_recipe_50 = 1;
		announce "Craft Level 5 reached! New master recipe available!", bc_self;
	}
	
	return;

//═══════════════════════════════════════════════════════════
// SUB: Information
//═══════════════════════════════════════════════════════════

S_Info:
	mes "[Crafting System]";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	mes "^00FF00How it works:^000000";
	mes " ";
	mes "1. Learn recipes";
	mes "2. Collect materials";
	mes "3. Craft items";
	mes "4. Gain craft EXP";
	mes "5. Unlock new recipes";
	next;
	
	mes "[Info]";
	mes "^FFD700Craft Level:^000000";
	mes " ";
	mes "Increases by crafting items.";
	mes "Every 1000 EXP = +1 level";
	mes "Maximum: Level 10";
	mes " ";
	mes "High levels unlock";
	mes "special recipes!";
	next;
	
	mes "[Info]";
	mes "^0000FFSuccess Rate:^000000";
	mes " ";
	mes "Each recipe has a rate.";
	mes "Failures lose materials,";
	mes "but return 50%!";
	next;
	
	return;
}
```

---

## 📚 Summary

You learned:

✅ **Recipe structure** - Complete organization  
✅ **Categories** - Separation by type  
✅ **Progression system** - Craft level and EXP  
✅ **Discovery** - Buy/unlock recipes  
✅ **Success rate** - Craft can fail  
✅ **Unlocks** - Recipes unlocked by achievement  
✅ **Statistics** - Progress tracking  
✅ **Partial refund** - 50% on failure  

### Mastery Checklist

- [ ] Do I understand the structure of a recipe?
- [ ] Can I organize recipes by category?
- [ ] Do I implement craft level progression?
- [ ] Do I create intelligent unlock system?
- [ ] Do I balance success rates?
- [ ] Do I implement adequate feedback?

---

**[→ Next Lesson: Storage](lesson-10-storage.md)**

[← Previous Lesson](lesson-08-loot.md) | [Back to Module](README.md)
