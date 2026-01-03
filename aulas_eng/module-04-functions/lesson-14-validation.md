# Lesson 14: Validation and Sanitization - Data Security and Quality

## 🎯 Lesson Objective

Implement robust input validation, create data sanitization systems, prevent exploits and bugs, develop clear error messages, build secure forms, and ensure data integrity.

**Estimated duration:** 2h30  
**Level:** Advanced  
**Prerequisite:** Lessons 01-13

---

## 📖 Why Validate?

### Real World Analogy

```
BUILDING SECURITY:

Without Validation:        With Validation:
═══════════════           ═══════════════

Anyone enters             ├─ Check ID
├─ Thieves                ├─ Confirm name
├─ Vagrants               ├─ Check authorization
└─ Problems!              └─ BLOCK if invalid

                          ✓ Only authorized
                          ✓ Entry log
                          ✓ Guaranteed security
```

**Validation** = Digital security guard that checks EVERYTHING before allowing entry!

---

## 💡 Validation Types

```javascript
//═══════════════════════════════════════════════════════════
// VALIDATION TYPES
//═══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════
// 1. TYPE VALIDATION
// ══════════════════════════════════════════════════════

Is number?
Is string?
Is positive?
Is integer?

// ══════════════════════════════════════════════════════
// 2. RANGE VALIDATION
// ══════════════════════════════════════════════════════

Is between min and max?
Not zero?
Not negative?

// ══════════════════════════════════════════════════════
// 3. FORMAT VALIDATION
// ══════════════════════════════════════════════════════

Correct size?
Allowed characters?
Expected pattern?

// ══════════════════════════════════════════════════════
// 4. LOGIC VALIDATION
// ══════════════════════════════════════════════════════

Has necessary resources?
Prerequisites met?
Valid state?
```

---

## 📊 Validation Library

```javascript
//═══════════════════════════════════════════════════════════
// COMPLETE VALIDATION LIBRARY
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNCTION: VALIDATE_NUMBER (Validate number)
// Returns: 1 (valid), 0 (invalid)
// ═══════════════════════════════════════════════════════════
function	script	ValidateNumber	{
	.@value = getarg(0);
	.@min = getarg(1);
	.@max = getarg(2);
	
	if (.@value < .@min) return 0;
	if (.@value > .@max) return 0;
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: VALIDATE_POSITIVE (Validate positive)
// ═══════════════════════════════════════════════════════════
function	script	ValidatePositive	{
	.@value = getarg(0);
	return (.@value > 0) ? 1 : 0;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: VALIDATE_STRING_LENGTH (Validate length)
// ═══════════════════════════════════════════════════════════
function	script	ValidateStringLength	{
	.@str$ = getarg(0);
	.@min = getarg(1);
	.@max = getarg(2);
	
	.@len = getstrlen(.@str$);
	
	if (.@len < .@min) return 0;
	if (.@len > .@max) return 0;
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: VALIDATE_NOT_EMPTY (Not empty)
// ═══════════════════════════════════════════════════════════
function	script	ValidateNotEmpty	{
	.@str$ = getarg(0);
	return (getstrlen(.@str$) > 0) ? 1 : 0;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: VALIDATE_ALPHANUMERIC (Letters and numbers only)
// ═══════════════════════════════════════════════════════════
function	script	ValidateAlphanumeric	{
	.@str$ = getarg(0);
	.@len = getstrlen(.@str$);
	
	for (.@i = 0; .@i < .@len; .@i++) {
		.@char$ = charat(.@str$, .@i);
		
		// Check if letter (A-Z, a-z) or number (0-9) or space
		.@is_letter = (strcmp(.@char$, "A") >= 0 && strcmp(.@char$, "Z") <= 0) ||
		              (strcmp(.@char$, "a") >= 0 && strcmp(.@char$, "z") <= 0);
		.@is_number = (strcmp(.@char$, "0") >= 0 && strcmp(.@char$, "9") <= 0);
		.@is_space = (strcmp(.@char$, " ") == 0);
		
		if (!.@is_letter && !.@is_number && !.@is_space) {
			return 0;  // Invalid character
		}
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: SANITIZE_STRING (Remove special characters)
// ═══════════════════════════════════════════════════════════
function	script	SanitizeString	{
	.@str$ = getarg(0);
	
	// Remove dangerous characters
	.@str$ = replacestr(.@str$, "^", "");
	.@str$ = replacestr(.@str$, "$", "");
	.@str$ = replacestr(.@str$, "#", "");
	.@str$ = replacestr(.@str$, "@", "");
	.@str$ = replacestr(.@str$, "!", "");
	.@str$ = replacestr(.@str$, "~", "");
	
	return .@str$;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: VALIDATE_ZENY (Validate Zeny value)
// ═══════════════════════════════════════════════════════════
function	script	ValidateZeny	{
	.@cost = getarg(0);
	
	// Not negative
	if (.@cost < 0) {
		mes "^FF0000Error: Invalid value!^000000";
		return 0;
	}
	
	// Player has enough Zeny?
	if (Zeny < .@cost) {
		mes "^FF0000Error: Insufficient Zeny!^000000";
		mes " ";
		mes "Required: ^FFD700" + .@cost + "z^000000";
		mes "You have: ^FF0000" + Zeny + "z^000000";
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: VALIDATE_ITEM (Validate if has item)
// ═══════════════════════════════════════════════════════════
function	script	ValidateItem	{
	.@item_id = getarg(0);
	.@amount = getarg(1);
	
	if (.@amount <= 0) {
		mes "^FF0000Error: Invalid quantity!^000000";
		return 0;
	}
	
	if (countitem(.@item_id) < .@amount) {
		mes "^FF0000Error: Insufficient item!^000000";
		mes " ";
		mes "Required: ^FFD700" + getitemname(.@item_id) + " x" + .@amount + "^000000";
		mes "You have: ^FF0000x" + countitem(.@item_id) + "^000000";
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: VALIDATE_LEVEL (Validate level)
// ═══════════════════════════════════════════════════════════
function	script	ValidateLevel	{
	.@required_level = getarg(0);
	
	if (BaseLevel < .@required_level) {
		mes "^FF0000Error: Insufficient level!^000000";
		mes " ";
		mes "Required: ^FFD700Level " + .@required_level + "^000000";
		mes "Your level: ^FF0000" + BaseLevel + "^000000";
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: VALIDATE_COOLDOWN (Validate cooldown)
// ═══════════════════════════════════════════════════════════
function	script	ValidateCooldown	{
	.@last_use = getarg(0);
	.@cooldown = getarg(1);
	
	if (.@last_use == 0) return 1;  // Never used
	
	.@now = gettimetick(2);
	.@elapsed = .@now - .@last_use;
	.@remaining = .@cooldown - .@elapsed;
	
	if (.@remaining > 0) {
		.@min = .@remaining / 60;
		.@sec = .@remaining % 60;
		
		mes "^FF0000Error: On cooldown!^000000";
		mes " ";
		mes "Time remaining: ^FFD700" + .@min + "m " + .@sec + "s^000000";
		return 0;
	}
	
	return 1;
}
```

---

## 🎮 Example 1: Form with Complete Validation

```javascript
//═══════════════════════════════════════════════════════════
// SECURE FORM
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Secure Form	4_M_SAGE_C	{
	
	mes "[Secure Form]";
	mes "Character Registration";
	mes "^FFD700══════════════════════════^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// FIELD 1: NAME
	// ══════════════════════════════════════════════════════
	
	mes "[Secure Form]";
	mes "Enter character name:";
	mes "^777777(3-20 characters, letters only)^000000";
	next;
	
	input .@name$;
	
	// Validate not empty
	if (!callfunc("ValidateNotEmpty", .@name$)) {
		mes "[Secure Form]";
		mes "^FF0000Error: Name cannot be empty!^000000";
		close;
	}
	
	// Validate length
	if (!callfunc("ValidateStringLength", .@name$, 3, 20)) {
		.@len = getstrlen(.@name$);
		mes "[Secure Form]";
		mes "^FF0000Error: Invalid name!^000000";
		mes " ";
		mes "Current length: " + .@len;
		mes "Allowed: 3-20 characters";
		close;
	}
	
	// Validate alphanumeric only
	if (!callfunc("ValidateAlphanumeric", .@name$)) {
		mes "[Secure Form]";
		mes "^FF0000Error: Invalid name!^000000";
		mes " ";
		mes "Only letters and numbers allowed.";
		mes "Special characters not accepted.";
		close;
	}
	
	// Sanitize (for security)
	.@name$ = callfunc("SanitizeString", .@name$);
	
	mes "[Secure Form]";
	mes "^00FF00✓ Valid name: " + .@name$ + "^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// FIELD 2: AGE
	// ══════════════════════════════════════════════════════
	
	mes "[Secure Form]";
	mes "Enter character age:";
	mes "^777777(10-100)^000000";
	next;
	
	input .@age;
	
	// Validate range
	if (!callfunc("ValidateNumber", .@age, 10, 100)) {
		mes "[Secure Form]";
		mes "^FF0000Error: Invalid age!^000000";
		mes " ";
		mes "Value entered: " + .@age;
		mes "Allowed: 10-100";
		close;
	}
	
	mes "[Secure Form]";
	mes "^00FF00✓ Valid age: " + .@age + "^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// FIELD 3: CLASS
	// ══════════════════════════════════════════════════════
	
	mes "[Secure Form]";
	mes "Choose class:";
	next;
	
	.@class = select("Warrior:Mage:Archer:Support") - 1;
	
	setarray .@classes$[0], "Warrior", "Mage", "Archer", "Support";
	
	mes "[Secure Form]";
	mes "^00FF00✓ Class: " + .@classes$[.@class] + "^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// CONFIRMATION
	// ══════════════════════════════════════════════════════
	
	mes "[Secure Form]";
	mes "^FFD700═══ CONFIRM DATA ═══^000000";
	mes " ";
	mes "Name: ^00FF00" + .@name$ + "^000000";
	mes "Age: ^00FF00" + .@age + "^000000";
	mes "Class: ^00FF00" + .@classes$[.@class] + "^000000";
	mes " ";
	mes "Confirm registration?";
	next;
	
	if (select("Yes:No") == 2) {
		mes "[Secure Form]";
		mes "Registration cancelled.";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// SAVE (simulated)
	// ══════════════════════════════════════════════════════
	
	#char_name$ = .@name$;
	#char_age = .@age;
	#char_class = .@class;
	
	mes "[Secure Form]";
	mes "^00FF00╔═══════════════════════════╗^000000";
	mes "^00FF00║  REGISTRATION COMPLETE!   ║^000000";
	mes "^00FF00╚═══════════════════════════╝^000000";
	mes " ";
	mes "Your data has been saved successfully!";
	
	close;
}
```

---

## 🔢 Example 2: Transaction Validation

```javascript
//═══════════════════════════════════════════════════════════
// SHOP WITH COMPLETE VALIDATION
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Validated Shop	4_M_SAGE_A	{
	
	mes "[Validated Shop]";
	mes "^FFD700╔════════════════════════╗^000000";
	mes "^FFD700║   SECURE SHOP          ║^000000";
	mes "^FFD700╚════════════════════════╝^000000";
	mes " ";
	mes "^00FF00Red Potion^000000";
	mes "Price: ^FFD700500z^000000";
	next;
	
	mes "[Validated Shop]";
	mes "How many do you want to buy?";
	mes "^777777(1-100)^000000";
	next;
	
	input .@quantity;
	
	// ══════════════════════════════════════════════════════
	// VALIDATION 1: QUANTITY
	// ══════════════════════════════════════════════════════
	
	if (!callfunc("ValidatePositive", .@quantity)) {
		mes "[Validated Shop]";
		mes "^FF0000Error: Quantity must be positive!^000000";
		close;
	}
	
	if (!callfunc("ValidateNumber", .@quantity, 1, 100)) {
		mes "[Validated Shop]";
		mes "^FF0000Error: Invalid quantity!^000000";
		mes " ";
		mes "Minimum: 1";
		mes "Maximum: 100";
		mes "Entered: " + .@quantity;
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// VALIDATION 2: COST
	// ══════════════════════════════════════════════════════
	
	.@total_cost = 500 * .@quantity;
	
	if (!callfunc("ValidateZeny", .@total_cost)) {
		// Message already shown by ValidateZeny
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// VALIDATION 3: WEIGHT
	// ══════════════════════════════════════════════════════
	
	.@item_weight = 7;  // Red Potion weighs 7
	.@total_weight = .@item_weight * .@quantity;
	.@available_weight = MaxWeight - Weight;
	
	if (.@total_weight > .@available_weight) {
		mes "[Validated Shop]";
		mes "^FF0000Error: Insufficient weight!^000000";
		mes " ";
		mes "Items weight: ^FFD700" + .@total_weight + "^000000";
		mes "Available space: ^FF0000" + .@available_weight + "^000000";
		mes " ";
		mes "You can carry at most:";
		mes "^00FF00" + (.@available_weight / .@item_weight) + " units^000000";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// VALIDATION 4: INVENTORY SPACE
	// ══════════════════════════════════════════════════════
	
	if (checkweight(501, .@quantity) == 0) {
		mes "[Validated Shop]";
		mes "^FF0000Error: Inventory full!^000000";
		mes " ";
		mes "Free up space and try again.";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// CONFIRMATION
	// ══════════════════════════════════════════════════════
	
	mes "[Validated Shop]";
	mes "^FFD700═══ CONFIRM PURCHASE ═══^000000";
	mes " ";
	mes "Item: ^00FF00Red Potion x" + .@quantity + "^000000";
	mes "Cost: ^FFD700" + .@total_cost + "z^000000";
	mes "Weight: ^00FF00" + .@total_weight + "^000000";
	mes " ";
	mes "Confirm?";
	next;
	
	if (select("Yes:No") == 2) {
		mes "[Validated Shop]";
		mes "Purchase cancelled.";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// TRANSACTION
	// ══════════════════════════════════════════════════════
	
	Zeny -= .@total_cost;
	getitem 501, .@quantity;
	
	mes "[Validated Shop]";
	mes "^00FF00╔═══════════════════════════╗^000000";
	mes "^00FF00║  PURCHASE COMPLETE!       ║^000000";
	mes "^00FF00╚═══════════════════════════╝^000000";
	mes " ";
	mes "You received:";
	mes "^FFD700Red Potion x" + .@quantity + "^000000";
	mes " ";
	mes "Remaining Zeny: ^00FF00" + Zeny + "z^000000";
	
	close;
}
```

---

## 📚 Universal Validation Checklist

```javascript
//═══════════════════════════════════════════════════════════
// VALIDATION CHECKLIST
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Validation Checklist	4_M_SAGE_B	{
	
	mes "[Validation Checklist]";
	mes "^FFD700UNIVERSAL VALIDATION CHECKLIST^000000";
	mes " ";
	mes "Always validate:";
	next;
	
	mes "[Validation Checklist]";
	mes "^00FF00✓ USER INPUT^000000";
	mes "  • Not empty?";
	mes "  • Correct type?";
	mes "  • Valid range?";
	mes "  • Adequate size?";
	mes "  • Allowed characters?";
	next;
	
	mes "[Validation Checklist]";
	mes "^00FF00✓ RESOURCES^000000";
	mes "  • Sufficient Zeny?";
	mes "  • Necessary items?";
	mes "  • Available weight?";
	mes "  • Inventory space?";
	next;
	
	mes "[Validation Checklist]";
	mes "^00FF00✓ PREREQUISITES^000000";
	mes "  • Minimum level?";
	mes "  • Correct class?";
	mes "  • Quest completed?";
	mes "  • Cooldown finished?";
	next;
	
	mes "[Validation Checklist]";
	mes "^00FF00✓ LOGIC^000000";
	mes "  • Valid state?";
	mes "  • Operation allowed?";
	mes "  • Result makes sense?";
	next;
	
	mes "[Validation Checklist]";
	mes "^00FF00✓ SECURITY^000000";
	mes "  • Sanitize strings?";
	mes "  • Prevent overflow?";
	mes "  • Limit attempts?";
	mes "  • Log suspicious actions?";
	next;
	
	mes "[Validation Checklist]";
	mes "^FFD700ERROR MESSAGES^000000";
	mes " ";
	mes "Always provide:";
	mes "  • What's the problem?";
	mes "  • Why did it fail?";
	mes "  • How to fix?";
	mes "  • Expected vs actual values";
	
	close;
}
```

---

## 📚 Summary

You learned:

✅ **Why validate** - Security and integrity  
✅ **Validation types** - Type, range, format, logic  
✅ **Complete library** - 10+ validation functions  
✅ **Secure form** - Name, age, class  
✅ **Transaction validation** - Quantity, Zeny, weight, space  
✅ **Clear messages** - Inform error and solution  
✅ **Universal checklist** - Always validate everything  
✅ **Sanitization** - Remove dangerous characters  

### Mastery Checklist

- [ ] Validate ALL user inputs?
- [ ] Check resources BEFORE executing?
- [ ] Error messages are clear and helpful?
- [ ] Sanitize potentially dangerous strings?
- [ ] Prevent negative/zero values when inappropriate?
- [ ] Limit ranges to avoid exploits?
- [ ] Test edge cases (extreme values)?

### Effective Error Messages

```javascript
// ❌ BAD
mes "Error!";

// ✅ GOOD
mes "^FF0000Error: Insufficient Zeny!^000000";
mes " ";
mes "Required: ^FFD700" + cost + "z^000000";
mes "You have: ^FF0000" + Zeny + "z^000000";

// STRUCTURE:
// 1. What went wrong? (Error: Insufficient Zeny)
// 2. Expected values (Required: 1000z)
// 3. Current values (You have: 500z)
// 4. How to fix (implicit: get more Zeny)
```

### Common Exploits to Prevent

```
❌ Negative values to gain instead of lose
❌ Integer overflow (very large values)
❌ Cooldown bypass (manipulating variables)
❌ Item duplication (non-atomic transactions)
❌ SQL injection (unsanitized strings)
❌ Cross-script (special characters in names)
❌ Division by zero
❌ Array out of bounds
```

---

**[→ Next Lesson: Error Handling](lesson-15-error-handling.md)**

[← Previous Lesson](lesson-13-mathematics.md) | [Back to Module](README.md)
