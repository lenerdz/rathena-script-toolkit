# Lesson 03: User Input - input and prompt

## 🎯 Lesson Objective

Master capturing data provided by players using `input` (numbers/text) and `prompt`, implementing robust validations to create secure interactive systems.

**Estimated duration:** 2 hours  
**Level:** Intermediate  
**Prerequisite:** Lessons 01-02

---

## 📖 Why Does Input Matter?

Input transforms NPCs from **reactive** to **personalized**! The player can provide unique information.

### Real World Analogy

```
WITHOUT INPUT:             WITH INPUT:
├─ NPC asks               ├─ "What's your name?"
├─ You click options      ├─ You TYPE "John"
├─ Limited choices        ├─ Infinite possibilities
└─ Generic                └─ Personalized
```

**Usage examples:**
- Personalized pet name
- Item quantity
- Chest password
- Donation amount
- Item search

---

## 💡 `input` Command - Data Capture

### Syntax

```javascript
input .@variable;              // Number (default)
input .@variable$;             // String (with $)
input .@variable, min, max;    // With limits
```

### Numeric Input (Default)

**Capture number:**

```javascript
prontera,150,150,4	script	Test	1_M_01	{
	mes "[NPC]";
	mes "Enter a number:";
	next;
	
	input .@number;
	
	mes "[NPC]";
	mes "You entered: " + .@number;
	close;
}

// PLAYER SCREEN:
┌──────────────────────┐
│ Enter a number:      │
│                      │
│ [ 123______ ] [OK]   │ ← Input box
└──────────────────────┘

// After entering 123:
// .@number = 123
```

**Characteristics:**

```
✓ Accepts only numbers
✓ Maximum: 2,147,483,647 (int32)
✓ Minimum: -2,147,483,648
✓ If cancelled: value = 0
✓ If left empty: value = 0
```

### Input with Limits (Min/Max)

**Force range:**

```javascript
mes "[NPC]";
mes "Enter quantity (1-1000):";
next;

input .@amount, 1, 1000;
//              │  │   └─ Maximum
//              │  └─ Minimum
//              └─ Variable

// If enters < 1: value = 1
// If enters > 1000: value = 1000
// Automatic range!
```

**Practical example:**

```javascript
prontera,150,150,4	script	Donator	4_M_MANAGER	{
	mes "[Donator]";
	mes "How much would you like to donate?";
	mes "(1z - 1,000,000z)";
	next;
	
	input .@amount, 1, 1000000;
	
	// Validate if has Zeny
	if (Zeny < .@amount) {
		mes "[Donator]";
		mes "^FF0000Insufficient Zeny!^000000";
		mes "You have: " + Zeny + "z";
		close;
	}
	
	// Process donation
	Zeny -= .@amount;
	$total_donations += .@amount;
	
	mes "[Donator]";
	mes "^00FF00Thank you for your donation!^000000";
	mes "Amount: " + .@amount + "z";
	close;
}
```

### String Input (Text)

**Capture text:**

```javascript
mes "[NPC]";
mes "Enter your name:";
next;

input .@name$;  // ← $ indicates string!

mes "[NPC]";
mes "Hello, " + .@name$ + "!";
close;
```

**Characteristics:**

```
✓ Accepts any text
✓ Maximum: 50 characters
✓ If cancelled: empty string ""
✓ Case-sensitive
✓ Spaces are kept
```

**Example - Pet Naming:**

```javascript
prontera,150,150,4	script	Pet Namer	4_F_KAFRA1	{
	mes "[Pet Namer]";
	mes "Choose a name for your pet!";
	mes "(Maximum 24 characters)";
	next;
	
	input .@pet_name$;
	
	// Validate if not empty
	if (.@pet_name$ == "") {
		mes "[Pet Namer]";
		mes "You didn't enter anything!";
		close;
	}
	
	// Validate length (getstrlen)
	if (getstrlen(.@pet_name$) > 24) {
		mes "[Pet Namer]";
		mes "Name too long!";
		mes "Maximum: 24 characters";
		close;
	}
	
	// Save name
	$pet_name$ = .@pet_name$;
	
	mes "[Pet Namer]";
	mes "Pet named: ^0000FF" + .@pet_name$ + "^000000";
	close;
}
```

---

## 🛡️ Input Validation (CRITICAL!)

### Why Validate?

```
WITHOUT VALIDATION:        WITH VALIDATION:
├─ Player enters -999     ├─ Blocks negatives
├─ Player enters 0        ├─ Forces minimum
├─ Player spams           ├─ Limits maximum
└─ EXPLOITS!              └─ SECURE!
```

### Validation Checklist

```javascript
// ✅ ALWAYS VALIDATE:

// 1. Value is not zero/empty
if (.@value == 0) {
	mes "Invalid value!";
	close;
}

// 2. Within expected range
if (.@value < 1 || .@value > 1000) {
	mes "Value out of range!";
	close;
}

// 3. Player has resources
if (Zeny < .@value) {
	mes "Insufficient Zeny!";
	close;
}

// 4. String not empty
if (.@text$ == "") {
	mes "Enter something!";
	close;
}

// 5. String length
if (getstrlen(.@text$) > 24) {
	mes "Text too long!";
	close;
}
```

---

## 🎨 `prompt` Command - Custom Message

**WHAT IT DOES:**
- Same as `input`, but with personalized message in input box

**Syntax:**

```javascript
prompt("Message here", .@variable);
prompt("Message here", .@variable, min, max);
```

**Example:**

```javascript
mes "[Bank]";
mes "How much would you like to deposit?";
next;

prompt("Amount to deposit:", .@amount, 1, Zeny);
//      │                    │          │  └─ Max = current Zeny
//      │                    │          └─ Min = 1
//      │                    └─ Variable
//      └─ Message in input box

mes "[Bank]";
mes "Deposited: " + .@amount + "z";
close;
```

**Visual difference:**

```
input:                  prompt:
┌──────────────┐       ┌───────────────────────┐
│ [ ______ ]   │       │ Amount to deposit:    │
│      [OK]    │       │ [ ______ ]      [OK]  │
└──────────────┘       └───────────────────────┘
                        ↑ Custom message
```

---

## 📊 Complete Examples

### Example 1: Purchase System with Quantity

```javascript
prontera,150,150,4	script	Item Shop	4_M_BARBER	{
	
	.item_id = 501;      // Red Potion
	.item_price = 50;
	.item_name$ = "Red Potion";
	
	mes "[Shop]";
	mes "^FF0000" + .item_name$ + "^000000";
	mes "Price: ^FFD700" + .item_price + "z^000000 each";
	next;
	
	mes "[Shop]";
	mes "How many would you like to buy?";
	next;
	
	// Input with limit based on Zeny
	.@max_affordable = Zeny / .item_price;
	
	if (.@max_affordable == 0) {
		mes "[Shop]";
		mes "^FF0000You don't have enough Zeny!^000000";
		mes "Required: " + .item_price + "z";
		close;
	}
	
	input .@amount, 1, .@max_affordable;
	
	// Calculate total cost
	.@total_cost = .@amount * .item_price;
	
	// Confirm
	mes "[Shop]";
	mes "Purchase summary:";
	mes "─────────────";
	mes "Item: " + .item_name$;
	mes "Quantity: " + .@amount;
	mes "Total cost: ^FFD700" + .@total_cost + "z^000000";
	next;
	
	mes "[Shop]";
	mes "Confirm purchase?";
	next;
	
	if (select("Yes:No") == 2) {
		mes "[Shop]";
		mes "Purchase cancelled.";
		close;
	}
	
	// Check weight
	if (checkweight(.item_id, .@amount) == 0) {
		mes "[Shop]";
		mes "^FF0000Inventory too heavy!^000000";
		close;
	}
	
	// Process purchase
	Zeny -= .@total_cost;
	getitem .item_id, .@amount;
	
	mes "[Shop]";
	mes "^00FF00Purchase completed!^000000";
	mes " ";
	mes "You received:";
	mes "^0000FF" + .@amount + "x " + .item_name$ + "^000000";
	close;
}
```

### Example 2: Password System

```javascript
prontera,150,150,4	script	Safe	4_M_ORIENT01	{
	
	.correct_password$ = "1234";  // Config
	
	mes "[Safe]";
	mes "This safe is locked.";
	mes "Enter the password:";
	next;
	
	input .@password$;
	
	// Validate empty
	if (.@password$ == "") {
		mes "[Safe]";
		mes "You didn't enter anything!";
		close;
	}
	
	// Check password
	if (.@password$ != .correct_password$) {
		mes "[Safe]";
		mes "^FF0000Incorrect password!^000000";
		
		// Increment wrong attempts
		@safe_attempts++;
		
		if (@safe_attempts >= 3) {
			mes " ";
			mes "^FF0000ALARM ACTIVATED!^000000";
			sc_start SC_STONE, 5000, 0;  // Petrify 5s
		}
		
		close;
	}
	
	// Correct password!
	mes "[Safe]";
	mes "^00FF00Correct password!^000000";
	mes "The safe opened...";
	next;
	
	// Reset attempts
	@safe_attempts = 0;
	
	mes "[Safe]";
	mes "You found:";
	mes "• 10,000 Zeny";
	mes "• 1x Elunium";
	
	Zeny += 10000;
	getitem 985, 1;  // Elunium
	
	// Mark safe as opened
	#safe_opened = 1;
	
	close;
}
```

### Example 3: Item Search

```javascript
prontera,150,150,4	script	Item Finder	4_M_SAGE_C	{
	
	mes "[Item Finder]";
	mes "Enter the name of the item";
	mes "you want to search for:";
	next;
	
	input .@item_name$;
	
	// Validate
	if (.@item_name$ == "") {
		mes "[Item Finder]";
		mes "Enter a valid name!";
		close;
	}
	
	// Search item (getiteminfo)
	.@item_id = getitemid(.@item_name$);
	
	if (.@item_id == -1) {
		mes "[Item Finder]";
		mes "^FF0000Item not found:^000000";
		mes .@item_name$;
		close;
	}
	
	// Display information
	mes "[Item Finder]";
	mes "^00FF00Item Found!^000000";
	mes "────────────";
	mes "Name: ^0000FF" + getitemname(.@item_id) + "^000000";
	mes "ID: " + .@item_id;
	mes "Type: " + getiteminfo(.@item_id, ITEMINFO_TYPE);
	mes "Weight: " + getiteminfo(.@item_id, ITEMINFO_WEIGHT);
	close;
}
```

---

## ⚠️ Common Errors

### Error 1: Not Validating

```javascript
// ❌ WRONG:
input .@amount;
Zeny -= .@amount;  // Player can enter 0 or negative!

// ✅ CORRECT:
input .@amount, 1, 1000000;
if (Zeny < .@amount) {
	mes "Insufficient Zeny!";
	close;
}
Zeny -= .@amount;
```

### Error 2: Forgetting $ for String

```javascript
// ❌ WRONG:
input .@name;  // Will capture as number!

// ✅ CORRECT:
input .@name$;  // $ indicates string
```

### Error 3: Not Checking Empty

```javascript
// ❌ WRONG:
input .@text$;
mes "You said: " + .@text$;  // Can be empty!

// ✅ CORRECT:
input .@text$;
if (.@text$ == "") {
	mes "Enter something!";
	close;
}
mes "You said: " + .@text$;
```

---

## 📚 Lesson Summary

You learned:

✅ **input** - Capture numbers and text  
✅ **Limits** - min/max for security  
✅ **prompt** - Input with custom message  
✅ **Validation** - ALWAYS validate inputs  
✅ **Strings** - Use $ for text  
✅ **getstrlen** - Check string length  
✅ **Security** - Prevent exploits  

### Secure Input Checklist

- [ ] Uses min/max limits when possible?
- [ ] Validates if value is not zero/empty?
- [ ] Checks resources before processing?
- [ ] Checks string lengths?
- [ ] Confirms important operations?
- [ ] Handles cancellation case?
- [ ] Clear error messages?

---

## 🔗 Next Steps

**Next Lesson:** Emotion and Cutin - Visual Expressions

You'll learn:
- Emotions (facial expressions)
- Cutins (character images)
- Visual effects
- Effect timing
- Create cinematic dialogs

**Prepare for:** Giving visual life to NPCs!

---

**[→ Next Lesson: Emotion and Cutin](lesson-04-emotion-cutin.md)**

[← Previous Lesson](lesson-02-menu-select.md) | [Back to Module](README.md)
