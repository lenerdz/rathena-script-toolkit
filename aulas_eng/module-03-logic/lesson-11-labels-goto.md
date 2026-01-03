# Lesson 11: Labels and goto - Direct Flow Control

## 🎯 Lesson Objective

Master the use of labels and goto for direct flow control, understand when to use (and when NOT to use), implement state machines, complex menu systems and non-linear flows in rAthena scripts.

**Estimated duration:** 2h  
**Level:** Intermediate/Advanced  
**Prerequisite:** Lessons 01-10

---

## 📖 What Are Labels and goto?

**Labels** are **markers** in code. **goto** is a command that **jumps directly** to a label!

### Real World Analogy

```
"CHOOSE YOUR ADVENTURE" BOOK:

Normal (sequential):    With goto (non-linear):
═══════════════════     ═══════════════════════

Page 1                  Page 1
Page 2                  "Open door? → Page 15"
Page 3                  "Run away? → Page 42"
Page 4                  
...                     You choose and JUMP
Page 100                directly to another page!
                         
Linear reading          Non-linear reading
```

**goto** = "Jump to this point in code!"

---

## 💡 Basic Syntax

### Define a Label

```javascript
L_LabelName:
    // Code here
```

**Rules:**
- Starts with letter or `_`
- Can have numbers (L_Label1, L_Label2)
- Ends with `:` (colon)
- Convention: Prefix `L_` for labels

### Jump to a Label

```javascript
goto L_LabelName;
```

### Simple Example

```javascript
prontera,150,150,4	script	goto Example	4_M_SAGE_C	{
	
	mes "[Example]";
	mes "Script start";
	next;
	
	// Jump to L_Final
	goto L_Final;
	
	// This code NEVER executes!
	mes "[Example]";
	mes "This message doesn't appear!";
	next;
	
L_Final:
	mes "[Example]";
	mes "Jumped straight here!";
	close;
}
```

**Flow:**

```
START
  ↓
"Start"
  ↓
goto L_Final ───────┐
  ↓ (jumps)         │
CODE                │
IGNORED             │
  ↓                 │
L_Final: ←──────────┘
  ↓
"Jumped straight"
  ↓
CLOSE
```

---

## 📊 Example 1: Menu with Labels

```javascript
//═══════════════════════════════════════════════════════════
// SIMPLE MENU WITH LABELS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Menu NPC	4_M_BARBER	{
	
L_Menu:
	mes "[Menu NPC]";
	mes "Choose an option:";
	next;
	
	switch(select("View Info:Buy:Sell:Exit")) {
		case 1: goto L_Info;
		case 2: goto L_Buy;
		case 3: goto L_Sell;
		case 4: goto L_Exit;
	}

L_Info:
	mes "[Menu NPC]";
	mes "Shop information!";
	mes "We sell everything!";
	next;
	goto L_Menu;  // ← Back to menu

L_Buy:
	mes "[Menu NPC]";
	mes "Purchase system!";
	mes " ";
	mes "Zeny: ^00FF00" + Zeny + "z^000000";
	next;
	goto L_Menu;  // ← Back to menu

L_Sell:
	mes "[Menu NPC]";
	mes "Selling system!";
	mes "Bring your items!";
	next;
	goto L_Menu;  // ← Back to menu

L_Exit:
	mes "[Menu NPC]";
	mes "See you later!";
	close;
}
```

**Flow Visualization:**

```
      L_Menu
         ↓
    ┌────┴────┐
    │ SELECT  │
    └┬──┬──┬──┬┘
     │  │  │  └─────→ L_Exit → CLOSE
     │  │  └────────→ L_Sell
     │  └───────────→ L_Buy      ↓
     └──────────────→ L_Info     │
                      ↓  ↓  ↓    │
                      └──┴──┴────┘
                    (all return)
```

---

## 🎮 Example 2: State Machine

```javascript
//═══════════════════════════════════════════════════════════
// QUEST WITH MULTIPLE STATES
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Quest Master	4_M_SAGE_A	{
	
	// ══════════════════════════════════════════════════════
	// ROUTING BY STATE
	// ══════════════════════════════════════════════════════
	
	switch(#quest_state) {
		case 0: goto L_Start;
		case 1: goto L_Collecting;
		case 2: goto L_Delivering;
		case 3: goto L_Reward;
		case 4: goto L_Complete;
		default: goto L_Error;
	}

L_Start:
	// ═══════════════════════════════════════════════════════
	// STATE 0: QUEST NOT STARTED
	// ═══════════════════════════════════════════════════════
	
	mes "[Quest Master]";
	mes "I need your help!";
	mes "Collect ^00FF0010 Red Potions^000000 for me!";
	next;
	
	if (select("Accept:Refuse") == 2) {
		mes "[Quest Master]";
		mes "Too bad...";
		close;
	}
	
	#quest_state = 1;
	mes "[Quest Master]";
	mes "Great! Come back when you have them!";
	close;

L_Collecting:
	// ═══════════════════════════════════════════════════════
	// STATE 1: COLLECTING ITEMS
	// ═══════════════════════════════════════════════════════
	
	.@has = countitem(501);
	
	mes "[Quest Master]";
	mes "Progress: ^00FF00" + .@has + "/10^000000 Red Potions";
	next;
	
	if (.@has < 10) {
		mes "[Quest Master]";
		mes "Keep collecting!";
		close;
	}
	
	mes "[Quest Master]";
	mes "You got them!";
	mes "Want to deliver now?";
	next;
	
	if (select("Deliver:Not yet") == 2) {
		mes "[Quest Master]";
		mes "Ok, come back when ready!";
		close;
	}
	
	// Advance to delivery
	goto L_Delivering;

L_Delivering:
	// ═══════════════════════════════════════════════════════
	// STATE 2: DELIVERING ITEMS
	// ═══════════════════════════════════════════════════════
	
	if (countitem(501) < 10) {
		mes "[Quest Master]";
		mes "^FF0000You don't have the items!^000000";
		#quest_state = 1;  // Back to collecting
		close;
	}
	
	delitem 501, 10;
	#quest_state = 3;
	
	mes "[Quest Master]";
	mes "Perfect!";
	mes "Here's your reward!";
	next;
	
	// Continue to reward
	goto L_Reward;

L_Reward:
	// ═══════════════════════════════════════════════════════
	// STATE 3: GIVING REWARD
	// ═══════════════════════════════════════════════════════
	
	getitem 512, 5;  // 5 Apples
	Zeny += 10000;
	getexp 5000, 0;
	
	#quest_state = 4;
	
	emotion e_no1;
	
	mes "[Quest Master]";
	mes "^00FF00Rewards:^000000";
	mes "- 5 Apples";
	mes "- 10,000 Zeny";
	mes "- 5,000 EXP";
	next;
	
	// Continue to complete
	goto L_Complete;

L_Complete:
	// ═══════════════════════════════════════════════════════
	// STATE 4: QUEST COMPLETE
	// ═══════════════════════════════════════════════════════
	
	mes "[Quest Master]";
	mes "Thank you again for your help!";
	mes " ";
	mes "^FFD700[Quest Complete]^000000";
	close;

L_Error:
	// ═══════════════════════════════════════════════════════
	// INVALID STATE
	// ═══════════════════════════════════════════════════════
	
	mes "[Quest Master]";
	mes "^FF0000ERROR: Invalid state!^000000";
	mes "Contact a GM.";
	mes "Current state: " + #quest_state;
	close;
}
```

**State Diagram:**

```
┌─────────────┐
│  L_Start    │ State 0
│   (Quest    │
│ not start.) │
└──────┬──────┘
       │ Accept
       ↓
┌─────────────┐
│L_Collecting │ State 1
│  (Collect   │
│   items)    │
└──────┬──────┘
       │ 10 items
       ↓
┌─────────────┐
│L_Delivering │ State 2
│ (Deliver    │
│   items)    │
└──────┬──────┘
       │ Delivered
       ↓
┌─────────────┐
│  L_Reward   │ State 3
│   (Give     │
│  rewards)   │
└──────┬──────┘
       │ Given
       ↓
┌─────────────┐
│ L_Complete  │ State 4
│   (Quest    │
│  complete)  │
└─────────────┘
```

---

## 🔄 Example 3: Loop with Labels

```javascript
//═══════════════════════════════════════════════════════════
// LOOP USING GOTO (Alternative to while)
//═══════════════════════════════════════════════════════════

prontera,160,160,4	script	Counter	4_M_SAGE_B	{
	
	mes "[Counter]";
	mes "I'll count to 5 using goto!";
	next;
	
	.@count = 1;

L_Loop:
	mes "[Counter]";
	mes "Count: ^00FF00" + .@count + "^000000";
	next;
	
	.@count++;
	
	// Loop condition
	if (.@count <= 5) {
		goto L_Loop;  // ← Back to start
	}
	
	mes "[Counter]";
	mes "^FFD700Count complete!^000000";
	close;
}
```

**Equivalent with while:**

```javascript
.@count = 1;
while (.@count <= 5) {
	mes "[Counter]";
	mes "Count: ^00FF00" + .@count + "^000000";
	next;
	.@count++;
}
```

---

## ⚠️ When NOT to Use goto

### 1. Spaghetti Code

```javascript
// ❌ VERY BAD - Impossible to understand!
goto L_A;

L_B:
	mes "B";
	goto L_D;

L_A:
	mes "A";
	goto L_C;

L_D:
	mes "D";
	goto L_End;

L_C:
	mes "C";
	goto L_B;

L_End:
	close;

// Execution order: A → C → B → D → End
// TOO CONFUSING!
```

### 2. When Loop Solves It

```javascript
// ❌ BAD - unnecessary goto
.@i = 0;
L_Loop:
	mes .@i;
	.@i++;
	if (.@i < 10) goto L_Loop;

// ✅ GOOD - Use loop!
for (.@i = 0; .@i < 10; .@i++) {
	mes .@i;
}
```

### 3. Jumping Backward Without Control

```javascript
// ❌ DANGER - Infinite loop!
L_Start:
	mes "Will execute infinitely!";
	goto L_Start;  // ← NEVER STOPS!
```

---

## ✅ When to Use goto

### 1. State Machines

```
✅ Quest with multiple states
✅ Progression system
✅ Complex non-linear flows
```

### 2. Hierarchical Menus

```
✅ Main menu → Submenus
✅ "Back to previous menu"
✅ Complex navigation
```

### 3. Error Handling

```
✅ goto L_Error when detecting problem
✅ Centralize error messages
✅ Cleanup before exit
```

### 4. Early Exit from Multiple Levels

```
✅ Exit nested loops
✅ Skip validations after error
✅ Go straight to end
```

---

## 🎯 Example 4: Complex Navigation System

```javascript
//═══════════════════════════════════════════════════════════
// SHOP SYSTEM WITH COMPLETE NAVIGATION
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Super Shop	4_M_01	{

L_MainMenu:
	// ═══════════════════════════════════════════════════════
	// MAIN MENU
	// ═══════════════════════════════════════════════════════
	
	mes "[Super Shop]";
	mes "^FFD700═══ MAIN MENU ═══^000000";
	mes " ";
	mes "Zeny: ^00FF00" + Zeny + "z^000000";
	next;
	
	switch(select("Weapons:Armors:Consumables:Sell:Exit")) {
		case 1: goto L_Weapons;
		case 2: goto L_Armors;
		case 3: goto L_Consumables;
		case 4: goto L_Sell;
		case 5: goto L_Exit;
	}

L_Weapons:
	// ═══════════════════════════════════════════════════════
	// CATEGORY: WEAPONS
	// ═══════════════════════════════════════════════════════
	
	mes "[Super Shop]";
	mes "^FF0000═══ WEAPONS ═══^000000";
	next;
	
	switch(select("Swords:Spears:Bows:Back")) {
		case 1: goto L_Weapons_Swords;
		case 2: goto L_Weapons_Spears;
		case 3: goto L_Weapons_Bows;
		case 4: goto L_MainMenu;
	}

L_Weapons_Swords:
	mes "[Super Shop]";
	mes "^0000FF═══ SWORDS ═══^000000";
	mes " ";
	mes "1. Knife - 300z";
	mes "2. Cutter - 1,500z";
	mes "3. Sword - 5,000z";
	next;
	
	.@opt = select("Knife:Cutter:Sword:Back");
	
	if (.@opt == 4) goto L_Weapons;
	
	// Array with IDs and prices
	setarray .@ids[0], 1201, 1202, 1203;
	setarray .@price[0], 300, 1500, 5000;
	
	.@item = .@ids[.@opt - 1];
	.@cost = .@price[.@opt - 1];
	
	goto L_Buy;

L_Weapons_Spears:
	mes "[Super Shop]";
	mes "^0000FF═══ SPEARS ═══^000000";
	mes " ";
	mes "1. Spear - 1,000z";
	mes "2. Pike - 3,500z";
	next;
	
	.@opt = select("Spear:Pike:Back");
	
	if (.@opt == 3) goto L_Weapons;
	
	setarray .@ids[0], 1401, 1402;
	setarray .@price[0], 1000, 3500;
	
	.@item = .@ids[.@opt - 1];
	.@cost = .@price[.@opt - 1];
	
	goto L_Buy;

L_Weapons_Bows:
	mes "[Super Shop]";
	mes "^0000FF═══ BOWS ═══^000000";
	mes " ";
	mes "1. Bow - 1,000z";
	mes "2. Crossbow - 3,000z";
	next;
	
	.@opt = select("Bow:Crossbow:Back");
	
	if (.@opt == 3) goto L_Weapons;
	
	setarray .@ids[0], 1701, 1702;
	setarray .@price[0], 1000, 3000;
	
	.@item = .@ids[.@opt - 1];
	.@cost = .@price[.@opt - 1];
	
	goto L_Buy;

L_Armors:
	mes "[Super Shop]";
	mes "Coming soon!";
	next;
	goto L_MainMenu;

L_Consumables:
	mes "[Super Shop]";
	mes "^00FF00═══ CONSUMABLES ═══^000000";
	mes " ";
	mes "1. Red Potion - 50z";
	mes "2. Orange Potion - 200z";
	mes "3. Yellow Potion - 500z";
	next;
	
	.@opt = select("Red Potion:Orange Potion:Yellow Potion:Back");
	
	if (.@opt == 4) goto L_MainMenu;
	
	setarray .@ids[0], 501, 502, 503;
	setarray .@price[0], 50, 200, 500;
	
	.@item = .@ids[.@opt - 1];
	.@cost = .@price[.@opt - 1];
	
	goto L_Buy;

L_Buy:
	// ═══════════════════════════════════════════════════════
	// PURCHASE LOGIC (CENTRALIZED)
	// ═══════════════════════════════════════════════════════
	
	.@name$ = getitemname(.@item);
	
	mes "[Super Shop]";
	mes "Buy ^00FF00" + .@name$ + "^000000?";
	mes "Price: ^FFD700" + .@cost + "z^000000";
	next;
	
	if (select("Yes:No") == 2) {
		mes "[Super Shop]";
		mes "Cancelled!";
		next;
		goto L_MainMenu;
	}
	
	if (Zeny < .@cost) {
		mes "[Super Shop]";
		mes "^FF0000Insufficient Zeny!^000000";
		next;
		goto L_MainMenu;
	}
	
	Zeny -= .@cost;
	getitem .@item, 1;
	
	emotion e_cash;
	
	mes "[Super Shop]";
	mes "^00FF00Purchase complete!^000000";
	mes " ";
	mes "Item: " + .@name$;
	mes "Paid: " + .@cost + "z";
	mes "Remaining: " + Zeny + "z";
	next;
	
	goto L_MainMenu;

L_Sell:
	mes "[Super Shop]";
	mes "Selling system coming soon!";
	next;
	goto L_MainMenu;

L_Exit:
	mes "[Super Shop]";
	mes "Come back soon!";
	close;
}
```

**Navigation Structure:**

```
L_MainMenu
├─ L_Weapons
│  ├─ L_Weapons_Swords → L_Buy
│  ├─ L_Weapons_Spears → L_Buy
│  └─ L_Weapons_Bows   → L_Buy
├─ L_Armors
├─ L_Consumables → L_Buy
├─ L_Sell
└─ L_Exit

L_Buy (centralized)
└─ Back to L_MainMenu
```

---

## 📚 Best Practices

### ✅ Do

```
✅ Use descriptive names (L_MainMenu)
✅ Comment each label's function
✅ Keep flow understandable
✅ Use for state machines
✅ Centralize similar logic (L_Buy)
✅ Always return to main menu
```

### ❌ Avoid

```
❌ Generic names (L_A, L_B, L_C)
❌ Many intertwined gotos
❌ Complex loops with goto
❌ Jumping into blocks
❌ goto without necessity
❌ Spaghetti code
```

---

## 📚 Summary

You learned:

✅ **Labels** - Markers in code  
✅ **goto** - Jump to label  
✅ **State machines** - Quest with states  
✅ **Complex navigation** - Hierarchical menus  
✅ **When to use** - States, menus, errors  
✅ **When NOT to use** - Spaghetti, simple loops  
✅ **Best practices** - Clear names, logical flow  
✅ **Centralization** - Shared logic  

### Mastery Checklist

- [ ] Understand difference between label and goto?
- [ ] Can create state machine?
- [ ] Use goto only when necessary?
- [ ] Avoid spaghetti code?
- [ ] Prefer loops to goto when possible?
- [ ] Name labels descriptively?
- [ ] Can debug flow with goto?

### Golden Rule

```
"goto is a tool, not a solution"

Use when:
├─ Simplifies complex code
├─ Improves readability
└─ No better alternative

Avoid when:
├─ Loop solves it
├─ if/else is sufficient
└─ Makes code confusing
```

### Templates

```javascript
// TEMPLATE: State Machine
switch(#state) {
	case 0: goto L_State0;
	case 1: goto L_State1;
	case 2: goto L_State2;
}

// TEMPLATE: Menu with return
L_Menu:
	switch(select("Op1:Op2:Exit")) {
		case 1: goto L_Op1;
		case 2: goto L_Op2;
		case 3: goto L_Exit;
	}

L_Op1:
	// Do something
	goto L_Menu;  // Return

L_Op2:
	// Do something
	goto L_Menu;  // Return

L_Exit:
	close;

// TEMPLATE: Centralize logic
L_ProcessItem:
	// Shared logic
	// Uses variables .@item, .@quantity
	goto L_MainMenu;
```

---

**[→ Next Lesson: callsub and Subroutines](lesson-12-callsub.md)**

[← Previous Lesson](lesson-10-loop-optimization.md) | [Back to Module](README.md)
