# Lesson 08: Loot Systems and Drop Tables

## 🎯 Lesson Objective

Master the creation of intelligent loot systems, implementing balanced drop tables with rarities, weight-based random selection, and random reward systems that make the gaming experience more exciting and fair.

**Estimated duration:** 2h30  
**Level:** Intermediate  
**Prerequisite:** Lesson 07 (Consumables)

---

## 📖 What Are Loot Systems?

### Real World Analogy

```
MYSTERY BOX:

Imagine a toy store with mystery
boxes where you DON'T know what you'll get:

Common Box ($5):
├─ 50% chance: Simple toy
├─ 30% chance: Cool toy
├─ 15% chance: Rare toy
└─ 5% chance: EPIC toy!

RAGNAROK = Same concept!
├─ Chests
├─ Monsters (drops)
├─ Events
└─ Gacha Systems
```

---

## 💡 Random Item Selection

### Method 1: Completely Random (Uniform)

```javascript
//═══════════════════════════════════════════════════════════
// UNIFORM RANDOM
// All items have the SAME chance
//═══════════════════════════════════════════════════════════

// List of possible items
setarray .@items[0], 501, 502, 503, 505;
//                  Red  Ora  Yel  Blue

// Total items
.@total = getarraysize(.@items);
// .@total = 4

// Choose random index (0-3)
.@random_index = rand(.@total);
// rand(4) = returns 0, 1, 2 or 3

// Get the item
.@selected_item = .@items[.@random_index];

// Give to player
getitem .@selected_item, 1;

/*
CHANCES:
501 (Red Potion):    25% (1/4)
502 (Orange Potion): 25% (1/4)
503 (Yellow Potion): 25% (1/4)
505 (Blue Potion):   25% (1/4)

VISUALIZATION:

┌─────┬─────┬─────┬─────┐
│ 501 │ 502 │ 503 │ 505 │
│ 25% │ 25% │ 25% │ 25% │
└─────┴─────┴─────┴─────┘
  0-24  25-49 50-74 75-99
*/

//═══════════════════════════════════════════════════════════
// COMPLETE EXAMPLE: Simple Chest
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Simple Chest	4_TREASURE_BOX	{
	mes "[Treasure Chest]";
	mes "A shining chest!";
	next;
	
	mes "[Chest]";
	mes "Do you want to open it?";
	
	if (select("Open:No") == 2) {
		close;
	}
	
	// List of possible drops
	setarray .@items[0],
		501,  // Red Potion
		502,  // Orange Potion
		503,  // Yellow Potion
		505,  // Blue Potion
		909,  // Jellopy
		914;  // Fluff
	
	// Choose randomly
	.@drop = .@items[rand(getarraysize(.@items))];
	
	// Give item
	getitem .@drop, 1;
	
	mes "[Chest]";
	mes "You obtained:";
	mes "^00FF00" + getitemname(.@drop) + "^000000";
	
	close;
}

// PROBLEM: All have the same chance!
// Jellopy is as rare as Blue Potion...
// This is not realistic!
```

---

## 🎲 Weighted Random (Weight System)

### Concept: Weighted Rarity

```javascript
//═══════════════════════════════════════════════════════════
// WEIGHTED RANDOM SYSTEM
// Each item has DIFFERENT weight (different chance)
//═══════════════════════════════════════════════════════════

/*
CONCEPT VISUALIZATION:

Items and their weights:
┌─────────┬────────┬───────┐
│ Item    │ Weight │ Chance│
├─────────┼────────┼───────┤
│ 501     │ 50     │ 50%   │
│ 502     │ 30     │ 30%   │
│ 503     │ 15     │ 15%   │
│ 505     │  5     │  5%   │
├─────────┼────────┼───────┤
│ TOTAL   │ 100    │ 100%  │
└─────────┴────────┴───────┘

How it works:
Roll 1-100:
├─ 1-50   = Item 501 (50%)
├─ 51-80  = Item 502 (30%)
├─ 81-95  = Item 503 (15%)
└─ 96-100 = Item 505 (5%)

PROBABILITY LINE:
0────50────80────95───100
│  501  │ 502│503│505│
*/

//═══════════════════════════════════════════════════════════
// IMPLEMENTATION: Weight System
//═══════════════════════════════════════════════════════════

// Items
setarray .@items[0], 501, 502, 503, 505;

// Weights (sum to 100 for ease)
setarray .@weights[0], 50, 30, 15, 5;

// Roll 1-100
.@roll = rand(1, 100);

// Accumulate weights until finding the item
.@accumulated = 0;

for (.@i = 0; .@i < getarraysize(.@items); .@i++) {
	.@accumulated += .@weights[.@i];
	
	if (.@roll <= .@accumulated) {
		.@selected = .@items[.@i];
		break;
	}
}

// Give selected item
getitem .@selected, 1;

//═══════════════════════════════════════════════════════════
// STEP BY STEP EXPLANATION:
//═══════════════════════════════════════════════════════════

/*
Example: .@roll = 75

Loop 1 (i=0):
  .@accumulated = 0 + 50 = 50
  75 <= 50? NO, continue

Loop 2 (i=1):
  .@accumulated = 50 + 30 = 80
  75 <= 80? YES!
  .@selected = .@items[1] = 502
  break

Result: Item 502 (Orange Potion)
*/

//═══════════════════════════════════════════════════════════
// REUSABLE FUNCTION
//═══════════════════════════════════════════════════════════

function	script	F_WeightedRandom	{
	// getarg(0) = item array ($@temp_items)
	// getarg(1) = weight array ($@temp_weights)
	// getarg(2) = array size
	
	.@size = getarg(0);
	
	// Calculate total weight
	.@total_weight = 0;
	for (.@i = 0; .@i < .@size; .@i++) {
		.@total_weight += $@temp_weights[.@i];
	}
	
	// Roll
	.@roll = rand(1, .@total_weight);
	
	// Find item
	.@accumulated = 0;
	for (.@i = 0; .@i < .@size; .@i++) {
		.@accumulated += $@temp_weights[.@i];
		
		if (.@roll <= .@accumulated) {
			return $@temp_items[.@i];
		}
	}
	
	// Fallback (shouldn't happen)
	return $@temp_items[0];
}

//═══════════════════════════════════════════════════════════
// FUNCTION USAGE:
//═══════════════════════════════════════════════════════════

// Setup items and weights
cleararray $@temp_items[0], 0, 50;
cleararray $@temp_weights[0], 0, 50;

setarray $@temp_items[0], 501, 502, 503, 505;
setarray $@temp_weights[0], 50, 30, 15, 5;

// Call function
.@result = callfunc("F_WeightedRandom", 4);

// Give item
getitem .@result, 1;
mes "You obtained: " + getitemname(.@result);
```

---

## 🏆 Quality System (Tiers)

### Drop Tables by Rarity

```javascript
//═══════════════════════════════════════════════════════════
// QUALITY SYSTEM
// Common → Uncommon → Rare → Epic → Legendary
//═══════════════════════════════════════════════════════════

/*
STRUCTURE:

1. Determine QUALITY (tier)
2. Within quality, choose ITEM

Example:
Player opens chest
├─ Roll quality (50% common, 30% uncommon, etc)
└─ Within quality, roll specific item

VISUALIZATION:

100% ┌──────────────────────────────────────────┐
     │ COMMON (50%)                            │
     ├──────────────────────────────────────────┤
     │ UNCOMMON (30%)                          │
     ├──────────────────────────────────────────┤
     │ RARE (14%)                              │
     ├──────────────────────────────────────────┤
     │ EPIC (5%)                               │
     ├──────────────────────────────────────────┤
  0% │ LEGENDARY (1%)                          │
     └──────────────────────────────────────────┘
*/

//═══════════════════════════════════════════════════════════
// IMPLEMENTATION: Determine Quality
//═══════════════════════════════════════════════════════════

function	script	F_DetermineLootQuality	{
	// Roll 1-1000 (for decimal precision)
	.@roll = rand(1, 1000);
	
	// Distribution:
	// 1-10     = Legendary (1%)
	// 11-60    = Epic (5%)
	// 61-200   = Rare (14%)
	// 201-500  = Uncommon (30%)
	// 501-1000 = Common (50%)
	
	if (.@roll <= 10) {
		return 5;  // Legendary
	}
	else if (.@roll <= 60) {
		return 4;  // Epic
	}
	else if (.@roll <= 200) {
		return 3;  // Rare
	}
	else if (.@roll <= 500) {
		return 2;  // Uncommon
	}
	else {
		return 1;  // Common
	}
}

//═══════════════════════════════════════════════════════════
// LOOT TABLES BY QUALITY
//═══════════════════════════════════════════════════════════

function	script	F_GenerateLoot	{
	// getarg(0) = quality (1-5)
	
	.@quality = getarg(0);
	
	switch (.@quality) {
	case 1:  // COMMON
		setarray $@loot_items[0],
			501, 502, 909, 914;  // Common items
		setarray $@loot_amounts[0],
			10, 5, 50, 30;
		setarray $@loot_weights[0],
			40, 30, 20, 10;  // Weights within common
		.@size = 4;
		break;
		
	case 2:  // UNCOMMON
		setarray $@loot_items[0],
			503, 505, 984;  // Uncommon items
		setarray $@loot_amounts[0],
			3, 2, 2;
		setarray $@loot_weights[0],
			50, 30, 20;
		.@size = 3;
		break;
		
	case 3:  // RARE
		setarray $@loot_items[0],
			1201, 2301, 4001;  // Basic equips, cards
		setarray $@loot_amounts[0],
			1, 1, 1;
		setarray $@loot_weights[0],
			40, 40, 20;
		.@size = 3;
		break;
		
	case 4:  // EPIC
		setarray $@loot_items[0],
			1201, 2301;  // Equips with refine
		setarray $@loot_amounts[0],
			1, 1;
		setarray $@loot_weights[0],
			50, 50;
		.@size = 2;
		break;
		
	case 5:  // LEGENDARY
		setarray $@loot_items[0],
			714;  // Emperium or legendary item
		setarray $@loot_amounts[0],
			1;
		setarray $@loot_weights[0],
			100;
		.@size = 1;
		break;
	}
	
	// Choose item within quality
	.@selected_index = callfunc("F_WeightedRandomIndex", .@size);
	
	// Return array: [item_id, amount]
	$@result_item = $@loot_items[.@selected_index];
	$@result_amount = $@loot_amounts[.@selected_index];
	
	return .@quality;
}

//═══════════════════════════════════════════════════════════
// AUXILIARY FUNCTION: Weighted Random (returns index)
//═══════════════════════════════════════════════════════════

function	script	F_WeightedRandomIndex	{
	.@size = getarg(0);
	
	// Calculate total
	.@total = 0;
	for (.@i = 0; .@i < .@size; .@i++) {
		.@total += $@loot_weights[.@i];
	}
	
	// Roll
	.@roll = rand(1, .@total);
	
	// Find index
	.@accumulated = 0;
	for (.@i = 0; .@i < .@size; .@i++) {
		.@accumulated += $@loot_weights[.@i];
		
		if (.@roll <= .@accumulated) {
			return .@i;
		}
	}
	
	return 0;
}
```

---

## 🎁 Complete Project: Chest System with Qualities

```javascript
//═══════════════════════════════════════════════════════════
// TREASURE CHEST SYSTEM
// Complete system with qualities, cooldowns and statistics
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Treasure Chest	4_TREASURE_BOX	{
	
	mes "[Treasure Chest]";
	mes "^FFD700╔══════════════════════════╗^000000";
	mes "^FFD700║  MYSTICAL TREASURE BOX  ║^000000";
	mes "^FFD700╚══════════════════════════╝^000000";
	mes " ";
	mes "A mysterious chest shines";
	mes "with magical energy...";
	next;
	
	mes "[Chest]";
	mes "^00FF00Contains random rewards!^000000";
	mes " ";
	mes "Possible qualities:";
	mes "• ^777777Common (50%)^000000";
	mes "• ^00FF00Uncommon (30%)^000000";
	mes "• ^0000FFRare (14%)^000000";
	mes "• ^FF00FFEpic (5%)^000000";
	mes "• ^FFD700LEGENDARY (1%)^000000";
	next;
	
	mes "[Chest]";
	mes "Do you want to open it?";
	mes " ";
	mes "^777777Requires: 1x Mysterious Key^000000";
	mes "^777777Cooldown: 1 hour^000000";
	
	if (select("Open:No") == 2) {
		mes "[Chest]";
		mes "Come back when you're ready!";
		close;
	}
	
	// ════════════════════════════════════
	// VALIDATIONS
	// ════════════════════════════════════
	
	// Cooldown
	if (#treasure_cooldown > gettimetick(2)) {
		.@remaining = #treasure_cooldown - gettimetick(2);
		.@minutes = .@remaining / 60;
		.@seconds = .@remaining % 60;
		
		mes "[Chest]";
		mes "^FF0000You already opened recently!^000000";
		mes " ";
		mes "Wait: ^FFD700" + .@minutes + "m " + .@seconds + "s^000000";
		close;
	}
	
	// Key
	if (countitem(7227) < 1) {
		mes "[Chest]";
		mes "^FF0000You need a Key!^000000";
		mes " ";
		mes "Buy from the vendor nearby!";
		close;
	}
	
	// Weight/Space
	if (Weight >= MaxWeight * 90 / 100) {
		mes "[Chest]";
		mes "^FF0000You are too heavy!^000000";
		close;
	}
	
	// ════════════════════════════════════
	// OPEN CHEST
	// ════════════════════════════════════
	
	// Remove key
	delitem 7227, 1;
	
	mes "[Chest]";
	mes "^FFD700*The key shines intensely*^000000";
	mes "^FFD700*The chest slowly opens...*^000000";
	next;
	
	// Determine quality
	.@quality = callfunc("F_DetermineLootQuality");
	
	// Quality names
	setarray .@quality_names$[0],
		"", "Common", "Uncommon", "Rare", "Epic", "LEGENDARY";
	
	setarray .@quality_colors$[0],
		"", "^777777", "^00FF00", "^0000FF", "^FF00FF", "^FFD700";
	
	.@quality_name$ = .@quality_names$[.@quality];
	.@color$ = .@quality_colors$[.@quality];
	
	mes "[Loot]";
	mes "Quality: " + .@color$ + .@quality_name$ + "^000000";
	mes "━━━━━━━━━━━━━━━━━━━━";
	mes " ";
	
	// Generate loot based on quality
	callsub(S_GenerateLootByQuality, .@quality);
	
	// Start cooldown
	#treasure_cooldown = gettimetick(2) + 3600;  // 1 hour
	
	// Statistics
	#treasure_opened_total++;
	setd "#treasure_quality_" + .@quality, getd("#treasure_quality_" + .@quality) + 1;
	
	// Announce for high qualities
	if (.@quality >= 4) {
		announce strcharinfo(0) + " obtained " + .@quality_name$ + " loot from Treasure Chest!", bc_all | bc_blue;
	}
	
	close;

//═══════════════════════════════════════════════════════════
// SUB: Generate Loot by Quality
//═══════════════════════════════════════════════════════════

S_GenerateLootByQuality:
	.@quality = getarg(0);
	
	switch (.@quality) {
	case 1:  // COMMON
		mes "^777777Quality: Common^000000";
		mes " ";
		
		// 2-4 common items
		.@item_count = rand(2, 4);
		
		setarray .@items[0],
			501, 502, 909, 914, 938;
		setarray .@amounts[0],
			10, 5, 50, 30, 20;
		setarray .@weights[0],
			30, 25, 20, 15, 10;
		
		for (.@i = 0; .@i < .@item_count; .@i++) {
			// Choose item
			cleararray $@loot_items[0], 0, 50;
			cleararray $@loot_amounts[0], 0, 50;
			cleararray $@loot_weights[0], 0, 50;
			
			copyarray $@loot_items[0], .@items[0], 5;
			copyarray $@loot_amounts[0], .@amounts[0], 5;
			copyarray $@loot_weights[0], .@weights[0], 5;
			
			.@idx = callfunc("F_WeightedRandomIndex", 5);
			.@item = .@items[.@idx];
			.@amount = .@amounts[.@idx];
			
			getitem .@item, .@amount;
			mes "• " + getitemname(.@item) + " ^00FF00x" + .@amount + "^000000";
		}
		
		// Bonus Zeny
		.@zeny = rand(1000, 5000);
		Zeny += .@zeny;
		mes "• ^FFD700" + .@zeny + " Zeny^000000";
		break;
		
	case 2:  // UNCOMMON
		mes "^00FF00Quality: Uncommon^000000";
		mes " ";
		
		// 2-3 uncommon items
		.@item_count = rand(2, 3);
		
		setarray .@items[0],
			503, 505, 984, 985;
		setarray .@amounts[0],
			3, 2, 2, 2;
		setarray .@weights[0],
			35, 30, 20, 15;
		
		for (.@i = 0; .@i < .@item_count; .@i++) {
			cleararray $@loot_items[0], 0, 50;
			cleararray $@loot_amounts[0], 0, 50;
			cleararray $@loot_weights[0], 0, 50;
			
			copyarray $@loot_items[0], .@items[0], 4;
			copyarray $@loot_amounts[0], .@amounts[0], 4;
			copyarray $@loot_weights[0], .@weights[0], 4;
			
			.@idx = callfunc("F_WeightedRandomIndex", 4);
			.@item = .@items[.@idx];
			.@amount = .@amounts[.@idx];
			
			getitem .@item, .@amount;
			mes "• " + getitemname(.@item) + " ^00FF00x" + .@amount + "^000000";
		}
		
		// Return one key
		getitem 7227, 1;
		mes "• ^FFD700Mysterious Key x1^000000";
		
		.@zeny = rand(5000, 15000);
		Zeny += .@zeny;
		mes "• ^FFD700" + .@zeny + " Zeny^000000";
		break;
		
	case 3:  // RARE
		mes "^0000FFQuality: Rare^000000";
		mes " ";
		
		// 1-2 rare items
		.@item_count = rand(1, 2);
		
		setarray .@items[0],
			1201, 2301, 4001;
		
		for (.@i = 0; .@i < .@item_count; .@i++) {
			.@item = .@items[rand(getarraysize(.@items))];
			.@type = getiteminfo(.@item, 2);
			
			// If equipment, add refine
			if (.@type == IT_WEAPON || .@type == IT_ARMOR) {
				.@refine = rand(0, 5);
				getitem2 .@item, 1, 1, .@refine, 0, 0, 0, 0, 0;
				mes "• ^0000FF+" + .@refine + " " + getitemname(.@item) + "^000000";
			}
			else {
				getitem .@item, 1;
				mes "• ^0000FF" + getitemname(.@item) + "^000000";
			}
		}
		
		// Bonus materials
		getitem 984, 3;  // Oridecon
		getitem 985, 3;  // Elunium
		mes "• Oridecon ^00FF00x3^000000";
		mes "• Elunium ^00FF00x3^000000";
		
		// Keys
		getitem 7227, 2;
		mes "• ^FFD700Mysterious Key x2^000000";
		
		.@zeny = rand(15000, 50000);
		Zeny += .@zeny;
		mes "• ^FFD700" + .@zeny + " Zeny^000000";
		break;
		
	case 4:  // EPIC
		mes "^FF00FFQuality: Epic^000000";
		mes " ";
		
		// 1 epic item
		setarray .@items[0], 1201, 2301;
		.@item = .@items[rand(getarraysize(.@items))];
		
		// High refine
		.@refine = rand(5, 8);
		getitem2 .@item, 1, 1, .@refine, 0, 0, 0, 0, 0;
		
		mes "• ^FF00FF+" + .@refine + " " + getitemname(.@item) + "^000000";
		
		// Generous bonuses
		.@bonus_items = rand(2, 4);
		for (.@i = 0; .@i < .@bonus_items; .@i++) {
			getitem 984 + rand(2), 5;
		}
		mes "• Oridecon/Elunium ^00FF00x5 (x" + .@bonus_items + ")^000000";
		
		// Keys
		getitem 7227, 3;
		mes "• ^FFD700Mysterious Key x3^000000";
		
		.@zeny = rand(50000, 100000);
		Zeny += .@zeny;
		mes "• ^FFD700" + .@zeny + " Zeny^000000";
		break;
		
	case 5:  // LEGENDARY
		mes "^FFD700✦✦✦ LEGENDARY! ✦✦✦^000000";
		mes " ";
		
		// Legendary item with maximum refine
		setarray .@items[0], 1201, 2301;
		.@item = .@items[rand(getarraysize(.@items))];
		.@refine = rand(8, 10);
		
		// With random card
		setarray .@cards[0], 4001, 4002, 4003;
		.@card = .@cards[rand(getarraysize(.@cards))];
		
		getitem2 .@item, 1, 1, .@refine, 0, .@card, 0, 0, 0;
		
		mes "• ^FFD700+" + .@refine + " " + getitemname(.@item);
		mes "  [" + getitemname(.@card) + "]^000000";
		
		// Massive rewards
		getitem 984, 10;  // Oridecon
		getitem 985, 10;  // Elunium
		mes "• ^00FF00Oridecon x10^000000";
		mes "• ^00FF00Elunium x10^000000";
		
		// Keys
		getitem 7227, 5;
		mes "• ^FFD700Mysterious Key x5^000000";
		
		.@zeny = rand(100000, 500000);
		Zeny += .@zeny;
		mes "• ^FFD700" + .@zeny + " Zeny^000000";
		
		// Special effect
		specialeffect2 EF_ANGEL;
		specialeffect2 EF_BLESSING;
		break;
	}
	
	return;
}

//═══════════════════════════════════════════════════════════
// KEY VENDOR
//═══════════════════════════════════════════════════════════

prontera,155,150,4	script	Key Vendor	4_M_MANAGER	{
	mes "[Vendor]";
	mes "Selling ^FFD700Mysterious Keys^000000!";
	mes " ";
	mes "Price: ^FFD70010,000z^000000 each";
	next;
	
	mes "[Vendor]";
	mes "How many do you want? (max 10)";
	
	input .@amount, 1, 10;
	
	.@total = .@amount * 10000;
	
	mes "[Vendor]";
	mes "Total: ^FFD700" + .@total + "z^000000";
	mes " ";
	mes "Confirm?";
	
	if (select("Yes:No") == 2) {
		mes "Come back anytime!";
		close;
	}
	
	// Validations
	if (Zeny < .@total) {
		mes "[Vendor]";
		mes "^FF0000Insufficient Zeny!^000000";
		close;
	}
	
	if (!checkweight(7227, .@amount)) {
		mes "[Vendor]";
		mes "^FF0000Insufficient weight!^000000";
		close;
	}
	
	// Transaction
	Zeny -= .@total;
	getitem 7227, .@amount;
	
	mes "[Vendor]";
	mes "^00FF00Purchase completed!^000000";
	
	close;
}
```

---

## 📚 Summary

You learned:

✅ **Uniform random** - All items same chance  
✅ **Weighted random** - Different weights per item  
✅ **Quality system** - Common → Legendary  
✅ **Drop tables** - Loot organized by tier  
✅ **Cooldowns** - Prevent abuse  
✅ **Statistics** - Track openings  
✅ **Announces** - Notify epic loot  
✅ **Balancing** - Create fair economy  

### Mastery Checklist

- [ ] Do I understand the difference between uniform and weighted random?
- [ ] Can I implement a weight system?
- [ ] Do I use qualities to organize loot?
- [ ] Do I implement adequate cooldowns?
- [ ] Do I balance my drop rates?
- [ ] Do I create feedback for rare loot?

### Common Errors

```javascript
// ❌ ERROR 1: Weights don't sum correctly
setarray .@weights[0], 50, 30, 15;  // Sums to 95, not 100!

// ✅ CORRECT:
setarray .@weights[0], 50, 30, 15, 5;  // Sums to 100

// ❌ ERROR 2: No weight validation
getitem .@heavy_item, 100;
// Player can become overweight!

// ✅ CORRECT:
if (checkweight(.@heavy_item, 100)) {
	getitem .@heavy_item, 100;
}

// ❌ ERROR 3: Loot too generous
// Giving 100k Zeny in common chest destroys economy!

// ✅ CORRECT:
// Common: 1k-5k
// Uncommon: 5k-15k
// Rare: 15k-50k
// Epic: 50k-100k
// Legendary: 100k-500k

// ❌ ERROR 4: No cooldown
// Players can farm infinitely!

// ✅ CORRECT:
#treasure_cooldown = gettimetick(2) + 3600;
```

---

**[→ Next Lesson: Crafting System](lesson-09-crafting.md)**

[← Previous Lesson](lesson-07-consumables.md) | [Back to Module](README.md)
