# Lesson 03: switch/case - Organized Multiple Options

## 🎯 Lesson Objective

Master the `switch/case` structure to handle multiple conditions in an organized and efficient way, understanding when to use switch instead of chained if/else, and how to implement clean menus and state systems.

**Estimated duration:** 1h 30min  
**Level:** Intermediate  
**Prerequisite:** Lessons 01-02

---

## 📖 What Is switch/case?

`switch/case` is a structure for testing **ONE variable** against **MULTIPLE possible values**. It's like an "options menu" in code!

### Real World Analogy

```
RESTAURANT WITH MENU:

Waiter: "Which dish do you want?"
You: "Dish number 3"

Waiter checks:
  Dish 1? No
  Dish 2? No
  Dish 3? YES! ← Executes this
  Dish 4? [doesn't test anymore]

vs.

if (dish == 1) { }
else if (dish == 2) { }
else if (dish == 3) { }  ← Tests 3 times!
else if (dish == 4) { }
```

**switch/case** = More organized and efficient for multiple options!

---

## 💡 switch/case Syntax

### Basic Structure

```javascript
switch (VARIABLE) {
	case VALUE1:
		// Code for value 1
		break;
	
	case VALUE2:
		// Code for value 2
		break;
	
	case VALUE3:
		// Code for value 3
		break;
	
	default:
		// Code if no case matches
		break;
}
```

### Components

```
switch (variable)  → Variable to test
case value:        → Compares variable == value
break;             → Exits switch (important!)
default:           → Default case (optional)
```

---

## ⚠️ The Importance of `break`

### WITH break (Correct)

```javascript
switch (.@option) {
	case 1:
		mes "Option 1";
		break;  // ← Stops here
	
	case 2:
		mes "Option 2";
		break;  // ← Stops here
}
```

### WITHOUT break (Fall-through - Beware!)

```javascript
switch (.@option) {
	case 1:
		mes "Option 1";
		// NO BREAK!
	
	case 2:
		mes "Option 2";  // ← Executes TOO!
		break;
}

// If choosing 1, shows "Option 1" AND "Option 2"!
```

**Visualization:**

```
WITH BREAK:              WITHOUT BREAK:
                        
case 1:                  case 1:
  Code 1                 Code 1
  break; ──→ END           ↓
                         case 2:
case 2:                    Code 2
  Code 2                   break; ──→ END
  break; ──→ END
```

---

## 📊 Example 1: Simple Menu

```javascript
prontera,150,150,4	script	Vendor	4_M_04	{
	
	mes "[Vendor]";
	mes "What do you want?";
	next;
	
	.@choice = select("Red Potion:Blue Potion:Yellow Potion:Exit");
	
	// ══════ SWITCH/CASE ══════
	switch (.@choice) {
		case 1:  // Red Potion
			mes "[Vendor]";
			mes "Red Potion costs 50z.";
			next;
			
			if (Zeny < 50) {
				mes "[Vendor]";
				mes "Insufficient money!";
				break;
			}
			
			Zeny -= 50;
			getitem 501, 1;
			
			mes "[Vendor]";
			mes "Thank you for your purchase!";
			break;
		
		case 2:  // Blue Potion
			mes "[Vendor]";
			mes "Blue Potion costs 150z.";
			next;
			
			if (Zeny < 150) {
				mes "[Vendor]";
				mes "Insufficient money!";
				break;
			}
			
			Zeny -= 150;
			getitem 505, 1;
			
			mes "[Vendor]";
			mes "Thank you for your purchase!";
			break;
		
		case 3:  // Yellow Potion
			mes "[Vendor]";
			mes "Yellow Potion costs 100z.";
			next;
			
			if (Zeny < 100) {
				mes "[Vendor]";
				mes "Insufficient money!";
				break;
			}
			
			Zeny -= 100;
			getitem 503, 1;
			
			mes "[Vendor]";
			mes "Thank you for your purchase!";
			break;
		
		case 4:  // Exit
			mes "[Vendor]";
			mes "Come back soon!";
			break;
		
		default:
			// Should never reach here
			mes "[ERROR]";
			mes "Invalid option!";
			break;
	}
	
	close;
}
```

---

## 🎮 Example 2: Quest State System

```javascript
//═══════════════════════════════════════════════════════════
// QUEST WITH STATES USING SWITCH/CASE
//═══════════════════════════════════════════════════════════

prontera,155,155,4	script	Quest Giver	4_F_SISTER	{
	
	// ══════════════════════════════════════════════════════
	// SWITCH BASED ON QUEST STATE
	// ══════════════════════════════════════════════════════
	
	switch (#quest_state) {
		case 0:  // ═══ NOT STARTED ═══
			mes "[Quest Giver]";
			mes "I need help!";
			mes "Accept my quest?";
			next;
			
			if (select("Yes:No") == 2) {
				mes "[Quest Giver]";
				mes "Too bad...";
				break;
			}
			
			// ACCEPTS
			#quest_state = 1;
			
			mes "[Quest Giver]";
			mes "Thank you! Bring me:";
			mes "• 10x Jellopy (909)";
			mes "• 5x Fluff (914)";
			break;
		
		case 1:  // ═══ COLLECTING ITEMS ═══
			mes "[Quest Giver]";
			mes "Did you get the items?";
			next;
			
			.@jellopy = countitem(909);
			.@fluff = countitem(914);
			
			mes "[Quest Giver]";
			mes "Inventory:";
			
			if (.@jellopy >= 10) {
				mes "✓ Jellopy: ^00FF00" + .@jellopy + "/10^000000";
			} else {
				mes "✗ Jellopy: ^FF0000" + .@jellopy + "/10^000000";
			}
			
			if (.@fluff >= 5) {
				mes "✓ Fluff: ^00FF00" + .@fluff + "/5^000000";
			} else {
				mes "✗ Fluff: ^FF0000" + .@fluff + "/5^000000";
			}
			
			next;
			
			// Check if has everything
			if (.@jellopy < 10 || .@fluff < 5) {
				mes "[Quest Giver]";
				mes "Still missing items!";
				mes "Keep looking!";
				break;
			}
			
			// HAS EVERYTHING!
			mes "[Quest Giver]";
			mes "Perfect! Thank you!";
			next;
			
			// Remove items
			delitem 909, 10;
			delitem 914, 5;
			
			// Reward
			Zeny += 10000;
			getexp 50000, 5000;
			
			mes "[Quest Giver]";
			mes "Your reward:";
			mes "• 10,000 Zeny";
			mes "• 50,000 Base EXP";
			mes "• 5,000 Job EXP";
			next;
			
			// Advance state
			#quest_state = 2;
			
			mes "[Quest Giver]";
			mes "Quest complete!";
			break;
		
		case 2:  // ═══ COMPLETE ═══
			mes "[Quest Giver]";
			mes "Thank you again!";
			mes "You helped me so much!";
			break;
		
		default:  // ═══ INVALID STATE ═══
			mes "[ERROR]";
			mes "Invalid quest state!";
			mes "Current state: " + #quest_state;
			mes " ";
			mes "Contact a GM!";
			break;
	}
	
	close;
}
```

**State Flow:**

```
STATE 0 (Not started)
  └─ Player accepts
      └─ STATE 1

STATE 1 (Collecting)
  └─ Player delivers items
      └─ STATE 2

STATE 2 (Complete)
  └─ End
```

---

## 🔄 switch/case vs if/else

### Same Code with if/else

```javascript
// WITH IF/ELSE (Verbose)
if (.@menu == 1) {
	mes "Option 1";
}
else if (.@menu == 2) {
	mes "Option 2";
}
else if (.@menu == 3) {
	mes "Option 3";
}
else if (.@menu == 4) {
	mes "Option 4";
}
else {
	mes "Invalid";
}
```

### With switch/case (Clean)

```javascript
// WITH SWITCH/CASE (Organized)
switch (.@menu) {
	case 1: mes "Option 1"; break;
	case 2: mes "Option 2"; break;
	case 3: mes "Option 3"; break;
	case 4: mes "Option 4"; break;
	default: mes "Invalid"; break;
}
```

### When to Use Each?

```
USE SWITCH/CASE:               USE IF/ELSE:
├─ One variable                ├─ Multiple variables
├─ Exact values (==)           ├─ Comparisons (<, >, !=)
├─ 3+ options                  ├─ Complex conditions
├─ States/Menus                ├─ Boolean logic
└─ Cleaner code                └─ Greater flexibility
```

---

## 📊 Example 3: Class System

```javascript
//═══════════════════════════════════════════════════════════
// GUARD THAT REACTS DIFFERENTLY BY CLASS
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Selective Guard	4_M_JOB_KNIGHT1	{
	
	mes "[Guard]";
	mes "Halt!";
	next;
	
	// ══════════════════════════════════════════════════════
	// SWITCH BASED ON CLASS
	// ══════════════════════════════════════════════════════
	
	switch (Class) {
		case Job_Novice:
			// NOVICE
			emotion e_ok;
			
			mes "[Guard]";
			mes "Ah, a newbie!";
			mes "Welcome to Prontera!";
			next;
			
			mes "[Guard]";
			mes "Need help?";
			mes "I can give you some tips!";
			next;
			
			if (select("Yes, help me!:Don't need") == 1) {
				mes "[Guard]";
				mes "Tips for newbies:";
				mes "• Kill Porings to level";
				mes "• Talk to marked NPCs";
				mes "• Collect Zeny for equipment";
			}
			break;
		
		case Job_Swordman:
		case Job_Knight:
		case Job_Crusader:
			// WARRIORS
			emotion e_ho;
			
			mes "[Guard]";
			mes "Greetings, warrior!";
			mes "*salutes*";
			next;
			
			mes "[Guard]";
			mes "It's always good to see";
			mes "brothers in arms!";
			next;
			
			mes "[Guard]";
			mes "The knights guild";
			mes "is to the north. Visit us!";
			break;
		
		case Job_Thief:
		case Job_Assassin:
		case Job_Rogue:
			// THIEVES
			emotion e_dots;
			
			mes "[Guard]";
			mes "*looks suspiciously*";
			mes "A thief...";
			next;
			
			mes "[Guard]";
			mes "Don't cause trouble";
			mes "in the city, understood?";
			next;
			
			mes "[Guard]";
			mes "*hand on sword*";
			mes "I'm watching you...";
			
			// Temporary surveillance
			sc_start SC_SIGHT, 30000, 1;
			break;
		
		case Job_Mage:
		case Job_Wizard:
		case Job_Sage:
			// MAGES
			emotion e_no1;
			
			mes "[Guard]";
			mes "Ah, a mage!";
			mes "Welcome!";
			next;
			
			mes "[Guard]";
			mes "The Mage Tower is";
			mes "in Geffen city.";
			mes "Been there?";
			break;
		
		case Job_Acolyte:
		case Job_Priest:
		case Job_Monk:
			// RELIGIOUS
			emotion e_thx;
			specialeffect2 EF_BLESSING;
			
			mes "[Guard]";
			mes "May the gods bless you!";
			next;
			
			mes "[Guard]";
			mes "The church is to the east.";
			mes "The Priestess always";
			mes "receives visits with joy!";
			break;
		
		case Job_Archer:
		case Job_Hunter:
		case Job_Bard:
		case Job_Dancer:
			// ARCHERS/PERFORMERS
			emotion e_ok;
			
			mes "[Guard]";
			mes "Hello! Passing through the city?";
			next;
			
			mes "[Guard]";
			mes "The fields around are";
			mes "great for training!";
			break;
		
		case Job_Merchant:
		case Job_Blacksmith:
		case Job_Alchemist:
			// MERCHANTS
			emotion e_cash;
			
			mes "[Guard]";
			mes "A merchant!";
			mes "The economy thanks you!";
			next;
			
			mes "[Guard]";
			mes "The commercial district";
			mes "is to the west. Good business!";
			break;
		
		default:
			// UNKNOWN CLASS
			emotion e_what;
			
			mes "[Guard]";
			mes "Hmm... unknown class?";
			mes "Interesting...";
			next;
			
			mes "[System]";
			mes "Your class: " + Class;
			mes "Name: " + jobname(Class);
			break;
	}
	
	close;
}
```

---

## 🎯 Intentional Fall-through

Sometimes we want multiple cases to execute the SAME code:

```javascript
switch (.@weekday) {
	case 0:  // Sunday
	case 6:  // Saturday
		// NO BREAK between them!
		mes "Weekend!";
		mes "Shop closed!";
		break;
	
	case 1:
	case 2:
	case 3:
	case 4:
	case 5:
		mes "Weekday!";
		mes "Shop open!";
		break;
}
```

**This is USEFUL when multiple values have the same response!**

---

## 📊 Example 4: Teleport System by Map

```javascript
//═══════════════════════════════════════════════════════════
// TELEPORTER THAT REACTS DIFFERENTLY BY CURRENT MAP
//═══════════════════════════════════════════════════════════

prontera,150,150,4	script	Teleporter	4_F_TELEPORTER	{
	
	// Get player's current map
	.@map$ = strcharinfo(3);
	
	mes "[Teleporter]";
	mes "You are in: ^FFD700" + .@map$ + "^000000";
	next;
	
	// ══════════════════════════════════════════════════════
	// SWITCH BASED ON STRING (MAP)
	// ══════════════════════════════════════════════════════
	
	// Note: rAthena switch only works with numbers!
	// Solution: convert map to code
	
	if (.@map$ == "prontera") .@code = 1;
	else if (.@map$ == "geffen") .@code = 2;
	else if (.@map$ == "payon") .@code = 3;
	else if (.@map$ == "morocc") .@code = 4;
	else .@code = 0;
	
	switch (.@code) {
		case 1:  // PRONTERA
			mes "[Teleporter]";
			mes "Available cities:";
			mes "1. Geffen (North)";
			mes "2. Payon (East)";
			mes "3. Morocc (South)";
			next;
			
			.@dest = select("Geffen:Payon:Morocc:Cancel");
			
			switch (.@dest) {
				case 1: warp "geffen", 120, 120; break;
				case 2: warp "payon", 152, 75; break;
				case 3: warp "morocc", 156, 93; break;
			}
			break;
		
		case 2:  // GEFFEN
			mes "[Teleporter]";
			mes "Return to Prontera?";
			next;
			
			if (select("Yes:No") == 1) {
				warp "prontera", 156, 191;
			}
			break;
		
		case 3:  // PAYON
			mes "[Teleporter]";
			mes "Return to Prontera?";
			next;
			
			if (select("Yes:No") == 1) {
				warp "prontera", 156, 191;
			}
			break;
		
		case 4:  // MOROCC
			mes "[Teleporter]";
			mes "Return to Prontera?";
			next;
			
			if (select("Yes:No") == 1) {
				warp "prontera", 156, 191;
			}
			break;
		
		default:  // UNKNOWN MAP
			mes "[Teleporter]";
			mes "I don't have routes for this map!";
			mes "Go to a main city first!";
			break;
	}
	
	close;
}
```

---

## 📚 Summary

You learned:

✅ **switch/case syntax** - Complete structure  
✅ **Importance of break** - Avoid fall-through  
✅ **Intentional fall-through** - Multiple cases  
✅ **switch vs if/else** - When to use each  
✅ **Quest states** - Clean organization  
✅ **Organized menus** - Readable code  
✅ **Multiple classes/jobs** - Different reactions  
✅ **default case** - Error handling  

### Mastery Checklist

- [ ] Understand switch syntax?
- [ ] Remember break?
- [ ] Know when to use switch vs if/else?
- [ ] Can implement states?
- [ ] Use default for error handling?

### When to Use switch/case

✅ **YES:**
- One variable tested multiple times
- Exact values (1, 2, 3...)
- Quest states
- Menus with select()
- 3+ options

❌ **NO:**
- Multiple variables
- Comparisons (<, >, >=)
- Complex boolean logic
- Only 2 options (use if/else)

---

**[→ Next Lesson: Ternary Operator](lesson-04-ternary-operator.md)**

[← Previous Lesson](lesson-02-nested-if-else.md) | [Back to Module](README.md)
