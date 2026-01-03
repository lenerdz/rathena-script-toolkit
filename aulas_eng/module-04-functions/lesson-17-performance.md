# Lesson 17: Performance and Optimization - Fast and Efficient Code

## 🎯 Lesson Objective

Understand performance concepts, identify bottlenecks, apply optimization techniques, implement intelligent caching, reduce algorithmic complexity, optimize loops and arrays, and create efficient code without sacrificing readability.

**Estimated duration:** 2h30  
**Level:** Advanced  
**Prerequisite:** Lessons 01-16

---

## 📖 What Is Performance?

**Performance** = How fast and efficiently your code executes!

### Real World Analogy

```
TWO ROUTES TO WORK:

Slow Route:              Fast Route:
══════════════          ═══════════════

├─ Street with lights   ├─ Highway
├─ Heavy traffic        ├─ No stops
├─ 30 km, 1 hour        ├─ 25 km, 20 min
└─ Arrive late          └─ Arrive early

Inefficient             Optimized!
```

**Optimization** = Finding the fastest path without losing quality!

---

## 💡 Optimization Rules

```javascript
//═══════════════════════════════════════════════════════════
// GOLDEN RULES OF OPTIMIZATION
//═══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════
// RULE 1: "Premature optimization is the root of all evil"
// ══════════════════════════════════════════════════════

1. Write CORRECT code first
2. Write READABLE code
3. Only then optimize IF NECESSARY

// ══════════════════════════════════════════════════════
// RULE 2: Measure before optimizing
// ══════════════════════════════════════════════════════

Use gettimetick() to measure real time
Compare BEFORE and AFTER optimization

// ══════════════════════════════════════════════════════
// RULE 3: Optimize bottlenecks, not everything
// ══════════════════════════════════════════════════════

80% of time is spent in 20% of code
Find that 20% and optimize!

// ══════════════════════════════════════════════════════
// RULE 4: Readability > Micro performance
// ══════════════════════════════════════════════════════

Gaining 0.001s isn't worth unreadable code
Gaining 2s is!
```

---

## 📊 Benchmark System

```javascript
//═══════════════════════════════════════════════════════════
// BENCHMARK LIBRARY
//═══════════════════════════════════════════════════════════

-	script	BenchmarkLib	-1	{

// ═══════════════════════════════════════════════════════════
// FUNCTION: BENCHMARK_START
// ═══════════════════════════════════════════════════════════
function	script	BenchmarkStart	{
	@benchmark_start = gettimetick(2);
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: BENCHMARK_END
// Returns elapsed time in milliseconds
// ═══════════════════════════════════════════════════════════
function	script	BenchmarkEnd	{
	.@end = gettimetick(2);
	.@elapsed = .@end - @benchmark_start;
	
	// gettimetick returns seconds, convert to ms
	.@ms = .@elapsed * 1000;
	
	return .@ms;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: BENCHMARK (Execute and measure automatically)
// ═══════════════════════════════════════════════════════════
function	script	Benchmark	{
	.@label$ = getarg(0);
	
	debugmes "═══════════════════════════════════════";
	debugmes "BENCHMARK: " + .@label$;
	debugmes "═══════════════════════════════════════";
	
	return 1;
}
}

//═══════════════════════════════════════════════════════════
// EXAMPLE: PERFORMANCE COMPARISON
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Performance Demo	4_M_SAGE_C	{
	
	mes "[Performance Demo]";
	mes "Performance Comparison!";
	next;
	
	// ══════════════════════════════════════════════════════
	// TEST 1: LOOP vs NATIVE ARRAY
	// ══════════════════════════════════════════════════════
	
	mes "[Performance Demo]";
	mes "^FFD700TEST 1: Inefficient vs Efficient Loop^000000";
	next;
	
	// INEFFICIENT: Recalculate every iteration
	callfunc("BenchmarkStart");
	
	for (.@i = 0; .@i < 100; .@i++) {
		.@size = getarraysize(.@arr);  // BAD: Calculated 100x!
		// ...
	}
	
	.@time_slow = callfunc("BenchmarkEnd");
	
	// EFFICIENT: Calculate once
	callfunc("BenchmarkStart");
	
	.@size = getarraysize(.@arr);  // GOOD: Calculated 1x!
	for (.@i = 0; .@i < 100; .@i++) {
		// ...
	}
	
	.@time_fast = callfunc("BenchmarkEnd");
	
	mes "[Performance Demo]";
	mes "Inefficient: " + .@time_slow + "ms";
	mes "Efficient: " + .@time_fast + "ms";
	mes " ";
	
	if (.@time_slow > .@time_fast) {
		.@improvement = ((.@time_slow - .@time_fast) * 100) / .@time_slow;
		mes "^00FF00Improvement: " + .@improvement + "%^000000";
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// TEST 2: STRING CONCATENATION
	// ══════════════════════════════════════════════════════
	
	mes "[Performance Demo]";
	mes "^FFD700TEST 2: String Concatenation^000000";
	next;
	
	// INEFFICIENT: Multiple small concatenations
	callfunc("BenchmarkStart");
	
	.@str$ = "";
	for (.@i = 0; .@i < 50; .@i++) {
		.@str$ = .@str$ + "x";  // Creates new string each time
	}
	
	.@time_slow = callfunc("BenchmarkEnd");
	
	// EFFICIENT: Build at once (when possible)
	callfunc("BenchmarkStart");
	
	.@str$ = callfunc("Repeat", "x", 50);
	
	.@time_fast = callfunc("BenchmarkEnd");
	
	mes "[Performance Demo]";
	mes "Loop: " + .@time_slow + "ms";
	mes "Function: " + .@time_fast + "ms";
	mes " ";
	
	if (.@time_slow > .@time_fast) {
		.@improvement = ((.@time_slow - .@time_fast) * 100) / .@time_slow;
		mes "^00FF00Improvement: " + .@improvement + "%^000000";
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// TEST 3: EARLY RETURN
	// ══════════════════════════════════════════════════════
	
	mes "[Performance Demo]";
	mes "^FFD700TEST 3: Early Return^000000";
	mes " ";
	mes "Returning early avoids unnecessary processing!";
	next;
	
	mes "[Performance Demo]";
	mes "^FF0000Bad:^000000";
	mes " ";
	mes "if (condition) {";
	mes "  // 100 lines";
	mes "}";
	mes "else {";
	mes "  return;  // Too late!";
	mes "}";
	next;
	
	mes "[Performance Demo]";
	mes "^00FF00Good:^000000";
	mes " ";
	mes "if (!condition) {";
	mes "  return;  // Early return!";
	mes "}";
	mes "// 100 lines";
	mes "// Only executes if necessary";
	
	close;
}
```

---

## 🎮 Optimization Techniques

```javascript
//═══════════════════════════════════════════════════════════
// OPTIMIZATION TECHNIQUES
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Optimization Tips	4_M_SAGE_A	{
	
	mes "[Optimization Tips]";
	mes "^FFD700╔════════════════════════════╗^000000";
	mes "^FFD700║  OPTIMIZATION TECHNIQUES   ║^000000";
	mes "^FFD700╚════════════════════════════╝^000000";
	next;
	
L_Menu:
	mes "[Optimization Tips]";
	mes "Choose a topic:";
	next;
	
	switch(select("Loop Optimization:Data Cache:Early Return:Avoid Duplication:Efficient Arrays:Exit")) {
		case 1: callsub(L_LoopOpt); break;
		case 2: callsub(L_Cache); break;
		case 3: callsub(L_EarlyReturn); break;
		case 4: callsub(L_NoDuplication); break;
		case 5: callsub(L_ArrayOpt); break;
		case 6: close;
	}
	
	goto L_Menu;

L_LoopOpt:
	// ══════════════════════════════════════════════════════
	// LOOP OPTIMIZATION
	// ══════════════════════════════════════════════════════
	
	mes "[Optimization Tips]";
	mes "^FFD700LOOP OPTIMIZATION^000000";
	mes " ";
	mes "^FF00001. BAD - Repeated calculation:^000000";
	mes " ";
	mes "for (.@i = 0; .@i < getarraysize(.@arr); .@i++) {";
	mes "  // getarraysize() called every iteration!";
	mes "}";
	next;
	
	mes "[Optimization Tips]";
	mes "^00FF002. GOOD - Cache size:^000000";
	mes " ";
	mes ".@size = getarraysize(.@arr);";
	mes "for (.@i = 0; .@i < .@size; .@i++) {";
	mes "  // Size calculated only 1x!";
	mes "}";
	next;
	
	mes "[Optimization Tips]";
	mes "^FFD700IMPACT:^000000";
	mes " ";
	mes "Array of 1000 elements:";
	mes "Bad: 1000 calls";
	mes "Good: 1 call";
	mes " ";
	mes "^00FF00999x more efficient!^000000";
	
	next;
	return;

L_Cache:
	// ══════════════════════════════════════════════════════
	// DATA CACHE
	// ══════════════════════════════════════════════════════
	
	mes "[Optimization Tips]";
	mes "^FFD700DATA CACHE^000000";
	mes " ";
	mes "Store results of expensive calculations!";
	next;
	
	mes "[Optimization Tips]";
	mes "^FF0000BAD - Always recalculate:^000000";
	mes " ";
	mes "function GetPlayerPower {";
	mes "  .@power = BaseLevel * 10;";
	mes "  .@power += JobLevel * 5;";
	mes "  .@power += readparam(bStr) * 2;";
	mes "  // ... many calculations";
	mes "  return .@power;";
	mes "}";
	mes " ";
	mes "// Called 100x in combat!";
	next;
	
	mes "[Optimization Tips]";
	mes "^00FF00GOOD - Intelligent cache:^000000";
	mes " ";
	mes "function GetPlayerPower {";
	mes "  // Check cache";
	mes "  if (#power_cache_time + 300 > gettimetick(2)) {";
	mes "    return #power_cache;  // Valid cache!";
	mes "  }";
	mes "  ";
	mes "  // Recalculate and cache";
	mes "  #power_cache = /* calculation */;";
	mes "  #power_cache_time = gettimetick(2);";
	mes "  return #power_cache;";
	mes "}";
	next;
	
	mes "[Optimization Tips]";
	mes "^FFD700STRATEGY:^000000";
	mes " ";
	mes "1. Cache for 5 minutes";
	mes "2. Invalidate on level up";
	mes "3. Recalculate only if necessary";
	mes " ";
	mes "^00FF00100x calls → 1 calculation!^000000";
	
	next;
	return;

L_EarlyReturn:
	// ══════════════════════════════════════════════════════
	// EARLY RETURN
	// ══════════════════════════════════════════════════════
	
	mes "[Optimization Tips]";
	mes "^FFD700EARLY RETURN^000000";
	mes " ";
	mes "Exit functions early when possible!";
	next;
	
	mes "[Optimization Tips]";
	mes "^FF0000BAD - Process everything:^000000";
	mes " ";
	mes "function ProcessQuest {";
	mes "  if (quest_complete) {";
	mes "    // 200 lines of code";
	mes "    // ...";
	mes "    return 1;";
	mes "  }";
	mes "  else {";
	mes "    return 0;";
	mes "  }";
	mes "}";
	next;
	
	mes "[Optimization Tips]";
	mes "^00FF00GOOD - Early return:^000000";
	mes " ";
	mes "function ProcessQuest {";
	mes "  if (!quest_complete) {";
	mes "    return 0;  // Exit early!";
	mes "  }";
	mes "  ";
	mes "  // 200 lines";
	mes "  // Only executes if quest_complete";
	mes "  return 1;";
	mes "}";
	next;
	
	mes "[Optimization Tips]";
	mes "^FFD700BENEFIT:^000000";
	mes " ";
	mes "If 90% of players already completed:";
	mes "Avoids processing 200 lines 90% of the time!";
	
	next;
	return;

L_NoDuplication:
	// ══════════════════════════════════════════════════════
	// AVOID DUPLICATION
	// ══════════════════════════════════════════════════════
	
	mes "[Optimization Tips]";
	mes "^FFD700AVOID DUPLICATION^000000";
	mes " ";
	mes "Don't calculate the same thing multiple times!";
	next;
	
	mes "[Optimization Tips]";
	mes "^FF0000BAD:^000000";
	mes " ";
	mes ".@result = (BaseLevel * 10 + JobLevel * 5);";
	mes "if (.@result > 100) {";
	mes "  // use result";
	mes "}";
	mes "mes \"Your power: \" + (BaseLevel * 10 + JobLevel * 5);";
	mes "// Calculated 2x!";
	next;
	
	mes "[Optimization Tips]";
	mes "^00FF00GOOD:^000000";
	mes " ";
	mes ".@power = (BaseLevel * 10 + JobLevel * 5);";
	mes "if (.@power > 100) {";
	mes "  // use power";
	mes "}";
	mes "mes \"Your power: \" + .@power;";
	mes "// Calculated 1x!";
	next;
	
	mes "[Optimization Tips]";
	mes "^FFD700RULE:^000000";
	mes " ";
	mes "If you use a value 2+ times,";
	mes "store it in a variable!";
	
	next;
	return;

L_ArrayOpt:
	// ══════════════════════════════════════════════════════
	// EFFICIENT ARRAYS
	// ══════════════════════════════════════════════════════
	
	mes "[Optimization Tips]";
	mes "^FFD700EFFICIENT ARRAYS^000000";
	mes " ";
	mes "Techniques for working with large arrays!";
	next;
	
	mes "[Optimization Tips]";
	mes "^00FF001. Pre-allocation:^000000";
	mes " ";
	mes "If you know the final size,";
	mes "use setarray to create at once.";
	mes " ";
	mes "setarray .@arr[0], 0;  // Index 0";
	mes "cleararray .@arr[0], 0, 1000;  // 1000 slots";
	next;
	
	mes "[Optimization Tips]";
	mes "^00FF002. Avoid reallocation:^000000";
	mes " ";
	mes "^FF0000BAD:^000000";
	mes "for (.@i = 0; .@i < 1000; .@i++) {";
	mes "  .@arr[.@i] = .@i;  // Expands array 1000x";
	mes "}";
	mes " ";
	mes "^00FF00GOOD:^000000";
	mes "cleararray .@arr[0], 0, 1000;  // 1x";
	mes "for (.@i = 0; .@i < 1000; .@i++) {";
	mes "  .@arr[.@i] = .@i;";
	mes "}";
	next;
	
	mes "[Optimization Tips]";
	mes "^00FF003. Limit size:^000000";
	mes " ";
	mes "Very large arrays = problem!";
	mes "Limit to 100-200 elements when possible.";
	mes " ";
	mes "Use deletearray to clean periodically.";
	
	next;
	return;
}
```

---

## 🔢 Example: Cache System

```javascript
//═══════════════════════════════════════════════════════════
// INTELLIGENT CACHE SYSTEM
//═══════════════════════════════════════════════════════════

-	script	CacheSystem	-1	{

// ═══════════════════════════════════════════════════════════
// FUNCTION: GET_CACHED (Generic cache)
// ═══════════════════════════════════════════════════════════
function	script	GetCached	{
	.@cache_key$ = getarg(0);
	.@cache_duration = getarg(1);  // Seconds
	.@recalc_func$ = getarg(2);    // Function to recalculate
	
	// Check if cache exists
	.@cache_var$ = "#cache_" + .@cache_key$;
	.@cache_time_var$ = "#cache_time_" + .@cache_key$;
	
	// Simplified: in production, use getd/setd for dynamic access
	
	// If cache valid, return
	.@now = gettimetick(2);
	.@cache_time = 0;  // getd(.@cache_time_var$)
	
	if (.@cache_time + .@cache_duration > .@now) {
		// Valid cache!
		debugmes "[CACHE] HIT: " + .@cache_key$;
		return 0;  // getd(.@cache_var$)
	}
	
	// Invalid cache, recalculate
	debugmes "[CACHE] MISS: " + .@cache_key$ + " (recalculating...)";
	
	// Recalculate (simulated)
	.@new_value = 0;  // callfunc(.@recalc_func$)
	
	// Save cache
	// setd(.@cache_var$, .@new_value)
	// setd(.@cache_time_var$, .@now)
	
	return .@new_value;
}
}

prontera,160,160,4	script	Cache Demo	4_M_SAGE_B	{
	
	mes "[Cache Demo]";
	mes "Intelligent Cache System!";
	next;
	
	// ══════════════════════════════════════════════════════
	// EXAMPLE: EXPENSIVE CALCULATION
	// ══════════════════════════════════════════════════════
	
	mes "[Cache Demo]";
	mes "Calculating player statistics...";
	mes " ";
	mes "^777777(Expensive operation: 500ms)^000000";
	next;
	
	// First time: Calculate
	callfunc("BenchmarkStart");
	
	.@stats = callsub(L_CalculateStats);
	
	.@time1 = callfunc("BenchmarkEnd");
	
	mes "[Cache Demo]";
	mes "^FFD700First call:^000000 " + .@time1 + "ms";
	mes "Stats: " + .@stats;
	next;
	
	// Second time: Cache!
	mes "[Cache Demo]";
	mes "Calculating again...";
	next;
	
	callfunc("BenchmarkStart");
	
	// Check cache
	if (#stats_cache_time + 300 > gettimetick(2)) {
		.@stats = #stats_cache;
	}
	else {
		.@stats = callsub(L_CalculateStats);
	}
	
	.@time2 = callfunc("BenchmarkEnd");
	
	mes "[Cache Demo]";
	mes "^00FF00Second call:^000000 " + .@time2 + "ms";
	mes "Stats: " + .@stats;
	mes " ";
	
	if (.@time2 < .@time1) {
		.@speedup = (.@time1 / .@time2);
		mes "^00FF00" + .@speedup + "x faster!^000000";
	}
	
	close;

L_CalculateStats:
	// Simulate expensive calculation
	.@result = 0;
	
	for (.@i = 0; .@i < 100; .@i++) {
		.@result += BaseLevel;
		.@result += JobLevel;
		.@result += readparam(bStr);
		// ... many calculations
	}
	
	// Cache result
	#stats_cache = .@result;
	#stats_cache_time = gettimetick(2);
	
	return .@result;
}
```

---

## 📚 Summary

You learned:

✅ **Optimization rules** - Correct > Readable > Fast  
✅ **Benchmark** - Measure before and after  
✅ **Loop optimization** - Size caching  
✅ **String concatenation** - Avoid multiple concatenations  
✅ **Early return** - Exit functions early  
✅ **Intelligent cache** - Store expensive results  
✅ **Avoid duplication** - Calculate 1x, use multiple times  
✅ **Efficient arrays** - Pre-allocation and limits  

### Mastery Checklist

- [ ] Measure performance before optimizing?
- [ ] Optimize only identified bottlenecks?
- [ ] Use cache for expensive calculations?
- [ ] Avoid repeated calculations in loops?
- [ ] Implement early return?
- [ ] Arrays are pre-allocated when possible?
- [ ] Code remains readable after optimization?

### Algorithmic Complexity

```
O(1)      - Constant      - Direct access
O(log n)  - Logarithmic   - Binary search
O(n)      - Linear        - Simple loop
O(n log n)- Linearithmic  - Merge sort
O(n²)     - Quadratic     - Double loop
O(2^n)    - Exponential   - Recursion without memoization

GOAL: Keep O(n) or better when possible!
```

### Performance Checklist

```
✅ Loops don't do repeated calculations?
✅ Strings are concatenated efficiently?
✅ Arrays are pre-allocated?
✅ Expensive calculations are cached?
✅ Early returns implemented?
✅ Functions don't do unnecessary work?
✅ Data is invalidated correctly?
✅ Benchmarks confirm improvement?
```

### When to Optimize?

```
✓ Yes: Code executed 1000+ times/second
✓ Yes: Bottleneck identified with benchmark
✓ Yes: Players complaining about lag
✓ Yes: Loops with thousands of iterations

✗ No: Code executed 1x/day
✗ No: Gain < 10ms
✗ No: Sacrifices readability significantly
✗ No: Before having working code
```

---

**[→ Next Lesson: Patterns and Best Practices](lesson-18-patterns.md)**

[← Previous Lesson](lesson-16-debug-testing.md) | [Back to Module](README.md)
