# Lesson 02: Advanced Parameters and Return - Communication Between Functions

## 🎯 Lesson Objective

Master advanced techniques for parameter passing, multiple returns, optional parameters with defaults, argument validation, and robust communication patterns between functions to create consistent internal APIs.

**Estimated duration:** 2h  
**Level:** Intermediate/Advanced  
**Prerequisite:** Lesson 01

---

## 📖 getarg() - The Heart of Functions

**getarg()** is the function that allows receiving parameters!

### Real World Analogy

```
FUNCTION = COFFEE MACHINE:

Without parameters:          With parameters:
═══════════════              ═══════════════

[COFFEE] → ☕               [COFFEE + sugar + milk] → ☕
Always the same              Customized!

getarg(0) = sugar (spoons)
getarg(1) = milk (ml)
getarg(2) = temperature (°C)
```

---

## 💡 Complete getarg() Syntax

```javascript
getarg(index)              // Get argument (required)
getarg(index, default)     // Get argument with default value
```

### Argument Indices

```
callfunc("Function", 10, 20, 30, 40);
                     ↓   ↓   ↓   ↓
                 arg0 arg1 arg2 arg3

Inside the function:
getarg(0) → 10
getarg(1) → 20
getarg(2) → 30
getarg(3) → 40
```

---

## 📊 Example 1: Basic and Optional Parameters

```javascript
//═══════════════════════════════════════════════════════════
// FUNCTION: CALCULATE DAMAGE
//═══════════════════════════════════════════════════════════

function	script	CalculateDamage	{
	// ══════════════════════════════════════════════════════
	// REQUIRED PARAMETERS
	// ══════════════════════════════════════════════════════
	
	.@base_atk = getarg(0);      // Attacker's ATK
	.@target_def = getarg(1);    // Target's DEF
	
	// ══════════════════════════════════════════════════════
	// OPTIONAL PARAMETERS (with default)
	// ══════════════════════════════════════════════════════
	
	.@multiplier = getarg(2, 100);    // Default: 100%
	.@element_bonus = getarg(3, 0);   // Default: 0
	.@race_bonus = getarg(4, 0);      // Default: 0
	.@critical = getarg(5, 0);        // Default: not critical
	
	// ══════════════════════════════════════════════════════
	// CALCULATION
	// ══════════════════════════════════════════════════════
	
	// Base damage
	.@damage = .@base_atk - (.@target_def / 2);
	
	if (.@damage < 1) .@damage = 1;  // Minimum damage
	
	// Apply multiplier (%)
	.@damage = (.@damage * .@multiplier) / 100;
	
	// Element bonus
	.@damage += .@element_bonus;
	
	// Race bonus
	.@damage += .@race_bonus;
	
	// Critical (double damage)
	if (.@critical) {
		.@damage *= 2;
	}
	
	// ══════════════════════════════════════════════════════
	// RETURN FINAL DAMAGE
	// ══════════════════════════════════════════════════════
	
	return .@damage;
}

//═══════════════════════════════════════════════════════════
// FUNCTION USAGE
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Damage Test	4_M_SAGE_C	{
	
	mes "[Damage Test]";
	mes "Damage simulation!";
	next;
	
	.@atk = 150;
	.@def = 50;
	
	// ══════════════════════════════════════════════════════
	// CALLS WITH DIFFERENT PARAMETERS
	// ══════════════════════════════════════════════════════
	
	// Only required parameters
	.@damage1 = callfunc("CalculateDamage", .@atk, .@def);
	
	mes "[Damage Test]";
	mes "Basic damage: ^00FF00" + .@damage1 + "^000000";
	next;
	
	// With 150% multiplier
	.@damage2 = callfunc("CalculateDamage", .@atk, .@def, 150);
	
	mes "[Damage Test]";
	mes "Damage with 150% skill: ^00FF00" + .@damage2 + "^000000";
	next;
	
	// With element bonus +50
	.@damage3 = callfunc("CalculateDamage", .@atk, .@def, 100, 50);
	
	mes "[Damage Test]";
	mes "Damage with element: ^00FF00" + .@damage3 + "^000000";
	next;
	
	// Critical attack
	.@damage4 = callfunc("CalculateDamage", .@atk, .@def, 100, 0, 0, 1);
	
	mes "[Damage Test]";
	mes "Critical damage: ^FFD700" + .@damage4 + "^000000";
	
	close;
}
```

**Flexibility:**

```
SAME FUNCTION, DIFFERENT USES:

CalculateDamage(150, 50)
└─ Uses all defaults
   Result: 125 damage

CalculateDamage(150, 50, 150)
└─ 150% multiplier
   Result: 187 damage

CalculateDamage(150, 50, 100, 50)
└─ Element bonus +50
   Result: 175 damage

CalculateDamage(150, 50, 100, 0, 0, 1)
└─ Critical!
   Result: 250 damage
```

---

## 🎮 Example 2: Multiple Returns (Simulated)

rAthena doesn't natively support returning multiple values, but we can use **temporary variables**!

```javascript
//═══════════════════════════════════════════════════════════
// FUNCTION: ANALYZE ITEM
// Returns multiple values via @temp
//═══════════════════════════════════════════════════════════

function	script	AnalyzeItem	{
	.@item_id = getarg(0);
	
	// Get item information
	.@name$ = getitemname(.@item_id);
	
	// Simulate data retrieval
	// (in production, would query database)
	
	// "Return" multiple values
	@item_name$ = .@name$;
	@item_type = 0;         // 0=consumable, 1=equipment
	@item_weight = 10;
	@item_price = 1000;
	@item_level_req = 1;
	
	// Identify basic type
	.@first_digit = .@item_id / 1000;
	
	if (.@first_digit == 0) {
		@item_type = 0;      // Consumable
	}
	else if (.@first_digit == 1) {
		@item_type = 1;      // Weapon
		@item_level_req = 10;
	}
	else if (.@first_digit == 2) {
		@item_type = 1;      // Armor
		@item_level_req = 5;
	}
	
	return 1;  // Success
}

//═══════════════════════════════════════════════════════════
// USAGE
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Item Info	4_M_SAGE_A	{
	
	mes "[Item Info]";
	mes "Enter Item ID:";
	input .@item_id;
	
	// Call function (fills @item_*)
	if (!callfunc("AnalyzeItem", .@item_id)) {
		mes "[Item Info]";
		mes "^FF0000Invalid item!^000000";
		close;
	}
	
	// Use "returned" values
	mes "[Item Info]";
	mes "^FFD700═══ " + @item_name$ + " ═══^000000";
	mes " ";
	
	// Type
	if (@item_type == 0) {
		mes "Type: ^00FF00Consumable^000000";
	}
	else {
		mes "Type: ^0000FFEquipment^000000";
	}
	
	mes "Weight: " + @item_weight;
	mes "Price: " + @item_price + "z";
	mes "Level req: " + @item_level_req;
	
	close;
}
```

**Multiple Return Pattern:**

```
FUNCTION:                    @temp VARIABLES:
callfunc("Analyze...")       └─→ Fills @var1, @var2, @var3
       ↓                         ↓
    return 1                 NPC uses @var1, @var2, @var3

CONVENTION:
- Common prefix (@item_, @quest_, @calc_)
- Document which variables are filled
- return 1 (success) or 0 (failure)
```

---

## 🔢 Example 3: Parameter Validation

```javascript
//═══════════════════════════════════════════════════════════
// FUNCTION: GIVE ITEM WITH COMPLETE VALIDATION
//═══════════════════════════════════════════════════════════

function	script	GiveItemSafe	{
	// ══════════════════════════════════════════════════════
	// GET PARAMETERS
	// ══════════════════════════════════════════════════════
	
	.@item_id = getarg(0);
	.@quantity = getarg(1);
	.@identified = getarg(2, 1);    // Default: identified
	.@refine = getarg(3, 0);        // Default: +0
	.@bound = getarg(4, 0);         // Default: not bound
	
	// ══════════════════════════════════════════════════════
	// VALIDATION 1: VALID ITEM ID
	// ══════════════════════════════════════════════════════
	
	.@name$ = getitemname(.@item_id);
	
	if (.@name$ == "null" || .@name$ == "") {
		@error$ = "Invalid Item ID: " + .@item_id;
		return 0;
	}
	
	// ══════════════════════════════════════════════════════
	// VALIDATION 2: VALID QUANTITY
	// ══════════════════════════════════════════════════════
	
	if (.@quantity <= 0) {
		@error$ = "Quantity must be > 0";
		return 0;
	}
	
	if (.@quantity > 30000) {
		@error$ = "Quantity too high (max: 30000)";
		return 0;
	}
	
	// ══════════════════════════════════════════════════════
	// VALIDATION 3: VALID REFINE
	// ══════════════════════════════════════════════════════
	
	if (.@refine < 0 || .@refine > 10) {
		@error$ = "Refine must be between 0 and 10";
		return 0;
	}
	
	// ══════════════════════════════════════════════════════
	// VALIDATION 4: INVENTORY SPACE
	// ══════════════════════════════════════════════════════
	
	if (!checkweight(.@item_id, .@quantity)) {
		@error$ = "Inventory full!";
		return 0;
	}
	
	// ══════════════════════════════════════════════════════
	// ALL VALIDATIONS PASSED - GIVE ITEM
	// ══════════════════════════════════════════════════════
	
	// Item with refine
	if (.@refine > 0) {
		getitem2 .@item_id, .@quantity, .@identified, .@refine, 0, 0, 0, 0, 0, .@bound;
	}
	// Simple item
	else {
		getitem .@item_id, .@quantity;
	}
	
	// Log
	dispbottom "Received " + .@quantity + "x " + .@name$ +
	           ((.@refine > 0) ? " [+" + .@refine + "]" : "");
	
	return 1;  // Success
}

//═══════════════════════════════════════════════════════════
// USAGE
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Reward	4_M_SAGE_B	{
	
	mes "[Reward]";
	mes "Choose your reward:";
	next;
	
	switch(select("100 Red Potions:Sword +5:Armor +3:10000 Items (error test)")) {
		case 1:
			// 100 Red Potions
			if (callfunc("GiveItemSafe", 501, 100)) {
				mes "[Reward]";
				mes "^00FF00Received!^000000";
			}
			else {
				mes "[Reward]";
				mes "^FF0000Error: " + @error$ + "^000000";
			}
			break;
		
		case 2:
			// Sword +5
			if (callfunc("GiveItemSafe", 1101, 1, 1, 5)) {
				mes "[Reward]";
				mes "^00FF00Received!^000000";
			}
			else {
				mes "[Reward]";
				mes "^FF0000Error: " + @error$ + "^000000";
			}
			break;
		
		case 3:
			// Armor +3
			if (callfunc("GiveItemSafe", 2301, 1, 1, 3)) {
				mes "[Reward]";
				mes "^00FF00Received!^000000";
			}
			else {
				mes "[Reward]";
				mes "^FF0000Error: " + @error$ + "^000000";
			}
			break;
		
		case 4:
			// ERROR: invalid quantity
			if (callfunc("GiveItemSafe", 501, 40000)) {
				mes "[Reward]";
				mes "^00FF00Received!^000000";
			}
			else {
				mes "[Reward]";
				mes "^FF0000Error: " + @error$ + "^000000";
			}
			break;
	}
	
	close;
}
```

**Validation Benefits:**

```
✅ Prevents silent errors
✅ Clear error messages
✅ Safer code
✅ Easy debugging
✅ Consistency across server
```

---

## 🎯 Example 4: Function Overloading (Simulated)

rAthena doesn't have native overloading, but we can simulate it with optional parameters!

```javascript
//═══════════════════════════════════════════════════════════
// FUNCTION: HEAL (MULTIPLE SIGNATURES)
//═══════════════════════════════════════════════════════════

function	script	Heal	{
	// Detect how many parameters were passed
	.@param_count = getargcount();
	
	// ══════════════════════════════════════════════════════
	// SIGNATURE 1: Heal()
	// Heals 100% HP and SP
	// ══════════════════════════════════════════════════════
	
	if (.@param_count == 0) {
		heal MaxHp, MaxSp;
		
		specialeffect2 EF_HEAL;
		
		dispbottom "Fully healed!";
		return 1;
	}
	
	// ══════════════════════════════════════════════════════
	// SIGNATURE 2: Heal(value)
	// Heals fixed value of HP and SP
	// ══════════════════════════════════════════════════════
	
	if (.@param_count == 1) {
		.@value = getarg(0);
		
		heal .@value, .@value;
		
		specialeffect2 EF_HEAL2;
		
		dispbottom "Healed " + .@value + " HP/SP!";
		return 1;
	}
	
	// ══════════════════════════════════════════════════════
	// SIGNATURE 3: Heal(hp, sp)
	// Heals HP and SP separately
	// ══════════════════════════════════════════════════════
	
	if (.@param_count == 2) {
		.@hp = getarg(0);
		.@sp = getarg(1);
		
		heal .@hp, .@sp;
		
		specialeffect2 EF_HEAL3;
		
		dispbottom "Healed " + .@hp + " HP and " + .@sp + " SP!";
		return 1;
	}
	
	// ══════════════════════════════════════════════════════
	// SIGNATURE 4: Heal(hp, sp, effect)
	// Heals with custom visual effect
	// ══════════════════════════════════════════════════════
	
	if (.@param_count >= 3) {
		.@hp = getarg(0);
		.@sp = getarg(1);
		.@effect = getarg(2);
		
		heal .@hp, .@sp;
		
		specialeffect2 .@effect;
		
		dispbottom "Healed " + .@hp + " HP and " + .@sp + " SP!";
		return 1;
	}
	
	return 0;
}

//═══════════════════════════════════════════════════════════
// USAGE
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Healer	4_M_PRIEST	{
	
	mes "[Healer]";
	mes "Type of healing?";
	next;
	
	switch(select("Full Heal:Heal 500:Heal 1000 HP + 500 SP:Special Heal")) {
		case 1:
			// Signature 1
			callfunc("Heal");
			break;
		
		case 2:
			// Signature 2
			callfunc("Heal", 500);
			break;
		
		case 3:
			// Signature 3
			callfunc("Heal", 1000, 500);
			break;
		
		case 4:
			// Signature 4
			callfunc("Heal", 2000, 1000, EF_BLESSING);
			break;
	}
	
	mes "[Healer]";
	mes "^00FF00Healed!^000000";
	
	close;
}
```

**Polymorphic Function:**

```
1 FUNCTION, 4 BEHAVIORS:

Heal()              → 100% HP/SP
Heal(500)           → +500 HP/SP
Heal(1000, 500)     → +1000 HP, +500 SP
Heal(1000, 500, EF) → +1000 HP, +500 SP + effect
```

---

## 📚 Documentation Patterns

### Function Template

```javascript
// ═══════════════════════════════════════════════════════════
// FUNCTION: FunctionName
// 
// Description:
//   Explanation of what the function does
//
// Parameters:
//   0: type - name (description)
//   1: type - name (description, optional, default: X)
//   2: type - name (description)
//
// Return:
//   type - return description
//   (or @temp variables filled)
//
// Example:
//   .@result = callfunc("FunctionName", 10, 20);
//
// Version: 1.0
// Author: YourName
// Date: 2025-12-27
// ═══════════════════════════════════════════════════════════
function	script	FunctionName	{
	// Implementation
}
```

---

## 📚 Summary

You learned:

✅ **getarg()** - Get parameters  
✅ **Optional parameters** - getarg(N, default)  
✅ **Multiple returns** - Via @temp  
✅ **Robust validation** - Prevent errors  
✅ **Simulated overloading** - getargcount()  
✅ **Documentation** - Professional template  
✅ **Communication patterns** - Consistent APIs  
✅ **Error messages** - Clear feedback  

### Mastery Checklist

- [ ] Use getarg() with appropriate defaults?
- [ ] Validate all parameters?
- [ ] Return values or use @temp consistently?
- [ ] Document parameters and returns?
- [ ] Are error messages clear?
- [ ] Do functions have unique signature?
- [ ] Test edge cases (invalid values)?

### Best Practices

```
✅ ALWAYS validate parameters
✅ Use defaults for optional parameters
✅ Return 1 (success) or 0 (error)
✅ Use @temp with consistent prefix
✅ Document ALL parameters
✅ Handle error cases gracefully
✅ Provide useful error messages
```

### Anti-Patterns

```
❌ Assume parameters are always valid
❌ Don't document defaults
❌ Mix return values and @temp
❌ Generic error messages
❌ Parameters without validation
❌ Functions with 10+ parameters (refactor!)
```

---

**[→ Next Lesson: Recursion](lesson-03-recursion.md)**

[← Previous Lesson](lesson-01-local-global-functions.md) | [Back to Module](README.md)
