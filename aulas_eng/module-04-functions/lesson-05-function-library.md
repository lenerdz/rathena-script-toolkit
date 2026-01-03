# Lesson 05: Useful Function Library - Building Your Arsenal

## 🎯 Lesson Objective

Build a complete library of reusable utility functions, organize functions by category, create consistent APIs, and establish an arsenal of tools that accelerate development of any rAthena script.

**Estimated duration:** 2h30  
**Level:** Intermediate/Advanced  
**Prerequisite:** Lessons 01-04

---

## 📖 What Is a Function Library?

**Library** = Organized collection of reusable functions that solve common problems!

### Real World Analogy

```
TOOLBOX:

Without Library:              With Library:
═══════════════              ═══════════════

"Need to cut wood"           "Need to cut wood"
*searches for tool*          *opens toolbox*
*improvises*                 *grabs saw*
*poor result*                *perfect job*

Each NPC reinvents           Everyone uses same
the wheel                    tested tools
```

---

## 💡 Library Organization

### File Structure

```
npc/functions/
├── math.txt          (Mathematics)
├── string.txt        (Strings)
├── array.txt         (Arrays)
├── validation.txt    (Validations)
├── format.txt        (Formatting)
├── time.txt          (Time/Date)
├── random.txt        (Randomness)
└── utility.txt       (General utilities)
```

---

## 📊 Category 1: Mathematics

```javascript
//═══════════════════════════════════════════════════════════
// File: npc/functions/math.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNCTION: MIN (Minimum between two values)
// ═══════════════════════════════════════════════════════════
function	script	Min	{
	.@a = getarg(0);
	.@b = getarg(1);
	return ((.@a < .@b) ? .@a : .@b);
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: MAX (Maximum between two values)
// ═══════════════════════════════════════════════════════════
function	script	Max	{
	.@a = getarg(0);
	.@b = getarg(1);
	return ((.@a > .@b) ? .@a : .@b);
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: CLAMP (Limit value between min and max)
// ═══════════════════════════════════════════════════════════
function	script	Clamp	{
	.@value = getarg(0);
	.@min = getarg(1);
	.@max = getarg(2);
	
	if (.@value < .@min) return .@min;
	if (.@value > .@max) return .@max;
	return .@value;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: ABS (Absolute value)
// ═══════════════════════════════════════════════════════════
function	script	Abs	{
	.@n = getarg(0);
	return ((.@n < 0) ? -.@n : .@n);
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: SIGN (Number sign: -1, 0, or 1)
// ═══════════════════════════════════════════════════════════
function	script	Sign	{
	.@n = getarg(0);
	if (.@n < 0) return -1;
	if (.@n > 0) return 1;
	return 0;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: DISTANCE (Euclidean distance)
// ═══════════════════════════════════════════════════════════
function	script	Distance	{
	.@x1 = getarg(0);
	.@y1 = getarg(1);
	.@x2 = getarg(2);
	.@y2 = getarg(3);
	
	.@dx = .@x2 - .@x1;
	.@dy = .@y2 - .@y1;
	
	// No sqrt in rAthena, use approximation
	// distance = sqrt(dx² + dy²)
	// Approximation: max(|dx|, |dy|) + min(|dx|, |dy|) / 2
	
	.@dx = callfunc("Abs", .@dx);
	.@dy = callfunc("Abs", .@dy);
	
	.@larger = callfunc("Max", .@dx, .@dy);
	.@smaller = callfunc("Min", .@dx, .@dy);
	
	return .@larger + (.@smaller / 2);
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: LERP (Linear interpolation)
// lerp(a, b, t) = a + (b - a) * t
// t = 0 → returns a
// t = 1 → returns b
// t = 0.5 → returns midpoint
// ═══════════════════════════════════════════════════════════
function	script	Lerp	{
	.@a = getarg(0);
	.@b = getarg(1);
	.@t = getarg(2);  // 0 to 100 (percentage)
	
	return .@a + ((.@b - .@a) * .@t) / 100;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: PERCENTAGE (Calculate percentage)
// ═══════════════════════════════════════════════════════════
function	script	Percentage	{
	.@value = getarg(0);
	.@total = getarg(1);
	
	if (.@total == 0) return 0;
	
	return (.@value * 100) / .@total;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: ROUND (Round)
// ═══════════════════════════════════════════════════════════
function	script	Round	{
	.@value = getarg(0);
	.@decimals = getarg(1, 0);  // How many decimals to simulate
	
	// rAthena doesn't have float, but we can simulate
	// Multiply by 10^decimals, round, divide
	
	if (.@decimals == 0) return .@value;
	
	.@mult = 1;
	for (.@i = 0; .@i < .@decimals; .@i++) {
		.@mult *= 10;
	}
	
	.@temp = .@value * .@mult;
	.@temp = (.@temp + 5) / 10;  // Round
	
	return .@temp / (.@mult / 10);
}
```

---

## 🎮 Category 2: Strings

```javascript
//═══════════════════════════════════════════════════════════
// File: npc/functions/string.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNCTION: TRIM (Remove spaces from ends)
// ═══════════════════════════════════════════════════════════
function	script	Trim	{
	.@str$ = getarg(0);
	.@len = getstrlen(.@str$);
	
	// Remove spaces from beginning
	.@start = 0;
	while (.@start < .@len && charat(.@str$, .@start) == " ") {
		.@start++;
	}
	
	// Remove spaces from end
	.@end = .@len - 1;
	while (.@end >= .@start && charat(.@str$, .@end) == " ") {
		.@end--;
	}
	
	// Extract substring
	if (.@start > .@end) return "";
	
	.@new_len = .@end - .@start + 1;
	return substr(.@str$, .@start, .@new_len);
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: REVERSE (Reverse string)
// ═══════════════════════════════════════════════════════════
function	script	ReverseString	{
	.@str$ = getarg(0);
	.@len = getstrlen(.@str$);
	.@result$ = "";
	
	for (.@i = .@len - 1; .@i >= 0; .@i--) {
		.@result$ += charat(.@str$, .@i);
	}
	
	return .@result$;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: CONTAINS (Check if contains substring)
// ═══════════════════════════════════════════════════════════
function	script	Contains	{
	.@text$ = getarg(0);
	.@search$ = getarg(1);
	
	.@len_text = getstrlen(.@text$);
	.@len_search = getstrlen(.@search$);
	
	if (.@len_search > .@len_text) return 0;
	
	for (.@i = 0; .@i <= .@len_text - .@len_search; .@i++) {
		.@sub$ = substr(.@text$, .@i, .@len_search);
		
		if (compare(.@sub$, .@search$) == 0) {
			return 1;  // Found!
		}
	}
	
	return 0;  // Not found
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: STARTSWITH (Starts with?)
// ═══════════════════════════════════════════════════════════
function	script	StartsWith	{
	.@text$ = getarg(0);
	.@prefix$ = getarg(1);
	
	.@len_prefix = getstrlen(.@prefix$);
	
	if (getstrlen(.@text$) < .@len_prefix) return 0;
	
	.@start$ = substr(.@text$, 0, .@len_prefix);
	
	return (compare(.@start$, .@prefix$) == 0);
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: ENDSWITH (Ends with?)
// ═══════════════════════════════════════════════════════════
function	script	EndsWith	{
	.@text$ = getarg(0);
	.@suffix$ = getarg(1);
	
	.@len_text = getstrlen(.@text$);
	.@len_suffix = getstrlen(.@suffix$);
	
	if (.@len_text < .@len_suffix) return 0;
	
	.@start_pos = .@len_text - .@len_suffix;
	.@end$ = substr(.@text$, .@start_pos, .@len_suffix);
	
	return (compare(.@end$, .@suffix$) == 0);
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: REPEAT (Repeat string N times)
// ═══════════════════════════════════════════════════════════
function	script	RepeatString	{
	.@str$ = getarg(0);
	.@times = getarg(1);
	.@result$ = "";
	
	for (.@i = 0; .@i < .@times; .@i++) {
		.@result$ += .@str$;
	}
	
	return .@result$;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: PADLEFT (Pad left)
// ═══════════════════════════════════════════════════════════
function	script	PadLeft	{
	.@str$ = getarg(0);
	.@width = getarg(1);
	.@char$ = getarg(2, " ");
	
	.@len = getstrlen(.@str$);
	.@missing = .@width - .@len;
	
	if (.@missing <= 0) return .@str$;
	
	return callfunc("RepeatString", .@char$, .@missing) + .@str$;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: PADRIGHT (Pad right)
// ═══════════════════════════════════════════════════════════
function	script	PadRight	{
	.@str$ = getarg(0);
	.@width = getarg(1);
	.@char$ = getarg(2, " ");
	
	.@len = getstrlen(.@str$);
	.@missing = .@width - .@len;
	
	if (.@missing <= 0) return .@str$;
	
	return .@str$ + callfunc("RepeatString", .@char$, .@missing);
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: CAPITALIZE (First letter uppercase)
// ═══════════════════════════════════════════════════════════
function	script	Capitalize	{
	.@str$ = getarg(0);
	
	if (getstrlen(.@str$) == 0) return "";
	
	.@first$ = strtoupper(charat(.@str$, 0));
	.@rest$ = strtolower(substr(.@str$, 1, getstrlen(.@str$) - 1));
	
	return .@first$ + .@rest$;
}
```

---

## 🔢 Category 3: Arrays

```javascript
//═══════════════════════════════════════════════════════════
// File: npc/functions/array.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNCTION: ARRAY_SUM (Sum all elements)
// ═══════════════════════════════════════════════════════════
function	script	ArraySum	{
	// Uses $arr_temp
	.@size = getarraysize($arr_temp);
	.@sum = 0;
	
	for (.@i = 0; .@i < .@size; .@i++) {
		.@sum += $arr_temp[.@i];
	}
	
	return .@sum;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: ARRAY_AVG (Average)
// ═══════════════════════════════════════════════════════════
function	script	ArrayAvg	{
	.@size = getarraysize($arr_temp);
	
	if (.@size == 0) return 0;
	
	.@sum = callfunc("ArraySum");
	
	return .@sum / .@size;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: ARRAY_MIN (Minimum value)
// ═══════════════════════════════════════════════════════════
function	script	ArrayMin	{
	.@size = getarraysize($arr_temp);
	
	if (.@size == 0) return 0;
	
	.@min = $arr_temp[0];
	
	for (.@i = 1; .@i < .@size; .@i++) {
		if ($arr_temp[.@i] < .@min) {
			.@min = $arr_temp[.@i];
		}
	}
	
	return .@min;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: ARRAY_MAX (Maximum value)
// ═══════════════════════════════════════════════════════════
function	script	ArrayMax	{
	.@size = getarraysize($arr_temp);
	
	if (.@size == 0) return 0;
	
	.@max = $arr_temp[0];
	
	for (.@i = 1; .@i < .@size; .@i++) {
		if ($arr_temp[.@i] > .@max) {
			.@max = $arr_temp[.@i];
		}
	}
	
	return .@max;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: ARRAY_CONTAINS (Check if contains value)
// ═══════════════════════════════════════════════════════════
function	script	ArrayContains	{
	.@value = getarg(0);
	.@size = getarraysize($arr_temp);
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if ($arr_temp[.@i] == .@value) {
			return 1;  // Found
		}
	}
	
	return 0;  // Not found
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: ARRAY_INDEXOF (Find index)
// ═══════════════════════════════════════════════════════════
function	script	ArrayIndexOf	{
	.@value = getarg(0);
	.@size = getarraysize($arr_temp);
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if ($arr_temp[.@i] == .@value) {
			return .@i;  // Return index
		}
	}
	
	return -1;  // Not found
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: ARRAY_COUNT (Count occurrences)
// ═══════════════════════════════════════════════════════════
function	script	ArrayCount	{
	.@value = getarg(0);
	.@size = getarraysize($arr_temp);
	.@count = 0;
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if ($arr_temp[.@i] == .@value) {
			.@count++;
		}
	}
	
	return .@count;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: ARRAY_REVERSE (Reverse order)
// Reverses in-place
// ═══════════════════════════════════════════════════════════
function	script	ArrayReverse	{
	.@size = getarraysize($arr_temp);
	.@half = .@size / 2;
	
	for (.@i = 0; .@i < .@half; .@i++) {
		.@j = .@size - 1 - .@i;
		
		// Swap
		.@temp = $arr_temp[.@i];
		$arr_temp[.@i] = $arr_temp[.@j];
		$arr_temp[.@j] = .@temp;
	}
	
	return;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: ARRAY_UNIQUE (Remove duplicates)
// Result in $arr_result
// ═══════════════════════════════════════════════════════════
function	script	ArrayUnique	{
	.@size = getarraysize($arr_temp);
	deletearray $arr_result[0], getarraysize($arr_result);
	
	.@idx_result = 0;
	
	for (.@i = 0; .@i < .@size; .@i++) {
		.@value = $arr_temp[.@i];
		.@found = 0;
		
		// Check if already in result
		for (.@j = 0; .@j < .@idx_result; .@j++) {
			if ($arr_result[.@j] == .@value) {
				.@found = 1;
				break;
			}
		}
		
		// If not found, add
		if (!.@found) {
			$arr_result[.@idx_result] = .@value;
			.@idx_result++;
		}
	}
	
	return .@idx_result;  // Unique array size
}
```

---

## 🎯 Category 4: Formatting

```javascript
//═══════════════════════════════════════════════════════════
// File: npc/functions/format.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNCTION: FORMAT_NUMBER (Number with separators)
// 1000000 → "1,000,000"
// ═══════════════════════════════════════════════════════════
function	script	FormatNumber	{
	.@num = getarg(0);
	.@str$ = "" + .@num;
	.@len = getstrlen(.@str$);
	.@result$ = "";
	.@count = 0;
	
	for (.@i = .@len - 1; .@i >= 0; .@i--) {
		if (.@count == 3) {
			.@result$ = "," + .@result$;
			.@count = 0;
		}
		
		.@result$ = charat(.@str$, .@i) + .@result$;
		.@count++;
	}
	
	return .@result$;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: FORMAT_ZENY
// ═══════════════════════════════════════════════════════════
function	script	FormatZeny	{
	.@zeny = getarg(0);
	return callfunc("FormatNumber", .@zeny) + "z";
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: FORMAT_TIME (Seconds → "Xh Ym Zs")
// ═══════════════════════════════════════════════════════════
function	script	FormatTime	{
	.@seconds = getarg(0);
	
	.@h = .@seconds / 3600;
	.@m = (.@seconds % 3600) / 60;
	.@s = .@seconds % 60;
	
	.@result$ = "";
	
	if (.@h > 0) .@result$ += .@h + "h ";
	if (.@m > 0) .@result$ += .@m + "m ";
	if (.@s > 0 || .@result$ == "") .@result$ += .@s + "s";
	
	return callfunc("Trim", .@result$);
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: PROGRESS_BAR (Progress bar)
// ═══════════════════════════════════════════════════════════
function	script	ProgressBar	{
	.@current = getarg(0);
	.@maximum = getarg(1);
	.@size = getarg(2, 20);
	
	.@filled = (.@current * .@size) / .@maximum;
	.@percent = callfunc("Percentage", .@current, .@maximum);
	
	.@bar$ = "[";
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if (.@i < .@filled) {
			.@bar$ += "█";
		}
		else {
			.@bar$ += "▒";
		}
	}
	
	.@bar$ += "] " + .@percent + "%";
	
	return .@bar$;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: COLOR_TEXT (Add color)
// ═══════════════════════════════════════════════════════════
function	script	ColorText	{
	.@text$ = getarg(0);
	.@color$ = getarg(1, "FFFFFF");  // White default
	
	return "^" + .@color$ + .@text$ + "^000000";
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: TABLE_ROW (Table row)
// ═══════════════════════════════════════════════════════════
function	script	TableRow	{
	.@col1$ = getarg(0);
	.@col2$ = getarg(1);
	.@width1 = getarg(2, 20);
	.@width2 = getarg(3, 10);
	
	.@col1_pad$ = callfunc("PadRight", .@col1$, .@width1, ".");
	.@col2_pad$ = callfunc("PadLeft", .@col2$, .@width2, " ");
	
	return .@col1_pad$ + .@col2_pad$;
}
```

---

## 📚 Category 5: Validation

```javascript
//═══════════════════════════════════════════════════════════
// File: npc/functions/validation.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNCTION: VALIDATE_LEVEL
// ═══════════════════════════════════════════════════════════
function	script	ValidateLevel	{
	.@level_min = getarg(0);
	.@level_max = getarg(1, 999);
	.@show_error = getarg(2, 1);
	
	if (BaseLevel < .@level_min || BaseLevel > .@level_max) {
		if (.@show_error) {
			@error$ = "Level out of range (" + .@level_min + "-" + .@level_max + ")";
			mes "^FF0000" + @error$ + "^000000";
		}
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: VALIDATE_ZENY
// ═══════════════════════════════════════════════════════════
function	script	ValidateZeny	{
	.@zeny_min = getarg(0);
	.@show_error = getarg(1, 1);
	
	if (Zeny < .@zeny_min) {
		if (.@show_error) {
			.@missing = .@zeny_min - Zeny;
			@error$ = "Missing " + callfunc("FormatZeny", .@missing);
			mes "^FF0000Insufficient Zeny!^000000";
			mes @error$;
		}
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: VALIDATE_ITEM
// ═══════════════════════════════════════════════════════════
function	script	ValidateItem	{
	.@item_id = getarg(0);
	.@quantity = getarg(1);
	.@show_error = getarg(2, 1);
	
	.@has = countitem(.@item_id);
	
	if (.@has < .@quantity) {
		if (.@show_error) {
			.@name$ = getitemname(.@item_id);
			.@missing = .@quantity - .@has;
			@error$ = "Missing " + .@missing + "x " + .@name$;
			mes "^FF0000Insufficient item!^000000";
			mes @error$;
		}
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: VALIDATE_WEIGHT
// ═══════════════════════════════════════════════════════════
function	script	ValidateWeight	{
	.@item_id = getarg(0);
	.@quantity = getarg(1);
	.@show_error = getarg(2, 1);
	
	if (!checkweight(.@item_id, .@quantity)) {
		if (.@show_error) {
			@error$ = "Inventory too heavy!";
			mes "^FF0000" + @error$ + "^000000";
		}
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: VALIDATE_ALL (Complete purchase validation)
// ═══════════════════════════════════════════════════════════
function	script	ValidateAll	{
	.@item_id = getarg(0);
	.@quantity = getarg(1);
	.@cost = getarg(2);
	
	// Zeny
	if (!callfunc("ValidateZeny", .@cost)) return 0;
	
	// Weight
	if (!callfunc("ValidateWeight", .@item_id, .@quantity)) return 0;
	
	return 1;
}
```

---

## 🎊 Complete Usage Example

```javascript
//═══════════════════════════════════════════════════════════
// NPC THAT USES ENTIRE LIBRARY
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Library Demo	4_M_SAGE_C	{
	
	mes "[Library Demo]";
	mes "Library demonstration!";
	next;
	
	switch(select("Mathematics:Strings:Arrays:Formatting:Validation:Exit")) {
		case 1: goto L_Math;
		case 2: goto L_String;
		case 3: goto L_Array;
		case 4: goto L_Format;
		case 5: goto L_Validation;
		case 6: close;
	}

L_Math:
	mes "[Library Demo]";
	mes "^00FF00Mathematical Functions:^000000";
	mes " ";
	mes "Min(5, 10) = " + callfunc("Min", 5, 10);
	mes "Max(5, 10) = " + callfunc("Max", 5, 10);
	mes "Clamp(15, 0, 10) = " + callfunc("Clamp", 15, 0, 10);
	mes "Abs(-42) = " + callfunc("Abs", -42);
	mes "Distance(0,0,3,4) = " + callfunc("Distance", 0, 0, 3, 4);
	mes "Lerp(0, 100, 50) = " + callfunc("Lerp", 0, 100, 50);
	close;

L_String:
	.@text$ = "  Hello World  ";
	.@reversed$ = callfunc("ReverseString", "Hello");
	
	mes "[Library Demo]";
	mes "^00FF00String Functions:^000000";
	mes " ";
	mes "Trim('" + .@text$ + "')";
	mes "→ '" + callfunc("Trim", .@text$) + "'";
	mes " ";
	mes "Reverse('Hello')";
	mes "→ '" + .@reversed$ + "'";
	mes " ";
	mes "Contains('Hello', 'ell')";
	mes "→ " + callfunc("Contains", "Hello", "ell");
	mes " ";
	mes "Capitalize('hello world')";
	mes "→ '" + callfunc("Capitalize", "hello world") + "'";
	close;

L_Array:
	setarray $arr_temp[0], 5, 2, 8, 2, 10, 2, 3;
	
	mes "[Library Demo]";
	mes "^00FF00Array Functions:^000000";
	mes "Array: [5, 2, 8, 2, 10, 2, 3]";
	mes " ";
	mes "Sum = " + callfunc("ArraySum");
	mes "Avg = " + callfunc("ArrayAvg");
	mes "Min = " + callfunc("ArrayMin");
	mes "Max = " + callfunc("ArrayMax");
	mes "Contains(2) = " + callfunc("ArrayContains", 2);
	mes "IndexOf(8) = " + callfunc("ArrayIndexOf", 8);
	mes "Count(2) = " + callfunc("ArrayCount", 2);
	close;

L_Format:
	mes "[Library Demo]";
	mes "^00FF00Formatting Functions:^000000";
	mes " ";
	mes "FormatNumber(1234567)";
	mes "→ " + callfunc("FormatNumber", 1234567);
	mes " ";
	mes "FormatZeny(50000)";
	mes "→ " + callfunc("FormatZeny", 50000);
	mes " ";
	mes "FormatTime(3665)";
	mes "→ " + callfunc("FormatTime", 3665);
	mes " ";
	mes "ProgressBar(75, 100, 20)";
	mes callfunc("ProgressBar", 75, 100, 20);
	mes " ";
	mes callfunc("TableRow", "Red Potion", "50z", 20, 10);
	mes callfunc("TableRow", "Blue Potion", "200z", 20, 10);
	close;

L_Validation:
	mes "[Library Demo]";
	mes "^00FF00Validations:^000000";
	mes " ";
	
	.@v1 = callfunc("ValidateLevel", 10, 100, 0);
	mes "ValidateLevel(10-100): " + ((.@v1) ? "^00FF00OK^000000" : "^FF0000FAILED^000000");
	
	.@v2 = callfunc("ValidateZeny", 1000, 0);
	mes "ValidateZeny(1000): " + ((.@v2) ? "^00FF00OK^000000" : "^FF0000FAILED^000000");
	
	.@v3 = callfunc("ValidateItem", 501, 5, 0);
	mes "ValidateItem(501, 5): " + ((.@v3) ? "^00FF00OK^000000" : "^FF0000FAILED^000000");
	
	close;
}
```

---

## 📚 Summary

You learned:

✅ **Organization** - Library in categories  
✅ **Mathematics** - Min, Max, Clamp, Distance, Lerp  
✅ **Strings** - Trim, Reverse, Contains, Pad, Capitalize  
✅ **Arrays** - Sum, Avg, Min, Max, Unique, Reverse  
✅ **Formatting** - Number, Zeny, Time, ProgressBar  
✅ **Validation** - Level, Zeny, Item, Weight  
✅ **Reusability** - DRY (Don't Repeat Yourself)  
✅ **Consistent APIs** - Naming patterns  

### Mastery Checklist

- [ ] Organized functions in files by category?
- [ ] Name functions descriptively?
- [ ] Document all functions?
- [ ] Test each function in isolation?
- [ ] Avoid duplication using library?
- [ ] Update library regularly?
- [ ] Share library with team?

### Benefits

```
✅ Faster development
✅ Cleaner code
✅ Fewer bugs (tested code)
✅ Centralized maintenance
✅ Consistency across server
✅ Easier onboarding
✅ Maximum reusability
```

### Next Steps

```
1. Test all functions
2. Document with examples
3. Create automated tests
4. Add more functions as needed
5. Version library
6. Share with community
```

---

**[→ Next Lesson: gettime and Timestamps](lesson-06-gettime-timestamps.md)**

[← Previous Lesson](lesson-04-higher-order-functions.md) | [Back to Module](README.md)
