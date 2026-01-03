# Lesson 11: Advanced String Functions - Text Manipulation

## 🎯 Lesson Objective

Master all string manipulation functions, create text formatting system, implement advanced parsing, build dynamic templates, develop custom command systems, and create text validation tools.

**Estimated duration:** 2h30  
**Level:** Advanced  
**Prerequisite:** Lessons 01-10

---

## 📖 String Functions in rAthena

### Main Functions

```javascript
//═══════════════════════════════════════════════════════════
// STRING FUNCTIONS
//═══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════
// MEASUREMENT AND COMPARISON
// ══════════════════════════════════════════════════════

getstrlen("text")           // String length
strcmp("a", "b")            // Compare (0 = equal)
strnstr("text", "ex")       // Find substring (returns index or -1)

// ══════════════════════════════════════════════════════
// EXTRACTION
// ══════════════════════════════════════════════════════

substr("Ragnarok", 0, 3)    // Returns "Rag"
charat("Text", 0)           // Returns "T" (first char)

// ══════════════════════════════════════════════════════
// TRANSFORMATION
// ══════════════════════════════════════════════════════

strtoupper("text")          // "TEXT"
strtolower("TEXT")          // "text"
replacestr("abc", "b", "x") // "axc"

// ══════════════════════════════════════════════════════
// EXPLODE AND IMPLODE
// ══════════════════════════════════════════════════════

explode(.@arr$, "a,b,c", ",")  // Array: ["a", "b", "c"]
implode(.@arr$, ":")           // String: "a:b:c"

// ══════════════════════════════════════════════════════
// VERIFICATION
// ══════════════════════════════════════════════════════

isstr(.@var)                // Is string?
```

---

## 💡 Example 1: Formatting System

```javascript
//═══════════════════════════════════════════════════════════
// FORMATTING FUNCTIONS
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNCTION: PAD_LEFT (Fill left)
// ═══════════════════════════════════════════════════════════
function	script	PadLeft	{
	.@str$ = getarg(0);
	.@length = getarg(1);
	.@char$ = (getargcount() >= 3) ? getarg(2) : " ";
	
	.@current_len = getstrlen(.@str$);
	.@needed = .@length - .@current_len;
	
	if (.@needed <= 0) {
		return .@str$;
	}
	
	.@padding$ = "";
	for (.@i = 0; .@i < .@needed; .@i++) {
		.@padding$ += .@char$;
	}
	
	return .@padding$ + .@str$;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: PAD_RIGHT (Fill right)
// ═══════════════════════════════════════════════════════════
function	script	PadRight	{
	.@str$ = getarg(0);
	.@length = getarg(1);
	.@char$ = (getargcount() >= 3) ? getarg(2) : " ";
	
	.@current_len = getstrlen(.@str$);
	.@needed = .@length - .@current_len;
	
	if (.@needed <= 0) {
		return .@str$;
	}
	
	.@padding$ = "";
	for (.@i = 0; .@i < .@needed; .@i++) {
		.@padding$ += .@char$;
	}
	
	return .@str$ + .@padding$;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: CENTER (Center text)
// ═══════════════════════════════════════════════════════════
function	script	Center	{
	.@str$ = getarg(0);
	.@length = getarg(1);
	.@char$ = (getargcount() >= 3) ? getarg(2) : " ";
	
	.@current_len = getstrlen(.@str$);
	.@total_padding = .@length - .@current_len;
	
	if (.@total_padding <= 0) {
		return .@str$;
	}
	
	.@left_pad = .@total_padding / 2;
	.@right_pad = .@total_padding - .@left_pad;
	
	.@result$ = "";
	
	// Left padding
	for (.@i = 0; .@i < .@left_pad; .@i++) {
		.@result$ += .@char$;
	}
	
	.@result$ += .@str$;
	
	// Right padding
	for (.@i = 0; .@i < .@right_pad; .@i++) {
		.@result$ += .@char$;
	}
	
	return .@result$;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: TRUNCATE (Truncate with...)
// ═══════════════════════════════════════════════════════════
function	script	Truncate	{
	.@str$ = getarg(0);
	.@max_len = getarg(1);
	.@suffix$ = (getargcount() >= 3) ? getarg(2) : "...";
	
	.@len = getstrlen(.@str$);
	
	if (.@len <= .@max_len) {
		return .@str$;
	}
	
	.@truncate_at = .@max_len - getstrlen(.@suffix$);
	.@result$ = substr(.@str$, 0, .@truncate_at) + .@suffix$;
	
	return .@result$;
}

// ═══════════════════════════════════════════════════════════
// DEMO: FORMATTING
// ═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Format Demo	4_M_SAGE_C	{
	
	mes "[Format Demo]";
	mes "^FFD700════════════════════════════^000000";
	
	// PadLeft
	.@num$ = "42";
	.@padded$ = callfunc("PadLeft", .@num$, 5, "0");
	mes "PadLeft:  '" + .@padded$ + "'";  // "00042"
	
	// PadRight
	.@name$ = "Link";
	.@padded$ = callfunc("PadRight", .@name$, 10, ".");
	mes "PadRight: '" + .@padded$ + "'";  // "Link......"
	
	// Center
	.@title$ = "MENU";
	.@centered$ = callfunc("Center", .@title$, 20, "=");
	mes "Center:   '" + .@centered$ + "'";  // "========MENU========"
	
	// Truncate
	.@long$ = "This is a very long message that needs to be truncated";
	.@short$ = callfunc("Truncate", .@long$, 30);
	mes "Truncate: '" + .@short$ + "'";
	
	mes "^FFD700════════════════════════════^000000";
	
	close;
}
```

---

## 📊 Example 2: Formatted Tables System

```javascript
//═══════════════════════════════════════════════════════════
// FORMATTED TABLE
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Table Demo	4_M_SAGE_A	{
	
	mes "[Table Demo]";
	
	// ══════════════════════════════════════════════════════
	// TABLE DATA
	// ══════════════════════════════════════════════════════
	
	setarray .@names$[0], "Arthur", "Beatriz", "Carlos", "Diana";
	setarray .@levels[0], 99, 85, 127, 50;
	setarray .@classes$[0], "Swordsman", "Mage", "Archer", "Acolyte";
	
	.@total = 4;
	
	// ══════════════════════════════════════════════════════
	// RENDER TABLE
	// ══════════════════════════════════════════════════════
	
	mes "^FFD700╔════════════════════════════════════╗^000000";
	mes "^FFD700║          PLAYER RANKING            ║^000000";
	mes "^FFD700╠════════════════════════════════════╣^000000";
	
	// Header
	.@header$ = "║ ";
	.@header$ += callfunc("PadRight", "Name", 12) + " │ ";
	.@header$ += callfunc("PadRight", "Level", 6) + " │ ";
	.@header$ += callfunc("PadRight", "Class", 10) + " ";
	.@header$ += "║";
	
	mes .@header$;
	mes "^FFD700╠════════════════════════════════════╣^000000";
	
	// Rows
	for (.@i = 0; .@i < .@total; .@i++) {
		.@name$ = callfunc("PadRight", .@names$[.@i], 12);
		.@level$ = callfunc("PadLeft", .@levels[.@i] + "", 6);
		.@class$ = callfunc("PadRight", .@classes$[.@i], 10);
		
		.@row$ = "║ " + .@name$ + " │ " + .@level$ + " │ " + .@class$ + " ║";
		
		mes .@row$;
	}
	
	mes "^FFD700╚════════════════════════════════════╝^000000";
	
	close;
}
```

**Result:**

```
╔════════════════════════════════════╗
║          PLAYER RANKING            ║
╠════════════════════════════════════╣
║ Name         │ Level  │ Class      ║
╠════════════════════════════════════╣
║ Arthur       │     99 │ Swordsman  ║
║ Beatriz      │     85 │ Mage       ║
║ Carlos       │    127 │ Archer     ║
║ Diana        │     50 │ Acolyte    ║
╚════════════════════════════════════╝
```

---

## 🎮 Example 3: Command Parser

```javascript
//═══════════════════════════════════════════════════════════
// CUSTOM COMMAND SYSTEM
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Command Parser	4_M_SAGE_B	{
	
	mes "[Command Parser]";
	mes "Enter a command:";
	mes " ";
	mes "^777777Examples:^000000";
	mes "  ^00FF00add 10 20^000000";
	mes "  ^00FF00greet John^000000";
	mes "  ^00FF00roll 1d20^000000";
	next;
	
	input .@command$;
	
	// ══════════════════════════════════════════════════════
	// PARSE COMMAND
	// ══════════════════════════════════════════════════════
	
	// Explode by spaces
	.@count = explode(.@parts$, .@command$, " ");
	
	if (.@count == 0) {
		mes "[Command Parser]";
		mes "^FF0000Empty command!^000000";
		close;
	}
	
	.@cmd$ = strtolower(.@parts$[0]);
	
	mes "[Command Parser]";
	mes "^00FF00Executing: " + .@cmd$ + "^000000";
	mes " ";
	
	// ══════════════════════════════════════════════════════
	// EXECUTE COMMAND
	// ══════════════════════════════════════════════════════
	
	switch (.@cmd$) {
		case "add":
			if (.@count < 3) {
				mes "^FF0000Usage: add <num1> <num2>^000000";
				close;
			}
			
			.@num1 = atoi(.@parts$[1]);
			.@num2 = atoi(.@parts$[2]);
			.@result = .@num1 + .@num2;
			
			mes "Result: " + .@num1 + " + " + .@num2 + " = ^FFD700" + .@result + "^000000";
			break;
		
		case "greet":
			if (.@count < 2) {
				mes "^FF0000Usage: greet <name>^000000";
				close;
			}
			
			.@name$ = "";
			for (.@i = 1; .@i < .@count; .@i++) {
				.@name$ += .@parts$[.@i];
				if (.@i < .@count - 1) {
					.@name$ += " ";
				}
			}
			
			mes "Hello, ^FFD700" + .@name$ + "^000000!";
			mes "Welcome!";
			break;
		
		case "roll":
			if (.@count < 2) {
				mes "^FF0000Usage: roll <dice> (ex: 1d20)^000000";
				close;
			}
			
			// Parse "XdY" (ex: 2d6)
			.@dice$ = .@parts$[1];
			.@d_pos = strnstr(.@dice$, "d");
			
			if (.@d_pos == -1) {
				mes "^FF0000Invalid format! Use XdY (ex: 1d20)^000000";
				close;
			}
			
			.@num_dice$ = substr(.@dice$, 0, .@d_pos);
			.@num_sides$ = substr(.@dice$, .@d_pos + 1, getstrlen(.@dice$));
			
			.@num_dice = atoi(.@num_dice$);
			.@num_sides = atoi(.@num_sides$);
			
			if (.@num_dice <= 0 || .@num_sides <= 0) {
				mes "^FF0000Invalid values!^000000";
				close;
			}
			
			mes "Rolling ^FFD700" + .@num_dice + "d" + .@num_sides + "^000000...";
			mes " ";
			
			.@total = 0;
			for (.@i = 0; .@i < .@num_dice; .@i++) {
				.@roll = rand(1, .@num_sides);
				mes "Die " + (.@i + 1) + ": [" + .@roll + "]";
				.@total += .@roll;
			}
			
			mes " ";
			mes "Total: ^FFD700" + .@total + "^000000";
			break;
		
		default:
			mes "^FF0000Unknown command: " + .@cmd$ + "^000000";
			mes " ";
			mes "Available commands:";
			mes "  • add";
			mes "  • greet";
			mes "  • roll";
			break;
	}
	
	close;
}
```

---

## 🔢 Example 4: Template System

```javascript
//═══════════════════════════════════════════════════════════
// TEMPLATE SYSTEM
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNCTION: RENDER_TEMPLATE
// Replaces {var} with values
// ═══════════════════════════════════════════════════════════
function	script	RenderTemplate	{
	.@template$ = getarg(0);
	// getarg(1..N) = key, value pairs
	
	.@result$ = .@template$;
	
	// Process each substitution pair
	.@pairs = (getargcount() - 1) / 2;
	
	for (.@i = 0; .@i < .@pairs; .@i++) {
		.@key$ = "{" + getarg(1 + (.@i * 2)) + "}";
		.@value$ = getarg(2 + (.@i * 2));
		
		.@result$ = replacestr(.@result$, .@key$, .@value$);
	}
	
	return .@result$;
}

// ═══════════════════════════════════════════════════════════
// DEMO: TEMPLATES
// ═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Template Demo	4_M_SAGE_C	{
	
	mes "[Template Demo]";
	
	// ══════════════════════════════════════════════════════
	// TEMPLATE 1: WELCOME MESSAGE
	// ══════════════════════════════════════════════════════
	
	.@template$ = "Hello, {name}! You have {level} levels and {zeny}z.";
	
	.@rendered$ = callfunc("RenderTemplate", .@template$,
		"name", strcharinfo(0),
		"level", BaseLevel + "",
		"zeny", Zeny + ""
	);
	
	mes .@rendered$;
	
	next;
	
	// ══════════════════════════════════════════════════════
	// TEMPLATE 2: QUEST MESSAGE
	// ══════════════════════════════════════════════════════
	
	.@template$ = "Defeat {quantity} {monster} in {location} to receive {reward}!";
	
	.@rendered$ = callfunc("RenderTemplate", .@template$,
		"quantity", "10",
		"monster", "Porings",
		"location", "Prontera Field",
		"reward", "5000 EXP"
	);
	
	mes "[Template Demo]";
	mes .@rendered$;
	
	next;
	
	// ══════════════════════════════════════════════════════
	// TEMPLATE 3: ANNOUNCEMENT
	// ══════════════════════════════════════════════════════
	
	.@template$ = "╔══════════════════════════╗\n";
	.@template$ += "║  EVENT: {event}  ║\n";
	.@template$ += "╠══════════════════════════╣\n";
	.@template$ += "║  Time: {time}         ║\n";
	.@template$ += "║  Location: {location}          ║\n";
	.@template$ += "╚══════════════════════════╝";
	
	.@rendered$ = callfunc("RenderTemplate", .@template$,
		"event", "Weekly Boss",
		"time", "15:00",
		"location", "Prontera"
	);
	
	mes "[Template Demo]";
	mes .@rendered$;
	
	close;
}
```

---

## 📚 Additional Useful Functions

```javascript
//═══════════════════════════════════════════════════════════
// MORE STRING FUNCTIONS
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNCTION: STARTS_WITH
// ═══════════════════════════════════════════════════════════
function	script	StartsWith	{
	.@str$ = getarg(0);
	.@prefix$ = getarg(1);
	
	.@len = getstrlen(.@prefix$);
	.@sub$ = substr(.@str$, 0, .@len);
	
	return (strcmp(.@sub$, .@prefix$) == 0) ? 1 : 0;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: ENDS_WITH
// ═══════════════════════════════════════════════════════════
function	script	EndsWith	{
	.@str$ = getarg(0);
	.@suffix$ = getarg(1);
	
	.@str_len = getstrlen(.@str$);
	.@suf_len = getstrlen(.@suffix$);
	
	if (.@suf_len > .@str_len) return 0;
	
	.@start = .@str_len - .@suf_len;
	.@sub$ = substr(.@str$, .@start, .@str_len);
	
	return (strcmp(.@sub$, .@suffix$) == 0) ? 1 : 0;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: CONTAINS
// ═══════════════════════════════════════════════════════════
function	script	Contains	{
	.@str$ = getarg(0);
	.@search$ = getarg(1);
	
	return (strnstr(.@str$, .@search$) != -1) ? 1 : 0;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: REPEAT
// ═══════════════════════════════════════════════════════════
function	script	Repeat	{
	.@str$ = getarg(0);
	.@times = getarg(1);
	
	.@result$ = "";
	for (.@i = 0; .@i < .@times; .@i++) {
		.@result$ += .@str$;
	}
	
	return .@result$;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: REVERSE
// ═══════════════════════════════════════════════════════════
function	script	Reverse	{
	.@str$ = getarg(0);
	.@len = getstrlen(.@str$);
	
	.@result$ = "";
	for (.@i = .@len - 1; .@i >= 0; .@i--) {
		.@result$ += charat(.@str$, .@i);
	}
	
	return .@result$;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: COUNT_CHAR (Count char occurrences)
// ═══════════════════════════════════════════════════════════
function	script	CountChar	{
	.@str$ = getarg(0);
	.@char$ = getarg(1);
	
	.@len = getstrlen(.@str$);
	.@count = 0;
	
	for (.@i = 0; .@i < .@len; .@i++) {
		if (charat(.@str$, .@i) == .@char$) {
			.@count++;
		}
	}
	
	return .@count;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: SLUGIFY (Text to URL-friendly)
// ═══════════════════════════════════════════════════════════
function	script	Slugify	{
	.@str$ = strtolower(getarg(0));
	
	// Replace spaces with hyphens
	.@str$ = replacestr(.@str$, " ", "-");
	
	// Remove special characters (simplified)
	.@str$ = replacestr(.@str$, "!", "");
	.@str$ = replacestr(.@str$, "?", "");
	.@str$ = replacestr(.@str$, ".", "");
	.@str$ = replacestr(.@str$, ",", "");
	
	return .@str$;
}
```

---

## 📚 Summary

You learned:

✅ **Native functions** - getstrlen, substr, explode, etc  
✅ **PadLeft/PadRight** - Fill strings  
✅ **Center** - Center text  
✅ **Truncate** - Cut with "..."  
✅ **Formatted tables** - Complex rendering  
✅ **Command parser** - Interpret input  
✅ **Template system** - Dynamic substitution  
✅ **Useful functions** - StartsWith, EndsWith, Contains, Repeat, Reverse  

### Mastery Checklist

- [ ] Master all native string functions?
- [ ] Can format tables correctly?
- [ ] Command parser works robustly?
- [ ] Template system is flexible?
- [ ] Validate user input?
- [ ] Functions are reusable?
- [ ] Handle edge cases (empty string, null, etc)?

### Important Native Functions

```javascript
// MEASUREMENT
getstrlen("text")           → 5

// SEARCH
strnstr("ragnarok", "naro") → 3 (index)
strnstr("ragnarok", "xyz")  → -1 (not found)

// EXTRACTION
substr("Ragnarok", 0, 3)    → "Rag"
charat("Text", 0)           → "T"

// TRANSFORMATION
strtoupper("text")          → "TEXT"
strtolower("TEXT")          → "text"
replacestr("abc", "b", "x") → "axc"

// ARRAYS
explode(.@arr$, "a,b,c", ",")  → ["a", "b", "c"]
implode(.@arr$, ":")           → "a:b:c"

// CONVERSION
atoi("123")                 → 123 (string → int)
```

### Practical Applications

```
✅ Message formatting
✅ Tables and rankings
✅ Chat command parser
✅ Template system for NPCs
✅ Input validation
✅ Report generation
✅ Formatted logs
✅ Slugs for URLs/IDs
```

---

**[→ Next Lesson: Advanced Array Functions](lesson-12-array-functions.md)**

[← Previous Lesson](lesson-10-rand-probabilities.md) | [Back to Module](README.md)
