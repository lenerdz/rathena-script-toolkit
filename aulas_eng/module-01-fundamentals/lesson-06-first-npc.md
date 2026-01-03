# Lesson 06: First NPC - Simple Dialog Project

## 🎯 Lesson Objective

Create your first complete and functional NPC from scratch, applying all the theory from previous lessons in a hands-on practical project.

**Estimated duration:** 1h 30min  
**Level:** Beginner  
**Type:** Practical Project

---

## 📖 Why Does This Matter?

Until now you've studied **theory**: syntax, structure, commands. But theory without practice is like:
- Reading a cookbook without cooking
- Watching swimming videos without getting in the pool
- Studying guitar without playing

**NOW you're going to get your hands dirty!**

### Real World Analogy

```
LEARNING TO COOK:             LEARNING TO SCRIPT:
├─ Theory: cutting types      ├─ Lessons 1-5: Syntax
├─ Practice: make salad       ├─ LESSON 6: First NPC
├─ Result: eat salad          ├─ Result: functional NPC
└─ Confidence: +100%          └─ Confidence: +100%
```

After this lesson, you'll have **confidence** to create NPCs on your own!

---

## 💡 The Project: Prontera Guide NPC

### What Will We Create?

An NPC that:
```
✓ Appears in Prontera
✓ Greets the player by name
✓ Offers useful information
✓ Uses colors and formatting
✓ Shows option menu
✓ Displays server data
✓ Shows player stats
```

### Why This Project?

It's the most common type of NPC in RO servers:
- Guides for newbies
- Informative NPCs
- Welcome assistants
- Help center

**Mastering this, you master 30% of NPCs you'll create!**

---

## 🚀 Step-by-Step Development

### STEP 0: Preparation

**Before starting:**

```
1. Server running?
   ✓ login-server.exe
   ✓ char-server.exe
   ✓ map-server.exe

2. VS Code open?
   ✓ Workspace: C:\rathena

3. File ready?
   ✓ Create: npc/custom/prontera_guide.txt
```

**Create the file:**

```
Method 1 (VS Code):
1. File → New File
2. Save as: npc/custom/prontera_guide.txt

Method 2 (Terminal):
cd C:\rathena\npc\custom
notepad prontera_guide.txt
```

---

### STEP 1: Minimum Structure

Let's start with the **minimum necessary** for the NPC to appear:

```javascript
prontera,155,180,4	script	Guide	4_F_KAFRA1	{
	mes "Hello!";
	close;
}
```

**Line-by-line analysis:**

```javascript
prontera,155,180,4
  │       │   │   └─ Direction: 4 (facing down)
  │       │   └─ Y coordinate: 180
  │       └─ X coordinate: 155
  └─ Map: prontera

	script
	  └─ Type: script (NPC with code)

	Guide
	  └─ Internal NPC name

	4_F_KAFRA1
	  └─ Sprite: female Kafra
```

**Inside the `{ }` block:**

```javascript
mes "Hello!";
  │    │    └─ Semicolon (mandatory!)
  │    └─ Message in quotes
  └─ mes command (message)

close;
  └─ Closes dialog window
```

**Testing:**

```
1. Register in scripts_custom.conf:
   npc: npc/custom/prontera_guide.txt

2. In game:
   @reloadscript

3. Go to location:
   @go 0 (Prontera)
   /where (see your position)

4. Walk to (155, 180)

5. Click the NPC
```

**Expected result:**

```
┌────────────────────┐
│ [Guide]            │
│ Hello!             │
│                    │
│        [Close]     │
└────────────────────┘
```

✅ If it appeared → **Congratulations! Your first NPC works!** 🎉

---

### STEP 2: Personalized Greeting

Now let's make the NPC **personal** - it will know your name!

```javascript
prontera,155,180,4	script	Guide	4_F_KAFRA1	{
	mes "[Guide]";
	mes "Hello, ^0000FF" + strcharinfo(0) + "^000000!";
	mes "Welcome to Prontera!";
	close;
}
```

**What changed?**

**1. `[Guide]` in mes:**

```javascript
mes "[Guide]";
  └─ Appears as NPC name in window
```

**Visualization:**

```
BEFORE:                AFTER:
┌────────────┐         ┌────────────┐
│ Hello!     │         │ [Guide]    │
│            │         │ Hello!     │
└────────────┘         └────────────┘
```

**Why use `[Name]`?**
- Makes it clear who's talking
- Official RO standard
- Professional

**2. `strcharinfo(0)` - Player name:**

```javascript
strcharinfo(0)
  │          └─ Parameter 0 = character name
  └─ Function that returns char information

RETURNS:
If your char is named "Warrior":
strcharinfo(0) = "Warrior"
```

**3. Colors with `^RRGGBB`:**

```javascript
^0000FF...^000000
  │       └─ End color (back to normal)
  └─ Hexadecimal color code

^0000FF = Blue
^FF0000 = Red
^00FF00 = Green
^FFD700 = Gold
```

**How concatenation works:**

```javascript
"Hello, " + strcharinfo(0) + "!"
  │         │                 └─ Fixed text
  │         └─ Player name (variable)
  └─ Fixed text

IF PLAYER IS NAMED "John":
"Hello, " + "John" + "!"
= "Hello, John!"
```

**Testing:**

```
@reloadscript
Click the NPC

Result:
[Guide]
Hello, John!  ← (your name here, in blue)
Welcome to Prontera!
```

---

### STEP 3: Add `next` (Pages)

When you have a lot of text, you need to divide it into "pages":

```javascript
prontera,155,180,4	script	Guide	4_F_KAFRA1	{
	mes "[Guide]";
	mes "Hello, ^0000FF" + strcharinfo(0) + "^000000!";
	mes "Welcome to Prontera!";
	next;
	
	mes "[Guide]";
	mes "This is the capital of";
	mes "Rune-Midgard.";
	next;
	
	mes "[Guide]";
	mes "Enjoy your stay!";
	close;
}
```

**The `next` command:**

```javascript
next;
  └─ Shows "Next" button
     Player clicks → next page
```

**Flow visualization:**

```
PAGE 1:                PAGE 2:                PAGE 3:
┌──────────────┐       ┌──────────────┐       ┌──────────────┐
│ [Guide]      │       │ [Guide]      │       │ [Guide]      │
│ Hello, John! │  →    │ This is the  │  →    │ Enjoy your   │
│ Welcome!     │ NEXT  │ capital...   │ NEXT  │ stay!        │
│              │       │              │       │              │
│    [Next]    │       │    [Next]    │       │   [Close]    │
└──────────────┘       └──────────────┘       └──────────────┘
```

**Why use `next`?**

```
WITHOUT NEXT (all together):     WITH NEXT (divided):
┌────────────────────┐           ┌────────────────────┐
│ [Guide]            │           │ [Guide]            │
│ Hello!             │           │ Hello!             │
│ Welcome!           │           │ Welcome!           │
│ This is capital    │           │                    │
│ Enjoy stay         │           │      [Next]        │
│ ... (too much!)    │           └────────────────────┘
│                    │           ↓ Easier to read!
│    [Close]         │
└────────────────────┘
✗ Hard to read
```

---

### STEP 4: Option Menu with `select`

Now let's give **choices** to the player:

```javascript
prontera,155,180,4	script	Guide	4_F_KAFRA1	{
	mes "[Guide]";
	mes "Hello, ^0000FF" + strcharinfo(0) + "^000000!";
	next;
	
	mes "[Guide]";
	mes "What would you like to know?";
	next;
	
	.@choice = select("About Prontera:Useful Commands:My Stats:Nothing");
	
	mes "[Guide]";
	
	if (.@choice == 1) {
		mes "Prontera is the capital!";
		mes "You can find everything here!";
	}
	else if (.@choice == 2) {
		mes "Useful commands:";
		mes "@go - Teleport";
		mes "@time - Time";
	}
	else if (.@choice == 3) {
		mes "Your level: " + BaseLevel;
		mes "Your Zeny: " + Zeny + "z";
	}
	else {
		mes "See you later!";
	}
	
	close;
}
```

**The `select` command:**

```javascript
.@choice = select("Option1:Option2:Option3");
  │          │       │
  │          │       └─ Options separated by :
  │          └─ Returns number (1, 2, 3...)
  └─ Stores in local variable
```

**Menu visualization:**

```
┌────────────────────────┐
│ [Guide]                │
│ What would you like to │
│ know?                  │
│                        │
│ 1. About Prontera      │ ← Player clicks
│ 2. Useful Commands     │
│ 3. My Stats            │
│ 4. Nothing             │
└────────────────────────┘

IF CLICKS "2":
.@choice = 2
```

**The if/else:**

```javascript
if (.@choice == 1) {
  └─ IF choice is 1

	mes "Prontera is...";
	  └─ Executes this code

} else if (.@choice == 2) {
  └─ ELSE IF choice is 2

	mes "Commands...";

} else {
  └─ ELSE (any other)

	mes "See you later!";
}
```

---

### STEP 5: Use `switch/case` (Better for Menus)

For menus, `switch/case` is cleaner than `if/else`:

```javascript
prontera,155,180,4	script	Guide	4_F_KAFRA1	{
	mes "[Guide]";
	mes "Hello, ^0000FF" + strcharinfo(0) + "^000000!";
	next;
	
	mes "[Guide]";
	mes "What would you like to know?";
	next;
	
	switch(select("About Prontera:Commands:Stats:Exit")) {
		case 1:
			mes "[Guide]";
			mes "^FF0000About Prontera^000000";
			mes "─────────────────";
			mes "Capital of Rune-Midgard";
			mes "Most populous city";
			mes "Commercial center";
			break;
		
		case 2:
			mes "[Guide]";
			mes "^00FF00Useful Commands^000000";
			mes "─────────────────";
			mes "@go <number> - Teleport";
			mes "@time - Server time";
			mes "@mi <item> - Item info";
			break;
		
		case 3:
			mes "[Guide]";
			mes "^0000FFYour Stats^000000";
			mes "─────────────────";
			mes "Level: " + BaseLevel + "/" + JobLevel;
			mes "Zeny: " + Zeny + "z";
			mes "Class: " + jobname(Class);
			break;
		
		case 4:
			mes "[Guide]";
			mes "See you later!";
			close;
	}
	
	close;
}
```

**Anatomy of switch/case:**

```javascript
switch(select("Op1:Op2:Op3")) {
  │      │
  │      └─ Generates menu, returns number
  └─ Evaluates returned value

	case 1:
	  └─ IF value is 1
	
		mes "Option 1";
		  └─ Executes this code
		
		break;
		  └─ EXITS switch
	
	case 2:
	  └─ IF value is 2
	
		mes "Option 2";
		break;
}
```

**Why `break` is important?**

```javascript
// WITHOUT BREAK (WRONG):
switch(.@choice) {
	case 1:
		mes "Option 1";
		// No break → continues!
	case 2:
		mes "Option 2";  ← Executes too!
}

// WITH BREAK (CORRECT):
switch(.@choice) {
	case 1:
		mes "Option 1";
		break;  ← Stops here
	case 2:
		mes "Option 2";
}
```

---

### STEP 6: Add Colors and Formatting

Let's make it **beautiful and professional**:

```javascript
prontera,155,180,4	script	Prontera Guide	4_F_KAFRA1	{
	
	mes "[Guide]";
	mes "Hello, ^0000FF" + strcharinfo(0) + "^000000!";
	mes "Welcome to ^FF0000Prontera^000000!";
	next;
	
	mes "[Guide]";
	mes "How can I help you?";
	next;
	
	switch(select("Server Info:Locations:Commands:My Data:Exit")) {
		
		case 1:  // SERVER INFO
			mes "[Guide]";
			mes "^FF0000═══ Server Information ═══^000000";
			mes " ";
			mes "^FFD700Rates:^000000 100x/100x/50x";
			mes "^FFD700Max Level:^000000 99/70";
			mes "^FFD700Type:^000000 Pre-Renewal";
			mes "^FFD700Players Online:^000000 " + getusers(0);
			break;
		
		case 2:  // LOCATIONS
			mes "[Guide]";
			mes "^00FF00═══ Important Locations ═══^000000";
			mes " ";
			mes "^0000FFBank^000000 - North";
			mes "^FF0000Weapons^000000 - East";
			mes "^00FF00Kafra^000000 - Center";
			mes "^FFD700Castle^000000 - North";
			break;
		
		case 3:  // COMMANDS
			mes "[Guide]";
			mes "^FFD700═══ Useful Commands ═══^000000";
			mes " ";
			mes "^0000FF@go <num>^000000";
			mes "  Teleport to cities";
			mes " ";
			mes "^0000FF@time^000000";
			mes "  See server time";
			mes " ";
			mes "^0000FF@mi <item>^000000";
			mes "  Detailed item info";
			break;
		
		case 4:  // MY DATA
			mes "[Guide]";
			mes "^0000FF═══ Your Information ═══^000000";
			mes " ";
			mes "^FFD700Name:^000000 " + strcharinfo(0);
			mes "^FFD700Class:^000000 " + jobname(Class);
			mes "^FFD700Level:^000000 " + BaseLevel + "/" + JobLevel;
			mes "^FFD700Zeny:^000000 " + Zeny + "z";
			
			// Show guild if has one
			if (getcharid(2) > 0) {
				mes "^FFD700Guild:^000000 " + getguildname(getcharid(2));
			}
			break;
		
		case 5:  // EXIT
			mes "[Guide]";
			mes "Good luck on your adventures!";
			close;
	}
	
	close;
}
```

**Formatting elements used:**

**1. Titles with separators:**
```javascript
mes "^FF0000═══ Title ═══^000000";
     │           │           └─ End color
     │           └─ Border characters
     └─ Red color
```

**2. Labels:**
```javascript
mes "^FFD700Label:^000000 Value";
     │      │      │       └─ Normal value
     │      │      └─ End color
     │      └─ Colon
     └─ Gold color for highlight
```

**3. Spacing:**
```javascript
mes " ";
  └─ Empty line = visual space
```

**4. Comments in code:**
```javascript
case 1:  // SERVER INFO
  └─ Comment explains what it does
```

---

## 🎨 Complete Final Professional Code

```javascript
//═══════════════════════════════════════════════════════════
// PRONTERA GUIDE - INFORMATIVE NPC
//═══════════════════════════════════════════════════════════
// Description: NPC that provides useful information about
//              server, commands and player data
// Author: [Your Name]
// Version: 1.0
// Date: 12/28/2025
// Location: prontera (155, 180)
//═══════════════════════════════════════════════════════════

prontera,155,180,4	script	Prontera Guide	4_F_KAFRA1	{
	
	// ══════════════════════════════════════════════════════
	// INITIAL GREETING
	// ══════════════════════════════════════════════════════
	mes "[Guide]";
	mes "Hello, ^0000FF" + strcharinfo(0) + "^000000!";
	mes "Welcome to ^FF0000Prontera^000000,";
	mes "capital of Rune-Midgard!";
	next;
	
	// ══════════════════════════════════════════════════════
	// MAIN MENU
	// ══════════════════════════════════════════════════════
	mes "[Guide]";
	mes "How can I help you today?";
	next;
	
	switch(select(
		"Server Information:" +
		"Important Locations:" +
		"Useful Commands:" +
		"My Data:" +
		"Exit"
	)) {
		
		// ══════════════════════════════════════════════════
		// OPTION 1: SERVER INFORMATION
		// ══════════════════════════════════════════════════
		case 1:
			mes "[Guide]";
			mes "^FF0000═══════════════════════════^000000";
			mes "^FF0000    Server Information      ^000000";
			mes "^FF0000═══════════════════════════^000000";
			mes " ";
			mes "^FFD700Rates:^000000 100x/100x/50x";
			mes "^FFD700Max Level:^000000 Base 99 / Job 70";
			mes "^FFD700Type:^000000 Pre-Renewal";
			mes "^FFD700Players Online:^000000 " + getusers(0);
			next;
			
			mes "[Guide]";
			mes "This is a test server";
			mes "focused on rAthena";
			mes "scripting learning!";
			mes " ";
			mes "Have fun exploring!";
			break;
		
		// ══════════════════════════════════════════════════
		// OPTION 2: IMPORTANT LOCATIONS
		// ══════════════════════════════════════════════════
		case 2:
			mes "[Guide]";
			mes "^00FF00═══════════════════════════^000000";
			mes "^00FF00    Important Locations     ^000000";
			mes "^00FF00═══════════════════════════^000000";
			mes " ";
			mes "^0000FF● Bank^000000";
			mes "  Location: North";
			mes "  Coords: (132, 217)";
			mes " ";
			mes "^FF0000● Weapon Shop^000000";
			mes "  Location: East";
			mes "  Coords: (175, 185)";
			next;
			
			mes "[Guide]";
			mes "^00FF00● Kafra^000000";
			mes "  Location: Center";
			mes "  Coords: (143, 165)";
			mes " ";
			mes "^FFD700● Castle^000000";
			mes "  Location: North";
			mes "  Coords: (156, 360)";
			mes " ";
			mes "Use the ^0000FF/where^000000 command";
			mes "to see your current location!";
			break;
		
		// ══════════════════════════════════════════════════
		// OPTION 3: USEFUL COMMANDS
		// ══════════════════════════════════════════════════
		case 3:
			mes "[Guide]";
			mes "^FFD700═══════════════════════════^000000";
			mes "^FFD700      Useful Commands       ^000000";
			mes "^FFD700═══════════════════════════^000000";
			mes " ";
			mes "^0000FF@go <number>^000000";
			mes "  Teleport to cities";
			mes "  Example: @go 0 (Prontera)";
			mes " ";
			mes "^0000FF@time^000000";
			mes "  See server time";
			next;
			
			mes "[Guide]";
			mes "^0000FF@mi <name>^000000";
			mes "  Detailed information";
			mes "  about an item";
			mes "  Example: @mi Potion";
			mes " ";
			mes "^0000FF@rates^000000";
			mes "  See server rates";
			mes " ";
			mes "^0000FF@whodrops <item>^000000";
			mes "  See who drops the item";
			break;
		
		// ══════════════════════════════════════════════════
		// OPTION 4: PLAYER DATA
		// ══════════════════════════════════════════════════
		case 4:
			mes "[Guide]";
			mes "^0000FF═══════════════════════════^000000";
			mes "^0000FF    Your Information        ^000000";
			mes "^0000FF═══════════════════════════^000000";
			mes " ";
			mes "^FFD700Name:^000000 " + strcharinfo(0);
			mes "^FFD700Class:^000000 " + jobname(Class);
			mes "^FFD700Base Level:^000000 " + BaseLevel;
			mes "^FFD700Job Level:^000000 " + JobLevel;
			next;
			
			mes "[Guide]";
			mes "^FFD700Zeny:^000000 " + Zeny + "z";
			mes "^FFD700Current Map:^000000 " + strcharinfo(3);
			mes " ";
			
			// Check if in party
			if (getcharid(1) > 0) {
				mes "^FFD700Party:^000000 " + strcharinfo(1);
			} else {
				mes "^FFD700Party:^000000 None";
			}
			
			// Check if in guild
			if (getcharid(2) > 0) {
				mes "^FFD700Guild:^000000 " + getguildname(getcharid(2));
			} else {
				mes "^FFD700Guild:^000000 None";
			}
			break;
		
		// ══════════════════════════════════════════════════
		// OPTION 5: EXIT
		// ══════════════════════════════════════════════════
		case 5:
			mes "[Guide]";
			mes "Good luck on your adventures,";
			mes "^0000FF" + strcharinfo(0) + "^000000!";
			mes " ";
			mes "Come back anytime you need!";
			close;
	}
	
	// If didn't choose "Exit", return to start
	close;
}
```

**Code statistics:**
- **Lines:** ~140
- **Features:** 5
- **Commands used:** 12
- **Level:** Beginner/Intermediate

---

## 🧪 Testing Your NPC

### Complete Test Checklist

```
✓ 1. LOADING
   - File in npc/custom/prontera_guide.txt
   - Registered in scripts_custom.conf
   - @reloadscript without errors
   - Console: "Loading NPC file..."

✓ 2. APPEARANCE
   - NPC appears at (155, 180)
   - Correct sprite (Kafra)
   - Clickable

✓ 3. INITIAL DIALOG
   - Name appears correctly
   - Colors working
   - Text readable

✓ 4. MENU
   - 5 visible options
   - Correctly numbered
   - Clickable

✓ 5. OPTION 1 (Server Info)
   - Shows rates
   - Shows online players
   - Formatting OK

✓ 6. OPTION 2 (Locations)
   - Lists locations
   - Correct coordinates
   - Colors distinguish locations

✓ 7. OPTION 3 (Commands)
   - Lists commands
   - Clear examples
   - Formatting OK

✓ 8. OPTION 4 (My Data)
   - Correct name
   - Correct class
   - Correct levels
   - Correct Zeny
   - Party/Guild (if has)

✓ 9. OPTION 5 (Exit)
   - Closes window
   - Farewell message

✓ 10. EDGE CASES
   - Spam click → doesn't freeze
   - Close window mid-dialog → no error
   - Talk again → works
```

### How to Test Each Part

**1. Basic test:**
```
@reloadscript
@go 0
/where
→ Go to (155, 180)
→ Click the NPC
```

**2. Color test:**
```
See if colors appear:
- Blue in name
- Red in titles
- Gold in labels
```

**3. Dynamic data test:**
```
Create different chars:
- Novice level 1
- Swordman level 50
- With/without guild
→ Data should change!
```

---

## 📚 Lesson Summary

### What You Created

✅ Complete and functional NPC  
✅ Interactive menu with 5 options  
✅ Professional formatting with colors  
✅ Dynamic data (name, level, etc)  
✅ Useful server information  
✅ Command list  
✅ Commented and organized code  

### Commands Mastered

```javascript
mes "text"            // Message
next                  // Next page
close                 // Close window
select("op1:op2")     // Menu
switch/case           // Multiple selection
strcharinfo(0)        // Char name
BaseLevel, JobLevel   // Levels
Zeny                  // Money
jobname(Class)        // Class name
getcharid(type)       // IDs
getguildname(id)      // Guild name
getusers(0)           // Online players
```

### Concepts Learned

✅ Top-level vs runtime syntax  
✅ Use of local variables (.@)  
✅ String concatenation  
✅ Colors in messages  
✅ Switch/case structure  
✅ Information functions  
✅ Code best practices  

### Unlocked Skills

Now you can:
- ✅ Create NPCs from scratch
- ✅ Use interactive menus
- ✅ Format text professionally
- ✅ Access player data
- ✅ Test and debug scripts
- ✅ Follow professional standards

---

## 🎯 Extension Challenges

Want to practice more? Try adding:

### Challenge 1: Viewpoint (Mark Map)

Add an option that marks locations on the minimap:

```javascript
case 6:  // New option
	viewpoint 1, 132, 217, 1, 0x0000FF;  // Bank
	viewpoint 1, 175, 185, 2, 0xFF0000;  // Weapons
	mes "Locations marked on map!";
	break;
```

### Challenge 2: Server Time

Show current time:

```javascript
.@hour = gettime(3);
.@minute = gettime(2);
mes "Time: " + .@hour + ":" + .@minute;
```

### Challenge 3: Visit Counter

Count how many times player talked to the NPC:

```javascript
@visits++;
mes "Visit #" + @visits;
```

---

## 🔗 Next Steps

**Next Lesson:** Runtime Syntax and Basic Commands

In the next lesson you'll learn:
- All dialog commands in detail
- Flow control (if/else, loops)
- Operators and expressions
- String manipulation
- System commands

**Prepare for:** Completely mastering runtime syntax!

---

## 💬 Congratulations!

**You created your first complete NPC!** 🎉

This is an important milestone:
- ✅ Went from theory to practice
- ✅ Created something tangible and functional
- ✅ Applied all learned concepts
- ✅ Have a solid foundation to continue

**Keep practicing and experimenting!** The best way to learn is by doing. 💪

---

**[→ Next Lesson: Runtime Syntax and Basic Commands](lesson-07-syntax-runtime.md)**

[← Previous Lesson](lesson-05-script-anatomy.md) | [Back to Module](README.md)

