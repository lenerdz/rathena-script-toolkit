# Lesson 07: for Loop - Iteration with Counter

## 🎯 Lesson Objective

Master the `for` loop, the most used structure for iterations with fixed counter, understand its compact syntax, and implement efficient loops to process arrays, generate sequences, and create complex systems.

**Estimated duration:** 1h 30min  
**Level:** Intermediate  
**Prerequisite:** Lessons 01-06

---

## 📖 What Is the for Loop?

The `for` loop is a **COMPACT** version of the while loop, perfect when you know EXACTLY how many times you want to repeat something.

### Real World Analogy

```
TASK: "Take 10 steps"

WITH WHILE:                  WITH FOR:
═══════════                  ════════

.@steps = 0;                 for (.@s = 0; .@s < 10; .@s++) {
while (.@steps < 10) {           Take a step
    Take a step              }
    .@steps++;
}

↑ 5 lines                    ↑ 3 lines (cleaner!)
```

---

## 💡 for Loop Syntax

### Complete Structure

```javascript
for (INITIALIZATION; CONDITION; INCREMENT) {
    // Code that repeats
}
```

### Components

```
INITIALIZATION  → Executed ONCE at start
CONDITION       → Tested BEFORE each iteration
INCREMENT       → Executed AFTER each iteration
```

### Flow Visualization

```
    START
      ↓
 ┌────────────┐
 │INITIALIZE  │  (.@i = 0)
 │  .@i = 0   │
 └─────┬──────┘
       ↓
  ┌────────────┐
  │ CONDITION? │←──────────┐
  │  .@i < 10  │           │
  └─────┬──────┘           │
        │                  │
    ┌───┴───┐              │
    │       │              │
   TRUE   FALSE            │
    │       │              │
    ▼       ▼              │
 ┌──────┐  END             │
 │BLOCK │                  │
 │CODE  │                  │
 └──┬───┘                  │
    ↓                      │
 ┌──────────┐              │
 │INCREMENT │  (.@i++)     │
 │  .@i++   │              │
 └─────┬────┘              │
       └───────────────────┘
       (test again)
```

---

## 📊 Equivalence: while vs for

### Equivalent Code

```javascript
// ══════ WITH WHILE ══════
.@i = 0;                    // Initialization
while (.@i < 10) {          // Condition
    mes "Number: " + .@i;
    .@i++;                  // Increment
}

// ══════ WITH FOR ══════
for (.@i = 0; .@i < 10; .@i++) {
    mes "Number: " + .@i;
}

// Exactly the same result!
```

### Why Use for?

```
✅ More compact
✅ Everything in one line (init, cond, inc)
✅ Industry standard
✅ Less chance of forgetting increment
✅ Easier to read (explicit counter)
```

---

## 🎮 Progressive Examples

### Example 1: Simple Counter (0 to 9)

```javascript
prontera,150,150,4	script	For Counter	4_M_SAGE_C	{
	
	mes "[Counter]";
	mes "Counting from 0 to 9:";
	next;
	
	// ══════════════════════════════════════════════════════
	// BASIC FOR LOOP
	// ══════════════════════════════════════════════════════
	
	for (.@i = 0; .@i < 10; .@i++) {
		mes "[Counter]";
		mes "Number: ^FFD700" + .@i + "^000000";
		next;
	}
	
	mes "[Counter]";
	mes "Finished!";
	
	close;
}
```

**Execution:**

```
.@i=0 → 0<10? TRUE → shows 0 → .@i++ → .@i=1
.@i=1 → 1<10? TRUE → shows 1 → .@i++ → .@i=2
.@i=2 → 2<10? TRUE → shows 2 → .@i++ → .@i=3
...
.@i=9 → 9<10? TRUE → shows 9 → .@i++ → .@i=10
.@i=10 → 10<10? FALSE → EXIT
```

---

### Example 2: Process Array

```javascript
prontera,155,155,4	script	Lister	4_M_04	{
	
	mes "[Lister]";
	mes "Available items:";
	next;
	
	// ══════════════════════════════════════════════════════
	// ITEM ARRAY
	// ══════════════════════════════════════════════════════
	
	setarray .@items_id[0], 501, 502, 503, 504, 505;
	setarray .@items_price[0], 50, 200, 500, 100, 150;
	
	.@total = getarraysize(.@items_id);
	
	// ══════════════════════════════════════════════════════
	// FOR LOOP TO SHOW ALL
	// ══════════════════════════════════════════════════════
	
	mes "[Lister]";
	mes "^00FF00═══ ITEM LIST ═══^000000";
	
	for (.@i = 0; .@i < .@total; .@i++) {
		mes "[" + (.@i+1) + "] " + getitemname(.@items_id[.@i]);
		mes "    Price: ^FFD700" + .@items_price[.@i] + "z^000000";
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// CHOOSE ITEM
	// ══════════════════════════════════════════════════════
	
	mes "[Lister]";
	mes "Which item? (1-" + .@total + ")";
	next;
	
	input .@choice, 1, .@total;
	
	.@index = .@choice - 1;  // Array starts at 0
	.@item_id = .@items_id[.@index];
	.@price = .@items_price[.@index];
	
	mes "[Lister]";
	mes "Item: ^00FF00" + getitemname(.@item_id) + "^000000";
	mes "Price: ^FFD700" + .@price + "z^000000";
	next;
	
	if (Zeny < .@price) {
		emotion e_cash;
		mes "[Lister]";
		mes "Insufficient Zeny!";
		close;
	}
	
	Zeny -= .@price;
	getitem .@item_id, 1;
	
	emotion e_thx;
	mes "[Lister]";
	mes "Thank you for your purchase!";
	
	close;
}
```

---

### Example 3: Multiplication Table

```javascript
prontera,160,160,4	script	Professor	4_M_SAGE_A	{
	
	mes "[Professor]";
	mes "Want to see a multiplication table?";
	next;
	
	mes "[Professor]";
	mes "Which number? (1-10)";
	next;
	
	input .@number, 1, 10;
	
	// ══════════════════════════════════════════════════════
	// FOR LOOP - MULTIPLICATION TABLE
	// ══════════════════════════════════════════════════════
	
	mes "[Professor]";
	mes "^FFD700Multiplication table of " + .@number + ":^000000";
	mes "════════════";
	
	for (.@i = 1; .@i <= 10; .@i++) {
		.@result = .@number * .@i;
		mes .@number + " x " + .@i + " = ^00FF00" + .@result + "^000000";
	}
	
	next;
	
	mes "[Professor]";
	mes "Understood?";
	
	close;
}
```

---

### Example 4: Nested Loops (Matrix)

```javascript
//═══════════════════════════════════════════════════════════
// NESTED LOOPS - 2D GRID
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Grid	4_M_SAGE_B	{
	
	mes "[Grid]";
	mes "I'll draw a 5x5 grid!";
	next;
	
	// ══════════════════════════════════════════════════════
	// NESTED LOOPS
	// ══════════════════════════════════════════════════════
	
	mes "[Grid]";
	
	// Outer loop: rows
	for (.@row = 0; .@row < 5; .@row++) {
		.@text$ = "";
		
		// Inner loop: columns
		for (.@col = 0; .@col < 5; .@col++) {
			.@number = (.@row * 5) + .@col + 1;
			
			if (.@number < 10) {
				.@text$ += "0" + .@number + " ";
			} else {
				.@text$ += .@number + " ";
			}
		}
		
		mes .@text$;
	}
	
	next;
	
	mes "[Grid]";
	mes "5x5 grid complete!";
	mes "(25 numbers: 01-25)";
	
	close;
}
```

**Output:**

```
01 02 03 04 05
06 07 08 09 10
11 12 13 14 15
16 17 18 19 20
21 22 23 24 25
```

---

## 🔄 for Loop Variations

### 1. Decrement (Countdown)

```javascript
// Count from 10 to 1
for (.@i = 10; .@i >= 1; .@i--) {
    mes "Countdown: " + .@i;
}
mes "BOOM!";
```

### 2. Skip Numbers (Increment > 1)

```javascript
// Even numbers: 0, 2, 4, 6, 8
for (.@i = 0; .@i < 10; .@i += 2) {
    mes "Even: " + .@i;
}

// Multiples of 5: 0, 5, 10, 15, 20
for (.@i = 0; .@i <= 20; .@i += 5) {
    mes "Multiple of 5: " + .@i;
}
```

### 3. Start from Different Number

```javascript
// From 10 to 20
for (.@i = 10; .@i <= 20; .@i++) {
    mes "Number: " + .@i;
}
```

### 4. Infinite Loop with for

```javascript
// ⚠️ Infinite loop (beware!)
for (;;) {
    // No initialization, no condition, no increment
    // Runs forever!
    
    // Needs break to exit
    if (exit_condition) break;
}
```

---

## 📊 Complete Example: Mass Buff System

```javascript
//═══════════════════════════════════════════════════════════
// MASS BUFFER - BUFFS MULTIPLE PLAYERS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Buffer Master	4_F_SISTER	{
	
	mes "[Buffer Master]";
	mes "I can buff everyone in the party!";
	next;
	
	// ══════════════════════════════════════════════════════
	// CHECK PARTY
	// ══════════════════════════════════════════════════════
	
	if (getcharid(1) == 0) {
		mes "[Buffer Master]";
		mes "You're not in a party!";
		close;
	}
	
	// Get party members
	getpartymember getcharid(1), 0;  // Names in $@partymembername$
	getpartymember getcharid(1), 1;  // AIDs in $@partymemberaid
	
	.@party_size = $@partymembercount;
	
	mes "[Buffer Master]";
	mes "Party detected: ^00FF00" + .@party_size + " members^000000";
	next;
	
	// Show members
	mes "[Buffer Master]";
	mes "^00FF00Members:^000000";
	
	for (.@i = 0; .@i < .@party_size; .@i++) {
		mes "[" + (.@i+1) + "] " + $@partymembername$[.@i];
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// CHOOSE BUFF
	// ══════════════════════════════════════════════════════
	
	mes "[Buffer Master]";
	mes "Which buff to apply?";
	next;
	
	.@buff = select("Blessing:Increase AGI:Combo (both):Cancel");
	
	if (.@buff == 4) {
		mes "[Buffer Master]";
		mes "Ok!";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// APPLY BUFF TO ALL (FOR LOOP)
	// ══════════════════════════════════════════════════════
	
	mes "[Buffer Master]";
	mes "Buffing everyone...";
	next;
	
	.@buffed = 0;
	.@failed = 0;
	
	for (.@i = 0; .@i < .@party_size; .@i++) {
		.@aid = $@partymemberaid[.@i];
		.@name$ = $@partymembername$[.@i];
		
		// Check if player is online and on same map
		if (isloggedin(.@aid)) {
			attachrid(.@aid);  // Switch context to that player
			
			// Apply buff based on choice
			switch (.@buff) {
				case 1:  // Blessing
					sc_start SC_BLESSING, 600000, 10;
					break;
				
				case 2:  // Increase AGI
					sc_start SC_INC_AGI, 600000, 10;
					break;
				
				case 3:  // Combo
					sc_start SC_BLESSING, 600000, 10;
					sc_start SC_INC_AGI, 600000, 10;
					break;
			}
			
			specialeffect2 EF_BLESSING;
			
			.@buffed++;
			
			detachrid();  // Return to original context
		}
		else {
			.@failed++;
		}
	}
	
	// ══════════════════════════════════════════════════════
	// RESULT
	// ══════════════════════════════════════════════════════
	
	mes "[Buffer Master]";
	mes "^00FF00Buff applied!^000000";
	mes " ";
	mes "Buffed: ^00FF00" + .@buffed + "^000000";
	
	if (.@failed > 0) {
		mes "Offline/far: ^FF0000" + .@failed + "^000000";
	}
	
	close;
}
```

---

## 🎯 For vs While vs Do-While

### Quick Comparison

```
FOR LOOP:
├─ When you know HOW MANY times
├─ Process arrays
├─ Fixed counters
└─ More compact

WHILE LOOP:
├─ When you DON'T know how many times
├─ Validation with retry
├─ Until condition changes
└─ May not execute

DO-WHILE LOOP:
├─ Guarantee at least 1x
├─ Repeating menus
├─ Input with validation
└─ Always executes 1x
```

### Choosing the Right Loop

```javascript
// ✅ USE FOR: Process array (know size)
for (.@i = 0; .@i < getarraysize(.@arr); .@i++) {
    // Process .@arr[.@i]
}

// ✅ USE WHILE: Until condition changes
while (HP < MaxHP) {
    // Heal
}

// ✅ USE DO-WHILE: Repeating menu
do {
    // Show menu
} while (choice != "Exit");
```

---

## ⚠️ Common Errors in for Loop

### Error 1: Off-by-One Error

```javascript
// ❌ WRONG - Loses last element
.@size = 10;
for (.@i = 0; .@i <= .@size; .@i++) {
    // Goes from 0 to 10 (11 times!) - OVERFLOW!
}

// ✅ CORRECT
for (.@i = 0; .@i < .@size; .@i++) {
    // Goes from 0 to 9 (10 times)
}
```

### Error 2: Modify Counter Inside Loop

```javascript
// ❌ CONFUSING - Increments twice
for (.@i = 0; .@i < 10; .@i++) {
    mes .@i;
    .@i++;  // ← Extra increment! Confusing!
}

// ✅ CORRECT - Increment only in for
for (.@i = 0; .@i < 10; .@i++) {
    mes .@i;
}
```

### Error 3: Forget Braces in Nested Loops

```javascript
// ❌ AMBIGUOUS
for (.@i = 0; .@i < 5; .@i++)
    for (.@j = 0; .@j < 5; .@j++)
        mes .@i + "," + .@j;

// ✅ CLEAR - With braces
for (.@i = 0; .@i < 5; .@i++) {
    for (.@j = 0; .@j < 5; .@j++) {
        mes .@i + "," + .@j;
    }
}
```

---

## 📚 Summary

You learned:

✅ **for syntax** - (init; cond; inc)  
✅ **Execution flow** - How it works  
✅ **for vs while** - Equivalence and differences  
✅ **Process arrays** - Iterate elements  
✅ **Nested loops** - 2D/matrix  
✅ **Variations** - Decrement, jumps, custom  
✅ **Common errors** - Off-by-one, etc  
✅ **Use cases** - Party buffs, lists  

### Mastery Checklist

- [ ] Understand syntax (init; cond; inc)?
- [ ] Know when to use for vs while?
- [ ] Avoid off-by-one errors?
- [ ] Can do nested loops?
- [ ] Process arrays correctly?
- [ ] Use for for fixed counters?

### Useful Templates

```javascript
// 1. PROCESS ARRAY
for (.@i = 0; .@i < getarraysize(.@arr); .@i++) {
    // .@arr[.@i]
}

// 2. COUNTER 1 TO N
for (.@i = 1; .@i <= N; .@i++) {
    // 1, 2, 3, ..., N
}

// 3. NESTED LOOPS (2D)
for (.@i = 0; .@i < ROWS; .@i++) {
    for (.@j = 0; .@j < COLS; .@j++) {
        // .@matrix[.@i][.@j]
    }
}

// 4. COUNTDOWN
for (.@i = 10; .@i >= 0; .@i--) {
    // 10, 9, 8, ..., 0
}

// 5. SKIP NUMBERS
for (.@i = 0; .@i < 100; .@i += 10) {
    // 0, 10, 20, ..., 90
}
```

### Advanced Patterns

```javascript
// Sum all elements
.@sum = 0;
for (.@i = 0; .@i < getarraysize(.@arr); .@i++) {
    .@sum += .@arr[.@i];
}

// Find maximum
.@max = .@arr[0];
for (.@i = 1; .@i < getarraysize(.@arr); .@i++) {
    if (.@arr[.@i] > .@max) {
        .@max = .@arr[.@i];
    }
}

// Count elements that meet condition
.@count = 0;
for (.@i = 0; .@i < getarraysize(.@arr); .@i++) {
    if (.@arr[.@i] > 50) {
        .@count++;
    }
}
```

---

**[→ Next Lesson: break and continue](lesson-08-break-continue.md)**

[← Previous Lesson](lesson-06-while-loops.md) | [Back to Module](README.md)
