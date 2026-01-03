# Lesson 08: break and continue - Loop Control

## 🎯 Lesson Objective

Master `break` and `continue` commands to control flow within loops, exit loops early when necessary, skip specific iterations, and create more sophisticated and efficient loop logic.

**Estimated duration:** 1h 30min  
**Level:** Intermediate/Advanced  
**Prerequisite:** Lessons 01-07

---

## 📖 What Are break and continue?

They are special commands to **CONTROL** loops while they execute:

```
break     → EXITS loop immediately
continue  → SKIPS to next iteration
```

### Real World Analogy

```
SEARCHING FOR KEYS IN CAR:

WITHOUT break/continue:        WITH break/continue:
═══════════════════════        ═══════════════════

Search front seat              Search front seat
Search back seat               Search back seat
Search trunk                   FOUND! ← break (stops here)
Search glove box               [doesn't search rest]
Search under seats

↑ Searches EVERYTHING          ↑ Stops when FOUND
  (unnecessary)                  (efficient!)
```

---

## 💡 break - Exit Loop

### Syntax

```javascript
while (condition) {
    if (exit_condition) {
        break;  // ← EXIT loop NOW
    }
}
// Continues here after break
```

### Flow Visualization

```
   ┌──────────┐
   │  LOOP    │
   │          │
   │  code    │
   │          │
   │ if(cond)?│
   │    ↓     │
   │  break ──┼──→ EXIT LOOP
   │          │        ↓
   │  code    │   [Skips all]
   │          │        ↓
   └──────────┘   Continues here
```

### When to Use break

```
✅ Found what you were looking for
✅ Error detected, need to stop
✅ Special condition reached
✅ Optimization (don't need to continue)
```

---

## 📊 Example 1: break - Search Item

```javascript
prontera,150,150,4	script	Searcher	4_M_SAGE_C	{
	
	mes "[Searcher]";
	mes "I'll search for a specific item!";
	next;
	
	// ══════════════════════════════════════════════════════
	// ITEM ARRAY
	// ══════════════════════════════════════════════════════
	
	setarray .@items[0], 501, 502, 503, 714, 505, 506;
	.@size = getarraysize(.@items);
	
	.@search = 714;  // Emperium
	
	// ══════════════════════════════════════════════════════
	// SEARCH WITH BREAK
	// ══════════════════════════════════════════════════════
	
	mes "[Searcher]";
	mes "Searching for: ^FFD700" + getitemname(.@search) + "^000000";
	next;
	
	.@found = 0;
	.@position = -1;
	
	for (.@i = 0; .@i < .@size; .@i++) {
		mes "[Searcher]";
		mes "Checking position " + .@i + "...";
		mes "Item: " + getitemname(.@items[.@i]);
		next;
		
		if (.@items[.@i] == .@search) {
			// ✅ FOUND!
			.@found = 1;
			.@position = .@i;
			
			emotion e_no1;
			specialeffect2 EF_CONE;
			
			mes "[Searcher]";
			mes "^00FF00FOUND!^000000";
			mes "Position: " + .@position;
			
			break;  // ← EXIT LOOP (doesn't search rest)
		}
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// RESULT
	// ══════════════════════════════════════════════════════
	
	if (.@found) {
		mes "[Searcher]";
		mes "Item found at position " + .@position + "!";
		mes "Saved " + (.@size - .@position - 1) + " checks!";
	}
	else {
		mes "[Searcher]";
		mes "Item not found!";
	}
	
	close;
}
```

**Execution with break:**

```
WITHOUT BREAK:              WITH BREAK:
Checks pos 0                Checks pos 0
Checks pos 1                Checks pos 1
Checks pos 2                Checks pos 2
Checks pos 3 ← FOUND!       Checks pos 3 ← FOUND!
Checks pos 4 (useless)      break → EXIT
Checks pos 5 (useless)      [saves 2 checks]
```

---

## 💡 continue - Skip Iteration

### Syntax

```javascript
for (.@i = 0; .@i < 10; .@i++) {
    if (skip_condition) {
        continue;  // ← SKIP to next iteration
    }
    // Code here only executes if didn't skip
}
```

### Flow Visualization

```
   ┌──────────┐
   │  LOOP    │
   │          │
   │  code    │←──────┐
   │          │       │
   │ if(cond)?│       │
   │    ↓     │       │
   │ continue─┼───────┘
   │  [skip]  │ (test again)
   │          │
   │  code    │ ← DOESN'T execute
   │          │   if continued
   └──────────┘
```

### When to Use continue

```
✅ Skip invalid elements
✅ Filter data
✅ Ignore special cases
✅ Process only some elements
```

---

## 📊 Example 2: continue - Filter Numbers

```javascript
prontera,155,155,4	script	Filter	4_M_SAGE_A	{
	
	mes "[Filter]";
	mes "I'll show only EVEN numbers from 1 to 10!";
	next;
	
	// ══════════════════════════════════════════════════════
	// LOOP WITH CONTINUE
	// ══════════════════════════════════════════════════════
	
	mes "[Filter]";
	mes "^00FF00Even Numbers:^000000";
	
	for (.@i = 1; .@i <= 10; .@i++) {
		// If ODD, skip
		if (.@i % 2 != 0) {
			continue;  // ← SKIP to next .@i
		}
		
		// Only reaches here if EVEN
		mes "→ ^FFD700" + .@i + "^000000";
	}
	
	next;
	
	mes "[Filter]";
	mes "Showed only evens!";
	mes "(2, 4, 6, 8, 10)";
	
	close;
}
```

**Execution with continue:**

```
.@i=1 → 1%2!=0? TRUE → continue (SKIP)
.@i=2 → 2%2!=0? FALSE → shows 2
.@i=3 → 3%2!=0? TRUE → continue (SKIP)
.@i=4 → 4%2!=0? FALSE → shows 4
.@i=5 → 5%2!=0? TRUE → continue (SKIP)
.@i=6 → 6%2!=0? FALSE → shows 6
.@i=7 → 7%2!=0? TRUE → continue (SKIP)
.@i=8 → 8%2!=0? FALSE → shows 8
.@i=9 → 9%2!=0? TRUE → continue (SKIP)
.@i=10 → 10%2!=0? FALSE → shows 10
```

---

## 🔀 break vs continue

### Visual Comparison

```
LOOP WITH BREAK:             LOOP WITH CONTINUE:

for(i=0; i<5; i++) {         for(i=0; i<5; i++) {
  code A                       code A
  if(i==2) break;              if(i==2) continue;
  code B                       code B
}                            }
code C                       code C

EXECUTION:                   EXECUTION:
i=0: A B                     i=0: A B
i=1: A B                     i=1: A B
i=2: A → EXIT                i=2: A → SKIP B
                             i=3: A B
                             i=4: A B
→ code C                     → code C

break = EXIT LOOP            continue = SKIP REST
```

---

## 🎮 Example 3: Validation System with break/continue

```javascript
//═══════════════════════════════════════════════════════════
// PURCHASE SYSTEM WITH VALIDATIONS
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Validated Shop	4_M_04	{
	
	mes "[Shopkeeper]";
	mes "Welcome!";
	next;
	
	// ══════════════════════════════════════════════════════
	// SHOPPING LOOP
	// ══════════════════════════════════════════════════════
	
	while (1) {  // Infinite loop controlled with break
		mes "[Shopkeeper]";
		mes "What do you want?";
		next;
		
		.@choice = select(
			"Red Potion (50z):" +
			"Blue Potion (150z):" +
			"Yellow Potion (100z):" +
			"View cart:" +
			"Checkout"
		);
		
		// ══════════════════════════════════════════════════
		// SPECIAL OPTIONS
		// ══════════════════════════════════════════════════
		
		if (.@choice == 4) {
			// View cart (doesn't buy anything)
			mes "[Shopkeeper]";
			mes "^00FF00Your cart:^000000";
			mes "Red: " + @cart_red;
			mes "Blue: " + @cart_blue;
			mes "Yellow: " + @cart_yellow;
			next;
			
			continue;  // ← SKIP rest, back to menu
		}
		
		if (.@choice == 5) {
			// Checkout
			break;  // ← EXIT LOOP
		}
		
		// ══════════════════════════════════════════════════
		// PROCESS PURCHASE
		// ══════════════════════════════════════════════════
		
		switch (.@choice) {
			case 1:  // Red
				.@item_id = 501;
				.@price = 50;
				.@name$ = "Red Potion";
				break;
			
			case 2:  // Blue
				.@item_id = 505;
				.@price = 150;
				.@name$ = "Blue Potion";
				break;
			
			case 3:  // Yellow
				.@item_id = 503;
				.@price = 100;
				.@name$ = "Yellow Potion";
				break;
		}
		
		// Check Zeny
		if (Zeny < .@price) {
			emotion e_cash;
			mes "[Shopkeeper]";
			mes "^FF0000Insufficient Zeny!^000000";
			mes "Need: " + .@price + "z";
			mes "Have: " + Zeny + "z";
			next;
			
			continue;  // ← SKIP purchase, back to menu
		}
		
		// Check weight
		if (checkweight(.@item_id, 1) == 0) {
			emotion e_dots;
			mes "[Shopkeeper]";
			mes "^FF0000Inventory full!^000000";
			next;
			
			continue;  // ← SKIP purchase, back to menu
		}
		
		// ✅ VALID PURCHASE!
		Zeny -= .@price;
		getitem .@item_id, 1;
		
		// Add to cart (tracking)
		if (.@item_id == 501) @cart_red++;
		else if (.@item_id == 505) @cart_blue++;
		else if (.@item_id == 503) @cart_yellow++;
		
		emotion e_thx;
		mes "[Shopkeeper]";
		mes "^00FF00Purchased: " + .@name$ + "!^000000";
		next;
		
		// implicit continue (back to loop)
	}
	
	// ══════════════════════════════════════════════════════
	// FINALIZATION (reached here via break)
	// ══════════════════════════════════════════════════════
	
	.@total_items = @cart_red + @cart_blue + @cart_yellow;
	
	if (.@total_items == 0) {
		mes "[Shopkeeper]";
		mes "You didn't buy anything...";
	}
	else {
		emotion e_ho;
		
		mes "[Shopkeeper]";
		mes "^00FF00Purchase complete!^000000";
		mes " ";
		mes "Total items: " + .@total_items;
		mes " ";
		mes "Red: " + @cart_red;
		mes "Blue: " + @cart_blue;
		mes "Yellow: " + @cart_yellow;
	}
	
	// Clear cart
	@cart_red = 0;
	@cart_blue = 0;
	@cart_yellow = 0;
	
	close;
}
```

---

## 🎯 Nested Loops with break/continue

### break in Nested Loop

```javascript
// break only exits INNER loop
for (.@i = 0; .@i < 3; .@i++) {
    mes "Outer: " + .@i;
    
    for (.@j = 0; .@j < 3; .@j++) {
        mes "  Inner: " + .@j;
        
        if (.@j == 1) {
            break;  // ← Exits only inner loop!
        }
    }
}

// OUTPUT:
// Outer: 0
//   Inner: 0
//   Inner: 1
// Outer: 1
//   Inner: 0
//   Inner: 1
// Outer: 2
//   Inner: 0
//   Inner: 1
```

### Exit Multiple Loops

```javascript
// Using flag to exit nested loops
.@exit = 0;

for (.@i = 0; .@i < 10 && !.@exit; .@i++) {
    for (.@j = 0; .@j < 10; .@j++) {
        if (exit_condition) {
            .@exit = 1;
            break;  // Exits inner
        }
    }
    // If .@exit=1, outer also stops
}
```

---

## 📊 Example 4: Search in 2D Matrix

```javascript
//═══════════════════════════════════════════════════════════
// SEARCH VALUE IN 2D MATRIX
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Matrix	4_M_SAGE_B	{
	
	mes "[Matrix]";
	mes "Searching for value 7 in 5x5 matrix...";
	next;
	
	// ══════════════════════════════════════════════════════
	// CREATE 5x5 MATRIX
	// ══════════════════════════════════════════════════════
	
	// Fill with random numbers
	for (.@i = 0; .@i < 5; .@i++) {
		for (.@j = 0; .@j < 5; .@j++) {
			.@matrix[.@i * 5 + .@j] = rand(1, 10);
		}
	}
	
	// Place 7 at specific position (to guarantee)
	.@matrix[2 * 5 + 3] = 7;  // Row 2, Column 3
	
	// ══════════════════════════════════════════════════════
	// SHOW MATRIX
	// ══════════════════════════════════════════════════════
	
	mes "[Matrix]";
	mes "^00FF00Matrix:^000000";
	
	for (.@i = 0; .@i < 5; .@i++) {
		.@row$ = "";
		for (.@j = 0; .@j < 5; .@j++) {
			.@val = .@matrix[.@i * 5 + .@j];
			.@row$ += .@val + " ";
		}
		mes .@row$;
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// SEARCH FOR VALUE 7
	// ══════════════════════════════════════════════════════
	
	.@found = 0;
	.@checks = 0;
	
	mes "[Matrix]";
	mes "Searching for 7...";
	next;
	
	for (.@i = 0; .@i < 5 && !.@found; .@i++) {
		for (.@j = 0; .@j < 5; .@j++) {
			.@checks++;
			.@val = .@matrix[.@i * 5 + .@j];
			
			mes "[" + .@i + "," + .@j + "] = " + .@val;
			
			if (.@val == 7) {
				// ✅ FOUND!
				.@found = 1;
				.@pos_i = .@i;
				.@pos_j = .@j;
				
				emotion e_no1;
				mes "^00FF00FOUND!^000000";
				
				break;  // Exit inner loop
			}
		}
		
		// If found, .@found=1 and outer loop also stops
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// RESULT
	// ══════════════════════════════════════════════════════
	
	mes "[Matrix]";
	mes "Value 7 found at:";
	mes "Row: " + .@pos_i;
	mes "Column: " + .@pos_j;
	mes " ";
	mes "Checks needed: ^FFD700" + .@checks + "/25^000000";
	mes "Savings: ^00FF00" + (25 - .@checks) + " checks^000000!";
	
	close;
}
```

---

## ⚠️ Common Errors

### Error 1: break Outside Loop

```javascript
// ❌ ERROR - break must be inside loop
if (condition) {
    break;  // SYNTAX ERROR!
}

// ✅ CORRECT
while (condition) {
    if (other_condition) {
        break;  // OK - inside loop
    }
}
```

### Error 2: continue Instead of break

```javascript
// ❌ WRONG - wanted to exit, but continues
while (searching) {
    if (found) {
        continue;  // SKIPS, but stays in loop!
    }
}

// ✅ CORRECT
while (searching) {
    if (found) {
        break;  // EXITS loop
    }
}
```

### Error 3: Forget Stop Condition

```javascript
// ❌ DANGEROUS - infinite loop if never .@found=1
while (1) {
    // Process...
    // Forgot to set condition that makes .@found=1
    if (.@found) break;
}

// ✅ SAFE - with timeout
.@timeout = 0;
while (1 && .@timeout < 1000) {
    // Process...
    if (.@found) break;
    .@timeout++;
}
```

---

## 📚 Summary

You learned:

✅ **break** - Exits loop immediately  
✅ **continue** - Skips to next iteration  
✅ **When to use each** - Optimization vs filter  
✅ **break in nested** - Only exits inner  
✅ **Flags for multiple loops** - Advanced technique  
✅ **Validation with continue** - Skip invalids  
✅ **Efficient search** - Stop when found  
✅ **Common errors** - What to avoid  

### Mastery Checklist

- [ ] Understand difference break vs continue?
- [ ] Use break to exit early?
- [ ] Use continue to filter?
- [ ] Know break only exits inner loop?
- [ ] Use flags for multiple loops?
- [ ] Avoid infinite loops?

### Quick Guide

```
USE BREAK:                    USE CONTINUE:
├─ Found what you wanted      ├─ Skip invalid elements
├─ Error detected             ├─ Filter data
├─ Special condition reached  ├─ Process only some
└─ Don't need to continue     └─ Ignore special cases
```

### Templates

```javascript
// TEMPLATE: Search value
.@found = 0;
for (.@i = 0; .@i < size && !.@found; .@i++) {
    if (array[.@i] == value) {
        .@found = 1;
        break;  // Stop when found
    }
}

// TEMPLATE: Filter with continue
for (.@i = 0; .@i < size; .@i++) {
    if (invalid(array[.@i])) {
        continue;  // Skip invalids
    }
    process(array[.@i]);
}

// TEMPLATE: Loop with multiple exits
while (1) {
    if (exit_option) break;
    if (skip_option) continue;
    // Normal code
}
```

---

**[→ Next Lesson: Nested Loops](lesson-09-nested-loops.md)**

[← Previous Lesson](lesson-07-for-loop.md) | [Back to Module](README.md)
