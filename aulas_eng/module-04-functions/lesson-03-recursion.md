# Lesson 03: Recursion - Functions That Call Themselves

## 🎯 Lesson Objective

Master recursion, understand the call stack, implement classic recursive algorithms, create elegant solutions for complex problems, and know when to use recursion vs iteration in rAthena.

**Estimated duration:** 2h30  
**Level:** Advanced  
**Prerequisite:** Lessons 01-02

---

## 📖 What Is Recursion?

**Recursion** = Function that **calls itself** to solve a smaller problem!

### Real World Analogy

```
RUSSIAN DOLLS (MATRYOSHKA):

┌─────────────┐
│    Large    │  "Open the next doll"
│ ┌─────────┐ │    ↓
│ │  Medium │ │  "Open the next doll"
│ │ ┌─────┐ │ │    ↓
│ │ │Small│ │ │  "Open the next doll"
│ │ │ ┌─┐ │ │ │    ↓
│ │ │ │•│ │ │ │  "End! No more dolls"
│ │ │ └─┘ │ │ │    ↑
│ │ └─────┘ │ │  Returns assembling...
│ └─────────┘ │
└─────────────┘

Each doll repeats the SAME action:
1. If has doll inside → Open and repeat
2. If not → Stop (base case)
```

---

## 💡 Anatomy of a Recursive Function

### Essential Components

```javascript
function	script	RecursiveFunction	{
	// ══════════════════════════════════════════════════════
	// 1. BASE CASE (Stop condition)
	// ══════════════════════════════════════════════════════
	
	if (stop_condition) {
		return base_value;
	}
	
	// ══════════════════════════════════════════════════════
	// 2. RECURSIVE CALL (Smaller problem)
	// ══════════════════════════════════════════════════════
	
	.@result = callfunc("RecursiveFunction", smaller_parameter);
	
	// ══════════════════════════════════════════════════════
	// 3. PROCESSING (Combine results)
	// ══════════════════════════════════════════════════════
	
	return final_result;
}
```

**WITHOUT base case = INFINITE LOOP!** ⚠️

---

## 📊 Example 1: Factorial (Classic)

```javascript
//═══════════════════════════════════════════════════════════
// RECURSIVE FACTORIAL
// n! = n × (n-1)!
//═══════════════════════════════════════════════════════════

function	script	Factorial	{
	.@n = getarg(0);
	
	// ══════════════════════════════════════════════════════
	// BASE CASE: 0! = 1, 1! = 1
	// ══════════════════════════════════════════════════════
	
	if (.@n <= 1) {
		return 1;
	}
	
	// ══════════════════════════════════════════════════════
	// RECURSIVE CASE: n! = n × (n-1)!
	// ══════════════════════════════════════════════════════
	
	.@result = .@n * callfunc("Factorial", .@n - 1);
	
	return .@result;
}

//═══════════════════════════════════════════════════════════
// DEMONSTRATION
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Factorial Demo	4_M_SAGE_C	{
	
	mes "[Factorial Demo]";
	mes "Calculate factorial!";
	mes " ";
	mes "Enter a number (1-10):";
	input .@num, 1, 10;
	
	// Calculate
	.@result = callfunc("Factorial", .@num);
	
	mes "[Factorial Demo]";
	mes "^00FF00" + .@num + "! = " + .@result + "^000000";
	next;
	
	// Show step by step
	mes "[Factorial Demo]";
	mes "^FFD700═══ STEP BY STEP ═══^000000";
	mes " ";
	mes "Factorial(" + .@num + ")";
	
	for (.@i = .@num; .@i >= 1; .@i--) {
		if (.@i == .@num) {
			mes "= " + .@i + " × Factorial(" + (.@i - 1) + ")";
		}
		else if (.@i > 1) {
			mes "= " + .@i + " × ...";
		}
		else {
			mes "= 1 (base case)";
		}
	}
	
	close;
}
```

**Stack Visualization:**

```
Factorial(5):

CALLS (Stacking):            RETURNS (Unstacking):
═══════════════════          ═══════════════════════════

Factorial(5)                 Factorial(5) = 5 × 24 = 120
  ↓                              ↑
Factorial(4)                 Factorial(4) = 4 × 6 = 24
  ↓                              ↑
Factorial(3)                 Factorial(3) = 3 × 2 = 6
  ↓                              ↑
Factorial(2)                 Factorial(2) = 2 × 1 = 2
  ↓                              ↑
Factorial(1) → return 1      Factorial(1) = 1 (base)

5 calls stacked              5 returns unstacking
```

---

## 🎮 Example 2: Fibonacci (Multiple Recursion)

```javascript
//═══════════════════════════════════════════════════════════
// RECURSIVE FIBONACCI
// F(n) = F(n-1) + F(n-2)
//═══════════════════════════════════════════════════════════

function	script	Fibonacci	{
	.@n = getarg(0);
	
	// ══════════════════════════════════════════════════════
	// BASE CASES
	// ══════════════════════════════════════════════════════
	
	if (.@n == 0) return 0;
	if (.@n == 1) return 1;
	
	// ══════════════════════════════════════════════════════
	// RECURSIVE CASE: F(n) = F(n-1) + F(n-2)
	// ══════════════════════════════════════════════════════
	
	.@fib1 = callfunc("Fibonacci", .@n - 1);
	.@fib2 = callfunc("Fibonacci", .@n - 2);
	
	return .@fib1 + .@fib2;
}

//═══════════════════════════════════════════════════════════
// OPTIMIZED FIBONACCI (Memoization)
//═══════════════════════════════════════════════════════════

function	script	FibonacciMemo	{
	.@n = getarg(0);
	
	// Check cache
	if ($fib_cache[.@n] != 0 || .@n == 0) {
		return $fib_cache[.@n];
	}
	
	// Base cases
	if (.@n == 1) {
		$fib_cache[1] = 1;
		return 1;
	}
	
	// Recursion with cache
	.@result = callfunc("FibonacciMemo", .@n - 1) + 
	           callfunc("FibonacciMemo", .@n - 2);
	
	$fib_cache[.@n] = .@result;
	
	return .@result;
}

//═══════════════════════════════════════════════════════════
// PERFORMANCE COMPARISON
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Fibonacci Demo	4_M_SAGE_A	{
	
	mes "[Fibonacci Demo]";
	mes "Calculate Fibonacci!";
	mes " ";
	mes "Enter n (1-20):";
	input .@n, 1, 20;
	
	// ══════════════════════════════════════════════════════
	// PURE RECURSIVE VERSION
	// ══════════════════════════════════════════════════════
	
	mes "[Fibonacci Demo]";
	mes "Calculating (recursive version)...";
	
	.@start = gettimetick(2);
	.@result1 = callfunc("Fibonacci", .@n);
	.@time1 = gettimetick(2) - .@start;
	
	next;
	
	mes "[Fibonacci Demo]";
	mes "Result: ^00FF00" + .@result1 + "^000000";
	mes "Time: " + .@time1 + "ms";
	next;
	
	// ══════════════════════════════════════════════════════
	// VERSION WITH MEMOIZATION
	// ══════════════════════════════════════════════════════
	
	// Clear cache
	deletearray $fib_cache[0], getarraysize($fib_cache);
	
	mes "[Fibonacci Demo]";
	mes "Calculating (optimized version)...";
	
	.@start = gettimetick(2);
	.@result2 = callfunc("FibonacciMemo", .@n);
	.@time2 = gettimetick(2) - .@start;
	
	next;
	
	mes "[Fibonacci Demo]";
	mes "Result: ^00FF00" + .@result2 + "^000000";
	mes "Time: " + .@time2 + "ms";
	next;
	
	// ══════════════════════════════════════════════════════
	// COMPARISON
	// ══════════════════════════════════════════════════════
	
	.@savings = 0;
	if (.@time1 > 0) {
		.@savings = ((.@time1 - .@time2) * 100) / .@time1;
	}
	
	mes "[Fibonacci Demo]";
	mes "^FFD700═══ COMPARISON ═══^000000";
	mes " ";
	mes "Pure recursion: " + .@time1 + "ms";
	mes "With cache: " + .@time2 + "ms";
	mes " ";
	mes "^00FF00Savings: " + .@savings + "%^000000";
	
	close;
}
```

**Recursion Tree (Fibonacci):**

```
Fibonacci(5):

                    F(5)
                   /    \
                 F(4)    F(3)
                /  \     /  \
              F(3) F(2) F(2) F(1)
              / \   / \  / \
            F(2)F(1)F(1)F(0)F(1)F(0)
            / \
          F(1)F(0)

15 calls to calculate F(5)!
(Much duplication without cache)

With MEMOIZATION:
F(5) → calculates F(4), F(3), F(2), F(1), F(0) once
     → reuses values from cache
     → Only 6 calls!
```

---

## 🔢 Example 3: Recursive Power

```javascript
//═══════════════════════════════════════════════════════════
// RECURSIVE POWER (Exponentiation)
// base^exp = base × base^(exp-1)
//═══════════════════════════════════════════════════════════

function	script	Power	{
	.@base = getarg(0);
	.@exp = getarg(1);
	
	// ══════════════════════════════════════════════════════
	// BASE CASE: base^0 = 1
	// ══════════════════════════════════════════════════════
	
	if (.@exp == 0) {
		return 1;
	}
	
	// ══════════════════════════════════════════════════════
	// BASE CASE: base^1 = base
	// ══════════════════════════════════════════════════════
	
	if (.@exp == 1) {
		return .@base;
	}
	
	// ══════════════════════════════════════════════════════
	// RECURSIVE CASE: base^exp = base × base^(exp-1)
	// ══════════════════════════════════════════════════════
	
	return .@base * callfunc("Power", .@base, .@exp - 1);
}

//═══════════════════════════════════════════════════════════
// OPTIMIZED POWER (Fast Exponentiation)
// If exp is even: base^exp = (base^2)^(exp/2)
// If exp is odd: base^exp = base × base^(exp-1)
//═══════════════════════════════════════════════════════════

function	script	FastPower	{
	.@base = getarg(0);
	.@exp = getarg(1);
	
	// Base case
	if (.@exp == 0) return 1;
	if (.@exp == 1) return .@base;
	
	// If exponent is even
	if (.@exp % 2 == 0) {
		.@half = callfunc("FastPower", .@base, .@exp / 2);
		return .@half * .@half;
	}
	// If exponent is odd
	else {
		return .@base * callfunc("FastPower", .@base, .@exp - 1);
	}
}

//═══════════════════════════════════════════════════════════
// DEMONSTRATION
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Power Demo	4_M_SAGE_B	{
	
	mes "[Power Demo]";
	mes "Calculate base^exponent!";
	next;
	
	mes "[Power Demo]";
	mes "Base:";
	input .@base, 1, 10;
	
	mes "[Power Demo]";
	mes "Exponent:";
	input .@exp, 0, 10;
	
	// ══════════════════════════════════════════════════════
	// METHOD 1: SIMPLE RECURSION
	// ══════════════════════════════════════════════════════
	
	.@start1 = gettimetick(2);
	.@result1 = callfunc("Power", .@base, .@exp);
	.@time1 = gettimetick(2) - .@start1;
	
	mes "[Power Demo]";
	mes "^00FF00Simple Recursion:^000000";
	mes .@base + "^" + .@exp + " = " + .@result1;
	mes "Time: " + .@time1 + "ms";
	next;
	
	// ══════════════════════════════════════════════════════
	// METHOD 2: FAST EXPONENTIATION
	// ══════════════════════════════════════════════════════
	
	.@start2 = gettimetick(2);
	.@result2 = callfunc("FastPower", .@base, .@exp);
	.@time2 = gettimetick(2) - .@start2;
	
	mes "[Power Demo]";
	mes "^FFD700Fast Exponentiation:^000000";
	mes .@base + "^" + .@exp + " = " + .@result2;
	mes "Time: " + .@time2 + "ms";
	next;
	
	// ══════════════════════════════════════════════════════
	// COMPARISON
	// ══════════════════════════════════════════════════════
	
	mes "[Power Demo]";
	mes "^FFD700═══ COMPLEXITY ═══^000000";
	mes " ";
	mes "Simple: O(n) = " + .@exp + " calls";
	
	// Calculate log2(exp) approximately
	.@fast = 0;
	.@temp = .@exp;
	while (.@temp > 0) {
		.@temp /= 2;
		.@fast++;
	}
	
	mes "Fast: O(log n) ≈ " + .@fast + " calls";
	
	close;
}
```

**Complexity Comparison:**

```
2^10 (1024):

SIMPLE RECURSION:       FAST EXPONENTIATION:
═════════════════       ═══════════════════════

2^10 = 2 × 2^9          2^10 = (2^5)^2
2^9 = 2 × 2^8           2^5 = 2 × 2^4
2^8 = 2 × 2^7           2^4 = (2^2)^2
...                     2^2 = (2^1)^2
2^1 = 2                 2^1 = 2

10 calls                4 calls!
O(n)                    O(log n)
```

---

## 🎯 Example 4: Sum of Digits

```javascript
//═══════════════════════════════════════════════════════════
// SUM OF DIGITS OF A NUMBER
// 1234 → 1 + 2 + 3 + 4 = 10
//═══════════════════════════════════════════════════════════

function	script	SumDigits	{
	.@num = getarg(0);
	
	// ══════════════════════════════════════════════════════
	// BASE CASE: Single digit number
	// ══════════════════════════════════════════════════════
	
	if (.@num < 10) {
		return .@num;
	}
	
	// ══════════════════════════════════════════════════════
	// RECURSIVE CASE
	// ══════════════════════════════════════════════════════
	
	// Last digit: num % 10
	// Rest: num / 10
	
	.@last_digit = .@num % 10;
	.@rest = .@num / 10;
	
	return .@last_digit + callfunc("SumDigits", .@rest);
}

//═══════════════════════════════════════════════════════════
// DIGITAL ROOT (Sum until single digit)
//═══════════════════════════════════════════════════════════

function	script	DigitalRoot	{
	.@num = getarg(0);
	
	// Base case: single digit number
	if (.@num < 10) {
		return .@num;
	}
	
	// Sum digits
	.@sum = callfunc("SumDigits", .@num);
	
	// Recursion: continue summing until single digit
	return callfunc("DigitalRoot", .@sum);
}

//═══════════════════════════════════════════════════════════
// DEMO
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Digits Demo	4_M_SAGE_C	{
	
	mes "[Digits Demo]";
	mes "Enter a number:";
	input .@num;
	
	// Sum of digits
	.@sum = callfunc("SumDigits", .@num);
	
	mes "[Digits Demo]";
	mes "Number: ^00FF00" + .@num + "^000000";
	mes "Sum of digits: ^00FF00" + .@sum + "^000000";
	next;
	
	// Digital root
	.@root = callfunc("DigitalRoot", .@num);
	
	mes "[Digits Demo]";
	mes "Digital root: ^FFD700" + .@root + "^000000";
	mes " ";
	mes "Step by step example:";
	
	.@temp = .@num;
	.@step = 1;
	
	while (.@temp >= 10) {
		.@temp = callfunc("SumDigits", .@temp);
		mes "Step " + .@step + ": " + .@temp;
		.@step++;
	}
	
	close;
}
```

**Execution Example:**

```
SumDigits(1234):

1234
 ↓ last digit = 4, rest = 123
4 + SumDigits(123)
      ↓ last digit = 3, rest = 12
    3 + SumDigits(12)
          ↓ last digit = 2, rest = 1
        2 + SumDigits(1)
              ↓ base case
            1

Returns: 4 + 3 + 2 + 1 = 10

DigitalRoot(9875):
9875 → 29 → 11 → 2
```

---

## ⚠️ Recursion vs Iteration

### When to Use Recursion

```
✅ Naturally recursive structures
   - Trees
   - Graphs
   - "Divide and conquer" problems

✅ Cleaner/more elegant code
   - Factorial
   - Fibonacci
   - Tower of Hanoi

✅ Backtracking
   - Mazes
   - Permutations
   - Sudoku
```

### When to Use Iteration

```
✅ Critical performance
   - Loops are faster

✅ Large amounts of data
   - Avoids stack overflow

✅ Simple logic
   - For loop is clearer

✅ rAthena specific
   - Limited stack (~100 levels)
```

### Conversion: Recursion → Iteration

```javascript
// RECURSIVE
function	script	FactorialRec	{
	.@n = getarg(0);
	if (.@n <= 1) return 1;
	return .@n * callfunc("FactorialRec", .@n - 1);
}

// ITERATIVE
function	script	FactorialIter	{
	.@n = getarg(0);
	.@result = 1;
	
	for (.@i = 2; .@i <= .@n; .@i++) {
		.@result *= .@i;
	}
	
	return .@result;
}

ITERATIVE BENEFIT:
- Faster (no call overhead)
- Doesn't use stack
- No risk of stack overflow
```

---

## 📚 Recursion in Trees

```javascript
//═══════════════════════════════════════════════════════════
// EXAMPLE: SKILL TREE
// Check if can learn skill (recursive prerequisites)
//═══════════════════════════════════════════════════════════

function	script	CanLearnSkill	{
	.@skill_id = getarg(0);
	
	// ══════════════════════════════════════════════════════
	// BASE CASE: Basic skill (no prerequisite)
	// ══════════════════════════════════════════════════════
	
	if (.@skill_id == 1) {
		// Basic skill - can always learn if level OK
		return (BaseLevel >= 10);
	}
	
	// ══════════════════════════════════════════════════════
	// CHECK IF ALREADY LEARNED
	// ══════════════════════════════════════════════════════
	
	if (getskilllv(.@skill_id) > 0) {
		return 1;  // Already has
	}
	
	// ══════════════════════════════════════════════════════
	// RECURSIVE CASE: Check prerequisites
	// ══════════════════════════════════════════════════════
	
	// Simulate skill tree
	switch (.@skill_id) {
		case 2:  // Needs skill 1
			return callfunc("CanLearnSkill", 1);
		
		case 3:  // Needs skill 2
			return callfunc("CanLearnSkill", 2);
		
		case 4:  // Needs skills 2 AND 3
			.@req1 = callfunc("CanLearnSkill", 2);
			.@req2 = callfunc("CanLearnSkill", 3);
			return (.@req1 && .@req2);
		
		default:
			return 0;
	}
}
```

---

## 📚 Summary

You learned:

✅ **Recursion** - Function that calls itself  
✅ **Base case** - Stop condition (CRITICAL!)  
✅ **Call stack** - Stack of calls  
✅ **Factorial** - Classic example  
✅ **Fibonacci** - Multiple recursion + memoization  
✅ **Power** - Fast exponentiation O(log n)  
✅ **Sum digits** - Number manipulation  
✅ **Recursion vs Iteration** - When to use each  

### Mastery Checklist

- [ ] Does every recursion have a base case?
- [ ] Know when to use recursion vs iteration?
- [ ] Use memoization when appropriate?
- [ ] Understand the call stack?
- [ ] Test maximum depth?
- [ ] Consider performance?
- [ ] Convert to iteration when necessary?

### Cautions

```
⚠️ ALWAYS have a base case!
⚠️ Ensure it converges to base case
⚠️ Stack overflow with many levels (>100)
⚠️ Performance: recursion is slower
⚠️ Pure Fibonacci = O(2^n) → use cache!
⚠️ Test with small values first
```

### Templates

```javascript
// TEMPLATE: Basic recursion
function	script	BasicRecursion	{
	.@param = getarg(0);
	
	// BASE CASE (REQUIRED!)
	if (stop_condition) {
		return base_value;
	}
	
	// RECURSIVE CASE
	return callfunc("BasicRecursion", smaller_param);
}

// TEMPLATE: With cache (memoization)
function	script	RecursionCache	{
	.@param = getarg(0);
	
	// Check cache
	if ($cache[.@param] != 0) {
		return $cache[.@param];
	}
	
	// Base case
	if (condition) return value;
	
	// Recursion
	.@result = callfunc("RecursionCache", ...);
	
	// Save cache
	$cache[.@param] = .@result;
	
	return .@result;
}
```

---

**[→ Next Lesson: Higher-Order Functions](lesson-04-higher-order-functions.md)**

[← Previous Lesson](lesson-02-parameters-return.md) | [Back to Module](README.md)
