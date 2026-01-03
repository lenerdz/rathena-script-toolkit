# Lesson 01: Local vs Global Functions - Code Architecture

## 🎯 Lesson Objective

Completely master the difference between local (callsub) and global (callfunc) functions, understand when to use each, create scalable code architecture, and build modular systems that can grow without becoming "spaghetti code".

**Estimated duration:** 2h  
**Level:** Intermediate  
**Prerequisite:** Module 3 (especially lessons 11-13)

---

## 📖 Review: Functions in rAthena

rAthena offers **two types** of reusable functions:

### Real World Analogy

```
PERSONAL LIBRARY vs PUBLIC LIBRARY:

LOCAL FUNCTIONS (callsub):    GLOBAL FUNCTIONS (callfunc):
═══════════════════════       ════════════════════════════

📚 Bookshelf at home          🏛️ Public library
   └─ Only you access            └─ Everyone accesses

📝 Personal notes             📖 Published books
   └─ In same file               └─ Separate file

⚡ Quick access               🌐 Shared
   └─ Same scope                 └─ Any NPC
```

---

## 💡 Complete Technical Comparison

```
╔═══════════════════╦═══════════════════════╦═══════════════════════╗
║ ASPECT            ║ callsub (LOCAL)       ║ callfunc (GLOBAL)     ║
╠═══════════════════╬═══════════════════════╬═══════════════════════╣
║ Scope             ║ Same NPC              ║ Any NPC               ║
║ Definition        ║ L_Label:              ║ function script Name  ║
║ Call              ║ callsub(L_Label)      ║ callfunc("Name")      ║
║ File              ║ Same file             ║ Separate file         ║
║ Speed             ║ Faster                ║ Slightly slower       ║
║ Reusability       ║ Only this NPC         ║ Entire server         ║
║ Maintenance       ║ Local                 ║ Centralized           ║
║ Dependencies      ║ None                  ║ Must load             ║
║ Complexity        ║ Simple                ║ Requires organization ║
║ Ideal use         ║ Specific logic        ║ General utilities     ║
╚═══════════════════╩═══════════════════════╩═══════════════════════╝
```

---

## 📊 Example 1: Detailed Local Function

```javascript
//═══════════════════════════════════════════════════════════
// EXAMPLE: SHOP WITH LOCAL FUNCTIONS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Basic Shop	4_M_01	{
	
	mes "[Basic Shop]";
	mes "Welcome!";
	next;
	
L_Menu:
	mes "[Basic Shop]";
	mes "What would you like?";
	next;
	
	switch(select("Buy:Sell:View Stock:Exit")) {
		case 1: callsub(L_Buy); break;
		case 2: callsub(L_Sell); break;
		case 3: callsub(L_Stock); break;
		case 4: close;
	}
	
	goto L_Menu;

// ═══════════════════════════════════════════════════════════
// LOCAL FUNCTIONS (SUBROUTINES)
// ═══════════════════════════════════════════════════════════

L_Buy:
	// LOCAL function - Only this NPC uses
	
	mes "[Basic Shop]";
	mes "Purchase system!";
	mes " ";
	mes "Available items:";
	mes "1. Red Potion - 50z";
	mes "2. Blue Potion - 200z";
	next;
	
	.@choice = select("Red Potion:Blue Potion:Cancel");
	
	if (.@choice == 3) return;
	
	// Define item and price
	if (.@choice == 1) {
		.@item_id = 501;
		.@price = 50;
	} else {
		.@item_id = 505;
		.@price = 200;
	}
	
	// Process purchase (using another local subroutine)
	callsub(L_ProcessPurchase, .@item_id, .@price);
	
	return;

L_ProcessPurchase:
	// LOCAL function that receives parameters
	
	.@item = getarg(0);
	.@cost = getarg(1);
	.@name$ = getitemname(.@item);
	
	mes "[Basic Shop]";
	mes "Buy ^00FF00" + .@name$ + "^000000?";
	mes "Price: ^FFD700" + .@cost + "z^000000";
	next;
	
	if (select("Yes:No") == 2) {
		mes "[Basic Shop]";
		mes "Cancelled!";
		return;
	}
	
	// Validate zeny
	if (Zeny < .@cost) {
		mes "[Basic Shop]";
		mes "^FF0000Insufficient Zeny!^000000";
		return;
	}
	
	// Execute purchase
	Zeny -= .@cost;
	getitem .@item, 1;
	
	// Update NPC statistics
	.total_sales++;
	.total_profit += .@cost;
	
	emotion e_cash;
	
	mes "[Basic Shop]";
	mes "^00FF00Purchase completed!^000000";
	
	return;

L_Sell:
	mes "[Basic Shop]";
	mes "Selling system!";
	mes "(Under development)";
	return;

L_Stock:
	mes "[Basic Shop]";
	mes "^FFD700═══ STATISTICS ═══^000000";
	mes " ";
	mes "Total sales: " + .total_sales;
	mes "Total profit: " + .total_profit + "z";
	return;

// ═══════════════════════════════════════════════════════════
// INITIALIZATION
// ═══════════════════════════════════════════════════════════

OnInit:
	.total_sales = 0;
	.total_profit = 0;
	end;
}
```

**Local Function Characteristics:**

```
✅ ADVANTAGES:
├─ Direct access to .npc variables
├─ Faster (no overhead)
├─ No need to load external file
├─ Simple to implement
└─ Ideal for specific logic

❌ DISADVANTAGES:
├─ Cannot be reused by other NPCs
├─ Duplicated code if needed in multiple NPCs
├─ File can become very large
└─ Decentralized maintenance
```

---

## 🎮 Example 2: Detailed Global Function

```javascript
//═══════════════════════════════════════════════════════════
// File: npc/functions/shop_utils.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// GLOBAL FUNCTION: VALIDATE PURCHASE
// 
// Parameters:
//   0: int - Item ID
//   1: int - Quantity
//   2: int - Unit price
//
// Return:
//   1 = Can buy
//   0 = Cannot buy
// ═══════════════════════════════════════════════════════════
function	script	ValidatePurchase	{
	.@item_id = getarg(0);
	.@quantity = getarg(1);
	.@unit_price = getarg(2);
	
	.@total_cost = .@quantity * .@unit_price;
	.@name$ = getitemname(.@item_id);
	
	// Validation 1: Item exists?
	if (.@name$ == "null") {
		mes "^FF0000Invalid item!^000000";
		return 0;
	}
	
	// Validation 2: Valid quantity?
	if (.@quantity <= 0) {
		mes "^FF0000Invalid quantity!^000000";
		return 0;
	}
	
	// Validation 3: Has zeny?
	if (Zeny < .@total_cost) {
		mes "^FF0000Insufficient Zeny!^000000";
		mes "Need: " + .@total_cost + "z";
		mes "You have: " + Zeny + "z";
		return 0;
	}
	
	// Validation 4: Has inventory space?
	if (!checkweight(.@item_id, .@quantity)) {
		mes "^FF0000Inventory full!^000000";
		return 0;
	}
	
	// All validations passed!
	return 1;
}

// ═══════════════════════════════════════════════════════════
// GLOBAL FUNCTION: EXECUTE PURCHASE
//
// Parameters:
//   0: int - Item ID
//   1: int - Quantity
//   2: int - Unit price
//
// Return: none (void)
// ═══════════════════════════════════════════════════════════
function	script	ExecutePurchase	{
	.@item_id = getarg(0);
	.@quantity = getarg(1);
	.@unit_price = getarg(2);
	
	.@total_cost = .@quantity * .@unit_price;
	.@name$ = getitemname(.@item_id);
	
	// Debit zeny
	Zeny -= .@total_cost;
	
	// Give item
	getitem .@item_id, .@quantity;
	
	// Visual feedback
	emotion e_cash;
	specialeffect2 EF_COIN;
	
	// Message
	mes "^00FF00Purchase completed!^000000";
	mes " ";
	mes "Item: " + .@name$ + " x" + .@quantity;
	mes "Total: " + .@total_cost + "z";
	
	// Log
	dispbottom "Bought " + .@quantity + "x " + .@name$ + " for " + .@total_cost + "z";
	
	return;
}

// ═══════════════════════════════════════════════════════════
// GLOBAL FUNCTION: FORMAT PRICE
//
// Parameters:
//   0: int - Price
//
// Return: string - Formatted price with separators
// ═══════════════════════════════════════════════════════════
function	script	FormatPrice	{
	.@price = getarg(0);
	.@str$ = "" + .@price;
	.@len = getstrlen(.@str$);
	.@result$ = "";
	.@count = 0;
	
	// Add thousand separators
	for (.@i = .@len - 1; .@i >= 0; .@i--) {
		if (.@count == 3) {
			.@result$ = "," + .@result$;
			.@count = 0;
		}
		
		.@result$ = charat(.@str$, .@i) + .@result$;
		.@count++;
	}
	
	return .@result$ + "z";
}

//═══════════════════════════════════════════════════════════
// File: npc/npcs/weapon_shop.txt
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Weapon Shop	4_M_03	{
	
	mes "[Weapon Shop]";
	mes "Quality weapons!";
	next;
	
	mes "[Weapon Shop]";
	mes "Choose a weapon:";
	mes " ";
	mes "1. Knife - " + callfunc("FormatPrice", 300);
	mes "2. Sword - " + callfunc("FormatPrice", 5000);
	mes "3. Two-Handed Sword - " + callfunc("FormatPrice", 15000);
	next;
	
	.@choice = select("Knife:Sword:Two-Handed Sword:Cancel");
	
	if (.@choice == 4) close;
	
	// Define item and price
	switch (.@choice) {
		case 1: .@item = 1201; .@price = 300; break;
		case 2: .@item = 1101; .@price = 5000; break;
		case 3: .@item = 1101; .@price = 15000; break;
	}
	
	mes "[Weapon Shop]";
	mes "Quantity? (1-100)";
	input .@qty, 1, 100;
	
	// USE GLOBAL FUNCTION to validate
	if (!callfunc("ValidatePurchase", .@item, .@qty, .@price)) {
		close;
	}
	
	// Confirm
	.@total$ = callfunc("FormatPrice", .@qty * .@price);
	.@name$ = getitemname(.@item);
	
	mes "[Weapon Shop]";
	mes "Confirm purchase?";
	mes " ";
	mes "Item: ^00FF00" + .@name$ + "^000000";
	mes "Quantity: ^00FF00" + .@qty + "^000000";
	mes "Total: ^FFD700" + .@total$ + "^000000";
	next;
	
	if (select("Confirm:Cancel") == 2) {
		mes "[Weapon Shop]";
		mes "Cancelled!";
		close;
	}
	
	// USE GLOBAL FUNCTION to execute
	callfunc("ExecutePurchase", .@item, .@qty, .@price);
	
	close;
}

//═══════════════════════════════════════════════════════════
// File: npc/npcs/potion_shop.txt
//═══════════════════════════════════════════════════════════

payon,150,150,4	script	Potion Shop	4_F_02	{
	
	mes "[Potion Shop]";
	mes "Healing potions!";
	next;
	
	mes "[Potion Shop]";
	mes "Choose a potion:";
	mes " ";
	mes "1. Red Potion - " + callfunc("FormatPrice", 50);
	mes "2. Orange Potion - " + callfunc("FormatPrice", 200);
	mes "3. White Potion - " + callfunc("FormatPrice", 1200);
	next;
	
	.@choice = select("Red Potion:Orange Potion:White Potion:Cancel");
	
	if (.@choice == 4) close;
	
	// Define item and price
	switch (.@choice) {
		case 1: .@item = 501; .@price = 50; break;
		case 2: .@item = 502; .@price = 200; break;
		case 3: .@item = 504; .@price = 1200; break;
	}
	
	mes "[Potion Shop]";
	mes "Quantity? (1-500)";
	input .@qty, 1, 500;
	
	// SAME GLOBAL FUNCTIONS!
	if (!callfunc("ValidatePurchase", .@item, .@qty, .@price)) {
		close;
	}
	
	// Confirm
	.@total$ = callfunc("FormatPrice", .@qty * .@price);
	.@name$ = getitemname(.@item);
	
	mes "[Potion Shop]";
	mes "Confirm purchase?";
	mes " ";
	mes "Item: ^00FF00" + .@name$ + "^000000";
	mes "Quantity: ^00FF00" + .@qty + "^000000";
	mes "Total: ^FFD700" + .@total$ + "^000000";
	next;
	
	if (select("Confirm:Cancel") == 2) close;
	
	// SAME GLOBAL FUNCTION!
	callfunc("ExecutePurchase", .@item, .@qty, .@price);
	
	close;
}
```

**Reusability:**

```
shop_utils.txt (3 functions)
├─→ weapon_shop.txt (uses all 3)
└─→ potion_shop.txt (uses all 3)

BENEFIT:
- 1 validation code for N shops
- Bug fix in 1 place affects all
- Centralized maintenance
- Cleaner code
```

---

## 🔢 Decision: When to Use Each Type?

### Use callsub (Local) when:

```
✅ SPECIFIC logic for this NPC
✅ Accesses .npc variables frequently
✅ Critical performance (frequent calls)
✅ Will not be reused
✅ Part of NPC flow (menu, states)

EXAMPLES:
- NPC submenu
- Process specific quest
- State machine states
- Unique business logic
```

### Use callfunc (Global) when:

```
✅ GENERIC utility
✅ Will be used by MULTIPLE NPCs
✅ Common validations
✅ Formatting/Parsing
✅ Mathematical calculations
✅ Can become library

EXAMPLES:
- Validate level/zeny/item
- Format numbers/dates
- Calculate distance
- Generate weighted random number
- Log system
```

---

## 📚 Recommended Architecture

### Folder Structure

```
npc/
├─ functions/               (GLOBAL FUNCTIONS)
│  ├─ validations.txt      (ValidateLevel, ValidateZeny, etc)
│  ├─ formatting.txt       (FormatNumber, FormatTime, etc)
│  ├─ math.txt             (Calculate*, Convert*, etc)
│  ├─ shop_utils.txt       (Shop functions)
│  ├─ quest_utils.txt      (Quest functions)
│  └─ log.txt              (Log system)
│
├─ npcs/                   (NPCs WITH LOCAL FUNCTIONS)
│  ├─ prontera/
│  │  ├─ weapon_shop.txt
│  │  └─ potion_shop.txt
│  │
│  ├─ payon/
│  └─ ...
│
└─ scripts_main.conf       (Loads everything)
```

### Naming Pattern

```
GLOBAL FUNCTIONS:
- PascalCase
- Verb + Noun
- Descriptive

Examples:
✅ ValidateLevel
✅ FormatZeny
✅ CalculateDistance
✅ ExecutePurchase

❌ vl      (too short)
❌ check   (too generic)
❌ func1   (meaningless)
```

```
LOCAL FUNCTIONS:
- Prefix L_
- Snake_case or PascalCase
- NPC context

Examples:
✅ L_MainMenu
✅ L_ProcessPurchase
✅ L_ValidateQuest
✅ L_ShowStock

❌ L_A     (meaningless)
❌ Menu    (no L_ prefix)
```

---

## 📚 Summary

You learned:

✅ **callsub** - Local functions (same NPC)  
✅ **callfunc** - Global functions (any NPC)  
✅ **When to use each** - Correct decision  
✅ **Architecture** - Code organization  
✅ **Reusability** - DRY (Don't Repeat Yourself)  
✅ **Maintenance** - Centralized vs Distributed  
✅ **Performance** - Tradeoffs  
✅ **Best practices** - Naming and structure  

### Mastery Checklist

- [ ] Know when to use callsub vs callfunc?
- [ ] Organize functions in appropriate files?
- [ ] Name functions descriptively?
- [ ] Document parameters and returns?
- [ ] Avoid code duplication?
- [ ] Centralize common utilities?
- [ ] Create reusable libraries?

### Golden Rule

```
"If using in 1 NPC → callsub"
"If using in 2+ NPCs → callfunc"

When in doubt:
└─ Start with callsub
   └─ If needed in another NPC, refactor to callfunc
```

### Decision Matrix

```
QUESTION: This function...

...is specific to this NPC?
├─ YES → callsub
└─ NO → next question

...will be used by other NPCs?
├─ YES → callfunc
└─ NO → callsub

...is a generic utility?
├─ YES → callfunc
└─ NO → callsub

...accesses .npc variables frequently?
├─ YES → callsub
└─ NO → callfunc
```

---

**[→ Next Lesson: Advanced Parameters and Return](lesson-02-parameters-return.md)**

[← Back to Module](README.md)
