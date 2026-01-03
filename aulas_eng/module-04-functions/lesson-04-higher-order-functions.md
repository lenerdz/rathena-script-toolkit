# Lesson 04: Higher-Order Functions - Callbacks and Strategies

## 🎯 Lesson Objective

Understand higher-order functions (that receive/return functions), implement callback patterns in rAthena, create pluggable strategy systems, and build flexible frameworks using functions as data.

**Estimated duration:** 2h  
**Level:** Advanced  
**Prerequisite:** Lessons 01-03

---

## 📖 What Are Higher-Order Functions?

**Higher-Order Functions** = Functions that receive OTHER FUNCTIONS as parameters or return them!

### Real World Analogy

```
MACHINE FACTORY:

Normal Machine:                Higher-Order Machine:
═══════════════                ═══════════════════════════

[INPUT] → PROCESS → [OUTPUT]  [INPUT + METHOD] → [OUTPUT]
                                         ↑
Example:                          Method passed as parameter!
Coffee → [GRIND] → Powder
                               Coffee + [GRIND] → Powder
                               Coffee + [ROAST] → Roasted
                               Coffee + [PACK] → Packed

SAME MACHINE, DIFFERENT BEHAVIORS!
```

---

## 💡 Callbacks in rAthena (Simulated)

rAthena doesn't have first-class functions, but we can simulate with **name strings** + `callfunc`!

### Basic Callback Pattern

```javascript
//═══════════════════════════════════════════════════════════
// FUNCTION THAT RECEIVES CALLBACK
//═══════════════════════════════════════════════════════════

function	script	ProcessArray	{
	// Parameters:
	// 0: Callback name (string)
	// 1+: Array elements
	
	.@callback$ = getarg(0);
	
	// Process each element
	.@result = 0;
	.@idx = 1;
	
	while (getarg(.@idx, -999) != -999) {
		.@element = getarg(.@idx);
		
		// CALL CALLBACK for each element
		.@value = callfunc(.@callback$, .@element);
		
		.@result += .@value;
		.@idx++;
	}
	
	return .@result;
}

//═══════════════════════════════════════════════════════════
// SPECIFIC CALLBACKS
//═══════════════════════════════════════════════════════════

function	script	Double	{
	return getarg(0) * 2;
}

function	script	Square	{
	.@n = getarg(0);
	return .@n * .@n;
}

function	script	Cube	{
	.@n = getarg(0);
	return .@n * .@n * .@n;
}

//═══════════════════════════════════════════════════════════
// USAGE
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Callback Demo	4_M_SAGE_C	{
	
	mes "[Callback Demo]";
	mes "Processing with callbacks!";
	next;
	
	// Array: [1, 2, 3, 4, 5]
	
	// ══════════════════════════════════════════════════════
	// CALLBACK: DOUBLE
	// ══════════════════════════════════════════════════════
	
	.@result1 = callfunc("ProcessArray", "Double", 1, 2, 3, 4, 5, -999);
	
	mes "[Callback Demo]";
	mes "^00FF00Double:^000000";
	mes "Sum of [2, 4, 6, 8, 10]";
	mes "Result: ^FFD700" + .@result1 + "^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// CALLBACK: SQUARE
	// ══════════════════════════════════════════════════════
	
	.@result2 = callfunc("ProcessArray", "Square", 1, 2, 3, 4, 5, -999);
	
	mes "[Callback Demo]";
	mes "^00FF00Square:^000000";
	mes "Sum of [1, 4, 9, 16, 25]";
	mes "Result: ^FFD700" + .@result2 + "^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// CALLBACK: CUBE
	// ══════════════════════════════════════════════════════
	
	.@result3 = callfunc("ProcessArray", "Cube", 1, 2, 3, 4, 5, -999);
	
	mes "[Callback Demo]";
	mes "^00FF00Cube:^000000";
	mes "Sum of [1, 8, 27, 64, 125]";
	mes "Result: ^FFD700" + .@result3 + "^000000";
	
	close;
}
```

**Callback Power:**

```
SAME ProcessArray FUNCTION:
├─ "Double" → sum doubles
├─ "Square" → sum squares
└─ "Cube" → sum cubes

1 FUNCTION, N BEHAVIORS!
```

---

## 📊 Example 1: Sorting System with Strategy

```javascript
//═══════════════════════════════════════════════════════════
// SORTING WITH CUSTOMIZABLE COMPARATOR
//═══════════════════════════════════════════════════════════

function	script	SortArray	{
	// Parameters:
	// 0: Comparator name
	// Uses global arrays $sort_*
	
	.@comparator$ = getarg(0);
	.@size = getarraysize($sort_array);
	
	// Bubble Sort with custom comparator
	for (.@i = 0; .@i < .@size - 1; .@i++) {
		for (.@j = 0; .@j < .@size - .@i - 1; .@j++) {
			// CALL COMPARATOR
			.@should_swap = callfunc(.@comparator$, 
			                        $sort_array[.@j], 
			                        $sort_array[.@j + 1]);
			
			if (.@should_swap) {
				// Swap
				.@temp = $sort_array[.@j];
				$sort_array[.@j] = $sort_array[.@j + 1];
				$sort_array[.@j + 1] = .@temp;
			}
		}
	}
	
	return;
}

//═══════════════════════════════════════════════════════════
// COMPARATORS
//═══════════════════════════════════════════════════════════

// Ascending
function	script	CompareAscending	{
	.@a = getarg(0);
	.@b = getarg(1);
	return (.@a > .@b);  // Swap if a > b
}

// Descending
function	script	CompareDescending	{
	.@a = getarg(0);
	.@b = getarg(1);
	return (.@a < .@b);  // Swap if a < b
}

// Even first
function	script	CompareEvenFirst	{
	.@a = getarg(0);
	.@b = getarg(1);
	
	.@a_even = (.@a % 2 == 0);
	.@b_even = (.@b % 2 == 0);
	
	// If a is odd and b is even, swap
	if (!.@a_even && .@b_even) return 1;
	
	// Otherwise, ascending order
	if (.@a_even == .@b_even) return (.@a > .@b);
	
	return 0;
}

//═══════════════════════════════════════════════════════════
// DEMONSTRATION
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Sort Demo	4_M_SAGE_A	{
	
	mes "[Sort Demo]";
	mes "Sorting with strategy!";
	next;
	
	// Original array
	setarray $sort_array[0], 5, 2, 8, 1, 9, 3, 7, 4, 6;
	
	mes "[Sort Demo]";
	mes "Original array:";
	mes "^FFD700[5, 2, 8, 1, 9, 3, 7, 4, 6]^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// STRATEGY 1: ASCENDING
	// ══════════════════════════════════════════════════════
	
	setarray $sort_array[0], 5, 2, 8, 1, 9, 3, 7, 4, 6;
	callfunc("SortArray", "CompareAscending");
	
	.@result$ = "";
	for (.@i = 0; .@i < 9; .@i++) {
		.@result$ += $sort_array[.@i];
		if (.@i < 8) .@result$ += ", ";
	}
	
	mes "[Sort Demo]";
	mes "^00FF00Ascending:^000000";
	mes "[" + .@result$ + "]";
	next;
	
	// ══════════════════════════════════════════════════════
	// STRATEGY 2: DESCENDING
	// ══════════════════════════════════════════════════════
	
	setarray $sort_array[0], 5, 2, 8, 1, 9, 3, 7, 4, 6;
	callfunc("SortArray", "CompareDescending");
	
	.@result$ = "";
	for (.@i = 0; .@i < 9; .@i++) {
		.@result$ += $sort_array[.@i];
		if (.@i < 8) .@result$ += ", ";
	}
	
	mes "[Sort Demo]";
	mes "^0000FFDescending:^000000";
	mes "[" + .@result$ + "]";
	next;
	
	// ══════════════════════════════════════════════════════
	// STRATEGY 3: EVEN FIRST
	// ══════════════════════════════════════════════════════
	
	setarray $sort_array[0], 5, 2, 8, 1, 9, 3, 7, 4, 6;
	callfunc("SortArray", "CompareEvenFirst");
	
	.@result$ = "";
	for (.@i = 0; .@i < 9; .@i++) {
		.@result$ += $sort_array[.@i];
		if (.@i < 8) .@result$ += ", ";
	}
	
	mes "[Sort Demo]";
	mes "^FF00FFEven First:^000000";
	mes "[" + .@result$ + "]";
	
	close;
}
```

**Result:**

```
Original:       [5, 2, 8, 1, 9, 3, 7, 4, 6]
Ascending:      [1, 2, 3, 4, 5, 6, 7, 8, 9]
Descending:     [9, 8, 7, 6, 5, 4, 3, 2, 1]
Even First:     [2, 4, 6, 8, 1, 3, 5, 7, 9]
```

---

## 🎮 Example 2: Filter System

```javascript
//═══════════════════════════════════════════════════════════
// FILTER ARRAY WITH PREDICATE
//═══════════════════════════════════════════════════════════

function	script	FilterArray	{
	// Parameters:
	// 0: Predicate name
	// Uses $filter_input and fills $filter_output
	
	.@predicate$ = getarg(0);
	.@size_in = getarraysize($filter_input);
	
	// Clear output
	deletearray $filter_output[0], getarraysize($filter_output);
	
	.@idx_out = 0;
	
	// Filter
	for (.@i = 0; .@i < .@size_in; .@i++) {
		.@element = $filter_input[.@i];
		
		// CALL PREDICATE
		.@passes = callfunc(.@predicate$, .@element);
		
		if (.@passes) {
			$filter_output[.@idx_out] = .@element;
			.@idx_out++;
		}
	}
	
	return .@idx_out;  // Filtered quantity
}

//═══════════════════════════════════════════════════════════
// PREDICATES
//═══════════════════════════════════════════════════════════

function	script	IsEven	{
	.@n = getarg(0);
	return (.@n % 2 == 0);
}

function	script	IsOdd	{
	.@n = getarg(0);
	return (.@n % 2 != 0);
}

function	script	GreaterThan50	{
	.@n = getarg(0);
	return (.@n > 50);
}

function	script	Multiple5	{
	.@n = getarg(0);
	return (.@n % 5 == 0);
}

//═══════════════════════════════════════════════════════════
// DEMONSTRATION
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Filter Demo	4_M_SAGE_B	{
	
	mes "[Filter Demo]";
	mes "Filter system!";
	next;
	
	// Test array
	setarray $filter_input[0], 10, 23, 45, 50, 67, 75, 80, 91, 100;
	
	mes "[Filter Demo]";
	mes "Original array:";
	mes "^FFD700[10, 23, 45, 50, 67, 75, 80, 91, 100]^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// FILTER: EVEN
	// ══════════════════════════════════════════════════════
	
	.@count1 = callfunc("FilterArray", "IsEven");
	
	.@result$ = "[";
	for (.@i = 0; .@i < .@count1; .@i++) {
		.@result$ += $filter_output[.@i];
		if (.@i < .@count1 - 1) .@result$ += ", ";
	}
	.@result$ += "]";
	
	mes "[Filter Demo]";
	mes "^00FF00Only Even:^000000";
	mes .@result$;
	next;
	
	// ══════════════════════════════════════════════════════
	// FILTER: ODD
	// ══════════════════════════════════════════════════════
	
	.@count2 = callfunc("FilterArray", "IsOdd");
	
	.@result$ = "[";
	for (.@i = 0; .@i < .@count2; .@i++) {
		.@result$ += $filter_output[.@i];
		if (.@i < .@count2 - 1) .@result$ += ", ";
	}
	.@result$ += "]";
	
	mes "[Filter Demo]";
	mes "^0000FFOnly Odd:^000000";
	mes .@result$;
	next;
	
	// ══════════════════════════════════════════════════════
	// FILTER: > 50
	// ══════════════════════════════════════════════════════
	
	.@count3 = callfunc("FilterArray", "GreaterThan50");
	
	.@result$ = "[";
	for (.@i = 0; .@i < .@count3; .@i++) {
		.@result$ += $filter_output[.@i];
		if (.@i < .@count3 - 1) .@result$ += ", ";
	}
	.@result$ += "]";
	
	mes "[Filter Demo]";
	mes "^FF00FFGreater than 50:^000000";
	mes .@result$;
	next;
	
	// ══════════════════════════════════════════════════════
	// FILTER: MULTIPLES OF 5
	// ══════════════════════════════════════════════════════
	
	.@count4 = callfunc("FilterArray", "Multiple5");
	
	.@result$ = "[";
	for (.@i = 0; .@i < .@count4; .@i++) {
		.@result$ += $filter_output[.@i];
		if (.@i < .@count4 - 1) .@result$ += ", ";
	}
	.@result$ += "]";
	
	mes "[Filter Demo]";
	mes "^FFD700Multiples of 5:^000000";
	mes .@result$;
	
	close;
}
```

---

## 🔢 Example 3: Strategy Pattern (Pluggable Behavior)

```javascript
//═══════════════════════════════════════════════════════════
// COMBAT SYSTEM WITH STRATEGY
//═══════════════════════════════════════════════════════════

function	script	Attack	{
	// Parameters:
	// 0: Attack strategy name
	// 1: Attacker's ATK
	// 2: Target's DEF
	
	.@strategy$ = getarg(0);
	.@atk = getarg(1);
	.@def = getarg(2);
	
	// DELEGATE to specific strategy
	.@damage = callfunc(.@strategy$, .@atk, .@def);
	
	return .@damage;
}

//═══════════════════════════════════════════════════════════
// ATTACK STRATEGIES
//═══════════════════════════════════════════════════════════

function	script	NormalAttack	{
	.@atk = getarg(0);
	.@def = getarg(1);
	
	.@damage = .@atk - (.@def / 2);
	
	if (.@damage < 1) .@damage = 1;
	
	return .@damage;
}

function	script	CriticalAttack	{
	.@atk = getarg(0);
	.@def = getarg(1);
	
	// Ignores 50% of DEF and doubles damage
	.@damage = .@atk - (.@def / 4);
	.@damage *= 2;
	
	if (.@damage < 2) .@damage = 2;
	
	return .@damage;
}

function	script	PiercingAttack	{
	.@atk = getarg(0);
	.@def = getarg(1);
	
	// Ignores 100% of DEF
	.@damage = .@atk;
	
	return .@damage;
}

function	script	MagicAttack	{
	.@atk = getarg(0);  // Interpreted as MATK
	.@def = getarg(1);  // Interpreted as MDEF
	
	// Magic formula
	.@damage = .@atk - (.@def / 3);
	
	// Magic damage always at least 50% of MATK
	if (.@damage < .@atk / 2) {
		.@damage = .@atk / 2;
	}
	
	return .@damage;
}

//═══════════════════════════════════════════════════════════
// COMBAT SYSTEM
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Combat Arena	4_M_KNIGHT	{
	
	mes "[Combat Arena]";
	mes "Choose your attack type:";
	next;
	
	.@choice = select(
		"Normal Attack:" +
		"Critical Attack:" +
		"Piercing Attack:" +
		"Magic Attack"
	);
	
	// Determine strategy
	switch (.@choice) {
		case 1: .@strategy$ = "NormalAttack"; break;
		case 2: .@strategy$ = "CriticalAttack"; break;
		case 3: .@strategy$ = "PiercingAttack"; break;
		case 4: .@strategy$ = "MagicAttack"; break;
	}
	
	// Stats
	.@your_atk = 150;
	.@enemy_def = 50;
	
	// ══════════════════════════════════════════════════════
	// EXECUTE ATTACK WITH STRATEGY
	// ══════════════════════════════════════════════════════
	
	.@damage = callfunc("Attack", .@strategy$, .@your_atk, .@enemy_def);
	
	specialeffect2 EF_HIT1;
	
	mes "[Combat Arena]";
	mes "^FFD700═══ RESULT ═══^000000";
	mes " ";
	mes "Strategy: ^00FF00" + .@strategy$ + "^000000";
	mes "Your ATK: " + .@your_atk;
	mes "Enemy DEF: " + .@enemy_def;
	mes " ";
	mes "^FF0000Damage dealt: " + .@damage + "^000000";
	
	close;
}
```

**Strategy Pattern:**

```
ATTACK (context)
    ↓
Delegates to →  NormalAttack
                CriticalAttack
                PiercingAttack
                MagicAttack

Advantages:
✅ Easy to add new strategies
✅ Clean and modular code
✅ Each strategy is independent
✅ Runtime behavior change
```

---

## 📚 Advanced Patterns

### 1. Map (Transform)

```javascript
function	script	MapArray	{
	.@function$ = getarg(0);
	// Uses $map_input, fills $map_output
	
	.@size = getarraysize($map_input);
	deletearray $map_output[0], getarraysize($map_output);
	
	for (.@i = 0; .@i < .@size; .@i++) {
		$map_output[.@i] = callfunc(.@function$, $map_input[.@i]);
	}
	
	return .@size;
}
```

### 2. Reduce (Accumulate)

```javascript
function	script	ReduceArray	{
	.@function$ = getarg(0);
	.@initial = getarg(1, 0);
	// Uses $reduce_array
	
	.@accumulator = .@initial;
	.@size = getarraysize($reduce_array);
	
	for (.@i = 0; .@i < .@size; .@i++) {
		.@accumulator = callfunc(.@function$, .@accumulator, $reduce_array[.@i]);
	}
	
	return .@accumulator;
}
```

### 3. Pipeline (Composition)

```javascript
function	script	Pipeline	{
	// Receives value and list of functions
	.@value = getarg(0);
	.@function1$ = getarg(1, "");
	.@function2$ = getarg(2, "");
	.@function3$ = getarg(3, "");
	
	// Apply functions in sequence
	if (.@function1$ != "") {
		.@value = callfunc(.@function1$, .@value);
	}
	
	if (.@function2$ != "") {
		.@value = callfunc(.@function2$, .@value);
	}
	
	if (.@function3$ != "") {
		.@value = callfunc(.@function3$, .@value);
	}
	
	return .@value;
}
```

---

## 📚 Summary

You learned:

✅ **Higher-order functions** - Functions as parameters  
✅ **Callbacks** - Injectable behavior  
✅ **Strategy Pattern** - Pluggable strategies  
✅ **Filter** - Filter arrays with predicates  
✅ **Map/Reduce** - Functional transformations  
✅ **Composition** - Function pipeline  
✅ **Flexibility** - Adaptable code  
✅ **Modularity** - Separation of concerns  

### Mastery Checklist

- [ ] Use callbacks appropriately?
- [ ] Implement Strategy pattern?
- [ ] Create generic functions with injectable behavior?
- [ ] Document which callback is expected?
- [ ] Validate function name before calling?
- [ ] Use composition when appropriate?
- [ ] Keep callback functions simple?

### Best Practices

```
✅ Callback name as string
✅ Document expected callback signature
✅ Validate function existence
✅ Use naming conventions
✅ Callbacks should be pure functions (no side effects)
✅ Provide default callbacks
✅ Test each callback independently
```

### Usage Patterns

```
WHEN TO USE:

✅ Variable behavior
   - Custom sorting
   - Pluggable validation
   - Attack strategies

✅ Extensibility
   - Plugin system
   - Event handlers
   - Dynamic filters

✅ Separation of concerns
   - Logic vs implementation
   - Framework vs application
   - Generic vs specific
```

---

**[→ Next Lesson: Useful Function Library](lesson-05-function-library.md)**

[← Previous Lesson](lesson-03-recursion.md) | [Back to Module](README.md)
