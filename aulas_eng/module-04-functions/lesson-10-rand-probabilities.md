# Lesson 10: rand() and Probabilities - Controlled Randomness

## 🎯 Lesson Objective

Master the `rand()` function, implement precise probability systems, create realistic drop tables, develop gacha/lootbox systems, build advanced RNG (Random Number Generation) systems, and understand the mathematics behind randomness.

**Estimated duration:** 2h30  
**Level:** Intermediate/Advanced  
**Prerequisite:** Lessons 01-09

---

## 📖 What Is rand()?

**rand()** = Function that generates random numbers within a range!

### Real World Analogy

```
6-SIDED DIE:

Without rand():          With rand():
═══════════             ═══════════

Result = 4              .@result = rand(1, 6);
Always 4                ├─ Can be: 1, 2, 3, 4, 5, 6
Predictable             ├─ Each number: 16.66% chance
Boring                  └─ Unpredictable!

rand() = Digital die!
```

---

## 💡 rand() Syntax

```javascript
//═══════════════════════════════════════════════════════════
// rand() SYNTAXES
//═══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════
// FORM 1: rand(max)
// Returns: 0 to (max-1)
// ══════════════════════════════════════════════════════

.@value = rand(10);
// Returns: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9

.@value = rand(2);
// Returns: 0 or 1 (50% each)

// ══════════════════════════════════════════════════════
// FORM 2: rand(min, max)
// Returns: min to max (INCLUSIVE!)
// ══════════════════════════════════════════════════════

.@value = rand(1, 6);
// Returns: 1, 2, 3, 4, 5, 6 (6-sided die)

.@value = rand(10, 20);
// Returns: any number from 10 to 20

.@value = rand(100, 100);
// Always returns 100
```

**IMPORTANT:** `rand(min, max)` is INCLUSIVE! Unlike many languages!

---

## 📊 Example 1: Basic Probabilities

```javascript
prontera,150,150,4	script	Probability Demo	4_M_SAGE_C	{
	
	mes "[Probability Demo]";
	mes "Let's test probabilities!";
	next;
	
L_Menu:
	mes "[Probability Demo]";
	mes "Choose a test:";
	next;
	
	switch(select("Coin (50%):D6 Die:D20 Die:Percentage:Rare Drop:Exit")) {
		case 1: callsub(L_Coin); break;
		case 2: callsub(L_DieD6); break;
		case 3: callsub(L_DieD20); break;
		case 4: callsub(L_Percentage); break;
		case 5: callsub(L_RareDrop); break;
		case 6: close;
	}
	
	goto L_Menu;

L_Coin:
	// ══════════════════════════════════════════════════════
	// COIN (50% HEADS / 50% TAILS)
	// ══════════════════════════════════════════════════════
	
	.@result = rand(2);  // 0 or 1
	
	mes "[Coin]";
	mes "Flipping coin...";
	next;
	
	if (.@result == 0) {
		mes "Result: ^FFD700HEADS^000000";
	}
	else {
		mes "Result: ^00FF00TAILS^000000";
	}
	
	next;
	return;

L_DieD6:
	// ══════════════════════════════════════════════════════
	// 6-SIDED DIE
	// ══════════════════════════════════════════════════════
	
	.@result = rand(1, 6);
	
	mes "[D6 Die]";
	mes "Rolling die...";
	next;
	
	mes "Result: ^FFD700[" + .@result + "]^000000";
	mes " ";
	
	// Special message
	if (.@result == 6) {
		mes "^00FF00CRITICAL!^000000";
		specialeffect2 EF_MAGNIFICAT;
	}
	else if (.@result == 1) {
		mes "^FF0000CRITICAL FAILURE!^000000";
		specialeffect2 EF_POISONHIT;
	}
	
	next;
	return;

L_DieD20:
	// ══════════════════════════════════════════════════════
	// 20-SIDED DIE (RPG)
	// ══════════════════════════════════════════════════════
	
	.@result = rand(1, 20);
	
	mes "[D20 Die]";
	mes "Rolling D20...";
	next;
	
	mes "Result: ^FFD700[" + .@result + "]^000000";
	mes " ";
	
	if (.@result == 20) {
		mes "^00FF00NATURAL 20!^000000";
		mes "Critical success!";
		specialeffect2 EF_ANGEL;
	}
	else if (.@result == 1) {
		mes "^FF0000NATURAL 1!^000000";
		mes "Critical failure!";
		specialeffect2 EF_SUI_EXPLOSION;
	}
	else if (.@result >= 15) {
		mes "^00FF00SUCCESS!^000000";
	}
	else if (.@result >= 10) {
		mes "Moderate success";
	}
	else {
		mes "^FF0000FAILURE^000000";
	}
	
	next;
	return;

L_Percentage:
	// ══════════════════════════════════════════════════════
	// PERCENTAGE TEST
	// ══════════════════════════════════════════════════════
	
	mes "[Percentage]";
	mes "Test chance of:";
	next;
	
	switch(select("10%:25%:50%:75%:90%:99%")) {
		case 1: .@chance = 10; break;
		case 2: .@chance = 25; break;
		case 3: .@chance = 50; break;
		case 4: .@chance = 75; break;
		case 5: .@chance = 90; break;
		case 6: .@chance = 99; break;
	}
	
	.@roll = rand(100);  // 0-99
	
	mes "[Percentage]";
	mes "Chance: ^FFD700" + .@chance + "%^000000";
	mes "Roll: " + .@roll;
	mes " ";
	
	if (.@roll < .@chance) {
		mes "^00FF00SUCCESS!^000000";
		specialeffect2 EF_ANGEL;
	}
	else {
		mes "^FF0000FAILED^000000";
	}
	
	next;
	return;

L_RareDrop:
	// ══════════════════════════════════════════════════════
	// SIMULATE RARE DROP (0.01%)
	// ══════════════════════════════════════════════════════
	
	.@roll = rand(10000);  // 0-9999
	
	mes "[Rare Drop]";
	mes "Simulating 0.01% drop...";
	mes " ";
	mes "Roll: " + .@roll + " / 10000";
	next;
	
	if (.@roll < 1) {  // 1 in 10000
		mes "^FFD700★★★★★★★★★★^000000";
		mes "^FFD700 LEGENDARY ITEM!^000000";
		mes "^FFD700★★★★★★★★★★^000000";
		specialeffect2 EF_ANGEL;
		announce strcharinfo(0) + " obtained a LEGENDARY ITEM!", bc_all;
	}
	else {
		mes "Nothing this time...";
		mes " ";
		mes "^777777(0.01% chance)^000000";
	}
	
	next;
	return;
}
```

---

## 🎮 Example 2: Drop Table System

```javascript
//═══════════════════════════════════════════════════════════
// REALISTIC DROP TABLE SYSTEM
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Drop Table Demo	4_M_SAGE_A	{
	
	mes "[Drop Table]";
	mes "Defeat monster!";
	next;
	
	// ══════════════════════════════════════════════════════
	// DROP TABLE
	// ══════════════════════════════════════════════════════
	// Item ID, Min Quantity, Max Quantity, Chance (%)
	
	setarray .item_id[0],    501,  502,  503,  504,  505;  // IDs
	setarray .item_min[0],   1,    1,    1,    1,    1;    // Min
	setarray .item_max[0],   3,    2,    1,    1,    1;    // Max
	setarray .item_chance[0], 50,   25,   10,   5,    1;   // Chance %
	setarray .item_name$[0], "Red Potion", "Orange Potion", "Yellow Potion",
	                         "White Potion", "Blue Potion";
	
	.total_drops = 5;
	
	mes "[Drop Table]";
	mes "^00FF00Monster defeated!^000000";
	mes " ";
	mes "Drops obtained:";
	mes "════════════════════";
	
	.@got_something = 0;
	
	// Process each possible drop
	for (.@i = 0; .@i < .total_drops; .@i++) {
		.@roll = rand(100);
		
		if (.@roll < .item_chance[.@i]) {
			// DROP!
			.@qty = rand(.item_min[.@i], .item_max[.@i]);
			.@item_id = .item_id[.@i];
			.@name$ = .item_name$[.@i];
			
			mes "^00FF00✓^000000 " + .@name$ + " x" + .@qty;
			
			// Give item
			getitem .@item_id, .@qty;
			
			.@got_something = 1;
		}
	}
	
	if (.@got_something == 0) {
		mes "^777777No drops this time...^000000";
	}
	
	mes "════════════════════";
	next;
	
	// Show drop table
	mes "[Drop Table]";
	mes "^FFD700Drop Table:^000000";
	mes " ";
	
	for (.@i = 0; .@i < .total_drops; .@i++) {
		.@name$ = .item_name$[.@i];
		.@chance = .item_chance[.@i];
		.@min = .item_min[.@i];
		.@max = .item_max[.@i];
		
		.@color$ = "^FFFFFF";
		if (.@chance >= 50) .@color$ = "^00FF00";      // Green: Common
		else if (.@chance >= 10) .@color$ = "^00FFFF"; // Cyan: Uncommon
		else if (.@chance >= 5) .@color$ = "^FF00FF";  // Magenta: Rare
		else .@color$ = "^FFD700";                     // Gold: Epic
		
		mes .@color$ + .@name$ + " (" + .@chance + "%)^000000";
		mes "  Qty: " + .@min + "-" + .@max;
	}
	
	close;
}
```

**How It Works:**

```
DROP TABLE PROCESSING:

For EACH item in table:
├─ Roll rand(100)
├─ Compare with chance
└─ If roll < chance: DROP!

EXAMPLE:
Red Potion (50% chance)
├─ Roll: 37
├─ 37 < 50? YES
└─ DROP! (1-3 units)

Blue Potion (1% chance)
├─ Roll: 73
├─ 73 < 1? NO
└─ No drop

IMPORTANT: Each item is checked
independently! Can drop
multiple items at once!
```

---

## 🔢 Example 3: Gacha/Lootbox System

```javascript
//═══════════════════════════════════════════════════════════
// GACHA SYSTEM (LOOTBOX)
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Gacha System	4_M_SAGE_B	{
	
	mes "[Gacha System]";
	mes "^FFD700╔════════════════════════════╗^000000";
	mes "^FFD700║   MYSTERY BOX              ║^000000";
	mes "^FFD700╚════════════════════════════╝^000000";
	mes " ";
	mes "Open box for ^FF000050,000z^000000?";
	next;
	
	if (select("Yes:No") == 2) {
		close;
	}
	
	// Check Zeny
	if (Zeny < 50000) {
		mes "[Gacha System]";
		mes "^FF0000Insufficient Zeny!^000000";
		close;
	}
	
	Zeny -= 50000;
	
	// ══════════════════════════════════════════════════════
	// RARITY SYSTEM
	// ══════════════════════════════════════════════════════
	// Common:    70%
	// Uncommon:  20%
	// Rare:      8%
	// Epic:      1.9%
	// Legendary: 0.1%
	
	.@roll = rand(1000);  // 0-999 (for 0.1% precision)
	
	mes "[Gacha System]";
	mes "Opening box...";
	next;
	
	// Determine rarity
	if (.@roll < 1) {  // 0.1%
		.@rarity = 5;  // Legendary
	}
	else if (.@roll < 20) {  // 1.9%
		.@rarity = 4;  // Epic
	}
	else if (.@roll < 100) {  // 8%
		.@rarity = 3;  // Rare
	}
	else if (.@roll < 300) {  // 20%
		.@rarity = 2;  // Uncommon
	}
	else {  // 70%
		.@rarity = 1;  // Common
	}
	
	// ══════════════════════════════════════════════════════
	// SELECT ITEM FROM RARITY
	// ══════════════════════════════════════════════════════
	
	switch (.@rarity) {
		case 5:  // Legendary
			mes "^FFD700★★★★★★★★★★★★★★★★★★★★^000000";
			mes "^FFD700    LEGENDARY!!!    ^000000";
			mes "^FFD700★★★★★★★★★★★★★★★★★★★★^000000";
			
			setarray .@items[0], 607, 616, 617;  // Ygg Berry, Old Card Album, Old Violet Box
			.@idx = rand(getarraysize(.@items));
			.@item_id = .@items[.@idx];
			.@qty = 1;
			
			announce strcharinfo(0) + " obtained a LEGENDARY item in Gacha!", bc_all;
			specialeffect2 EF_ANGEL;
			break;
		
		case 4:  // Epic
			mes "^FF00FF★★★★★★★★★★^000000";
			mes "^FF00FF   EPIC!   ^000000";
			mes "^FF00FF★★★★★★★★★★^000000";
			
			setarray .@items[0], 603, 604, 605;  // Old Blue Box, Branch of Dead Tree, Anodyne
			.@idx = rand(getarraysize(.@items));
			.@item_id = .@items[.@idx];
			.@qty = rand(1, 3);
			
			specialeffect2 EF_MAGNIFICAT;
			break;
		
		case 3:  // Rare
			mes "^00FFFF★★★★★★^000000";
			mes "^00FFFF RARE! ^000000";
			mes "^00FFFF★★★★★★^000000";
			
			setarray .@items[0], 505, 506, 507;  // Blue Potion, Green Potion, Red Herb
			.@idx = rand(getarraysize(.@items));
			.@item_id = .@items[.@idx];
			.@qty = rand(3, 5);
			
			specialeffect2 EF_BLESSING;
			break;
		
		case 2:  // Uncommon
			mes "^00FF00★★★^000000";
			mes "^00FF00UNCOMMON^000000";
			
			setarray .@items[0], 502, 503, 504;  // Orange Potion, Yellow Potion, White Potion
			.@idx = rand(getarraysize(.@items));
			.@item_id = .@items[.@idx];
			.@qty = rand(5, 10);
			break;
		
		case 1:  // Common
			mes "Common";
			
			setarray .@items[0], 501, 507, 508;  // Red Potion, Red Herb, Yellow Herb
			.@idx = rand(getarraysize(.@items));
			.@item_id = .@items[.@idx];
			.@qty = rand(10, 20);
			break;
	}
	
	mes " ";
	mes "You received:";
	mes "^FFD700" + getitemname(.@item_id) + " x" + .@qty + "^000000";
	
	getitem .@item_id, .@qty;
	
	next;
	
	// Statistics
	mes "[Gacha System]";
	mes "^777777Chances:^000000";
	mes "Common:    70.0%";
	mes "Uncommon:  20.0%";
	mes "Rare:      8.0%";
	mes "Epic:      1.9%";
	mes "Legendary:  0.1%";
	
	close;
}
```

**Cumulative Probability Calculation:**

```
GACHA ROLL (0-999):

0-0      (1)    = Legendary  0.1%
1-19     (19)   = Epic       1.9%
20-99    (80)   = Rare       8.0%
100-299  (200)  = Uncommon  20.0%
300-999  (700)  = Common    70.0%
         ════     ═════════════
         1000       100.0%

VERIFICATION:
if (roll < 1)        → Legendary
else if (roll < 20)  → Epic (includes 1-19)
else if (roll < 100) → Rare (includes 20-99)
else if (roll < 300) → Uncommon
else                 → Common
```

---

## 📚 Probability Library

```javascript
//═══════════════════════════════════════════════════════════
// REUSABLE PROBABILITY FUNCTIONS
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNCTION: CHANCE (Test percentage)
// Returns: 1 (success), 0 (failure)
// ═══════════════════════════════════════════════════════════
function	script	Chance	{
	.@chance = getarg(0);  // 0-100
	
	.@roll = rand(100);
	return (.@roll < .@chance) ? 1 : 0;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: CHANCE_PRECISE (Percentage with 2 decimal places)
// Example: ChancePrecise(0.5) = 0.5% chance
// ═══════════════════════════════════════════════════════════
function	script	ChancePrecise	{
	.@chance_x100 = getarg(0);  // Chance * 100 (ex: 50 = 0.5%)
	
	.@roll = rand(10000);
	return (.@roll < .@chance_x100) ? 1 : 0;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: WEIGHTED_RANDOM (Weighted choice)
// Example: WeightedRandom(10, 30, 60) 
//          → 10% item 0, 30% item 1, 60% item 2
// ═══════════════════════════════════════════════════════════
function	script	WeightedRandom	{
	// Sum all weights
	.@total = 0;
	for (.@i = 0; .@i < getargcount(); .@i++) {
		.@total += getarg(.@i);
	}
	
	// Roll
	.@roll = rand(.@total);
	
	// Find index
	.@accumulated = 0;
	for (.@i = 0; .@i < getargcount(); .@i++) {
		.@accumulated += getarg(.@i);
		if (.@roll < .@accumulated) {
			return .@i;
		}
	}
	
	return 0;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: RAND_RANGE_FLOAT (Float simulation with 2 decimals)
// Example: RandRangeFloat(10, 50) → 10.00 to 50.99
// ═══════════════════════════════════════════════════════════
function	script	RandRangeFloat	{
	.@min = getarg(0) * 100;
	.@max = getarg(1) * 100;
	
	.@result = rand(.@min, .@max);
	return .@result;  // Divide by 100 when using
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: SHUFFLE_ARRAY (Shuffle array)
// Fisher-Yates shuffle
// ═══════════════════════════════════════════════════════════
function	script	ShuffleArray	{
	// Passing array by reference would be ideal,
	// but rAthena doesn't support it directly
	// This is a simplified version
	
	.@size = getarg(0);
	
	for (.@i = .@size - 1; .@i > 0; .@i--) {
		.@j = rand(.@i + 1);
		// Swap [i] and [j]
		// (specific implementation depends on array)
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION USAGE
// ═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Prob Lib Demo	4_M_SAGE_C	{
	
	// ══════════════════════════════════════════════════════
	// CHANCE
	// ══════════════════════════════════════════════════════
	
	if (callfunc("Chance", 50)) {
		mes "50% - SUCCESS!";
	}
	else {
		mes "50% - Failed";
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// PRECISE CHANCE
	// ══════════════════════════════════════════════════════
	
	if (callfunc("ChancePrecise", 5)) {  // 0.05%
		mes "0.05% - ULTRA RARE!";
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// WEIGHTED RANDOM
	// ══════════════════════════════════════════════════════
	
	.@choice = callfunc("WeightedRandom", 10, 30, 60);
	// 10% chance of 0
	// 30% chance of 1
	// 60% chance of 2
	
	switch (.@choice) {
		case 0: mes "Rare (10%)"; break;
		case 1: mes "Uncommon (30%)"; break;
		case 2: mes "Common (60%)"; break;
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// FLOAT SIMULATION
	// ══════════════════════════════════════════════════════
	
	.@value = callfunc("RandRangeFloat", 10, 50);
	.@integer = .@value / 100;
	.@decimal = .@value % 100;
	
	mes "Float value: " + .@integer + "." + .@decimal;
	
	close;
}
```

---

## 📚 Summary

You learned:

✅ **rand() syntax** - Two forms of use  
✅ **Basic probabilities** - Coin, dice, percentages  
✅ **Drop table** - Realistic drop system  
✅ **Gacha system** - Lootbox with rarities  
✅ **Chance()** - Function to test %  
✅ **ChancePrecise()** - 2 decimal places (0.01%)  
✅ **WeightedRandom()** - Weighted choice  
✅ **Probability mathematics** - Cumulative  

### Mastery Checklist

- [ ] Understand the difference between `rand(10)` and `rand(1, 10)`?
- [ ] Can calculate cumulative probabilities?
- [ ] Drop table works correctly?
- [ ] Gacha system has balanced rarities?
- [ ] Use reusable functions?
- [ ] Test probabilities (math vs practice)?
- [ ] Documented chances clearly?

### Important Formulas

```javascript
// ═══════════════════════════════════════════════════════════
// PERCENTAGE TO RAND CONVERSION
// ═══════════════════════════════════════════════════════════

// For X%:
if (rand(100) < X)  // 0-99

// For 0.X%:
if (rand(1000) < X)  // 0-999

// For 0.0X%:
if (rand(10000) < X)  // 0-9999

// ═══════════════════════════════════════════════════════════
// MULTIPLE INDEPENDENT CHANCES
// ═══════════════════════════════════════════════════════════

// Chance A OR B happening:
// P(A or B) = P(A) + P(B) - P(A and B)

// If independent:
// P(A or B) = P(A) + P(B)

// ═══════════════════════════════════════════════════════════
// CUMULATIVE CHANCE (N ATTEMPTS)
// ═══════════════════════════════════════════════════════════

// Chance of AT LEAST 1 success in N attempts:
// P = 1 - (1 - p)^N

// Example: 1% chance, 100 attempts
// P = 1 - (0.99)^100 = 63.4%
```

### Practical Applications

```
✅ Monster drop system
✅ Gacha/Lootbox/Mystery box
✅ Critical/Miss in combat
✅ Raffles and events
✅ Random NPC/Monster spawn
✅ Variable quest rewards
✅ Crafting with success/failure chance
```

---

**[→ Next Lesson: Advanced String Functions](lesson-11-string-functions.md)**

[← Previous Lesson](lesson-09-calendar.md) | [Back to Module](README.md)
