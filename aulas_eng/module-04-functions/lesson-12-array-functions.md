# Lesson 12: Advanced Array Functions - List Manipulation

## 🎯 Lesson Objective

Master advanced array manipulation, implement sorting and search algorithms, create complex data structures, develop dynamic inventory systems, and build data analysis tools.

**Estimated duration:** 2h30  
**Level:** Advanced  
**Prerequisite:** Lessons 01-11

---

## 📖 Arrays in rAthena

### Basic Concepts

```javascript
//═══════════════════════════════════════════════════════════
// ARRAYS IN RATHENA
//═══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════
// DECLARATION AND INITIALIZATION
// ══════════════════════════════════════════════════════

setarray .@arr[0], 10, 20, 30;        // Integer array
setarray .@names$[0], "A", "B", "C";  // String array

// ══════════════════════════════════════════════════════
// BASIC OPERATIONS
// ══════════════════════════════════════════════════════

getarraysize(.@arr)               // Array size
deletearray .@arr[0], 3;          // Delete elements
copyarray .@dest[0], .@src[0], 3; // Copy elements
cleararray .@arr[0], 0, 5;        // Clear with default value

// ══════════════════════════════════════════════════════
// ACCESS
// ══════════════════════════════════════════════════════

.@value = .@arr[0];               // First element
.@value = .@arr[getarraysize(.@arr) - 1];  // Last element
```

### Real World Analogy

```
BOOKSHELF:

Without Array:           Array:
══════════              ═════════

.@book1$ = "A"          .@books$[0] = "A"
.@book2$ = "B"          .@books$[1] = "B"
.@book3$ = "C"          .@books$[2] = "C"

Hard to process         Easy to iterate:
all at once             for (.@i = 0; .@i < 3; .@i++)
```

---

## 💡 Example 1: Search Functions

```javascript
//═══════════════════════════════════════════════════════════
// ARRAY SEARCH FUNCTIONS
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNCTION: FIND (Search element)
// Returns index or -1
// ═══════════════════════════════════════════════════════════
function	script	ArrayFind	{
	// getarg(0) = value to search
	// getarg(1..N) = array
	
	.@search = getarg(0);
	.@size = getargcount() - 1;
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if (getarg(.@i + 1) == .@search) {
			return .@i;
		}
	}
	
	return -1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: FIND_STRING
// ═══════════════════════════════════════════════════════════
function	script	ArrayFindString	{
	.@search$ = getarg(0);
	.@size = getargcount() - 1;
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if (strcmp(getarg(.@i + 1), .@search$) == 0) {
			return .@i;
		}
	}
	
	return -1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: CONTAINS (Check existence)
// ═══════════════════════════════════════════════════════════
function	script	ArrayContains	{
	.@search = getarg(0);
	.@size = getargcount() - 1;
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if (getarg(.@i + 1) == .@search) {
			return 1;
		}
	}
	
	return 0;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: FIND_MIN/MAX
// ═══════════════════════════════════════════════════════════
function	script	ArrayMin	{
	if (getargcount() == 0) return 0;
	
	.@min = getarg(0);
	
	for (.@i = 1; .@i < getargcount(); .@i++) {
		.@val = getarg(.@i);
		if (.@val < .@min) {
			.@min = .@val;
		}
	}
	
	return .@min;
}

function	script	ArrayMax	{
	if (getargcount() == 0) return 0;
	
	.@max = getarg(0);
	
	for (.@i = 1; .@i < getargcount(); .@i++) {
		.@val = getarg(.@i);
		if (.@val > .@max) {
			.@max = .@val;
		}
	}
	
	return .@max;
}

// ═══════════════════════════════════════════════════════════
// DEMO: SEARCH
// ═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Array Search Demo	4_M_SAGE_C	{
	
	setarray .@numbers[0], 10, 25, 30, 15, 40;
	setarray .@names$[0], "Arthur", "Beatriz", "Carlos";
	
	mes "[Array Search]";
	mes "Array: 10, 25, 30, 15, 40";
	mes " ";
	
	// Find
	.@idx = callfunc("ArrayFind", 30, 
		.@numbers[0], .@numbers[1], .@numbers[2], 
		.@numbers[3], .@numbers[4]);
	
	if (.@idx >= 0) {
		mes "30 found at index: " + .@idx;
	}
	
	// Contains
	if (callfunc("ArrayContains", 15,
		.@numbers[0], .@numbers[1], .@numbers[2], 
		.@numbers[3], .@numbers[4])) {
		mes "15 is in the array!";
	}
	
	// Min/Max
	.@min = callfunc("ArrayMin",
		.@numbers[0], .@numbers[1], .@numbers[2], 
		.@numbers[3], .@numbers[4]);
	
	.@max = callfunc("ArrayMax",
		.@numbers[0], .@numbers[1], .@numbers[2], 
		.@numbers[3], .@numbers[4]);
	
	mes " ";
	mes "Minimum: " + .@min;
	mes "Maximum: " + .@max;
	
	next;
	
	// String search
	mes "[Array Search]";
	mes "Array: Arthur, Beatriz, Carlos";
	mes " ";
	
	.@idx = callfunc("ArrayFindString", "Beatriz",
		.@names$[0], .@names$[1], .@names$[2]);
	
	if (.@idx >= 0) {
		mes "Beatriz found at index: " + .@idx;
	}
	
	close;
}
```

---

## 📊 Example 2: Sorting (Bubble Sort)

```javascript
//═══════════════════════════════════════════════════════════
// BUBBLE SORT
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNCTION: BUBBLE_SORT
// Sorts array in ascending order
// ═══════════════════════════════════════════════════════════
function	script	BubbleSort	{
	// This function receives an array NAME as reference
	// since rAthena doesn't support passing arrays directly
	
	// In practice, sorts global or NPC arrays
	// Usage: callsub(L_BubbleSort, array_name$, size)
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// DIRECT IMPLEMENTATION (IN THE NPC ITSELF)
// ═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Bubble Sort Demo	4_M_SAGE_A	{
	
	mes "[Bubble Sort]";
	mes "Original array:";
	
	setarray .@arr[0], 64, 34, 25, 12, 22, 11, 90;
	.@size = getarraysize(.@arr);
	
	.@str$ = "";
	for (.@i = 0; .@i < .@size; .@i++) {
		.@str$ += .@arr[.@i] + " ";
	}
	mes .@str$;
	
	next;
	
	// ══════════════════════════════════════════════════════
	// BUBBLE SORT ALGORITHM
	// ══════════════════════════════════════════════════════
	
	mes "[Bubble Sort]";
	mes "Sorting...";
	mes " ";
	
	.@swaps = 0;
	
	for (.@i = 0; .@i < .@size - 1; .@i++) {
		for (.@j = 0; .@j < .@size - .@i - 1; .@j++) {
			if (.@arr[.@j] > .@arr[.@j + 1]) {
				// Swap
				.@temp = .@arr[.@j];
				.@arr[.@j] = .@arr[.@j + 1];
				.@arr[.@j + 1] = .@temp;
				
				.@swaps++;
			}
		}
	}
	
	mes "Swaps performed: " + .@swaps;
	next;
	
	mes "[Bubble Sort]";
	mes "Sorted array:";
	
	.@str$ = "";
	for (.@i = 0; .@i < .@size; .@i++) {
		.@str$ += .@arr[.@i] + " ";
	}
	mes .@str$;
	
	close;
}
```

**How Bubble Sort Works:**

```
ARRAY: [64, 34, 25, 12, 22, 11, 90]

PASS 1:
64 vs 34 → SWAP → [34, 64, 25, 12, 22, 11, 90]
64 vs 25 → SWAP → [34, 25, 64, 12, 22, 11, 90]
64 vs 12 → SWAP → [34, 25, 12, 64, 22, 11, 90]
64 vs 22 → SWAP → [34, 25, 12, 22, 64, 11, 90]
64 vs 11 → SWAP → [34, 25, 12, 22, 11, 64, 90]
64 vs 90 → OK   → [34, 25, 12, 22, 11, 64, 90]

(90 is in correct position!)

PASS 2:
34 vs 25 → SWAP → [25, 34, 12, 22, 11, 64, 90]
34 vs 12 → SWAP → [25, 12, 34, 22, 11, 64, 90]
...

CONTINUES UNTIL COMPLETELY SORTED
```

---

## 🎮 Example 3: Ranking System

```javascript
//═══════════════════════════════════════════════════════════
// DYNAMIC RANKING SYSTEM
//═══════════════════════════════════════════════════════════

-	script	RankingSystem	-1	{

OnInit:
	// ══════════════════════════════════════════════════════
	// TEST DATA
	// ══════════════════════════════════════════════════════
	
	setarray $rank_name$[0], "Arthur", "Beatriz", "Carlos", "Diana", "Eduardo";
	setarray $rank_points[0], 1500, 2300, 800, 1900, 1200;
	
	$rank_total = 5;
	
	end;
}

prontera,160,160,4	script	Ranking	4_M_SAGE_B	{
	
	mes "[Ranking]";
	mes "^FFD700╔════════════════════════════╗^000000";
	mes "^FFD700║      TOP 5 PLAYERS         ║^000000";
	mes "^FFD700╚════════════════════════════╝^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// COPY ARRAYS TO SORT
	// ══════════════════════════════════════════════════════
	
	copyarray .@names$[0], $rank_name$[0], $rank_total;
	copyarray .@points[0], $rank_points[0], $rank_total;
	
	// ══════════════════════════════════════════════════════
	// SORT BY POINTS (DESCENDING)
	// ══════════════════════════════════════════════════════
	
	for (.@i = 0; .@i < $rank_total - 1; .@i++) {
		for (.@j = 0; .@j < $rank_total - .@i - 1; .@j++) {
			if (.@points[.@j] < .@points[.@j + 1]) {
				// Swap points
				.@temp_p = .@points[.@j];
				.@points[.@j] = .@points[.@j + 1];
				.@points[.@j + 1] = .@temp_p;
				
				// Swap names
				.@temp_n$ = .@names$[.@j];
				.@names$[.@j] = .@names$[.@j + 1];
				.@names$[.@j + 1] = .@temp_n$;
			}
		}
	}
	
	// ══════════════════════════════════════════════════════
	// SHOW RANKING
	// ══════════════════════════════════════════════════════
	
	mes "[Ranking]";
	
	for (.@i = 0; .@i < $rank_total; .@i++) {
		// Medals for top 3
		.@medal$ = "";
		if (.@i == 0) .@medal$ = "^FFD700🥇^000000";
		else if (.@i == 1) .@medal$ = "^C0C0C0🥈^000000";
		else if (.@i == 2) .@medal$ = "^CD7F32🥉^000000";
		else .@medal$ = ((.@i + 1) + ".");
		
		.@name$ = callfunc("PadRight", .@names$[.@i], 10);
		.@points$ = callfunc("PadLeft", .@points[.@i] + "", 6);
		
		mes .@medal$ + " " + .@name$ + " " + .@points$ + " pts";
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// OPTIONS
	// ══════════════════════════════════════════════════════
	
	mes "[Ranking]";
	mes "What do you want to do?";
	next;
	
	switch(select("Add Points:View My Position:Exit")) {
		case 1: callsub(L_AddPoints); break;
		case 2: callsub(L_MyPosition); break;
		case 3: close;
	}
	
	close;

L_AddPoints:
	// Check if player exists in ranking
	.@idx = -1;
	for (.@i = 0; .@i < $rank_total; .@i++) {
		if (strcmp($rank_name$[.@i], strcharinfo(0)) == 0) {
			.@idx = .@i;
			break;
		}
	}
	
	if (.@idx == -1) {
		// Add new player
		$rank_name$[$rank_total] = strcharinfo(0);
		$rank_points[$rank_total] = 100;
		$rank_total++;
		
		mes "[Ranking]";
		mes "^00FF00You were added to the ranking!^000000";
		mes "100 initial points.";
	}
	else {
		// Add points
		$rank_points[.@idx] += 100;
		
		mes "[Ranking]";
		mes "^00FF00+100 points!^000000";
		mes "Total: " + $rank_points[.@idx] + " points";
	}
	
	next;
	return;

L_MyPosition:
	// Copy and sort
	copyarray .@names$[0], $rank_name$[0], $rank_total;
	copyarray .@points[0], $rank_points[0], $rank_total;
	
	for (.@i = 0; .@i < $rank_total - 1; .@i++) {
		for (.@j = 0; .@j < $rank_total - .@i - 1; .@j++) {
			if (.@points[.@j] < .@points[.@j + 1]) {
				.@temp_p = .@points[.@j];
				.@points[.@j] = .@points[.@j + 1];
				.@points[.@j + 1] = .@temp_p;
				
				.@temp_n$ = .@names$[.@j];
				.@names$[.@j] = .@names$[.@j + 1];
				.@names$[.@j + 1] = .@temp_n$;
			}
		}
	}
	
	// Find position
	.@position = -1;
	for (.@i = 0; .@i < $rank_total; .@i++) {
		if (strcmp(.@names$[.@i], strcharinfo(0)) == 0) {
			.@position = .@i + 1;
			.@my_points = .@points[.@i];
			break;
		}
	}
	
	mes "[Ranking]";
	
	if (.@position > 0) {
		mes "Your position: ^FFD700#" + .@position + "^000000";
		mes "Your points: ^00FF00" + .@my_points + "^000000";
		
		// Show distance to next
		if (.@position > 1) {
			.@diff = .@points[.@position - 2] - .@my_points;
			mes " ";
			mes "You need ^FFD700" + .@diff + " points^000000";
			mes "to reach #" + (.@position - 1);
		}
		else {
			mes " ";
			mes "^00FF00You are #1!^000000";
		}
	}
	else {
		mes "You are not in the ranking yet.";
		mes "Add points to enter!";
	}
	
	next;
	return;
}
```

---

## 🔢 Example 4: Filters and Transformations

```javascript
//═══════════════════════════════════════════════════════════
// FILTERS AND TRANSFORMATIONS
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Array Transform	4_M_SAGE_C	{
	
	setarray .@numbers[0], 1, 2, 3, 4, 5, 6, 7, 8, 9, 10;
	.@size = getarraysize(.@numbers);
	
	mes "[Array Transform]";
	mes "Original array:";
	mes "1, 2, 3, 4, 5, 6, 7, 8, 9, 10";
	next;
	
	// ══════════════════════════════════════════════════════
	// FILTER: EVEN NUMBERS ONLY
	// ══════════════════════════════════════════════════════
	
	.@count_even = 0;
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if (.@numbers[.@i] % 2 == 0) {
			.@even[.@count_even] = .@numbers[.@i];
			.@count_even++;
		}
	}
	
	mes "[Array Transform]";
	mes "Even numbers only:";
	
	.@str$ = "";
	for (.@i = 0; .@i < .@count_even; .@i++) {
		.@str$ += .@even[.@i] + " ";
	}
	mes .@str$;
	
	next;
	
	// ══════════════════════════════════════════════════════
	// TRANSFORMATION: MULTIPLY BY 2
	// ══════════════════════════════════════════════════════
	
	for (.@i = 0; .@i < .@size; .@i++) {
		.@double[.@i] = .@numbers[.@i] * 2;
	}
	
	mes "[Array Transform]";
	mes "Multiplied by 2:";
	
	.@str$ = "";
	for (.@i = 0; .@i < .@size; .@i++) {
		.@str$ += .@double[.@i] + " ";
	}
	mes .@str$;
	
	next;
	
	// ══════════════════════════════════════════════════════
	// AGGREGATION: TOTAL SUM
	// ══════════════════════════════════════════════════════
	
	.@sum = 0;
	for (.@i = 0; .@i < .@size; .@i++) {
		.@sum += .@numbers[.@i];
	}
	
	mes "[Array Transform]";
	mes "Total sum: " + .@sum;
	mes "Average: " + (.@sum / .@size);
	
	// Product
	.@product = 1;
	for (.@i = 0; .@i < .@size; .@i++) {
		.@product *= .@numbers[.@i];
	}
	mes "Product: " + .@product;
	
	close;
}
```

---

## 📚 Summary

You learned:

✅ **Basic operations** - setarray, getarraysize, deletearray  
✅ **Search** - Find, Contains, Min/Max  
✅ **Sorting** - Bubble Sort  
✅ **Ranking** - Dynamic system with sorting  
✅ **Filters** - Select elements  
✅ **Transformations** - Map (apply function)  
✅ **Aggregations** - Sum, average, product  
✅ **Copy** - copyarray for safe manipulation  

### Mastery Checklist

- [ ] Master all native array functions?
- [ ] Can implement search efficiently?
- [ ] Understand Bubble Sort?
- [ ] Can sort multiple synchronized arrays?
- [ ] Can filter and transform arrays?
- [ ] Ranking system works correctly?
- [ ] Handle edge cases (empty array, invalid indices)?

### Algorithmic Complexity

```
LINEAR SEARCH:
O(n) - Traverses all elements
Best case: O(1) (finds in first)
Worst case: O(n) (finds in last or doesn't exist)

BUBBLE SORT:
O(n²) - Two nested loops
Best case: O(n) (already sorted, with optimization)
Worst case: O(n²) (reverse order)

IMPORTANT: For large arrays (>1000 elements),
consider optimizations or faster algorithms
(Quick Sort, Merge Sort - more complex to implement)
```

### Important Native Functions

```javascript
// CREATE/MODIFY
setarray .@arr[0], 10, 20, 30;
deletearray .@arr[0], size;
cleararray .@arr[0], value, size;
copyarray .@dest[0], .@src[0], size;

// INFORMATION
getarraysize(.@arr)

// NOTE: rAthena doesn't have native functions for
// search, sorting, or transformation.
// We implement these functionalities!
```

### Practical Applications

```
✅ Ranking system
✅ Dynamic inventory
✅ Transaction history
✅ Friends/blacklist
✅ Shopping cart
✅ Queue
✅ Stack
✅ Data analysis (statistics)
```

---

**[→ Next Lesson: Mathematics and Calculations](lesson-13-mathematics.md)**

[← Previous Lesson](lesson-11-string-functions.md) | [Back to Module](README.md)
