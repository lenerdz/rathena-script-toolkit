# Lesson 02: Menu System - menu and select

## 🎯 Lesson Objective

Master creating interactive menus using `menu` and `select`, allowing players to make choices that direct the flow of dialog and NPC functionalities.

**Estimated duration:** 1h 30min  
**Level:** Beginner/Intermediate  
**Prerequisite:** Lesson 01 (mes, next, close)

---

## 📖 Why Do Menus Matter?

Menus transform **passive** NPCs into **interactive** ones! The player stops just reading and starts **deciding** the course of the conversation.

### Real World Analogy

```
WITHOUT MENU:              WITH MENU:
├─ Attendant talks all    ├─ "What would you like?"
├─ You just listen        ├─ 1. Buy
├─ No control             ├─ 2. Sell
└─ Monotonous             ├─ 3. Exit
                          └─ YOU choose!
```

**Menus = Interactivity = Engagement**

---

## 💡 Two Menu Commands

### 1. `select` - Simple Menu (MOST USED)

**WHAT IT DOES:**
- Creates numbered menu
- Returns option number (1, 2, 3...)
- Simple and direct

**Syntax:**

```javascript
select("Option1:Option2:Option3");
```

**Basic example:**

```javascript
prontera,150,150,4	script	Test	1_M_01	{
	mes "[NPC]";
	mes "Choose an option:";
	next;
	
	.@choice = select("Option A:Option B:Option C");
	
	mes "[NPC]";
	mes "You chose: " + .@choice;
	close;
}

// PLAYER SCREEN:
┌─────────────────────┐
│ [NPC]               │
│ Choose an option:   │
│                     │
│ 1. Option A         │ ← Clickable
│ 2. Option B         │
│ 3. Option C         │
└─────────────────────┘

// If clicks "Option B":
// .@choice = 2
```

**Characteristics:**

```
✓ Separates options with : (colon)
✓ Returns 1, 2, 3, etc
✓ Doesn't need mes before
✓ Most used (95% of cases)
```

### 2. `menu` - Menu with Labels (LEGACY)

**WHAT IT DOES:**
- Creates menu with labels
- Jumps directly to label
- More verbose syntax

**Syntax:**

```javascript
menu "Option1", L_Label1,
     "Option2", L_Label2;
```

**Example:**

```javascript
prontera,150,150,4	script	Test	1_M_01	{
	mes "[NPC]";
	mes "Choose:";
	next;
	
	menu "Go to A", L_A,
	     "Go to B", L_B;
	
L_A:
	mes "[NPC]";
	mes "You chose A";
	close;

L_B:
	mes "[NPC]";
	mes "You chose B";
	close;
}
```

**Why `select` is better:**

```
select:                menu:
- Cleaner             - More verbose
- Easy to process     - Needs labels
- Modern approach     - Legacy
- Recommended         - Avoid using
```

---

## 🎨 Using `select` with `switch/case`

**The PERFECT combination:**

```javascript
prontera,150,150,4	script	Healer	1_F_PRIEST	{
	mes "[Healer]";
	mes "What would you like?";
	next;
	
	switch(select("Heal:Info:Exit")) {
		case 1:  // Heal
			mes "[Healer]";
			mes "Healing...";
			percentheal 100, 100;
			close;
		
		case 2:  // Info
			mes "[Healer]";
			mes "Free healing for everyone!";
			close;
		
		case 3:  // Exit
			mes "[Healer]";
			mes "See you later!";
			close;
	}
}
```

**Why this combination is great:**
- ✅ Organized code
- ✅ Easy to add options
- ✅ Each case is independent
- ✅ `break` not needed before `close`

---

## 🔄 Looping Menus (While)

**To return to menu after each action:**

```javascript
prontera,150,150,4	script	Bank	4_M_MANAGER	{
	mes "[Bank]";
	mes "Welcome to the bank!";
	next;
	
	// Infinite loop until choosing "Exit"
	while (1) {
		mes "[Bank]";
		mes "What would you like to do?";
		next;
		
		switch(select("Deposit:Withdraw:Check Balance:Exit")) {
			case 1:  // Deposit
				mes "[Bank]";
				mes "Deposit completed!";
				next;
				break;  // ← Returns to menu
			
			case 2:  // Withdraw
				mes "[Bank]";
				mes "Withdrawal completed!";
				next;
				break;  // ← Returns to menu
			
			case 3:  // Check Balance
				mes "[Bank]";
				mes "Balance: 10,000z";
				next;
				break;  // ← Returns to menu
			
			case 4:  // Exit
				mes "[Bank]";
				mes "Goodbye!";
				close;  // ← Exits loop and closes
		}
	}
}
```

**Flow:**

```
Menu → Choice → Action → break → Back to Menu
                              ↑           ↓
                              └───────────┘
                                 while(1)

Exit → close → End
```

---

## 🎯 Dynamic Menus

**Build menu based on conditions:**

```javascript
prontera,150,150,4	script	Shop	4_M_BARBER	{
	mes "[Shop]";
	mes "What would you like?";
	next;
	
	// Build menu dynamically
	.@menu$ = "Buy:Sell";
	
	// Add VIP option if VIP
	if (#account_vip) {
		.@menu$ += ":VIP Shop";
	}
	
	.@menu$ += ":Exit";
	
	switch(select(.@menu$)) {
		case 1:  // Buy
			mes "Normal shop";
			break;
		
		case 2:  // Sell
			mes "Sell items";
			break;
		
		case 3:  // VIP or Exit
			if (#account_vip) {
				mes "VIP Shop!";
			} else {
				mes "See you later!";
				close;
			}
			break;
		
		case 4:  // Exit (only appears if VIP)
			mes "See you later!";
			close;
	}
	
	close;
}
```

**Result:**

```
NORMAL:                VIP:
1. Buy                 1. Buy
2. Sell                2. Sell
3. Exit                3. VIP Shop
                       4. Exit
```

---

## ⚠️ Menus with Status (Disabled)

**Show options but indicate if available:**

```javascript
prontera,150,150,4	script	Healer	1_F_PRIEST	{
	mes "[Healer]";
	mes "Available services:";
	next;
	
	// Build menu with status
	.@menu$ = "Free Healing";
	
	// Check cooldown
	.@current_time = gettimetick(2);
	if (@heal_cooldown > .@current_time) {
		.@time_left = @heal_cooldown - .@current_time;
		.@menu$ += " ^777777(" + .@time_left + "s)^000000";
	}
	
	.@menu$ += ":Premium Healing (" + (BaseLevel * 100) + "z)";
	.@menu$ += ":Exit";
	
	switch(select(.@menu$)) {
		case 1:  // Free Healing
			// Check if can use
			if (@heal_cooldown > .@current_time) {
				mes "[Healer]";
				mes "^FF0000Wait for cooldown!^000000";
				close;
			}
			
			// Heal
			percentheal 100, 100;
			@heal_cooldown = .@current_time + 30;
			
			mes "[Healer]";
			mes "Healed!";
			close;
		
		case 2:  // Premium
			// ... code ...
			break;
		
		case 3:  // Exit
			close;
	}
}
```

**Visualization:**

```
Without cooldown:
1. Free Healing
2. Premium Healing (500z)
3. Exit

With cooldown:
1. Free Healing (15s)  ← In gray
2. Premium Healing (500z)
3. Exit
```

---

## 📊 Complete Example: NPC with Professional Menu

```javascript
//═══════════════════════════════════════════════════════════
// INTERACTIVE GUIDE - COMPLETE EXAMPLE
//═══════════════════════════════════════════════════════════

prontera,155,180,4	script	Interactive Guide	4_F_KAFRA1	{
	
	// ══════ GREETING ══════
	mes "[Guide]";
	mes "Hello, ^0000FF" + strcharinfo(0) + "^000000!";
	mes "How can I help you?";
	next;
	
	// ══════ MENU LOOP ══════
	while (1) {
		mes "[Guide]";
		mes "^00FF00Main Menu^000000";
		mes "────────────────";
		next;
		
		switch(select(
			"About the City:" +
			"Important Locations:" +
			"Tips for Beginners:" +
			"Useful Commands:" +
			"Exit"
		)) {
			
			// ══════ OPTION 1 ══════
			case 1:
				mes "[Guide]";
				mes "^FF0000About Prontera^000000";
				mes "──────────────";
				mes "Prontera is the capital of";
				mes "Rune-Midgard and the most";
				mes "populous city of the kingdom.";
				next;
				
				mes "[Guide]";
				mes "Founded 300 years ago, it's the";
				mes "commercial and political center";
				mes "of the entire region.";
				next;
				break;  // ← Returns to menu
			
			// ══════ OPTION 2 ══════
			case 2:
				mes "[Guide]";
				mes "^00FF00Important Locations^000000";
				mes "──────────────";
				next;
				
				// Submenu!
				switch(select(
					"Castle:" +
					"Bank:" +
					"Kafra:" +
					"← Back"
				)) {
					case 1:
						mes "[Guide]";
						mes "The ^FFD700Prontera Castle^000000";
						mes "is north of the city.";
						mes "The King resides there.";
						next;
						break;
					
					case 2:
						mes "[Guide]";
						mes "The ^FFD700Bank^000000 is near";
						mes "the center. There you can";
						mes "safely store Zeny.";
						next;
						break;
					
					case 3:
						mes "[Guide]";
						mes "^FFD700Kafras^000000 are scattered";
						mes "throughout the city. They offer";
						mes "storage services.";
						next;
						break;
					
					case 4:
						// Back - does nothing, break goes to previous menu
						break;
				}
				break;  // ← Returns to main menu
			
			// ══════ OPTION 3 ══════
			case 3:
				mes "[Guide]";
				mes "^0000FFTips for Beginners^000000";
				mes "──────────────";
				mes "• Always heal before fighting";
				mes "• Store Zeny in Bank";
				mes "• Join a Guild";
				mes "• Use @commands for help";
				next;
				break;
			
			// ══════ OPTION 4 ══════
			case 4:
				mes "[Guide]";
				mes "^FFD700Useful Commands^000000";
				mes "──────────────";
				mes "^0000FF@go <num>^000000 - Teleport";
				mes "^0000FF@time^000000 - Server time";
				mes "^0000FF@mi <item>^000000 - Item info";
				mes "^0000FF@rates^000000 - See rates";
				next;
				break;
			
			// ══════ OPTION 5 ══════
			case 5:
				mes "[Guide]";
				mes "Goodbye!";
				mes "Come back whenever you need!";
				close;  // ← Exits loop and closes
		}
		
		// Loop continues (returns to main menu)
	}
}
```

---

## 📚 Lesson Summary

You learned:

✅ **select()** - Create numbered menus  
✅ **switch/case** - Process choices  
✅ **while(1)** - Menu loop  
✅ **Dynamic menus** - Build with strings  
✅ **Visual status** - Indicate availability  
✅ **Submenus** - Menus within menus  
✅ **break vs close** - Control flow  

### Professional Menu Checklist

- [ ] Uses `select()` (not `menu`)?
- [ ] Clear and descriptive options?
- [ ] Organized `switch/case`?
- [ ] `while(1)` loop if needs to return?
- [ ] "Exit" option always present?
- [ ] Submenus return to main?
- [ ] Visual status when necessary?

---

## 🔗 Next Steps

**Next Lesson:** User Input - input and prompt

You'll learn:
- Capture text from player
- Capture numbers
- Validate inputs
- Limits and security
- Custom prompts

**Prepare for:** Receiving data from players!

---

**[→ Next Lesson: Input and Prompt](lesson-03-input-prompt.md)**

[← Previous Lesson](lesson-01-mes-next-close.md) | [Back to Module](README.md)
