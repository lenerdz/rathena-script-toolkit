# Lesson 06: while and do-while Loops - Controlled Repetition

## 🎯 Lesson Objective

Master `while` and `do-while` loops to create controlled repetitions, understand when to use each type, and implement systems that need to execute code multiple times until a condition is met.

**Estimated duration:** 1h 30min  
**Level:** Intermediate  
**Prerequisite:** Lessons 01-05

---

## 📖 What Are Loops?

Loops are structures that **REPEAT** code multiple times. Instead of writing the same code 100 times, you write it ONCE and repeat!

### Real World Analogy

```
WITHOUT LOOP:                 WITH LOOP:
════════════                  ══════════

Wash dish 1                   While (has dirty dish) {
Wash dish 2                       Wash dish
Wash dish 3                   }
Wash dish 4
... (100 times)               ← 3 lines vs 100!
Wash dish 100
```

**Loop** = Automation of repetitive tasks!

---

## 💡 while Loop - While

### Syntax

```javascript
while (CONDITION) {
    // Code that repeats
}
```

### Execution Flow

```
    START
      ↓
  ┌───────────┐
  │ CONDITION?│←─────┐
  └─────┬─────┘      │
        │            │
    ┌───┴───┐        │
    │       │        │
   TRUE   FALSE      │
    │       │        │
    ▼       ▼        │
  EXECUTE  END       │
    │                │
    └────────────────┘
    (test again)
```

### Characteristics

```
1. Tests BEFORE executing
2. May NOT execute even once
3. Continues while condition is TRUE
4. NEEDS something that changes the condition!
```

---

## 📊 Example 1: Basic while

```javascript
prontera,150,150,4	script	Counter	4_M_SAGE_C	{
	
	mes "[Counter]";
	mes "I'll count to 5!";
	next;
	
	// ══════════════════════════════════════════════════════
	// WHILE LOOP
	// ══════════════════════════════════════════════════════
	
	.@i = 1;  // Initialize counter
	
	while (.@i <= 5) {
		mes "[Counter]";
		mes "Number: ^FFD700" + .@i + "^000000";
		
		.@i++;  // ← IMPORTANT! Increment
		
		next;
	}
	
	mes "[Counter]";
	mes "Finished counting!";
	
	close;
}
```

**Step-by-Step Execution:**

```
Iteration 1: .@i=1 → 1≤5? TRUE → Shows "1" → .@i=2
Iteration 2: .@i=2 → 2≤5? TRUE → Shows "2" → .@i=3
Iteration 3: .@i=3 → 3≤5? TRUE → Shows "3" → .@i=4
Iteration 4: .@i=4 → 4≤5? TRUE → Shows "4" → .@i=5
Iteration 5: .@i=5 → 5≤5? TRUE → Shows "5" → .@i=6
            .@i=6 → 6≤5? FALSE → EXITS LOOP
```

---

## 🔄 do-while Loop - Do While

### Syntax

```javascript
do {
    // Code that repeats
} while (CONDITION);
```

### Execution Flow

```
    START
      ↓
  ┌────────┐
  │EXECUTE │←─────┐
  └───┬────┘      │
      ↓           │
  ┌───────────┐   │
  │ CONDITION?│   │
  └─────┬─────┘   │
        │         │
    ┌───┴───┐     │
    │       │     │
   TRUE   FALSE   │
    │       │     │
    └───────┘     │
    (loop)       END
```

### Characteristics

```
1. Executes BEFORE testing
2. Always executes AT LEAST ONCE
3. Continues while condition is TRUE
4. Useful for menus that need to execute once
```

---

## 📊 Example 2: do-while - Repeating Menu

```javascript
prontera,155,155,4	script	Menu Loop	4_M_04	{
	
	mes "[Vendor]";
	mes "Welcome!";
	next;
	
	// ══════════════════════════════════════════════════════
	// DO-WHILE LOOP
	// ══════════════════════════════════════════════════════
	
	do {
		mes "[Vendor]";
		mes "What do you want?";
		next;
		
		.@choice = select("Red Potion:Blue Potion:Exit");
		
		switch (.@choice) {
			case 1:
				mes "[Vendor]";
				mes "Red Potion - 50z";
				
				if (Zeny >= 50) {
					Zeny -= 50;
					getitem 501, 1;
					mes "Purchased!";
				} else {
					mes "Insufficient Zeny!";
				}
				next;
				break;
			
			case 2:
				mes "[Vendor]";
				mes "Blue Potion - 150z";
				
				if (Zeny >= 150) {
					Zeny -= 150;
					getitem 505, 1;
					mes "Purchased!";
				} else {
					mes "Insufficient Zeny!";
				}
				next;
				break;
			
			case 3:
				mes "[Vendor]";
				mes "Come back soon!";
				break;
		}
		
	} while (.@choice != 3);  // Repeats until choosing "Exit"
	
	close;
}
```

**Flow:**

```
1st Time: EXECUTES menu → chooses option → tests (!=3?)
2nd Time: If not "Exit", REPEATS
3rd Time: REPEATS again
...
Last: Chooses "Exit" → tests (==3) → FALSE → EXITS
```

---

## 🎮 Example 3: Collect Multiple Items

```javascript
//═══════════════════════════════════════════════════════════
// QUEST: COLLECT MULTIPLE ITEMS
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Collection Quest	4_F_SISTER	{
	
	mes "[Quest Giver]";
	mes "I need several items!";
	mes "Accept to help?";
	next;
	
	if (select("Yes:No") == 2) {
		mes "[Quest Giver]";
		mes "Alright...";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// LIST OF REQUIRED ITEMS
	// ══════════════════════════════════════════════════════
	
	setarray .@items_id[0], 909, 914, 705, 507;  // IDs
	setarray .@items_qty[0], 10, 5, 3, 2;        // Quantities
	
	mes "[Quest Giver]";
	mes "I need:";
	
	.@i = 0;
	while (.@i < 4) {
		mes "• " + .@items_qty[.@i] + "x " + getitemname(.@items_id[.@i]);
		.@i++;
	}
	next;
	
	// ══════════════════════════════════════════════════════
	// CHECK IF HAS ALL
	// ══════════════════════════════════════════════════════
	
	.@has_all = 1;
	.@i = 0;
	
	while (.@i < 4 && .@has_all == 1) {
		.@has_current = countitem(.@items_id[.@i]);
		
		if (.@has_current < .@items_qty[.@i]) {
			.@has_all = 0;  // Missing some item
		}
		
		.@i++;
	}
	
	// ══════════════════════════════════════════════════════
	// RESULT
	// ══════════════════════════════════════════════════════
	
	if (.@has_all == 1) {
		// ✅ HAS EVERYTHING!
		emotion e_no1;
		
		mes "[Quest Giver]";
		mes "^00FF00YOU HAVE EVERYTHING!^000000";
		next;
		
		// Remove items
		.@i = 0;
		while (.@i < 4) {
			delitem .@items_id[.@i], .@items_qty[.@i];
			.@i++;
		}
		
		// Reward
		Zeny += 50000;
		getexp 100000, 10000;
		
		mes "[Quest Giver]";
		mes "Thank you!";
		mes "Reward:";
		mes "• 50,000 Zeny";
		mes "• 100,000 EXP";
	}
	else {
		// ❌ MISSING SOMETHING
		emotion e_dots;
		
		mes "[Quest Giver]";
		mes "Still missing items:";
		
		// Show what's missing
		.@i = 0;
		while (.@i < 4) {
			.@has = countitem(.@items_id[.@i]);
			.@needs = .@items_qty[.@i];
			
			if (.@has < .@needs) {
				mes "^FF0000✗ " + getitemname(.@items_id[.@i]) + ": " + .@has + "/" + .@needs + "^000000";
			} else {
				mes "^00FF00✓ " + getitemname(.@items_id[.@i]) + ": " + .@has + "/" + .@needs + "^000000";
			}
			
			.@i++;
		}
	}
	
	close;
}
```

---

## ⚠️ Infinite Loop - BEWARE!

### Common Error: Forgetting to Increment

```javascript
// ❌ INFINITE LOOP! (Freezes the server!)
.@i = 1;
while (.@i <= 5) {
    mes "Number: " + .@i;
    // FORGOT: .@i++;
    // .@i never changes, always ≤5!
}
```

### How to Avoid

```javascript
// ✅ CORRECT - Always increment/modify
.@i = 1;
while (.@i <= 5) {
    mes "Number: " + .@i;
    .@i++;  // ← ESSENTIAL!
}
```

### Debugging Infinite Loop

```javascript
// Add safety counter
.@i = 1;
.@safety = 0;

while (.@i <= 5 && .@safety < 1000) {
    mes "Number: " + .@i;
    .@i++;
    .@safety++;  // Prevents infinite loop
}

if (.@safety >= 1000) {
    mes "ERROR: Infinite loop detected!";
}
```

---

## 🎯 while vs do-while

### When to Use Each?

```
USE WHILE:                    USE DO-WHILE:
├─ May not execute            ├─ Must execute at least 1x
├─ Test before                ├─ Execute before
├─ Counters                   ├─ Repeating menus
├─ Validations                ├─ Input with retry
└─ Process arrays             └─ Confirmations
```

### Comparative Example

```javascript
// WHILE - May not execute
.@hp = 100;
while (.@hp < 50) {
    // Never executes if HP >= 50
    mes "Low HP!";
}

// DO-WHILE - Always executes 1x
.@hp = 100;
do {
    // Executes 1x, even if HP >= 50
    mes "Checking HP...";
} while (.@hp < 50);
```

---

## 📊 Example 4: Betting System (while + validation)

```javascript
//═══════════════════════════════════════════════════════════
// BETTING SYSTEM
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Gambler	4_M_ORIENT01	{
	
	mes "[Gambler]";
	mes "Dice game!";
	mes "Bet on a number (1-6)!";
	next;
	
	// ══════════════════════════════════════════════════════
	// INPUT WITH VALIDATION (WHILE LOOP)
	// ══════════════════════════════════════════════════════
	
	.@bet = 0;
	
	// Keep asking until valid value
	while (.@bet < 1 || .@bet > 6) {
		mes "[Gambler]";
		mes "Enter a number from 1 to 6:";
		next;
		
		input .@bet;
		
		if (.@bet < 1 || .@bet > 6) {
			emotion e_dots;
			mes "[Gambler]";
			mes "^FF0000INVALID!^000000";
			mes "You entered: " + .@bet;
			mes "Must be between 1 and 6!";
			next;
		}
	}
	
	// ✅ Valid bet received
	emotion e_ok;
	mes "[Gambler]";
	mes "You bet: ^FFD700" + .@bet + "^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// ROLL DICE MULTIPLE TIMES (WHILE LOOP)
	// ══════════════════════════════════════════════════════
	
	.@rounds = 3;
	.@wins = 0;
	.@i = 1;
	
	while (.@i <= .@rounds) {
		mes "[Gambler]";
		mes "^FFD700Round " + .@i + "/" + .@rounds + "^000000";
		next;
		
		// Roll dice
		.@result = rand(1, 6);
		
		specialeffect2 EF_COIN;
		
		mes "[Gambler]";
		mes "🎲 Result: ^FFD700" + .@result + "^000000";
		next;
		
		// Check win
		if (.@result == .@bet) {
			emotion e_no1;
			mes "[Gambler]";
			mes "^00FF00YOU GOT IT!^000000";
			.@wins++;
		} else {
			emotion e_swt;
			mes "[Gambler]";
			mes "^FF0000MISSED!^000000";
			mes "You bet: " + .@bet;
		}
		
		next;
		.@i++;
	}
	
	// ══════════════════════════════════════════════════════
	// FINAL RESULT
	// ══════════════════════════════════════════════════════
	
	mes "[Gambler]";
	mes "^00FF00═══ FINAL RESULT ═══^000000";
	mes " ";
	mes "Wins: ^FFD700" + .@wins + "/" + .@rounds + "^000000";
	next;
	
	// Reward based on wins
	if (.@wins == 3) {
		mes "[Gambler]";
		mes "^FFD7003/3 WINS!^000000";
		mes "Reward: 10,000z!";
		Zeny += 10000;
	}
	else if (.@wins >= 2) {
		mes "[Gambler]";
		mes "Good! 5,000z!";
		Zeny += 5000;
	}
	else {
		mes "[Gambler]";
		mes "Not this time!";
	}
	
	close;
}
```

---

## 🔄 Example 5: Crafting System with Attempts

```javascript
//═══════════════════════════════════════════════════════════
// CRAFTING SYSTEM WITH MULTIPLE ATTEMPTS
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Craftsman	4_M_BARBER	{
	
	mes "[Craftsman]";
	mes "I can try to craft an item!";
	mes "Chance: 30% per attempt";
	next;
	
	mes "[Craftsman]";
	mes "How many attempts? (1-10)";
	next;
	
	input .@max_tries, 1, 10;
	
	if (Zeny < .@max_tries * 1000) {
		mes "[Craftsman]";
		mes "Each attempt costs 1,000z";
		mes "Total: " + (.@max_tries * 1000) + "z";
		mes "You have: " + Zeny + "z";
		close;
	}
	
	Zeny -= .@max_tries * 1000;
	
	// ══════════════════════════════════════════════════════
	// WHILE LOOP - ATTEMPTS UNTIL SUCCESS OR EXHAUST
	// ══════════════════════════════════════════════════════
	
	.@attempt = 1;
	.@success = 0;
	
	mes "[Craftsman]";
	mes "Starting crafting...";
	next;
	
	while (.@attempt <= .@max_tries && .@success == 0) {
		mes "[Craftsman]";
		mes "^FFD700Attempt " + .@attempt + "/" + .@max_tries + "^000000";
		next;
		
		specialeffect2 EF_REPAIRWEAPON;
		
		// 30% chance
		.@roll = rand(1, 100);
		
		if (.@roll <= 30) {
			// ✅ SUCCESS!
			.@success = 1;
			
			emotion e_no1;
			specialeffect2 EF_ENHANCE;
			soundeffect "_re01.wav", 0;
			
			mes "[Craftsman]";
			mes "^00FF00SUCCESS!^000000";
			mes "Item crafted on attempt " + .@attempt + "!";
			next;
			
			getitem 501, 1;  // Crafted item
			
			// Refund unused attempts
			.@unused = .@max_tries - .@attempt;
			if (.@unused > 0) {
				.@refund = .@unused * 1000;
				Zeny += .@refund;
				
				mes "[Craftsman]";
				mes "Refund: ^00FF00" + .@refund + "z^000000";
				mes "(" + .@unused + " unused attempts)";
			}
		}
		else {
			// ❌ FAILED
			emotion e_swt;
			
			mes "[Craftsman]";
			mes "^FF0000FAILED!^000000";
			mes "Chance: " + .@roll + "% (needed ≤30%)";
			next;
		}
		
		.@attempt++;
	}
	
	// ══════════════════════════════════════════════════════
	// FINAL RESULT
	// ══════════════════════════════════════════════════════
	
	if (.@success == 0) {
		emotion e_sob;
		
		mes "[Craftsman]";
		mes "^FF0000All attempts failed!^000000";
		mes "What bad luck...";
		next;
		
		mes "[Craftsman]";
		mes "Try again later!";
	}
	
	close;
}
```

---

## 📚 Summary

You learned:

✅ **while loop** - Tests before, may not execute  
✅ **do-while loop** - Executes before, always 1x  
✅ **Execution flow** - How loops work  
✅ **Infinite loop** - How to avoid  
✅ **Validation with while** - Correct input  
✅ **Multiple attempts** - Crafting systems  
✅ **Process arrays** - Iterate elements  
✅ **while vs do-while** - When to use each  

### Mastery Checklist

- [ ] Understand difference while vs do-while?
- [ ] Remember to increment counter?
- [ ] Avoid infinite loops?
- [ ] Know how to validate input with while?
- [ ] Can process arrays?
- [ ] Use safety counter?

### while Loop Template

```javascript
// BASIC TEMPLATE
.@i = 0;
while (.@i < MAX) {
    // Code that repeats
    .@i++;  // ← DON'T FORGET!
}

// WITH SAFETY
.@i = 0;
.@safety = 0;
while (.@i < MAX && .@safety < 1000) {
    // Code
    .@i++;
    .@safety++;
}
```

### do-while Loop Template

```javascript
// MENU TEMPLATE
do {
    mes "Menu";
    .@choice = select("Op1:Op2:Exit");
    
    // Process choice
    
} while (.@choice != 3);  // Until choosing exit
```

### Common Patterns

```javascript
// 1. VALIDATE INPUT
.@val = -1;
while (.@val < 1 || .@val > 100) {
    input .@val;
    if (out_of_range) mes "Invalid!";
}

// 2. PROCESS ARRAY
.@i = 0;
while (.@i < getarraysize(.@array)) {
    // Process .@array[.@i]
    .@i++;
}

// 3. MULTIPLE ATTEMPTS
.@tries = 0;
.@success = 0;
while (.@tries < MAX && .@success == 0) {
    if (attempt_ok) .@success = 1;
    .@tries++;
}
```

---

**[→ Next Lesson: for Loop](lesson-07-for-loop.md)**

[← Previous Lesson](lesson-05-boolean-logic.md) | [Back to Module](README.md)
