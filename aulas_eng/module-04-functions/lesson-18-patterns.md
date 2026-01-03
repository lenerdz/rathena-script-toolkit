# Lesson 18: Patterns and Best Practices - Professional Code

## 🎯 Lesson Objective

Learn applicable design patterns, implement universal best practices, create maintainable and scalable code, develop clean architecture, apply SOLID principles (adapted), and write code that other developers admire.

**Estimated duration:** 2h30  
**Level:** Advanced  
**Prerequisite:** Lessons 01-17

---

## 📖 What Are Patterns?

**Design Patterns** = Proven solutions to common programming problems!

### Real World Analogy

```
HOUSE CONSTRUCTION:

Without Pattern:         With Pattern:
════════════            ═══════════

Each house different    Standard blueprint
├─ Reinvent everything  ├─ Tested structure
├─ Unique errors        ├─ Solved problems
└─ Hard maintenance     └─ Easy to understand

Chaotic                 Professional!
```

**Patterns** = Recipes tested by thousands of developers!

---

## 💡 Fundamental Principles

```javascript
//═══════════════════════════════════════════════════════════
// FUNDAMENTAL PRINCIPLES
//═══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════
// 1. DRY - Don't Repeat Yourself
// ══════════════════════════════════════════════════════

❌ BAD: Duplicated code
mes "Welcome!";
mes "Choose an option:";
// ... in 10 different NPCs

✅ GOOD: Reusable function
function ShowWelcome {
	mes "Welcome!";
	mes "Choose an option:";
}

// ══════════════════════════════════════════════════════
// 2. KISS - Keep It Simple, Stupid
// ══════════════════════════════════════════════════════

❌ BAD: Unnecessary complexity
.@result = (.@x > 0) ? ((.@y > 0) ? 1 : 0) : 0;

✅ GOOD: Simple and clear
.@result = (.@x > 0 && .@y > 0) ? 1 : 0;

// ══════════════════════════════════════════════════════
// 3. YAGNI - You Aren't Gonna Need It
// ══════════════════════════════════════════════════════

❌ BAD: "Just in case" code
// Create 50 functions that MIGHT be useful

✅ GOOD: Create only what's needed
// Create when you need it

// ══════════════════════════════════════════════════════
// 4. SEPARATION OF CONCERNS
// ══════════════════════════════════════════════════════

❌ BAD: Everything together
// UI + logic + validation + DB in same place

✅ GOOD: Separated by responsibility
// UI in one place
// Logic in another
// Validation in another
```

---

## 📊 Pattern 1: Factory (Object Creator)

```javascript
//═══════════════════════════════════════════════════════════
// PATTERN: FACTORY
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// PROBLEM: Create different types of enemies
// ═══════════════════════════════════════════════════════════

// WITHOUT FACTORY (repetitive code)
if (.@type$ == "goblin") {
	.@hp = 100;
	.@atk = 10;
	.@def = 5;
}
else if (.@type$ == "orc") {
	.@hp = 200;
	.@atk = 20;
	.@def = 10;
}
// ... repeat for 50 types

// ═══════════════════════════════════════════════════════════
// WITH FACTORY (centralized and organized)
// ═══════════════════════════════════════════════════════════

function	script	CreateEnemy	{
	.@type$ = getarg(0);
	
	// Initialize arrays with data
	// (in practice, load from file/DB)
	
	// Goblin = index 0
	// Orc = index 1
	// Dragon = index 2
	
	setarray .enemy_name$[0], "Goblin", "Orc", "Dragon";
	setarray .enemy_hp[0], 100, 200, 500;
	setarray .enemy_atk[0], 10, 20, 50;
	setarray .enemy_def[0], 5, 10, 20;
	
	// Find index
	.@idx = -1;
	for (.@i = 0; .@i < 3; .@i++) {
		if (strcmp(.enemy_name$[.@i], .@type$) == 0) {
			.@idx = .@i;
			break;
		}
	}
	
	if (.@idx == -1) {
		debugmes "ERROR: Enemy type not found: " + .@type$;
		return 0;
	}
	
	// "Create" enemy (return index)
	// In real use, would save to variables
	@enemy_type = .@idx;
	@enemy_hp = .enemy_hp[.@idx];
	@enemy_atk = .enemy_atk[.@idx];
	@enemy_def = .enemy_def[.@idx];
	
	return 1;
}

prontera,150,150,4	script	Factory Demo	4_M_SAGE_C	{
	
	mes "[Factory Demo]";
	mes "Create enemy!";
	next;
	
	mes "[Factory Demo]";
	mes "Choose type:";
	next;
	
	switch(select("Goblin:Orc:Dragon")) {
		case 1: .@type$ = "Goblin"; break;
		case 2: .@type$ = "Orc"; break;
		case 3: .@type$ = "Dragon"; break;
	}
	
	// Use factory
	if (callfunc("CreateEnemy", .@type$)) {
		mes "[Factory Demo]";
		mes "^00FF00Enemy created!^000000";
		mes " ";
		mes "Type: ^FFD700" + .@type$ + "^000000";
		mes "HP: " + @enemy_hp;
		mes "ATK: " + @enemy_atk;
		mes "DEF: " + @enemy_def;
	}
	else {
		mes "[Factory Demo]";
		mes "^FF0000Error creating enemy!^000000";
	}
	
	close;
}
```

**Factory Benefits:**
- Centralizes creation
- Easy to add new types
- Data separated from logic
- Reusable

---

## 🎮 Pattern 2: Strategy (Interchangeable Behaviors)

```javascript
//═══════════════════════════════════════════════════════════
// PATTERN: STRATEGY
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// PROBLEM: Different attack strategies
// ═══════════════════════════════════════════════════════════

function	script	Attack	{
	.@strategy$ = getarg(0);  // "melee", "magic", "ranged"
	.@target_def = getarg(1);
	
	// Select strategy
	if (strcmp(.@strategy$, "melee") == 0) {
		.@base_dmg = readparam(bStr) * 2;
		.@dmg = .@base_dmg - (.@target_def / 2);
	}
	else if (strcmp(.@strategy$, "magic") == 0) {
		.@base_dmg = readparam(bInt) * 3;
		.@dmg = .@base_dmg - (.@target_def / 4);  // Ignores more DEF
	}
	else if (strcmp(.@strategy$, "ranged") == 0) {
		.@base_dmg = readparam(bDex) * 2;
		.@dmg = .@base_dmg - (.@target_def / 3);
	}
	else {
		.@dmg = 1;  // Default
	}
	
	// Ensure minimum
	if (.@dmg < 1) .@dmg = 1;
	
	return .@dmg;
}

prontera,155,155,4	script	Strategy Demo	4_M_SAGE_A	{
	
	mes "[Strategy Demo]";
	mes "Choose attack strategy:";
	next;
	
	switch(select("Melee (STR):Magic (INT):Ranged (DEX)")) {
		case 1: .@strategy$ = "melee"; break;
		case 2: .@strategy$ = "magic"; break;
		case 3: .@strategy$ = "ranged"; break;
	}
	
	.@target_def = 50;
	
	.@dmg = callfunc("Attack", .@strategy$, .@target_def);
	
	mes "[Strategy Demo]";
	mes "^FFD700Strategy: " + .@strategy$ + "^000000";
	mes " ";
	mes "Target DEF: " + .@target_def;
	mes "Damage dealt: ^FF0000" + .@dmg + "^000000";
	
	close;
}
```

**Strategy Benefits:**
- Easy to add new strategies
- Behavior selectable at runtime
- Code organized by strategy

---

## 🔢 Pattern 3: Singleton (Single Instance)

```javascript
//═══════════════════════════════════════════════════════════
// PATTERN: SINGLETON
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// PROBLEM: Ensure only ONE instance of something
// Example: Global configuration system
// ═══════════════════════════════════════════════════════════

-	script	ConfigSingleton	-1	{

OnInit:
	// Initialize ONLY once
	if ($config_initialized) {
		debugmes "ERROR: Config already initialized!";
		end;
	}
	
	$config_initialized = 1;
	
	// Load configurations
	$config_exp_rate = 100;
	$config_drop_rate = 100;
	$config_max_level = 200;
	$config_server_name$ = "My Server";
	
	announce "Config Singleton initialized!", bc_all;
	
	end;

// ═══════════════════════════════════════════════════════════
// GETTER: Safe access to configs
// ═══════════════════════════════════════════════════════════
function	script	GetConfig	{
	.@key$ = getarg(0);
	
	if (strcmp(.@key$, "exp_rate") == 0) {
		return $config_exp_rate;
	}
	else if (strcmp(.@key$, "drop_rate") == 0) {
		return $config_drop_rate;
	}
	else if (strcmp(.@key$, "max_level") == 0) {
		return $config_max_level;
	}
	
	return 0;
}

function	script	GetConfigString	{
	.@key$ = getarg(0);
	
	if (strcmp(.@key$, "server_name") == 0) {
		return $config_server_name$;
	}
	
	return "";
}

// ═══════════════════════════════════════════════════════════
// SETTER: Controlled modification
// ═══════════════════════════════════════════════════════════
function	script	SetConfig	{
	.@key$ = getarg(0);
	.@value = getarg(1);
	
	// Validate
	if (.@value < 0 || .@value > 1000) {
		debugmes "ERROR: Invalid config value: " + .@value;
		return 0;
	}
	
	// Apply
	if (strcmp(.@key$, "exp_rate") == 0) {
		$config_exp_rate = .@value;
		announce "EXP Rate changed to " + .@value + "%", bc_all;
	}
	else if (strcmp(.@key$, "drop_rate") == 0) {
		$config_drop_rate = .@value;
		announce "Drop Rate changed to " + .@value + "%", bc_all;
	}
	
	return 1;
}
}

prontera,160,160,4	script	Singleton Demo	4_M_SAGE_B	{
	
	mes "[Singleton Demo]";
	mes "Server configurations!";
	next;
	
	mes "[Singleton Demo]";
	mes "^FFD700Current Configurations:^000000";
	mes " ";
	mes "Server: ^00FF00" + callfunc("GetConfigString", "server_name") + "^000000";
	mes "EXP Rate: " + callfunc("GetConfig", "exp_rate") + "%";
	mes "Drop Rate: " + callfunc("GetConfig", "drop_rate") + "%";
	mes "Max Level: " + callfunc("GetConfig", "max_level");
	next;
	
	mes "[Singleton Demo]";
	mes "Change EXP Rate?";
	next;
	
	if (select("Yes:No") == 2) {
		close;
	}
	
	mes "[Singleton Demo]";
	mes "New value (0-1000):";
	next;
	
	input .@new_rate;
	
	if (callfunc("SetConfig", "exp_rate", .@new_rate)) {
		mes "[Singleton Demo]";
		mes "^00FF00✓ Configuration changed!^000000";
	}
	else {
		mes "[Singleton Demo]";
		mes "^FF0000✗ Invalid value!^000000";
	}
	
	close;
}
```

**Singleton Benefits:**
- Only one instance
- Controlled global access
- Consistent state
- Easy to modify without affecting code

---

## 📚 Universal Best Practices

```javascript
//═══════════════════════════════════════════════════════════
// BEST PRACTICES
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Best Practices	4_M_SAGE_C	{
	
	mes "[Best Practices]";
	mes "^FFD700╔════════════════════════════╗^000000";
	mes "^FFD700║   BEST PRACTICES           ║^000000";
	mes "^FFD700╚════════════════════════════╝^000000";
	next;
	
L_Menu:
	mes "[Best Practices]";
	mes "Choose a topic:";
	next;
	
	switch(select("Naming:Comments:Structure:Magic Numbers:Error Handling:Exit")) {
		case 1: callsub(L_Naming); break;
		case 2: callsub(L_Comments); break;
		case 3: callsub(L_Structure); break;
		case 4: callsub(L_MagicNumbers); break;
		case 5: callsub(L_ErrorHandling); break;
		case 6: close;
	}
	
	goto L_Menu;

L_Naming:
	// ══════════════════════════════════════════════════════
	// NAMING
	// ══════════════════════════════════════════════════════
	
	mes "[Best Practices]";
	mes "^FFD700NAMING^000000";
	mes " ";
	mes "^FF0000Bad:^000000";
	mes ".@x = 10;";
	mes ".@temp = calculateStuff();";
	mes ".@asdf = doSomething();";
	mes " ";
	mes "^00FF00Good:^000000";
	mes ".@player_level = 10;";
	mes ".@damage_multiplier = calculateDamage();";
	mes ".@quest_status = checkQuestProgress();";
	next;
	
	mes "[Best Practices]";
	mes "^FFD700RULES:^000000";
	mes " ";
	mes "1. Descriptive name";
	mes "   └─ Says WHAT it is";
	mes " ";
	mes "2. Avoid abbreviations";
	mes "   ├─ .@lvl → .@level";
	mes "   └─ .@dmg → .@damage";
	mes " ";
	mes "3. Use consistent convention";
	mes "   ├─ camelCase or";
	mes "   └─ snake_case";
	mes " ";
	mes "4. Booleans with is/has/can";
	mes "   ├─ .@is_complete";
	mes "   └─ .@has_permission";
	
	next;
	return;

L_Comments:
	// ══════════════════════════════════════════════════════
	// COMMENTS
	// ══════════════════════════════════════════════════════
	
	mes "[Best Practices]";
	mes "^FFD700COMMENTS^000000";
	mes " ";
	mes "^FF0000Bad - Obvious:^000000";
	mes ".@x = 10;  // Assign 10 to x";
	mes " ";
	mes "^00FF00Good - Explains WHY:^000000";
	mes ".@bonus = 10;  // Christmas event bonus";
	next;
	
	mes "[Best Practices]";
	mes "^FFD700WHEN TO COMMENT:^000000";
	mes " ";
	mes "✓ Complex logic";
	mes "✓ Mathematical formulas";
	mes "✓ Workarounds";
	mes "✓ TODOs";
	mes " ";
	mes "✗ Obvious code";
	mes "✗ Repeat what code says";
	next;
	
	mes "[Best Practices]";
	mes "^00FF00GOOD Example:^000000";
	mes " ";
	mes "// Damage formula inspired by DnD";
	mes "// d = (ATK * 2) - (DEF / 2) + random(0, STR)";
	mes ".@damage = (@atk * 2) - (@def / 2) + rand(readparam(bStr));";
	mes " ";
	mes "// TODO: Add critical chance";
	
	next;
	return;

L_Structure:
	// ══════════════════════════════════════════════════════
	// CODE STRUCTURE
	// ══════════════════════════════════════════════════════
	
	mes "[Best Practices]";
	mes "^FFD700STRUCTURE^000000";
	mes " ";
	mes "Organize code in logical blocks:";
	next;
	
	mes "[Best Practices]";
	mes "^00FF00Recommended Structure:^000000";
	mes " ";
	mes "1. Validation";
	mes "2. Processing";
	mes "3. Result";
	mes " ";
	mes "Example:";
	mes "// ═══ VALIDATION ═══";
	mes "if (!valid) return;";
	mes " ";
	mes "// ═══ PROCESS ═══";
	mes ".@result = process();";
	mes " ";
	mes "// ═══ RESULT ═══";
	mes "mes \"Result: \" + .@result;";
	
	next;
	return;

L_MagicNumbers:
	// ══════════════════════════════════════════════════════
	// MAGIC NUMBERS
	// ══════════════════════════════════════════════════════
	
	mes "[Best Practices]";
	mes "^FFD700MAGIC NUMBERS^000000";
	mes " ";
	mes "^FF0000Bad - Numbers without context:^000000";
	mes "if (Zeny < 5000) {";
	mes "  mes \"Insufficient Zeny!\";";
	mes "}";
	mes " ";
	mes "^00FF00Good - Named constants:^000000";
	mes ".@TELEPORT_COST = 5000;";
	mes "if (Zeny < .@TELEPORT_COST) {";
	mes "  mes \"Insufficient Zeny!\";";
	mes "}";
	next;
	
	mes "[Best Practices]";
	mes "^FFD700BENEFITS:^000000";
	mes " ";
	mes "1. Easy to understand";
	mes "2. Easy to modify";
	mes "3. Avoids typos";
	mes "4. Centralizes values";
	mes " ";
	mes "If you use a number 2+ times,";
	mes "create a constant!";
	
	next;
	return;

L_ErrorHandling:
	// ══════════════════════════════════════════════════════
	// ERROR HANDLING
	// ══════════════════════════════════════════════════════
	
	mes "[Best Practices]";
	mes "^FFD700ERROR HANDLING^000000";
	mes " ";
	mes "^FF0000Bad - Ignore errors:^000000";
	mes ".@result = riskyOperation();";
	mes "// Assume it worked";
	mes " ";
	mes "^00FF00Good - ALWAYS check:^000000";
	mes ".@result = riskyOperation();";
	mes "if (.@result == 0) {";
	mes "  mes \"^FF0000Error!^000000\";";
	mes "  close;";
	mes "}";
	next;
	
	mes "[Best Practices]";
	mes "^FFD700RULE:^000000";
	mes " ";
	mes "If something can fail,";
	mes "ALWAYS check the result!";
	mes " ";
	mes "Examples:";
	mes "• delitem → check return";
	mes "• Zeny -= → check if has";
	mes "• Array access → check bounds";
	
	next;
	return;
}
```

---

## 📚 Summary

You learned:

✅ **Principles** - DRY, KISS, YAGNI, Separation of Concerns  
✅ **Factory Pattern** - Centralized object creation  
✅ **Strategy Pattern** - Interchangeable behaviors  
✅ **Singleton Pattern** - Single global instance  
✅ **Naming** - Descriptive and consistent names  
✅ **Comments** - Explain WHY, not WHAT  
✅ **Structure** - Validation → Processing → Result  
✅ **Magic Numbers** - Use named constants  

### Mastery Checklist

- [ ] Code follows DRY (no duplication)?
- [ ] Naming is descriptive?
- [ ] Comments explain WHY?
- [ ] Structure is clear (validation, processing, result)?
- [ ] No magic numbers?
- [ ] Patterns applied where appropriate?
- [ ] Code is readable by other developers?

### Code Review Checklist

```
READABILITY:
□ Descriptive variable names?
□ Functions have single responsibility?
□ Comments where necessary?
□ Consistent indentation?

QUALITY:
□ No duplicated code (DRY)?
□ Input validation?
□ Error handling?
□ Edge cases covered?

PERFORMANCE:
□ Optimized loops?
□ No unnecessary calculations?
□ Cache where appropriate?

MAINTAINABILITY:
□ Easy to add features?
□ Easy to fix bugs?
□ Patterns applied?
□ Code testable?
```

### When to Apply Patterns?

```
✓ Yes: Common recurring problem
✓ Yes: Complex code needs structure
✓ Yes: Multiple similar behaviors
✓ Yes: Global state needs control

✗ No: Simple problem
✗ No: "Over-engineering"
✗ No: Pattern forces complex solution
✗ No: Just to look "professional"
```

---

**[→ Next Lesson: Refactoring](lesson-19-refactoring.md)**

[← Previous Lesson](lesson-17-performance.md) | [Back to Module](README.md)
