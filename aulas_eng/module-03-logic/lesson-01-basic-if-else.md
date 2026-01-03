# Lesson 01: Basic if/else - Conditional Fundamentals

## 🎯 Lesson Objective

Completely master the `if/else` conditional structure, understanding how to create decisions in code, validate conditions and control execution flow based on different scenarios.

**Estimated duration:** 1h 30min  
**Level:** Fundamental  
**Prerequisite:** Module 1 complete

---

## 📖 Why Are Conditionals Fundamental?

Conditionals are the **SOUL of programming**. Without them, your code would ALWAYS do the same thing, no exceptions!

### Real World Analogy

```
WITHOUT IF/ELSE:               WITH IF/ELSE:
═══════════════                 ═══════════════

"Everyone enters"              "IF age >= 18, enter"
                                "ELSE, don't enter"

"Everyone pays 100z"           "IF VIP, pay 50z"
                                "ELSE, pay 100z"

"Everyone gets buff"           "IF level >= 50, strong buff"
                                "ELSE, weak buff"
```

**Conditionals** = Your code **THINKS** and **DECIDES**!

---

## 💡 if/else Anatomy

### Basic Structure

```javascript
if (CONDITION) {
	// CODE if condition is TRUE
}
```

### Visualization

```
     ┌──────────┐
     │ CONDITION │
     └────┬─────┘
          │
    ┌─────┴─────┐
    │           │
  TRUE       FALSE
    │           │
    ▼           ▼
 EXECUTE      SKIP
```

### With else

```javascript
if (CONDITION) {
	// If TRUE
} else {
	// If FALSE
}
```

### Complete Visualization

```
       ┌──────────┐
       │ CONDITION │
       └────┬─────┘
            │
      ┌─────┴─────┐
      │           │
    TRUE       FALSE
      │           │
      ▼           ▼
 ┌─────────┐ ┌─────────┐
 │ Block A │ │ Block B │
 └─────────┘ └─────────┘
      │           │
      └─────┬─────┘
            ▼
       CONTINUES
```

---

## 🔍 Comparison Operators

### Basic Operators

```javascript
==   // Equal to
!=   // Different from
>    // Greater than
<    // Less than
>=   // Greater or equal
<=   // Less or equal
```

### Examples Table

```
OPERATOR    EXAMPLE           RESULT
════════    ═════════         ═════════
==          5 == 5            true
==          5 == 6            false
!=          5 != 6            true
>           10 > 5            true
<           5 < 10            true
>=          5 >= 5            true
<=          5 <= 4            false
```

---

## 📊 Progressive Examples

### Example 1: Simple if

```javascript
prontera,150,150,4	script	Doorman	4_M_JOB_KNIGHT1	{
	
	mes "[Doorman]";
	mes "Age?";
	next;
	
	input .@age;
	
	// ══════ SIMPLE IF ══════
	if (.@age >= 18) {
		mes "[Doorman]";
		mes "You may enter!";
	}
	
	close;
}
```

**Analysis:**
- If age >= 18: shows "You may enter"
- If age < 18: shows NOTHING, just closes

### Example 2: Complete if/else

```javascript
prontera,150,150,4	script	Doorman	4_M_JOB_KNIGHT1	{
	
	mes "[Doorman]";
	mes "Age?";
	next;
	
	input .@age;
	
	// ══════ IF/ELSE ══════
	if (.@age >= 18) {
		// TRUE BLOCK
		emotion e_ok;
		mes "[Doorman]";
		mes "You may enter!";
	}
	else {
		// FALSE BLOCK
		emotion e_sry;
		mes "[Doorman]";
		mes "Too young, sorry.";
	}
	
	close;
}
```

**Analysis:**
- If age >= 18: emotion OK + "You may enter"
- If age < 18: emotion SRY + "Too young"
- ALWAYS executes ONE of the blocks

### Example 3: if/else if/else (Multiple Conditions)

```javascript
prontera,150,150,4	script	Classifier	4_M_SAGE_C	{
	
	mes "[Classifier]";
	mes "Your level is " + BaseLevel;
	next;
	
	mes "[Classifier]";
	
	// ══════ MULTIPLE CONDITIONS ══════
	if (BaseLevel < 20) {
		mes "You are a ^00FF00NEWBIE^000000!";
	}
	else if (BaseLevel < 50) {
		mes "You are ^0000FFINTERMEDIATE^000000!";
	}
	else if (BaseLevel < 99) {
		mes "You are ^FFD700ADVANCED^000000!";
	}
	else {
		mes "You are a ^FF0000MASTER^000000!";
	}
	
	close;
}
```

**Execution Flow:**

```
BaseLevel = 15:
├─ if (15 < 20)    → TRUE! → "NEWBIE"
└─ [Stops here, doesn't test the rest]

BaseLevel = 35:
├─ if (35 < 20)    → FALSE
├─ else if (35 < 50) → TRUE! → "INTERMEDIATE"
└─ [Stops here]

BaseLevel = 99:
├─ if (99 < 20)    → FALSE
├─ else if (99 < 50) → FALSE
├─ else if (99 < 99) → FALSE
└─ else             → "MASTER"
```

---

## 🎮 Complete Example: Access System

```javascript
//═══════════════════════════════════════════════════════════
// ACCESS SYSTEM WITH MULTIPLE VALIDATIONS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	VIP Guard	4_M_JOB_KNIGHT1	{
	
	mes "[VIP Guard]";
	mes "Halt!";
	mes "This is the VIP area!";
	next;
	
	// ══════════════════════════════════════════════════════
	// VALIDATION 1: MINIMUM LEVEL
	// ══════════════════════════════════════════════════════
	
	mes "[VIP Guard]";
	mes "Checking level...";
	next;
	
	if (BaseLevel < 50) {
		// LOW LEVEL - ACCESS DENIED
		emotion e_an;
		
		mes "[VIP Guard]";
		mes "^FF0000ACCESS DENIED!^000000";
		mes " ";
		mes "Minimum level: ^FFD70050^000000";
		mes "Your level: ^FF0000" + BaseLevel + "^000000";
		next;
		
		mes "[VIP Guard]";
		mes "Come back when you're stronger!";
		close;
	}
	
	// If reached here, level >= 50
	emotion e_ok;
	
	mes "[VIP Guard]";
	mes "✓ Level OK (" + BaseLevel + ")";
	next;
	
	// ══════════════════════════════════════════════════════
	// VALIDATION 2: HAS TICKET?
	// ══════════════════════════════════════════════════════
	
	mes "[VIP Guard]";
	mes "Checking VIP ticket...";
	next;
	
	if (countitem(7227) < 1) {
		// DOESN'T HAVE TICKET
		emotion e_dots;
		
		mes "[VIP Guard]";
		mes "You don't have a ^FFD700VIP Ticket^000000!";
		next;
		
		mes "[VIP Guard]";
		mes "I can sell one for ^FFD70010,000 Zeny^000000.";
		mes "Want to buy?";
		next;
		
		if (select("Yes:No") == 2) {
			mes "[VIP Guard]";
			mes "Then you can't enter!";
			close;
		}
		
		// Wants to buy
		if (Zeny < 10000) {
			emotion e_cash;
			
			mes "[VIP Guard]";
			mes "You don't have money!";
			mes " ";
			mes "Required: ^FFD70010,000z^000000";
			mes "You have: ^FF0000" + Zeny + "z^000000";
			close;
		}
		
		// HAS MONEY!
		Zeny -= 10000;
		getitem 7227, 1;
		
		emotion e_thx;
		
		mes "[VIP Guard]";
		mes "VIP Ticket acquired!";
		next;
	}
	
	// If reached here, has ticket
	emotion e_ok;
	
	mes "[VIP Guard]";
	mes "✓ VIP Ticket confirmed!";
	next;
	
	// ══════════════════════════════════════════════════════
	// VALIDATION 3: COOLDOWN (ENTERED TODAY?)
	// ══════════════════════════════════════════════════════
	
	.@today = gettime(5);  // Day of month
	
	if (#vip_last_day == .@today) {
		// ALREADY ENTERED TODAY
		emotion e_sry;
		
		mes "[VIP Guard]";
		mes "You already entered today!";
		mes "Only ^FFD7001 entry per day^000000!";
		next;
		
		mes "[VIP Guard]";
		mes "Come back tomorrow!";
		close;
	}
	
	// First time today
	emotion e_ok;
	
	mes "[VIP Guard]";
	mes "✓ First entry today!";
	next;
	
	// ══════════════════════════════════════════════════════
	// ALL VALIDATIONS PASSED!
	// ══════════════════════════════════════════════════════
	
	emotion e_no1;
	specialeffect2 EF_ANGEL;
	
	mes "[VIP Guard]";
	mes "^00FF00ACCESS GRANTED!^000000";
	mes " ";
	mes "✓ Level: " + BaseLevel;
	mes "✓ Ticket: OK";
	mes "✓ Cooldown: OK";
	next;
	
	// Consume ticket
	delitem 7227, 1;
	
	// Mark today's entry
	#vip_last_day = .@today;
	
	mes "[VIP Guard]";
	mes "Welcome to VIP area!";
	mes "*opens gate*";
	next;
	
	// TELEPORT
	warp "prt_are01", 100, 100;
	end;
}
```

### Flow Analysis

```
VALIDATION FLOW:

1. Level < 50?
   ├─ YES → DENIED (closes)
   └─ NO → Continues ↓

2. Has Ticket?
   ├─ NO → Want to buy?
   │        ├─ NO → DENIED (closes)
   │        └─ YES → Has Zeny?
   │                 ├─ NO → DENIED (closes)
   │                 └─ YES → Buys ticket → Continues ↓
   └─ YES → Continues ↓

3. Entered today?
   ├─ YES → DENIED (closes)
   └─ NO → Continues ↓

4. ACCESS GRANTED!
   └─ Teleports to VIP area
```

---

## 🧪 Common Use Cases

### 1. Level Validation

```javascript
if (BaseLevel < 10) {
	mes "Too weak!";
	close;
}
```

### 2. Check Item

```javascript
if (countitem(501) < 10) {
	mes "Need 10 Red Potions!";
	close;
}
```

### 3. Check Zeny

```javascript
if (Zeny < 1000) {
	mes "Insufficient Zeny!";
	close;
}
```

### 4. Check Class

```javascript
if (Class != Job_Swordman) {
	mes "Swordman only!";
	close;
}
```

### 5. Check Party

```javascript
if (getcharid(1) == 0) {
	mes "You need to be in a party!";
	close;
}
```

### 6. Check Guild

```javascript
if (getcharid(2) == 0) {
	mes "You need to be in a guild!";
	close;
}
```

### 7. Time

```javascript
.@hour = gettime(3);

if (.@hour >= 20 || .@hour < 6) {
	mes "Closed! (20h - 6h)";
	close;
}
```

### 8. Weight

```javascript
if (Weight >= MaxWeight * 90 / 100) {
	mes "Inventory almost full!";
	close;
}
```

---

## ⚠️ Common Errors

### Error 1: Using = instead of ==

```javascript
// ❌ WRONG
if (BaseLevel = 50) {  // This ASSIGNS 50!
	mes "Level 50!";
}

// ✅ CORRECT
if (BaseLevel == 50) {  // This COMPARES
	mes "Level 50!";
}
```

### Error 2: Forgetting Braces

```javascript
// ❌ DANGEROUS (works but confusing)
if (BaseLevel < 50)
	mes "Line 1";
	mes "Line 2";  // Always executes!

// ✅ CORRECT
if (BaseLevel < 50) {
	mes "Line 1";
	mes "Line 2";
}
```

### Error 3: Inverted Logic

```javascript
// ❌ CONFUSING
if (BaseLevel < 50) {
	// Nothing here
}
else {
	mes "High level!";
}

// ✅ CLEARER
if (BaseLevel >= 50) {
	mes "High level!";
}
```

### Error 4: Not Using else When Needed

```javascript
// ❌ BAD (tests twice)
if (BaseLevel >= 50) {
	mes "High!";
}
if (BaseLevel < 50) {
	mes "Low!";
}

// ✅ GOOD (tests once)
if (BaseLevel >= 50) {
	mes "High!";
}
else {
	mes "Low!";
}
```

---

## 🎯 Practical Exercises

### Exercise 1: Simple Doorman

Create an NPC that:
- Asks age
- If >= 18: allows entry
- If < 18: denies entry

### Exercise 2: Shop with Discount

Create an NPC that:
- Sells Red Potion
- Normal price: 100z
- If level >= 50: discount to 80z

### Exercise 3: Quest Validator

Create an NPC that:
- Checks if player has:
  - Level >= 30
  - 10x Jellopy (909)
  - 5,000 Zeny
- If YES: gives reward
- If NO: says what's missing

### Exercise 4: Strength Classifier

Create an NPC that classifies player:
- STR < 30: "Weak"
- STR 30-59: "Medium"
- STR 60-89: "Strong"
- STR >= 90: "Very Strong"

---

## 📚 Summary

You learned:

✅ **if/else syntax** - Complete structure  
✅ **Comparison operators** - ==, !=, >, <, >=, <=  
✅ **Simple if** - One condition  
✅ **if/else** - Two possibilities  
✅ **if/else if/else** - Multiple conditions  
✅ **Chained validations** - Multiple checks  
✅ **Common use cases** - Level, item, zeny, etc  
✅ **Common errors** - What to avoid  
✅ **Execution flow** - How code decides  

### Mastery Checklist

- [ ] Understand difference between = and ==?
- [ ] Know when to use else?
- [ ] Can create multiple validations?
- [ ] Understand if/else if/else flow?
- [ ] Avoid common errors?

---

**[→ Next Lesson: Nested if/else](lesson-02-nested-if-else.md)**

[← Previous Lesson: Module 2](../module-02-dialogs/README.md) | [Back to Module](README.md)
