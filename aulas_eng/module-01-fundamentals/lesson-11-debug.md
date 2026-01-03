# Lesson 11: Debug and Scripting Best Practices

## 🎯 Lesson Objective

Master professional debugging techniques, learn code best practices and develop habits that make you an efficient and respected scripter.

**Estimated duration:** 2 hours  
**Level:** Intermediate  
**Type:** Theoretical/Practical

---

## 📖 Why Debug and Best Practices Matter?

```
CODE WITHOUT DEBUG:         CODE WITH DEBUG:
Error → ❌ ???             Error → 🔍 Debug → ✅ Solution
Give up                    Fix quickly
```

```
MESSY CODE:                ORGANIZED CODE:
Hard to maintain           Easy to maintain
Nobody understands         Everyone understands
Hidden bugs                Obvious bugs
```

### Real World Analogy

```
MESSY KITCHEN:             ORGANIZED KITCHEN:
├─ Loose ingredients       ├─ Everything labeled
├─ Confusing recipe        ├─ Clear recipe
├─ Mixed tools             ├─ Everything in place
└─ Error = disaster        └─ Error = easy fix

MESSY SCRIPTER:            PROFESSIONAL SCRIPTER:
├─ Confusing variables     ├─ Clear names
├─ No comments             ├─ Well documented
├─ Hard to debug           ├─ Systematic debug
└─ Bad code                └─ Clean code
```

---

## 💡 Debugging Techniques

### 1. `debugmes` - Console Logging

**WHAT IS IT:**
- Displays messages in map-server console
- Invisible to players
- Doesn't interfere with game
- Useful for tracking execution

**Syntax:**

```javascript
debugmes "message";
debugmes expression;
debugmes variable + text;
```

**Basic example:**

```javascript
prontera,150,150,4	script	Test	1_M_01	{
	.@value = 100;
	
	debugmes "Script started";
	debugmes "Value: " + .@value;
	
	.@result = .@value * 2;
	debugmes "Result: " + .@result;
	
	mes "Test completed!";
	close;
}

// MAP-SERVER CONSOLE:
// [Debug]: Script started
// [Debug]: Value: 100
// [Debug]: Result: 200
```

**Advanced use - Checkpoints:**

```javascript
prontera,150,150,4	script	Healer	1_F_PRIEST	{
	debugmes "═══ HEALER: Start ═══";
	
	mes "[Healer]";
	mes "Healing for 500z?";
	next;
	
	if (select("Yes:No") == 2) {
		debugmes "Player cancelled";
		mes "See you later!";
		close;
	}
	
	debugmes "CHECKPOINT 1: Player accepted";
	
	if (Zeny < 500) {
		debugmes "ERROR: Insufficient Zeny (" + Zeny + "z)";
		mes "Insufficient Zeny!";
		close;
	}
	
	debugmes "CHECKPOINT 2: Zeny OK";
	
	Zeny -= 500;
	debugmes "CHECKPOINT 3: Charged 500z";
	
	percentheal 100, 100;
	debugmes "CHECKPOINT 4: Healed";
	
	mes "Healed!";
	debugmes "═══ HEALER: End ═══";
	close;
}

// CONSOLE shows EXACTLY where code went through
```

**When to use `debugmes`:**

```
✓ Track execution flow
✓ See variable values
✓ Detect where code stops
✓ Check conditions (if)
✓ Confirm code runs
```

### 2. `dispbottom` - In-Game Logging

**WHAT IS IT:**
- Displays message on player's screen
- Yellow text at bottom
- Doesn't interrupt dialog
- Useful for quick feedback

**Syntax:**

```javascript
dispbottom "message";
dispbottom "text: " + variable;
```

**Example:**

```javascript
prontera,150,150,4	script	Test	1_M_01	{
	.@count = 0;
	
	for (.@i = 1; .@i <= 5; .@i++) {
		.@count += .@i;
		dispbottom "Counter: " + .@count;
		sleep2 1000;  // 1 second
	}
	
	mes "Sum: " + .@count;
	close;
}

// Player sees on screen (bottom):
// Counter: 1
// Counter: 3
// Counter: 6
// Counter: 10
// Counter: 15
```

**When to use `dispbottom`:**

```
✓ Feedback to player
✓ In-game debug
✓ Non-intrusive warnings
✓ Event progress
```

### 3. Temporary Comments

**Disable code to test:**

```javascript
prontera,150,150,4	script	Test	1_M_01	{
	mes "Start";
	
	// PROBLEMATIC BLOCK - TEMPORARILY DISABLED
	/*
	if (.@error) {
		mes "Error happened!";
		close;
	}
	*/
	
	mes "Continuing without the if";
	close;
}
```

**Advantages:**
- Isolates the problem
- Doesn't lose code
- Tests quickly

### 4. Divide and Conquer

**Technique:** Add checkpoints progressively

```javascript
// PHASE 1: Test until mes
mes "Test 1";
close;

// WORKED? → PHASE 2
mes "Test 1";
next;
mes "Test 2";
close;

// WORKED? → PHASE 3
mes "Test 1";
next;
mes "Test 2";
next;
if (BaseLevel < 10) {
	mes "Low level!";
}
close;

// This way you find EXACTLY where the error is
```

### 5. Edge Case Testing

```javascript
// DON'T JUST TEST:
Zeny = 1000;  // Normal case

// ALSO TEST:
Zeny = 0;       // No money
Zeny = 999;     // Almost enough
Zeny = 1000;    // Exactly
Zeny = 1001;    // Above
Zeny = 999999;  // Very high

// Test extreme values!
```

---

## ✅ Code Best Practices

### 1. Descriptive Variable Names

```javascript
// ❌ BAD:
.@x = 100;
.@a = "test";
.@b = 50;
.@c = .@x - .@b;

// ✅ GOOD:
.@heal_cost = 100;
.@player_name$ = "test";
.@discount = 50;
.@final_price = .@heal_cost - .@discount;
```

**Conventions:**

```
✓ Lowercase with underscore
✓ Descriptive and clear
✓ Add $ for strings
✓ Avoid confusing abbreviations

GOOD EXAMPLES:
.@monster_count
.@quest_completed
.@total_price
.@player_level
.@guild_name$

BAD EXAMPLES:
.@mc  (what is this?)
.@x   (x of what?)
.@tmp (temporary of what?)
```

### 2. Useful Comments

```javascript
// ❌ BAD: Obvious or useless comments

.@x = 10;  // set x to 10
if (.@x > 5) {  // if x greater than 5
	mes "Greater";  // show greater
}

// ✅ GOOD: Comments that EXPLAIN WHY

// Base cost is 10z per player level
.@base_cost = BaseLevel * 10;

// VIPs receive 50% discount
if (#account_vip) {
	.@base_cost = .@base_cost / 2;
}

// Limit maximum cost at 10,000z to prevent exploits
if (.@base_cost > 10000) {
	.@base_cost = 10000;
}
```

**Comment types:**

```javascript
// ═══════════════════════════════════════════
// SCRIPT HEADER
// ═══════════════════════════════════════════
// Description: What the script does
// Author: Your Name
// Version: 1.0
// Date: 12/28/2025
// ═══════════════════════════════════════════

// ══════ CODE SECTION ══════
// Groups related blocks

// Single line explanation

/*
Multiple line explanation
for complex logic that needs
more context
*/

// TODO: Implement VIP system
// FIXME: Bug when player is in PvP
// NOTE: This value must sync with DB
```

### 3. Consistent Indentation

```javascript
// ❌ BAD: No indentation

if (.@value > 0) {
mes "Positive";
if (.@value > 100) {
mes "Very high";
}
}

// ✅ GOOD: Clear indentation

if (.@value > 0) {
	mes "Positive";
	
	if (.@value > 100) {
		mes "Very high";
	}
}
```

**Rule:** 1 tab (or 4 spaces) per level

```javascript
{  // Level 0
	command;  // Level 1
	
	if (condition) {  // Level 1
		command;  // Level 2
		
		if (other) {  // Level 2
			command;  // Level 3
		}
	}
}
```

### 4. Visual Spacing

```javascript
// ❌ BAD: Everything stuck together

.@a=10;
.@b=20;
.@c=.@a+.@b;
if(.@c>25){mes"High";}

// ✅ GOOD: Clear spaces

.@a = 10;
.@b = 20;
.@c = .@a + .@b;

if (.@c > 25) {
	mes "High";
}
```

**Rules:**

```
✓ Space before and after operators: a = b + c
✓ Space after commas: func(a, b, c)
✓ Blank line between sections
✓ Consistency throughout code
```

### 5. Input Validation

```javascript
// ❌ BAD: Blindly trusts input

input .@amount;
Zeny += .@amount;

// ✅ GOOD: Validates everything

input .@amount;

// Check if valid number
if (.@amount < 1) {
	mes "Amount must be positive!";
	close;
}

// Limit maximum
if (.@amount > 1000) {
	mes "Maximum: 1000";
	close;
}

// Check overflow
if (Zeny + .@amount > 1000000000) {
	mes "Zeny limit reached!";
	close;
}

// Now it's safe
Zeny += .@amount;
```

**Always validate:**
- Numeric values (min/max)
- Strings (length)
- Resources (Zeny, items)
- Conditions (party, guild)

### 6. Organized Code Structure

```javascript
//═══════════════════════════════════════════════════════════
// HEADER
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	NPC	1_M_01	{
	
	// ══════ INITIALIZATION ══════
	.@is_vip = (#account_vip >= 1);
	.@current_time = gettimetick(2);
	
	// ══════ INITIAL DIALOG ══════
	mes "[NPC]";
	mes "Hello!";
	next;
	
	// ══════ MAIN LOGIC ══════
	if (.@is_vip) {
		callsub(S_VIPService);
	} else {
		callsub(S_NormalService);
	}
	
	close;

// ══════════════════════════════════════════════════════════
// SUBROUTINES
// ══════════════════════════════════════════════════════════

S_VIPService:
	mes "VIP Service!";
	return;

S_NormalService:
	mes "Normal service.";
	return;

// ══════════════════════════════════════════════════════════
// EVENTS
// ══════════════════════════════════════════════════════════

OnInit:
	// Configuration
	.cost = 500;
	end;
}
```

### 7. Use Constants for Config

```javascript
// ❌ BAD: Magic numbers scattered around

if (Zeny < 500) { }
Zeny -= 500;
mes "Cost: 500z";

// ✅ GOOD: Defined constant

OnInit:
	.HEAL_COST = 500;
	.COOLDOWN = 30;
	.VIP_DISCOUNT = 50;  // Percentage
	end;

// Usage:
if (Zeny < .HEAL_COST) { }
Zeny -= .HEAL_COST;
mes "Cost: " + .HEAL_COST + "z";

// ADVANTAGES:
// - Change in one place only
// - Easy to find
// - Self-documented
```

---

## 🐛 Common Errors and Solutions

### Error 1: Parse Error

```
CONSOLE:
[Error]: script error in file 'npc/custom/test.txt' line 5
    mes "Hello
        ^

CAUSE: Unclosed string (missing ")

SOLUTION:
mes "Hello";  ← Add "
```

### Error 2: Missing ;

```
CONSOLE:
[Error]: Missing ';'

CAUSE: Forgot semicolon

mes "Hello"  ← WRONG
mes "Hello";  ← CORRECT
```

### Error 3: Undefined Label

```
CONSOLE:
[Error]: Label 'L_Menu' not found

CAUSE: goto to non-existent label

goto L_Menu;  ← Called
// But didn't define!

SOLUTION:
L_Menu:
	mes "Menu";
	return;
```

### Error 4: Variable Not Defined

```
mes .@undefined_var;  ← Never defined

SOLUTION:
.@my_var = 0;  ← Always initialize
mes .@my_var;
```

---

## 📚 Lesson Summary

You learned:

✅ **debugmes** - Console logging  
✅ **dispbottom** - In-game feedback  
✅ **Checkpoints** - Track execution  
✅ **Clear names** - Descriptive variables  
✅ **Useful comments** - Explain WHY  
✅ **Indentation** - Readable code  
✅ **Validation** - Safe input  
✅ **Organization** - Clear structure  
✅ **Constants** - Centralized config  

### Clean Code Checklist

- [ ] Variables with descriptive names?
- [ ] Comments explain WHY?
- [ ] Consistent indentation?
- [ ] Input validated?
- [ ] debugmes at critical points?
- [ ] Code organized in sections?
- [ ] Constants for fixed values?

---

## 🔗 Next Steps

**Next Lesson:** FINAL PROJECT - Complete Healer NPC

The last lesson of module 1 is an **INTEGRATING PROJECT**:
- Apply EVERYTHING you learned
- Healer with multiple functionalities
- Professional code
- Complete system

**Prepare for:** Creating a complete professional NPC!

---

**[→ Next Lesson: FINAL PROJECT](lesson-12-final-project.md)**

[← Previous Lesson](lesson-10-builtin-variables.md) | [Back to Module](README.md)

