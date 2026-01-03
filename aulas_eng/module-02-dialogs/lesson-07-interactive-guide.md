# Lesson 07: Interactive Guide System - Integrating Project

## 🎯 Lesson Objective

Create a complete and professional guide system integrating **ALL** concepts learned: dialogs, menus, input, emotions, cutins, special effects and viewpoints.

**Estimated duration:** 2-3 hours  
**Level:** Intermediate/Advanced  
**Type:** COMPLETE PRACTICAL PROJECT

---

## 📖 Why Does This Project Matter?

This is your **first integrating project** of Module 2! You'll consolidate all learning by creating something that could be in a professional server.

### What We're Going to Build

```
COMPLETE GUIDE SYSTEM:
├─ Interactive loop menu
├─ Colored viewpoints
├─ Synchronized emotions
├─ Visual effects
├─ Teleport system
├─ Contextual information
├─ Polished interface
└─ Professional code
```

**This NPC will show your complete mastery of dialogs!**

---

## 💡 Project Specification

### Functional Requirements

**1. Visual Navigation:**
- Colored viewpoints by category
- Clear legend
- Option to clear markers

**2. Information System:**
- Description of each location
- Exact coordinates
- Usage tips

**3. Integrated Teleport:**
- Teleport to marked locations
- Confirmation before teleporting
- Visual effect on teleport

**4. Professional Interface:**
- Menu organized in categories
- Contextual emotions
- Constant visual feedback
- Loop until player exits

### Technical Requirements

- ✅ Commented code
- ✅ Variables with clear names
- ✅ Organized structure
- ✅ Handling of all options
- ✅ Tested in all functionalities

---

## 🔨 Complete Development

### Final Code - Professional Guide System

```javascript
//═══════════════════════════════════════════════════════════
// PRONTERA INTERACTIVE GUIDE SYSTEM
//═══════════════════════════════════════════════════════════
// Description: Complete navigation and tour guide system
//              Integrates viewpoints, teleports, information
//              and complete visual interface
//
// Author: [Your Name]
// Version: 1.0
// Date: 12/28/2025
//
// Features:
// - Interactive loop menu
// - Colored viewpoints by category
// - Integrated teleport system
// - Detailed information for each location
// - Emotions and visual effects
// - Professional interface
//═══════════════════════════════════════════════════════════

prontera,155,180,4	script	Prontera Guide	4_F_KAFRA1	{
	
	// ══════════════════════════════════════════════════════
	// GREETING AND PRESENTATION
	// ══════════════════════════════════════════════════════
	
	emotion e_ho;
	specialeffect2 EF_CONE;
	
	mes "[Guide]";
	mes "Hello, ^0000FF" + strcharinfo(0) + "^000000!";
	mes "Welcome to ^FF0000Prontera^000000,";
	mes "capital of Rune-Midgard!";
	next;
	
	mes "[Guide]";
	mes "I'm the official city guide.";
	mes "I can help you navigate,";
	mes "find locations and even";
	mes "teleport you for free!";
	next;
	
	// ══════════════════════════════════════════════════════
	// MAIN MENU (INFINITE LOOP)
	// ══════════════════════════════════════════════════════
	
	while (1) {
		mes "[Guide]";
		mes "^00FF00═══ Main Menu ═══^000000";
		next;
		
		switch(select(
			"📍 Show All Locations:" +
			"🏦 Essential Services:" +
			"🛒 Shops and Commerce:" +
			"🏰 Tourist Spots:" +
			"✈️ Quick Teleport:" +
			"ℹ️ About Prontera:" +
			"🧹 Clear Markers:" +
			"❌ Exit"
		)) {
			
			// ══════════════════════════════════════════════
			// OPTION 1: ALL LOCATIONS
			// ══════════════════════════════════════════════
			case 1:
				mes "[Guide]";
				mes "Marking ^FFD700ALL^000000 locations!";
				
				emotion e_bzz;
				specialeffect EF_MAGNIFICAT;
				
				// SERVICES (Green and Blue)
				viewpoint 1, 143, 165, 1, 0x00FF00;  // Kafra
				viewpoint 1, 132, 217, 2, 0x0000FF;  // Bank
				
				// COMMERCE (Red, Orange, Magenta)
				viewpoint 1, 175, 185, 3, 0xFF0000;  // Weapons
				viewpoint 1, 165, 150, 4, 0xFFA500;  // Armors
				viewpoint 1, 120, 130, 5, 0xFF00FF;  // Potions
				
				// TOURIST (Gold, Cyan)
				viewpoint 1, 156, 360, 6, 0xFFD700;  // Castle
				viewpoint 1, 150, 150, 7, 0x00FFFF;  // Center
				
				next;
				
				// COMPLETE LEGEND
				mes "[Guide]";
				mes "^00FF00═══════════════════^000000";
				mes "^00FF00   COMPLETE LEGEND   ^000000";
				mes "^00FF00═══════════════════^000000";
				next;
				
				mes "[Guide]";
				mes "^FFD700▼ SERVICES:^000000";
				mes "^00FF00●^000000 Kafra (143,165)";
				mes "   Storage and Cart";
				mes "^0000FF●^000000 Bank (132,217)";
				mes "   Zeny Deposit";
				next;
				
				mes "[Guide]";
				mes "^FFD700▼ COMMERCE:^000000";
				mes "^FF0000●^000000 Weapons (175,185)";
				mes "   Swords, Axes, etc";
				mes "^FFA500●^000000 Armors (165,150)";
				mes "   Protection and Defense";
				mes "^FF00FF●^000000 Potions (120,130)";
				mes "   Consumables and Healing";
				next;
				
				mes "[Guide]";
				mes "^FFD700▼ TOURIST:^000000";
				mes "^FFD700●^000000 Castle (156,360)";
				mes "   Royal Residence";
				mes "^00FFFF●^000000 Square (150,150)";
				mes "   City Center";
				next;
				break;
			
			// ══════════════════════════════════════════════
			// OPTION 2: SERVICES
			// ══════════════════════════════════════════════
			case 2:
				mes "[Guide]";
				mes "^00FF00Essential Services^000000";
				mes "────────────────";
				next;
				
				// Services Submenu
				switch(select(
					"📦 Kafra Corporation:" +
					"💰 Prontera Bank:" +
					"← Back"
				)) {
					case 1:  // Kafra
						emotion e_no1;
						viewpoint 1, 143, 165, 1, 0x00FF00;
						specialeffect2 EF_CONE;
						
						mes "[Guide]";
						mes "^00FF00●^000000 ^FFD700Kafra Corporation^000000";
						mes "────────────────";
						mes "^0000FFLocation:^000000 Center (143,165)";
						mes " ";
						mes "^FFD700Services Offered:^000000";
						mes "• Item storage";
						mes "• Cart rental";
						mes "• Teleport between cities";
						mes "• Save Point";
						next;
						
						mes "[Guide]";
						mes "Do you want to be teleported";
						mes "to Kafra?";
						next;
						
						if (select("Yes, teleport:No, just mark") == 1) {
							callsub(S_Teleport, 143, 165);
							end;
						}
						break;
					
					case 2:  // Bank
						emotion e_cash;
						viewpoint 1, 132, 217, 2, 0x0000FF;
						specialeffect2 EF_CONE;
						
						mes "[Guide]";
						mes "^0000FF●^000000 ^FFD700Prontera Bank^000000";
						mes "────────────────";
						mes "^0000FFLocation:^000000 North (132,217)";
						mes " ";
						mes "^FFD700Services:^000000";
						mes "• Zeny deposit";
						mes "• Zeny withdrawal";
						mes "• Safe and protected";
						next;
						
						mes "[Guide]";
						mes "Teleport to Bank?";
						next;
						
						if (select("Yes:No") == 1) {
							callsub(S_Teleport, 132, 217);
							end;
						}
						break;
					
					case 3:  // Back
						break;
				}
				break;
			
			// ══════════════════════════════════════════════
			// OPTION 3: COMMERCE
			// ══════════════════════════════════════════════
			case 3:
				mes "[Guide]";
				mes "^FFA500Shops and Commerce^000000";
				mes "────────────────";
				next;
				
				// Commerce Submenu
				switch(select(
					"⚔️ Weapon Shop:" +
					"🛡️ Armor Shop:" +
					"🧪 Potion Shop:" +
					"← Back"
				)) {
					case 1:  // Weapons
						emotion e_ag;  // Fight emotion
						viewpoint 1, 175, 185, 3, 0xFF0000;
						specialeffect EF_BRANDISH;
						
						mes "[Guide]";
						mes "^FF0000●^000000 ^FFD700Weapon Shop^000000";
						mes "────────────────";
						mes "Location: East (175,185)";
						mes " ";
						mes "Sells:";
						mes "• Swords";
						mes "• Axes";
						mes "• Spears";
						mes "• Bows";
						next;
						break;
					
					case 2:  // Armors
						viewpoint 1, 165, 150, 4, 0xFFA500;
						specialeffect EF_ENDURE;
						
						mes "[Guide]";
						mes "^FFA500●^000000 ^FFD700Armor Shop^000000";
						mes "────────────────";
						mes "Location: Center-East (165,150)";
						mes " ";
						mes "Sells:";
						mes "• Armors";
						mes "• Shields";
						mes "• Helmets";
						mes "• Accessories";
						next;
						break;
					
					case 3:  // Potions
						viewpoint 1, 120, 130, 5, 0xFF00FF;
						specialeffect2 EF_HEAL;
						
						mes "[Guide]";
						mes "^FF00FF●^000000 ^FFD700Potion Shop^000000";
						mes "────────────────";
						mes "Location: West (120,130)";
						mes " ";
						mes "Sells:";
						mes "• Red Potion";
						mes "• Orange Potion";
						mes "• Yellow Potion";
						mes "• White Potion";
						next;
						break;
					
					case 4:  // Back
						break;
				}
				break;
			
			// ══════════════════════════════════════════════
			// OPTION 4: TOURIST
			// ══════════════════════════════════════════════
			case 4:
				mes "[Guide]";
				mes "^FFD700Tourist Spots^000000";
				mes "────────────────";
				next;
				
				switch(select(
					"🏰 Prontera Castle:" +
					"⛲ Central Square:" +
					"← Back"
				)) {
					case 1:  // Castle
						emotion e_lv;
						viewpoint 1, 156, 360, 6, 0xFFD700;
						specialeffect EF_GLORIA;
						
						mes "[Guide]";
						mes "^FFD700●^000000 ^FFD700Prontera Castle^000000";
						mes "════════════════";
						mes "Location: North (156,360)";
						mes " ";
						mes "^0000FFHistory:^000000";
						mes "Royal family residence.";
						mes "Built 300 years ago,";
						mes "symbol of power and tradition.";
						next;
						
						mes "[Guide]";
						mes "Teleport to Castle?";
						next;
						
						if (select("Yes:No") == 1) {
							callsub(S_Teleport, 156, 360);
							end;
						}
						break;
					
					case 2:  // Square
						viewpoint 1, 150, 150, 7, 0x00FFFF;
						specialeffect EF_CONE;
						
						mes "[Guide]";
						mes "^00FFFF●^000000 ^FFD700Central Square^000000";
						mes "════════════════";
						mes "Location: Center (150,150)";
						mes " ";
						mes "Main meeting point!";
						mes "Here you'll find:";
						mes "• Other adventurers";
						mes "• Vendors";
						mes "• Special events";
						next;
						break;
					
					case 3:  // Back
						break;
				}
				break;
			
			// ══════════════════════════════════════════════
			// OPTION 5: QUICK TELEPORT
			// ══════════════════════════════════════════════
			case 5:
				mes "[Guide]";
				mes "^00FFFFQuick Teleport^000000";
				mes "────────────────";
				mes "Where do you want to go?";
				next;
				
				switch(select(
					"Kafra:Bank:Castle:Square:Cancel"
				)) {
					case 1:
						callsub(S_Teleport, 143, 165);
						end;
					case 2:
						callsub(S_Teleport, 132, 217);
						end;
					case 3:
						callsub(S_Teleport, 156, 360);
						end;
					case 4:
						callsub(S_Teleport, 150, 150);
						end;
					case 5:
						mes "[Guide]";
						mes "Teleport cancelled.";
						next;
						break;
				}
				break;
			
			// ══════════════════════════════════════════════
			// OPTION 6: ABOUT PRONTERA
			// ══════════════════════════════════════════════
			case 6:
				cutin "kafra_01", 2;
				
				mes "[Guide]";
				mes "^FF0000About Prontera^000000";
				mes "════════════════";
				next;
				
				mes "[Guide]";
				mes "Prontera is the capital and";
				mes "most populous city of";
				mes "Rune-Midgard.";
				next;
				
				mes "[Guide]";
				mes "Founded over 300 years ago,";
				mes "it's the political, commercial";
				mes "and cultural center of the kingdom.";
				next;
				
				mes "[Guide]";
				mes "The city is protected by the";
				mes "Royal Castle and its";
				mes "imposing walls.";
				next;
				
				cutin "", 255;
				
				mes "[Guide]";
				mes "Estimated population:";
				mes "^FFD700100,000 inhabitants^000000";
				mes " ";
				mes "Area: ^FFD700375x375 tiles^000000";
				next;
				break;
			
			// ══════════════════════════════════════════════
			// OPTION 7: CLEAR MARKERS
			// ══════════════════════════════════════════════
			case 7:
				viewpoint 3, 0, 0, 0, 0;
				
				emotion e_ok;
				specialeffect2 EF_ENHANCE;
				
				mes "[Guide]";
				mes "^00FF00All markers^000000";
				mes "^00FF00have been cleared!^000000";
				next;
				break;
			
			// ══════════════════════════════════════════════
			// OPTION 8: EXIT
			// ══════════════════════════════════════════════
			case 8:
				emotion e_thx;
				specialeffect2 EF_STEAL;
				
				mes "[Guide]";
				mes "Thank you for using the";
				mes "guide service!";
				mes " ";
				mes "Come back anytime you need!";
				mes "Good luck in your adventures!";
				close;
		}
		
		// Loop continues (back to menu)
	}
	
	end;

// ══════════════════════════════════════════════════════════
// SUBROUTINE: TELEPORT
// ══════════════════════════════════════════════════════════

S_Teleport:
	.@dest_x = getarg(0);
	.@dest_y = getarg(1);
	
	mes "[Guide]";
	mes "Preparing teleport...";
	
	emotion e_bzz;
	specialeffect2 EF_PORTAL;
	sleep2 1000;
	
	mes "[Guide]";
	mes "^00FF00Teleporting!^000000";
	
	specialeffect2 EF_TELEPORTATION;
	soundeffect "_suiton.wav", 0;
	
	// Clear markers
	viewpoint 3, 0, 0, 0, 0;
	
	close2;
	warp "prontera", .@dest_x, .@dest_y;
	end;
}
```

---

## 📚 Project Summary

### What Was Implemented

✅ **Hierarchical Menu** - Main menu + submenus  
✅ **Colored Viewpoints** - 7 organized markers  
✅ **Teleport System** - Reusable subroutine  
✅ **Detailed Information** - Each location has description  
✅ **Contextual Emotions** - Synchronized with actions  
✅ **Visual Effects** - Constant feedback  
✅ **Cutin** - City information  
✅ **Menu Loop** - Continuous use without closing  
✅ **Organized Code** - Comments and structure  

### Skills Demonstrated

- ✅ Professional dialogs
- ✅ Complex menus (3 levels)
- ✅ Viewpoint management
- ✅ Effect integration
- ✅ Subroutines
- ✅ Clean code

---

## 🔗 Next Steps

**Next Lesson:** NPC Talk and Chat Messages

You'll learn:
- npctalk (speech bubble)
- Chat messages
- Global/local announcements
- Differentiated communication

**Prepare for:** Diversifying communication!

---

**[→ Next Lesson: NPC Talk and Chat](lesson-08-npctalk-chatmes.md)**

[← Previous Lesson](lesson-06-viewpoint.md) | [Back to Module](README.md)
