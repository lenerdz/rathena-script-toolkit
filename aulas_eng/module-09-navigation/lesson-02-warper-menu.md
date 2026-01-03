# Lesson 02: Warpers with Menu

## 🎯 Lesson Objective

Learn to create teleport NPCs with organized menus, offering multiple destinations in a professional and intuitive way.

**Estimated duration:** 1 hour  
**Level:** Beginner

---

## 📖 Why Use Menus?

In the previous lesson, we created a simple warper that goes to only one place. But what if you want to offer 10, 20, or even 50 destinations?

### Problem: Too Simple Warpers

```javascript
// Imagine having to create one NPC for EACH destination:
prontera,150,150,4	script	Warp Geffen	4_M_SAGE_C	{ ... }
prontera,151,150,4	script	Warp Payon	4_M_SAGE_C	{ ... }
prontera,152,150,4	script	Warp Alberta	4_M_SAGE_C	{ ... }
// ... 50 different NPCs! ❌
```

**Problems:**
- Visual pollution (too many NPCs)
- Hard to maintain (changing something = edit 50 NPCs)
- Confusing for player

### Solution: Organized Menu

```javascript
// Single NPC with menu:
prontera,150,150,4	script	Central Warper	4_M_SAGE_C	{
	// Offers all destinations in a clean menu! ✅
}
```

**Advantages:**
- 1 NPC only
- Easy to maintain
- Clear interface for player

---

## 🎨 Menu Types

There are different ways to create menus. Let's learn 3 techniques:

### 1. Simple Menu with `select()`

The `select()` command creates a menu with options:

```javascript
.@choice = select("Option 1:Option 2:Option 3");
```

**How it works:**
- Returns the NUMBER of chosen option (1, 2, 3...)
- Options separated by `:`
- Simple and direct

**Visual example:**
```
┌─────────────────────┐
│ Choose destination: │
├─────────────────────┤
│ 1. Prontera         │
│ 2. Geffen           │
│ 3. Payon            │
└─────────────────────┘
```

### 2. Menu with Switch/Case

When you have many options, using `switch/case` makes code more readable:

```javascript
switch(select("Op1:Op2:Op3")) {
	case 1: /* option 1 code */ break;
	case 2: /* option 2 code */ break;
	case 3: /* option 3 code */ break;
}
```

### 3. Hierarchical Menu (Submenu)

For MANY destinations, organize in categories:

```
Main Menu
├── Cities (submenu)
│   ├── Prontera
│   ├── Geffen
│   └── Payon
├── Dungeons (submenu)
│   ├── Pyramid
│   ├── Orc Dungeon
│   └── Ant Hell
└── Exit
```

---

## 💡 Creating Your First Warper with Menu

Let's create a professional warper step by step:

### Step 1: Basic Structure

```javascript
prontera,150,150,4	script	Central Warper	4_M_SAGE_C	{
	// Greeting
	mes "[Central Warper]";
	mes "Hello! I can take you to";
	mes "any main city!";
	next;
	
	// Menu here
	
	close;
}
```

### Step 2: Add Menu

```javascript
prontera,150,150,4	script	Central Warper	4_M_SAGE_C	{
	mes "[Central Warper]";
	mes "Hello! I can take you to";
	mes "any main city!";
	next;
	
	// Destination menu
	mes "[Central Warper]";
	mes "Where do you want to go?";
	next;
	
	.@choice = select("Prontera:Geffen:Payon:Cancel");
	
	// Process choice
	
	close;
}
```

### Step 3: Process Each Option

```javascript
prontera,150,150,4	script	Central Warper	4_M_SAGE_C	{
	mes "[Central Warper]";
	mes "Hello! I can take you to";
	mes "any main city!";
	next;
	
	mes "[Central Warper]";
	mes "Where do you want to go?";
	next;
	
	switch(select("Prontera:Geffen:Payon:Cancel")) {
		case 1:  // Prontera
			mes "[Central Warper]";
			mes "Going to Prontera!";
			close2;
			warp "prontera", 150, 150;
			end;
			
		case 2:  // Geffen
			mes "[Central Warper]";
			mes "Going to Geffen!";
			close2;
			warp "geffen", 120, 100;
			end;
			
		case 3:  // Payon
			mes "[Central Warper]";
			mes "Going to Payon!";
			close2;
			warp "payon", 152, 75;
			end;
			
		case 4:  // Cancel
			mes "[Central Warper]";
			mes "Ok, see you!";
			close;
	}
}
```

---

## 🎓 Improving Menu: Descriptions

A good warper DOESN'T just teleport, it EDUCATES the player about the destination!

### Bad Version (no context):

```javascript
switch(select("Prontera:Geffen:Payon")) {
	case 1: warp "prontera", 150, 150; end;
	case 2: warp "geffen", 120, 100; end;
	case 3: warp "payon", 152, 75; end;
}
```

**Problem:** Player doesn't know what each city is!

### Good Version (with description):

```javascript
switch(select("Prontera:Geffen:Payon:Cancel")) {
	case 1:  // Prontera
		mes "[Central Warper]";
		mes "^0000FFProntera^000000";
		mes "Capital of Rune-Midgard Kingdom.";
		mes " ";
		mes "• Main city";
		mes "• Ideal for beginners";
		mes "• Has all facilities";
		next;
		
		mes "[Central Warper]";
		mes "Do you want to go to Prontera?";
		next;
		
		if (select("Yes:No") == 1) {
			mes "Teleporting...";
			close2;
			warp "prontera", 150, 150;
			end;
		}
		break;
		
	case 2:  // Geffen
		mes "[Central Warper]";
		mes "^800080Geffen^000000";
		mes "City of Mages and Sorcerers.";
		mes " ";
		mes "• Mage Tower";
		mes "• Magic academy";
		mes "• Shops specialized in magic items";
		next;
		
		mes "[Central Warper]";
		mes "Do you want to go to Geffen?";
		next;
		
		if (select("Yes:No") == 1) {
			mes "Teleporting...";
			close2;
			warp "geffen", 120, 100;
			end;
		}
		break;
		
	// ... other options
}
```

**Advantages:**
- Player learns about the world
- More informed decision
- Confirmation before warp (avoids errors)

---

## 🔧 Advanced Technique: Menu with Loop

What if the player changes their mind? Instead of closing the NPC, allow returning to menu!

```javascript
prontera,150,150,4	script	Pro Warper	4_M_SAGE_C	{
	mes "[Pro Warper]";
	mes "Welcome to teleport service!";
	next;
	
	// Infinite loop until player exits
	while (1) {
		mes "[Pro Warper]";
		mes "Where do you want to go?";
		next;
		
		switch(select("Prontera:Geffen:Payon:Exit")) {
			case 1:
				mes "[Pro Warper]";
				mes "Going to Prontera!";
				close2;
				warp "prontera", 150, 150;
				end;
				
			case 2:
				mes "[Pro Warper]";
				mes "Going to Geffen!";
				close2;
				warp "geffen", 120, 100;
				end;
				
			case 3:
				mes "[Pro Warper]";
				mes "Going to Payon!";
				close2;
				warp "payon", 152, 75;
				end;
				
			case 4:  // Exit loop
				mes "[Pro Warper]";
				mes "See you!";
				close;
		}
	}
}
```

**How it works:**
- `while (1)` = infinite loop
- If choose city → warp and `end` (exits script)
- If choose "Exit" → `close` (exits loop)
- If return to loop start → shows menu again

---

## 🎨 Complete System: Professional Warper

Now let's create a complete warper with all best practices:

```javascript
//═══════════════════════════════════════════════════════════
// CENTRAL WARPER - COMPLETE SYSTEM
//═══════════════════════════════════════════════════════════

prontera,155,185,4	script	Central Warper#main	4_M_SAGE_C	{
	
	// Initial greeting
	mes "[Central Warper]";
	mes "Welcome to ^0000FFCentral Warper^000000!";
	mes " ";
	mes "I can teleport you to any";
	mes "main city of Rune-Midgard.";
	next;
	
	// Main menu (loop)
	while (1) {
		mes "[Central Warper]";
		mes "^FF0000Free Teleport^000000";
		mes " ";
		mes "Choose your destination:";
		next;
		
		switch(select("Cities:Dungeons:Fields:Exit")) {
			case 1:  // Cities Submenu
				callsub(L_MenuCities);
				break;
				
			case 2:  // Dungeons Submenu
				callsub(L_MenuDungeons);
				break;
				
			case 3:  // Fields Submenu
				callsub(L_MenuFields);
				break;
				
			case 4:  // Exit
				mes "[Central Warper]";
				mes "Thank you for using our service!";
				mes "Have a good adventure!";
				close;
		}
	}

// ═════════════════════════════════════════
// SUBMENU: CITIES
// ═════════════════════════════════════════
L_MenuCities:
	mes "[Central Warper]";
	mes "^0000FFMain Cities^000000";
	mes " ";
	mes "Choose the city:";
	next;
	
	switch(select("Prontera:Geffen:Payon:Alberta:Morocc:Back")) {
		case 1:  // Prontera
			mes "[Central Warper]";
			mes "^0000FFProntera^000000";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes "Kingdom Capital.";
			mes " ";
			mes "• Main city";
			mes "• Commercial center";
			mes "• Royal castle";
			mes "• Ideal for beginners";
			next;
			
			mes "[Central Warper]";
			mes "Teleport to Prontera?";
			next;
			
			if (select("Yes, let's go!:No") == 1) {
				mes "[Central Warper]";
				mes "Teleporting to Prontera...";
				mes "Safe travels!";
				close2;
				warp "prontera", 150, 150;
				end;
			}
			return;
			
		case 2:  // Geffen
			mes "[Central Warper]";
			mes "^800080Geffen^000000";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes "City of Mages.";
			mes " ";
			mes "• Geffen Tower";
			mes "• Magic academy";
			mes "• Magic item shops";
			mes "• Arcane library";
			next;
			
			mes "[Central Warper]";
			mes "Teleport to Geffen?";
			next;
			
			if (select("Yes, let's go!:No") == 1) {
				mes "[Central Warper]";
				mes "Teleporting to Geffen...";
				mes "Watch out for spells!";
				close2;
				warp "geffen", 120, 100;
				end;
			}
			return;
			
		case 3:  // Payon
			mes "[Central Warper]";
			mes "^008000Payon^000000";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes "Mountain village.";
			mes " ";
			mes "• Archers train here";
			mes "• Payon Cave nearby";
			mes "• Traditional atmosphere";
			next;
			
			mes "[Central Warper]";
			mes "Teleport to Payon?";
			next;
			
			if (select("Yes, let's go!:No") == 1) {
				mes "[Central Warper]";
				mes "Teleporting to Payon...";
				close2;
				warp "payon", 152, 75;
				end;
			}
			return;
			
		case 4:  // Alberta
			mes "[Central Warper]";
			mes "^0080FFAlberta^000000";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes "Port city.";
			mes " ";
			mes "• Commercial port";
			mes "• Sea voyages";
			mes "• Access to other islands";
			next;
			
			mes "[Central Warper]";
			mes "Teleport to Alberta?";
			next;
			
			if (select("Yes, let's go!:No") == 1) {
				mes "[Central Warper]";
				mes "Teleporting to Alberta...";
				close2;
				warp "alberta", 117, 56;
				end;
			}
			return;
			
		case 5:  // Morocc
			mes "[Central Warper]";
			mes "^FF8000Morocc^000000";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes "Desert city.";
			mes " ";
			mes "• Exotic merchants";
			mes "• Pyramid nearby";
			mes "• Desert climate";
			next;
			
			mes "[Central Warper]";
			mes "Teleport to Morocc?";
			next;
			
			if (select("Yes, let's go!:No") == 1) {
				mes "[Central Warper]";
				mes "Teleporting to Morocc...";
				close2;
				warp "morocc", 159, 93;
				end;
			}
			return;
			
		case 6:  // Back
			return;
	}

// ═════════════════════════════════════════
// SUBMENU: DUNGEONS
// ═════════════════════════════════════════
L_MenuDungeons:
	mes "[Central Warper]";
	mes "^FF0000Dangerous Dungeons^000000";
	mes " ";
	mes "⚠️ Caution! Combat areas!";
	next;
	
	mes "[Central Warper]";
	mes "Choose the dungeon:";
	next;
	
	switch(select("Pyramid:Orc Dungeon:Ant Hell:Back")) {
		case 1:  // Pyramid
			mes "[Central Warper]";
			mes "^FFA500Pyramid^000000";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes "Dungeon near Morocc.";
			mes " ";
			mes "• Recommended level: 20+";
			mes "• Multiple floors";
			mes "• Boss: Osiris";
			next;
			
			mes "[Central Warper]";
			mes "^FF0000WARNING:^000000";
			mes "This is a combat area!";
			mes "Make sure you're prepared.";
			next;
			
			if (select("Go anyway:Cancel") == 1) {
				mes "[Central Warper]";
				mes "Good luck, adventurer!";
				close2;
				warp "moc_pryd01", 192, 9;
				end;
			}
			return;
			
		case 2:  // Orc Dungeon
			mes "[Central Warper]";
			mes "^804000Orc Dungeon^000000";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes "Orc lair.";
			mes " ";
			mes "• Recommended level: 30+";
			mes "• Aggressive Orcs";
			mes "• Valuable drops";
			next;
			
			if (select("Go:Cancel") == 1) {
				mes "[Central Warper]";
				mes "Watch out for Orcs!";
				close2;
				warp "orcsdun01", 32, 169;
				end;
			}
			return;
			
		case 3:  // Ant Hell
			mes "[Central Warper]";
			mes "^400040Ant Hell^000000";
			mes "━━━━━━━━━━━━━━━━━━━━";
			mes "Giant ant nest.";
			mes " ";
			mes "• Recommended level: 15+";
			mes "• Good for beginners";
			mes "• Useful drops";
			next;
			
			if (select("Go:Cancel") == 1) {
				mes "[Central Warper]";
				mes "Good farming!";
				close2;
				warp "anthell01", 35, 262;
				end;
			}
			return;
			
		case 4:  // Back
			return;
	}

// ═════════════════════════════════════════
// SUBMENU: FIELDS
// ═════════════════════════════════════════
L_MenuFields:
	mes "[Central Warper]";
	mes "^00AA00Hunting Fields^000000";
	mes " ";
	mes "Open areas for training.";
	next;
	
	switch(select("South Prontera:North Prontera:West Prontera:Back")) {
		case 1:
			mes "[Central Warper]";
			mes "Going to South Prontera!";
			close2;
			warp "prt_fild08", 0, 0;  // Random spawn
			end;
			
		case 2:
			mes "[Central Warper]";
			mes "Going to North Prontera!";
			close2;
			warp "prt_fild00", 0, 0;
			end;
			
		case 3:
			mes "[Central Warper]";
			mes "Going to West Prontera!";
			close2;
			warp "prt_fild03", 0, 0;
			end;
			
		case 4:
			return;
	}
}
```

**Script Analysis:**

✅ **Organization**: Submenus separated by category  
✅ **Descriptions**: Each location has useful information  
✅ **Warnings**: Dungeons have danger alerts  
✅ **Confirmation**: Asks confirmation before warping  
✅ **Loop**: Player can navigate freely  
✅ **Feedback**: Appropriate messages for each action  

---

## ⚠️ Important Tips

### 1. Always Use `return` in Submenus

```javascript
L_MenuCities:
	// ... submenu code ...
	return;  // ✅ Returns to main menu
```

Without `return`, script continues executing next submenu!

### 2. Organize by Logic

```
Cities → Safe locations
Dungeons → Dangerous locations
Fields → Training areas
```

### 3. Use Colors to Highlight

```javascript
mes "^0000FFProntera^000000";  // Blue
mes "^FF0000WARNING^000000";   // Red
mes "^00FF00Safe^000000";      // Green
```

### 4. Provide Context

Not just "Going to X", but "Why go to X".

---

## 📚 Lesson Summary

You learned:

✅ How to create menus with `select()`  
✅ Organize destinations in categories  
✅ Use `switch/case` to process choices  
✅ Create submenus with `callsub`  
✅ Loop for continuous navigation  
✅ Best practices: descriptions, confirmation, warnings  
✅ Complete professional warper system  

---

## 🔜 Next Lesson

In the next lesson we'll learn about **Teleport Fees and Restrictions**, where you'll create paid warpers, level restrictions, and VIP systems!

---

**[→ Next Lesson: Teleport Fees](lesson-03-taxa-teleporte.md)**

[← Previous Lesson](lesson-01-introducao.md) | [Back to Module](README.md)
