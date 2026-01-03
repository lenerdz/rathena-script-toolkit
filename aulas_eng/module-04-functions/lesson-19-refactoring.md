# Lesson 19: Refactoring - Improving Existing Code

## 🎯 Lesson Objective

Understand what refactoring is, identify code smells (signs of bad code), apply refactoring techniques, improve legacy code, transform bad code into good code, and perform safe refactoring without breaking functionality.

**Estimated duration:** 2h30  
**Level:** Advanced  
**Prerequisite:** Lessons 01-18

---

## 📖 What Is Refactoring?

**Refactoring** = Improving the internal structure of code WITHOUT changing its external behavior!

### Real World Analogy

```
HOUSE RENOVATION:

Without Refactoring:     With Refactoring:
════════════════        ═══════════════

Old house,              Same house,
messy,                  but:
hard maintenance        ├─ Organized
                        ├─ Clean
"If it works,           ├─ Easy maintenance
don't touch it!"        └─ Same function!

                        Works BETTER!
```

**Refactoring** = Deep cleaning of code while keeping everything working!

---

## 💡 Code Smells (Signs of Bad Code)

```javascript
//═══════════════════════════════════════════════════════════
// CODE SMELLS - WARNING SIGNS
//═══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════
// 1. DUPLICATION
// ══════════════════════════════════════════════════════

❌ SMELL:
// NPC 1
mes "Welcome to the server!";
mes "Rules: No botting";
mes "No spamming";

// NPC 2
mes "Welcome to the server!";
mes "Rules: No botting";
mes "No spamming";

// NPC 3... (10 times!)

// ══════════════════════════════════════════════════════
// 2. VERY LONG FUNCTION
// ══════════════════════════════════════════════════════

❌ SMELL:
function ProcessQuest {
	// 500 lines of code
	// Does EVERYTHING: validation, processing, UI, DB, etc
}

// ══════════════════════════════════════════════════════
// 3. TOO MANY PARAMETERS
// ══════════════════════════════════════════════════════

❌ SMELL:
function CreateItem {
	.@id = getarg(0);
	.@qty = getarg(1);
	.@refine = getarg(2);
	.@card1 = getarg(3);
	.@card2 = getarg(4);
	.@card3 = getarg(5);
	.@card4 = getarg(6);
	.@bound = getarg(7);
	.@unique_id = getarg(8);
	// 10+ parameters!
}

// ══════════════════════════════════════════════════════
// 4. BAD NAME
// ══════════════════════════════════════════════════════

❌ SMELL:
.@temp = 100;
.@x = doStuff();
.@asdf = process();

// ══════════════════════════════════════════════════════
// 5. COMMENT EXPLAINING COMPLEX CODE
// ══════════════════════════════════════════════════════

❌ SMELL:
// Calculate bonus based on level, job, stats...
.@bonus = ((BaseLevel * 10) + (JobLevel * 5) + 
          ((readparam(bStr) * 2) + (readparam(bInt) * 3)));

// If it needs a comment to understand,
// the code is too complex!
```

---

## 📊 Example 1: Refactor Duplication

```javascript
//═══════════════════════════════════════════════════════════
// BEFORE: DUPLICATED CODE
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	NPC 1	4_M_BARBER	{
	mes "[NPC 1]";
	mes "Welcome to the server!";
	mes " ";
	mes "^FFD700Rules:^000000";
	mes "1. No botting";
	mes "2. No spamming";
	mes "3. Respect other players";
	next;
	
	mes "[NPC 1]";
	mes "Breaking rules = ban!";
	close;
}

prontera,160,160,4	script	NPC 2	4_M_BARBER	{
	mes "[NPC 2]";
	mes "Welcome to the server!";
	mes " ";
	mes "^FFD700Rules:^000000";
	mes "1. No botting";
	mes "2. No spamming";
	mes "3. Respect other players";
	next;
	
	mes "[NPC 2]";
	mes "Breaking rules = ban!";
	close;
}

// ... 10 NPCs with IDENTICAL code!

//═══════════════════════════════════════════════════════════
// AFTER: REFACTORED (DRY)
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// SHARED FUNCTION
// ═══════════════════════════════════════════════════════════
function	script	ShowServerRules	{
	.@npc_name$ = getarg(0);
	
	mes "[" + .@npc_name$ + "]";
	mes "Welcome to the server!";
	mes " ";
	mes "^FFD700Rules:^000000";
	mes "1. No botting";
	mes "2. No spamming";
	mes "3. Respect other players";
	next;
	
	mes "[" + .@npc_name$ + "]";
	mes "Breaking rules = ban!";
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// NPCs USE THE FUNCTION
// ═══════════════════════════════════════════════════════════
prontera,150,150,4	script	NPC 1	4_M_BARBER	{
	callfunc("ShowServerRules", "NPC 1");
	close;
}

prontera,160,160,4	script	NPC 2	4_M_BARBER	{
	callfunc("ShowServerRules", "NPC 2");
	close;
}

// Now changing rules = change in 1 place only!
```

**Benefits:**
- ✅ Code in 1 place only
- ✅ Easy to modify
- ✅ Fewer bugs
- ✅ Simple maintenance

---

## 🎮 Example 2: Refactor Long Function

```javascript
//═══════════════════════════════════════════════════════════
// BEFORE: GIANT FUNCTION (500 lines)
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Quest NPC	4_M_SAGE_C	{
	
	// VALIDATION (50 lines)
	if (BaseLevel < 50) {
		mes "Level too low!";
		close;
	}
	
	if (Zeny < 10000) {
		mes "Insufficient Zeny!";
		close;
	}
	
	if (countitem(501) < 10) {
		mes "Missing items!";
		close;
	}
	
	// ... 40 lines of validation
	
	// PROCESSING (300 lines)
	.@bonus = 0;
	.@bonus += BaseLevel * 10;
	.@bonus += JobLevel * 5;
	
	// ... 290 lines of calculations
	
	// UI (100 lines)
	mes "[Quest NPC]";
	mes "Quest complete!";
	
	// ... 90 lines of dialogue
	
	// REWARD (50 lines)
	getitem 607, 1;
	Zeny += 50000;
	
	// ... 40 lines of rewards
	
	close;
}

//═══════════════════════════════════════════════════════════
// AFTER: REFACTORED INTO SMALLER FUNCTIONS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Quest NPC Refactored	4_M_SAGE_C	{
	
	// ══════════════════════════════════════════════════════
	// MAIN FUNCTION (ORCHESTRATION)
	// ══════════════════════════════════════════════════════
	
	// Validate
	if (!callsub(L_Validate)) {
		close;
	}
	
	// Process
	.@bonus = callsub(L_CalculateBonus);
	
	// Show UI
	callsub(L_ShowQuestComplete, .@bonus);
	
	// Give reward
	callsub(L_GiveReward, .@bonus);
	
	close;

L_Validate:
	// ══════════════════════════════════════════════════════
	// VALIDATION (SEPARATED)
	// ══════════════════════════════════════════════════════
	
	if (BaseLevel < 50) {
		mes "[Quest NPC]";
		mes "^FF0000Insufficient level!^000000";
		mes " ";
		mes "Required: Level 50";
		mes "Your level: " + BaseLevel;
		return 0;
	}
	
	if (Zeny < 10000) {
		mes "[Quest NPC]";
		mes "^FF0000Insufficient Zeny!^000000";
		mes " ";
		mes "Required: 10,000z";
		mes "You have: " + Zeny + "z";
		return 0;
	}
	
	if (countitem(501) < 10) {
		mes "[Quest NPC]";
		mes "^FF0000Insufficient items!^000000";
		mes " ";
		mes "Required: 10x Red Potion";
		mes "You have: " + countitem(501);
		return 0;
	}
	
	return 1;  // Validation OK

L_CalculateBonus:
	// ══════════════════════════════════════════════════════
	// BONUS CALCULATION (SEPARATED)
	// ══════════════════════════════════════════════════════
	
	.@bonus = 0;
	
	// Level bonus
	.@bonus += BaseLevel * 10;
	.@bonus += JobLevel * 5;
	
	// Stats bonus
	.@bonus += readparam(bStr) * 2;
	.@bonus += readparam(bInt) * 2;
	
	// Item bonus
	.@bonus += countitem(501) * 100;
	
	return .@bonus;

L_ShowQuestComplete:
	// ══════════════════════════════════════════════════════
	// UI (SEPARATED)
	// ══════════════════════════════════════════════════════
	
	.@bonus = getarg(0);
	
	mes "[Quest NPC]";
	mes "^00FF00╔═══════════════════════════╗^000000";
	mes "^00FF00║  QUEST COMPLETE!          ║^000000";
	mes "^00FF00╚═══════════════════════════╝^000000";
	mes " ";
	mes "Total bonus: ^FFD700" + .@bonus + "^000000";
	next;
	
	return 1;

L_GiveReward:
	// ══════════════════════════════════════════════════════
	// REWARD (SEPARATED)
	// ══════════════════════════════════════════════════════
	
	.@bonus = getarg(0);
	
	// Base reward
	getitem 607, 1;  // Yggdrasil Berry
	Zeny += 50000;
	
	// Bonus reward
	.@extra_zeny = .@bonus * 100;
	Zeny += .@extra_zeny;
	
	mes "[Quest NPC]";
	mes "^00FF00Rewards:^000000";
	mes "• 1x Yggdrasil Berry";
	mes "• " + (50000 + .@extra_zeny) + " Zeny";
	next;
	
	return 1;
}
```

**Benefits:**
- ✅ Main function readable (10 lines)
- ✅ Each function has 1 responsibility
- ✅ Easy to test each part
- ✅ Easy to modify
- ✅ Reusable

---

## 🔢 Example 3: Refactor Excessive Parameters

```javascript
//═══════════════════════════════════════════════════════════
// BEFORE: TOO MANY PARAMETERS
//═══════════════════════════════════════════════════════════

function	script	CreateEnhancedItem	{
	.@item_id = getarg(0);
	.@quantity = getarg(1);
	.@refine = getarg(2);
	.@card1 = getarg(3);
	.@card2 = getarg(4);
	.@card3 = getarg(5);
	.@card4 = getarg(6);
	.@bound = getarg(7);
	.@unique_id = getarg(8);
	.@expire_time = getarg(9);
	
	// ... process
	
	return 1;
}

// Usage: HORRIBLE!
callfunc("CreateEnhancedItem", 1201, 1, 10, 4001, 4002, 0, 0, 1, 12345, 0);
// Which parameter is which???

//═══════════════════════════════════════════════════════════
// AFTER: USE ARRAY OR GLOBAL VARIABLES
//═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// OPTION 1: BUILDER PATTERN (prepare data)
// ═══════════════════════════════════════════════════════════

function	script	PrepareItem	{
	// Clear previous state
	deletearray @item_data[0], 128;
	
	@item_data[0] = getarg(0);  // item_id
	@item_data[1] = getarg(1);  // quantity
	// Default values for the rest
	@item_data[2] = 0;  // refine
	@item_data[3] = 0;  // card1
	@item_data[4] = 0;  // card2
	@item_data[5] = 0;  // card3
	@item_data[6] = 0;  // card4
	@item_data[7] = 0;  // bound
	
	return 1;
}

function	script	SetItemRefine	{
	@item_data[2] = getarg(0);
	return 1;
}

function	script	SetItemCards	{
	@item_data[3] = getarg(0);
	@item_data[4] = getarg(1);
	@item_data[5] = getarg(2);
	@item_data[6] = getarg(3);
	return 1;
}

function	script	CreateItemFromData	{
	.@item_id = @item_data[0];
	.@quantity = @item_data[1];
	.@refine = @item_data[2];
	.@card1 = @item_data[3];
	.@card2 = @item_data[4];
	.@card3 = @item_data[5];
	.@card4 = @item_data[6];
	.@bound = @item_data[7];
	
	// Create item
	getitem2 .@item_id, .@quantity, 1, .@refine, 0,
	         .@card1, .@card2, .@card3, .@card4;
	
	if (.@bound) {
		// Apply bound
	}
	
	return 1;
}

// ═══════════════════════════════════════════════════════════
// USAGE: MUCH MORE READABLE!
// ═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Item Builder Demo	4_M_SAGE_A	{
	
	mes "[Item Builder]";
	mes "Create custom item!";
	next;
	
	// Prepare base item
	callfunc("PrepareItem", 1201, 1);  // Knife x1
	
	// Add refine
	callfunc("SetItemRefine", 10);  // +10
	
	// Add cards
	callfunc("SetItemCards", 4001, 4002, 0, 0);  // 2 cards
	
	// Create!
	if (callfunc("CreateItemFromData")) {
		mes "[Item Builder]";
		mes "^00FF00Item created successfully!^000000";
	}
	
	close;
}
```

**Benefits:**
- ✅ Readable
- ✅ Easy to add options
- ✅ Automatic default values
- ✅ Fewer errors

---

## 📚 Refactoring Techniques

```javascript
//═══════════════════════════════════════════════════════════
// REFACTORING TECHNIQUES
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Refactoring Guide	4_M_SAGE_B	{
	
	mes "[Refactoring Guide]";
	mes "^FFD700╔════════════════════════════╗^000000";
	mes "^FFD700║  REFACTORING TECHNIQUES    ║^000000";
	mes "^FFD700╚════════════════════════════╝^000000";
	next;
	
L_Menu:
	mes "[Refactoring Guide]";
	mes "Choose a technique:";
	next;
	
	switch(select("Extract Function:Rename Variable:Inline Temp:Replace Magic Number:Consolidate Conditional:Exit")) {
		case 1: callsub(L_ExtractFunction); break;
		case 2: callsub(L_Rename); break;
		case 3: callsub(L_InlineTemp); break;
		case 4: callsub(L_ReplaceMagic); break;
		case 5: callsub(L_Consolidate); break;
		case 6: close;
	}
	
	goto L_Menu;

L_ExtractFunction:
	mes "[Refactoring Guide]";
	mes "^FFD700EXTRACT FUNCTION^000000";
	mes " ";
	mes "When: Duplicated or long code";
	mes " ";
	mes "^FF0000BEFORE:^000000";
	mes "// Calculate damage";
	mes ".@dmg = (ATK * 2) - (DEF / 2);";
	mes "if (.@dmg < 1) .@dmg = 1;";
	mes " ";
	mes "// ... repeat 10 times";
	next;
	
	mes "[Refactoring Guide]";
	mes "^00FF00AFTER:^000000";
	mes " ";
	mes "function CalculateDamage {";
	mes "  .@atk = getarg(0);";
	mes "  .@def = getarg(1);";
	mes "  .@dmg = (.@atk * 2) - (.@def / 2);";
	mes "  return (.@dmg < 1) ? 1 : .@dmg;";
	mes "}";
	mes " ";
	mes "// Use:";
	mes ".@dmg = callfunc(\"CalculateDamage\", ATK, DEF);";
	
	next;
	return;

L_Rename:
	mes "[Refactoring Guide]";
	mes "^FFD700RENAME VARIABLE^000000";
	mes " ";
	mes "When: Name is not descriptive";
	mes " ";
	mes "^FF0000BEFORE:^000000";
	mes ".@x = 100;";
	mes ".@temp = .@x * 2;";
	mes ".@asdf = .@temp + 50;";
	next;
	
	mes "[Refactoring Guide]";
	mes "^00FF00AFTER:^000000";
	mes " ";
	mes ".@base_damage = 100;";
	mes ".@doubled_damage = .@base_damage * 2;";
	mes ".@final_damage = .@doubled_damage + 50;";
	mes " ";
	mes "Now it's OBVIOUS what each variable does!";
	
	next;
	return;

L_InlineTemp:
	mes "[Refactoring Guide]";
	mes "^FFD700INLINE TEMP^000000";
	mes " ";
	mes "When: Variable used only 1x";
	mes " ";
	mes "^FF0000BEFORE:^000000";
	mes ".@base = BaseLevel * 10;";
	mes ".@bonus = .@base;";
	mes "// .@base never used again";
	next;
	
	mes "[Refactoring Guide]";
	mes "^00FF00AFTER:^000000";
	mes " ";
	mes ".@bonus = BaseLevel * 10;";
	mes " ";
	mes "Fewer variables = cleaner code!";
	
	next;
	return;

L_ReplaceMagic:
	mes "[Refactoring Guide]";
	mes "^FFD700REPLACE MAGIC NUMBER^000000";
	mes " ";
	mes "When: Number without context";
	mes " ";
	mes "^FF0000BEFORE:^000000";
	mes "if (Zeny < 5000) {";
	mes "  mes \"Insufficient!\";";
	mes "}";
	next;
	
	mes "[Refactoring Guide]";
	mes "^00FF00AFTER:^000000";
	mes " ";
	mes ".@TELEPORT_COST = 5000;";
	mes "if (Zeny < .@TELEPORT_COST) {";
	mes "  mes \"Insufficient!\";";
	mes "}";
	mes " ";
	mes "Now we know 5000 is the teleport cost!";
	
	next;
	return;

L_Consolidate:
	mes "[Refactoring Guide]";
	mes "^FFD700CONSOLIDATE CONDITIONAL^000000";
	mes " ";
	mes "When: Multiple conditions with same action";
	mes " ";
	mes "^FF0000BEFORE:^000000";
	mes "if (BaseLevel < 50) return 0;";
	mes "if (Zeny < 1000) return 0;";
	mes "if (countitem(501) < 10) return 0;";
	next;
	
	mes "[Refactoring Guide]";
	mes "^00FF00AFTER:^000000";
	mes " ";
	mes "if (BaseLevel < 50 ||";
	mes "    Zeny < 1000 ||";
	mes "    countitem(501) < 10) {";
	mes "  return 0;";
	mes "}";
	mes " ";
	mes "More compact and easier to read!";
	
	next;
	return;
}
```

---

## 📚 Summary

You learned:

✅ **What is refactoring** - Improve without changing behavior  
✅ **Code smells** - Signs of bad code  
✅ **Extract Function** - Separate code into functions  
✅ **Rename** - Descriptive names  
✅ **Remove Duplication** - DRY  
✅ **Simplify Parameters** - Builder pattern  
✅ **Replace Magic Numbers** - Named constants  
✅ **Consolidate Conditional** - Combine conditions  

### Mastery Checklist

- [ ] Identify code smells?
- [ ] Refactor before it gets worse?
- [ ] Test after each refactoring?
- [ ] Small and frequent commits?
- [ ] Code is more readable after refactoring?
- [ ] Keep functionality intact?
- [ ] Apply appropriate techniques?

### Safe Refactoring Process

```
1. IDENTIFY code smell
   └─ Duplication? Long function? Bad name?

2. WRITE TESTS (if possible)
   └─ Ensure current behavior

3. REFACTOR IN SMALL STEPS
   └─ Change little at a time
   └─ Test after each change

4. VERIFY it works the same
   └─ Run tests
   └─ Test manually

5. COMMIT
   └─ Save progress

6. REPEAT until code is clean
```

### When to Refactor?

```
✓ Yes: When adding new feature (clean first)
✓ Yes: When fixing bug (improve around it)
✓ Yes: Code review detected smell
✓ Yes: Code is hard to understand

✗ No: Without tests (high risk)
✗ No: Tight deadline (do later)
✗ No: Code works and nobody touches it
✗ No: Complete refactoring at once (do incremental)
```

---

**[→ Next Lesson: Final Project](lesson-20-final-project.md)**

[← Previous Lesson](lesson-18-patterns.md) | [Back to Module](README.md)
