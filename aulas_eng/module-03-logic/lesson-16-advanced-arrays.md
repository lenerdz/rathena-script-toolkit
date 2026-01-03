# Lesson 16: Advanced Arrays - Data Structures

## 🎯 Lesson Objective

Master multidimensional arrays, advanced manipulation, dynamic arrays, sorting, searching, filtering, and techniques to build complex data structures like inventories, rankings, histories and cache systems in rAthena.

**Estimated duration:** 2h30  
**Level:** Advanced  
**Prerequisite:** Lessons 01-15

---

## 📖 Arrays: Beyond the Basics

**Arrays** are like **shelves** that store multiple ordered values!

### Real World Analogy

```
SIMPLE ARRAY:            MULTIDIMENSIONAL ARRAY:
═════════════            ════════════════════════

Single shelf:            Complete bookcase:

[0] Book A               [0][0] [0][1] [0][2]
[1] Book B               [1][0] [1][1] [1][2]
[2] Book C               [2][0] [2][1] [2][2]

1 dimension              2 dimensions (row×column)
Simple list              Table/Grid
```

---

## 💡 Fundamental Operations

### setarray - Set Values

```javascript
// Syntax: setarray <array>[index], val1, val2, ...

setarray .@nums[0], 10, 20, 30, 40, 50;
// .@nums[0] = 10
// .@nums[1] = 20
// .@nums[2] = 30
// .@nums[3] = 40
// .@nums[4] = 50
```

### copyarray - Copy

```javascript
setarray .@source[0], 1, 2, 3, 4, 5;

// copyarray <dest>[idx], <source>[idx], <quantity>
copyarray .@copy[0], .@source[0], 5;

// .@copy now has: 1, 2, 3, 4, 5
```

### deletearray - Delete

```javascript
setarray .@nums[0], 10, 20, 30, 40, 50;

// deletearray <array>[index], <quantity>
deletearray .@nums[1], 2;  // Remove 20 and 30

// Result: [10, 40, 50]
```

### getarraysize - Size

```javascript
setarray .@nums[0], 10, 20, 30;

.@size = getarraysize(.@nums);  // 3
```

### cleararray - Clear/Fill

```javascript
setarray .@nums[0], 1, 2, 3, 4, 5;

// cleararray <array>[idx], <value>, <quantity>
cleararray .@nums[0], 0, 5;  // Fill with 0

// Result: [0, 0, 0, 0, 0]
```

---

## 📊 Example 1: Inventory System

```javascript
//═══════════════════════════════════════════════════════════
// INVENTORY SYSTEM WITH ARRAYS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Inventory	4_M_SAGE_C	{
	
L_Menu:
	mes "[Inventory]";
	mes "^FFD700═══ MY INVENTORY ═══^000000";
	mes " ";
	mes "Stored items: ^00FF00" + getarraysize(@inv_item) + "^000000";
	next;
	
	switch(select("View items:Add item:Remove item:Clear:Exit")) {
		case 1: goto L_View;
		case 2: goto L_Add;
		case 3: goto L_Remove;
		case 4: goto L_Clear;
		case 5: close;
	}

L_View:
	// ══════════════════════════════════════════════════════
	// LIST ALL ITEMS
	// ══════════════════════════════════════════════════════
	
	.@size = getarraysize(@inv_item);
	
	if (.@size == 0) {
		mes "[Inventory]";
		mes "^FF0000Inventory empty!^000000";
		next;
		goto L_Menu;
	}
	
	mes "[Inventory]";
	mes "^00FF00═══ ITEMS ═══^000000";
	
	for (.@i = 0; .@i < .@size; .@i++) {
		.@item_id = @inv_item[.@i];
		.@item_qty = @inv_quantity[.@i];
		.@name$ = getitemname(.@item_id);
		
		mes (.@i + 1) + ". " + .@name$ + " (x" + .@item_qty + ")";
	}
	
	next;
	goto L_Menu;

L_Add:
	// ══════════════════════════════════════════════════════
	// ADD ITEM TO INVENTORY
	// ══════════════════════════════════════════════════════
	
	mes "[Inventory]";
	mes "Enter Item ID:";
	input .@item_id;
	
	mes "[Inventory]";
	mes "Quantity:";
	input .@qty, 1, 999;
	
	// Check if already exists
	.@size = getarraysize(@inv_item);
	.@found = 0;
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if (@inv_item[.@i] == .@item_id) {
			@inv_quantity[.@i] += .@qty;  // Add to quantity
			.@found = 1;
			break;
		}
	}
	
	// If doesn't exist, add new
	if (.@found == 0) {
		.@idx = getarraysize(@inv_item);
		@inv_item[.@idx] = .@item_id;
		@inv_quantity[.@idx] = .@qty;
	}
	
	.@name$ = getitemname(.@item_id);
	
	mes "[Inventory]";
	mes "^00FF00Item added!^000000";
	mes .@name$ + " (x" + .@qty + ")";
	next;
	
	goto L_Menu;

L_Remove:
	// ══════════════════════════════════════════════════════
	// REMOVE ITEM FROM INVENTORY
	// ══════════════════════════════════════════════════════
	
	.@size = getarraysize(@inv_item);
	
	if (.@size == 0) {
		mes "[Inventory]";
		mes "^FF0000Inventory empty!^000000";
		next;
		goto L_Menu;
	}
	
	mes "[Inventory]";
	mes "Which item to remove? (1-" + .@size + ")";
	input .@choice, 1, .@size;
	
	.@idx = .@choice - 1;
	.@name$ = getitemname(@inv_item[.@idx]);
	
	// Remove using deletearray
	deletearray @inv_item[.@idx], 1;
	deletearray @inv_quantity[.@idx], 1;
	
	mes "[Inventory]";
	mes "^00FF00Item removed!^000000";
	mes .@name$;
	next;
	
	goto L_Menu;

L_Clear:
	// ══════════════════════════════════════════════════════
	// CLEAR ENTIRE INVENTORY
	// ══════════════════════════════════════════════════════
	
	mes "[Inventory]";
	mes "^FF0000Clear all items?^000000";
	next;
	
	if (select("Yes:No") == 2) goto L_Menu;
	
	deletearray @inv_item[0], getarraysize(@inv_item);
	deletearray @inv_quantity[0], getarraysize(@inv_quantity);
	
	mes "[Inventory]";
	mes "^00FF00Inventory cleared!^000000";
	next;
	
	goto L_Menu;
}
```

**Data Structure:**

```
@inv_item:       [501,  502,  503,  512]
@inv_quantity:   [10,   5,    20,   15]
                  ↓     ↓     ↓     ↓
              Red   Orange Yellow Apple
              Pot    Pot    Pot
```

---

## 🎮 Example 2: Ranking System

```javascript
//═══════════════════════════════════════════════════════════
// RANKING WITH SORTING
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Ranking	4_M_SAGE_A	{
	
	mes "[Ranking]";
	mes "^FFD700═══ TOP 10 PLAYERS ═══^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// SORT RANKING (BUBBLE SORT)
	// ══════════════════════════════════════════════════════
	
	callsub(L_SortRanking);
	
	// ══════════════════════════════════════════════════════
	// SHOW TOP 10
	// ══════════════════════════════════════════════════════
	
	.@total = getarraysize($rank_points);
	.@show = (.@total < 10) ? .@total : 10;
	
	mes "[Ranking]";
	
	for (.@i = 0; .@i < .@show; .@i++) {
		.@name$ = $rank_name$[.@i];
		.@points = $rank_points[.@i];
		
		// Medals
		if (.@i == 0) .@medal$ = "^FFD700🥇^000000";
		else if (.@i == 1) .@medal$ = "^C0C0C0🥈^000000";
		else if (.@i == 2) .@medal$ = "^CD7F32🥉^000000";
		else .@medal$ = "" + (.@i + 1) + ".";
		
		mes .@medal$ + " " + .@name$ + " - ^00FF00" + .@points + " pts^000000";
	}
	
	next;
	
	// ══════════════════════════════════════════════════════
	// ADD/UPDATE POINTS
	// ══════════════════════════════════════════════════════
	
	mes "[Ranking]";
	mes "Add 100 points for you?";
	next;
	
	if (select("Yes:No") == 2) close;
	
	callsub(L_AddPoints, strcharinfo(0), 100);
	
	mes "[Ranking]";
	mes "^00FF00+100 points!^000000";
	
	close;

// ═══════════════════════════════════════════════════════════
// SUBROUTINE: SORT RANKING (BUBBLE SORT)
// ═══════════════════════════════════════════════════════════

L_SortRanking:
	.@size = getarraysize($rank_points);
	
	// Bubble sort (descending)
	for (.@i = 0; .@i < .@size - 1; .@i++) {
		for (.@j = 0; .@j < .@size - .@i - 1; .@j++) {
			if ($rank_points[.@j] < $rank_points[.@j + 1]) {
				// Swap points
				.@temp = $rank_points[.@j];
				$rank_points[.@j] = $rank_points[.@j + 1];
				$rank_points[.@j + 1] = .@temp;
				
				// Swap names
				.@temp$ = $rank_name$[.@j];
				$rank_name$[.@j] = $rank_name$[.@j + 1];
				$rank_name$[.@j + 1] = .@temp$;
			}
		}
	}
	
	return;

// ═══════════════════════════════════════════════════════════
// SUBROUTINE: ADD POINTS
// ═══════════════════════════════════════════════════════════

L_AddPoints:
	.@name$ = getarg(0);
	.@points = getarg(1);
	
	.@size = getarraysize($rank_name$);
	.@found = 0;
	
	// Search for existing player
	for (.@i = 0; .@i < .@size; .@i++) {
		if ($rank_name$[.@i] == .@name$) {
			$rank_points[.@i] += .@points;
			.@found = 1;
			break;
		}
	}
	
	// If doesn't exist, add new
	if (.@found == 0) {
		.@idx = getarraysize($rank_name$);
		$rank_name$[.@idx] = .@name$;
		$rank_points[.@idx] = .@points;
	}
	
	return;

// ═══════════════════════════════════════════════════════════
// OnInit: INITIAL DATA
// ═══════════════════════════════════════════════════════════

OnInit:
	// Example data
	setarray $rank_name$[0], "Alice", "Bob", "Carol", "Dave", "Eve";
	setarray $rank_points[0], 1500, 2000, 1800, 900, 1200;
	end;
}
```

**Bubble Sort Visualization:**

```
BEFORE:      STEP 1:      STEP 2:      FINAL:
[1500]       [2000] ↔     [2000]       [2000]
[2000] ↔     [1800]       [1800]       [1800]
[1800]       [1500] ↔     [1500]       [1500]
[900]        [1200]       [1200]       [1200]
[1200] ↔     [900]        [900]        [900]

Largest value "bubbles" to top!
```

---

## 🔢 Example 3: Multidimensional Array (Simulated)

```javascript
//═══════════════════════════════════════════════════════════
// SIMULATED 2D ARRAY (rAthena doesn't have native)
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Array 2D	4_M_SAGE_B	{
	
	mes "[Array 2D]";
	mes "Simulated 3x3 grid!";
	next;
	
	// ══════════════════════════════════════════════════════
	// CREATE 3x3 GRID (1D ARRAY)
	// ══════════════════════════════════════════════════════
	
	.@cols = 3;
	.@rows = 3;
	
	// Fill with values
	for (.@i = 0; .@i < .@rows; .@i++) {
		for (.@j = 0; .@j < .@cols; .@j++) {
			.@index = .@i * .@cols + .@j;
			.@grid[.@index] = (.@i * 3) + .@j + 1;
		}
	}
	
	// ══════════════════════════════════════════════════════
	// SHOW GRID
	// ══════════════════════════════════════════════════════
	
	mes "[Array 2D]";
	mes "^00FF00═══ 3x3 GRID ═══^000000";
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		.@line$ = "";
		
		for (.@j = 0; .@j < .@cols; .@j++) {
			.@index = .@i * .@cols + .@j;
			.@line$ += .@grid[.@index] + " ";
		}
		
		mes .@line$;
	}
	/*
	Output:
	1 2 3
	4 5 6
	7 8 9
	*/
	
	next;
	
	// ══════════════════════════════════════════════════════
	// ACCESS SPECIFIC CELL
	// ══════════════════════════════════════════════════════
	
	mes "[Array 2D]";
	mes "Enter row (0-2):";
	input .@row, 0, 2;
	
	mes "[Array 2D]";
	mes "Enter column (0-2):";
	input .@column, 0, 2;
	
	// Calculate index: row * columns + column
	.@idx = .@row * .@cols + .@column;
	.@value = .@grid[.@idx];
	
	mes "[Array 2D]";
	mes "Cell [" + .@row + "][" + .@column + "] = ^00FF00" + .@value + "^000000";
	
	next;
	
	// ══════════════════════════════════════════════════════
	// MODIFY CELL
	// ══════════════════════════════════════════════════════
	
	mes "[Array 2D]";
	mes "New value:";
	input .@new_value;
	
	.@grid[.@idx] = .@new_value;
	
	// Show updated grid
	mes "[Array 2D]";
	mes "^00FF00═══ UPDATED GRID ═══^000000";
	
	for (.@i = 0; .@i < .@rows; .@i++) {
		.@line$ = "";
		for (.@j = 0; .@j < .@cols; .@j++) {
			.@index = .@i * .@cols + .@j;
			.@line$ += .@grid[.@index] + " ";
		}
		mes .@line$;
	}
	
	close;
}
```

**2D → 1D Conversion:**

```
2D GRID:           1D ARRAY:

[0][0] [0][1] [0][2]    [0] [1] [2]
[1][0] [1][1] [1][2] →  [3] [4] [5]
[2][0] [2][1] [2][2]    [6] [7] [8]

FORMULA: index = row * columns + column

Example: [1][2] → 1 * 3 + 2 = 5
```

---

## 🎯 Example 4: Cache System

```javascript
//═══════════════════════════════════════════════════════════
// CACHE SYSTEM WITH ARRAYS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Cache System	4_M_SAGE_C	{
	
	mes "[Cache System]";
	mes "Item cache system!";
	next;
	
	// ══════════════════════════════════════════════════════
	// SEARCH ITEM (WITH CACHE)
	// ══════════════════════════════════════════════════════
	
	mes "[Cache System]";
	mes "Enter Item ID:";
	input .@item_id;
	
	// Check if in cache
	.@cache_idx = callsub(L_SearchCache, .@item_id);
	
	if (.@cache_idx >= 0) {
		// CACHE HIT!
		.@name$ = @cache_name$[.@cache_idx];
		.@price = @cache_price[.@cache_idx];
		
		mes "[Cache System]";
		mes "^00FF00✓ CACHE HIT!^000000";
		mes " ";
		mes "Item: " + .@name$;
		mes "Price: " + .@price + "z";
		mes " ";
		mes "^FFD700(Instant response!)^000000";
	}
	else {
		// CACHE MISS - Search and add
		.@name$ = getitemname(.@item_id);
		.@price = 1000;  // Simulate price search
		
		// Add to cache
		callsub(L_AddCache, .@item_id, .@name$, .@price);
		
		mes "[Cache System]";
		mes "^FF0000✗ CACHE MISS^000000";
		mes " ";
		mes "Item: " + .@name$;
		mes "Price: " + .@price + "z";
		mes " ";
		mes "^FFD700(Searched and added to cache)^000000";
	}
	
	next;
	
	// Show statistics
	.@cache_size = getarraysize(@cache_id);
	
	mes "[Cache System]";
	mes "^FFD700═══ CACHE ═══^000000";
	mes "Items in cache: " + .@cache_size;
	mes "Maximum: 50";
	
	close;

// ═══════════════════════════════════════════════════════════
// SUBROUTINE: SEARCH IN CACHE
// Returns: index (if found) or -1 (not found)
// ═══════════════════════════════════════════════════════════

L_SearchCache:
	.@item_id = getarg(0);
	.@size = getarraysize(@cache_id);
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if (@cache_id[.@i] == .@item_id) {
			return .@i;  // Found!
		}
	}
	
	return -1;  // Not found

// ═══════════════════════════════════════════════════════════
// SUBROUTINE: ADD TO CACHE
// ═══════════════════════════════════════════════════════════

L_AddCache:
	.@item_id = getarg(0);
	.@name$ = getarg(1);
	.@price = getarg(2);
	
	.@size = getarraysize(@cache_id);
	
	// Cache limit: 50 items
	if (.@size >= 50) {
		// Remove oldest (index 0)
		deletearray @cache_id[0], 1;
		deletearray @cache_name$[0], 1;
		deletearray @cache_price[0], 1;
		.@size--;
	}
	
	// Add new item
	@cache_id[.@size] = .@item_id;
	@cache_name$[.@size] = .@name$;
	@cache_price[.@size] = .@price;
	
	return;
}
```

**Cache Benefit:**

```
WITHOUT CACHE:           WITH CACHE:
══════════               ═══════════

Search 1: 50ms           Search 1: 50ms (miss)
Search 2: 50ms           Search 2: 1ms  (hit)
Search 3: 50ms           Search 3: 1ms  (hit)
Search 4: 50ms           Search 4: 1ms  (hit)

Total: 200ms             Total: 53ms

GAIN: 73.5% faster!
```

---

## 📚 Advanced Techniques

### 1. Binary Search (Sorted Array)

```javascript
// Prerequisite: SORTED array
function	script	BinarySearch	{
	.@value = getarg(0);
	
	.@start = 0;
	.@end = getarraysize($array) - 1;
	
	while (.@start <= .@end) {
		.@mid = (.@start + .@end) / 2;
		
		if ($array[.@mid] == .@value) {
			return .@mid;  // Found!
		}
		else if ($array[.@mid] < .@value) {
			.@start = .@mid + 1;
		}
		else {
			.@end = .@mid - 1;
		}
	}
	
	return -1;  // Not found
}

// COMPLEXITY:
// Linear search:  O(n)     - up to 1000 operations
// Binary search:  O(log n) - up to 10 operations!
```

### 2. Filter Array

```javascript
// Filter only values > 50
setarray .@nums[0], 10, 60, 30, 80, 20, 90;

.@size = getarraysize(.@nums);
.@filtered_idx = 0;

for (.@i = 0; .@i < .@size; .@i++) {
	if (.@nums[.@i] > 50) {
		.@filtered[.@filtered_idx] = .@nums[.@i];
		.@filtered_idx++;
	}
}

// .@filtered: [60, 80, 90]
```

### 3. Map Array

```javascript
// Multiply all by 2
setarray .@nums[0], 1, 2, 3, 4, 5;

.@size = getarraysize(.@nums);

for (.@i = 0; .@i < .@size; .@i++) {
	.@nums[.@i] *= 2;
}

// .@nums: [2, 4, 6, 8, 10]
```

---

## 📚 Summary

You learned:

✅ **Basic operations** - setarray, deletearray, copyarray  
✅ **Inventory** - Add, remove, list  
✅ **Ranking** - Sorting (bubble sort)  
✅ **Simulated 2D array** - Index conversion  
✅ **Cache system** - Hit/miss, performance  
✅ **Binary search** - O(log n)  
✅ **Filter and map** - Transformations  
✅ **Best practices** - Efficiency and organization  

### Mastery Checklist

- [ ] Master basic array operations?
- [ ] Know how to sort arrays (bubble sort)?
- [ ] Can simulate 2D arrays?
- [ ] Understand linear vs binary search?
- [ ] Implement cache efficiently?
- [ ] Filter and transform arrays?
- [ ] Know when to use each technique?

### Algorithm Complexity

```
OPERATION         COMPLEXITY      EXAMPLE (n=1000)
════════          ════════════    ════════════════
Direct access     O(1)            1 operation
Linear search     O(n)            1000 operations
Binary search     O(log n)        10 operations
Bubble sort       O(n²)           1,000,000 ops
Insertion sort    O(n²)           1,000,000 ops
Quicksort         O(n log n)      10,000 ops

RULE: Prefer lower complexity!
```

### Templates

```javascript
// TEMPLATE: Search in array
.@size = getarraysize(.@array);
.@found = -1;

for (.@i = 0; .@i < .@size; .@i++) {
	if (.@array[.@i] == .@value) {
		.@found = .@i;
		break;
	}
}

// TEMPLATE: Remove item
deletearray .@array[.@index], 1;

// TEMPLATE: Add item
.@idx = getarraysize(.@array);
.@array[.@idx] = .@value;

// TEMPLATE: Clear array
deletearray .@array[0], getarraysize(.@array);

// TEMPLATE: Copy array
copyarray .@dest[0], .@source[0], getarraysize(.@source);
```

---

**[→ Next Lesson: Error Handling](lesson-17-error-handling.md)**

[← Previous Lesson](lesson-15-recursion.md) | [Back to Module](README.md)
