# Lesson 04: Ternary Operator - Compact Conditionals

## 🎯 Lesson Objective

Master the ternary operator to create compact and elegant conditionals in simple situations, understanding when to use this technique instead of full if/else, and how to combine multiple ternaries in a readable way.

**Estimated duration:** 1h  
**Level:** Intermediate  
**Prerequisite:** Lessons 01-03

---

## 📖 What Is the Ternary Operator?

The ternary operator is a **COMPACT** way of writing if/else when you only want to **ASSIGN A VALUE** based on a condition.

### Real World Analogy

```
SIMPLE QUESTION:

"Are you 18 years or older?"
├─ YES → "Adult"
└─ NO → "Minor"

vs.

NORMAL CODE:
if (age >= 18) {
    .@status$ = "Adult";
} else {
    .@status$ = "Minor";
}

TERNARY CODE:
.@status$ = (age >= 18) ? "Adult" : "Minor";
```

**One line vs five lines!**

---

## 💡 Ternary Syntax

### Basic Structure

```javascript
VARIABLE = (CONDITION) ? VALUE_IF_TRUE : VALUE_IF_FALSE;
```

### Components

```
(condition)         → Boolean test
?                   → "then" (if)
value_true          → Returns if true
:                   → "else" (else)
value_false         → Returns if false
```

### Visualization

```
         ┌──────────┐
         │ CONDITION│
         └────┬─────┘
              │
      ┌───────┴───────┐
      │               │
    TRUE            FALSE
      │               │
      ▼               ▼
  Value A         Value B
      │               │
      └───────┬───────┘
              ▼
           RESULT
```

---

## 📊 Comparison: if/else vs Ternary

### Example 1: Simple Assignment

```javascript
// ❌ WITH IF/ELSE (Verbose)
if (BaseLevel >= 50) {
    .@category$ = "High";
} else {
    .@category$ = "Low";
}

// ✅ WITH TERNARY (Compact)
.@category$ = (BaseLevel >= 50) ? "High" : "Low";
```

### Example 2: Discounted Price

```javascript
// ❌ WITH IF/ELSE
if (#vip == 1) {
    .@price = 80;
} else {
    .@price = 100;
}

// ✅ WITH TERNARY
.@price = (#vip == 1) ? 80 : 100;
```

### Example 3: Personalized Message

```javascript
// ❌ WITH IF/ELSE
if (Sex == 1) {
    .@pronoun$ = "Welcome";
} else {
    .@pronoun$ = "Welcome";
}

// ✅ WITH TERNARY
.@pronoun$ = (Sex == 1) ? "Welcome sir" : "Welcome madam";
```

---

## 🎮 Practical Examples

### Example 1: Shop with VIP Discount

```javascript
prontera,150,150,4	script	VIP Shop	4_M_04	{
	
	mes "[Shopkeeper]";
	mes "Welcome!";
	next;
	
	// ══════════════════════════════════════════════════════
	// PRICE BASED ON VIP (TERNARY)
	// ══════════════════════════════════════════════════════
	
	// Price: VIP pays 80z, normal pays 100z
	.@price = (#vip == 1) ? 80 : 100;
	
	// Message: different for VIP
	.@msg$ = (#vip == 1) ? "^00FF00(VIP Discount!)^000000" : "";
	
	mes "[Shopkeeper]";
	mes "Red Potion: ^FFD700" + .@price + "z^000000 " + .@msg$;
	next;
	
	if (select("Buy:Exit") == 2) {
		mes "[Shopkeeper]";
		mes "Come back soon!";
		close;
	}
	
	// Check Zeny
	if (Zeny < .@price) {
		mes "[Shopkeeper]";
		mes "Insufficient Zeny!";
		close;
	}
	
	// Buy
	Zeny -= .@price;
	getitem 501, 1;
	
	mes "[Shopkeeper]";
	mes "Thank you!";
	
	// Savings shown (ternary)
	.@savings = (#vip == 1) ? 20 : 0;
	
	if (.@savings > 0) {
		mes "^00FF00You saved " + .@savings + "z!^000000";
	}
	
	close;
}
```

### Example 2: Polite Guard

```javascript
prontera,155,155,4	script	Polite Guard	4_M_JOB_KNIGHT1	{
	
	// ══════════════════════════════════════════════════════
	// GREETING BASED ON GENDER (TERNARY)
	// ══════════════════════════════════════════════════════
	
	.@greeting$ = (Sex == 1) ? "Welcome sir" : "Welcome madam";
	.@treatment$ = (Sex == 1) ? "sir" : "madam";
	
	mes "[Guard]";
	mes .@greeting$ + " to Prontera!";
	next;
	
	// ══════════════════════════════════════════════════════
	// TREATMENT BASED ON LEVEL (TERNARY)
	// ══════════════════════════════════════════════════════
	
	.@title$ = (BaseLevel >= 70) ? "veteran" : "adventurer";
	
	mes "[Guard]";
	mes "How can I help you, " + .@title$ + "?";
	next;
	
	// ══════════════════════════════════════════════════════
	// ACCESS BASED ON LEVEL (TERNARY)
	// ══════════════════════════════════════════════════════
	
	.@can_enter = (BaseLevel >= 50) ? 1 : 0;
	
	if (.@can_enter == 1) {
		emotion e_ok;
		mes "[Guard]";
		mes "You may pass, " + .@treatment$ + "!";
		warp "prt_are01", 100, 100;
		end;
	}
	else {
		emotion e_sry;
		mes "[Guard]";
		mes "Sorry, " + .@treatment$ + ".";
		mes "Minimum level: 50";
		mes "Your level: " + BaseLevel;
	}
	
	close;
}
```

### Example 3: Classification System

```javascript
prontera,160,160,4	script	Classifier	4_M_SAGE_C	{
	
	mes "[Classifier]";
	mes "I'll evaluate your character!";
	next;
	
	// ══════════════════════════════════════════════════════
	// MULTIPLE TERNARIES
	// ══════════════════════════════════════════════════════
	
	// Level
	.@level_cat$ = (BaseLevel >= 99) ? "MAX" : 
	               (BaseLevel >= 70) ? "High" : 
	               (BaseLevel >= 40) ? "Medium" : "Low";
	
	// STR
	.@str_cat$ = (Str >= 80) ? "Strong" : "Normal";
	
	// INT
	.@int_cat$ = (Int >= 80) ? "Intelligent" : "Normal";
	
	// DEX
	.@dex_cat$ = (Dex >= 80) ? "Agile" : "Normal";
	
	// Zeny
	.@zeny_cat$ = (Zeny >= 1000000) ? "Rich" : 
	              (Zeny >= 100000) ? "Stable" : "Poor";
	
	mes "[Classifier]";
	mes "^00FF00═══ EVALUATION ═══^000000";
	mes " ";
	mes "Level: ^FFD700" + .@level_cat$ + "^000000 (" + BaseLevel + ")";
	mes "Strength: ^FFD700" + .@str_cat$ + "^000000 (STR " + Str + ")";
	mes "Intel: ^FFD700" + .@int_cat$ + "^000000 (INT " + Int + ")";
	mes "Dex: ^FFD700" + .@dex_cat$ + "^000000 (DEX " + Dex + ")";
	mes "Status: ^FFD700" + .@zeny_cat$ + "^000000 (" + Zeny + "z)";
	next;
	
	// Overall classification (nested ternary)
	.@points = 0;
	.@points += (BaseLevel >= 70) ? 1 : 0;
	.@points += (Str >= 80) ? 1 : 0;
	.@points += (Int >= 80) ? 1 : 0;
	.@points += (Dex >= 80) ? 1 : 0;
	.@points += (Zeny >= 100000) ? 1 : 0;
	
	.@class$ = (.@points >= 4) ? "^FFD700ELITE^000000" :
	           (.@points >= 3) ? "^00FF00ADVANCED^000000" :
	           (.@points >= 2) ? "^0000FFINTERMEDIATE^000000" : "^777777BEGINNER^000000";
	
	mes "[Classifier]";
	mes "Overall classification: " + .@class$;
	mes "Score: " + .@points + "/5";
	
	close;
}
```

---

## 🔀 Nested Ternaries

### Simple (Recommended)

```javascript
// 3 levels - OK
.@msg$ = (val >= 100) ? "High" :
         (val >= 50)  ? "Medium" : "Low";
```

### Complex (Avoid!)

```javascript
// ❌ TOO NESTED - Hard to read
.@msg$ = (a > 5) ? ((b > 3) ? "A" : "B") : ((c > 2) ? "C" : "D");

// ✅ BETTER - Use if/else
if (a > 5) {
    .@msg$ = (b > 3) ? "A" : "B";
} else {
    .@msg$ = (c > 2) ? "C" : "D";
}
```

### Golden Rule

```
TERNARY:                      IF/ELSE:
├─ Simple assignment          ├─ Multiple actions
├─ One line                   ├─ Complex logic
├─ Easy to read               ├─ Debugging needed
└─ Maximum 2-3 levels         └─ More than 3 levels
```

---

## 🎯 Common Use Cases

### 1. Discounted Price

```javascript
.@price = (vip) ? 80 : 100;
```

### 2. Gender Pronoun

```javascript
.@pronoun$ = (Sex == 1) ? "he" : "she";
```

### 3. Color Based on Condition

```javascript
.@color$ = (hp > 50) ? "^00FF00" : "^FF0000";
```

### 4. Access Granted/Denied

```javascript
.@access = (level >= 50) ? 1 : 0;
```

### 5. Quantity with Bonus

```javascript
.@qty = (event_active) ? 2 : 1;
getitem 501, .@qty;
```

### 6. Status Text

```javascript
.@status$ = (online) ? "Online" : "Offline";
```

### 7. Icon/Emoji

```javascript
.@icon$ = (complete) ? "✓" : "✗";
```

### 8. Min/Max Value

```javascript
.@val = (input > 100) ? 100 : input;  // Cap at 100
.@val = (input < 1) ? 1 : input;      // Minimum 1
```

---

## ⚠️ Common Mistakes

### Error 1: Forgetting Parentheses

```javascript
// ❌ ERROR - Incorrect precedence
.@msg$ = BaseLevel >= 50 ? "High" : "Low";

// ✅ CORRECT - With parentheses
.@msg$ = (BaseLevel >= 50) ? "High" : "Low";
```

### Error 2: Multiple Actions

```javascript
// ❌ ERROR - Ternary doesn't support multiple actions
.@val = (cond) ? (a = 1; b = 2) : (a = 3; b = 4);

// ✅ CORRECT - Use if/else
if (cond) {
    a = 1;
    b = 2;
} else {
    a = 3;
    b = 4;
}
```

### Error 3: Too Nested Ternary

```javascript
// ❌ HARD TO READ
.@x = (a) ? (b ? (c ? 1 : 2) : 3) : 4;

// ✅ CLEARER
if (a) {
    if (b) {
        .@x = (c) ? 1 : 2;
    } else {
        .@x = 3;
    }
} else {
    .@x = 4;
}
```

### Error 4: Incompatible Types

```javascript
// ⚠️ CAREFUL - Mixing types
.@val = (cond) ? "text" : 123;  // String or Int?

// ✅ BETTER - Same type
.@val = (cond) ? 1 : 0;  // Both Int
```

---

## 📊 Complete Example: Dynamic Buff System

```javascript
//═══════════════════════════════════════════════════════════
// BUFFER WITH DYNAMIC PRICES AND BUFFS (TERNARIES)
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Dynamic Buffer	4_F_SISTER	{
	
	mes "[Buffer]";
	mes "Buffs available!";
	next;
	
	// ══════════════════════════════════════════════════════
	// DYNAMIC PRICES (TERNARIES)
	// ══════════════════════════════════════════════════════
	
	// VIP pays 50%, Level 70+ pays 70%, others 100%
	.@discount = (#vip == 1) ? 50 : 
	             (BaseLevel >= 70) ? 70 : 100;
	
	.@price_blessing = 1000 * .@discount / 100;
	.@price_agi = 1500 * .@discount / 100;
	.@price_combo = 2000 * .@discount / 100;
	
	mes "[Buffer]";
	mes "^00FF00Your prices:^000000";
	mes "Blessing: ^FFD700" + .@price_blessing + "z^000000";
	mes "Increase AGI: ^FFD700" + .@price_agi + "z^000000";
	mes "Combo: ^FFD700" + .@price_combo + "z^000000";
	next;
	
	// Show discount
	if (.@discount < 100) {
		mes "[Buffer]";
		mes "^00FF00Discount: " + (100 - .@discount) + "%^000000";
		next;
	}
	
	// ══════════════════════════════════════════════════════
	// MENU
	// ══════════════════════════════════════════════════════
	
	.@choice = select(
		"Blessing (" + .@price_blessing + "z):" +
		"Increase AGI (" + .@price_agi + "z):" +
		"Combo (" + .@price_combo + "z):" +
		"Exit"
	);
	
	// ══════════════════════════════════════════════════════
	// PROCESS CHOICE (TERNARIES)
	// ══════════════════════════════════════════════════════
	
	switch (.@choice) {
		case 1:  // Blessing
			.@current_price = .@price_blessing;
			.@buff_id = SC_BLESSING;
			.@buff_name$ = "Blessing";
			.@buff_level = (BaseLevel >= 70) ? 10 : 5;
			break;
		
		case 2:  // Increase AGI
			.@current_price = .@price_agi;
			.@buff_id = SC_INC_AGI;
			.@buff_name$ = "Increase AGI";
			.@buff_level = (BaseLevel >= 70) ? 10 : 5;
			break;
		
		case 3:  // Combo
			.@current_price = .@price_combo;
			.@buff_id = -1;  // Special
			.@buff_name$ = "Combo (Blessing + AGI)";
			break;
		
		case 4:  // Exit
			mes "[Buffer]";
			mes "Come back soon!";
			close;
	}
	
	// ══════════════════════════════════════════════════════
	// CHECK ZENY
	// ══════════════════════════════════════════════════════
	
	if (Zeny < .@current_price) {
		emotion e_cash;
		mes "[Buffer]";
		mes "Insufficient Zeny!";
		mes "Required: ^FFD700" + .@current_price + "z^000000";
		mes "You have: ^FF0000" + Zeny + "z^000000";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// APPLY BUFF
	// ══════════════════════════════════════════════════════
	
	Zeny -= .@current_price;
	
	// Duration: VIP = 30min, Level 70+ = 20min, others = 10min
	.@duration = (#vip == 1) ? 1800000 :
	             (BaseLevel >= 70) ? 1200000 : 600000;
	
	if (.@buff_id == -1) {
		// Combo
		sc_start SC_BLESSING, .@duration, 10;
		sc_start SC_INC_AGI, .@duration, 10;
	} else {
		// Single buff
		sc_start .@buff_id, .@duration, .@buff_level;
	}
	
	emotion e_no1;
	specialeffect2 EF_BLESSING;
	
	mes "[Buffer]";
	mes "^00FF00" + .@buff_name$ + " applied!^000000";
	next;
	
	// Information (ternaries)
	.@dur_min = .@duration / 60000;
	.@dur_text$ = (.@dur_min >= 60) ? (.@dur_min/60) + " hours" : .@dur_min + " minutes";
	
	mes "[Buffer]";
	mes "Level: ^FFD700" + .@buff_level + "^000000";
	mes "Duration: ^FFD700" + .@dur_text$ + "^000000";
	
	close;
}
```

---

## 📚 Summary

You learned:

✅ **Ternary syntax** - (cond) ? val1 : val2  
✅ **When to use** - Simple assignments  
✅ **When NOT to use** - Multiple actions  
✅ **Nested ternaries** - Up to 2-3 levels  
✅ **Use cases** - Price, pronoun, status  
✅ **Common errors** - What to avoid  
✅ **Practical examples** - Shop, guard, buffer  

### Mastery Checklist

- [ ] Understand (condition) ? true : false syntax?
- [ ] Know when to use ternary vs if/else?
- [ ] Can nest 2-3 levels?
- [ ] Avoid overly complex ternaries?
- [ ] Use for simple assignments?

### Quick Guide: Use or Don't Use?

```
✅ USE TERNARY:
- Assign a value based on condition
- One line, easy to read
- Simple condition
- Values of same type

❌ USE IF/ELSE:
- Multiple actions per branch
- Complex logic
- More than 3 levels
- Debugging needed
```

### Bonus: Ternary Tips

```javascript
// Cap value at maximum
.@val = (.@val > 100) ? 100 : .@val;

// Default value if zero
.@val = (.@val == 0) ? 10 : .@val;

// Toggle boolean
.@flag = (.@flag == 1) ? 0 : 1;

// Color by HP%
.@color$ = (Hp*100/MaxHp > 50) ? "^00FF00" : "^FF0000";

// Plural/Singular
.@text$ = (.@qty == 1) ? "item" : "items";
```

---

**[→ Next Lesson: Boolean Logic (AND, OR, NOT)](lesson-05-boolean-logic.md)**

[← Previous Lesson](lesson-03-switch-case.md) | [Back to Module](README.md)
