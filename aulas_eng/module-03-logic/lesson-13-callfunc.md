# Lesson 13: callfunc - Reusable Global Functions

## 🎯 Lesson Objective

Master the use of `callfunc` to create and use global functions shared between multiple NPCs, understand the difference between `callsub` and `callfunc`, implement function libraries, and build scalable modular systems.

**Estimated duration:** 2h  
**Level:** Advanced  
**Prerequisite:** Lessons 01-12

---

## 📖 What Is callfunc?

**callfunc** calls a **global function** defined in another file that can be used by **ANY NPC**!

### Real World Analogy

```
BOOK LIBRARY:

callsub (Local):         callfunc (Global):
════════════════         ══════════════════

Notes in YOUR            Books in PUBLIC
personal notebook        library

✓ Only you use           ✓ Everyone can use
✓ Same file              ✓ Separate file
✓ Specific               ✓ Generic
✓ Quick access           ✓ Reusable

Example:                 Example:
Your grandma's recipe    Encyclopedia
(only your family)       (whole city uses)
```

**callfunc** = Shared function library!

---

## 💡 Difference: callsub vs callfunc

```
╔══════════════╦═══════════════════╦═══════════════════╗
║ ASPECT       ║ callsub           ║ callfunc          ║
╠══════════════╬═══════════════════╬═══════════════════╣
║ Scope        ║ Local (same NPC)  ║ Global (any)      ║
║ File         ║ Same file         ║ Separate file     ║
║ Speed        ║ Faster            ║ Slightly slower   ║
║ Reusability  ║ Only this NPC     ║ All NPCs          ║
║ Syntax       ║ callsub(L_Name)   ║ callfunc("Name")  ║
║ Definition   ║ Label: L_Name     ║ function script   ║
╚══════════════╩═══════════════════╩═══════════════════╝
```

---

## 📊 Basic Syntax

### Define Global Function

```javascript
//═══════════════════════════════════════════════════════════
// File: functions/utils.txt
//═══════════════════════════════════════════════════════════

function	script	MyFunction	{
	// Function code
	return value;  // Optional
}
```

### Call Function

```javascript
// From any NPC:
callfunc("MyFunction");

// With parameters:
callfunc("MyFunction", param1, param2);

// Capture return:
.@result = callfunc("MyFunction", 10, 20);
```

---

## 🎮 Example 1: Simple Function

```javascript
//═══════════════════════════════════════════════════════════
// File: npc/functions/math.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNCTION: ADD TWO NUMBERS
// ═══════════════════════════════════════════════════════════
function	script	Add	{
	.@a = getarg(0);
	.@b = getarg(1);
	
	return .@a + .@b;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: MULTIPLY
// ═══════════════════════════════════════════════════════════
function	script	Multiply	{
	.@a = getarg(0);
	.@b = getarg(1);
	
	return .@a * .@b;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: POWER
// ═══════════════════════════════════════════════════════════
function	script	Power	{
	.@base = getarg(0);
	.@exp = getarg(1);
	
	.@result = 1;
	for (.@i = 0; .@i < .@exp; .@i++) {
		.@result *= .@base;
	}
	
	return .@result;
}

//═══════════════════════════════════════════════════════════
// File: npc/npcs/calculator.txt
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Calculator	4_M_SAGE_C	{
	
	mes "[Calculator]";
	mes "Testing global functions!";
	next;
	
	// ══════════════════════════════════════════════════════
	// USE FUNCTIONS
	// ══════════════════════════════════════════════════════
	
	.@sum = callfunc("Add", 10, 20);
	mes "[Calculator]";
	mes "10 + 20 = ^00FF00" + .@sum + "^000000";
	next;
	
	.@mult = callfunc("Multiply", 5, 7);
	mes "[Calculator]";
	mes "5 × 7 = ^00FF00" + .@mult + "^000000";
	next;
	
	.@pow = callfunc("Power", 2, 10);
	mes "[Calculator]";
	mes "2^10 = ^00FF00" + .@pow + "^000000";
	
	close;
}
```

**Flow:**

```
NPC: Calculator
     ↓
callfunc("Add", 10, 20)
     ↓
     └─→ functions/math.txt
         └─→ function Add
             ├─ getarg(0) = 10
             ├─ getarg(1) = 20
             └─ return 30
     ↓
.@sum = 30
```

---

## 🔢 Example 2: Validation Library

```javascript
//═══════════════════════════════════════════════════════════
// File: npc/functions/validation.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNCTION: VALIDATE LEVEL
// Returns: 1 (valid) or 0 (invalid)
// ═══════════════════════════════════════════════════════════
function	script	ValidateLevel	{
	.@min_level = getarg(0);
	.@show_error = getarg(1, 1);  // Default: 1 (show)
	
	if (BaseLevel < .@min_level) {
		if (.@show_error) {
			mes "^FF0000Insufficient level!^000000";
			mes "Minimum: " + .@min_level;
			mes "Your level: " + BaseLevel;
		}
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: VALIDATE ZENY
// ═══════════════════════════════════════════════════════════
function	script	ValidateZeny	{
	.@min_zeny = getarg(0);
	.@show_error = getarg(1, 1);
	
	if (Zeny < .@min_zeny) {
		if (.@show_error) {
			mes "^FF0000Insufficient Zeny!^000000";
			mes "Minimum: " + .@min_zeny + "z";
			mes "You have: " + Zeny + "z";
		}
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: VALIDATE ITEM
// ═══════════════════════════════════════════════════════════
function	script	ValidateItem	{
	.@item_id = getarg(0);
	.@quantity = getarg(1);
	.@show_error = getarg(2, 1);
	
	.@has = countitem(.@item_id);
	
	if (.@has < .@quantity) {
		if (.@show_error) {
			.@name$ = getitemname(.@item_id);
			mes "^FF0000Insufficient item!^000000";
			mes "Need: " + .@quantity + "x " + .@name$;
			mes "You have: " + .@has + "x";
		}
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: VALIDATE PARTY
// ═══════════════════════════════════════════════════════════
function	script	ValidateParty	{
	.@show_error = getarg(0, 1);
	
	if (getcharid(1) == 0) {
		if (.@show_error) {
			mes "^FF0000You need to be in party!^000000";
		}
		return 0;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: VALIDATE GUILD
// ═══════════════════════════════════════════════════════════
function	script	ValidateGuild	{
	.@show_error = getarg(0, 1);
	
	if (getcharid(2) == 0) {
		if (.@show_error) {
			mes "^FF0000You need to be in guild!^000000";
		}
		return 0;
	}
	
	return 1;
}

//═══════════════════════════════════════════════════════════
// File: npc/npcs/epic_quest.txt
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Epic Quest	4_M_SAGE_A	{
	
	mes "[Epic Quest]";
	mes "Quest: ^FFD700The Crystal Legend^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// VALIDATIONS (USING LIBRARY)
	// ══════════════════════════════════════════════════════
	
	mes "[Epic Quest]";
	mes "Checking requirements...";
	next;
	
	// Level 80+
	if (!callfunc("ValidateLevel", 80)) {
		close;
	}
	
	// 50,000 Zeny
	if (!callfunc("ValidateZeny", 50000)) {
		close;
	}
	
	// 10 Red Potions
	if (!callfunc("ValidateItem", 501, 10)) {
		close;
	}
	
	// Be in party
	if (!callfunc("ValidateParty")) {
		close;
	}
	
	// ══════════════════════════════════════════════════════
	// ALL VALIDATIONS PASSED
	// ══════════════════════════════════════════════════════
	
	emotion e_no1;
	
	mes "[Epic Quest]";
	mes "^00FF00All requirements met!^000000";
	mes "You can start the quest!";
	
	close;
}

//═══════════════════════════════════════════════════════════
// Another NPC using same functions!
//═══════════════════════════════════════════════════════════

alberta,100,100,4	script	Premium Shop	4_M_01	{
	
	mes "[Premium Shop]";
	mes "VIP members only!";
	next;
	
	// Same functions, different NPC!
	if (!callfunc("ValidateLevel", 50)) close;
	if (!callfunc("ValidateGuild")) close;
	
	mes "[Premium Shop]";
	mes "^00FF00Welcome to Premium Shop!^000000";
	
	close;
}
```

**Reusability:**

```
functions/validation.txt
├─→ epic_quest.txt (uses 4 functions)
└─→ premium_shop.txt (uses 2 functions)

1 library → N NPCs!
```

---

## 🎯 Example 3: Formatting System

```javascript
//═══════════════════════════════════════════════════════════
// File: npc/functions/formatting.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNCTION: FORMAT NUMBER WITH THOUSANDS SEPARATOR
// 1000000 → "1,000,000"
// ═══════════════════════════════════════════════════════════
function	script	FormatNumber	{
	.@num = getarg(0);
	.@str$ = "" + .@num;
	.@len = getstrlen(.@str$);
	.@result$ = "";
	
	for (.@i = 0; .@i < .@len; .@i++) {
		.@pos = .@len - .@i - 1;
		.@char$ = charat(.@str$, .@pos);
		
		if (.@i > 0 && .@i % 3 == 0) {
			.@result$ = "," + .@result$;
		}
		
		.@result$ = .@char$ + .@result$;
	}
	
	return .@result$;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: FORMAT ZENY
// 50000 → "50,000z"
// ═══════════════════════════════════════════════════════════
function	script	FormatZeny	{
	.@zeny = getarg(0);
	.@formatted$ = callfunc("FormatNumber", .@zeny);
	return .@formatted$ + "z";
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: PROGRESS BAR
// (50, 100) → "[████████▒▒] 50%"
// ═══════════════════════════════════════════════════════════
function	script	ProgressBar	{
	.@current = getarg(0);
	.@maximum = getarg(1);
	.@size = getarg(2, 10);  // Default: 10 chars
	
	.@percent = (.@current * 100) / .@maximum;
	.@filled = (.@current * .@size) / .@maximum;
	
	.@bar$ = "[";
	
	for (.@i = 0; .@i < .@size; .@i++) {
		if (.@i < .@filled) {
			.@bar$ += "█";
		} else {
			.@bar$ += "▒";
		}
	}
	
	.@bar$ += "] " + .@percent + "%";
	
	return .@bar$;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: ELAPSED TIME
// 3661 seconds → "1h 1m 1s"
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
	
	return .@result$;
}

//═══════════════════════════════════════════════════════════
// File: npc/npcs/player_info.txt
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Player Info	4_M_SAGE_B	{
	
	mes "[Player Info]";
	mes "^FFD700═══ YOUR INFORMATION ═══^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// USE FORMATTING FUNCTIONS
	// ══════════════════════════════════════════════════════
	
	mes "[Player Info]";
	mes "^00FF00Name:^000000 " + strcharinfo(0);
	mes " ";
	
	// Formatted zeny
	.@zeny$ = callfunc("FormatZeny", Zeny);
	mes "^FFD700Zeny:^000000 " + .@zeny$;
	mes " ";
	
	// EXP with bar
	.@exp_base = callfunc("FormatNumber", BaseExp);
	.@exp_needed = callfunc("FormatNumber", NextBaseExp);
	.@bar$ = callfunc("ProgressBar", BaseExp, NextBaseExp);
	
	mes "^0000FFEXP Base:^000000";
	mes .@exp_base + " / " + .@exp_needed;
	mes .@bar$;
	mes " ";
	
	// Online time
	.@time_online = getarg(3);  // Seconds online
	.@time$ = callfunc("FormatTime", .@time_online);
	mes "^00FF00Online:^000000 " + .@time$;
	
	close;
}
```

**Result:**

```
═══ YOUR INFORMATION ═══

Name: PlayerName

Zeny: 1,234,567z

EXP Base:
450,000 / 1,000,000
[████▒▒▒▒▒▒] 45%

Online: 2h 15m 30s
```

---

## 🔄 Example 4: Centralized Log System

```javascript
//═══════════════════════════════════════════════════════════
// File: npc/functions/log.txt
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// FUNCTION: GENERAL LOG
// ═══════════════════════════════════════════════════════════
function	script	Log	{
	.@type$ = getarg(0);     // "INFO", "WARN", "ERROR"
	.@system$ = getarg(1);   // "Quest", "Shop", etc
	.@msg$ = getarg(2);      // Message
	
	.@timestamp$ = callfunc("GetTimestamp");
	.@player$ = strcharinfo(0);
	
	// Format: [TIMESTAMP] [TYPE] [SYSTEM] Player: Message
	.@log$ = "[" + .@timestamp$ + "] [" + .@type$ + "] [" + .@system$ + "] " + .@player$ + ": " + .@msg$;
	
	// Save to file
	logmes .@log$;
	
	// Debug (optional)
	if ($debug_mode) {
		announce .@log$, bc_self;
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// FUNCTION: TIMESTAMP
// ═══════════════════════════════════════════════════════════
function	script	GetTimestamp	{
	.@year = gettime(7);
	.@month = gettime(6);
	.@day = gettime(5);
	.@hour = gettime(3);
	.@min = gettime(2);
	.@sec = gettime(1);
	
	// Format: YYYY-MM-DD HH:MM:SS
	return .@year + "-" + 
	       ((.@month < 10) ? "0" : "") + .@month + "-" +
	       ((.@day < 10) ? "0" : "") + .@day + " " +
	       ((.@hour < 10) ? "0" : "") + .@hour + ":" +
	       ((.@min < 10) ? "0" : "") + .@min + ":" +
	       ((.@sec < 10) ? "0" : "") + .@sec;
}

//═══════════════════════════════════════════════════════════
// Usage in NPCs
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Shop Logger	4_M_01	{
	
	mes "[Shop]";
	mes "Buy Red Potion for 500z?";
	next;
	
	if (select("Yes:No") == 2) {
		callfunc("Log", "INFO", "Shop", "Cancelled purchase");
		close;
	}
	
	if (Zeny < 500) {
		callfunc("Log", "WARN", "Shop", "Insufficient Zeny for Red Potion");
		mes "[Shop]";
		mes "^FF0000Insufficient Zeny!^000000";
		close;
	}
	
	Zeny -= 500;
	getitem 501, 1;
	
	callfunc("Log", "INFO", "Shop", "Bought Red Potion for 500z");
	
	mes "[Shop]";
	mes "^00FF00Purchase complete!^000000";
	close;
}
```

**Generated Log:**

```
[2025-12-27 15:30:45] [INFO] [Shop] PlayerName: Bought Red Potion for 500z
[2025-12-27 15:31:12] [WARN] [Shop] OtherPlayer: Insufficient Zeny for Red Potion
[2025-12-27 15:32:05] [INFO] [Shop] PlayerName: Cancelled purchase
```

---

## 📚 Best Practices

### ✅ Do

```
✅ Group functions by category (utils, validation, formatting)
✅ Descriptive name (ValidateLevel, not VL)
✅ Document parameters
✅ Use getarg() with default values
✅ Return useful values
✅ Test in isolation
✅ Version your libraries
```

### ❌ Avoid

```
❌ Too complex functions (break into smaller)
❌ Functions that do multiple things
❌ Circular dependencies
❌ Modifying global variables unnecessarily
❌ Too specific functions
❌ Code duplication
```

---

## 📚 Summary

You learned:

✅ **callfunc** - Global functions  
✅ **function script** - Define functions  
✅ **Shared library** - Maximum reusability  
✅ **callsub vs callfunc** - Differences and uses  
✅ **Modularity** - Organized code  
✅ **Default parameters** - getarg(N, default)  
✅ **return** - Return values  
✅ **Best practices** - Organization and documentation  

### Mastery Checklist

- [ ] Understand difference callfunc vs callsub?
- [ ] Create reusable global functions?
- [ ] Use getarg() with defaults?
- [ ] Return appropriate values?
- [ ] Organize functions in libraries?
- [ ] Document parameters and returns?
- [ ] Test functions in isolation?

### Recommended File Structure

```
npc/
├─ functions/
│  ├─ validation.txt     (ValidateLevel, ValidateZeny, etc)
│  ├─ math.txt           (Add, Multiply, etc)
│  ├─ formatting.txt     (FormatNumber, ProgressBar, etc)
│  ├─ log.txt            (Log, GetTimestamp, etc)
│  └─ utils.txt          (General functions)
│
└─ npcs/
   ├─ prontera/
   ├─ alberta/
   └─ ...
```

### Function Template

```javascript
// ═══════════════════════════════════════════════════════════
// FUNCTION: FunctionName
// 
// Description: What the function does
//
// Parameters:
//   0: type - description
//   1: type - description (optional, default: X)
//
// Return: type - description
// ═══════════════════════════════════════════════════════════
function	script	FunctionName	{
	.@param1 = getarg(0);
	.@param2 = getarg(1, default_value);
	
	// Logic
	
	return result;
}
```

---

**[→ Next Lesson: Variable Scope](lesson-14-variable-scope.md)**

[← Previous Lesson](lesson-12-callsub.md) | [Back to Module](README.md)
