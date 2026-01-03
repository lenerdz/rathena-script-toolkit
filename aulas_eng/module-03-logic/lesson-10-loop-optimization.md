# Lesson 10: Loop Optimization - Performance and Best Practices

## 🎯 Lesson Objective

Master loop optimization techniques to create efficient code, understand computational complexity, avoid unnecessary loops, apply early exit, value caching and other strategies to maximize performance in rAthena scripts.

**Estimated duration:** 2h  
**Level:** Advanced  
**Prerequisite:** Lessons 01-09

---

## 📖 Why Optimize Loops?

Loops are where your code **spends most time**! A poorly optimized loop can make your server **SLOW** for all players!

### Real World Analogy

```
SEARCHING FOR BOOK IN LIBRARY:

WITHOUT OPTIMIZATION:        WITH OPTIMIZATION:
════════════════════         ══════════════════

1. Check shelf 1             1. Go straight to right section
2. Check shelf 2             2. Skip non-relevant books
3. Check shelf 3             3. Stop when found
... (100 shelves!)           
99. Check shelf 99           Result: 3 checks
100. Find at shelf 100       vs 100 checks!
                              
Time: 1 hour                 Time: 30 seconds
```

**Optimization** = Do LESS work for the SAME result!

---

## 💡 Optimization Principles

### 1. Early Exit

**Rule:** If you found what you were looking for, **STOP**!

```javascript
// ❌ BAD - Continues even after finding
.@found = 0;
for (.@i = 0; .@i < 1000; .@i++) {
    if (.@array[.@i] == value) {
        .@found = 1;
        // Continues loop! (995 useless iterations)
    }
}

// ✅ GOOD - Stops when found
for (.@i = 0; .@i < 1000; .@i++) {
    if (.@array[.@i] == value) {
        .@found = 1;
        break;  // ← EXIT immediately!
    }
}
```

**Gain:** Up to 99.9% faster!

---

### 2. Value Caching (Avoid Recalculation)

**Rule:** Calculate ONCE, use MULTIPLE times!

```javascript
// ❌ BAD - Calculates getarraysize() every iteration
for (.@i = 0; .@i < getarraysize(.@array); .@i++) {
    // Loop calls getarraysize() 1000 times!
}

// ✅ GOOD - Calculates once
.@size = getarraysize(.@array);
for (.@i = 0; .@i < .@size; .@i++) {
    // getarraysize() called only once!
}
```

**Gain:** 10-50% faster (depends on function)

---

### 3. Avoid Unnecessary Work

**Rule:** Don't process what you don't need!

```javascript
// ❌ BAD - Processes EVERYTHING
for (.@i = 0; .@i < 1000; .@i++) {
    if (valid_condition(.@array[.@i])) {
        process(.@array[.@i]);
    }
}

// ✅ GOOD - Filter first
.@valid = 0;
for (.@i = 0; .@i < 1000; .@i++) {
    if (valid_condition(.@array[.@i])) {
        .@temp[.@valid] = .@array[.@i];
        .@valid++;
    }
}

// Now process only valid ones
for (.@i = 0; .@i < .@valid; .@i++) {
    process(.@temp[.@i]);
}
```

---

### 4. Reduce Nesting

**Rule:** Fewer levels = faster!

```javascript
// ❌ BAD - O(n³) = 1,000,000 iterations
for (.@i = 0; .@i < 100; .@i++) {
    for (.@j = 0; .@j < 100; .@j++) {
        for (.@k = 0; .@k < 100; .@k++) {
            // 100 × 100 × 100 = 1 million!
        }
    }
}

// ✅ GOOD - O(n) = 100 iterations
for (.@i = 0; .@i < 100; .@i++) {
    // Only 100 iterations
}
```

---

## 📊 Example 1: Before and After Optimization

```javascript
//═══════════════════════════════════════════════════════════
// SEARCH ITEM: UNOPTIMIZED vs OPTIMIZED
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Comparator	4_M_SAGE_C	{
	
	mes "[Comparator]";
	mes "I'll demonstrate optimization!";
	next;
	
	// ══════════════════════════════════════════════════════
	// CREATE LARGE ARRAY
	// ══════════════════════════════════════════════════════
	
	for (.@i = 0; .@i < 1000; .@i++) {
		.@array[.@i] = rand(1, 100);
	}
	.@array[500] = 999;  // Special item at position 500
	
	.@search = 999;
	
	// ══════════════════════════════════════════════════════
	// UNOPTIMIZED VERSION
	// ══════════════════════════════════════════════════════
	
	mes "[Comparator]";
	mes "^FF0000UNOPTIMIZED VERSION:^000000";
	next;
	
	.@start = gettimetick(2);
	.@ops1 = 0;
	
	.@found = 0;
	for (.@i = 0; .@i < getarraysize(.@array); .@i++) {  // ❌ Calculates size every time
		.@ops1++;
		
		if (.@array[.@i] == .@search) {
			.@found = 1;
			.@position = .@i;
			// ❌ NO BREAK - continues to end!
		}
	}
	
	.@time1 = gettimetick(2) - .@start;
	
	mes "[Comparator]";
	mes "Operations: ^FF0000" + .@ops1 + "^000000";
	mes "Time: " + .@time1 + "ms";
	next;
	
	// ══════════════════════════════════════════════════════
	// OPTIMIZED VERSION
	// ══════════════════════════════════════════════════════
	
	mes "[Comparator]";
	mes "^00FF00OPTIMIZED VERSION:^000000";
	next;
	
	.@start = gettimetick(2);
	.@ops2 = 0;
	
	.@found = 0;
	.@size = getarraysize(.@array);  // ✅ Calculate ONCE
	
	for (.@i = 0; .@i < .@size; .@i++) {
		.@ops2++;
		
		if (.@array[.@i] == .@search) {
			.@found = 1;
			.@position = .@i;
			break;  // ✅ STOP when found!
		}
	}
	
	.@time2 = gettimetick(2) - .@start;
	
	mes "[Comparator]";
	mes "Operations: ^00FF00" + .@ops2 + "^000000";
	mes "Time: " + .@time2 + "ms";
	next;
	
	// ══════════════════════════════════════════════════════
	// COMPARISON
	// ══════════════════════════════════════════════════════
	
	.@savings_ops = .@ops1 - .@ops2;
	.@savings_pct = (.@savings_ops * 100) / .@ops1;
	
	mes "[Comparator]";
	mes "^FFD700═══ GAIN ═══^000000";
	mes " ";
	mes "Operations saved:";
	mes "^00FF00" + .@savings_ops + " ops (" + .@savings_pct + "%)^000000";
	mes " ";
	mes "Item found at position: " + .@position;
	
	close;
}
```

**Expected Result:**

```
UNOPTIMIZED:         OPTIMIZED:
1000 operations      501 operations
Time: ~5ms           Time: ~2ms

GAIN: 499 ops saved (49.9%)!
```

---

## 🎯 Example 2: Loop with Multiple Exits

```javascript
//═══════════════════════════════════════════════════════════
// VALIDATOR WITH MULTIPLE EARLY EXITS
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Pro Validator	4_M_SAGE_A	{
	
	mes "[Pro Validator]";
	mes "Optimized validation system!";
	next;
	
	// ══════════════════════════════════════════════════════
	// MULTIPLE VALIDATIONS (OPTIMIZED)
	// ══════════════════════════════════════════════════════
	
	// ✅ Validation 1: Level (most common to fail)
	if (BaseLevel < 50) {
		// EXIT IMMEDIATELY - doesn't test rest!
		mes "[Pro Validator]";
		mes "^FF0000Insufficient level!^000000";
		mes "Savings: Didn't test 4 more validations!";
		close;
	}
	
	// ✅ Validation 2: Zeny
	if (Zeny < 10000) {
		mes "[Pro Validator]";
		mes "^FF0000Insufficient Zeny!^000000";
		mes "Savings: Didn't test 3 more validations!";
		close;
	}
	
	// ✅ Validation 3: Item
	if (countitem(501) < 10) {
		mes "[Pro Validator]";
		mes "^FF0000Need 10 Red Potions!^000000";
		mes "Savings: Didn't test 2 more validations!";
		close;
	}
	
	// ✅ Validation 4: Party
	if (getcharid(1) == 0) {
		mes "[Pro Validator]";
		mes "^FF0000Need to be in party!^000000";
		mes "Savings: Didn't test last validation!";
		close;
	}
	
	// ✅ Validation 5: Quest
	if (#quest_done != 1) {
		mes "[Pro Validator]";
		mes "^FF0000Complete quest first!^000000";
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// ALL PASSED!
	// ══════════════════════════════════════════════════════
	
	emotion e_no1;
	
	mes "[Pro Validator]";
	mes "^00FF00ALL VALIDATIONS PASSED!^000000";
	mes " ";
	mes "All 5 validations were necessary!";
	
	close;
}
```

**Efficiency:**

```
Player Level 30:
└─ Tests Level → FAIL
   └─ Skips 4 validations! (80% savings)

Player Level 60, Zeny 5k:
└─ Tests Level → OK
   └─ Tests Zeny → FAIL
      └─ Skips 3 validations! (60% savings)

Player meets all:
└─ Tests all 5 → OK
   └─ 0% savings (but rare for all to fail!)
```

---

## 🔄 Example 3: Avoid Loops Within Loops

```javascript
//═══════════════════════════════════════════════════════════
// COMPARISON: O(n²) vs O(n)
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Benchmark	4_M_SAGE_B	{
	
	mes "[Benchmark]";
	mes "Performance test:";
	mes "Count how many players have item X";
	next;
	
	// ══════════════════════════════════════════════════════
	// METHOD 1: O(n²) - BAD
	// ══════════════════════════════════════════════════════
	
	mes "[Benchmark]";
	mes "^FF0000SLOW METHOD (O(n²)):^000000";
	next;
	
	.@start = gettimetick(2);
	
	// Simulate checking 100 players
	for (.@p = 0; .@p < 100; .@p++) {
		// For each player, loop through items
		for (.@i = 0; .@i < 50; .@i++) {
			// Check item
			// Total: 100 × 50 = 5000 operations!
		}
	}
	
	.@time1 = gettimetick(2) - .@start;
	
	mes "[Benchmark]";
	mes "Operations: ^FF00005000^000000 (100×50)";
	mes "Time: " + .@time1 + "ms";
	next;
	
	// ══════════════════════════════════════════════════════
	// METHOD 2: O(n) - GOOD
	// ══════════════════════════════════════════════════════
	
	mes "[Benchmark]";
	mes "^00FF00FAST METHOD (O(n)):^000000";
	next;
	
	.@start = gettimetick(2);
	
	// Cache searched item
	.@item_search = 501;
	
	// Check each player once
	for (.@p = 0; .@p < 100; .@p++) {
		// Direct check (no inner loop!)
		// countitem() is O(1) internally
		// Total: 100 operations!
	}
	
	.@time2 = gettimetick(2) - .@start;
	
	mes "[Benchmark]";
	mes "Operations: ^00FF00100^000000";
	mes "Time: " + .@time2 + "ms";
	next;
	
	// ══════════════════════════════════════════════════════
	// RESULT
	// ══════════════════════════════════════════════════════
	
	.@improvement = ((.@time1 - .@time2) * 100) / .@time1;
	
	mes "[Benchmark]";
	mes "^FFD700Improvement: " + .@improvement + "%^000000";
	mes "Fast method is ^00FF00" + (.@time1 / .@time2) + "x^000000 faster!";
	
	close;
}
```

---

## 📚 Optimization Checklist

### Before Writing Loop

```
[ ] Is this loop really necessary?
[ ] Can I use built-in function instead?
[ ] What's the complexity? O(n)? O(n²)?
[ ] How many times will it execute?
```

### During Loop

```
[ ] Can I use break to exit early?
[ ] Am I recalculating something unnecessarily?
[ ] Can I cache values?
[ ] Can I filter data beforehand?
```

### After Loop

```
[ ] Did I test with large data?
[ ] Are there unnecessary nested loops?
[ ] Can I parallelize or divide?
[ ] Is performance acceptable?
```

---

## 🎯 Advanced Techniques

### 1. Loop Unrolling

```javascript
// Normal: 4 iterations
for (.@i = 0; .@i < 4; .@i++) {
    process(.@i);
}

// Unrolled: no loop overhead
process(0);
process(1);
process(2);
process(3);

// Use when: Small and fixed loop (< 10 iter)
```

### 2. Lazy Evaluation

```javascript
// ❌ Calculates everything, even if not used
.@sum = calculate_sum();  // Expensive!
if (condition) {
    use(.@sum);
}

// ✅ Calculates only if necessary
if (condition) {
    .@sum = calculate_sum();  // Only calculates if needed
    use(.@sum);
}
```

### 3. Batch Processing

```javascript
// ❌ Process 1 at a time (1000 players)
for (.@i = 0; .@i < 1000; .@i++) {
    process_player(.@i);
}

// ✅ Process in batches of 100
for (.@batch = 0; .@batch < 10; .@batch++) {
    process_batch(.@batch * 100, 100);
    sleep2 100;  // Breathe between batches
}
```

---

## 📊 Complexity Table

```
NOTATION  NAME           EXAMPLE                ITERATIONS (n=100)
════════  ═════════      ══════════════         ══════════════════
O(1)      Constant       Access array[5]        1
O(log n)  Logarithmic    Binary search          7
O(n)      Linear         Simple loop            100
O(n log n) Linearithmic  Merge sort            664
O(n²)     Quadratic      Double loop           10,000
O(n³)     Cubic          Triple loop           1,000,000
O(2^n)    Exponential    Recursive Fibonacci   ∞ (avoid!)

RULE: The LOWER the complexity, the BETTER!
```

---

## 📚 Summary

You learned:

✅ **Early exit** - Stop when found  
✅ **Value caching** - Calculate once  
✅ **Avoid unnecessary work** - Filter first  
✅ **Reduce nesting** - Fewer levels  
✅ **Big-O complexity** - Measure efficiency  
✅ **Multiple exits** - Validate fast  
✅ **Advanced techniques** - Unrolling, lazy eval  
✅ **Benchmarking** - Measure performance  

### Final Optimization Checklist

```
✅ Use break when possible
✅ Calculate getarraysize() outside loop
✅ Avoid O(n³) or worse loops
✅ Filter data before processing
✅ Use early return for validations
✅ Cache values used multiple times
✅ Avoid function calls inside loops
✅ Test with large data
```

### Priorities

```
1st - Correctness (does it work?)
2nd - Readability (understandable?)
3rd - Performance (fast?)

Optimize only if:
├─ Code is noticeably slow
├─ Affects multiple players
└─ Profiling identified the bottleneck
```

### Golden Rules

```
1. "Premature optimization is the root of all evil"
   (Don't optimize without measuring first!)

2. "Make it work, make it right, make it fast"
   (In that order!)

3. "The best optimization is not doing the work"
   (Best loop is the one that doesn't exist!)
```

---

## 🎊 CONGRATULATIONS!

You completed the first **10 lessons** of Module 3!

You mastered:
- ✅ Conditionals (if, else, switch, ternary)
- ✅ Boolean logic (AND, OR, NOT)
- ✅ Loops (while, for, do-while)
- ✅ Flow control (break, continue)
- ✅ Nested loops
- ✅ Optimization and performance

**Keep practicing and applying these techniques!** 💪🔥

---

**[→ Next Lesson: labels and goto](lesson-11-labels-goto.md)**

[← Previous Lesson](lesson-09-nested-loops.md) | [Back to Module](README.md)
