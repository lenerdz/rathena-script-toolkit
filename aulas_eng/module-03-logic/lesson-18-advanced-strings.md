# Lesson 18: Advanced Strings - Text Manipulation

## 🎯 Lesson Objective

Master advanced string manipulation, text formatting, parsing, validation, replacement, comparison, rAthena string functions and techniques to build robust text processing systems.

**Estimated duration:** 2h  
**Level:** Advanced  
**Prerequisite:** Lessons 01-17

---

## 📖 Strings: Power of Text

**Strings** are sequences of characters - the foundation of player communication!

### Real World Analogy

```
STRING = TEXT:

"Hello World"
 ↓
[H][e][l][l][o][ ][W][o][r][l][d]
 0  1  2  3  4  5  6  7  8  9  10

Each letter has a POSITION (index)!
```

---

## 💡 Fundamental String Functions

### getstrlen - Length

```javascript
.@text$ = "Hello World";
.@length = getstrlen(.@text$);  // 11
```

### charat - Character at Position

```javascript
.@text$ = "Hello";
.@char$ = charat(.@text$, 0);  // "H"
.@char$ = charat(.@text$, 1);  // "e"
```

### setchar - Modify Character

```javascript
.@text$ = "Hello";
.@text$ = setchar(.@text$, "a", 4);  // "Hella"
```

### substr - Substring

```javascript
// substr(<string>, <start>, <length>)
.@text$ = "Hello World";
.@sub$ = substr(.@text$, 0, 5);   // "Hello"
.@sub$ = substr(.@text$, 6, 5);   // "World"
```

### explode - Split String

```javascript
.@text$ = "Apple,Banana,Orange";

// explode(<array>, <string>, <delimiter>)
explode(.@fruits$, .@text$, ",");

// .@fruits$[0] = "Apple"
// .@fruits$[1] = "Banana"
// .@fruits$[2] = "Orange"
```

### implode - Join Array

```javascript
setarray .@fruits$[0], "Apple", "Banana", "Orange";

// implode(<array>, <delimiter>)
.@text$ = implode(.@fruits$, ", ");

// "Apple, Banana, Orange"
```

### strtoupper / strtolower - Uppercase/Lowercase

```javascript
.@text$ = "Hello World";

.@upper$ = strtoupper(.@text$);  // "HELLO WORLD"
.@lower$ = strtolower(.@text$);  // "hello world"
```

### compare - Compare Strings

```javascript
// compare(<str1>, <str2>)
// Returns: 0 (equal), -1 (str1 < str2), 1 (str1 > str2)

compare("abc", "abc");  // 0
compare("abc", "xyz");  // -1
compare("xyz", "abc");  // 1
```

---

## 📊 Example 1: Name Validation System

```javascript
//═══════════════════════════════════════════════════════════
// CHARACTER NAME VALIDATOR
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Validator	4_M_SAGE_C	{
	
	mes "[Validator]";
	mes "Enter a name to validate:";
	input .@name$;
	
	// ══════════════════════════════════════════════════════
	// VALIDATIONS
	// ══════════════════════════════════════════════════════
	
	.@errors = 0;
	.@msg$ = "";
	
	// 1. Minimum and maximum length
	.@len = getstrlen(.@name$);
	
	if (.@len < 3) {
		.@msg$ += "^FF0000✗^000000 Too short (min: 3 chars)\n";
		.@errors++;
	}
	else if (.@len > 20) {
		.@msg$ += "^FF0000✗^000000 Too long (max: 20 chars)\n";
		.@errors++;
	}
	else {
		.@msg$ += "^00FF00✓^000000 Length OK (" + .@len + " chars)\n";
	}
	
	// 2. First character alphabetic
	.@first$ = charat(.@name$, 0);
	
	if (.@first$ >= "A" && .@first$ <= "Z" ||
	    .@first$ >= "a" && .@first$ <= "z") {
		.@msg$ += "^00FF00✓^000000 Starts with letter\n";
	}
	else {
		.@msg$ += "^FF0000✗^000000 Must start with letter\n";
		.@errors++;
	}
	
	// 3. No special characters
	.@special = 0;
	
	for (.@i = 0; .@i < .@len; .@i++) {
		.@char$ = charat(.@name$, .@i);
		
		// Allowed: A-Z, a-z, 0-9, _
		if (!(.@char$ >= "A" && .@char$ <= "Z" ||
		      .@char$ >= "a" && .@char$ <= "z" ||
		      .@char$ >= "0" && .@char$ <= "9" ||
		      .@char$ == "_")) {
			.@special++;
		}
	}
	
	if (.@special == 0) {
		.@msg$ += "^00FF00✓^000000 No invalid characters\n";
	}
	else {
		.@msg$ += "^FF0000✗^000000 " + .@special + " invalid character(s)\n";
		.@errors++;
	}
	
	// 4. Cannot be reserved name
	setarray .@reserved$[0], "admin", "gm", "system", "server";
	.@name_lower$ = strtolower(.@name$);
	.@reserved = 0;
	
	.@size = getarraysize(.@reserved$);
	for (.@i = 0; .@i < .@size; .@i++) {
		if (.@name_lower$ == .@reserved$[.@i]) {
			.@reserved = 1;
			break;
		}
	}
	
	if (.@reserved) {
		.@msg$ += "^FF0000✗^000000 System reserved name\n";
		.@errors++;
	}
	else {
		.@msg$ += "^00FF00✓^000000 Not reserved name\n";
	}
	
	// ══════════════════════════════════════════════════════
	// RESULT
	// ══════════════════════════════════════════════════════
	
	mes "[Validator]";
	mes "^FFD700═══ RESULT ═══^000000";
	mes " ";
	mes "Name: ^0000FF" + .@name$ + "^000000";
	mes " ";
	mes .@msg$;
	mes " ";
	
	if (.@errors == 0) {
		emotion e_no1;
		mes "^00FF00✓ VALID NAME!^000000";
	}
	else {
		emotion e_sob;
		mes "^FF0000✗ " + .@errors + " ERROR(S) FOUND^000000";
	}
	
	close;
}
```

---

## 🎮 Example 2: Command Parser

```javascript
//═══════════════════════════════════════════════════════════
// COMMAND SYSTEM (/command arg1 arg2)
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Command Parser	4_M_SAGE_A	{
	
	mes "[Command Parser]";
	mes "Enter a command:";
	mes "(ex: /give 501 10)";
	input .@input$;
	
	// ══════════════════════════════════════════════════════
	// PARSING
	// ══════════════════════════════════════════════════════
	
	// Split by spaces
	explode(.@parts$, .@input$, " ");
	
	.@command$ = .@parts$[0];
	.@size = getarraysize(.@parts$);
	
	// ══════════════════════════════════════════════════════
	// PROCESS COMMAND
	// ══════════════════════════════════════════════════════
	
	if (.@command$ == "/give") {
		// /give <item_id> <quantity>
		
		if (.@size < 3) {
			mes "[Command Parser]";
			mes "^FF0000Usage: /give <item_id> <quantity>^000000";
			close;
		}
		
		.@item_id = atoi(.@parts$[1]);  // String → Int
		.@qty = atoi(.@parts$[2]);
		
		if (.@item_id <= 0 || .@qty <= 0) {
			mes "[Command Parser]";
			mes "^FF0000Invalid values!^000000";
			close;
		}
		
		.@name$ = getitemname(.@item_id);
		getitem .@item_id, .@qty;
		
		mes "[Command Parser]";
		mes "^00FF00Command executed!^000000";
		mes " ";
		mes "Item: " + .@name$;
		mes "Quantity: " + .@qty;
	}
	else if (.@command$ == "/heal") {
		// /heal [value]
		
		.@value = (.@size >= 2) ? atoi(.@parts$[1]) : 9999;
		
		heal .@value, .@value;
		
		mes "[Command Parser]";
		mes "^00FF00Healed!^000000";
		mes "HP/SP restored: " + .@value;
	}
	else if (.@command$ == "/info") {
		// /info
		
		mes "[Command Parser]";
		mes "^FFD700═══ YOUR INFORMATION ═══^000000";
		mes " ";
		mes "Name: " + strcharinfo(0);
		mes "Level: " + BaseLevel + " / " + JobLevel;
		mes "HP: " + Hp + " / " + MaxHp;
		mes "SP: " + Sp + " / " + MaxSp;
		mes "Zeny: " + Zeny + "z";
	}
	else if (.@command$ == "/help") {
		// /help
		
		mes "[Command Parser]";
		mes "^FFD700═══ AVAILABLE COMMANDS ═══^000000";
		mes " ";
		mes "^00FF00/give^000000 <id> <qty>";
		mes "  - Give item";
		mes " ";
		mes "^00FF00/heal^000000 [value]";
		mes "  - Heal HP/SP";
		mes " ";
		mes "^00FF00/info^000000";
		mes "  - View information";
		mes " ";
		mes "^00FF00/help^000000";
		mes "  - This message";
	}
	else {
		mes "[Command Parser]";
		mes "^FF0000Command not recognized:^000000";
		mes .@command$;
		mes " ";
		mes "Use ^00FF00/help^000000 to see commands.";
	}
	
	close;
}
```

**Command Parsing:**

```
INPUT: "/give 501 10"
       ↓
explode() by " "
       ↓
.@parts$[0] = "/give"
.@parts$[1] = "501"
.@parts$[2] = "10"
       ↓
atoi() converts strings → numbers
       ↓
.@item_id = 501
.@qty = 10
       ↓
EXECUTE!
```

---

## 🔢 Example 3: Text Formatting

```javascript
//═══════════════════════════════════════════════════════════
// FORMATTING FUNCTIONS
//═══════════════════════════════════════════════════════════

function	script	PadLeft	{
	.@str$ = getarg(0);
	.@width = getarg(1);
	.@char$ = getarg(2, " ");  // Default: space
	
	.@len = getstrlen(.@str$);
	.@missing = .@width - .@len;
	
	for (.@i = 0; .@i < .@missing; .@i++) {
		.@str$ = .@char$ + .@str$;
	}
	
	return .@str$;
}

function	script	PadRight	{
	.@str$ = getarg(0);
	.@width = getarg(1);
	.@char$ = getarg(2, " ");
	
	.@len = getstrlen(.@str$);
	.@missing = .@width - .@len;
	
	for (.@i = 0; .@i < .@missing; .@i++) {
		.@str$ += .@char$;
	}
	
	return .@str$;
}

function	script	FormatTable	{
	.@name$ = getarg(0);
	.@value = getarg(1);
	
	.@name_pad$ = callfunc("PadRight", .@name$, 20, ".");
	.@value_pad$ = callfunc("PadLeft", "" + .@value, 10, " ");
	
	return .@name_pad$ + .@value_pad$;
}

//═══════════════════════════════════════════════════════════
// USAGE
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Formatter	4_M_SAGE_B	{
	
	mes "[Formatter]";
	mes "^FFD700═══ TABLE EXAMPLE ═══^000000";
	mes " ";
	
	mes callfunc("FormatTable", "Red Potion", 50);
	mes callfunc("FormatTable", "Blue Potion", 2500);
	mes callfunc("FormatTable", "White Potion", 1200);
	mes callfunc("FormatTable", "Yggdrasil Berry", 5000);
	
	/*
	Output:
	Red Potion..........        50
	Blue Potion.........      2500
	White Potion........      1200
	Yggdrasil Berry.....      5000
	*/
	
	close;
}
```

---

## 🎯 Example 4: Search/Replace System

```javascript
//═══════════════════════════════════════════════════════════
// SEARCH AND REPLACE IN STRING
//═══════════════════════════════════════════════════════════

function	script	StrReplace	{
	.@original$ = getarg(0);
	.@search$ = getarg(1);
	.@replace$ = getarg(2);
	
	.@len_orig = getstrlen(.@original$);
	.@len_search = getstrlen(.@search$);
	.@result$ = "";
	
	.@i = 0;
	while (.@i < .@len_orig) {
		// Extract substring of .@search$ length
		.@sub$ = substr(.@original$, .@i, .@len_search);
		
		if (.@sub$ == .@search$) {
			// Found! Replace
			.@result$ += .@replace$;
			.@i += .@len_search;
		}
		else {
			// Not found, copy character
			.@result$ += charat(.@original$, .@i);
			.@i++;
		}
	}
	
	return .@result$;
}

//═══════════════════════════════════════════════════════════
// USAGE
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Replacer	4_M_SAGE_C	{
	
	.@text$ = "Hello World, Hello Universe!";
	
	mes "[Replacer]";
	mes "Original:";
	mes .@text$;
	next;
	
	.@new$ = callfunc("StrReplace", .@text$, "Hello", "Hi");
	
	mes "[Replacer]";
	mes "Replaced:";
	mes .@new$;
	// "Hi World, Hi Universe!"
	
	close;
}
```

---

## 🔄 Example 5: Template System

```javascript
//═══════════════════════════════════════════════════════════
// TEMPLATE SYSTEM
//═══════════════════════════════════════════════════════════

function	script	ProcessTemplate	{
	.@template$ = getarg(0);
	
	// Available variables
	.@name$ = strcharinfo(0);
	.@level = BaseLevel;
	.@class$ = jobname(Class);
	.@hp = Hp;
	.@maxhp = MaxHp;
	.@zeny = Zeny;
	
	// Replace placeholders
	.@result$ = .@template$;
	.@result$ = callfunc("StrReplace", .@result$, "{name}", .@name$);
	.@result$ = callfunc("StrReplace", .@result$, "{level}", "" + .@level);
	.@result$ = callfunc("StrReplace", .@result$, "{class}", .@class$);
	.@result$ = callfunc("StrReplace", .@result$, "{hp}", "" + .@hp);
	.@result$ = callfunc("StrReplace", .@result$, "{maxhp}", "" + .@maxhp);
	.@result$ = callfunc("StrReplace", .@result$, "{zeny}", "" + .@zeny);
	
	return .@result$;
}

//═══════════════════════════════════════════════════════════
// USAGE
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Template Demo	4_M_SAGE_A	{
	
	.@template$ = "Hello {name}! You are a {class} level {level}. HP: {hp}/{maxhp}. Zeny: {zeny}z.";
	
	.@result$ = callfunc("ProcessTemplate", .@template$);
	
	mes "[Template Demo]";
	mes .@result$;
	// "Hello PlayerName! You are a Swordman level 50. HP: 1234/2000. Zeny: 50000z."
	
	close;
}
```

---

## 📚 Advanced Techniques

### 1. Count Occurrences

```javascript
function	script	CountOccurrences	{
	.@text$ = getarg(0);
	.@search$ = getarg(1);
	
	.@len_text = getstrlen(.@text$);
	.@len_search = getstrlen(.@search$);
	.@count = 0;
	
	for (.@i = 0; .@i <= .@len_text - .@len_search; .@i++) {
		.@sub$ = substr(.@text$, .@i, .@len_search);
		if (.@sub$ == .@search$) {
			.@count++;
		}
	}
	
	return .@count;
}

// Usage:
.@count = callfunc("CountOccurrences", "banana", "na");  // 2
```

### 2. Reverse String

```javascript
function	script	ReverseString	{
	.@str$ = getarg(0);
	.@len = getstrlen(.@str$);
	.@result$ = "";
	
	for (.@i = .@len - 1; .@i >= 0; .@i--) {
		.@result$ += charat(.@str$, .@i);
	}
	
	return .@result$;
}

// Usage:
.@rev$ = callfunc("ReverseString", "Hello");  // "olleH"
```

### 3. Validate Email

```javascript
function	script	ValidateEmail	{
	.@email$ = getarg(0);
	
	// Check if contains @
	.@has_at = 0;
	.@len = getstrlen(.@email$);
	
	for (.@i = 0; .@i < .@len; .@i++) {
		if (charat(.@email$, .@i) == "@") {
			.@has_at = 1;
			.@pos_at = .@i;
			break;
		}
	}
	
	if (!.@has_at) return 0;  // Invalid
	
	// Check if has text before and after @
	if (.@pos_at == 0 || .@pos_at == .@len - 1) {
		return 0;  // Invalid
	}
	
	// Check if has dot after @
	.@has_dot = 0;
	for (.@i = .@pos_at + 1; .@i < .@len; .@i++) {
		if (charat(.@email$, .@i) == ".") {
			.@has_dot = 1;
			break;
		}
	}
	
	return .@has_dot;  // 1 (valid) or 0 (invalid)
}
```

---

## 📚 Summary

You learned:

✅ **Basic functions** - getstrlen, charat, substr  
✅ **Split/Join** - explode, implode  
✅ **Uppercase** - strtoupper, strtolower  
✅ **Validation** - Name, email, commands  
✅ **Parsing** - Commands /command arg1 arg2  
✅ **Formatting** - PadLeft, PadRight, tables  
✅ **Search/Replace** - StrReplace  
✅ **Templates** - Placeholders {var}  

### Mastery Checklist

- [ ] Master basic string functions?
- [ ] Know how to validate user input?
- [ ] Can parse commands?
- [ ] Format text appropriately?
- [ ] Implement search/replace?
- [ ] Create template systems?
- [ ] Handle edge cases (empty string, etc)?

### Best Practices

```
✅ Always validate user input
✅ Use getstrlen() outside loops
✅ Handle empty strings
✅ Document expected format
✅ Clear error messages
✅ Escape special characters
✅ Test with edge cases
```

### Useful Templates

```javascript
// TEMPLATE: Validate length
.@len = getstrlen(.@input$);
if (.@len < MIN || .@len > MAX) {
	// Invalid
}

// TEMPLATE: Iterate characters
.@len = getstrlen(.@str$);
for (.@i = 0; .@i < .@len; .@i++) {
	.@char$ = charat(.@str$, .@i);
	// Process
}

// TEMPLATE: Search substring
.@found = 0;
.@len = getstrlen(.@text$);
for (.@i = 0; .@i <= .@len - .@search_len; .@i++) {
	.@sub$ = substr(.@text$, .@i, .@search_len);
	if (.@sub$ == .@search$) {
		.@found = 1;
		break;
	}
}
```

---

**[→ Next Lesson: Debugging and Testing](lesson-19-debugging-testing.md)**

[← Previous Lesson](lesson-17-error-handling.md) | [Back to Module](README.md)
